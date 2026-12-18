import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toChoseong, pickQuestions, wordsForLevel, LEVELS, QUESTIONS_PER_ROUND } from '../games/chosung-quiz/quiz.js';
import { WORDS } from '../games/chosung-quiz/words.js';

const lengthOf = (w) => [...w.word].length;

test('레벨: 1 = 1~2글자, 2 = 3글자, 3 = 4글자 이상', () => {
  assert.deepEqual(LEVELS.map((l) => l.level), [1, 2, 3]);
  assert.ok(wordsForLevel(WORDS, 1).every((w) => lengthOf(w) <= 2));
  assert.ok(wordsForLevel(WORDS, 2).every((w) => lengthOf(w) === 3));
  assert.ok(wordsForLevel(WORDS, 3).every((w) => lengthOf(w) >= 4));
  assert.ok(wordsForLevel(WORDS, 3).some((w) => w.word === '아이스크림'));
});

test('레벨: 세 레벨을 합치면 빠짐도 겹침도 없이 전체 단어', () => {
  const all = LEVELS.flatMap((l) => wordsForLevel(WORDS, l.level).map((w) => w.word));
  assert.equal(all.length, WORDS.length);
  assert.equal(new Set(all).size, WORDS.length);
});

test('레벨: 없는 레벨은 오류', () => {
  assert.throws(() => wordsForLevel(WORDS, 4), RangeError);
});

test('초성 뽑기: 사과 → ㅅㄱ', () => {
  assert.equal(toChoseong('사과'), 'ㅅㄱ');
});

test('초성 뽑기: 된소리, 받침, 한 글자, 긴 단어', () => {
  assert.equal(toChoseong('딸기'), 'ㄸㄱ');
  assert.equal(toChoseong('꽃'), 'ㄲ');
  assert.equal(toChoseong('빵'), 'ㅃ');
  assert.equal(toChoseong('아이스크림'), 'ㅇㅇㅅㅋㄹ');
  assert.equal(toChoseong('가힣'), 'ㄱㅎ');
});

test('초성 뽑기: 한글 글자가 아니면 그대로 둔다', () => {
  assert.equal(toChoseong('TV 2대'), 'TV 2ㄷ');
  assert.equal(toChoseong('ㄱ'), 'ㄱ');
});

test('한 판은 10문제', () => {
  assert.equal(QUESTIONS_PER_ROUND, 10);
});

test('문제 뽑기: 10개, 겹치지 않고, 모두 단어 목록에서', () => {
  for (let round = 0; round < 50; round++) {
    const picked = pickQuestions(WORDS, QUESTIONS_PER_ROUND);
    assert.equal(picked.length, 10);
    assert.equal(new Set(picked.map((q) => q.word)).size, 10);
    for (const q of picked) assert.ok(WORDS.includes(q));
  }
});

test('문제 뽑기: 원래 목록은 바꾸지 않는다', () => {
  const before = WORDS.map((w) => w.word).join();
  pickQuestions(WORDS, QUESTIONS_PER_ROUND);
  assert.equal(WORDS.map((w) => w.word).join(), before);
});

test('문제 뽑기: 단어가 모자라면 있는 만큼만', () => {
  assert.equal(pickQuestions(WORDS.slice(0, 3), 10).length, 3);
});

test('문제 뽑기: 같은 random이면 같은 순서', () => {
  const seq = () => { let x = 0.37; return () => (x = (x * 9301 + 0.49297) % 1); };
  const a = pickQuestions(WORDS, 10, seq()).map((q) => q.word);
  const b = pickQuestions(WORDS, 10, seq()).map((q) => q.word);
  assert.deepEqual(a, b);
});

test('단어: 35개, 다섯 종류 7개씩', () => {
  assert.equal(WORDS.length, 35);
  const byCategory = {};
  for (const w of WORDS) byCategory[w.category] = (byCategory[w.category] ?? 0) + 1;
  assert.deepEqual(byCategory, { 과일: 7, 동물: 7, 탈것: 7, 음식: 7, 자연: 7 });
});

test('레벨: 어느 레벨을 골라도 한 판(10문제)이 다 나온다', () => {
  for (const { level } of LEVELS) {
    assert.ok(wordsForLevel(WORDS, level).length >= QUESTIONS_PER_ROUND, `레벨 ${level}`);
    assert.equal(pickQuestions(wordsForLevel(WORDS, level), QUESTIONS_PER_ROUND).length, 10, `레벨 ${level}`);
  }
});

test('단어: 모두 한글이고 그림(이모지)이 있다', () => {
  for (const w of WORDS) {
    assert.match(w.word, /^[가-힣]+$/, w.word);
    assert.ok(w.emoji && !/[가-힣A-Za-z]/.test(w.emoji), w.word);
  }
});

test('단어: 같은 단어도, 같은 초성도 없다', () => {
  assert.equal(new Set(WORDS.map((w) => w.word)).size, WORDS.length);
  assert.equal(new Set(WORDS.map((w) => toChoseong(w.word))).size, WORDS.length);
});
