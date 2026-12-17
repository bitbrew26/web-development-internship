const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
menu.addEventListener('click', e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); } });

const TOTAL = 25 * 60, CIRC = 565.5;
let left = TOTAL, id = null;
const timeEl = document.getElementById('time'), ring = document.getElementById('ring'), toggle = document.getElementById('toggle');
function render() {
  const m = String(Math.floor(left / 60)).padStart(2, '0'), s = String(left % 60).padStart(2, '0');
  timeEl.textContent = `${m}:${s}`;
  ring.style.strokeDashoffset = CIRC * (1 - left / TOTAL);
}
toggle.addEventListener('click', () => {
  if (id) { clearInterval(id); id = null; toggle.textContent = 'Resume'; return; }
  toggle.textContent = 'Pause';
  id = setInterval(() => {
    left--; render();
    if (left <= 0) { clearInterval(id); id = null; left = TOTAL; toggle.textContent = 'Round done. Start again'; render(); }
  }, 1000);
});


const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));


document.getElementById('signup').addEventListener('submit', e => {
  e.preventDefault();
  const email = document.getElementById('email'), msg = document.getElementById('msg');
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    msg.textContent = `Thanks! We'll send setup steps to ${email.value.trim()}.`; email.value = '';
  } else msg.textContent = 'Enter a valid email address, like you@example.com.';
});
