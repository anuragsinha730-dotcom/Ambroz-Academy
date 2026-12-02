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

// theme toggle (remembers choice)
try{const t=localStorage.theme;if(t)document.documentElement.dataset.theme=t}catch(_){}
$('#theme').onclick=()=>{const d=document.documentElement,dark=d.dataset.theme?d.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;d.dataset.theme=dark?'light':'dark';try{localStorage.theme=d.dataset.theme}catch(_){}};
// WhatsApp float uses CONFIG number
if(CONFIG.whatsapp)$('#wa').href='https://wa.me/'+CONFIG.whatsapp;else $('#wa').onclick=e=>{e.preventDefault();location.hash='contact'};
// course finder
$('#fb').onclick=()=>{const c=+$('#fc').value,g=$('#fg').value,o=$('#fr');
 if(!c||!g){o.textContent='Please choose your class and goal.';return}
 let t,d;
 if(c<=10){t='Foundation Programme (Class '+c+')';d='Builds strong fundamentals in Maths & Science and prepares you early for '+({jee:'IIT JEE',neet:'NEET',board:'board exams'})[g]+'.'}
 else if(g==='jee'){t='IIT JEE (Main & Advanced) – Class '+c;d='Physics, Chemistry and Maths with regular tests and doubt-clearing.'}
 else if(g==='neet'){t='NEET (UG) – Class '+c;d='Physics, Chemistry and Biology focused on medical entrance.'}
 else{t='Class '+c+' Board Preparation';d='Board-focused teaching with competitive-exam support.'}
 o.innerHTML='<div class="card"><h3>✅ '+t+'</h3><p>'+d+'</p><p><a class="btn sm" href="#contact">Enquire for this course</a> <a class="btn sm alt" href="https://clat-gk01.vercel.app/" target="_blank" rel="noopener">Try a mock test</a></p></div>'};
// reveal on scroll
document.querySelectorAll('.card,.stat,.gal img').forEach(e=>e.classList.add('rv-in'));
const ro=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');ro.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.rv-in').forEach(e=>ro.observe(e));