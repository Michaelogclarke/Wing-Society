// The Wing Society — client scripts

// Small helpers
const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => [...el.querySelectorAll(sel)];

// Mobile nav toggle
(() => {
  const btn = $('.nav-toggle');
  const menu = $('#nav-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    menu.style.display = open ? 'none' : 'flex';
  });
})();

// Dynamic year
(() => {
  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Hours + live open/closed status
(() => {
  const hoursRoot = document.querySelector('[data-hours]');
  const statusEl = document.querySelector('[data-open-status]');
  if (!hoursRoot || !statusEl) return;

  // Configure opening hours (24h times). Per location.
  // Edit safely to match real hours.
  const HOURS = {
    timezone: 'Europe/London',
    locations: {
      lisburn: {
        label: 'Lisburn Road',
        schedule: {
          Mon: ['12:00','22:00'],
          Tue: ['12:00','22:00'],
          Wed: ['12:00','22:00'],
          Thu: ['12:00','23:00'],
          Fri: ['12:00','23:00'],
          Sat: ['12:00','23:00'],
          Sun: ['12:00','21:00']
        }
      },
      dunbar: {
        label: 'Dunbar Street',
        schedule: {
          Mon: ['16:00','22:00'],
          Tue: ['16:00','22:00'],
          Wed: ['16:00','22:00'],
          Thu: ['16:00','23:00'],
          Fri: ['16:00','23:00'],
          Sat: ['12:00','23:00'],
          Sun: ['12:00','21:00']
        }
      }
    }
  };

  const dayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  function parseHM(s){
    const [h,m] = s.split(':').map(Number);
    return {h,m};
  }

  function todayOpen(schedule, now){
    // returns { open:bool, opens:string, closes:string }
    const day = dayNames[now.getDay()];
    const times = schedule[day];
    if (!times) return { open:false, opens:null, closes:null };
    const {h:oh,m:om} = parseHM(times[0]);
    const {h:ch,m:cm} = parseHM(times[1]);
    const openAt = new Date(now); openAt.setHours(oh,om,0,0);
    const closeAt = new Date(now); closeAt.setHours(ch,cm,0,0);
    const open = now >= openAt && now <= closeAt;
    return { open, opens: times[0], closes: times[1] };
  }

  function render(){
    const now = new Date();
    hoursRoot.innerHTML = '';
    Object.values(HOURS.locations).forEach(loc => {
      const row = document.createElement('div');
      row.className = 'row';
      const t = todayOpen(loc.schedule, now);
      row.innerHTML = `
        <span>${loc.label}</span>
        <span>${t.opens ? `${t.opens} – ${t.closes}` : 'Closed today'}</span>
      `;
      hoursRoot.appendChild(row);
    });
    // Aggregate open if any location open
    const openAny = Object.values(HOURS.locations).some(l => todayOpen(l.schedule, now).open);
    statusEl.textContent = openAny ? 'Open Now' : 'Closed';
    statusEl.style.color = openAny ? '#6ef77d' : '#ff8a8a';
  }

  render();
})();

// Smooth-scroll to order
$$('[data-order]').forEach(a => a.addEventListener('click', (e) => {
  const target = document.querySelector('#order');
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({behavior:'smooth', block:'start'});
}));

// Cookie consent banner
(() => {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;
  const key = 'ws-cookie-consent-v1';
  const accepted = localStorage.getItem(key);
  if (!accepted) banner.hidden = false;
  banner.querySelector('[data-accept-cookies]')?.addEventListener('click', () => {
    localStorage.setItem(key, 'true');
    banner.hidden = true;
  });
})();

