import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve('.');
const indexPath = path.join(root, 'index.html');
const wordsPath = path.join(root, 'data', 'words.js');
const cssPath = path.join(root, 'assets', 'css', 'deck.css');
const jsPath = path.join(root, 'assets', 'js', 'deck.js');

function loadWordsSandbox() {
  const code = fs.readFileSync(wordsPath, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return {
    words: sandbox.window.MVCOS_WORDS,
    meta: sandbox.window.MVCOS_DECK_META
  };
}

test('contains all 30 consecutive lessons (31 through 60)', () => {
  const { words, meta } = loadWordsSandbox();
  assert.equal(words.length, 30);
  const orders = words.map((w) => w.order);
  for (let n = 31; n <= 60; n++) {
    assert.ok(orders.includes(n), `Missing word order ${n}`);
  }
  assert.equal(meta.totalTargetWords, 30);
  assert.ok(meta.planned51_60.every((item) => item.ready === true), 'All 51-60 items must be ready');
});

test('all referenced images exist as WebP files', () => {
  const { words, meta } = loadWordsSandbox();
  assert.ok(fs.existsSync(path.join(root, meta.overview51_60)), `Missing overview image: ${meta.overview51_60}`);

  for (const w of words) {
    assert.ok(w.coreImage?.src?.endsWith('.webp'), `Core image must be .webp for ${w.word}`);
    assert.ok(fs.existsSync(path.join(root, w.coreImage.src)), `Missing core image: ${w.coreImage.src}`);
    for (const ext of w.extensionImages || []) {
      assert.ok(ext.src.endsWith('.webp'), `Extension image must be .webp for ${w.word}`);
      assert.ok(fs.existsSync(path.join(root, ext.src)), `Missing extension image: ${ext.src}`);
    }
  }
});

test('all 51-60 words satisfy collapsible detail, examples, collocations, and no 統測 year labels', () => {
  const { words } = loadWordsSandbox();
  const unit51_60 = words.filter((w) => w.order >= 51);
  assert.equal(unit51_60.length, 10);
  for (const w of unit51_60) {
    assert.equal(w.detailCollapsedByDefault, true, `${w.word} must collapse root detail by default`);
    assert.ok(w.exampleEn && w.exampleZh, `${w.word} must include exampleEn and exampleZh`);
    assert.ok(Array.isArray(w.collocations) && w.collocations.length >= 2, `${w.word} must include collocations`);
    const serialized = JSON.stringify(w);
    assert.ok(!/\d{3}年?統測/.test(serialized), `${w.word} must not contain 統測 year labels`);
  }
});

test('no leftover preview wording and entry index.html loads modular assets', () => {
  const html = fs.readFileSync(indexPath, 'utf8');
  const wordsCode = fs.readFileSync(wordsPath, 'utf8');
  const deckCode = fs.readFileSync(jsPath, 'utf8');
  assert.ok(!html.includes('預覽'), 'index.html should not contain preview copy');
  assert.ok(!wordsCode.includes('預覽'), 'data/words.js should not contain preview copy');
  assert.ok(!deckCode.includes('預覽'), 'assets/js/deck.js should not contain preview copy');
  assert.ok(html.includes('href="assets/css/deck.css"'));
  assert.ok(html.includes('src="data/words.js"'));
  assert.ok(html.includes('src="assets/js/deck.js"'));
  assert.ok(html.includes('id="btn-speed"'));
  assert.ok(html.includes('id="grid-search"'));
  assert.ok(fs.existsSync(cssPath));
});
