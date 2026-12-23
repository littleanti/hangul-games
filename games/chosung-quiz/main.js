// 초성 퀴즈 화면: 시작(레벨 고르기) → 문제 → 끝.
import { WORDS } from './words.js';
import { toChoseong, pickQuestions, wordsForLevel, praiseFor, QUESTIONS_PER_ROUND } from './quiz.js';

const $ = (id) => document.getElementById(id);
const SCREENS = ['start', 'play', 'end'];

let level = 1;
let questions = [];
let index = 0;
let score = 0;

function show(name) {
  for (const s of SCREENS) $(`${s}-screen`).hidden = s !== name;
}

/** 고른 레벨로 새 판을 시작한다. 레벨을 주지 않으면(다시 하기) 지난 레벨 그대로. */
function startGame(chosen = level) {
  level = chosen;
  questions = pickQuestions(wordsForLevel(WORDS, level), QUESTIONS_PER_ROUND);
  index = 0;
  score = 0;
  show('play');
  showQuestion();
}

function showQuestion() {
  const q = questions[index];
  $('current-num').textContent = index + 1;
  $('total-num').textContent = questions.length;
  $('score').textContent = score;
  $('progress-fill').style.width = `${(index / questions.length) * 100}%`; // 푼 문제만큼
  $('category').textContent = q.category;
  $('emoji').textContent = q.emoji;
  $('word').textContent = toChoseong(q.word);
  $('word').classList.remove('revealed');
  $('check-row').hidden = false;
  $('result-row').hidden = true;
}

function revealAnswer() {
  $('word').textContent = questions[index].word;
  $('word').classList.add('revealed');
  $('check-row').hidden = true;
  $('result-row').hidden = false;
}

function markAnswer(correct) {
  if (correct) score++;
  index++;
  if (index < questions.length) showQuestion();
  else showEnd();
}

function showEnd() {
  const praise = praiseFor(score, questions.length);
  $('end-emojis').textContent = praise.emojis;
  $('end-title').textContent = praise.title;
  $('final-score').textContent = score;
  $('final-total').textContent = questions.length;
  $('end-total').textContent = questions.length;
  $('accuracy').textContent = `정답률 ${Math.round((score / questions.length) * 100)}%`;
  show('end');
}

for (const btn of document.querySelectorAll('.level-btn')) {
  btn.addEventListener('click', () => startGame(Number(btn.dataset.level)));
}
$('check-btn').addEventListener('click', revealAnswer);
$('correct-btn').addEventListener('click', () => markAnswer(true));
$('wrong-btn').addEventListener('click', () => markAnswer(false));
$('again-btn').addEventListener('click', () => startGame());
$('quit-btn').addEventListener('click', () => show('start'));
$('home-btn').addEventListener('click', () => show('start'));
