// 학습 지도 12칸 — 쉬운 단계부터. path가 있는 게임만 열린 칸이다.
// 이름은 docs/PRD.md §2, 나이는 같은 표의 "대상" 칸.

export const GAMES = [
  { stage: 1, title: '초성 퀴즈', age: '유아~초저', desc: '초성 힌트를 보고 단어를 맞혀요. 한글과 친해지는 첫걸음!', path: './games/chosung-quiz/' },
  { stage: 2, title: '모음 찾기', age: '만 4~6세', desc: '모음을 찾고 같은 모음끼리 모아요. 음절 조립 준비 워밍업!' },
  { stage: 3, title: '음절 조립소', age: '만 4~6세', desc: '자음과 모음을 모아 글자를 만들어요. 받침까지 척척!' },
  { stage: 4, title: '순우리말 어휘망', age: '만 5~7세', desc: '관련된 낱말을 이어 어휘 그물을 넓혀가요.' },
  { stage: 5, title: '합성어 쪼개기', age: '만 6~7세', desc: '친숙한 낱말을 쪼개 뜻조각을 발견해요. 형태소의 첫 발견!' },
  { stage: 6, title: '형태소 탐정', age: '초 1~2', desc: '낱말을 쪼개 숨은 뜻조각을 찾는 탐정 놀이!' },
  { stage: 7, title: '한자 뿌리 분해', age: '만 8세', desc: '한자어를 거꾸로 쪼개 뿌리 글자를 찾아요.' },
  { stage: 8, title: '어휘력 세계수', age: '초 3~4', desc: '낱말 나무를 키우며 풍부한 어휘를 쌓아요.' },
  { stage: 9, title: '문장 단서 정원', age: '초 4~5', desc: '문장 속 단서로 알맞은 낱말을 채워요. 문맥 추론 첫걸음!' },
  { stage: 10, title: '문해력 해독기', age: '초 5~6', desc: '긴 글 속 핵심을 읽어내는 문해력 훈련소.' },
  { stage: 11, title: '사자성어 받아쓰기', age: '초 6~중1', desc: '사자성어를 한 음절씩 적어요. 자유 타자 준비 단계!' },
  { stage: 12, title: '사자성어 크로스워드', age: '초고~중1', desc: '사자성어로 채우는 십자말풀이. 어휘력의 끝판왕!' },
];

// 칸 색은 1칸부터 코랄 → 민트 → 노랑 차례 (style.css 이름표)
export const STAGE_COLORS = ['coral', 'mint', 'yellow'];

export function colorOf(stage) {
  return STAGE_COLORS[(stage - 1) % STAGE_COLORS.length];
}

export function isOpen(game) {
  return Boolean(game.path);
}
