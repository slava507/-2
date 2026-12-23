/* ===== 50: место в облаке =====
   Карточка в «Ещё»: сколько файлов лежит в облаке и сколько места они занимают,
   сколько файлов из данных ещё не попало в облако. Поиск и удаление файлов,
   на которые больше нет ссылок в данных приложения. ===== */
(function(){
'use strict';
window.BUILD='2026-12-21 · v10.8.1 · Полосочка заполненности облака';
const api=window.cloudApi;if(!api)return;
const NAMES=['fid','k','bgk','img','key'],PFX=/^(vid|dp):[\w.-]+$/;
const U={st:'',busy:0,bytes:0,count:0,missing:0,orph:[],orphBytes:0,loaded:0,uid:'',tryAt:0};
const fmtB=n=>{if(!n)return '0 КБ';if(n<1024)return n+' Б';if(n<1048576)return (n/1024).toFixed(0)+' КБ';if(n<1073741824)return (n/1048576).toFixed(1)+' МБ';return (n/1073741824).toFixed(2)+' ГБ'};
const LIMIT=1073741824; /* бесплатный план Supabase: 1 ГБ на проект */
const fmtT=t=>{const d=new Date(t);return d.toLocaleDateString('ru')+' '+d.toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})};

/* ключи файлов, на которые сейчас ссылаются данные (то же правило, что в 39-cloud.js) */
function refs(){const ks=new Set,walk=(o,d)=>{if(o==null||d>60)return;
 if(Array.isArray(o)){o.forEach(x=>walk(x,d+1));return}if(typeof o!='object')return;
 if(o.t=='vid'&&o.id)ks.add('vid:'+o.id);
 for(const[k,v]of Object.entries(o)){if(k=='_files')continue;if(typeof v=='string'){if(PFX.test(v)||(NAMES.includes(k)&&v&&v.length<80&&!/\s/.test(v)))ks.add(v)}else walk(v,d+1)}};
 walk(S,0);return ks}

async function getUid(){const r=await api.api('/auth/v1/user',{},15000);if(!r.ok)throw new Error('вход: '+r.status);const j=await r.json();if(!j||!j.id)throw new Error('нет входа');return j.id}

async function listAll(uid){const all=[];let off=0;
 for(;;){const r=await api.api('/storage/v1/object/list/files',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefix:uid,limit:1000,offset:off,sortBy:{column:'name',order:'asc'}})},30000);
  if(!r.ok)throw new Error('список файлов: '+r.status);
  const rows=await r.json();if(!rows.length)break;
  for(const o of rows){if(!o||typeof o.name!='string'||!o.name)continue;if(!o.id&&!(o.metadata&&o.metadata.size!=null))continue;
   let key=o.name;try{key=decodeURIComponent(key)}catch(e){}
   all.push({key,enc:o.name,size:+(o.metadata&&o.metadata.size)||0})}
  off+=rows.length;if(rows.length<1000)break}
 return all}

async function refresh(manual){
 if(U.busy)return;if(!api.ok()){U.loaded=0;redraw();return}
 U.busy=1;U.st='Считаю…';redraw();
 try{
  try{await window.cloudSync()}catch(e){} /* сначала подтягиваем свежие данные, чтобы не задеть чужие файлы */
  const uid=await getUid();U.uid=uid;
  const list=await listAll(uid),rf=refs(),have=new Set(list.map(x=>x.key));
  U.count=list.length;U.bytes=list.reduce((s,x)=>s+x.size,0);
  U.missing=[...rf].filter(k=>!have.has(k)).length;
  U.orph=list.filter(x=>!rf.has(x.key));U.orphBytes=U.orph.reduce((s,x)=>s+x.size,0);
  U.loaded=Date.now();U.st='Проверено: '+fmtT(U.loaded);
 }catch(e){U.st='Не получилось: '+(e.message||'нет связи')}
 finally{U.busy=0;redraw()}
}

async function clean(){
 if(U.busy||!api.ok())return;
 if(!U.orph.length){toast('Лишних файлов нет');return}
 if(!await ask('Удалить из облака '+U.orph.length+' файл(ов) на '+fmtB(U.orphBytes)+'? Они больше не связаны ни с одной записью.'))return;
 U.busy=1;U.st='Удаляю…';redraw();
 try{
  const ps=U.orph.map(x=>U.uid+'/'+x.enc);
  for(let i=0;i<ps.length;i+=100){const part=ps.slice(i,i+100);
   const r=await api.api('/storage/v1/object/files',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({prefixes:part})},60000);
   if(!r.ok)throw new Error('удаление: '+r.status)}
  const n=U.orph.length,b=U.orphBytes;
  U.orph=[];U.orphBytes=0;U.busy=0;
  toast('✓ Удалено: '+n+' · освобождено '+fmtB(b));
  await refresh(false);
 }catch(e){U.busy=0;U.st='Не получилось: '+(e.message||'нет связи');redraw();toast('Не получилось удалить')}
}

function block(){
 if(!api.ok())return '';
 const st=U.busy?'Обновляю…':(U.st||'Нажми «Проверить», чтобы узнать, сколько занято.');
 if(U.busy)return `<div class="card" data-cs="1"><b>💾 Место в облаке</b><div class="sk" style="height:8px;border-radius:20px;margin:10px 0 8px"></div><div class="sk" style="height:12px;width:58%;margin-bottom:8px"></div><div class="mu">${esc(st)}</div></div>`;
 const extra=U.loaded?(U.orph.length?'Лишних файлов: '+U.orph.length+' на '+fmtB(U.orphBytes):'Лишних файлов нет')+(U.missing?'<br>Ещё не в облаке: '+U.missing+' файл(ов)':''):'';
 const pct=U.loaded?Math.min(100,Math.round(U.bytes/LIMIT*1000)/10):0;
 const col=pct>=90?'#c0392b':pct>=70?'#d98a2b':'var(--olive)';
 const bar=`<div class="cs-prog" style="height:8px;border-radius:20px;background:color-mix(in srgb,var(--tx) 12%,transparent);overflow:hidden;margin:8px 0 6px"><i style="display:block;height:100%;width:${pct}%;background:${col};border-radius:20px;transition:width .35s ease"></i></div>`;
 return `<div class="card" data-cs="1"><b>💾 Место в облаке</b>${U.loaded?bar:''}<div class="mu" style="margin:4px 0 8px">${U.loaded?'Файлов: '+U.count+' · занято '+fmtB(U.bytes)+' из 1 ГБ ('+(pct<1&&pct>0?'меньше 1':pct)+'%)':'Занято в облаке: пока не считал'}${extra?'<br>'+extra:''}<br>${esc(st)}</div><div class="row wrap"><button class="chip" data-cs="now">${U.busy?'…':'Проверить'}</button>${U.orph.length?'<button class="chip" data-cs="clean">🧹 Удалить лишние ('+U.orph.length+')</button>':''}</div></div>`;
}
const redraw=()=>{try{if(ui.tab!='more')return;const a=document.querySelector('#app [data-cs="1"]');if(a){const h=block();if(h)a.outerHTML=h;else a.remove()}}catch(e){}};

document.addEventListener('click',e=>{const b=e.target.closest?.('[data-cs]');if(!b||!b.dataset.cs||b.dataset.cs=='1')return;e.stopImmediatePropagation();e.preventDefault();
 const k=b.dataset.cs;
 if(k=='now'){toast('Считаю место в облаке…');refresh(true).then(()=>toast(U.st||'Готово'))}
 else if(k=='clean')clean()},true);

const _r=render;render=function(){const r=_r.apply(this,arguments);try{
 if(ui.tab=='more'&&api.ok()){
  const app=document.querySelector('#app'),old=app&&app.querySelector('[data-cs="1"]');if(old)old.remove();
  const cl=app&&app.querySelector('[data-clw="1"]');
  if(cl)cl.insertAdjacentHTML('afterend',block());
  if(!U.loaded&&!U.busy&&Date.now()-U.tryAt>120000){U.tryAt=Date.now();setTimeout(()=>{if(ui.tab=='more'&&api.ok()&&!document.hidden)refresh(false)},800)}
 }
}catch(e){}return r};
})();
