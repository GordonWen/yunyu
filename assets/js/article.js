(function () {
  var Y = window.Yunyu;

  function renderBlocks(blocks) {
    var esc = Y.ui.escapeHTML;
    return blocks
      .map(function (block) {
        switch (block.type) {
          case 'h2':
            return '<h2>' + esc(block.text) + '</h2>';
          case 'h3':
            return '<h3>' + esc(block.text) + '</h3>';
          case 'quote':
            return '<blockquote><p>' + esc(block.text) + '</p></blockquote>';
          case 'list':
            return '<ul>' + block.items.map(function (item) { return '<li>' + esc(item) + '</li>'; }).join('') + '</ul>';
          case 'code':
            return (
              '<div class="code-block"><span class="code-lang">' + esc(block.lang) + '</span>' +
              '<pre><code>' + esc(block.text) + '</code></pre></div>'
            );
          case 'note':
            return (
              '<aside class="article-note"><span class="note-icon">' + Y.ui.icon('sparkles') + '</span>' +
              '<div><strong>记一笔</strong><p>' + esc(block.text) + '</p></div></aside>'
            );
          default:
            return '<p>' + esc(block.text) + '</p>';
        }
      })
      .join('');
  }

  function navCard(article, direction) {
    if (!article) return '<span class="article-nav-card is-empty" aria-hidden="true"></span>';
    var isNewer = direction === 'newer';
    return (
      '<a class="article-nav-card ' + (isNewer ? 'is-newer' : 'is-older') + '" href="article.html?slug=' +
      encodeURIComponent(article.slug) + '">' +
      '<span class="article-nav-dir">' + (isNewer ? Y.ui.icon('arrow-left') + '较新一篇' : '较早一篇' + Y.ui.icon('arrow-right')) + '</span>' +
      '<strong>' + Y.ui.escapeHTML(article.title) + '</strong>' +
      '</a>'
    );
  }

  document.addEventListener('DOMContentLoaded', function () {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug');
    var list = Y.articles.getFeatured();
    var article = slug ? Y.articles.getBySlug(slug) : null;
    var view = document.getElementById('articleView');
    var missing = document.getElementById('articleMissing');

    if (!article) {
      view.hidden = true;
      missing.hidden = false;
      document.title = '文章未找到 · 云屿';
      return;
    }

    document.title = article.title + ' · 云屿';
    var setText = function (id, value) {
      var node = document.getElementById(id);
      if (node) node.textContent = value;
    };

    setText('articleCrumbCategory', article.category);
    setText('articleCategory', article.category);
    setText('articleTitle', article.title);
    setText('articleLead', article.excerpt);
    setText('articleReadTime', article.readTime + ' 分钟阅读');
    var dateNode = document.getElementById('articleDate');
    if (dateNode) {
      dateNode.textContent = article.dateLabel + ' · ' + article.relativeLabel;
      dateNode.setAttribute('datetime', article.dateISO);
    }
    var cover = document.getElementById('articleCover');
    if (cover) cover.innerHTML = Y.ui.coverHTML(article, 'article-cover-inner');
    var body = document.getElementById('articleBody');
    if (body) body.innerHTML = renderBlocks(article.content);
    var tags = document.getElementById('articleTags');
    if (tags) {
      tags.innerHTML = article.tags
        .map(function (tag) { return '<span class="tag tag-soft">#' + Y.ui.escapeHTML(tag) + '</span>'; })
        .join('');
    }

    var index = list.findIndex(function (item) {
      return item.slug === article.slug;
    });
    var nav = document.getElementById('articleNav');
    if (nav) {
      nav.innerHTML =
        navCard(index > 0 ? list[index - 1] : null, 'newer') +
        navCard(index < list.length - 1 ? list[index + 1] : null, 'older');
    }
  });
})();
