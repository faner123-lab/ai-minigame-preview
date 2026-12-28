/**
 * game.js
 * 2027 羊年迎春：脆皮流心金元宝（一核五壳通用示范核心）
 * 特性：
 * 1. 首屏 0 遮罩，0.1 秒金元宝即在果冻呼吸与火星漂浮（吃满 TapTap Play / 抖音小站前 3 秒刷流停留）
 * 2. 单指点击即可咔嚓裂纹+爆流心粒子+屏幕微震+升调音效（100% 符合抖音小站首屏单击红线）
 * 3. 第 1-2 关爽快秒过，第 3 关精确设计“差 10% 通关”微挫败钩子，自然唤起 AdBridge.showRewarded('revive')
 * 4. 完整打通 AdBridge 四大变现点位 + localStorage 金币升级 + 3:4 羊年战绩海报
 */
(function () {
  'use strict';

  var STAGES = [
    { id: 1, name: '初试福气', hp: 75, duration: 15, baseReward: 85 },
    { id: 2, name: '金玉满堂', hp: 140, duration: 16, baseReward: 135 },
    // 第 3 关核心微挫败卡点：不升级或不开神装时，普通手速刚好打到 88%~92% 触发满血复活清屏钩子
    { id: 3, name: '九转脆皮王', hp: 310, duration: 13, baseReward: 240 },
    { id: 4, name: '紫气东来', hp: 460, duration: 15, baseReward: 350 },
    { id: 5, name: '丁未羊年财神', hp: 680, duration: 17, baseReward: 520 }
  ];

  var canvas = document.getElementById('game-canvas');
  var ctx = canvas.getContext('2d');

  // UI 引用
  var elCoins = document.getElementById('hud-coins');
  var elEnergy = document.getElementById('hud-energy');
  var elStageLabel = document.getElementById('hud-stage-label');
  var elTimerFill = document.getElementById('hud-timer-fill');
  var elGoalTitle = document.getElementById('goal-title');
  var elGoalFill = document.getElementById('goal-progress-fill');
  var elGoalText = document.getElementById('goal-progress-text');
  var elFirstHint = document.getElementById('first-tap-hint');

  var elLvlPower = document.getElementById('lvl-power');
  var elCostPower = document.getElementById('cost-power');
  var elLvlMult = document.getElementById('lvl-mult');
  var elCostMult = document.getElementById('cost-mult');
  var btnUpgPower = document.getElementById('btn-upg-power');
  var btnUpgMult = document.getElementById('btn-upg-mult');
  var btnStartBoost = document.getElementById('btn-start-boost');
  var labelBoostTitle = document.getElementById('label-boost-title');
  var labelBoostSub = document.getElementById('label-boost-sub');
  var btnEnergy = document.getElementById('btn-energy');

  var modalRevive = document.getElementById('modal-revive');
  var elReviveTitle = document.getElementById('revive-title');
  var btnReviveAd = document.getElementById('btn-revive-ad');
  var btnReviveSkip = document.getElementById('btn-revive-skip');

  var modalWin = document.getElementById('modal-win');
  var elWinTitle = document.getElementById('win-title');
  var elWinBaseCoins = document.getElementById('win-base-coins');
  var elWinTripleCoins = document.getElementById('win-triple-coins');
  var btnTripleAd = document.getElementById('btn-triple-ad');
  var btnWinNormal = document.getElementById('btn-win-normal');
  var btnOpenPoster = document.getElementById('btn-open-poster');

  var modalPoster = document.getElementById('modal-poster');
  var imgPosterPreview = document.getElementById('poster-preview-img');
  var btnSavePoster = document.getElementById('btn-save-poster');
  var btnClosePoster = document.getElementById('btn-close-poster');

  var elToast = document.getElementById('app-toast');
  var toastTimer = null;

  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var width = 360;
  var height = 520;

  var game = {
    stageIndex: 0,
    damageDealt: 0,
    maxHp: STAGES[0].hp,
    timeLeft: STAGES[0].duration,
    maxTime: STAGES[0].duration,
    started: false,
    paused: false,
    revivedThisStage: false,
    hasStartBoost: false,
    frenzyTimeLeft: 0,
    combo: 0,
    maxCombo: 1,
    comboResetTimer: 0,
    pendingBaseCoins: 0,
    lastPosterDataUrl: '',
    // 果冻弹性物理状态
    scaleX: 1,
    scaleY: 1,
    velScale: 0,
    shakePower: 0,
    breathPhase: 0,
    cracks: [],
    particles: [],
    floatTexts: [],
    ambientSparks: []
  };

  function showToast(msg) {
    if (!elToast) return;
    elToast.textContent = msg;
    elToast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      elToast.classList.add('hidden');
    }, 1700);
  }

  function resizeCanvas() {
    var rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(280, rect.width);
    height = Math.max(320, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbientSparks() {
    game.ambientSparks = [];
    for (var i = 0; i < 22; i++) {
      game.ambientSparks.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.5 + Math.random() * 2.8,
        vy: -18 - Math.random() * 32,
        alpha: 0.25 + Math.random() * 0.6
      });
    }
  }

  function syncAdLabels() {
    var adOn = window.AdBridge.isEnabled();
    btnReviveAd.textContent = adOn ? '🎬 看视频满血复活 + 清屏暴击3秒' : '⚡ 免费满血复活 + 清屏暴击3秒';
    btnTripleAd.innerHTML = (adOn ? '🎬 看视频领 3 倍金币 (' : '🧧 暴击领 3 倍金币 (') +
      '<span id="win-triple-coins">+' + (game.pendingBaseCoins * 3) + '</span>)';
    elWinTripleCoins = document.getElementById('win-triple-coins');
    if (!game.hasStartBoost) {
      labelBoostTitle.textContent = '🔥 神装暴击';
      labelBoostSub.textContent = adOn ? '🎬 试用1局' : '免费试用1局';
      btnStartBoost.classList.remove('active-boost');
    } else {
      labelBoostTitle.textContent = '🔥 神装已激活';
      labelBoostSub.textContent = '本局伤害 ×2.1';
      btnStartBoost.classList.add('active-boost');
    }
  }

  function refreshHud() {
    var st = window.EconomyStore.getState();
    var cfg = STAGES[game.stageIndex];
    elCoins.textContent = String(st.coins);
    elEnergy.textContent = String(st.energy);
    elStageLabel.textContent = '第 ' + cfg.id + ' 关 · ' + cfg.name;
    elLvlPower.textContent = String(st.powerLevel);
    elCostPower.textContent = String(window.EconomyStore.getPowerCost());
    elLvlMult.textContent = String(st.multLevel);
    elCostMult.textContent = String(window.EconomyStore.getMultCost());

    var pct = Math.min(100, (game.damageDealt / game.maxHp) * 100);
    elGoalFill.style.width = pct.toFixed(1) + '%';
    elGoalText.textContent = Math.floor(game.damageDealt) + ' / ' + game.maxHp + ' (' + Math.floor(pct) + '%)';

    var timePct = Math.max(0, (game.timeLeft / game.maxTime) * 100);
    elTimerFill.style.width = timePct.toFixed(1) + '%';
    syncAdLabels();
  }

  function loadStage(idx) {
    var safeIdx = idx % STAGES.length;
    var cfg = STAGES[safeIdx];
    game.stageIndex = safeIdx;
    game.damageDealt = 0;
    game.maxHp = cfg.hp;
    game.timeLeft = cfg.duration;
    game.maxTime = cfg.duration;
    game.started = false;
    game.paused = false;
    game.revivedThisStage = false;
    game.frenzyTimeLeft = 0;
    game.combo = 0;
    game.cracks = [];
    elGoalTitle.textContent = safeIdx === 2
      ? '⚠️ 第 3 关超硬脆皮王！90% 玩家差最后一下'
      : '狂戳捏爆脆皮金元宝！流心满槽即通关';
    refreshHud();
  }

  function spawnBurstParticles(x, y, count, bigBurst) {
    var colors = ['#fde047', '#f59e0b', '#fffbeb', '#fb923c', '#ef4444'];
    for (var i = 0; i < count; i++) {
      var angle = Math.random() * Math.PI * 2;
      var speed = (bigBurst ? 130 : 65) + Math.random() * (bigBurst ? 260 : 145);
      game.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (bigBurst ? 70 : 35),
        r: (bigBurst ? 4 : 2.5) + Math.random() * 4.5,
        color: colors[i % colors.length],
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8
      });
    }
  }

  function addCrackLine(localX, localY) {
    if (game.cracks.length > 18) return;
    var segs = [];
    var cx = localX * 0.55;
    var cy = localY * 0.55;
    var angle = Math.random() * Math.PI * 2;
    for (var i = 0; i < 4; i++) {
      var len = 14 + Math.random() * 18;
      var nx = cx + Math.cos(angle) * len;
      var ny = cy + Math.sin(angle) * len;
      segs.push({ x1: cx, y1: cy, x2: nx, y2: ny });
      cx = nx;
      cy = ny;
      angle += (Math.random() - 0.5) * 1.3;
    }
    game.cracks.push(segs);
  }

  function onWinStage() {
    game.paused = true;
    window.AudioSynth.playBurstWin();
    spawnBurstParticles(width * 0.5, height * 0.52, 55, true);
    game.shakePower = 12;

    var cfg = STAGES[game.stageIndex];
    window.EconomyStore.recordClear(cfg.id);
    var mult = window.EconomyStore.getCoinMultiplier();
    game.pendingBaseCoins = Math.floor(cfg.baseReward * mult);
    game.hasStartBoost = false;

    elWinTitle.textContent = '第 ' + cfg.id + ' 关 · 脆皮爆浆通关！';
    elWinBaseCoins.textContent = '+' + game.pendingBaseCoins;
    syncAdLabels();
    setTimeout(function () {
      modalWin.classList.remove('hidden');
    }, 360);
  }

  function onTimeOut() {
    game.paused = true;
    window.AudioSynth.playNearMiss();
    var remainPct = Math.max(1, Math.ceil(((game.maxHp - game.damageDealt) / game.maxHp) * 100));

    if (!game.revivedThisStage) {
      elReviveTitle.textContent = '只差最后 ' + remainPct + '% 就彻底爆浆了！';
      modalRevive.classList.remove('hidden');
    } else {
      showToast('时间耗尽！升级下方脆皮重锤再战本关');
      setTimeout(function () {
        loadStage(game.stageIndex);
      }, 900);
    }
  }

  function dealTapAt(clientX, clientY, autoFrenzy) {
    if (game.paused) return;
    window.AudioSynth.unlock();

    var rect = canvas.getBoundingClientRect();
    var x = clientX - rect.left;
    var y = clientY - rect.top;

    if (!game.started) {
      game.started = true;
      if (elFirstHint) elFirstHint.classList.add('fade-out');
      window.PlatformAdapter.unlockFullInteraction();
    }

    game.combo += 1;
    if (game.combo > game.maxCombo) game.maxCombo = game.combo;
    game.comboResetTimer = 1.1;

    var isCrit = autoFrenzy || game.hasStartBoost || (game.combo % 5 === 0);
    var dmg = window.EconomyStore.getTapDamage(game.hasStartBoost);
    if (isCrit) dmg *= 1.65;
    if (autoFrenzy) dmg *= 1.35;

    game.damageDealt = Math.min(game.maxHp, game.damageDealt + dmg);

    // 果冻弹性形变与屏幕微震
    game.scaleX = 1.16;
    game.scaleY = 0.84;
    if (isCrit) {
      game.shakePower = Math.min(9, 4 + game.combo * 0.25);
    }

    window.AudioSynth.playCrack(game.combo % 8, isCrit);
    spawnBurstParticles(x, y, isCrit ? 18 : 9, isCrit);
    addCrackLine(x - width * 0.5, y - height * 0.52);

    game.floatTexts.push({
      x: x + (Math.random() - 0.5) * 26,
      y: y - 12,
      text: (isCrit ? '暴击 +' : '咔嚓 +') + Math.floor(dmg),
      color: isCrit ? '#fde047' : '#fff7ed',
      size: isCrit ? 22 : 16,
      life: 0.55
    });

    refreshHud();

    if (game.damageDealt >= game.maxHp) {
      onWinStage();
    }
  }

  // 事件绑定：仅用 pointerdown 单指轻触，绝不阻止默认滚动手势，100% 兼容抖音小站首屏规范
  canvas.addEventListener('pointerdown', function (ev) {
    dealTapAt(ev.clientX, ev.clientY, false);
  });

  btnUpgPower.addEventListener('click', function () {
    if (window.EconomyStore.upgradePower()) {
      window.AudioSynth.playCoin();
      showToast('🔨 脆皮重锤升级！单指爆浆威力暴涨');
      refreshHud();
    } else {
      showToast('金币不足，捏爆元宝或领 3 倍结算金币吧！');
    }
  });

  btnUpgMult.addEventListener('click', function () {
    if (window.EconomyStore.upgradeMult()) {
      window.AudioSynth.playCoin();
      showToast('🧧 压岁钱倍率提升！每关结算更肥');
      refreshHud();
    } else {
      showToast('金币不足，继续冲关攒压岁钱！');
    }
  });

  // 激励点位 3: start_boost 开局神装试用
  btnStartBoost.addEventListener('click', function () {
    if (game.hasStartBoost) {
      showToast('神装暴击已激活，快戳金元宝！');
      return;
    }
    window.AdBridge.showRewarded('start_boost', function () {
      game.hasStartBoost = true;
      window.AudioSynth.playBurstWin();
      showToast('🔥 终极神装已装备！本局伤害 ×2.1');
      refreshHud();
    });
  });

  // 激励点位 4: extra_energy 补充体力
  btnEnergy.addEventListener('click', function () {
    window.AdBridge.showRewarded('extra_energy', function () {
      window.EconomyStore.addEnergy(3);
      window.AudioSynth.playCoin();
      showToast('⚡ 已补充 +3 点新春挑战体力！');
      refreshHud();
    });
  });

  // 激励点位 1: revive 终点前满血复活 + 清屏暴击 3 秒
  btnReviveAd.addEventListener('click', function () {
    window.AdBridge.showRewarded('revive', function () {
      modalRevive.classList.add('hidden');
      game.revivedThisStage = true;
      game.timeLeft = 8.0;
      game.frenzyTimeLeft = 3.0;
      game.paused = false;
      showToast('⚡ 黄金流心暴走 3 秒！自动狂轰中');
      refreshHud();
    });
  });

  btnReviveSkip.addEventListener('click', function () {
    modalRevive.classList.add('hidden');
    loadStage(game.stageIndex);
  });

  // 激励点位 2: triple_coins 通关 3 倍新春金币
  btnTripleAd.addEventListener('click', function () {
    window.AdBridge.showRewarded('triple_coins', function () {
      var gain = game.pendingBaseCoins * 3;
      window.EconomyStore.addCoins(gain);
      window.AudioSynth.playCoin();
      modalWin.classList.add('hidden');
      showToast('🧧 暴富到账 +' + gain + ' 压岁金币！');
      loadStage(game.stageIndex + 1);
    });
  });

  btnWinNormal.addEventListener('click', function () {
    window.EconomyStore.addCoins(game.pendingBaseCoins);
    window.AudioSynth.playCoin();
    modalWin.classList.add('hidden');
    loadStage(game.stageIndex + 1);
  });

  // 3:4 战绩晒图海报
  btnOpenPoster.addEventListener('click', function () {
    var st = window.EconomyStore.getState();
    game.lastPosterDataUrl = window.PosterCard.renderDataUrl({
      stage: STAGES[game.stageIndex].id,
      maxCombo: game.maxCombo,
      coins: st.coins + game.pendingBaseCoins
    });
    imgPosterPreview.src = game.lastPosterDataUrl;
    modalPoster.classList.remove('hidden');
  });

  btnSavePoster.addEventListener('click', function () {
    if (!game.lastPosterDataUrl) return;
    var ok = window.PlatformAdapter.saveImageDataUrl(
      game.lastPosterDataUrl,
      '2027-羊年脆皮金元宝战绩.png'
    );
    showToast(ok ? '📥 海报已触发保存，快去晒分吧！' : '请直接长按上方海报图片保存相册');
  });

  btnClosePoster.addEventListener('click', function () {
    modalPoster.classList.add('hidden');
  });

  function drawCrispyYuanbao(cx, cy) {
    var hpRatio = Math.min(1, game.damageDealt / game.maxHp);
    var breath = Math.sin(game.breathPhase * 3.4) * 0.025;
    var sx = game.scaleX + breath;
    var sy = game.scaleY - breath;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sx, sy);

    // 底部柔和投影
    ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
    ctx.beginPath();
    ctx.ellipse(0, 92, 118, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // 裂口溢出的流心金光（随损伤增强）
    if (hpRatio > 0.15) {
      var lavaGlow = ctx.createRadialGradient(0, 8, 10, 0, 8, 138);
      lavaGlow.addColorStop(0, 'rgba(254, 240, 138, ' + (0.25 + hpRatio * 0.55) + ')');
      lavaGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = lavaGlow;
      ctx.beginPath();
      ctx.arc(0, 8, 138, 0, Math.PI * 2);
      ctx.fill();
    }

    // 元宝中心上凸金肚
    var topGrad = ctx.createRadialGradient(-18, -36, 8, 0, -14, 72);
    topGrad.addColorStop(0, '#fffef0');
    topGrad.addColorStop(0.45, '#fde047');
    topGrad.addColorStop(1, '#d97706');
    ctx.fillStyle = topGrad;
    ctx.beginPath();
    ctx.arc(0, -10, 62, Math.PI, 0, false);
    ctx.closePath();
    ctx.fill();

    // 元宝立体船形主体（伪 3D 高光金属糖衣质感）
    var bodyGrad = ctx.createLinearGradient(0, -45, 0, 86);
    bodyGrad.addColorStop(0, '#fffbeb');
    bodyGrad.addColorStop(0.32, '#ffd35c');
    bodyGrad.addColorStop(0.78, '#f59e0b');
    bodyGrad.addColorStop(1, '#b45309');
    ctx.fillStyle = bodyGrad;

    ctx.beginPath();
    ctx.moveTo(-128, -14);
    ctx.quadraticCurveTo(-96, 86, 0, 86);
    ctx.quadraticCurveTo(96, 86, 128, -14);
    ctx.quadraticCurveTo(66, 18, 0, 18);
    ctx.quadraticCurveTo(-66, 18, -128, -14);
    ctx.closePath();
    ctx.fill();

    // 脆皮焦糖高光反光条
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.68)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-88, 18);
    ctx.quadraticCurveTo(-45, 52, 12, 56);
    ctx.stroke();

    // 吉祥大字（神装态变炽热红金）
    ctx.fillStyle = game.hasStartBoost ? '#dc2626' : '#7c1212';
    ctx.font = '900 38px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(game.stageIndex === 4 ? '羊' : '發', 0, 62);

    // 实时绘制脆皮裂纹与金浆溢出
    for (var i = 0; i < game.cracks.length; i++) {
      var segs = game.cracks[i];
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (var j = 0; j < segs.length; j++) {
        ctx.moveTo(segs[j].x1, segs[j].y1);
        ctx.lineTo(segs[j].x2, segs[j].y2);
      }
      ctx.stroke();

      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }

    ctx.restore();
  }

  var lastTs = performance.now();
  var frenzyTick = 0;

  function loop(now) {
    var dt = Math.min(0.05, (now - lastTs) / 1000);
    lastTs = now;

    game.breathPhase += dt;

    // 弹性阻尼回弹
    game.scaleX += (1 - game.scaleX) * Math.min(1, dt * 16);
    game.scaleY += (1 - game.scaleY) * Math.min(1, dt * 16);

    if (game.shakePower > 0.1) {
      game.shakePower *= Math.pow(0.04, dt);
    } else {
      game.shakePower = 0;
    }

    if (game.started && !game.paused) {
      game.timeLeft = Math.max(0, game.timeLeft - dt);
      var timePct = (game.timeLeft / game.maxTime) * 100;
      elTimerFill.style.width = timePct.toFixed(1) + '%';

      if (game.combo > 0) {
        game.comboResetTimer -= dt;
        if (game.comboResetTimer <= 0) game.combo = 0;
      }

      // 复活后的 3 秒自动黄金流心清屏暴击
      if (game.frenzyTimeLeft > 0) {
        game.frenzyTimeLeft -= dt;
        frenzyTick += dt;
        if (frenzyTick >= 0.11) {
          frenzyTick = 0;
          var rect = canvas.getBoundingClientRect();
          dealTapAt(
            rect.left + width * 0.5 + (Math.random() - 0.5) * 90,
            rect.top + height * 0.52 + (Math.random() - 0.5) * 60,
            true
          );
        }
      }

      if (game.timeLeft <= 0 && !game.paused) {
        onTimeOut();
      }
    }

    // 清屏与微震偏移
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    if (game.shakePower > 0) {
      ctx.translate(
        (Math.random() - 0.5) * game.shakePower * 2,
        (Math.random() - 0.5) * game.shakePower * 2
      );
    }

    // 背景新春上浮火星（保证首屏第 0.1 秒画面就是鲜活运动的！）
    for (var s = 0; s < game.ambientSparks.length; s++) {
      var sp = game.ambientSparks[s];
      sp.y += sp.vy * dt;
      if (sp.y < -10) {
        sp.y = height + 10;
        sp.x = Math.random() * width;
      }
      ctx.fillStyle = 'rgba(255, 214, 102, ' + sp.alpha + ')';
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 连击大字背景展示
    if (game.combo >= 3) {
      ctx.fillStyle = 'rgba(253, 224, 71, 0.24)';
      ctx.font = '900 44px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(game.combo + ' 连击!', width * 0.5, height * 0.27);
    }

    // 绘制核心脆皮金元宝
    drawCrispyYuanbao(width * 0.5, height * 0.53);

    // 绘制爆浆粒子
    for (var p = game.particles.length - 1; p >= 0; p--) {
      var pt = game.particles[p];
      pt.life -= dt;
      if (pt.life <= 0) {
        game.particles.splice(p, 1);
        continue;
      }
      pt.vy += 420 * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 绘制伤害飘字
    for (var f = game.floatTexts.length - 1; f >= 0; f--) {
      var ft = game.floatTexts[f];
      ft.life -= dt;
      if (ft.life <= 0) {
        game.floatTexts.splice(f, 1);
        continue;
      }
      ft.y -= 58 * dt;
      ctx.globalAlpha = Math.min(1, ft.life * 2.2);
      ctx.fillStyle = ft.color;
      ctx.font = '900 ' + ft.size + 'px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore();
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', function () {
    resizeCanvas();
  });

  resizeCanvas();
  initAmbientSparks();
  loadStage(0);
  requestAnimationFrame(loop);
})();
