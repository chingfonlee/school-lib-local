const completenessBadge = (() => {
  const resources = {
    'zh-Hant': {
      caption: '完整度標籤語言', description: '書目完整度：{status}',
      labels: { missing_required: '缺必填', needs_review: '需補資料', export_ready: '可匯出', unknown: '未知' },
    },
    en: {
      caption: 'Badge language', description: 'Completeness: {status}',
      labels: { missing_required: 'Required fields missing', needs_review: 'Needs review', export_ready: 'Ready to export', unknown: 'Unknown' },
    },
  };
  const fallback = resources['zh-Hant'];
  const selector = document.getElementById('completeness-language');
  const caption = document.getElementById('completeness-caption');

  function translate(status) {
    const key = Object.hasOwn(fallback.labels, status) ? status : 'unknown';
    const lang = resources[selector.value]?.labels[key] ? selector.value : 'zh-Hant';
    const messages = resources[lang];
    const label = messages.labels[key];
    const title = (messages.description || fallback.description).replace('{status}', () => label);
    return { key, label, title, lang };
  }

  function refresh() {
    caption.textContent = resources[selector.value]?.caption || fallback.caption;
    caption.lang = selector.value;
    document.querySelectorAll('[data-completeness]').forEach(node => {
      const { label, title, lang } = translate(node.dataset.completeness);
      node.textContent = label;
      node.title = title;
      node.lang = lang;
    });
  }
  selector.addEventListener('change', refresh);
  window.addEventListener('pageshow', refresh);
  refresh();

  return status => {
    const { key, label, title, lang } = translate(status);
    return `<span class="badge badge-${key}" data-completeness="${key}" lang="${lang}" title="${esc(title)}">${esc(label)}</span>`;
  };
})();
