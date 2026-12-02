// ---- CONFIG: put your real details here ----
const CONFIG = { whatsapp: "", email: "" }; // e.g. whatsapp:"919XXXXXXXXX"
const $ = s => document.querySelector(s);
$('#menu').onclick = () => $('#links').classList.toggle('open');
document.querySelectorAll('#links a').forEach(a => a.onclick = () => $('#links').classList.remove('open'));
document.querySelectorAll('.gal img').forEach(i => i.onclick = () => { $('#lb img').src = i.src; $('#lb').classList.add('on'); });
$('#lb').onclick = () => $('#lb').classList.remove('on');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; io.unobserve(e.target);
  const el = e.target, end = +el.dataset.n; let n = 0;
  const t = setInterval(() => { n += Math.ceil(end / 40); if (n >= end) { n = end; clearInterval(t); } el.textContent = n + (el.dataset.s || ''); }, 30);
}));
document.querySelectorAll('[data-n]').forEach(el => io.observe(el));
$('#form').onsubmit = e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  let ok = true;
  const set = (k, m) => { $('#e-' + k).textContent = m; if (m) ok = false; };
  set('name', f.name.trim().length < 2 ? 'Please enter your name' : '');
  set('phone', /^[6-9]\d{9}$/.test(f.phone.trim()) ? '' : 'Enter a valid 10-digit mobile number');
  if (!ok) return;
  const msg = `Enquiry - Ambroz Academy\nName: ${f.name}\nPhone: ${f.phone}\nClass: ${f.cls}\nCourse: ${f.course}\nMessage: ${f.msg || '-'}`;
  try { const l = JSON.parse(localStorage.enq || '[]'); l.push(f); localStorage.enq = JSON.stringify(l); } catch (_) {}
  if (CONFIG.whatsapp) window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  else if (CONFIG.email) location.href = `mailto:${CONFIG.email}?subject=Enquiry&body=${encodeURIComponent(msg)}`;
  e.target.reset(); $('#ok').style.display = 'block';
};

// scroll effects: header shadow, back-to-top, active nav link
const secs=[...document.querySelectorAll('section[id]')],links=[...document.querySelectorAll('#links a')];
addEventListener('scroll',()=>{const y=scrollY;document.querySelector('header').classList.toggle('sh',y>10);
$('#top').classList.toggle('on',y>500);
let cur='';secs.forEach(x=>{if(y>=x.offsetTop-120)cur=x.id});
links.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+cur))});
