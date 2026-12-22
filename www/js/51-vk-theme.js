/* ===== 51: тема «как в новом ВК» (тёмная) =====
   Чёрный фон, тёмно-серые карточки и поля, белый жирный текст, серые подписи, синий акцент VK.
   Доступна в «Интерфейс → Темы оформления» и в «Интерфейс → Цвета и фон».
   Живёт поверх обычной темы: включает класс html.vk51 и блок стилей #vk51css. ===== */
(function(){
'use strict';
if(typeof TH==='undefined'||typeof applyTheme!=='function')return;

const VK={id:'vk',n:'VK (тёмная)',pr:0,bg:'#000000',tx:'#f5f6f7',mu:'#76787a',ac:'#2688eb',ac2:'#4c9cf2',
 a:['#00000000','#00000000','#00000000'],s:{w:'sine',f:600}};
if(!TH.some(t=>t.id==='vk'))TH.push(VK);
S.own=S.own||[];if(!S.own.includes('vk'))S.own.push('vk');

const VKCSS=`
html.vk51.vk51.vk51{--bg:#000000;--card:#1c1c1e;--tx:#f5f6f7;--mu:#76787a;--bd:#ffffff14;--nav:#121213ee;--ac:#2688eb;--ac2:#4c9cf2;--on1:#ffffff;--on2:#ffffff;--shadow:none;--shadow-soft:none;color-scheme:dark}
html.vk51 body,html.vk51 body[data-lamp="1"]{--bg:#000000!important;--card:#1c1c1e!important;--tx:#f5f6f7!important;--mu:#76787a!important;--bd:#ffffff14!important;--nav:#121213ee!important;--ac:#2688eb!important;--ac2:#4c9cf2!important;--on1:#ffffff!important;--on2:#ffffff!important;background:#000000!important;background-image:none!important;color:var(--tx)!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif!important}
html.vk51 #tod{display:none!important}
html.vk51 body::before{display:none!important}
html.vk51 #aur,html.vk51 #fx,html.vk51 #sea{display:none!important}
html.vk51 #fab,html.vk51 #psg{background:#1c1c1e!important;color:#ffffff!important;border:1px solid #ffffff14!important;border-radius:16px!important;box-shadow:0 6px 18px #00000080!important}
html.vk51 #psg::before{color:#ffffff!important}
html.vk51 h1{background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;color:var(--tx)!important;-webkit-text-fill-color:var(--tx)!important;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif!important;font-weight:800!important;letter-spacing:-.03em!important;text-shadow:none!important}
html.vk51 #app h1{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif!important;font-weight:800!important}
html.vk51 .home-metric b,html.vk51 .section-stat b{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif!important}
html.vk51 h2{color:var(--tx)!important;font-weight:750!important;letter-spacing:-.02em!important}
html.vk51 .card{background:var(--card)!important;background-image:none!important;border:1px solid var(--bd)!important;border-radius:18px!important;box-shadow:none!important;color:var(--tx)}
html.vk51 .card.hero,html.vk51 .hero{background:var(--card)!important;background-image:none!important;border:1px solid var(--bd)!important;color:var(--tx)!important;box-shadow:none!important}
html.vk51 .card.hero .mu,html.vk51 .hero .mu{color:var(--mu)!important}
html.vk51 .premium-update-hero,html.vk51 .more-intro{background:var(--card)!important;background-image:none!important;border:1px solid var(--bd)!important;color:var(--tx)!important;box-shadow:none!important}
html.vk51 #app button:not(.g):not(.chip):not(.kbk),html.vk51 body>button:not(.g):not(.chip):not(.kbk):not(#fab):not(#psg){background:#ffffff!important;background-image:none!important;color:#000000!important;border:0!important;border-radius:12px!important;font-weight:650!important;box-shadow:none!important}
html.vk51 button.g,html.vk51 .btn.g{background:#2c2c2e!important;color:var(--tx)!important;border:0!important;border-radius:12px!important;box-shadow:none!important}
html.vk51 .chip{background:#1c1c1e!important;color:var(--tx)!important;border:1px solid var(--bd)!important;box-shadow:none!important}
html.vk51 .chip.on,html.vk51 .seg button.on,html.vk51 .p106-tabs button.on,html.vk51 .p106-chips button.on{background:#ffffff!important;color:#000000!important;border-color:#ffffff!important}
html.vk51 input,html.vk51 select,html.vk51 textarea{background:#1c1c1e!important;border:1px solid #2c2c2e!important;border-radius:14px!important;color:var(--tx)!important;box-shadow:none!important}
html.vk51 input::placeholder,html.vk51 textarea::placeholder{color:var(--mu)!important}
html.vk51 input:focus,html.vk51 select:focus,html.vk51 textarea:focus{border-color:#4c9cf2!important;box-shadow:0 0 0 3px #2688eb33!important}
html.vk51 .bar{background:#ffffff1f!important}
html.vk51 .bar i{background:#ffffff!important}
html.vk51 nav{background:rgba(12,12,13,.92)!important;border-top:1px solid #ffffff12!important;backdrop-filter:blur(22px)!important;-webkit-backdrop-filter:blur(22px)!important}
html.vk51 nav button{background:none!important;color:#6f7278!important;box-shadow:none!important}
html.vk51 nav button.on{background:none!important;color:#ffffff!important}
html.vk51 nav button.on b{filter:none!important}
html.vk51 nav button b{font-size:21px!important}
html.vk51 .tag{color:#fff!important}
html.vk51 #toast{background:#2c2c2e!important;color:#fff!important;border-radius:16px!important}
html.vk51 .more-link,html.vk51 .premium-shortcut,html.vk51 .p106-doc,html.vk51 .p106-widget{background:var(--card)!important;border:1px solid var(--bd)!important;border-radius:18px!important;box-shadow:none!important}
html.vk51 .more-group,html.vk51 .premium-more-intro{background:transparent!important}
html.vk51 .more-intro p,html.vk51 .premium-more-intro p{color:var(--mu)!important}
html.vk51 .premium-quick-label,html.vk51 .more-intro .eyebrow{color:var(--mu)!important}
html.vk51 [style*="#c9a45c"]{border-color:var(--bd)!important;color:var(--tx)!important}
html.vk51 .p106-swatch.on{border-color:#ffffff!important;outline:2px solid #2688eb!important}
`;
const _at=applyTheme;
applyTheme=function(id){
 const t=(typeof thById==='function'?thById(id):TH[0]);
 const wantVk=t&&t.id==='vk';
 if(wantVk&&S.clr){S.clr=null;ui.c49=null}
 const r=_at.apply(this,arguments);
 const on=(typeof thById==='function'?thById(S.thv):t||{}).id==='vk';
 document.documentElement.classList.toggle('vk51',!!on);
 let st=document.getElementById('vk51css');
 if(on){if(!st){st=document.createElement('style');st.id='vk51css';st.textContent=VKCSS;document.head.appendChild(st)}
  if(typeof window.applyColors49==='function'){try{window.applyColors49()}catch(e){}}}
 else if(st)st.remove();
 return r;
};

/* кнопка быстрого включения в «Интерфейс → Цвета и фон» */
if(typeof window.appearanceV==='function'){
 const _av=window.appearanceV;
 window.appearanceV=function(){
  let h=_av.apply(this,arguments);
  const on=!S.clr&&(S.thv==='vk'||S.th==='vk');
  const blk=`<h2>Как в новом ВК</h2><div class="card"><div class="row sp"><div style="flex:1"><b>VK (тёмная)</b><div class="mu">Чёрный фон, тёмные карточки, белый текст, синий акцент</div><div class="row" style="gap:5px;margin-top:8px"><i style="height:22px;flex:1;border-radius:6px;background:#000"></i><i style="height:22px;flex:1;border-radius:6px;background:#1c1c1e"></i><i style="height:22px;flex:1;border-radius:6px;background:#f5f6f7"></i><i style="height:22px;flex:1;border-radius:6px;background:#2688eb"></i></div></div><button data-vkgo="1" ${on?'disabled':''}>${on?'Включено':'Включить'}</button></div></div>`;
  if(h&&h.indexOf('<h2>Готовые наборы</h2>')>=0)h=h.replace('<h2>Готовые наборы</h2>',blk+'<h2>Готовые наборы</h2>');
  else h=blk+h;
  return h;
 };
}
document.addEventListener('click',e=>{
 const b=e.target.closest?.('[data-vkgo]');if(!b)return;
 e.stopPropagation();e.preventDefault();
 S.clr=null;ui.c49=null;S.th='vk';applyTheme('vk');save();render();
 toast('Тема «как в новом ВК» включена');
},true);

/* если тема уже выбрана в прошлом запуске, применить сразу после загрузки.
   Поздние перерисовки (render → theme() из 35) снова ставят акцент и лампу, поэтому
   VK-переменные в CSS объявлены на body с !important. */
try{if(S.th==='vk'||S.thv==='vk'){S.th='vk';applyTheme('vk')}}catch(e){}
})();
