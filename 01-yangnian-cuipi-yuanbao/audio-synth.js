/**
 * audio-synth.js
 * 纯 Web Audio API 零外部文件程序化解压音效合成器（咔嚓脆皮声、连击升调音阶、爆浆低音炮、通关和弦）
 */
(function () {
  'use strict';

  var ctx = null;

  function ensureCtx() {
    if (!ctx) {
      var AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        ctx = new AudioContextClass();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  var AudioSynth = {
    unlock: function () {
      ensureCtx();
    },
    /**
     * 脆皮咔嚓 + 连击升调清脆反馈
     */
    playCrack: function (comboIndex, isCrit) {
      var ac = ensureCtx();
      if (!ac) return;
      var now = ac.currentTime;

      // 1. 短促高频脆皮白噪脉冲（模拟焦糖/脆皮破裂咔嚓感）
      var bufferSize = Math.floor(ac.sampleRate * 0.045);
      var noiseBuffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
      var output = noiseBuffer.getChannelData(0);
      for (var i = 0; i < bufferSize; i++) {
        output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.32));
      }
      var whiteNoise = ac.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      var filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(isCrit ? 2600 : 1950, now);
      filter.Q.setValueAtTime(1.8, now);

      var noiseGain = ac.createGain();
      noiseGain.gain.setValueAtTime(isCrit ? 0.36 : 0.22, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ac.destination);
      whiteNoise.start(now);

      // 2. 五声音阶连击升调（越连戳音调越爽）
      var scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
      var freq = scale[Math.min(comboIndex || 0, scale.length - 1)];
      if (isCrit) freq *= 1.25;

      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = isCrit ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.14, now + 0.08);

      gain.gain.setValueAtTime(isCrit ? 0.24 : 0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    },

    /**
     * 金元宝彻底爆浆通关和弦
     */
    playBurstWin: function () {
      var ac = ensureCtx();
      if (!ac) return;
      var notes = [523.25, 659.25, 783.99, 1046.5];
      var now = ac.currentTime;
      for (var i = 0; i < notes.length; i++) {
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        var t = now + i * 0.055;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(notes[i], t);
        gain.gain.setValueAtTime(0.2, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      }
    },

    /**
     * 金币升级叮当声
     */
    playCoin: function () {
      var ac = ensureCtx();
      if (!ac) return;
      var now = ac.currentTime;
      var freqs = [987.77, 1318.51];
      for (var i = 0; i < freqs.length; i++) {
        var osc = ac.createOscillator();
        var gain = ac.createGain();
        var t = now + i * 0.05;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqs[i], t);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t);
        osc.stop(t + 0.15);
      }
    },

    /**
     * 第3关差一点失败提示音
     */
    playNearMiss: function () {
      var ac = ensureCtx();
      if (!ac) return;
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.linearRampToValueAtTime(165, now + 0.26);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  };

  window.AudioSynth = AudioSynth;
})();
