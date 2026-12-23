import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../app/static/js/completeness.js', import.meta.url), 'utf8');

test('切換完整度標籤時，既有與新繪製的標籤使用相同語言', () => {
  let refresh;
  const selector = {
    value: 'zh-Hant',
    addEventListener(event, handler) {
      assert.equal(event, 'change');
      refresh = handler;
    },
  };
  const codes = ['missing_required', 'needs_review', 'export_ready'];
  const nodes = codes.map(completeness => ({ dataset: { completeness } }));
  const badge = runInNewContext(script + '\ncompletenessBadge', {
    window: { addEventListener() {} },
    document: {
      getElementById: id => id === 'completeness-language' ? selector : {},
      querySelectorAll: () => nodes,
    },
    esc: String,
  });
  for (const [lang, labels] of [
    ['zh-Hant', ['缺必填', '需補資料', '可匯出']],
    ['en', ['Required fields missing', 'Needs review', 'Ready to export']],
  ]) {
    selector.value = lang;
    refresh();
    nodes.forEach((node, i) => {
      assert.equal(node.textContent, labels[i]);
      assert.equal(node.lang, lang);
      assert.ok(node.title.endsWith(labels[i]));
      assert.ok(badge(codes[i]).includes(`>${labels[i]}</span>`));
    });
  }
  assert.ok(badge('__proto__').includes('>Unknown</span>'));
  selector.value = 'fr';
  refresh();
  assert.equal(nodes[0].textContent, '缺必填');
});
