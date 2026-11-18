/* 见联会存档 · 机制总览（列表与搜索，数据来自 data.js） */
(function () {
  'use strict';

  var data = window.WC_DATA;
  if (!data) return;

  var listEl = document.getElementById('mech-index');
  if (!listEl) return;

  var input = document.getElementById('mech-search-input');
  var countEl = document.getElementById('mech-search-count');
  var emptyEl = document.getElementById('mech-index-empty');

  var mechanisms = data.mechanisms || [];
  var seasons = data.seasons || [];

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalize(text) {
    return String(text == null ? '' : text).toLowerCase().replace(/\s+/g, '');
  }

  /* 在已转义的文本上高亮关键词（关键词同样先转义，替换因此是安全的）。 */
  function highlight(text, query) {
    var safe = esc(text);
    var terms = String(query == null ? '' : query).trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return safe;
    var pattern = terms.map(function (term) {
      return esc(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('|');
    return safe.replace(new RegExp(pattern, 'gi'), function (match) {
      return '<mark>' + match + '</mark>';
    });
  }

  function seasonLabels(mech) {
    return (mech.seasons || [])
      .map(function (id) {
        var season = seasons.find(function (item) { return item.id === id; });
        return season ? (season.short || season.title) : id;
      })
      .join(' · ');
  }

  /* body 用于正文搜索：简介、说明、规则全文，另含出现过的届次名称。 */
  function bodyText(mech) {
    var parts = [mech.tagline, mech.note];
    (mech.rule || []).forEach(function (line) { parts.push(line); });
    (mech.extras || []).forEach(function (extra) { parts.push(extra.text); });
    parts.push(seasonLabels(mech));
    return parts.filter(Boolean).join(' ');
  }

  /* 搜索时额外展示命中关键词的那条规则或补充说明；未搜索时不渲染该行。 */
  function matchSnippet(mech, query) {
    var q = normalize(query);
    if (!q) return '';
    var pool = (mech.rule || []).concat((mech.extras || []).map(function (extra) { return extra.text; }));
    var hit = pool.find(function (line) { return normalize(line).indexOf(q) !== -1; });
    return hit || '';
  }

  function render(query) {
    var q = normalize(query);
    var matched = mechanisms.map(function (mech, index) {
      if (!q) return { mech: mech, index: index, rank: 2 };
      var byName = normalize(mech.name).indexOf(q) !== -1;
      var byBody = normalize(bodyText(mech)).indexOf(q) !== -1;
      if (!byName && !byBody) return null;
      return { mech: mech, index: index, rank: byName ? 0 : 1 };
    }).filter(Boolean);

    /* 名称命中的结果排在正文命中的结果前面，同组内保持声明顺序。 */
    matched.sort(function (a, b) {
      return a.rank - b.rank || a.index - b.index;
    });

    listEl.innerHTML = matched.map(function (entry) {
      var mech = entry.mech;
      var term = query.trim();
      var snippet = matchSnippet(mech, term);
      return '' +
        '<a class="mech-index-item" href="' + esc(mech.page.split('/').pop()) + '">' +
          '<span class="mech-index-figure' + (mech.image ? '' : ' is-empty') + '">' +
            (mech.image
              ? '<img src="../' + esc(mech.image) + '" alt="' + esc(mech.name) + '机制图标" loading="lazy">'
              : '<span class="mech-glyph" aria-hidden="true">🧩</span>') +
          '</span>' +
          '<span class="mech-index-body">' +
            '<span class="mech-index-name">' + highlight(mech.name, term) + '</span>' +
            '<span class="mech-index-tagline">' + highlight(mech.tagline, term) + '</span>' +
            (snippet ? '<span class="mech-index-rule">' + highlight(snippet, term) + '</span>' : '') +
            '<span class="mech-index-meta">' + highlight(seasonLabels(mech), term) + '</span>' +
          '</span>' +
        '</a>';
    }).join('');

    if (countEl) {
      countEl.textContent = q
        ? '找到 ' + matched.length + ' 个'
        : '共 ' + mechanisms.length + ' 个机制';
    }
    if (emptyEl) emptyEl.hidden = matched.length !== 0;
  }

  render('');

  if (input) {
    input.addEventListener('input', function () {
      render(input.value);
    });
    /* 打开页面时若带有 ?q= 参数（例如从别处跳转），直接进入该搜索结果。 */
    var preset = new URLSearchParams(window.location.search).get('q');
    if (preset) {
      input.value = preset;
      render(preset);
    }
  }
})();
