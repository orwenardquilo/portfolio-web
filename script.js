const views = ['home', 'about', 'gallery', 'achievement'];

function show() {
  let v = (location.hash || '#home').slice(1);
  if (!views.includes(v)) v = 'home';
  document.querySelectorAll('section').forEach(s =>
    s.classList.toggle('active', s.id === v));
  document.querySelectorAll('nav a').forEach(a =>
    a.classList.toggle('active', a.dataset.v === v));
}

window.addEventListener('hashchange', show);
show();

/* Live local time (Philippines) */
function updateTime() {
  const el = document.getElementById('local-time');
  if (!el) return;
  const tz = 'Asia/Manila';
  const day = new Date().toLocaleDateString('en-US', { weekday: 'short', timeZone: tz });
  const time = new Date().toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: tz
  });
  el.textContent = day + ' ' + time + ' PHT (UTC+8)';
}

updateTime();
setInterval(updateTime, 30000);