(function () {
  var Y = (window.Yunyu = window.Yunyu || {});
  var memory = {};

  Y.storage = {
    get: function (key, fallback) {
      try {
        var raw = window.localStorage.getItem(key);
        if (raw !== null) return JSON.parse(raw);
      } catch (err) {
        /* localStorage 不可用时退回内存 */
      }
      return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : fallback;
    },
    set: function (key, value) {
      memory[key] = value;
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (err) {
        return false;
      }
    },
    remove: function (key) {
      delete memory[key];
      try {
        window.localStorage.removeItem(key);
      } catch (err) {
        /* 忽略 */
      }
    }
  };

  /* ---------- 登录 ---------- */
  var SESSION_KEY = 'yunyu_session_v1';
  var ACCOUNT_EMAIL = 'hello@yunyu.app';
  var ACCOUNT_PASSWORD = 'yunyu123';

  Y.auth = {
    accountEmail: ACCOUNT_EMAIL,
    accountPassword: ACCOUNT_PASSWORD,
    getSession: function () {
      var session = Y.storage.get(SESSION_KEY, null);
      if (!session || session.email !== ACCOUNT_EMAIL || !session.name) return null;
      return session;
    },
    isLoggedIn: function () {
      return !!this.getSession();
    },
    login: function (email, password) {
      if (String(email).trim().toLowerCase() !== ACCOUNT_EMAIL || password !== ACCOUNT_PASSWORD) {
        return null;
      }
      var session = {
        name: '云屿用户',
        email: ACCOUNT_EMAIL,
        loggedInAt: new Date().toISOString()
      };
      Y.storage.set(SESSION_KEY, session);
      return session;
    },
    logout: function () {
      Y.storage.remove(SESSION_KEY);
    }
  };

  /* ---------- 网盘（本地元数据） ---------- */
  var DRIVE_KEY = 'yunyu_drive_v1';
  var DRIVE_VIEW_KEY = 'yunyu_drive_view_v1';
  var QUOTA = 2 * 1024 * 1024 * 1024;
  var DAY = 24 * 60 * 60 * 1000;

  function ago(days, hours) {
    return new Date(Date.now() - days * DAY - (hours || 0) * 60 * 60 * 1000).toISOString();
  }

  function createSeed() {
    var nodes = [];
    function folder(id, parentId, name, modifiedDays) {
      nodes.push({
        id: id,
        parentId: parentId,
        type: 'folder',
        name: name,
        createdAt: ago(modifiedDays + 30),
        modifiedAt: ago(modifiedDays)
      });
    }
    function file(id, parentId, name, size, modifiedDays, hours) {
      nodes.push({
        id: id,
        parentId: parentId,
        type: 'file',
        name: name,
        size: size,
        modifiedAt: ago(modifiedDays, hours),
        source: 'seed'
      });
    }

    folder('f-work', null, '工作文档', 1);
    folder('f-project', 'f-work', '项目资料', 2);
    folder('f-design', null, '设计素材', 3);
    folder('f-archive', null, '归档', 20);

    file('file-plan', 'f-work', '年度计划与复盘.md', 18432, 1, 2);
    file('file-todo', 'f-work', '团队协作清单.txt', 6120, 4, 1);
    file('file-budget', 'f-work', '季度预算表.xlsx', 284672, 6, 3);

    file('file-redesign', 'f-project', '产品改版方案.pdf', 5348000, 2, 4);
    file('file-interview', 'f-project', '用户访谈纪要.docx', 1486000, 3, 2);
    file('file-checklist', 'f-project', '上线检查清单.md', 24576, 2, 1);

    file('file-palette', 'f-design', '品牌色板.png', 2458000, 5, 2);
    file('file-fig', 'f-design', '首页插画源文件.fig', 18640000, 8, 5);
    file('file-icons', 'f-design', '图标合集.zip', 6291456, 12, 3);

    file('file-summary', 'f-archive', '2025 年度总结.pdf', 3145728, 95, 0);
    file('file-portfolio', 'f-archive', '旧版作品集.pdf', 12800000, 120, 0);

    file('file-notes', null, '灵感速记.md', 12288, 0, 3);
    file('file-books', null, '读书清单.txt', 9216, 5, 1);
    file('file-camp', null, '春日露营照片.zip', 487587840, 9, 2);
    file('file-demo', null, '产品功能录屏.mp4', 683671552, 14, 4);
    file('file-brand', null, '品牌视觉素材包.zip', 228589568, 17, 1);

    return nodes;
  }

  function isValidState(state) {
    if (!state || !Array.isArray(state.nodes) || state.nodes.length === 0) return false;
    return state.nodes.every(function (node) {
      return (
        node &&
        typeof node.id === 'string' &&
        typeof node.name === 'string' &&
        (node.type === 'file' || node.type === 'folder') &&
        (node.parentId === null || typeof node.parentId === 'string')
      );
    });
  }

  function ensureState() {
    var state = Y.storage.get(DRIVE_KEY, null);
    if (!isValidState(state)) {
      state = { version: 1, nodes: createSeed() };
      Y.storage.set(DRIVE_KEY, state);
      return state;
    }
    var migrated = false;
    state.nodes.forEach(function (node) {
      if (node.id === 'file-demo' && node.name === '产品演示录屏.mp4') {
        node.name = '产品功能录屏.mp4';
        migrated = true;
      }
    });
    if (migrated) Y.storage.set(DRIVE_KEY, state);
    return state;
  }

  function collectSubtreeIds(nodes, rootId) {
    var ids = [rootId];
    var cursor = 0;
    while (cursor < ids.length) {
      var current = ids[cursor++];
      nodes.forEach(function (node) {
        if (node.parentId === current && ids.indexOf(node.id) === -1) ids.push(node.id);
      });
    }
    return ids;
  }

  Y.drive = {
    quota: QUOTA,
    ensureState: ensureState,
    saveState: function (state) {
      Y.storage.set(DRIVE_KEY, state);
    },
    reset: function () {
      var state = { version: 1, nodes: createSeed() };
      Y.storage.set(DRIVE_KEY, state);
      return state;
    },
    collectSubtreeIds: collectSubtreeIds,
    getStats: function () {
      var state = ensureState();
      var files = state.nodes.filter(function (node) {
        return node.type === 'file';
      });
      var folders = state.nodes.filter(function (node) {
        return node.type === 'folder';
      });
      var used = files.reduce(function (sum, node) {
        return sum + (Number(node.size) || 0);
      }, 0);
      return {
        files: files.length,
        folders: folders.length,
        used: used,
        percent: Math.min(100, (used / QUOTA) * 100)
      };
    },
    getView: function () {
      return Y.storage.get(DRIVE_VIEW_KEY, 'list') === 'grid' ? 'grid' : 'list';
    },
    setView: function (view) {
      Y.storage.set(DRIVE_VIEW_KEY, view === 'grid' ? 'grid' : 'list');
    }
  };
})();
