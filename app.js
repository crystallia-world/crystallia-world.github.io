// عالم كريستاليا - منطق العرض (نسخة ثانية: خريطة بالمناطق)
const MAP_POS = {
  qasr:      {x: 450, y: 700},
  kristalia: {x: 465, y: 790},
  bilbonaz:  {x: 330, y: 815},
  karser:    {x: 390, y: 750},
  rados:     {x: 260, y: 895},
  janoub:    {x: 330, y: 1065},
  lidia:     {x: 612, y: 330},
  irb:       {x: 170, y: 160},
  oroko:     {x: 280, y: 765}
};

// مدن ليديا من نص الجزء الرابع: برادايس شمال تريانا، البحيرة جنوبًا، أوديسيا غربًا، قربان أبعد غربًا
const LIDIA_CITIES = [
  { name: 'بلدة الثوار',   x: 455, y: 305 },
  { name: 'أرض السراب',    x: 350, y: 318, region: true, scene: 'sarab' },
  { name: 'بحيرة الحرس',   x: 290, y: 298, lake: true },
  { name: 'ليلنوفا',       x: 520, y: 330 },
  { name: 'مملكة العين الواحدة', x: 565, y: 385, labove: true, scene: 'oneeye' },
  { name: 'مملكة زن',      x: 385, y: 348, region: true, scene: 'zenbakr' },
  { name: 'قلعة البيادق',  x: 385, y: 412, scene: 'bayadaq' },
  { name: 'جبال مينخ',     x: 165, y: 452, hills: true, scene: 'minkh' },
  { name: 'مدينة الأبطال', x: 125, y: 330 },
  { name: 'مدينة العظماء', x: 100, y: 385, scene: 'othamaa' },
  { name: 'مدينة الأم',    x: 498, y: 450 },
  { name: 'مرعى بيشوب',    x: 592, y: 455, scene: 'maraa' },
  { name: 'أطلال أوديسيا', x: 272, y: 434, scene: 'odysia' },
  { name: 'ميناء برادايس', x: 325, y: 580, scene: 'baradais' },
  { name: 'أطلال مدائن الأشجار', x: 490, y: 582 },
  { name: 'مرسى التجار',   x: 195, y: 578, labove: true },
  { name: 'قربان',         x: 218, y: 432, labove: true, scene: 'qorban' },
  { name: 'البلاد السوداء', x: 105, y: 585, region: true, scene: 'sawda' },
  { name: 'تريانا',        x: 530, y: 490, major: true, labove: true, scene: 'triana' },
  { name: 'مدينة المستقبل', x: 205, y: 472, scene: 'mustaqbal' },
  { name: 'مضيق الضيوف',   x: 135, y: 590 },
  { name: 'البلاد البيضاء', x: 677, y: 438, region: true, rot: -90, scene: 'baidaa' },
  { name: 'البحيرة السوداء', x: 398, y: 602, lake: true, scene: 'blacklake' },
  { name: 'يزول',          x: 280, y: 602 },
  { name: 'قوبوس',         x: 525, y: 604 },
  { name: 'شينونيا',       x: 365, y: 612, scene: 'shanonia' },
  { name: 'ضفرة',          x: 70,  y: 628 }
];

function charImg(c){ return c.img || ('assets/chars/' + c.id + '.jpg'); }

function openModal(c, k){
  document.getElementById('modalImg').src = charImg(c);
  document.getElementById('modalImg').alt = c.name;
  document.getElementById('modalName').textContent = c.name;
  document.getElementById('modalRole').textContent = c.role || '';
  document.getElementById('modalTraits').textContent = c.traits || '';
  document.getElementById('modalKingdom').textContent = 'من: ' + k.name;
  const ev = document.getElementById('modalEvents');
  const gate = document.getElementById('modalSpoiler');
  if (c.p4 && c.events) {
    // أحداث الجزء الرابع: مقفلة خلف زرار عرض الحرق
    ev.textContent = '';
    ev.hidden = true;
    gate.hidden = false;
    gate.onclick = function(){
      ev.textContent = c.events;
      ev.hidden = false;
      gate.hidden = true;
    };
  } else {
    gate.hidden = true;
    gate.onclick = null;
    ev.textContent = c.events || '';
    ev.hidden = !c.events;
  }
  buildChat(c, k);
  document.getElementById('modal').hidden = false;
  document.body.style.overflow = 'hidden';
}

// كلام ثابت من النص: كل رد مشتق حرفيًا من صفحة الشخصية المعتمدة، بلا اختراع
let chatCtx = null;
function chatBubble(text, who){
  const log = document.getElementById('chatLog');
  const b = document.createElement('div');
  b.className = 'bubble ' + who;
  b.textContent = text;
  log.appendChild(b);
  log.scrollTop = log.scrollHeight;
  return b;
}
function buildChat(c, k){
  chatCtx = { c: c, k: k };
  document.getElementById('chatLog').innerHTML = '';
  document.getElementById('chatInput').value = '';
  const h = document.getElementById('chatH'); if(h) h.textContent = '\u{1F4AC} تحدث مع ' + c.name;
  chatBubble('أنا ' + c.name + '. اسألني عن نفسي أو قصتي أو مملكتي.', 'them');
}
function answerChat(q){
  if(!chatCtx) return;
  const c = chatCtx.c, k = chatCtx.k;
  if(q === 'who'){
    chatBubble('مين إنت؟', 'me');
    chatBubble('أنا ' + c.name + (c.role ? '، ' + c.role : '') + '، من ' + k.name + '.', 'them');
  } else if(q === 'traits'){
    chatBubble('صِف نفسك', 'me');
    chatBubble(c.traits ? ('هكذا وصفني النص: ' + c.traits) : 'النص لم يصف ملامحي بعد.', 'them');
  } else if(q === 'story'){
    chatBubble('احكِ قصتك', 'me');
    if(c.p4 && c.events){
      const b = chatBubble('قصتي من أحداث الجزء الرابع. ', 'them');
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'spoiler-btn small'; btn.textContent = '\u{1F512} عرض الحرق';
      btn.onclick = function(){ b.textContent = c.events; };
      b.appendChild(btn);
    } else {
      chatBubble(c.events || ('لم تُروَ قصتي بعد — لكني ' + (c.role || 'من أهل ' + k.name) + '.'), 'them');
    }
  } else if(q === 'kingdom'){
    chatBubble('حدثني عن مملكتك', 'me');
    chatBubble(k.desc || (k.name + (k.tag ? ' — ' + k.tag : '')), 'them');
  }
}
function routeFreeText(v){
  const t = v.replace(/[أإآ]/g,'ا').replace(/ة/g,'ه');
  if(/مين|اسمك|عرفني/.test(t)) return 'who';
  if(/صف|شكل|ملامح/.test(t)) return 'traits';
  if(/قصه|قصتك|احك|حكايه|حكايتك|ماذا حدث|مصير/.test(t)) return 'story';
  if(/مملك|بلد|مدين|من اين|اين تعيش|وطن/.test(t)) return 'kingdom';
  return null;
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('chatChips').addEventListener('click', e => {
    const b = e.target.closest('button[data-q]'); if(!b) return;
    answerChat(b.dataset.q);
  });
  document.getElementById('chatForm').addEventListener('submit', e => {
    e.preventDefault();
    const inp = document.getElementById('chatInput');
    const v = inp.value.trim(); if(!v || !chatCtx) return;
    const q = routeFreeText(v);
    if(q){ inp.value=''; answerChat(q); }
    else { chatBubble(v, 'me'); chatBubble('أقدر أحكي لك عن نفسي، أو ملامحي، أو قصتي، أو مملكتي — جرّب واحد من دول.', 'them'); inp.value=''; }
  });
});
function closeModal(){
  document.getElementById('modal').hidden = true;
  document.body.style.overflow = '';
}

function buildMap(){
  const mapWrap = document.getElementById('mapWrap');
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 720 1210');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML =
    '<radialGradient id="glow" cx="50%" cy="50%" r="50%">' +
      '<stop offset="0%" stop-color="#c9a35c" stop-opacity=".9"/>' +
      '<stop offset="100%" stop-color="#c9a35c" stop-opacity="0"/>' +
    '</radialGradient>' +
    '<linearGradient id="land" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#2a2012"/><stop offset="100%" stop-color="#1a130b"/>' +
    '</linearGradient>' +
    '<linearGradient id="landDark" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#2a1512"/><stop offset="100%" stop-color="#180d0b"/>' +
    '</linearGradient>';
  svg.appendChild(defs);

  function grp(z, html, transform){
    const gg = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    gg.setAttribute('data-z', z);
    if(transform) gg.setAttribute('transform', transform);
    gg.innerHTML = html;
    svg.appendChild(gg);
    return gg;
  }
  // v29: تكبير ليديا رأسيًا ~15% حول حافتها العليا عشان التفاصيل تبان — كل المواضع النسبية ثابتة
  const LY0 = 236, LYS = 1.15;
  const lydiaY = y => Math.round((LY0 + (y - LY0) * LYS) * 10) / 10;
  function stretchPathsY(gg){
    const arity = {M:2, L:2, C:6, Z:0};
    gg.querySelectorAll('path').forEach(p => {
      const t = p.getAttribute('d').match(/[A-Za-z]|-?\d*\.?\d+/g);
      if(!t) return;
      let out = '', cmd = '', i = 0;
      while(i < t.length){
        if(/[A-Za-z]/.test(t[i])){ cmd = t[i]; out += cmd; i++; continue; }
        const n = arity[cmd] || 0;
        for(let k = 0; k < n; k += 2){
          out += t[i+k] + ',' + lydiaY(parseFloat(t[i+k+1])) + ' ';
        }
        i += n;
      }
      p.setAttribute('d', out.trim());
    });
    gg.querySelectorAll('ellipse').forEach(e => e.setAttribute('cy', lydiaY(parseFloat(e.getAttribute('cy')))));
    gg.querySelectorAll('text').forEach(tx => tx.setAttribute('y', lydiaY(parseFloat(tx.getAttribute('y')))));
  }
  // إيرب فوق الجدار الأحمر — الجزء الثالث (تصميم من مدن النص الأربع)
  grp('irb',
    '<line class="wall war" x1="40" y1="248" x2="680" y2="248"/>' +
    '<text class="wall-lbl war" x="120" y="240">جدار الحرب الأولى</text>' +
    '<path class="land dark" d="M120,60 C300,20 560,25 640,70 C690,100 690,160 630,190 C480,225 220,220 120,180 C60,150 60,95 120,60 Z"/>' +
    '<text class="zone-lbl" x="360" y="46">إيرب</text>' +
    '<path class="hill" d="M540,160 L562,118 L584,160 Z"/>' +
    '<text class="clbl" x="562" y="178">جبل نانغا</text>' +
    '<g class="city" data-sc="abana" style="cursor:pointer"><circle class="cdot" cx="300" cy="120" r="5"/><text class="clbl" x="300" y="140">أبانا</text></g>' +
    '<g class="city" data-sc="bilyid" style="cursor:pointer"><circle class="cdot" cx="180" cy="95" r="3.5"/><text class="clbl" x="180" y="113">بلييد</text></g>' +
    '<g class="city" data-sc="randy" style="cursor:pointer"><circle class="cdot" cx="400" cy="150" r="3.5"/><text class="clbl" x="400" y="168">راندي</text></g>' +
    '<g class="city" data-sc="youdna" style="cursor:pointer"><circle class="cdot" cx="490" cy="105" r="3.5"/><text class="clbl" x="490" y="123">يودنا</text></g>');
  // ليديا — الجزء الرابع: قارة واحدة بحدود ممالك داخلية كما في رسمته
  const lidiaG = grp('lidia',
    '<path class="land" d="M50,295 C180,236 500,236 634,295 C712,346 724,456 652,542 C545,640 195,640 78,548 C8,478 3,360 50,295 Z"/>' +
    '<path class="blob" d="M300,330 C360,300 440,310 470,360 C495,405 460,450 400,455 C340,458 295,420 295,375 C295,355 295,345 300,330 Z"/>' +
    '<path class="blob" d="M520,350 C570,335 615,355 620,390 C625,425 590,450 550,445 C520,440 505,410 510,385 C513,370 512,360 520,350 Z"/>' +
    '<path class="lake" d="M90,506 C180,490 300,516 400,500 C500,486 590,512 660,505 L660,570 C570,580 470,545 370,558 C270,570 170,548 90,560 Z"/>' +
    '<text class="clbl lake-lbl" x="380" y="535">المحيط الأطلي</text>' +
    '<path class="blob" d="M500,466 C540,458 595,464 628,470 C648,476 655,482 650,488 C640,498 610,504 575,504 C535,504 505,494 500,482 C497,475 497,470 500,466 Z"/>' +
    '<path class="blob" d="M665,435 C683,432 698,440 700,460 C702,480 693,496 678,498 C665,500 660,488 660,470 C660,452 661,440 665,435 Z"/>' +
    '<ellipse class="lake" cx="398" cy="588" rx="23" ry="9"/><ellipse class="lake" cx="290" cy="282" rx="22" ry="8"/>' +
    '<path class="hill" d="M140,436 L158,406 L176,436 Z"/><path class="hill" d="M170,436 L190,402 L210,436 Z"/>' +
    '<path class="hill" d="M95,570 L112,542 L129,570 Z"/>' +
    '<text class="zone-lbl" x="360" y="278">ليديا</text>');
  stretchPathsY(lidiaG);
  // عالم ليبو — رسمة الدفتر: بقع منفصلة لكل مملكة
  grp('libo',
    '<path class="land" d="M95,640 C230,610 480,615 565,670 C630,720 635,830 570,910 C480,1000 220,1005 125,935 C50,875 45,720 95,640 Z"/>' +
    '<path class="hill" d="M110,628 L126,602 L142,628 Z"/><path class="hill" d="M140,628 L158,598 L176,628 Z"/><path class="hill" d="M170,628 L186,604 L202,628 Z"/>' +
    '<text class="clbl" x="156" y="596">جبال ليبو</text>' +
    '<path class="blob" d="M220,640 C260,618 320,622 340,650 C360,678 340,705 300,710 C260,715 225,695 218,672 C214,658 214,650 220,640 Z"/>' +
    '<path class="blob" d="M390,640 C450,620 520,630 545,665 C568,698 545,735 495,742 C445,748 395,725 385,690 C380,670 380,655 390,640 Z"/>' +
    '<path class="blob" d="M205,760 C245,740 295,745 315,775 C333,803 315,832 275,838 C235,843 200,822 195,795 C192,780 193,770 205,760 Z"/>' +
    '<path class="hill" d="M432,602 L450,572 L468,602 Z"/>' +
    '<path class="hill" d="M372,632 L390,602 L408,632 Z"/>' +
    '<path class="river" d="M470,745 C485,760 465,775 480,792 C495,808 478,825 490,842"/>' +
    '<text class="zone-lbl" x="505" y="875">عالم ليبو</text>', 'translate(0 100)');
  // الجزء الثاني: جدار القصر + الخرائب + جيليدا وماجيا
  grp('libo2',
    '<line class="wall gold" x1="410" y1="624" x2="490" y2="624"/>' +
    '<text class="wall-lbl gold small" x="450" y="640">جدار القصر</text>' +
    '<g class="ghost city" data-sc="mundathira" style="cursor:pointer"><circle cx="380" cy="885" r="17"/><text x="380" y="913">المملكة المندثرة</text></g>' +
    '<g class="ghost city" data-sc="hinarogha" style="cursor:pointer"><circle cx="230" cy="880" r="17"/><text x="230" y="908">هيناروغا شيزاماكي</text></g>' +
    '<g class="city" data-sc="gilida" style="cursor:pointer"><circle class="cdot" cx="460" cy="970" r="3.5"/><text class="clbl" x="460" y="988">جيليدا</text></g>' +
    '<g class="city" data-sc="ignis" style="cursor:pointer"><circle class="cdot" cx="540" cy="990" r="3.5"/><text class="clbl" x="540" y="1008">إيجنيس</text></g>' +
    '<g class="city" data-sc="magia" style="cursor:pointer"><circle class="cdot" cx="420" cy="930" r="3.5"/><text class="clbl" x="420" y="948">ماجيا</text></g>', 'translate(0 100)');
  // أوكوروبوس — بقعة الدفتر شمال غرب ليبو
  grp('oroko',
    '<circle class="isle" cx="280" cy="665" r="30"/>', 'translate(0 100)');
  // زخرفة بحرية دائمة حول الجزيرة
  const deco = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  deco.innerHTML = '<path class="sea" d="M218,630 C280,610 350,620 360,665 C350,710 250,720 215,690 C192,668 198,642 218,630 Z"/>';
  deco.setAttribute('transform', 'translate(0 100)');
  deco.setAttribute('data-z', 'oroko');
  svg.appendChild(deco);

  // مدن ليديا
  LIDIA_CITIES.forEach(c => {
    const m = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    m.setAttribute('class', 'city' + (c.major ? ' major' : ''));
    m.setAttribute('data-z', 'lidia');
    const cy = lydiaY(c.y);
    if(c.lake){
      m.innerHTML = '<text class="clbl lake-lbl" x="' + c.x + '" y="' + cy + '">' + c.name + '</text>';
    } else if(c.hills){
      m.innerHTML = '<text class="clbl" x="' + c.x + '" y="' + cy + '">' + c.name + '</text>';
    } else if(c.region){
      m.innerHTML = '<text class="clbl region-lbl" x="' + c.x + '" y="' + cy + '"' + (c.rot ? ' transform="rotate(' + c.rot + ' ' + c.x + ' ' + cy + ')"' : '') + '>' + c.name + '</text>';
    } else {
      const ly = c.labove ? (cy - 10) : (cy + (c.major ? 22 : 16));
      m.innerHTML =
        '<circle class="cdot" cx="' + c.x + '" cy="' + cy + '" r="' + (c.major ? 6 : 3.5) + '"/>' +
        '<text class="clbl" x="' + c.x + '" y="' + ly + '">' + c.name + '</text>';
    }
    if((!c.region || c.scene) && (!c.hills || c.scene) && (!c.lake || c.scene)){
      m.style.cursor = 'pointer';
      m.addEventListener('click', () => openWorld3D(c.scene || 'lidia'));
    }
    svg.appendChild(m);
  });
  mapWrap.appendChild(svg);
  const SVGNS = 'http://www.w3.org/2000/svg';
  svg.querySelectorAll('.city').forEach(g => {
    const src = g.querySelector('circle') || g.querySelector('text'); if(!src) return;
    const hit = document.createElementNS(SVGNS, 'circle');
    hit.setAttribute('cx', src.getAttribute('cx') || src.getAttribute('x'));
    hit.setAttribute('cy', src.getAttribute('cy') || src.getAttribute('y'));
    hit.setAttribute('r', '20');
    hit.setAttribute('class', 'hit');
    g.appendChild(hit);
  });
  svg.querySelectorAll('[data-sc]').forEach(g => {
    g.addEventListener('click', () => { if(window.openWorld3D) openWorld3D(g.dataset.sc); });
  });

  KINGDOMS.forEach(k => {
    const p = MAP_POS[k.id]; if(!p) return;
    const zone = ZONES.find(z => z.id === k.zone);
    const m = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    m.setAttribute('class', 'kmark' + (k.chars.length ? '' : ' empty'));
    m.setAttribute('data-z', k.zone);
    const empty = k.chars.length === 0;
    m.innerHTML =
      '<circle class="halo" cx="' + p.x + '" cy="' + p.y + '" r="26"/>' +
      '<circle class="dot" cx="' + p.x + '" cy="' + p.y + '" r="7"/>' +
      '<text class="klbl" x="' + p.x + '" y="' + (p.y + 34) + '">' + k.name + '</text>';
    m.style.cursor = 'pointer';
    m.addEventListener('click', () => {
      if(W3D_SCENES.indexOf(k.id) >= 0 && window.openWorld3D) openWorld3D(k.id);
      else document.getElementById('ksec-' + k.id)?.scrollIntoView({behavior:'smooth'});
    });
    svg.appendChild(m);
  });
}

const W3D_SCENES = ['kristalia','rados','qasr','karser','bilbonaz','janoub','lidia','irb','oroko'];
function buildSections(){
  const host = document.getElementById('kingdomSections');
  ZONES.forEach(z => {
    const kingdoms = KINGDOMS.filter(k => k.zone === z.id);
    if(!kingdoms.length) return;
    const zsec = document.createElement('div');
    zsec.className = 'zone-sec';
    let h = '<h2 class="zone-title">' + z.name +
      (z.note ? ' <small>' + z.note + '</small>' : '') + '</h2>';
    kingdoms.forEach(k => {
      h += '<div class="kingdom" id="ksec-' + k.id + '">';
      h += '<h3>' + k.name + (k.tag ? ' <small>— ' + k.tag + '</small>' : '') + '</h3>';
      if(W3D_SCENES.indexOf(k.id) >= 0) h += '<button class="w3d-btn" type="button" data-w3d="' + k.id + '">🏰 دخول العالم ثلاثي الأبعاد</button>';
      if(k.desc) h += '<p class="kdesc">' + k.desc + '</p>';
      if(k.chars.length){
        h += '<div class="grid">';
        k.chars.forEach(c => {
          h += '<div class="card' + (c.confirm ? ' confirm' : '') + '" data-k="' + k.id + '" data-c="' + c.id + '">' +
               '<img loading="lazy" src="' + charImg(c) + '" alt="' + c.name + '">' +
               '<div class="cbody"><h4>' + c.name + '</h4><p>' + (c.role || '') + '</p><span class="chat-badge">\u{1F4AC} تحدث معي</span></div></div>';
        });
        h += '</div>';
      } else {
        h += '<p class="kdesc">لا شخصيات معروضة هنا بعد.</p>';
      }
      h += '</div>';
    });
    zsec.innerHTML = h;
    host.appendChild(zsec);
  });
}

function build(){
  buildMap();
  buildSections();

  document.getElementById('kingdomSections').addEventListener('click', e => {
    const w3d = e.target.closest('.w3d-btn');
    if(w3d){ openWorld3D(w3d.dataset.w3d); return; }
    const card = e.target.closest('.card'); if(!card) return;
    const k = KINGDOMS.find(x => x.id === card.dataset.k);
    const c = k.chars.find(x => x.id === card.dataset.c);
    openModal(c, k);
  });

  document.getElementById('modalClose').onclick = closeModal;
  document.getElementById('modal').addEventListener('click', e => {
    if(e.target.id === 'modal') closeModal();
  });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

  const embers = document.getElementById('embers');
  for(let i = 0; i < 26; i++){
    const s = document.createElement('span');
    s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = (6 + Math.random() * 9) + 's';
    s.style.animationDelay = (Math.random() * 9) + 's';
    s.style.width = s.style.height = (2 + Math.random() * 3) + 'px';
    embers.appendChild(s);
  }
}
build();

// خطاف معاينة داخلي: #modal=<kingdom>:<char> يفتح نافذة الشخصية، و -reveal يكشف الحرق
(function(){
  let raw = location.hash;
  const reveal = raw.endsWith('-reveal');
  if(reveal) raw = raw.slice(0, -7);
  const w = raw.match(/^#world=([a-z0-9-]+)(?::([a-z0-9-]+))?$/);
  if(w){
    const open = () => {
      if(!window.openWorld3D) return;
      openWorld3D(w[1]);
      if(w[2]) setTimeout(() => { const f = document.querySelector('.w3d-fig[data-cid="' + w[2] + '"]'); if(f) f.click(); }, 3200);
    };
    if(window.openWorld3D) open(); else addEventListener('load', () => setTimeout(open, 300));
    return;
  }
  const h = raw.match(/^#modal=([a-z0-9-]+):([a-z0-9-]+)$/);
  if(!h) return;
  const k = KINGDOMS.find(x => x.id === h[1]);
  let c = k && k.chars.find(x => x.id === h[2]);
  if(c){
    openModal(c, k);
    if(reveal){ const g = document.getElementById('modalSpoiler'); if(!g.hidden) g.click(); }
    return;
  }
  const tryCity = () => {
    if(!window.WORLD3D_CITIES || !window.WORLD3D_CITIES[h[1]]) return;
    const cs = window.WORLD3D_CITIES[h[1]];
    const cc = cs.chars.find(x => x.id === h[2]);
    if(cc) openModal(cc, { name: cs.name });
  };
  if(window.WORLD3D_CITIES) tryCity(); else addEventListener('load', () => setTimeout(tryCity, 300));
})();

// جريدة كريستاليا: نصوص اعتمدها المستخدم مراجعةً — أخبار مستخرجة من وقائع النص فقط بلا اختراع
const JOURNAL_ISSUES = [{
  id: 1,
  label: 'العدد الأول',
  articles: [
    {
      title: 'سقوط الملك ميدوس: المحكمة العليا تقضي بالإعدام إلقاءً من قمة ليبو',
      body: 'ديليو، قلعة المحاكمة — أصدرت المحكمة العليا للقصر والعالم حكمها بإدانة ميدوس بن لوثيان، ملك كريستاليا، بعد جلسات سماع شهد فيها ثلاثة: ابنته القائدة كريستيليا التي أجابت القاضي «نعم، مذنب بلا ريب»، وأوروبيس بن رونين ولي عهد الممالك الجنوبية، وأتلانتا إحدى قادة جيشه التي وصفته بالمخادع المتلاعب وبأنه من متناولي الفواكه السوداء في بيلبوناز. وُوجه ميدوس باتهامات التمرد على القصر وتوحيد الجيوش تحت راية واحدة وقتل جنود القصر وجواسيسه، فأقرّ بها قائلًا إنه أزهق ثلاثًا وخمسين روحًا، قبل أن يتهم الجالسين بأنهم «من عقدوا صفقة مع الشيطان»، وأن القصر يحتقر كريستيليا الأولى ويتلاعب بعقل الخامسة. ومنحت المحكمة المذنب حق اختيار تنفيذ الحكم: قطع الرأس، أو مصارعة عملاق، أو الإلقاء من قمة ليبو إلى ليديا، فاختار الثالث متوعدًا بالعودة لتدمير جوهر عدالتهم إن قُدّر له البقاء. وفي طريق إخراجه انهالت عليه الجماهير سبابًا وضربًا وصفعًا. وعند السفح الشاهق ثار حيوان الهيبو الجارّ لعربته، فقتل حارسين ودفع ميدوس نحو السفح ليسقط من أعلى الجبل، وشُوهد جسده مهشمًا ينزف عند القاع.'
    },
    {
      title: 'كريستيليا الخامسة: من المنفى إلى قيادة القصر',
      body: 'بعد نفيها من كريستاليا إثر الأحداث الأخيرة، ظهرت الأميرة كريستيليا بنت لوثيان، سليلة كريستيليا الأولى، في قلعة المحاكمة بصفة جديدة: القائدة كريستيليا، إحدى قادة القصر، وجلست شاهدة أولى ضد أبيها. فمن الأميرة المطرودة إلى مقعد القيادة في القصر الذي حاكم أباها، تحول يعيد رسم خريطة الولاءات في ليبو وليديا.'
    },
    {
      title: 'عودة الحروب إلى ليديا: إبادة جيش المحارب الأعسر في البلاد السوداء',
      p4: 'البلاد السوداء — خرج جيش المحارب الأعسر من بلدة الساحل الأقصى قاصدًا شينونيا، مدينة عين الصقر، بنية إحراقها بكل ما فيها، ففاجأه جيش عين الصقر بدروعه البرتقالية من وراء الجبل الذي لا اسم له. مالت الكفة أولًا للمحارب الأعسر الذي يختار جنوده ويدربهم بنفسه ويقاتل أفراده بالسيف في اليد اليسرى بدل اليمنى، فسقط من جيش عين الصقر سبعمائة رجل من أصل خمسة آلاف. غير أن عين الصقر أحكم خطته: طوّقهم بدائرة من الجنود، وأمطرهم رماةٌ من فوق الجبل بالسهام، ودفع بألفين وخمسمائة مقاتل إضافيين يزيدون الضغط على الأطراف. وفي ذروة المعركة أصاب عين الصقر بقوسه المحاربَ الأعسر بسهم اخترق ذراعه اليسرى فسقط سيفه، ففر الأعسر مع خمسة من رجاله عائدين إلى الساحل الأقصى، بينما أُبيد جيشه عن آخره بلا رحمة بعد نحو نصف ساعة. وأمر عين الصقر جنوده بحمل جثث قتلاهم لدفنها ليعرف أهلهم مكانًا يزورنهم فيه. وقد شاهد المعركة من قمة الجبل راعٍ يُدعى زيتو وثلاثة أطفال.'
    }
  ]
}];

function renderJournal(){
  const box = document.getElementById('journalContent');
  if(!box) return;
  const iss = JOURNAL_ISSUES[0];
  box.innerHTML = '';
  box.hidden = false;

  const paper = document.createElement('div');
  paper.className = 'jpaper';

  const head = document.createElement('div');
  head.className = 'jp-head';
  head.innerHTML =
    '<div class="jp-rule thick"></div>' +
    '<div class="jp-rule thin"></div>' +
    '<h2 class="jp-name">جريدة كريستاليا</h2>' +
    '<div class="jp-meta"><span>' + iss.label + '</span><span class="jp-sep">·</span><span>25 نوفمبر 2026</span></div>' +
    '<div class="jp-rule thin"></div>' +
    '<div class="jp-rule thick"></div>';
  paper.appendChild(head);

  function makeArt(a, lead){
    const art = document.createElement('article');
    art.className = 'j-art' + (lead ? ' lead' : '');
    const h = document.createElement('h3');
    h.textContent = a.title;
    art.appendChild(h);
    if(a.body){
      const p = document.createElement('p');
      p.textContent = a.body;
      art.appendChild(p);
    }
    if(a.p4){
      const g = document.createElement('button');
      g.type = 'button';
      g.className = 'spoiler-btn';
      g.textContent = '\u{1F512} عرض الحرق — أحداث الجزء الرابع';
      g.addEventListener('click', () => {
        const p = document.createElement('p');
        p.className = 'j-p4';
        p.textContent = a.p4;
        g.replaceWith(p);
      });
      art.appendChild(g);
    }
    return art;
  }

  paper.appendChild(makeArt(iss.articles[0], true));
  const mid = document.createElement('div');
  mid.className = 'jp-rule thin mid';
  paper.appendChild(mid);
  const cols = document.createElement('div');
  cols.className = 'jp-cols';
  cols.appendChild(makeArt(iss.articles[1], false));
  cols.appendChild(makeArt(iss.articles[2], false));
  paper.appendChild(cols);
  const foot = document.createElement('div');
  foot.className = 'jp-rule thick';
  paper.appendChild(foot);

  box.appendChild(paper);
}
renderJournal();

// مراحل الخريطة حسب أجزاء الرواية: كل جزء يُظهر مناطقه فقط — الافتراضي الكل
// ليديا (الجزء الرابع) مخفية افتراضيًا خلف زر عرض الحرق على الخريطة نفسها
const STAGE_ZONES = { p1: ['libo', 'oroko'], p2: ['libo2'], p3: ['irb'], p4: ['lidia', 'p4zone'] };
const P4_ZONES = ['lidia', 'p4zone'];
function currentStage(){
  return (location.hash.match(/stage=(p1|p2|p3|p4|all)/) || [])[1] || 'all';
}
function p4Revealed(){
  return window.__p4mapRevealed === true;
}
let p4gate = null;
function hideP4Gate(){ if(p4gate){ p4gate.remove(); p4gate = null; } }
function showP4Gate(){
  if(p4gate) return;
  const wrap = document.getElementById('mapWrap');
  p4gate = document.createElement('div');
  p4gate.className = 'p4gate';
  p4gate.innerHTML = '<button type="button" class="spoiler-btn">\u{1F512} عرض الحرق — مناطق الجزء الرابع</button>';
  p4gate.querySelector('button').addEventListener('click', () => {
    window.__p4mapRevealed = true;
    hideP4Gate();
    applyStage();
  });
  wrap.appendChild(p4gate);
}
function applyStage(){
  const st = currentStage();
  const vis = STAGE_ZONES[st] || null;
  const revealed = p4Revealed();
  document.querySelectorAll('#mapWrap [data-z]').forEach(el => {
    const z = el.getAttribute('data-z');
    const inStage = !vis || vis.indexOf(z) !== -1;
    const isP4 = P4_ZONES.indexOf(z) !== -1;
    const on = inStage && (revealed || !isP4);
    el.style.display = on ? '' : 'none';
    el.classList.toggle('stg-glow', !!vis && on);
  });
  if(!revealed) showP4Gate(); else hideP4Gate();
  markStage();
}
function markStage(){
  const st = currentStage();
  document.querySelectorAll('#stageNav a').forEach(a => a.classList.toggle('active', a.getAttribute('data-st') === st));
}
applyStage();
window.addEventListener('hashchange', applyStage);
