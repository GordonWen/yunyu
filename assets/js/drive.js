(function () {
  var Y = window.Yunyu;

  if (!Y.auth.isLoggedIn()) {
    window.location.replace('login.html?next=' + encodeURIComponent('drive.html'));
    return;
  }

  var state = Y.drive.ensureState();
  var currentFolder = null;
  var query = '';
  var view = Y.drive.getView();
  var emptyMode = 'create';
  var dialogMode = null;
  var els = {};

  function $(id) {
    return document.getElementById(id);
  }

  function getNode(id) {
    if (!id) return null;
    for (var i = 0; i < state.nodes.length; i++) {
      if (state.nodes[i].id === id) return state.nodes[i];
    }
    return null;
  }

  function sortedChildren(parentId) {
    return state.nodes
      .filter(function (node) {
        return node.parentId === parentId;
      })
      .sort(function (a, b) {
        if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
        return a.name.localeCompare(b.name, 'zh-CN');
      });
  }

  function trailOf(folderId) {
    var trail = [];
    var cursor = folderId;
    var guard = 0;
    while (cursor && guard < 100) {
      var node = getNode(cursor);
      if (!node || node.type !== 'folder') break;
      trail.unshift(node);
      cursor = node.parentId;
      guard += 1;
    }
    return trail;
  }

  function isInside(folderId, ancestorId) {
    var cursor = folderId;
    var guard = 0;
    while (cursor && guard < 100) {
      if (cursor === ancestorId) return true;
      var node = getNode(cursor);
      cursor = node ? node.parentId : null;
      guard += 1;
    }
    return false;
  }

  function makeId() {
    return 'n-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function persist() {
    Y.drive.saveState(state);
  }

  function pad(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function formatModified(iso) {
    var date = new Date(iso);
    if (isNaN(date.getTime())) return '—';
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    var diff = Math.round((today - day) / 86400000);
    var time = pad(date.getHours()) + ':' + pad(date.getMinutes());
    if (diff === 0) return '今天 ' + time;
    if (diff === 1) return '昨天 ' + time;
    if (date.getFullYear() === now.getFullYear()) return (date.getMonth() + 1) + '月' + date.getDate() + '日';
    return date.getFullYear() + '年' + (date.getMonth() + 1) + '月' + date.getDate() + '日';
  }

  function sizeLabel(node) {
    if (node.type === 'folder') return sortedChildren(node.id).length + ' 项';
    return Y.ui.formatBytes(node.size);
  }

  function fileMeta(name) {
    var dot = name.lastIndexOf('.');
    var ext = dot > 0 && dot < name.length - 1 ? name.slice(dot + 1).toLowerCase() : '';
    var known = {
      pdf: 'pdf', md: 'md', markdown: 'md', txt: 'txt', doc: 'doc', docx: 'doc',
      xls: 'xls', xlsx: 'xls', csv: 'xls', ppt: 'ppt', pptx: 'ppt',
      png: 'img', jpg: 'img', jpeg: 'img', gif: 'img', webp: 'img', svg: 'img',
      fig: 'fig', sketch: 'fig', psd: 'fig', ai: 'fig',
      zip: 'zip', rar: 'zip', '7z': 'zip',
      mp4: 'video', mov: 'video', mkv: 'video', avi: 'video',
      mp3: 'audio', wav: 'audio', flac: 'audio'
    };
    return {
      label: ext ? ext.slice(0, 4).toUpperCase() : 'FILE',
      cls: known[ext] || 'generic'
    };
  }

  function createBadge(node) {
    var badge = document.createElement('span');
    if (node.type === 'folder') {
      badge.className = 'file-badge file-badge-folder';
      badge.innerHTML = Y.ui.icon('folder');
    } else {
      var meta = fileMeta(node.name);
      badge.className = 'file-badge file-badge-' + meta.cls;
      badge.textContent = meta.label;
    }
    return badge;
  }

  function createNameControl(node, withBadge) {
    var control;
    if (node.type === 'folder') {
      control = document.createElement('button');
      control.type = 'button';
      control.dataset.action = 'open';
      control.setAttribute('aria-label', '打开文件夹“' + node.name + '”');
    } else {
      control = document.createElement('div');
    }
    control.className = 'file-name-control';
    if (withBadge) control.appendChild(createBadge(node));
    var name = document.createElement('span');
    name.className = 'file-name';
    name.textContent = node.name;
    name.title = node.name;
    control.appendChild(name);
    return control;
  }

  function createActionButton(node, action, label, iconName) {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'icon-btn file-action' + (action === 'delete' ? ' is-danger' : '');
    button.dataset.action = action;
    button.title = label;
    button.setAttribute('aria-label', label + '“' + node.name + '”');
    button.innerHTML = Y.ui.icon(iconName);
    return button;
  }

  function createActions(node) {
    var wrap = document.createElement('div');
    wrap.className = 'file-actions';
    if (node.type === 'file') {
      wrap.appendChild(createActionButton(node, 'download', '下载', 'download'));
    }
    wrap.appendChild(createActionButton(node, 'rename', '重命名', 'edit'));
    wrap.appendChild(createActionButton(node, 'delete', '删除', 'trash'));
    return wrap;
  }

  function createListItem(node) {
    var row = document.createElement('div');
    row.className = 'file-item';
    row.dataset.id = node.id;

    var nameCell = document.createElement('div');
    nameCell.className = 'file-name-cell';
    nameCell.appendChild(createNameControl(node, true));

    var size = document.createElement('div');
    size.className = 'file-size';
    size.textContent = sizeLabel(node);

    var date = document.createElement('div');
    date.className = 'file-date';
    date.textContent = formatModified(node.modifiedAt);

    row.appendChild(nameCell);
    row.appendChild(size);
    row.appendChild(date);
    row.appendChild(createActions(node));
    return row;
  }

  function createGridItem(node) {
    var card = document.createElement('div');
    card.className = 'file-item';
    card.dataset.id = node.id;

    var top = document.createElement('div');
    top.className = 'file-grid-top';
    top.appendChild(createBadge(node));
    top.appendChild(createActions(node));

    var control = createNameControl(node, false);
    var meta = document.createElement('div');
    meta.className = 'file-grid-meta';
    meta.textContent = sizeLabel(node) + ' · ' + formatModified(node.modifiedAt);

    card.appendChild(top);
    card.appendChild(control);
    card.appendChild(meta);
    return card;
  }

  function renderAccount() {
    var session = Y.auth.getSession();
    if (!session) {
      window.location.replace('login.html?next=' + encodeURIComponent('drive.html'));
      return;
    }
    var hour = new Date().getHours();
    var greeting = hour < 6 ? '夜深了' : hour < 9 ? '早上好' : hour < 12 ? '上午好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好';
    els.greeting.textContent = greeting + '，' + session.name;
    els.userName.textContent = session.name;
    els.userEmail.textContent = session.email;
    els.avatar.textContent = session.name.charAt(0);
  }

  function renderStorage() {
    var stats = Y.drive.getStats();
    var percent = Math.round(stats.percent);
    els.storageUsed.textContent = Y.ui.formatBytes(stats.used);
    els.storageQuota.textContent = Y.ui.formatBytes(Y.drive.quota);
    els.storagePercent.textContent = percent + '%';
    els.storageBar.style.width = stats.used > 0 ? Math.max(percent, 1.5) + '%' : '0%';
    els.storageTrack.setAttribute('aria-valuenow', String(percent));
    els.storageTrack.classList.toggle('is-high', percent >= 90);
    els.summary.textContent = '空间里有 ' + stats.files + ' 个文件、' + stats.folders + ' 个文件夹，已使用 ' + Y.ui.formatBytes(stats.used) + '。';
  }

  function renderSidebar() {
    els.driveNav.innerHTML = '';

    function addItem(id, label, iconName, count, active) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'side-link' + (active ? ' is-active' : '');
      button.dataset.folderId = id || '';
      if (active) button.setAttribute('aria-current', 'page');
      button.innerHTML = Y.ui.icon(iconName) + '<span class="side-label"></span><span class="side-count"></span>';
      button.querySelector('.side-label').textContent = label;
      button.querySelector('.side-count').textContent = String(count);
      els.driveNav.appendChild(button);
    }

    var roots = sortedChildren(null);
    addItem(null, '全部文件', 'home', roots.length, currentFolder === null);
    roots
      .filter(function (node) {
        return node.type === 'folder';
      })
      .forEach(function (folder) {
        addItem(
          folder.id,
          folder.name,
          'folder',
          state.nodes.filter(function (node) { return node.parentId === folder.id; }).length,
          isInside(currentFolder, folder.id)
        );
      });
  }

  function renderPath() {
    var folder = currentFolder ? getNode(currentFolder) : null;
    var placeholder = folder ? '在“' + folder.name + '”中搜索' : '搜索当前文件夹';
    els.search.placeholder = placeholder;
    els.search.setAttribute('aria-label', placeholder);

    els.breadcrumb.innerHTML = '';
    var trail = trailOf(currentFolder);
    var crumbs = [{ id: null, name: '全部文件' }].concat(
      trail.map(function (node) {
        return { id: node.id, name: node.name };
      })
    );
    crumbs.forEach(function (crumb, index) {
      var isCurrent = index === crumbs.length - 1;
      if (index > 0) {
        var sep = document.createElement('span');
        sep.className = 'crumb-sep';
        sep.innerHTML = Y.ui.icon('chevron-right');
        els.breadcrumb.appendChild(sep);
      }
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'crumb' + (isCurrent ? ' is-current' : '');
      button.dataset.crumbId = crumb.id || '';
      if (isCurrent) button.setAttribute('aria-current', 'page');
      button.textContent = crumb.name;
      els.breadcrumb.appendChild(button);
    });
  }

  function renderEmpty(activeQuery) {
    els.empty.hidden = false;
    if (activeQuery) {
      emptyMode = 'clear';
      els.emptyTitle.textContent = '没有找到匹配的文件';
      els.emptyText.textContent = '没有找到包含“' + activeQuery + '”的项目。换个关键词，或清空搜索查看当前文件夹。';
      els.emptyAction.textContent = '清空搜索';
    } else {
      emptyMode = 'create';
      els.emptyTitle.textContent = '这里还空着';
      els.emptyText.textContent = currentFolder
        ? '这个文件夹里还没有内容，新建一个文件夹或上传文件，开始整理吧。'
        : '空间里还没有内容，新建一个文件夹或上传文件，开始整理吧。';
      els.emptyAction.textContent = '新建文件夹';
    }
  }

  function renderFiles() {
    var all = sortedChildren(currentFolder);
    var activeQuery = query.trim();
    var lower = activeQuery.toLowerCase();
    var items = activeQuery
      ? all.filter(function (node) {
          return node.name.toLowerCase().indexOf(lower) !== -1;
        })
      : all;

    els.searchClear.hidden = !activeQuery;
    els.driveCount.textContent = activeQuery ? '找到 ' + items.length + ' 项' : '共 ' + all.length + ' 项';
    els.fileList.className = 'files-list view-' + view;

    if (items.length === 0) {
      els.fileList.hidden = true;
      els.fileListHead.hidden = true;
      els.fileList.innerHTML = '';
      renderEmpty(activeQuery);
      return;
    }

    els.empty.hidden = true;
    els.fileList.hidden = false;
    els.fileListHead.hidden = view !== 'list';
    els.fileList.innerHTML = '';
    items.forEach(function (node) {
      els.fileList.appendChild(view === 'grid' ? createGridItem(node) : createListItem(node));
    });
  }

  function updateViewButtons() {
    els.viewButtons.forEach(function (button) {
      var active = button.dataset.view === view;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function renderAll() {
    renderSidebar();
    renderPath();
    renderFiles();
    renderStorage();
  }

  function navigate(folderId) {
    if (folderId) {
      var folder = getNode(folderId);
      if (!folder || folder.type !== 'folder') return;
    }
    currentFolder = folderId;
    query = '';
    els.search.value = '';
    renderSidebar();
    renderPath();
    renderFiles();
  }

  function clearSearch() {
    query = '';
    els.search.value = '';
    renderFiles();
    els.search.focus();
  }

  function hideNameError() {
    els.nameField.classList.remove('has-error');
    els.nameError.textContent = '';
    els.nameInput.setAttribute('aria-invalid', 'false');
  }

  function showNameError(message) {
    els.nameField.classList.add('has-error');
    els.nameError.textContent = message;
    els.nameInput.setAttribute('aria-invalid', 'true');
  }

  function openCreateDialog() {
    var parent = currentFolder ? getNode(currentFolder) : null;
    dialogMode = { type: 'create' };
    els.nameDialogTitle.textContent = '新建文件夹';
    els.nameDialogDesc.textContent = '将在“' + (parent ? parent.name : '全部文件') + '”中创建一个新文件夹。';
    els.nameLabel.textContent = '文件夹名称';
    els.nameInput.placeholder = '例如：项目资料';
    els.nameInput.value = '';
    els.nameSubmit.textContent = '创建';
    els.nameDialogIcon.innerHTML = Y.ui.icon('folder-plus');
    hideNameError();
    els.nameDialog.showModal();
  }

  function openRenameDialog(node) {
    dialogMode = { type: 'rename', nodeId: node.id };
    els.nameDialogTitle.textContent = '重命名';
    els.nameDialogDesc.textContent = '给这个' + (node.type === 'folder' ? '文件夹' : '文件') + '换一个更容易找到的名字。';
    els.nameLabel.textContent = '新名称';
    els.nameInput.placeholder = '输入新的名称';
    els.nameInput.value = node.name;
    els.nameSubmit.textContent = '保存';
    els.nameDialogIcon.innerHTML = Y.ui.icon('edit');
    hideNameError();
    els.nameDialog.showModal();
    els.nameInput.focus();
    els.nameInput.select();
  }

  function validateName(value, parentId, excludeId) {
    if (!value) return '名称不能为空';
    if (value.length > 60) return '名称不能超过 60 个字符';
    if (value === '.' || value === '..' || /[\\/:*?"<>|\u0000-\u001f]/.test(value)) {
      return '名称不能包含 \\ / : * ? " < > | 等特殊字符';
    }
    var lower = value.toLowerCase();
    var duplicate = state.nodes.some(function (node) {
      return node.parentId === parentId && node.id !== excludeId && node.name.toLowerCase() === lower;
    });
    if (duplicate) return '当前文件夹中已存在同名项目，请换一个名称';
    return '';
  }

  function submitNameForm(event) {
    event.preventDefault();
    var mode = dialogMode;
    if (!mode) return;
    var value = els.nameInput.value.trim();

    if (mode.type === 'create') {
      var error = validateName(value, currentFolder, null);
      if (error) {
        showNameError(error);
        els.nameInput.focus();
        return;
      }
      var now = new Date().toISOString();
      state.nodes.push({
        id: makeId(),
        parentId: currentFolder,
        type: 'folder',
        name: value,
        createdAt: now,
        modifiedAt: now
      });
      persist();
      query = '';
      els.search.value = '';
      els.nameDialog.close('created');
      renderAll();
      Y.ui.showToast('已创建文件夹“' + value + '”', 'success');
      return;
    }

    var node = getNode(mode.nodeId);
    if (!node) {
      els.nameDialog.close('missing');
      return;
    }
    var renameError = validateName(value, node.parentId, node.id);
    if (renameError) {
      showNameError(renameError);
      els.nameInput.focus();
      return;
    }
    node.name = value;
    node.modifiedAt = new Date().toISOString();
    persist();
    els.nameDialog.close('renamed');
    renderAll();
    Y.ui.showToast('已重命名为“' + value + '”', 'success');
  }

  function deleteNode(node) {
    var ids = Y.drive.collectSubtreeIds(state.nodes, node.id);
    var extras = ids.length - 1;
    var message;
    if (node.type === 'folder') {
      message = extras > 0
        ? '“' + node.name + '”及其中 ' + extras + ' 个项目将被永久删除，此操作无法撤销。'
        : '文件夹“' + node.name + '”将被永久删除，此操作无法撤销。';
    } else {
      message = '“' + node.name + '”将被永久删除，此操作无法撤销。';
    }

    Y.ui.confirmDialog({
      title: node.type === 'folder' ? '删除文件夹？' : '删除文件？',
      message: message,
      confirmText: '确认删除',
      danger: true
    }).then(function (confirmed) {
      if (!confirmed) return;
      var latest = Y.drive.collectSubtreeIds(state.nodes, node.id);
      state.nodes = state.nodes.filter(function (item) {
        return latest.indexOf(item.id) === -1;
      });
      if (currentFolder && latest.indexOf(currentFolder) !== -1) {
        currentFolder = null;
        query = '';
        els.search.value = '';
      }
      persist();
      renderAll();
      Y.ui.showToast('已删除“' + node.name + '”', 'success');
    });
  }

  function uniqueName(name, parentId) {
    var clean = String(name || '').trim() || '未命名文件';
    var dot = clean.lastIndexOf('.');
    var base = dot > 0 ? clean.slice(0, dot) : clean;
    var ext = dot > 0 ? clean.slice(dot) : '';
    var exists = {};
    state.nodes.forEach(function (node) {
      if (node.parentId === parentId) exists[node.name.toLowerCase()] = true;
    });
    if (!exists[clean.toLowerCase()]) return clean;
    var index = 2;
    var candidate = base + ' (' + index + ')' + ext;
    while (exists[candidate.toLowerCase()]) {
      index += 1;
      candidate = base + ' (' + index + ')' + ext;
    }
    return candidate;
  }

  function handleUpload(event) {
    var files = Array.prototype.slice.call(event.target.files || []);
    if (!files.length) return;
    var remaining = Y.drive.quota - Y.drive.getStats().used;
    var added = 0;
    var skipped = 0;
    var now = new Date().toISOString();

    files.forEach(function (file) {
      var size = Number(file.size) || 0;
      if (size > remaining) {
        skipped += 1;
        return;
      }
      state.nodes.push({
        id: makeId(),
        parentId: currentFolder,
        type: 'file',
        name: uniqueName(file.name, currentFolder),
        size: size,
        mime: file.type || '',
        modifiedAt: now,
        source: 'upload'
      });
      remaining -= size;
      added += 1;
    });

    event.target.value = '';
    if (added === 0) {
      Y.ui.showToast('空间不足，所选文件超出了剩余容量', 'error');
      return;
    }
    persist();
    renderAll();
    if (skipped > 0) {
      Y.ui.showToast('已添加 ' + added + ' 个文件，另有 ' + skipped + ' 个超出容量未添加', 'info');
    } else {
      Y.ui.showToast('已添加 ' + added + ' 个文件', 'success');
    }
  }

  function handleFileAction(event) {
    var trigger = event.target.closest('[data-action]');
    if (!trigger) return;
    var item = trigger.closest('.file-item');
    if (!item) return;
    var node = getNode(item.dataset.id);
    if (!node) return;
    var action = trigger.dataset.action;
    if (action === 'open') {
      navigate(node.id);
    } else if (action === 'download') {
      Y.ui.showToast('当前暂不支持下载文件', 'info');
    } else if (action === 'rename') {
      openRenameDialog(node);
    } else if (action === 'delete') {
      deleteNode(node);
    }
  }

  function bindEvents() {
    els.newFolderBtn.addEventListener('click', openCreateDialog);
    els.uploadBtn.addEventListener('click', function () {
      els.fileInput.click();
    });
    els.fileInput.addEventListener('change', handleUpload);

    els.search.addEventListener('input', function () {
      query = els.search.value;
      renderFiles();
    });
    els.search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && els.search.value) {
        event.preventDefault();
        clearSearch();
      }
    });
    els.searchClear.addEventListener('click', clearSearch);

    els.emptyAction.addEventListener('click', function () {
      if (emptyMode === 'clear') clearSearch();
      else openCreateDialog();
    });

    els.viewButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var nextView = button.dataset.view === 'grid' ? 'grid' : 'list';
        if (nextView === view) return;
        view = nextView;
        Y.drive.setView(view);
        updateViewButtons();
        renderFiles();
      });
    });

    els.driveNav.addEventListener('click', function (event) {
      var button = event.target.closest('[data-folder-id]');
      if (!button) return;
      navigate(button.dataset.folderId || null);
    });

    els.breadcrumb.addEventListener('click', function (event) {
      var button = event.target.closest('[data-crumb-id]');
      if (!button) return;
      navigate(button.dataset.crumbId || null);
    });

    els.fileList.addEventListener('click', handleFileAction);

    els.nameForm.addEventListener('submit', submitNameForm);
    els.nameInput.addEventListener('input', hideNameError);
    els.nameCancel.addEventListener('click', function () {
      els.nameDialog.close('cancel');
    });
    els.nameDialog.addEventListener('click', function (event) {
      if (event.target === els.nameDialog) els.nameDialog.close('cancel');
    });
    els.nameDialog.addEventListener('close', function () {
      dialogMode = null;
      hideNameError();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    els = {
      greeting: $('driveGreeting'),
      summary: $('driveSummary'),
      avatar: $('driveAvatar'),
      userName: $('driveUserName'),
      userEmail: $('driveUserEmail'),
      storagePercent: $('storagePercent'),
      storageBar: $('storageBar'),
      storageTrack: $('storageTrack'),
      storageUsed: $('storageUsed'),
      storageQuota: $('storageQuota'),
      driveNav: $('driveNav'),
      search: $('driveSearch'),
      searchClear: $('driveSearchClear'),
      viewButtons: Array.prototype.slice.call(document.querySelectorAll('[data-view]')),
      newFolderBtn: $('newFolderBtn'),
      uploadBtn: $('uploadBtn'),
      fileInput: $('fileInput'),
      breadcrumb: $('breadcrumb'),
      driveCount: $('driveCount'),
      fileListHead: $('fileListHead'),
      fileList: $('fileList'),
      empty: $('driveEmpty'),
      emptyTitle: $('emptyTitle'),
      emptyText: $('emptyText'),
      emptyAction: $('emptyAction'),
      nameDialog: $('nameDialog'),
      nameForm: $('nameForm'),
      nameDialogIcon: $('nameDialogIcon'),
      nameDialogTitle: $('nameDialogTitle'),
      nameDialogDesc: $('nameDialogDesc'),
      nameLabel: $('nameLabel'),
      nameInput: $('nameInput'),
      nameError: $('nameError'),
      nameSubmit: $('nameSubmit'),
      nameCancel: $('nameCancel')
    };
    els.nameField = els.nameInput.closest('.field');

    renderAccount();
    if (!Y.auth.isLoggedIn()) return;
    updateViewButtons();
    bindEvents();
    renderAll();
  });
})();
