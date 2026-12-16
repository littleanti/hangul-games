import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { GAMES, colorOf, isOpen } from '../hub/games.js';

// docs/PRD.md §2 학습 지도 순서
const PRD_TITLES = [
  '초성 퀴즈', '모음 찾기', '음절 조립소', '순우리말 어휘망', '합성어 쪼개기', '형태소 탐정',
  '한자 뿌리 분해', '어휘력 세계수', '문장 단서 정원', '문해력 해독기', '사자성어 받아쓰기', '사자성어 크로스워드',
];

test('학습 지도는 12칸, 1단계부터 순서대로', () => {
  assert.deepEqual(GAMES.map((g) => g.stage), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
});

test('게임 이름은 PRD 학습 지도와 같다', () => {
  assert.deepEqual(GAMES.map((g) => g.title), PRD_TITLES);
});

test('칸마다 나이와 한 줄 설명이 있다', () => {
  for (const g of GAMES) {
    assert.ok(g.age.trim(), `${g.stage}칸 나이`);
    assert.ok(g.desc.trim(), `${g.stage}칸 설명`);
  }
});

test('지금 열린 칸은 1칸 초성 퀴즈 하나', () => {
  assert.deepEqual(GAMES.filter(isOpen).map((g) => g.stage), [1]);
});

test('열린 칸의 경로는 상대 경로이고 실제 게임 폴더를 가리킨다', () => {
  for (const g of GAMES.filter(isOpen)) {
    assert.match(g.path, /^\.\/games\/[a-z0-9-]+\/$/);
    const page = new URL(`../${g.path.slice(2)}index.html`, import.meta.url);
    assert.ok(existsSync(page), `${g.path}index.html`);
  }
});

test('칸 색은 코랄 → 민트 → 노랑 차례', () => {
  assert.deepEqual([1, 2, 3, 4, 12].map(colorOf), ['coral', 'mint', 'yellow', 'coral', 'yellow']);
});
