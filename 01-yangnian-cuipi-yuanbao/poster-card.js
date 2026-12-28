/**
 * poster-card.js
 * 原生 Canvas 离线生成 720x960 (3:4 黄金比例) 2027 丁未羊年战绩晒图海报
 * 零外部字体/图片依赖，100% 适配小红书笔记晒图与抖音评论区斗图裂变
 */
(function () {
  'use strict';

  var TITLES = [
    '初出茅庐小福羊',
    '除夕脆皮粉碎机',
    '流心暴富掌门人',
    '丁未羊年手速战神',
    '财神钦点金元宝宗师'
  ];

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  var PosterCard = {
    renderDataUrl: function (stats) {
      var canvas = document.createElement('canvas');
      canvas.width = 720;
      canvas.height = 960;
      var ctx = canvas.getContext('2d');

      // 1. 国潮新春红金渐变底图
      var bgGrad = ctx.createLinearGradient(0, 0, 0, 960);
      bgGrad.addColorStop(0, '#580c0c');
      bgGrad.addColorStop(0.5, '#8c1818');
      bgGrad.addColorStop(1, '#360707');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 720, 960);

      // 放射暖光
      var glow = ctx.createRadialGradient(360, 390, 30, 360, 390, 360);
      glow.addColorStop(0, 'rgba(255, 214, 92, 0.34)');
      glow.addColorStop(1, 'rgba(255, 214, 92, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 720, 960);

      // 双层描金画框
      ctx.strokeStyle = '#ffd35c';
      ctx.lineWidth = 5;
      drawRoundedRect(ctx, 28, 28, 664, 904, 26);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 211, 92, 0.38)';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, 42, 42, 636, 876, 20);
      ctx.stroke();

      // 2. 顶部年份与标题
      ctx.fillStyle = '#ffe599';
      ctx.font = 'bold 26px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✦ 2027 丁未羊年 · 新春解压战绩榜 ✦', 360, 108);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 52px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('脆皮流心金元宝', 360, 178);

      // 3. 中央程序化绘制大金元宝徽章
      ctx.save();
      ctx.translate(360, 355);
      // 元宝底座
      var ybGrad = ctx.createLinearGradient(0, -90, 0, 95);
      ybGrad.addColorStop(0, '#fff7cc');
      ybGrad.addColorStop(0.45, '#ffd35c');
      ybGrad.addColorStop(1, '#d97706');
      ctx.fillStyle = ybGrad;
      ctx.beginPath();
      ctx.moveTo(-145, -10);
      ctx.quadraticCurveTo(-110, 95, 0, 95);
      ctx.quadraticCurveTo(110, 95, 145, -10);
      ctx.quadraticCurveTo(75, 20, 0, 20);
      ctx.quadraticCurveTo(-75, 20, -145, -10);
      ctx.closePath();
      ctx.fill();

      // 元宝中心鼓包
      ctx.beginPath();
      ctx.arc(0, -12, 68, Math.PI, 0, false);
      ctx.fill();

      ctx.fillStyle = '#7c1212';
      ctx.font = '900 44px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('發', 0, 62);
      ctx.restore();

      // 4. 战绩数据卡
      ctx.fillStyle = 'rgba(24, 4, 4, 0.58)';
      drawRoundedRect(ctx, 74, 495, 572, 265, 22);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 211, 92, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();

      var stageNum = stats.stage || 1;
      var titleIdx = Math.min(stageNum - 1, TITLES.length - 1);
      var honor = TITLES[titleIdx];

      ctx.fillStyle = '#ffd35c';
      ctx.font = 'bold 26px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('解锁羊年限定称号', 360, 548);

      ctx.fillStyle = '#fffbeb';
      ctx.font = '900 42px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('「' + honor + '」', 360, 606);

      ctx.fillStyle = '#ffe599';
      ctx.font = 'bold 25px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(
        '最高闯至：第 ' + stageNum + ' 关   |   最高连击：' + (stats.maxCombo || 12) + ' 连击',
        360,
        668
      );
      ctx.fillText(
        '累计压岁金币：' + (stats.coins || 0) + '   |   超越全国 ' + Math.min(99, 68 + stageNum * 6) + '% 玩家',
        360,
        716
      );

      // 5. 底部裂变挑战钩子
      ctx.fillStyle = '#ffd35c';
      ctx.font = '900 30px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('第 3 关脆皮金元宝，90% 的人差最后一下！', 360, 826);

      ctx.fillStyle = 'rgba(255, 248, 235, 0.78)';
      ctx.font = 'bold 22px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText('搜《脆皮流心金元宝》免下载即点即玩 · 测测你的羊年手速', 360, 872);

      return canvas.toDataURL('image/png');
    }
  };

  window.PosterCard = PosterCard;
})();
