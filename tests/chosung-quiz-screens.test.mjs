// 초성 퀴즈 화면 테스트 — 버튼을 누르면 어느 화면이 보이는지.
// 화면 코드(main.js)는 브라우저의 document가 필요해서, 버튼 이동에 쓰는 만큼만 흉내 낸 가짜 document로 불러온다.
import { test } from 'node:test';
import assert from 'node:assert/strict';

function fakeElement(extra = {}) {
  const listeners = {};
  return {
    hidden: false,
    textContent: '',
    dataset: {},
    classList: { add() {}, remove() {} },
    addEventListener(type, fn) { listeners[type] = fn; },
    click() { listeners.click?.(); },
    ...extra,
  };
}

const elements = new Map();
const levelButtons = [1, 2, 3].map((n) => fakeElement({ dataset: { level: String(n) } }));
globalThis.document = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, fakeElement());
    return elements.get(id);
  },
  querySelectorAll(selector) {
    return selector === '.level-btn' ? levelButtons : [];
  },
};
await import('../games/chosung-quiz/main.js');

const $ = (id) => document.getElementById(id);
const visibleScreen = () => ['start', 'play', 'end'].filter((s) => !$(`${s}-screen`).hidden);

function answer(count) {
  for (let i = 0; i < count; i++) {
    $('check-btn').click();
    $('correct-btn').click();
  }
}

test('레벨 버튼을 누르면 문제 화면이 보인다', () => {
  levelButtons[0].click();
  assert.deepEqual(visibleScreen(), ['play']);
});

test('게임 중에 홈으로를 누르면 점수 화면이 아니라 처음 화면이 보인다', () => {
  levelButtons[1].click();
  answer(2);
  $('quit-btn').click();
  assert.deepEqual(visibleScreen(), ['start']);
});

test('끝난 화면에서 홈으로를 누르면 처음 화면이 보인다', () => {
  levelButtons[0].click();
  answer(10);
  assert.deepEqual(visibleScreen(), ['end']);
  $('home-btn').click();
  assert.deepEqual(visibleScreen(), ['start']);
});
