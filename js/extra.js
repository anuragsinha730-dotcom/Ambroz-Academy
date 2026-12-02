const $$=s=>document.querySelector(s);
// scroll progress
addEventListener('scroll',()=>{const h=document.documentElement;$$('#prog').style.width=scrollY/(h.scrollHeight-innerHeight)*100+'%'});
// course tabs
const COURSES={
 jee:{t:'IIT JEE (Main & Advanced)',d:'For Class XI & XII students aiming for IITs and NITs. Concept-first teaching with problem-solving strategies.',s:['Physics','Chemistry','Mathematics'],f:['Concept-based lectures','Regular tests','Doubt-clearing sessions','Parent progress updates']},
 neet:{t:'NEET (UG)',d:'For Class XI & XII students preparing for medical entrance with exam-ready practice.',s:['Physics','Chemistry','Biology'],f:['NCERT-aligned teaching','Regular tests','Doubt-clearing sessions','Parent progress updates']},
 board:{t:'Board Exams (Class XI & XII)',d:'Board-focused preparation alongside competitive exam support.',s:['Physics','Chemistry','Maths','Biology'],f:['Syllabus coverage','Practice papers','Revision sessions','Regular assessment']},
 found:{t:'Foundation Programme (5th–10th)',d:'Builds strong fundamentals in Maths and Science to start early for future exams.',s:['Mathematics','Science'],f:['Strong basics','Concept clarity','Regular tests','Early exam readiness']}};
function course(k){const c=COURSES[k];$$('#cpanel').innerHTML=`<div><h3>${c.t}</h3><p>${c.d}</p><div class="chips">${c.s.map(x=>`<span>${x}</span>`).join('')}</div><p><a class="btn sm" href="#contact">Enquire Now</a></p></div><div><b>Key features</b><ul>${c.f.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
course('jee');
$$('#ctabs').onclick=e=>{const k=e.target.dataset.t;if(!k)return;document.querySelectorAll('#ctabs button').forEach(b=>b.classList.toggle('on',b===e.target));course(k)};
// study planner
$$('#pb').onclick=()=>{const h=+$$('#ph').value,o=$$('#pr');if(!(h>=1&&h<=16)){o.textContent='Enter hours between 1 and 16.';return}
 const g=$$('#pg').value,sp=g==='jee'?[['Physics',32],['Chemistry',28],['Mathematics',32],['Revision',8]]:[['Biology',38],['Physics',24],['Chemistry',28],['Revision',10]];
 o.innerHTML=sp.map(([n,p])=>{const m=Math.round(h*60*p/100);return `<div>${n} – <b>${Math.floor(m/60)}h ${m%60}m</b></div><div class="bar"><i style="width:${p*2}%"></i></div>`}).join('')+'<small>Suggested split – adjust to your weak areas.</small>'};
// question of the day
const QD=[["SI unit of force?",["Joule","Newton","Watt"],1],["Atomic number of carbon?",["4","6","8"],1],["d/dx of x²?",["x","2x","x²"],1],["Powerhouse of the cell?",["Nucleus","Mitochondria","Ribosome"],1],["Speed of light ≈ ?",["3×10⁸ m/s","3×10⁶ m/s","3×10⁵ m/s"],0],["pH of pure water at 25°C?",["5","7","9"],1],["sin 30° = ?",["1/2","√3/2","1"],0]];
const day=Math.floor(Date.now()/864e5)%QD.length,[qq,qo,qa]=QD[day];
$$('#qd').innerHTML=`<p><b>${qq}</b></p>`+qo.map((t,i)=>`<button class="qo" data-i="${i}">${t}</button>`).join('')+'<div id="qr" class="fres"></div>';
$$('#qd').onclick=e=>{if(e.target.dataset.i===undefined)return;const i=+e.target.dataset.i;document.querySelectorAll('.qo').forEach((b,j)=>{b.disabled=true;if(j===qa)b.classList.add('ok')});if(i!==qa)e.target.classList.add('no');$$('#qr').textContent=i===qa?'✅ Correct! Come back tomorrow for a new one.':'❌ Not quite – the right answer is highlighted.'};
// lightbox prev/next
const imgs=[...document.querySelectorAll('.gal img')];let li=0;
const go=d=>{li=(li+d+imgs.length)%imgs.length;$$('#lb img').src=imgs[li].src};
imgs.forEach((im,i)=>im.addEventListener('click',()=>li=i));
$$('#lp').onclick=e=>{e.stopPropagation();go(-1)};$$('#ln').onclick=e=>{e.stopPropagation();go(1)};
addEventListener('keydown',e=>{if(!$$('#lb').classList.contains('on'))return;if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1);if(e.key==='Escape')$$('#lb').classList.remove('on')});
// FAQ search
$$('#fs').oninput=e=>{const v=e.target.value.toLowerCase();let n=0;document.querySelectorAll('.faq details').forEach(d=>{const m=d.textContent.toLowerCase().includes(v);d.style.display=m?'':'none';if(m)n++});$$('#fn').style.display=n?'none':'block'};
// copy / share / brochure
$$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($$('#addr').textContent);$$('#copy').textContent='✅ Copied'}catch(_){$$('#copy').textContent='Select & copy manually'}};
$$('#share').onclick=async()=>{const d={title:'Ambroz Academy, Patna',text:'IIT JEE, NEET & Class 5–12 coaching on Boring Road, Patna',url:location.href};try{navigator.share?await navigator.share(d):(await navigator.clipboard.writeText(location.href),$$('#share').textContent='✅ Link copied')}catch(_){}};
$$('#brochure').onclick=()=>print();