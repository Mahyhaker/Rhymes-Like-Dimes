// ─── Custom cursor ───
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animate() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animate);
})();

// ─── Scroll reveal ───
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ─── Theme switcher (Aja → Gaucho → Katy Lied → loop) ───
const themes = ['theme-aja', 'theme-gaucho', 'theme-katy'];
const themeNames = { 'theme-aja': 'Aja', 'theme-gaucho': 'Gaucho', 'theme-katy': 'Katy Lied' };
let ti = 0;

document.getElementById('themeSwitcher').addEventListener('click', () => {
  document.body.classList.remove(...themes);
  ti = (ti + 1) % themes.length;
  document.body.classList.add(themes[ti]);
  document.getElementById('themeSwitcher').textContent = themeNames[themes[ti]];
});

// ─── Smooth scroll for nav links ───
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── Fans form: add favorite track ───
const form      = document.getElementById('fansForm');
const favList   = document.getElementById('favList');
const nameInput = document.getElementById('fanName');
const trackInput= document.getElementById('fanTrack');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name  = nameInput.value.trim();
    const track = trackInput.value.trim();
    if (!name || !track) return;

    const li = document.createElement('li');
    li.innerHTML = `<span class="fav-user">${name}</span> ${track}`;
    li.style.opacity = '0';
    li.style.transform = 'translateY(10px)';
    li.style.transition = 'opacity 0.4s, transform 0.4s';
    favList.prepend(li);

    // Trigger animation
    requestAnimationFrame(() => {
      li.style.opacity = '1';
      li.style.transform = 'translateY(0)';
    });

    nameInput.value  = '';
    trackInput.value = '';
  });
}