// 초성 퀴즈 화면: 시작 → 문제 → 끝.
import { WORDS } from './words.js';
import { toChoseong, pickQuestions, QUESTIONS_PER_ROUND } from './quiz.js';

const $ = (id) => document.getElementById(id);
const SCREENS = ['start', 'play', 'end'];

let questions = [];
let index = 0;
let score = 0;

function show(name) {
  for (const s of SCREENS) $(`${s}-screen`).hidden = s !== name;
}

function startGame() {
  questions = pickQuestions(WORDS, QUESTIONS_PER_ROUND);
  index = 0;
  score = 0;
  show('play');
  showQuestion();
}

function showQuestion() {
  const q = questions[index];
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
  $('final-score').textContent = score;
  $('final-total').textContent = questions.length;
  show('end');
}

$('start-btn').addEventListener('click', startGame);
$('check-btn').addEventListener('click', revealAnswer);
$('correct-btn').addEventListener('click', () => markAnswer(true));
$('wrong-btn').addEventListener('click', () => markAnswer(false));
$('again-btn').addEventListener('click', startGame);
