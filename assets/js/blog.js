(function () {
  var Y = window.Yunyu;

  document.addEventListener('DOMContentLoaded', function () {
    var articles = Y.articles.getFeatured();
    var grid = document.getElementById('blogGrid');
    var searchInput = document.getElementById('blogSearch');
    var clearSearchBtn = document.getElementById('clearSearch');
    var chipsWrap = document.getElementById('categoryChips');
    var countNode = document.getElementById('blogCount');
    var emptyNode = document.getElementById('blogEmpty');
    var emptyReset = document.getElementById('emptyReset');
    var state = { category: '全部', query: '' };

    var categories = ['全部'];
    articles.forEach(function (article) {
      if (categories.indexOf(article.category) === -1) categories.push(article.category);
    });

    function filtered() {
      var query = state.query.trim().toLowerCase();
      return articles.filter(function (article) {
        var categoryOk = state.category === '全部' || article.category === state.category;
        if (!categoryOk) return false;
        if (!query) return true;
        var haystack = [article.title, article.excerpt, article.category].concat(article.tags).join(' ').toLowerCase();
        return haystack.indexOf(query) !== -1;
      });
    }

    function renderChips() {
      chipsWrap.innerHTML = categories
        .map(function (category) {
          var count = category === '全部'
            ? articles.length
            : articles.filter(function (article) {
                return article.category === category;
              }).length;
          var active = state.category === category;
          return (
            '<button type="button" class="chip' + (active ? ' is-active' : '') + '" data-category="' +
            Y.ui.escapeHTML(category) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
            Y.ui.escapeHTML(category) + '<span class="chip-count">' + count + '</span></button>'
          );
        })
        .join('');
    }

    function render() {
      var list = filtered();
      renderChips();
      clearSearchBtn.hidden = state.query.length === 0;
      countNode.textContent = state.query.trim() || state.category !== '全部'
        ? '找到 ' + list.length + ' 篇文章'
        : '共 ' + articles.length + ' 篇文章';
      if (list.length === 0) {
        grid.innerHTML = '';
        grid.hidden = true;
        emptyNode.hidden = false;
      } else {
        emptyNode.hidden = true;
        grid.hidden = false;
        grid.innerHTML = list.map(Y.ui.postCardHTML).join('');
      }
    }

    function clearSearch() {
      state.query = '';
      searchInput.value = '';
      render();
      searchInput.focus();
    }

    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      render();
    });

    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && searchInput.value) {
        event.preventDefault();
        clearSearch();
      }
    });

    clearSearchBtn.addEventListener('click', clearSearch);

    chipsWrap.addEventListener('click', function (event) {
      var chip = event.target.closest('[data-category]');
      if (!chip) return;
      state.category = chip.getAttribute('data-category');
      render();
    });

    emptyReset.addEventListener('click', function () {
      state.category = '全部';
      state.query = '';
      searchInput.value = '';
      render();
    });

    render();
  });
})();
