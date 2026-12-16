import { GAMES, colorOf, isOpen } from './games.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// 학습 지도: 동그라미 12개를 줄로 잇는다. 아직 안 연 칸은 흐리게.
function renderMap() {
  const map = document.getElementById('map');
  const openCount = GAMES.filter(isOpen).length;
  map.setAttribute('aria-label', `학습 지도 ${GAMES.length}칸 중 ${openCount}칸 열림`);

  GAMES.forEach((game, i) => {
    if (i > 0) map.append(el('span', 'line'));
    const dot = el('span', isOpen(game) ? 'dot' : 'dot locked', String(game.stage));
    dot.style.setProperty('--accent', `var(--${colorOf(game.stage)})`);
    dot.title = `${game.title} (${game.age})`;
    map.append(dot);
  });
}

// 게임 카드: 번호 · 나이 · 이름 · 한 줄 설명 · 버튼(열린 칸만 누를 수 있다)
function renderCards() {
  const grid = document.getElementById('grid');

  for (const game of GAMES) {
    const card = el('article', 'card');
    card.style.setProperty('--accent', `var(--${colorOf(game.stage)})`);

    const top = el('div', 'card-top');
    const num = el('span', 'stage-num', String(game.stage));
    num.setAttribute('aria-hidden', 'true');
    top.append(num, el('span', 'age-tag', game.age));

    let button;
    if (isOpen(game)) {
      button = el('a', 'play-btn');
      button.href = game.path;
      button.setAttribute('aria-label', `${game.title} 실행하기`);
      const arrow = el('span', 'arrow', '→');
      arrow.setAttribute('aria-hidden', 'true');
      button.append(el('span', '', '실행'), arrow);
    } else {
      button = el('span', 'play-btn soon', '준비 중');
      button.setAttribute('aria-disabled', 'true');
    }

    card.append(top, el('h2', '', `${game.stage}단계 · ${game.title}`), el('p', '', game.desc), button);
    grid.append(card);
  }
}

renderMap();
renderCards();
