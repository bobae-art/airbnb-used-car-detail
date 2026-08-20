import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

async function readOrEmpty(path) {
  try {
    return await readFile(join(process.cwd(), path), 'utf8');
  } catch {
    return '';
  }
}

test('renders the localized vehicle summary and six price rows', async () => {
  const html = await readOrEmpty('index.html');
  for (const text of [
    '2014 MINI 컨버터블 쿠퍼 S',
    '1,519만원',
    '98,827km',
    '가격 변동 내역',
  ]) {
    assert.match(html, new RegExp(text));
  }
  assert.equal((html.match(/data-history-row/g) ?? []).length, 6);
});

test('renders Korean specs, seller details and sticky CTA copy', async () => {
  const html = await readOrEmpty('index.html');
  for (const text of [
    '차량 주요 정보',
    '외장 색상 · 화이트 실버',
    '내장 색상 · 카본 블랙',
    '보배모터스 강남전시장',
    '전화하기',
    '구매 가능 여부 확인',
  ]) {
    assert.match(html, new RegExp(text));
  }
});

test('defines Airbnb style tokens and a centered 412px mobile canvas', async () => {
  const css = await readOrEmpty('styles.css');
  assert.match(css, /--coral:\s*#ff385c/i);
  assert.match(css, /--ink:\s*#222222/i);
  assert.match(css, /\.app-shell\s*{[^}]*width:\s*min\(100%,\s*412px\)/s);
  assert.match(css, /\.sticky-cta\s*{[^}]*position:\s*fixed/s);
  assert.match(css, /overflow-x:\s*hidden/);
});

test('exports predictable state helpers for the interactive controls', async () => {
  const scriptUrl = pathToFileURL(join(process.cwd(), 'script.js')).href;
  const controls = await import(scriptUrl).catch(() => ({}));

  assert.equal(typeof controls.toggleState, 'function');
  assert.equal(typeof controls.nextFavoriteState, 'function');
  assert.equal(controls.toggleState(false), true);
  assert.equal(controls.toggleState(true), false);
  assert.equal(controls.nextFavoriteState(false), true);
});

test('documents the live URL and configures a GitHub Pages deployment', async () => {
  const readme = await readOrEmpty('README.md');
  const workflow = await readOrEmpty('.github/workflows/pages.yml');

  assert.match(readme, /https:\/\/bobae-art\.github\.io\/airbnb-used-car-detail\//);
  assert.match(workflow, /actions\/configure-pages@v5/);
  assert.match(workflow, /enablement:\s*true/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
});
