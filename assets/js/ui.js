(function () {
  var Y = window.Yunyu;
  var icons = {
    'arrow-right': '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    'arrow-left': '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    'arrow-up-right': '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5"/><path d="M12 16.5h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3Z"/>',
    cloud: '<path d="M17.5 19H7a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 17 9.5a4.8 4.8 0 0 1 .5 9.5Z"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    sparkles: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    'folder-plus': '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M12 11v6"/><path d="M9 14h6"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/>',
    download: '<path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v6M14 11v6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    logout: '<path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"/><path d="m15 17 5-5-5-5"/><path d="M20 12H9"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="m3 3 18 18"/><path d="M10.6 5.2A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1"/><path d="M6.4 6.4A16.5 16.5 0 0 0 2 12s3.5 7 10 7c1.7 0 3.2-.4 4.5-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    close: '<path d="m6 6 12 12"/><path d="M18 6 6 18"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    inbox: '<path d="M5.5 5h13L20 13v6H4v-6Z"/><path d="M4 13h4l1.5 3h5L16 13h4"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/>',
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
    'hard-drive': '<path d="M4 14h16"/><path d="m6 14 2-9h8l2 9"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 17h.01M11 17h.01"/>'
  };

  function icon(name, className) {
    var body = icons[name] || icons.file;
    return (
      '<svg class="icon' + (className ? ' ' + className : '') +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body + '</svg>'
    );
  }

  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function formatBytes(value) {
    var bytes = Number(value) || 0;
    if (bytes <= 0) return '0 B';
    var units = ['B', 'KB', 'MB', 'GB', 'TB'];
    var index = 0;
    while (bytes >= 1024 && index < units.length - 1) {
      bytes = bytes / 1024;
      index += 1;
    }
    var digits = index === 0 ? 0 : bytes >= 100 ? 0 : 1;
    return Number(bytes.toFixed(digits)) + ' ' + units[index];
  }

  function coverHTML(article, extraClass) {
    return (
      '<div class="post-cover tone-' + escapeHTML(article.tone) + (extraClass ? ' ' + extraClass : '') + '" aria-hidden="true">' +
      '<span class="cover-shape cover-shape-a"></span>' +
      '<span class="cover-shape cover-shape-b"></span>' +
      '<span class="cover-kicker">' + escapeHTML(article.kicker) + '</span>' +
      '<span class="cover-glyph">' + escapeHTML(article.glyph) + '</span>' +
      '<span class="cover-foot">YUNYU JOURNAL</span>' +
      '</div>'
    );
  }

  function postCardHTML(article) {
    var href = 'article.html?slug=' + encodeURIComponent(article.slug);
    return (
      '<article class="post-card">' +
      '<a class="post-card-cover" href="' + href + '" tabindex="-1" aria-hidden="true">' + coverHTML(article) + '</a>' +
      '<div class="post-card-body">' +
      '<div class="post-meta">' +
      '<span class="tag tag-category">' + escapeHTML(article.category) + '</span>' +
      '<time datetime="' + escapeHTML(article.dateISO) + '">' + escapeHTML(article.dateLabel) + '</time>' +
      '<span class="relative-pill">' + escapeHTML(article.relativeLabel) + '</span>' +
      '</div>' +
      '<h3 class="post-title"><a href="' + href + '">' + escapeHTML(article.title) + '</a></h3>' +
      '<p class="post-excerpt">' + escapeHTML(article.excerpt) + '</p>' +
      '<div class="post-card-foot">' +
      '<span class="read-time">' + icon('clock') + escapeHTML(article.readTime) + ' 分钟阅读</span>' +
      '<a class="read-link" href="' + href + '">阅读全文' + icon('arrow-right') + '</a>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  function showToast(message, tone) {
    var stack = document.getElementById('toastStack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 'toastStack';
      stack.className = 'toast-stack';
      stack.setAttribute('aria-live', 'polite');
      stack.setAttribute('aria-atomic', 'false');
      document.body.appendChild(stack);
    }
    var toast = document.createElement('div');
    toast.className = 'toast' + (tone ? ' toast-' + tone : '');
    var iconName = tone === 'success' ? 'check' : tone === 'error' ? 'alert' : 'sparkles';
    toast.innerHTML = icon(iconName) + '<span></span>';
    toast.querySelector('span').textContent = message;
    stack.appendChild(toast);
    window.requestAnimationFrame(function () {
      toast.classList.add('is-visible');
    });
    window.setTimeout(function () {
      toast.classList.remove('is-visible');
      window.setTimeout(function () {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 260);
    }, 3000);
  }

  function confirmDialog(options) {
    var opts = options || {};
    return new Promise(function (resolve) {
      var dialog = document.getElementById('confirmDialog');
      if (!dialog) {
        dialog = document.createElement('dialog');
        dialog.id = 'confirmDialog';
        dialog.className = 'modal confirm-modal';
        dialog.innerHTML =
          '<div class="modal-body">' +
          '<div class="modal-icon modal-icon-danger">' + icon('alert') + '</div>' +
          '<h2 class="modal-title" id="confirmTitle"></h2>' +
          '<p class="modal-text" id="confirmMessage"></p>' +
          '<div class="modal-actions">' +
          '<button type="button" class="btn btn-secondary" data-confirm="cancel">取消</button>' +
          '<button type="button" class="btn btn-danger" data-confirm="ok"></button>' +
          '</div>' +
          '</div>';
        document.body.appendChild(dialog);
        dialog.addEventListener('click', function (event) {
          if (event.target === dialog) dialog.close('cancel');
        });
        dialog.addEventListener('cancel', function (event) {
          event.preventDefault();
          dialog.close('cancel');
        });
      }
      dialog.querySelector('#confirmTitle').textContent = opts.title || '确认操作';
      dialog.querySelector('#confirmMessage').textContent = opts.message || '';
      var okBtn = dialog.querySelector('[data-confirm="ok"]');
      okBtn.textContent = opts.confirmText || '确认';
      okBtn.className = 'btn ' + (opts.danger === false ? 'btn-primary' : 'btn-danger');
      dialog.returnValue = 'cancel';

      function onClick(event) {
        var button = event.target.closest('[data-confirm]');
        if (!button) return;
        dialog.close(button.getAttribute('data-confirm') === 'ok' ? 'confirm' : 'cancel');
      }
      function onClose() {
        dialog.removeEventListener('click', onClick);
        resolve(dialog.returnValue === 'confirm');
      }
      dialog.addEventListener('click', onClick);
      dialog.addEventListener('close', onClose, { once: true });
      dialog.showModal();
    });
  }

  function currentNextTarget() {
    var filename = window.location.pathname.split('/').pop() || 'index.html';
    if (!/^(index|blog|article|drive)\.html$/.test(filename)) filename = 'index.html';
    var search = filename === 'article.html' ? window.location.search : '';
    return filename + search;
  }

  function initHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;
    var body = document.body;
    var currentNav = body.getAttribute('data-nav') || body.getAttribute('data-page');
    var navLinks = header.querySelectorAll('.nav-links a[data-nav]');
    navLinks.forEach(function (link) {
      var active = link.getAttribute('data-nav') === currentNav;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
    });

    var actions = document.getElementById('navActions');
    var toggle = document.getElementById('navToggle');
    var panel = document.getElementById('navPanel');

    function closeMenu() {
      header.classList.remove('menu-open');
      if (toggle) {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', '打开导航菜单');
      }
    }

    function renderActions() {
      if (!actions) return;
      var session = Y.auth.getSession();
      if (body.getAttribute('data-page') === 'login') {
        actions.innerHTML = '<a class="btn btn-quiet btn-sm" href="index.html">返回首页' + icon('arrow-right') + '</a>';
        return;
      }
      if (session) {
        actions.innerHTML =
          '<div class="nav-user">' +
          '<span class="avatar" aria-hidden="true">' + escapeHTML(session.name.charAt(0)) + '</span>' +
          '<span class="nav-user-name">' + escapeHTML(session.name) + '</span>' +
          '<button type="button" class="icon-btn nav-logout" data-action="logout" aria-label="退出登录" title="退出登录">' + icon('logout') + '</button>' +
          '</div>';
        return;
      }
      var href = 'login.html?next=' + encodeURIComponent(currentNextTarget());
      actions.innerHTML = '<a class="btn btn-ghost btn-sm nav-login" href="' + href + '">登录' + icon('arrow-right') + '</a>';
    }

    renderActions();

    if (toggle && panel) {
      toggle.addEventListener('click', function () {
        var open = !header.classList.contains('menu-open');
        header.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
      });
      panel.addEventListener('click', function (event) {
        if (event.target.closest('a')) closeMenu();
        var logoutBtn = event.target.closest('[data-action="logout"]');
        if (logoutBtn) {
          Y.auth.logout();
          closeMenu();
          if (body.getAttribute('data-page') === 'drive') {
            window.location.href = 'index.html';
          } else {
            renderActions();
            showToast('已退出登录', 'success');
          }
        }
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeMenu();
      });
      document.addEventListener('click', function (event) {
        if (!header.contains(event.target)) closeMenu();
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 860) closeMenu();
      });
    }
  }

  function initFooter() {
    document.querySelectorAll('[data-year]').forEach(function (node) {
      node.textContent = new Date().getFullYear();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeader();
    initFooter();
  });

  Y.ui = {
    icon: icon,
    escapeHTML: escapeHTML,
    formatBytes: formatBytes,
    coverHTML: coverHTML,
    postCardHTML: postCardHTML,
    showToast: showToast,
    confirmDialog: confirmDialog
  };
})();
