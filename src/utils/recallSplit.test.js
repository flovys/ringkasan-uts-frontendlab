import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { splitTermAndExplanation } from './recallSplit.js';

function toText(nodes) {
  return nodes
    .map((n) => {
      if (typeof n === 'string') return n;
      if (n && typeof n === 'object' && n.props && n.props.children) {
        return Array.isArray(n.props.children)
          ? toText(n.props.children)
          : String(n.props.children);
      }
      return '';
    })
    .join('');
}

test('keeps introductory prompt ending with colon visible', () => {
  const children = [
    'Aplikasi web modern bekerja dengan pola ',
    createElement('strong', null, 'Klien–Server'),
    ':',
  ];
  const res = splitTermAndExplanation(children);
  assert.equal(res.mode, 'visible');
  assert.equal(res.explanationNodes.length, 0);
});

test('splits leading strong term with colon and keeps term visible', () => {
  const children = [
    createElement('strong', null, 'UI/UX Designer'),
    ': menyerahkan wireframe prototipe.',
  ];
  const res = splitTermAndExplanation(children);
  assert.equal(res.mode, 'split');
  assert.equal(toText(res.termNodes), 'UI/UX Designer:');
  assert.equal(toText(res.explanationNodes), ' menyerahkan wireframe prototipe.');
});

test('splits term with parenthetical abbreviation before colon', () => {
  const children = [
    createElement('strong', null, 'LCP'),
    ' (',
    createElement('em', null, 'Largest Contentful Paint'),
    '): kecepatan konten utama tampil → ',
    createElement('strong', null, '≤ 2,5 detik'),
    '.',
  ];
  const res = splitTermAndExplanation(children);
  assert.equal(res.mode, 'split');
  assert.equal(toText(res.termNodes), 'LCP (Largest Contentful Paint):');
  assert.equal(toText(res.explanationNodes), ' kecepatan konten utama tampil → ≤ 2,5 detik.');
});

test('splits Sub-CPMK header before em-dash', () => {
  const children = [
    createElement('strong', null, 'Sub-CPMK:'),
    ' ',
    createElement('code', null, 'CPMK061-1'),
    ' — Mampu menjelaskan konsep dasar frontend.',
  ];
  const res = splitTermAndExplanation(children);
  assert.equal(res.mode, 'split');
  assert.equal(toText(res.termNodes), 'Sub-CPMK: CPMK061-1 — ');
  assert.equal(toText(res.explanationNodes), 'Mampu menjelaskan konsep dasar frontend.');
});

test('splits definition paragraph starting with bold term', () => {
  const children = [
    createElement('strong', null, 'Frontend development'),
    ' adalah pengembangan bagian aplikasi web di browser.',
  ];
  const res = splitTermAndExplanation(children);
  assert.equal(res.mode, 'split');
  assert.equal(toText(res.termNodes), 'Frontend development');
  assert.equal(
    toText(res.explanationNodes),
    ' adalah pengembangan bagian aplikasi web di browser.'
  );
});

test('masks plain explanation paragraphs and separates nested lists', () => {
  const plain = ['UI yang estetis belum tentu menghasilkan UX yang baik.'];
  const plainRes = splitTermAndExplanation(plain);
  assert.equal(plainRes.mode, 'mask-all');

  const withNested = [
    createElement('strong', null, 'WCAG 2.2 (Standar W3C aktif)'),
    ':',
    '\n',
    createElement('ul', null, createElement('li', null, 'Kontras 4,5:1')),
  ];
  const nestedRes = splitTermAndExplanation(withNested);
  assert.equal(nestedRes.mode, 'visible');
  assert.equal(nestedRes.nestedLists.length, 1);
});
