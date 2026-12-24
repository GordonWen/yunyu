(function () {
  var Y = window.Yunyu;

  document.addEventListener('DOMContentLoaded', function () {
    var articles = Y.articles.getFeatured();
    var latest = articles.slice(0, 3);
    var grid = document.getElementById('latestPosts');
    if (grid) {
      grid.innerHTML = latest.map(Y.ui.postCardHTML).join('');
    }

    var lead = articles[0];
    if (lead) {
      var noteLink = document.getElementById('heroNoteLink');
      var noteCategory = document.getElementById('heroNoteCategory');
      var noteTitle = document.getElementById('heroNoteTitle');
      var noteDate = document.getElementById('heroNoteDate');
      var noteGlyph = document.getElementById('heroNoteGlyph');
      if (noteLink) noteLink.setAttribute('href', 'article.html?slug=' + encodeURIComponent(lead.slug));
      if (noteCategory) noteCategory.textContent = lead.kicker;
      if (noteTitle) noteTitle.textContent = lead.title;
      if (noteDate) noteDate.textContent = lead.dateLabel + ' · ' + lead.relativeLabel;
      if (noteGlyph) noteGlyph.textContent = lead.glyph;
    }

    var stats = Y.drive.getStats();
    var setText = function (id, value) {
      var node = document.getElementById(id);
      if (node) node.textContent = value;
    };
    setText('statArticles', articles.length + ' 篇');
    setText('statFiles', stats.files + ' 个');
    setText('statUsed', Y.ui.formatBytes(stats.used));
    setText('statTotal', Y.ui.formatBytes(Y.drive.quota));

    var usageBar = document.getElementById('heroUsageBar');
    var usageText = document.getElementById('heroUsageText');
    var usageTrack = document.getElementById('heroUsageTrack');
    var percent = Math.round(stats.percent);
    if (usageBar) usageBar.style.width = Math.max(percent, 3) + '%';
    if (usageText) usageText.textContent = '已使用 ' + percent + '%';
    if (usageTrack) usageTrack.setAttribute('aria-valuenow', String(percent));
  });
})();
