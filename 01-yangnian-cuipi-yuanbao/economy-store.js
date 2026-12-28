/**
 * economy-store.js
 * localStorage 本地金币存档、轻养成升级与体力管理
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ymf_01_yangnian_cuipi_yuanbao_v1';

  var defaultState = {
    coins: 60,
    powerLevel: 1,
    multLevel: 1,
    energy: 5,
    bestStage: 1,
    totalCracks: 0
  };

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, defaultState);
      var parsed = JSON.parse(raw);
      return Object.assign({}, defaultState, parsed);
    } catch (e) {
      return Object.assign({}, defaultState);
    }
  }

  var state = loadState();

  function persist() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // 隐私沙箱禁止写入时自动降级内存态
    }
  }

  var EconomyStore = {
    getState: function () {
      return state;
    },
    getPowerCost: function () {
      return Math.floor(50 * Math.pow(1.55, state.powerLevel - 1));
    },
    getMultCost: function () {
      return Math.floor(80 * Math.pow(1.65, state.multLevel - 1));
    },
    getTapDamage: function (hasStartBoost) {
      var base = 4 + (state.powerLevel - 1) * 2.4;
      return hasStartBoost ? base * 2.1 : base;
    },
    getCoinMultiplier: function () {
      return 1 + (state.multLevel - 1) * 0.35;
    },
    addCoins: function (amount) {
      state.coins = Math.max(0, Math.floor(state.coins + amount));
      persist();
      return state.coins;
    },
    upgradePower: function () {
      var cost = EconomyStore.getPowerCost();
      if (state.coins < cost) return false;
      state.coins -= cost;
      state.powerLevel += 1;
      persist();
      return true;
    },
    upgradeMult: function () {
      var cost = EconomyStore.getMultCost();
      if (state.coins < cost) return false;
      state.coins -= cost;
      state.multLevel += 1;
      persist();
      return true;
    },
    consumeEnergy: function () {
      if (state.energy <= 0) return false;
      state.energy -= 1;
      persist();
      return true;
    },
    addEnergy: function (n) {
      state.energy += n;
      persist();
      return state.energy;
    },
    recordClear: function (stageNum) {
      state.totalCracks += 1;
      if (stageNum > state.bestStage) {
        state.bestStage = stageNum;
      }
      persist();
    }
  };

  window.EconomyStore = EconomyStore;
})();
