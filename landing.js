{
/* Where the images live. index.html sets this, so the folder can be served
   from a domain root, a sub-directory or a CDN; the fallback is for loading
   this file on its own. */
const A = window.JAHAH_ASSETS || 'img/';
const OCC=[
  ['d-floral','زفاف','Wedding','حفل زواج','Wedding party'],
  ['d-chandelier','ملكة','Milka','عقد قران','Marriage contract'],
  ['d-bougain','حنة','Henna','ليلة الحناء','Henna night'],
  ['d-grad','تخرج','Graduation','احتفل بإنجازك','Celebrate your achievement'],
  ['d-rose','مواليد','Newborn','بشارة واستقبال مولود','Birth announcement'],
  ['d-desert','أطفال','Kids','حفلات الأطفال','Kids’ parties'],
  ['d-lattice','أعمال','Business','افتتاح · مؤتمر · ورشة','Opening · conference'],
  ['d-ramadan','رمضان','Ramadan','إفطار وغبقة','Iftar & ghabga'],
  ['d-eid','عيد','Eid','معايدة ولقاء العائلة','Eid gathering'],
  ['d-night','عائلية','Family','عشاء وجمعة','Dinners & gatherings'],
];
const STEPS=[
  ['البيانات','Details','اختر نوع المناسبة وأدخل الأسماء والتاريخ والمواعيد والموقع.','Pick the occasion and add the names, date, schedule and location.'],
  ['التصميم','Design','اختر تصميمًا من المجموعات وخصّص النص والألوان والزخارف.','Choose a design and tailor its text, colours and motifs.'],
  ['الباقة','Package','حدد عدد الضيوف وادفع بـ Apple Pay أو البطاقة.','Set your guest count and pay with Apple Pay or card.'],
  ['أرسل وتابع','Send & track','تصل الدعوات عبر واتساب، وتتابع الردود وتستقبل الضيوف بالـ QR.','Invitations go out on WhatsApp; follow replies and check guests in by QR.'],
];
const COLL=[
  ['d-floral','دار الورد','Dar Al Ward','زهور ناعمة وألوان هادئة','Soft florals and calm colours',14],
  ['d-night','ليالي نجد','Najd Nights','سماء ليلية وفوانيس تراثية','Night skies and heritage lanterns',9],
  ['d-palace','استوديو نخلة','Nakhla Studio','عمارة طينية ونخيل','Mud-brick architecture and palms',11],
  ['d-veil','حرير وذهب','Silk & Gold','أقمشة فاخرة وتفاصيل ذهبية','Rich fabrics and gold detail',8],
];
const TIERS=[50,100,200,300,500];
const PRICE={basic:{50:250,100:350,200:600,300:750,500:950},pro:{50:450,100:600,200:850,300:1000,500:1200}};
const F={
  page:['صفحة مناسبة قابلة للمشاركة برابط','Shareable event page'],
  named:n=>[n+' دعوة باسم كل مدعو وروابط خاصة',n+' named invitations with private links'],
  hosts:['داعيان لكل مناسبة','Two hosts per occasion'],
  qr:['متابعة تأكيد الحضور وتسجيله بالـ QR','RSVP tracking and QR check-in'],
  wa:['إرسال آلي عبر WhatsApp الرسمي الموثق','Automatic sending via verified WhatsApp'],
  sms:['رسائل نصية (SMS) تذكيرية','SMS reminders'],
};
const PACKS=[
  {n:['تصميم الكرت','Card design'],s:['تصميم وتنزيل دون إرسال','Design and download, no sending'],p:()=>200,
   f:()=>[['تنزيل الدعوة بجودة عالية','High-quality download'],F.page,['إمكانية تحميل الفيديوهات','Video download']]},
  {n:['الكرت مع الظرف','Card with envelope'],s:['رابط واحد ترسله لضيوفك بنفسك','One link you share yourself'],p:()=>300,
   f:()=>[['ظرف رقمي يُفتح بالختم','Digital envelope opened by a seal'],F.page,['رابط واحد ترسله لضيوفك بنفسك','One link to send yourself'],['تنزيل الكرت بجودة عالية','High-quality download']]},
  {n:['باقة أساسية','Basic'],s:['إرسال ومتابعة الحضور','Sending and RSVP tracking'],p:g=>PRICE.basic[g],
   f:g=>[F.named(g),F.page,F.hosts,F.qr,F.wa,F.sms]},
  {hot:1,n:['باقة مميزة','Premium'],s:['كل ما في الأساسية، مع استقبال مخصص','Everything in Basic, plus a receptionist'],p:g=>PRICE.pro[g],
   f:g=>[F.named(g),F.page,F.hosts,F.qr,['موظف استقبال مخصص','Dedicated receptionist'],['تسجيل صوتي يُرسل مع الدعوة','Voice message with the invitation'],['ألبوم صور للمناسبة بمساحة 10GB','10 GB event photo album'],F.wa,F.sms]},
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let lang='ar',guests=200;
try{lang=localStorage.getItem('jahah-lang')||'ar';guests=+localStorage.getItem('jahah-guests')||200}catch(e){}
if(!TIERS.includes(guests))guests=200;
const L=a=>a[lang==='en'?1:0];
const ck='<svg class="i"><use href="#ck"/></svg>';

function render(){
  const en=lang==='en';
  document.getElementById('rail').innerHTML=OCC.map(o=>`<a class="oc" href="#designs"><span class="ph"><img decoding="async" src="${A}${o[0]}.jpg" alt="" loading="lazy"></span><b>${esc(en?o[2]:o[1])}</b><span>${esc(en?o[4]:o[3])}</span></a>`).join('');
  document.getElementById('steps').innerHTML=STEPS.map((s,i)=>`<div class="step"><span class="no">${i+1}</span><h3>${esc(en?s[1]:s[0])}</h3><p>${esc(en?s[3]:s[2])}</p></div>`).join('');
  document.getElementById('coll').innerHTML=COLL.map(c=>`<div><span class="cv"><img decoding="async" src="${A}${c[0]}.jpg" alt="" loading="lazy"><span class="cnt">${c[5]} ${en?'designs':'تصميم'}</span></span><b>${esc(en?c[2]:c[1])}</b><span class="s">${esc(en?c[4]:c[3])}</span></div>`).join('');
  document.getElementById('seg').innerHTML=TIERS.map(t=>`<button type="button" id="g${t}" data-g="${t}" aria-pressed="${t===guests}">${t}</button>`).join('');
  document.getElementById('packs').innerHTML=PACKS.map(p=>`<div class="pk${p.hot?' hot':''}">${p.hot?`<span class="tag">${en?'Most complete':'الأشمل'}</span>`:''}<h3>${esc(L(p.n))}</h3><p class="sub">${esc(L(p.s))}</p><div class="pr">${p.p(guests).toLocaleString(en?'en':'ar-SA-u-nu-latn')} <small>${en?'SAR':'ر.س'}</small></div><ul>${p.f(guests).map(x=>`<li>${ck}<span>${esc(L(x))}</span></li>`).join('')}</ul></div>`).join('');
}

const CFG=window.JAHAH_CONFIG||{};
const WA_MSG={corp:['مرحبًا، أرغب في طلب عرض لفعالية شركة عبر جاهة.','Hello, I would like a corporate event offer from Jahah.'],design:['مرحبًا، أرغب في تصميم دعوة خاص عبر جاهة.','Hello, I would like a custom invitation design from Jahah.']};
function applyConfig(){
  const en=lang==='en';
  document.querySelectorAll('[data-store]').forEach(a=>{
    const url=a.dataset.store==='ios'?CFG.appStore:CFG.playStore;
    if(url){a.href=url;a.target='_blank';a.rel='noopener';a.classList.remove('soon');a.removeAttribute('aria-disabled');a.removeAttribute('data-badge')}
    else{a.classList.add('soon');a.setAttribute('aria-disabled','true');a.dataset.badge=en?'Soon':'قريبًا'}
  });
  document.querySelectorAll('[data-soon]').forEach(n=>n.hidden=!!(CFG.appStore&&CFG.playStore));
  const num=String(CFG.whatsapp||'').replace(/\D/g,'');
  document.querySelectorAll('[data-wa]').forEach(a=>{
    if(!num)return;
    a.href='https://wa.me/'+num+'?text='+encodeURIComponent(WA_MSG[a.dataset.wa][en?1:0]);a.target='_blank';a.rel='noopener';
  });
  document.querySelectorAll('[data-legal]').forEach(a=>{const u=CFG[a.dataset.legal];a.hidden=!u;if(u)a.href=u});
}
document.addEventListener('click',e=>{const a=e.target.closest('.store.soon');if(a)e.preventDefault()});

function setLang(l){
  lang=l;const en=l==='en',h=document.documentElement;
  h.lang=l;h.dir=en?'ltr':'rtl';
  document.querySelectorAll('[data-en]').forEach(e=>{if(!e.dataset.ar)e.dataset.ar=e.textContent;e.textContent=en?e.dataset.en:e.dataset.ar});
  document.getElementById('lang').textContent=en?'عربي':'EN';
  document.getElementById('menu').setAttribute('aria-label',en?'Menu':'القائمة');
  document.title=en?'Jahah · جاهة':'جاهة · Jahah';
  try{localStorage.setItem('jahah-lang',l)}catch(e){}
  render();
  applyConfig();
}

document.getElementById('lang').addEventListener('click',()=>setLang(lang==='en'?'ar':'en'));
const nav=document.querySelector('.nav .in'),mb=document.getElementById('menu');
const menu=o=>{nav.classList.toggle('open',o);mb.setAttribute('aria-expanded',o)};
mb.addEventListener('click',()=>menu(!nav.classList.contains('open')));
document.getElementById('links').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.getElementById('seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;guests=+b.dataset.g;try{localStorage.setItem('jahah-guests',guests)}catch(x){}render();document.getElementById('g'+guests).focus()});
const rail=document.getElementById('rail');
const step=d=>{const w=rail.querySelector('.oc')?.offsetWidth||180;const dir=document.documentElement.dir==='rtl'?-1:1;rail.scrollBy({left:d*dir*(w+16)*2,behavior:'smooth'})};
document.getElementById('next').addEventListener('click',()=>step(1));
document.getElementById('prev').addEventListener('click',()=>step(-1));
rail.tabIndex=0;
rail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')rail.scrollBy({left:-200,behavior:'smooth'});if(e.key==='ArrowRight')rail.scrollBy({left:200,behavior:'smooth'})});

/* decorative QR pattern */
const qr=document.getElementById('qr');let s='',seed=8842;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
const fin=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" rx="1.2" fill="#12352B"/><rect x="${x+1}" y="${y+1}" width="5" height="5" rx=".8" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" rx=".6" fill="#1A634E"/>`;
for(let y=0;y<21;y++)for(let x=0;x<21;x++){const inF=(x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12);if(!inF&&rnd()>.52)s+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#12352B"/>`}
qr.innerHTML=s+fin(0,0)+fin(14,0)+fin(0,14);

setLang(lang);
}
