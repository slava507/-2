/* ===== 49: единая цветовая система =====
   1) «Цвета и фон» (Интерфейс → Цвета и фон): основной цвет, контрастный цвет, фон (+ градиент).
      Из трёх цветов считаются карточки, текст, рамки, меню; читаемость проверяется автоматически.
      Хранится в S.clr = {ac, hl, bg, bg2, grad, dir}; пусто = обычная тема приложения.
   2) Старые «выбивающиеся» фиолетово-розовые элементы (кнопка ✦, карточка трекера, номера пар, панель форматирования…)
      перекрашены в цвета темы через переменные --ac (основной) и --ac2 (контрастный). ===== */
(function(){
'use strict';
const PRESETS=[
 ['Тёплый кофе','#a58b68','#d3b27a','#211a17','#33281f'],
 ['Оливковый лес','#8a9a6a','#d9b86c','#1a211b','#2b3629'],
 ['Лавандовый вечер','#9a89c9','#f0b97a','#1f1c2e','#30284a'],
 ['Океан','#4ea3b3','#f2c46e','#0f242b','#1d3f48'],
 ['Розовый закат','#c9809a','#f4c58a','#2a1d24','#46293c'],
 ['Графит','#8d96a3','#e0b86a','#1b1d21','#2b3038'],
 ['Светлая бумага','#6f7d5a','#b9762f','#f3eee6','#e8dfcf'],
 ['Светлое небо','#3f7fa6','#c8701c','#eef4f8','#dbe8f1']
];
const rgb=h=>{h=String(h||'#000000').replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)||0)};
const hex=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const lum=h=>{const[r,g,b]=rgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>v+(B[i]-v)*t))};
const on=h=>lum(h)>.4?'#1f1a14':'#ffffff';
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const esc0=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function derive(c){const dark=lum(c.bg)<.35,tx=dark?mix(c.bg,'#ffffff',.9):mix(c.bg,'#000000',.88);
 return{dark,tx,bg:c.bg,card:dark?mix(c.bg,'#ffffff',.07):mix(c.bg,'#ffffff',.6),mu:mix(tx,c.bg,.42),bd:mix(c.bg,tx,.17),ac:c.ac,hl:c.hl,on1:on(c.ac),on2:on(c.hl)}}
function css49(c){const d=derive(c),bgc=c.grad&&c.bg2?`linear-gradient(${c.dir||'135deg'},${c.bg},${c.bg2})`:'none';
 return`html.c49.c49.c49{--bg:${d.bg};--card:${d.card};--tx:${d.tx};--mu:${d.mu};--bd:${d.bd};--ac:${d.ac};--ac2:${d.hl};--olive:${d.ac};--olive-2:${d.hl};--nav:${d.bg}ee;--on1:${d.on1};--on2:${d.on2};color-scheme:${d.dark?'dark':'light'}}
html.c49 body{background-color:var(--bg)!important;background-image:${bgc}!important;background-attachment:fixed!important}
html.c49 #app button:not(.g):not(.chip):not(.kbk){color:var(--on1)}
html.c49 .card.hero,html.c49 .premium-update-hero,html.c49 .more-intro{background:linear-gradient(135deg,color-mix(in srgb,var(--ac) 50%,var(--bg)),color-mix(in srgb,var(--ac2) 34%,var(--bg)))!important;color:var(--tx)!important}
html.c49 .card.hero .mu,html.c49 .premium-update-hero .mu,html.c49 .more-intro p,html.c49 .more-intro .eyebrow{color:color-mix(in srgb,var(--tx) 72%,transparent)!important}
html.c49 .more-intro h1{color:var(--tx)!important}`}
function apply(){const h=document.documentElement;let st=document.getElementById('clr49');
 if(S.clr&&S.clr.ac&&S.clr.bg){if(!st){st=document.createElement('style');st.id='clr49';document.head.appendChild(st)}st.textContent=css49(S.clr);h.classList.add('c49')}
 else{if(st)st.remove();h.classList.remove('c49')}}
window.applyColors49=apply;

/* ---------- экран «Цвета и фон» ---------- */
function draft(){if(!ui.c49)ui.c49=Object.assign({ac:'#a58b68',hl:'#d3b27a',bg:'#211a17',bg2:'#33281f',grad:0,dir:'135deg'},S.clr||{});return ui.c49}
function check(c){const d=derive(c),t=ratio(d.tx,d.bg),a=ratio(d.ac,d.bg),h=ratio(d.hl,d.bg);
 const f=(n,v,need)=>`<div class="row sp" style="padding:3px 0"><span>${n}</span><span style="color:${v>=need?'var(--ok)':'var(--wa)'}">${v.toFixed(1)}:1 ${v>=need?'✓':'⚠ мало'}</span></div>`;
 return f('Текст на фоне',t,4.5)+f('Основной цвет на фоне',a,3)+f('Контрастный цвет на фоне',h,3)}
function preview(c){const d=derive(c),bgc=c.grad&&c.bg2?`linear-gradient(${c.dir||'135deg'},${c.bg},${c.bg2})`:c.bg;
 return`<div id="c49pv" style="border-radius:16px;padding:14px;background:${bgc};border:1px solid ${d.bd};color:${d.tx}"><div style="background:${d.card};border:1px solid ${d.bd};border-radius:14px;padding:12px"><b>Так выглядит карточка</b><div style="color:${d.mu};font-size:12px;margin:3px 0 10px">Второстепенный текст и рамки считаются сами</div><div class="row" style="gap:8px;flex-wrap:wrap"><span style="background:${d.ac};color:${d.on1};padding:8px 13px;border-radius:12px;font-weight:650">Основной</span><span style="background:${d.hl};color:${d.on2};padding:8px 13px;border-radius:12px;font-weight:650">Контрастный</span><span style="border:1px solid ${d.bd};padding:7px 12px;border-radius:999px">Чип</span></div></div></div>`}
function appearanceV(){const c=draft(),saved=S.clr&&S.clr.ac;
 const pick=(n,k,hint)=>`<label class="row sp" style="margin:0;padding:8px 0;border-bottom:1px solid var(--bd)"><span><b style="color:var(--tx);font-size:14px">${n}</b><div class="mu">${hint}</div></span><input type="color" data-c49="${k}" value="${c[k]}" style="width:54px;height:40px;padding:2px;margin:0;flex:none"></label>`;
 return`<div class="p106-head"><div><div class="mu">ИНТЕРФЕЙС</div><h1>Цвета и фон</h1></div><button class="g sm" data-a="tab:iface">‹ Интерфейс</button></div>
<div id="c49live">${preview(c)}</div>
<h2>Готовые наборы</h2><div class="p106-grid">${PRESETS.map(([n,a,h,b,b2],i)=>`<button class="p106-doc" data-c49go="p:${i}" style="text-align:left"><b>${esc0(n)}</b><div class="row" style="gap:5px">${[a,h,b,b2].map(x=>`<i class="p106-swatch" style="height:28px;flex:1;background:${x}"></i>`).join('')}</div></button>`).join('')}</div>
<h2>Свои цвета</h2><div class="card" style="padding-top:4px;padding-bottom:6px">${pick('Основной','ac','Кнопки, переключатели, активные элементы')}${pick('Контрастный','hl','То, что должно выделяться: кнопка ✦, акценты, важное')}${pick('Фон','bg','Из него считаются карточки, текст и рамки')}
<label class="row sp" style="margin:0;padding:10px 0"><span><b style="color:var(--tx);font-size:14px">Градиент фона</b><div class="mu">Плавный переход ко второму цвету</div></span><input type="checkbox" data-c49="grad" ${c.grad?'checked':''} style="width:24px;height:24px;margin:0;flex:none"></label>
${c.grad?`${pick('Второй цвет фона','bg2','Нижний/правый край градиента')}<label style="margin:8px 0 2px">Направление<select data-c49="dir"><option value="135deg" ${c.dir==='135deg'?'selected':''}>Диагональ</option><option value="180deg" ${c.dir==='180deg'?'selected':''}>Сверху вниз</option><option value="90deg" ${c.dir==='90deg'?'selected':''}>Слева направо</option><option value="45deg" ${c.dir==='45deg'?'selected':''}>Мягкая диагональ</option></select></label>`:''}</div>
<h2>Читаемость</h2><div class="card mu" id="c49chk">${check(c)}</div>
<div class="row wrap" style="margin-top:6px"><button data-c49go="save">Применить</button>${saved?'<button class="g" data-c49go="reset">Вернуть обычные цвета</button>':''}</div>`}
window.appearanceV=appearanceV;
function live(){const a=document.getElementById('c49live'),b=document.getElementById('c49chk');if(a)a.innerHTML=preview(draft());if(b)b.innerHTML=check(draft())}
document.addEventListener('input',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.c49;if(!k||e.target.type!=='color')return;draft()[k]=e.target.value;live()});
document.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.c49;if(!k||e.target.type==='color')return;draft()[k]=e.target.type==='checkbox'?(e.target.checked?1:0):e.target.value;render()});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-c49go]');if(!b)return;e.stopPropagation();e.preventDefault();const[a,v]=b.dataset.c49go.split(':'),c=draft();
 if(a==='p'){const p=PRESETS[+v];Object.assign(c,{ac:p[1],hl:p[2],bg:p[3],bg2:p[4]});S.clr=Object.assign({},c);save();apply();render();toast('Набор «'+p[0]+'» применён')}
 else if(a==='save'){S.clr=Object.assign({},c);save();apply();render();toast('Цвета применены')}
 else if(a==='reset'){S.clr=null;ui.c49=null;save();apply();render();toast('Обычные цвета возвращены')}},true);

/* ---------- единый вид: старые фиолетово-розовые элементы → цвета темы ---------- */
const uni=document.createElement('style');uni.id='uni49';uni.textContent=`
:root{--on1:#fff;--on2:#2a2118}
#fab,#psg{background:var(--ac2)!important;color:var(--on2)!important;border:0!important;box-shadow:0 8px 22px color-mix(in srgb,var(--ac2) 42%,transparent)!important}
#psg{font-size:0!important}#psg::before{content:"\\2699\\FE0E";font-size:20px;line-height:1;color:var(--on2)}
body>button:not(.g):not(.chip):not(#fab):not(#psg),.bm button:not(.g):not(.chip),.kdl button:not([class]){background:var(--ac)!important;color:var(--on1)!important;box-shadow:none!important}
.focus,.alarm,.fcf,[style*="#6a2fd6"]{background:linear-gradient(135deg,color-mix(in srgb,var(--ac) 52%,#17120e),color-mix(in srgb,var(--ac2) 42%,#17120e))!important;color:#f7eee2!important}
.slt .sr .no,.sno{background:var(--ac)!important;color:var(--on1)!important;box-shadow:none!important}
.hwb{background:color-mix(in srgb,var(--ac) 24%,transparent)!important;border-color:color-mix(in srgb,var(--ac) 40%,transparent)!important;box-shadow:none!important}
.slt.now{border-color:var(--ac)!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--ac) 40%,transparent),0 8px 24px color-mix(in srgb,var(--ac) 22%,transparent)!important}
.slt .sr::after{background:linear-gradient(color-mix(in srgb,var(--ac) 55%,transparent),transparent)!important}
.slt .sg{background:var(--ac2)!important;color:var(--on2)!important}.slt.mg::before{background:var(--ac2)!important}
.hm.l1{background:color-mix(in srgb,var(--ac) 35%,transparent)!important}.hm.l2{background:color-mix(in srgb,var(--ac) 65%,transparent)!important}.hm.l3{background:var(--ac)!important}.hm.l4{background:var(--ac2)!important}.hm.fl{box-shadow:0 0 8px var(--ac2)!important}
.ach.on{box-shadow:0 0 22px color-mix(in srgb,var(--ac) 30%,transparent)!important}
nav button.on{background:color-mix(in srgb,var(--ac) 16%,transparent)!important}nav button.on b{filter:none!important}
.bar i{background:var(--ac)!important}
#aur{background:radial-gradient(38% 32% at 22% 28%,color-mix(in srgb,var(--ac) 20%,transparent),transparent 70%),radial-gradient(34% 30% at 78% 72%,color-mix(in srgb,var(--ac2) 14%,transparent),transparent 70%)!important}
.app .ai{background:color-mix(in srgb,var(--ac) 14%,transparent)!important}.hw.ed{border-color:color-mix(in srgb,var(--ac) 45%,transparent)!important}
/* панель форматирования в заметках и плашка при выделении */
.tb{background:var(--card)!important;border:1px solid var(--bd)!important}
.tb .chip{background:transparent!important;color:var(--tx)!important;border-color:var(--bd)!important}
.tb .chip:active,.tb .chip.on{background:var(--ac)!important;color:var(--on1)!important;border-color:var(--ac)!important}
.tb .chip[data-a="hlp"],.tb .chip[data-a="nlp"],.tb .chip[data-a="lnkurl"]{filter:grayscale(1) contrast(1.15);opacity:.85}
#selbar{background:var(--card)!important;border:1px solid var(--bd)!important;box-shadow:0 8px 24px rgba(0,0,0,.28)!important}
#selbar button{background:transparent!important;color:var(--tx)!important;box-shadow:none!important}
.trk4 .seg{overflow-x:auto;scrollbar-width:none}.trk4 .seg::-webkit-scrollbar{display:none}.trk4 .seg button{flex:none;white-space:nowrap}
`;document.head.appendChild(uni);
try{apply()}catch(e){}
})();
