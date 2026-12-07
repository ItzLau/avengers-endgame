// The top bar and the browser chrome take the colours of the section in the middle of the screen.
const bar = document.querySelector('.bar');
const meta = document.querySelector('meta[name="theme-color"]');
const links = [...document.querySelectorAll('.bar nav a')];
let current = null;

document.querySelectorAll('.stones li').forEach((li, i) => li.style.setProperty('--i', i));

function sync() {
  const s = document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('main section');
  if (!s || s === current) return;
  current = s;
  bar.dataset.theme = s.dataset.theme;
  meta.content = getComputedStyle(s).backgroundColor;
  const id = s.closest('#figuren') ? 'figuren' : s.id;
  links.forEach((a) => a.setAttribute('aria-current', a.hash === '#' + id));
}

addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
addEventListener('resize', sync);
sync();
