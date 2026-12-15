/* ===== 48: «Покупки» — список в формате to-do внутри «Трекера».
   Данные: S.buy = [{id, n:'Название списка', items:[{id, x:'текст', d:0|1}]}] — массив с id, поэтому уходит в облако сам.
   Вкладка ui.tab=='buy' (в трекере — рядом с «Привычки · Настроение · Планёр · Тренировки»). ===== */
(function(){
'use strict';
const css=document.createElement('style');css.textContent=`
.buy-lists{display:flex;gap:7px;overflow:auto;padding:2px 0 10px}.buy-lists .chip{white-space:nowrap}
.buy-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:2px 0 6px}
.buy-prog{height:6px;border-radius:20px;background:color-mix(in srgb,var(--tx) 12%,transparent);overflow:hidden;margin:8px 0 12px}.buy-prog i{display:block;height:100%;background:var(--ac);border-radius:20px;transition:width .3s}
.buy-add{display:flex;gap:8px;margin-bottom:12px}.buy-add input{flex:1;min-width:0;margin:0}.buy-add button{flex:none;min-width:46px}
.buy-it{display:flex;align-items:center;gap:11px;padding:10px 2px;border-bottom:1px solid var(--bd)}.buy-it:last-child{border-bottom:0}
.buy-it .bx{flex:1;min-width:0;overflow-wrap:anywhere;cursor:text}.buy-it.dn .bx{text-decoration:line-through;color:var(--mu)}
.buy-it .bd{flex:none;border:0;background:transparent;color:var(--mu);box-shadow:none;min-height:32px;padding:4px 9px}
.buy-it input[type=checkbox]{width:22px;height:22px;margin:0;accent-color:var(--ac);flex:none}
.buy-empty{text-align:center;color:var(--mu);padding:26px 10px;font-size:13px}
.buy-foot{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
`;document.head.appendChild(css);
const esc0=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nid=()=>'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function lists(){if(!Array.isArray(S.buy))S.buy=[];if(!S.buy.length)S.buy.push({id:nid(),n:'Покупки',items:[]});return S.buy}
function cur(){const L=lists();let c=L.find(x=>x.id===ui.buyL);if(!c){c=L[0];ui.buyL=c.id}if(!Array.isArray(c.items))c.items=[];return c}
function buyV(){const L=lists(),c=cur(),open=c.items.filter(i=>!i.d),done=c.items.filter(i=>i.d),tot=c.items.length,p=tot?Math.round(done.length/tot*100):0;
 const row=i=>`<div class="buy-it${i.d?' dn':''}"><input type="checkbox" data-by-chk="${i.id}" ${i.d?'checked':''} aria-label="Куплено"><span class="bx" data-by="ed:${i.id}">${esc0(i.x)}</span><button class="bd" data-by="rm:${i.id}" aria-label="Удалить">✕</button></div>`;
 return `<div class="buy-top"><div><div class="mu">ТРЕКЕР</div><h1>Покупки</h1></div><button class="g sm" data-by="menu">⋯</button></div>
<div class="buy-lists">${L.map(l=>`<button class="chip${l.id===c.id?' on':''}" data-by="l:${l.id}">${esc0(l.n)}${l.items.filter(i=>!i.d).length?' · '+l.items.filter(i=>!i.d).length:''}</button>`).join('')}<button class="chip" data-by="nl">＋ Список</button></div>
<div class="card"><div class="row sp"><b>${esc0(c.n)}</b><span class="mu">${tot?'куплено '+done.length+' из '+tot:'пока пусто'}</span></div><div class="buy-prog"><i style="width:${p}%"></i></div>
<div class="buy-add"><input id="buyIn" placeholder="Что купить?" autocomplete="off" enterkeyhint="done"><button data-by="add" aria-label="Добавить">＋</button></div>
${open.length?open.map(row).join(''):(tot?'<div class="buy-empty">Всё куплено 🎉</div>':'<div class="buy-empty">Добавь первую покупку — она появится здесь.</div>')}
${done.length?`<div class="mu" style="margin:14px 2px 2px">Куплено · ${done.length}</div>${done.map(row).join('')}`:''}
${done.length?`<div class="buy-foot"><button class="chip" data-by="clr">Убрать купленное</button><button class="chip" data-by="unall">Снять все отметки</button></div>`:''}</div>`}
window.buyV=buyV;
function redraw(focus){render();if(focus){const i=document.getElementById('buyIn');if(i)i.focus()}}
function add(){const i=document.getElementById('buyIn');if(!i)return;const t=i.value.trim();if(!t){i.focus();return}
 // можно вставить сразу несколько строк через запятую/перенос
 t.split(/[\n;]+/).map(x=>x.trim()).filter(Boolean).forEach(x=>cur().items.unshift({id:nid(),x,d:0}));save();redraw(true)}
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='buyIn'&&e.key==='Enter'&&ui.tab==='buy'){e.preventDefault();add()}});
document.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.byChk;if(!k)return;const it=cur().items.find(i=>i.id===k);if(!it)return;it.d=e.target.checked?1:0;save();redraw(false)});
document.addEventListener('click',async e=>{const b=e.target.closest?.('[data-by]');if(!b)return;e.stopPropagation();e.preventDefault();
 const[a,p]=b.dataset.by.split(':'),c=cur();
 if(a==='add')return add();
 if(a==='l'){ui.buyL=p;return redraw(false)}
 if(a==='nl'){const n=(prompt('Название списка','Продукты')||'').trim();if(!n)return;const l={id:nid(),n,items:[]};lists().push(l);ui.buyL=l.id;save();return redraw(true)}
 if(a==='rm'){c.items=c.items.filter(i=>i.id!==p);save();return redraw(false)}
 if(a==='ed'){const it=c.items.find(i=>i.id===p);if(!it)return;const n=prompt('Изменить',it.x);if(n===null)return;const t=n.trim();if(t)it.x=t;else c.items=c.items.filter(i=>i.id!==p);save();return redraw(false)}
 if(a==='clr'){c.items=c.items.filter(i=>!i.d);save();return redraw(false)}
 if(a==='unall'){c.items.forEach(i=>i.d=0);save();return redraw(false)}
 if(a==='menu'){const L=lists(),m=document.createElement('div');m.className='bm';m.innerHTML=`<div><div class="row sp"><b>${esc0(c.n)}</b><button class="g sm" data-gx="1">✕</button></div><button class="g" data-bym="rn">✎ Переименовать список</button><button class="g" data-bym="cp">📋 Скопировать как текст</button>${L.length>1?'<button class="g" data-bym="dl">🗑 Удалить список</button>':'<button class="g" data-bym="dl">🗑 Очистить список</button>'}</div>`;
  document.body.appendChild(m);m.addEventListener('click',async ev=>{if(ev.target===m){m.remove();return}const x=ev.target.closest('[data-bym]');if(!x)return;ev.stopPropagation();const k=x.dataset.bym;m.remove();
   if(k==='rn'){const n=(prompt('Название списка',c.n)||'').trim();if(n){c.n=n;save();redraw(false)}}
   else if(k==='cp'){const t=c.items.map(i=>(i.d?'[x] ':'[ ] ')+i.x).join('\n');try{await navigator.clipboard.writeText(t);toast('Список скопирован')}catch(err){toast('Не удалось скопировать')}}
   else if(k==='dl'){if(await ask(L.length>1?'Удалить список «'+c.n+'»?':'Очистить список?')){if(L.length>1)S.buy=L.filter(l=>l.id!==c.id);else c.items=[];save();redraw(false)}}});return}
},true);
})();
