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

//Dark Mode
var r = document.querySelector(':root')

function darkmode() {
  r.style.setProperty('--bg', '#0f0f10');
  r.style.setProperty('--panel','#16171a');
  r.style.setProperty('--text' , '#f5f7fb');
  r.style.setProperty('--muted', '#b9c0cc');
  r.style.setProperty('--brand', '#ff4d2f');
  r.style.setProperty('--brand-2', '#ffa22f');
  r.style.setProperty('--border', '#262830');
}
function lightmode() {
  r.style.setProperty('--bg', '#ffffff')
  r.style.setProperty('--panel', '#ffffff');
  r.style.setProperty('--text', '#1c1d1f');
  r.style.setProperty('--muted','#5e6a78');
  r.style.setproperty('--brand','#c44536'); 
  r.style.setproperty('--brand-2','#e07a5f'); 
  r.style.setproperty('--brand-text','#ffffff'); 
  r.style.setproperty('--border','#e6e8eb');;
  r.style.setproperty('--hover','#f3f4f6');

}
//Dev Tools
document.addEventListener('keydown', recordKey);

function recordKey(e) {
  if(e.shiftKey && e.which == 65) {
    darkmode()
  }
  else if (e.ctrlKey && e.which == 65) {
    lightmode()
  }   
  }

// Dynamic year
(() => {
  const y = $('#year');
  if (y) y.textContent = new Date().getFullYear();
})();

// Theme colours from logo image (/assets/Logo.jpg)
(() => {
  const LOGO_SRC = '/assets/Logo.jpg';
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = LOGO_SRC;
  img.onload = () => {
    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      const size = 64;
      canvas.width = size;
      canvas.height = size;
      ctx.drawImage(img, 0, 0, size, size);
      const { data } = ctx.getImageData(0, 0, size, size);
      const buckets = new Map();
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i+1], b = data[i+2], a = data[i+3];
        if (a < 200) continue; // skip transparent
        // quantize to 16 levels per channel
        const rq = r >> 4, gq = g >> 4, bq = b >> 4;
        const key = rq + ',' + gq + ',' + bq;
        const count = (buckets.get(key)?.count || 0) + 1;
        // dequantize representative colour center
        const rep = [(rq<<4)+8, (gq<<4)+8, (bq<<4)+8];
        buckets.set(key, { count, rep });
      }
      const entries = [...buckets.values()]
        .map(({count, rep}) => ({ count, rep, luma: relLuma(rep[0],rep[1],rep[2]), chroma: chroma(rep[0],rep[1],rep[2]) }))
        // filter out extremes and low chroma (nearly grey)
        .filter(e => e.luma > 0.12 && e.luma < 0.92 && e.chroma > 18)
        .sort((a,b) => b.count - a.count);

      let c1 = entries[0]?.rep;
      let c2 = entries.find(e => !sameColour(e.rep, c1))?.rep;
      // fallbacks if needed
      if (!c1) c1 = [255,77,47];
      if (!c2) c2 = [255,162,47];

      const brand = rgbToHex(c1[0], c1[1], c1[2]);
      const brand2 = rgbToHex(c2[0], c2[1], c2[2]);
      const avgLuma = (relLuma(...c1) + relLuma(...c2)) / 2;
      const brandText = avgLuma > 0.65 ? '#111111' : '#f5f7fb';

      const root = document.documentElement;
      root.style.setProperty('--brand', brand);
      root.style.setProperty('--brand-2', brand2);
      root.style.setProperty('--brand-text', brandText);
      // Optional: tint focus states or links if desired in future.
    } catch (e) {
      // Silent fail; keep defaults
      console.warn('Theme-from-logo failed', e);
    }
  };

  function relLuma(r,g,b){
    // https://www.w3.org/TR/WCAG20/#relativeluminancedef
    const srgb = [r,g,b].map(v => v/255).map(v => v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4));
    return 0.2126*srgb[0] + 0.7152*srgb[1] + 0.0722*srgb[2];
  }
  function chroma(r,g,b){
    const max = Math.max(r,g,b), min = Math.min(r,g,b);
    return max - min;
  }
  function sameColour(a,b){
    if (!a || !b) return false;
    return Math.abs(a[0]-b[0])<8 && Math.abs(a[1]-b[1])<8 && Math.abs(a[2]-b[2])<8;
  }
  function rgbToHex(r,g,b){
    const to2 = n => n.toString(16).padStart(2,'0');
    return `#${to2(r)}${to2(g)}${to2(b)}`;
  }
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
// (() => {
//   const banner = document.getElementById('cookie-banner');
//   if (!banner) return;
//   const key = 'ws-cookie-consent-v1';
//   const accepted = localStorage.getItem(key);
//   if (!accepted) banner.hidden = false;
//   banner.querySelector('[data-accept-cookies]')?.addEventListener('click', () => {
//     localStorage.setItem(key, 'true');
//     banner.hidden = true;
//   });
// })();
