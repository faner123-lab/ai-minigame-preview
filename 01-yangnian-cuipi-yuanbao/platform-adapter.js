/**
 * platform-adapter.js
 * 一核五壳统一渠道适配层（TapTap / 小红书小工具 / 抖音小站 / B站Toy / 快手Yoola）
 * 构建脚本 scripts/build-platforms.mjs 可通过覆盖 PLATFORM_BUILD_CONFIG 一键打出五端专属合规壳。
 */
(function () {
  'use strict';

  var DEFAULT_CONFIG = {
    // 可选: 'auto' | 'taptap-pure' | 'taptap-ads' | 'xiaohongshu' | 'douyin-xiaozhan' | 'bilibili-toy' | 'kuaishou-yoola'
    targetPlatform: 'auto',
    // TapTap 首版快审拿 AppID 或小红书买断版设为 false；接好 Dirichlet / Yoola 激励广告后设为 true
    adEnabled: true,
    // TapTap Dirichlet / 快手 Yoola 广告位 ID 映射
    adUnitIds: {
      revive: 'SLOT_REVIVE_01',
      triple_coins: 'SLOT_TRIPLE_COINS_02',
      start_boost: 'SLOT_START_BOOST_03',
      extra_energy: 'SLOT_EXTRA_ENERGY_04'
    },
    // 抖音小站推荐流首屏仅允许单击（防止抢夺左右/上下切屏手势）
    douyinStrictSingleTapFirstScreen: true
  };

  var cfg = window.PLATFORM_BUILD_CONFIG
    ? Object.assign({}, DEFAULT_CONFIG, window.PLATFORM_BUILD_CONFIG)
    : DEFAULT_CONFIG;

  function detectPlatform() {
    if (cfg.targetPlatform && cfg.targetPlatform !== 'auto') {
      return cfg.targetPlatform;
    }
    var ua = (navigator.userAgent || '').toLowerCase();
    if (ua.indexOf('xhs') !== -1 || ua.indexOf('xiaohongshu') !== -1) return 'xiaohongshu';
    if (ua.indexOf('aweme') !== -1 || ua.indexOf('douyin') !== -1) return 'douyin-xiaozhan';
    if (ua.indexOf('biliapp') !== -1 || ua.indexOf('bilibili') !== -1) return 'bilibili-toy';
    if (ua.indexOf('kwai') !== -1 || ua.indexOf('kuaishou') !== -1) return 'kuaishou-yoola';
    if (ua.indexOf('taptap') !== -1) return cfg.adEnabled ? 'taptap-ads' : 'taptap-pure';
    return 'web-preview';
  }

  var currentPlatform = detectPlatform();
  // 小红书买断版与 TapTap 纯净提审版强制关闭广告角标
  var effectiveAdEnabled = Boolean(
    cfg.adEnabled &&
    currentPlatform !== 'xiaohongshu' &&
    currentPlatform !== 'taptap-pure'
  );

  var PlatformAdapter = {
    platform: currentPlatform,
    adEnabled: effectiveAdEnabled,
    isFeedFirstScreen: currentPlatform === 'douyin-xiaozhan' && cfg.douyinStrictSingleTapFirstScreen,
    unlockFullInteraction: function () {
      PlatformAdapter.isFeedFirstScreen = false;
    },
    saveImageDataUrl: function (dataUrl, filename) {
      // 1. 优先尝试宿主容器原生相册保存桥接（如小红书/抖音轻容器注入能力）
      if (window.xhs && typeof window.xhs.saveImageToPhotosAlbum === 'function') {
        window.xhs.saveImageToPhotosAlbum({ filePath: dataUrl });
        return true;
      }
      // 2. 标准浏览器 / H5 容器触发 a[download]
      try {
        var link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename || '2027-yangnian-record.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return true;
      } catch (e) {
        return false;
      }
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
    /**
     * 统一四大自愿激励触发点: 'revive' | 'triple_coins' | 'start_boost' | 'extra_energy'
     */
    showRewarded: function (slotName, onReward, onCancel) {
      if (isAdPlaying) return;

      // 纯净快审包 / 小红书买断包：免看广告直接发放爽感奖励
      if (!PlatformAdapter.adEnabled) {
        if (typeof onReward === 'function') onReward({ slot: slotName, mode: 'pure-free' });
        return;
      }

      var unitId = (cfg.adUnitIds && cfg.adUnitIds[slotName]) || slotName;

      // 1. TapTap Dirichlet / Maker 官方宿主激励桥接（存在真实 SDK 时优先走真实广告）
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

      // 2. 快手 Yoola 官方宿主激励桥接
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

      // 3. 本地开发 / 网页预览沙箱：2 秒可视化模拟激励回调
      var modal = document.getElementById('modal-mock-ad');
      var slotTitle = document.getElementById('mock-ad-slot');
      var countEl = document.getElementById('mock-ad-countdown');

      if (!modal || !countEl) {
        if (typeof onReward === 'function') onReward({ slot: slotName, mode: 'instant-mock' });
        return;
      }

      isAdPlaying = true;
      var slotNamesZh = {
        revive: '满血复活 + 清屏暴击 3 秒',
        triple_coins: '结算 3 倍新春压岁金币',
        start_boost: '开局试用终极神装暴击',
        extra_energy: '补充 +3 点挑战体力'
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
