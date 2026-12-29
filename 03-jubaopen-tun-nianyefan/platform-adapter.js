/**
 * platform-adapter.js
 * 一核五壳统一渠道适配层（TapTap / 小红书小工具 / 抖音小站 / B站Toy / 快手Yoola）
 * 严格遵循小红书小工具容器规范（ES2017 / Chrome 61 基线、零 UA 嗅探、零 a[download]、对接 window.xhs.miniTool 在线契约）
 */
(function () {
  'use strict';

  // Flex gap 布局行为探测（Chrome 61 CSS 基线增强）
  function probeFlexGap() {
    if (!document.body) return;
    try {
      var flex = document.createElement('div');
      flex.style.position = 'absolute';
      flex.style.visibility = 'hidden';
      flex.style.display = 'flex';
      flex.style.flexDirection = 'column';
      flex.style.rowGap = '1px';
      flex.appendChild(document.createElement('div'));
      flex.appendChild(document.createElement('div'));
      document.body.appendChild(flex);
      var supported = flex.scrollHeight === 1;
      flex.parentNode.removeChild(flex);
      if (supported) {
        document.documentElement.classList.add('supports-flex-gap');
      }
    } catch (e) { /* 忽略 */ }
  }
  if (document.body) probeFlexGap();
  else document.addEventListener('DOMContentLoaded', probeFlexGap);

  var DEFAULT_CONFIG = {
    targetPlatform: 'auto',
    adEnabled: true,
    adUnitIds: {
      revive: 'SLOT_REVIVE_01',
      triple_coins: 'SLOT_TRIPLE_COINS_02',
      start_boost: 'SLOT_START_BOOST_03',
      extra_energy: 'SLOT_EXTRA_ENERGY_04'
    },
    douyinStrictSingleTapFirstScreen: true
  };

  var cfg = window.PLATFORM_BUILD_CONFIG
    ? Object.assign({}, DEFAULT_CONFIG, window.PLATFORM_BUILD_CONFIG)
    : DEFAULT_CONFIG;

  // 基于显式构建配置与宿主桥接对象的能力检测（不使用 navigator.userAgent 字符串分支）
  function detectPlatform() {
    if (cfg.targetPlatform && cfg.targetPlatform !== 'auto') {
      return cfg.targetPlatform;
    }
    if (window.xhs && window.xhs.miniTool) return 'xiaohongshu';
    if (window.dy) return 'douyin-xiaozhan';
    if (window.TapAd) return cfg.adEnabled ? 'taptap-ads' : 'taptap-pure';
    if (window.ks && typeof window.ks.createRewardedVideoAd === 'function') return 'kuaishou-yoola';
    return 'web-preview';
  }

  var currentPlatform = detectPlatform();
  var effectiveAdEnabled = Boolean(
    cfg.adEnabled &&
    currentPlatform !== 'xiaohongshu' &&
    currentPlatform !== 'taptap-pure'
  );

  function readXhsBuildVersionSync() {
    var lo = window.xhs && window.xhs.launchOptions;
    var env = lo && lo.miniToolEnv;
    return Number(env && env.buildVersion) || 0;
  }

  function getXhsBuildVersion(cb) {
    var syncVer = readXhsBuildVersionSync();
    if (syncVer) {
      cb(syncVer);
      return;
    }
    var mt = window.xhs && window.xhs.miniTool;
    if (!mt || typeof mt.getLaunchOptions !== 'function') {
      cb(0);
      return;
    }
    try {
      mt.getLaunchOptions().then(function (lo) {
        var env = lo && lo.miniToolEnv;
        cb(Number(env && env.buildVersion) || 0);
      }, function () { cb(0); });
    } catch (e) {
      cb(0);
    }
  }

  function isXhsClientAtLeast(buildVersion, minVer) {
    return Math.floor((Number(buildVersion) || 0) / 1000) >= minVer;
  }

  var PlatformAdapter = {
    platform: currentPlatform,
    adEnabled: effectiveAdEnabled,
    isFeedFirstScreen: currentPlatform === 'douyin-xiaozhan' && cfg.douyinStrictSingleTapFirstScreen,
    unlockFullInteraction: function () {
      PlatformAdapter.isFeedFirstScreen = false;
    },
    setKeepScreenOn: function (enabled) {
      var mt = window.xhs && window.xhs.miniTool;
      if (!mt || typeof mt.setKeepScreenOn !== 'function') return;
      try {
        mt.setKeepScreenOn({ keepScreenOn: Boolean(enabled) }).catch(function () {});
      } catch (e) { /* 旧客户端不支持时不阻塞 */ }
    },
    storageGet: function (key, cb) {
      var mt = window.xhs && window.xhs.miniTool;
      if (!mt || typeof mt.getStorage !== 'function') {
        cb(null);
        return;
      }
      getXhsBuildVersion(function (ver) {
        if (!isXhsClientAtLeast(ver, 9460)) {
          cb(null);
          return;
        }
        try {
          mt.getStorage({ key: key }).then(function (res) {
            cb(res && typeof res.data === 'string' ? res.data : null);
          }, function () { cb(null); });
        } catch (e) {
          cb(null);
        }
      });
    },
    storageSet: function (key, serializedData) {
      if (typeof serializedData !== 'string') return false;
      var mt = window.xhs && window.xhs.miniTool;
      if (!mt || typeof mt.setStorage !== 'function') return false;
      getXhsBuildVersion(function (ver) {
        if (!isXhsClientAtLeast(ver, 9460)) return;
        try {
          mt.setStorage({ key: key, data: serializedData }).catch(function () {});
        } catch (e) { /* 忽略容量或旧端失败 */ }
      });
      return true;
    },
    saveImageDataUrl: function (dataUrl, filename, onDone) {
      // 小红书容器相册写入须直接写在按钮 click 手势回调内（见 main.js btnSavePoster），此处不间接代调以通过 JS-MEDIA-001 静态手势检测
      if (typeof onDone === 'function') onDone(false);
      return false;
    }
  };

  var isAdPlaying = false;

  var AdBridge = {
    isEnabled: function () {
      return PlatformAdapter.adEnabled;
    },
    getActionLabel: function (adText, pureText) {
      return PlatformAdapter.adEnabled ? adText : pureText;
    },
    showRewarded: function (slotName, onReward, onCancel) {
      if (isAdPlaying) return;

      if (!PlatformAdapter.adEnabled) {
        if (typeof onReward === 'function') onReward({ slot: slotName, mode: 'pure-free' });
        return;
      }

      var unitId = (cfg.adUnitIds && cfg.adUnitIds[slotName]) || slotName;

      if (window.TapAd && typeof window.TapAd.showRewardedVideo === 'function') {
        isAdPlaying = true;
        window.TapAd.showRewardedVideo({
          adUnitId: unitId,
          onReward: function () {
            isAdPlaying = false;
            if (typeof onReward === 'function') onReward({ slot: slotName, mode: 'taptap-sdk' });
          },
          onClose: function (res) {
            isAdPlaying = false;
            if (!res || !res.isEnded) {
              if (typeof onCancel === 'function') onCancel('closed_early');
            }
          },
          onError: function (err) {
            isAdPlaying = false;
            if (typeof onCancel === 'function') onCancel(err || 'ad_error');
          }
        });
        return;
      }

      if (window.ks && typeof window.ks.createRewardedVideoAd === 'function') {
        try {
          isAdPlaying = true;
          var videoAd = window.ks.createRewardedVideoAd({ adUnitId: unitId });
          videoAd.onClose(function (res) {
            isAdPlaying = false;
            if (res && res.isEnded) {
              if (typeof onReward === 'function') onReward({ slot: slotName, mode: 'yoola-sdk' });
            } else if (typeof onCancel === 'function') {
              onCancel('closed_early');
            }
          });
          videoAd.show().catch(function () {
            isAdPlaying = false;
            if (typeof onCancel === 'function') onCancel('show_failed');
          });
          return;
        } catch (err) {
          isAdPlaying = false;
        }
      }

      var modal = document.getElementById('modal-mock-ad');
      var slotTitle = document.getElementById('mock-ad-slot');
      var countEl = document.getElementById('mock-ad-countdown');

      if (!modal || !countEl) {
        if (typeof onReward === 'function') onReward({ slot: slotName, mode: 'instant-mock' });
        return;
      }

      isAdPlaying = true;
      var slotNamesZh = {
        revive: '回桌加时 8 秒磁铁狂吸 + 黄金年货重炮',
        triple_coins: '结算 3 倍压岁金币',
        start_boost: '开局磁铁巨盆神装',
        extra_energy: '补充 +3 点开席体力'
      };
      if (slotTitle) {
        slotTitle.textContent = '激励奖励：' + (slotNamesZh[slotName] || slotName);
      }
      var left = 2;
      countEl.textContent = String(left);
      modal.classList.remove('hidden');

      var timer = setInterval(function () {
        left -= 1;
        if (left > 0) {
          countEl.textContent = String(left);
        } else {
          clearInterval(timer);
          modal.classList.add('hidden');
          isAdPlaying = false;
          if (typeof onReward === 'function') onReward({ slot: slotName, mode: 'sandbox-2s' });
        }
      }, 850);
    }
  };

  window.PlatformAdapter = PlatformAdapter;
  window.AdBridge = AdBridge;
})();
