/* ===== 52: плавные анимации и заставка =====
   Нажатия и наведение, 3D-наклон карточек за пальцем, пружинные появления модалок,
   плавные счётчики, shimmer-заглушки загрузки, свечение активной вкладки.
   Заставка описана в css/base.css (видна сразу, пока грузятся скрипты); этот файл её убирает,
   когда приложение отрисовано. Эффекты выключаются в «экономии заряда» и при уменьшении движения. ===== */
(function(){
'use strict';
const HTML=document.documentElement;
const RM=window.matchMedia?window.matchMedia('(prefers-reduced-motion:reduce)'):{matches:false};
const calm=()=>RM.matches||document.body.classList.contains('eco');

/* ---------- стили ---------- */
const css=`
/* нажатия и наведение */
button,.btn,.chip,.card,.more-link,.more-section,.thc,.tk,.slt,.updates-entry{transition:transform .2s cubic-bezier(.28,1.35,.4,1),background-color .22s,border-color .22s,color .2s,box-shadow .25s,opacity .22s}
button:not(:disabled):active,.btn:active,.chip:active,.more-link:active,.thc:active{transform:scale(.955)}
.card[data-a]:active,.card:has([data-a]):active{transform:scale(.985)}
@media(hover:hover) and (pointer:fine){
 .card[data-a]:hover,.more-link:hover,.thc:hover{transform:translateY(-2px);box-shadow:0 10px 24px -12px rgba(0,0,0,.35)}
}
/* аккуратные акценты: свечение активной вкладки и выбранных чипов */
nav button.on{background:linear-gradient(180deg,color-mix(in srgb,var(--ac) 17%,transparent),color-mix(in srgb,var(--ac) 7%,transparent))!important;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ac) 22%,transparent),0 8px 20px -10px var(--ac)!important}
nav button.on::before{box-shadow:0 0 12px var(--ac),0 0 24px color-mix(in srgb,var(--ac) 60%,transparent)}
html:not(.vk51) .chip.on,html:not(.vk51) .seg button.on{box-shadow:0 4px 14px -6px color-mix(in srgb,var(--ac) 80%,transparent)!important}
/* пружинные появления модалок, шторок и раскрывающихся разделов */
.sheet{animation:sh52f .22s ease-out both}
.sheet>div{animation:sh52u .42s cubic-bezier(.22,1.25,.36,1) both}
@keyframes sh52f{from{opacity:0}}
@keyframes sh52u{from{transform:translateY(64px) scale(.97);opacity:.35}}
.bm{animation:sh52f .2s ease-out both}.bm>div{animation:sh52u .42s cubic-bezier(.22,1.25,.36,1) both}
.ov52{animation:sh52f .2s ease-out both}
.ov52>*{animation:sh52p .42s cubic-bezier(.22,1.25,.36,1) both}
@keyframes sh52p{from{transform:translateY(16px) scale(.965);opacity:.3}}
.more-section[open]>.more-section-body{animation:sh52m .34s cubic-bezier(.22,1.2,.36,1) both}
@keyframes sh52m{from{opacity:0;transform:translateY(-6px)}}
/* shimmer-заглушка загрузки */
.sk{position:relative;overflow:hidden;background:color-mix(in srgb,var(--mu) 16%,transparent);border-radius:9px;min-height:10px}
.sk::after{content:'';position:absolute;inset:0;transform:translateX(-100%);background:linear-gradient(90deg,transparent,color-mix(in srgb,#fff 24%,transparent),transparent);animation:sk52 1.35s ease-in-out infinite}
@keyframes sk52{to{transform:translateX(100%)}}
.tlt52{will-change:transform;transform-style:preserve-3d}
@media(prefers-reduced-motion:reduce){.sheet,.sheet>div,.bm,.bm>div,.ov52,.ov52>*,.more-section[open]>.more-section-body,.sk::after{animation:none!important}}
`;
const st=document.createElement('style');st.id='p52css';st.textContent=css;document.head.appendChild(st);

/* ---------- 3D-наклон карточек за пальцем ---------- */
let tl=null;
function tEnd(){
 if(!tl)return;const el=tl.el;tl=null;
 el.classList.remove('tlt52');el.style.transition='';el.style.transform='';
 setTimeout(()=>{if(!el.style.transform)el.style.willChange=''},260);
}
document.addEventListener('pointerdown',e=>{
 if(calm())return;if(e.pointerType==='mouse'&&e.button!==0)return;
 const t=e.target;if(!t||!t.closest)return;
 if(t.closest('input,textarea,select,[contenteditable="true"],.sheet'))return;
 const el=t.closest('#app .card, #app .more-link, #app .thc');
 if(!el)return;
 tl={el,id:e.pointerId,x:e.clientX,y:e.clientY,on:false};
},{passive:true});
document.addEventListener('pointermove',e=>{
 if(!tl||e.pointerId!==tl.id)return;
 const dx=e.clientX-tl.x,dy=e.clientY-tl.y;
 if(!tl.on){if(Math.abs(dx)<4&&Math.abs(dy)<4)return;tl.on=true;tl.el.classList.add('tlt52');tl.el.style.transition='transform .06s linear'}
 const r=tl.el.getBoundingClientRect();if(!r.width||!r.height)return tEnd();
 const px=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),py=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
 const ry=(px-.5)*5,rx=-(py-.5)*5;
 tl.el.style.transform=`perspective(760px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(.99)`;
},{passive:true});
['pointerup','pointercancel'].forEach(ev=>document.addEventListener(ev,e=>{if(tl&&e.pointerId===tl.id)tEnd()},{passive:true}));

/* ---------- плавные счётчики ---------- */
function counters(){
 if(calm())return;
 const els=document.querySelectorAll('#app .home-metric b, #app .section-stat b, #app [data-count]');
 els.forEach(el=>{
  if(el.dataset.cntDone)return;const raw=(el.textContent||'').trim();
  if(!/^\d{1,5}$/.test(raw))return;const to=+raw;
  el.dataset.cntDone='1';if(to<2)return;
  const t0=performance.now(),dur=Math.min(950,520+to*6);
  const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=String(Math.round(to*e));if(p<1)requestAnimationFrame(step);else el.textContent=raw};
  el.textContent='0';requestAnimationFrame(step);
 });
}

/* ---------- всплывающие окна получают пружинное появление ---------- */
try{
 new MutationObserver(muts=>{muts.forEach(m=>{if(!m.addedNodes)return;m.addedNodes.forEach(n=>{
  if(n.nodeType===1&&n.tagName==='DIV'&&!n.id&&n.style&&n.style.position==='fixed'&&!n.classList.contains('ov52'))n.classList.add('ov52');
 })})}).observe(document.body,{childList:true});
}catch(e){}

/* ---------- обёртка render: счётчики при смене экрана ---------- */
let cntKey='';
const _r=render;
render=function(){
 const r=_r.apply(this,arguments);
 try{const k=[ui&&ui.tab||'',ui&&ui.note||''].join('|');if(k!==cntKey){cntKey=k;setTimeout(counters,30)}}catch(e){}
 return r;
};
try{setTimeout(counters,80)}catch(e){}

/* ---------- убрать заставку, когда приложение отрисовано ---------- */
let splDone=false;
function hideSplash(){
 if(splDone)return;splDone=true;
 requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>{try{HTML.classList.add('spl-done')}catch(e){}},200)));
}
(function waitApp(n){
 const app=document.getElementById('app');
 if(app&&app.children.length||n<=0)return hideSplash();
 setTimeout(()=>waitApp(n-1),120);
})(25);
})();
