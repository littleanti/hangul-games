// 초성 퀴즈의 규칙. 화면과 떨어진 순수 함수라 브라우저 없이 Node로 테스트한다.

export const QUESTIONS_PER_ROUND = 10;

/** 레벨은 글자 수로 나눈다. 레벨 1 = 1~2글자, 레벨 2 = 3글자, 레벨 3 = 4글자 이상. */
export const LEVELS = [
  { level: 1, min: 1, max: 2 },
  { level: 2, min: 3, max: 3 },
  { level: 3, min: 4, max: Infinity },
];

/** 고른 레벨의 글자 수에 맞는 단어만 돌려준다. 원래 목록은 바꾸지 않는다. */
export function wordsForLevel(words, level) {
  const range = LEVELS.find((l) => l.level === level);
  if (!range) throw new RangeError(`없는 레벨: ${level}`);
  return words.filter((w) => {
    const length = [...w.word].length;
    return length >= range.min && length <= range.max;
  });
}

const CHOSEONG = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
const HANGUL_FIRST = 0xac00; // 가
const HANGUL_LAST = 0xd7a3; // 힣
const PER_CHOSEONG = 21 * 28; // 초성 하나에 딸린 글자 수 (중성 21 × 종성 28)

/** 단어의 초성만 뽑는다. 사과 → ㅅㄱ. 완성형 한글이 아닌 글자는 그대로 둔다. */
export function toChoseong(word) {
  let out = '';
  for (const ch of word) {
    const code = ch.codePointAt(0);
    out += code >= HANGUL_FIRST && code <= HANGUL_LAST
      ? CHOSEONG[Math.floor((code - HANGUL_FIRST) / PER_CHOSEONG)]
      : ch;
  }
  return out;
}

/**
 * 단어 목록에서 겹치지 않게 count개를 무작위로 뽑는다. 원래 목록은 바꾸지 않는다.
 * random은 0 이상 1 미만의 수를 돌려주는 함수(테스트에서 바꿔 끼운다).
 */
export function pickQuestions(words, count, random = Math.random) {
  const pool = words.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

/** 끝났을 때의 칭찬. 위에서부터 맞힌 비율이 from 이상인 첫 단계를 쓴다. */
const PRAISES = [
  { from: 1, title: '완벽해요! 천재!', emojis: '🏆👑✨' },
  { from: 0.7, title: '정말 잘했어요!', emojis: '🎉⭐🎊' },
  { from: 0.4, title: '잘했어요!', emojis: '😊👍💫' },
  { from: 0, title: '다시 해볼까요?', emojis: '💪🌱📚' },
];

/** 맞힌 만큼 다른 칭찬을 고른다. */
export function praiseFor(score, total) {
  const rate = total > 0 ? score / total : 0;
  return PRAISES.find((p) => rate >= p.from);
}
