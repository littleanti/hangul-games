// 초성 퀴즈 화면 테스트 — 버튼을 누르면 어느 화면이 보이는지.
// 화면 코드(main.js)는 브라우저의 document가 필요해서, 버튼 이동에 쓰는 만큼만 흉내 낸 가짜 document로 불러온다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WORDS } from '../games/chosung-quiz/words.js';

function fakeElement(extra = {}) {
  const listeners = {};
  return {
    hidden: false,
    textContent: '',
    dataset: {},
    style: {},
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

/** 문제 화면 머리줄에 지금 보이는 것: 번호, 전체 문제 수, 맞힌 개수, 막대 길이 */
const status = () => ({
  number: Number($('current-num').textContent),
  total: Number($('total-num').textContent),
  score: Number($('score').textContent),
  bar: $('progress-fill').style.width,
});

test('문제를 풀 때마다 번호·맞힌 개수·막대가 바뀐다', () => {
  levelButtons[0].click();
  assert.deepEqual(status(), { number: 1, total: 10, score: 0, bar: '0%' });
  answer(2);
  assert.deepEqual(status(), { number: 3, total: 10, score: 2, bar: '20%' });
  $('check-btn').click();
  $('wrong-btn').click();
  assert.deepEqual(status(), { number: 4, total: 10, score: 2, bar: '30%' });
});

test('그림마다 맞는 종류가 보인다', () => {
  for (const button of levelButtons) {
    button.click();
    for (let i = 0; i < 10; i++) {
      const shown = WORDS.find((w) => w.emoji === $('emoji').textContent);
      assert.equal($('category').textContent, shown.category, shown.word);
      answer(1);
    }
  }
});

test('그만두고 새로 시작하면 번호·맞힌 개수·막대가 처음으로 돌아간다', () => {
  levelButtons[1].click();
  answer(5);
  $('quit-btn').click();
  levelButtons[1].click();
  assert.deepEqual(status(), { number: 1, total: 10, score: 0, bar: '0%' });
});

/** 한 판을 끝까지 푼다. 앞의 correct개만 맞히고 나머지는 틀린다. */
function playRound(correct) {
  levelButtons[0].click();
  answer(correct);
  for (let i = correct; i < 10; i++) {
    $('check-btn').click();
    $('wrong-btn').click();
  }
}

test('끝 화면의 이모지와 칭찬이 맞힌 개수에 따라 바뀐다', () => {
  const praise = {};
  for (const correct of [10, 7, 6, 3]) {
    playRound(correct);
    assert.deepEqual(visibleScreen(), ['end']);
    assert.equal(Number($('final-score').textContent), correct);
    praise[correct] = `${$('end-emojis').textContent} ${$('end-title').textContent}`;
  }
  assert.deepEqual(praise, {
    10: '🏆👑✨ 완벽해요! 천재!',
    7: '🎉⭐🎊 정말 잘했어요!',
    6: '😊👍💫 잘했어요!',
    3: '💪🌱📚 다시 해볼까요?',
  });
});

test('끝 화면에 전체 문제 수와 정답률이 보인다', () => {
  for (const [correct, accuracy] of [[10, '정답률 100%'], [7, '정답률 70%'], [0, '정답률 0%']]) {
    playRound(correct);
    assert.equal(Number($('end-total').textContent), 10);
    assert.equal($('accuracy').textContent, accuracy);
  }
});
