const $ = id => document.getElementById(id);
const show = id => ['start', 'quiz', 'result'].forEach(s => $(s).hidden = s !== id);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

let list, i, score, answers;

const best = Number(localStorage.getItem('quizBest'));
if (best) $('best').textContent = `Your best score: ${best}/${QUESTIONS.length}`;

function start() {
  list = shuffle(QUESTIONS); i = 0; score = 0; answers = [];
  show('quiz'); showQuestion();
}

function showQuestion() {
  const item = list[i];
  $('counter').textContent = `Question ${i + 1} of ${list.length}`;
  $('score-live').textContent = `Score: ${score}`;
  $('fill').style.width = `${(i / list.length) * 100}%`;
  $('question').textContent = item.q;
  $('explain').textContent = '';
  $('next').hidden = true;
  $('options').innerHTML = '';
  item.options.forEach((text, idx) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.textContent = text; // textContent keeps tags like <nav> from being parsed as HTML
    b.addEventListener('click', () => choose(idx));
    $('options').appendChild(b);
  });
  $('options').firstChild.focus();
}

function choose(idx) {
  const item = list[i], btns = [...$('options').children];
  btns.forEach((b, k) => { b.disabled = true; if (k === item.answer) b.classList.add('correct'); });
  const right = idx === item.answer;
  if (right) score++; else btns[idx].classList.add('wrong');
  answers.push({ q: item.q, picked: item.options[idx], correct: item.options[item.answer], right });
  $('score-live').textContent = `Score: ${score}`;
  $('explain').textContent = (right ? 'Correct. ' : 'Not quite. ') + item.why;
  $('next').textContent = i === list.length - 1 ? 'See results' : 'Next question';
  $('next').hidden = false;
  $('next').focus();
}

function finish() {
  $('fill').style.width = '100%';
  const pct = Math.round((score / list.length) * 100);
  $('verdict').textContent = pct >= 80 ? 'Excellent work' : pct >= 50 ? 'Good effort' : 'Keep practising';
  $('final').textContent = `${score}/${list.length}`;
  $('summary').textContent = `You answered ${score} correctly and ${list.length - score} incorrectly (${pct}%).`;
  $('review').innerHTML = '';
  answers.forEach(a => {
    const li = document.createElement('li');
    li.className = a.right ? 'r-ok' : 'r-bad';
    li.textContent = `${a.q} Your answer: ${a.picked}.` + (a.right ? '' : ` Correct answer: ${a.correct}.`);
    $('review').appendChild(li);
  });
  if (score > (Number(localStorage.getItem('quizBest')) || 0)) localStorage.setItem('quizBest', score);
  show('result');
}

$('begin').addEventListener('click', start);
$('retry').addEventListener('click', start);
$('next').addEventListener('click', () => { if (++i < list.length) showQuestion(); else finish(); });
