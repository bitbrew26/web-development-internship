const projects = [
  { title: 'Tempo Landing Page', desc: 'Responsive landing page with a working focus timer.', tags: ['HTML', 'CSS', 'JS'], color: '#cfc9ff', demo: '../task1-landing-page/index.html', code: 'https://github.com/your-username/your-repo' },
  { title: 'Weather Forecast', desc: 'Search any city and see live weather and a 5-day forecast.', tags: ['Fetch API', 'JSON'], color: '#b8e0f6', demo: '../task3-weather-app/index.html', code: 'https://github.com/your-username/your-repo' },
  { title: 'Quiz App', desc: 'Multiple-choice quiz with automatic scoring and answer review.', tags: ['DOM', 'Logic'], color: '#f9d7a0', demo: '../task4-quiz-app/index.html', code: 'https://github.com/your-username/your-repo' }
];
const grid = document.getElementById('project-grid');
projects.forEach(p => {
  const el = document.createElement('article');
  el.className = 'project';
  el.innerHTML = `<div class="thumb" style="background:${p.color}" aria-hidden="true">${p.title[0]}</div>
    <div class="body"><h3>${p.title}</h3><p>${p.desc}</p>
    <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join(' ')}</div>
    <div class="links"><a href="${p.demo}">Live demo</a><a href="${p.code}">Code</a></div></div>`;
  grid.appendChild(el);
});


const btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
btn.addEventListener('click', () => btn.setAttribute('aria-expanded', menu.classList.toggle('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') menu.classList.remove('open'); });


const RECEIVER = 'vaishnavithombarevaishnavi@gmail.com';
const form = document.getElementById('contact-form'), status = document.getElementById('status');
const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email, like you@example.com.',
  message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
};
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  for (const f in rules) {
    const input = form.elements[f], res = rules[f](input.value);
    form.querySelector(`[data-for=${f}]`).textContent = res === true ? '' : res;
    input.setAttribute('aria-invalid', res !== true);
    if (res !== true) ok = false;
  }
  if (!ok) { status.textContent = 'Fix the highlighted fields and try again.'; return; }
  const body = `${form.elements.message.value}\n\nFrom: ${form.elements.name.value} (${form.elements.email.value})`;
  window.location.href = `mailto:${RECEIVER}?subject=${encodeURIComponent('Portfolio message from ' + form.elements.name.value)}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Opening your email app to send the message.';
  form.reset();
});
