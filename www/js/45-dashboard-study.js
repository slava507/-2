/* ===== 45: главная и основные разделы — единая редакционная иерархия ===== */
(function(){
'use strict';
const css=`
/* Главная: компактная сводка перед рабочими блоками */
#app[data-premium-view=home] .home-overview{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 16px}
#app[data-premium-view=home] .home-metric{min-width:0;padding:12px 11px;border:1px solid var(--bd);border-radius:15px;background:color-mix(in srgb,var(--card) 86%,var(--bg));}
#app[data-premium-view=home] .home-metric b{display:block;font:600 22px Georgia,serif;color:var(--tx);letter-spacing:-.04em}
#app[data-premium-view=home] .home-metric span{display:block;margin-top:3px;color:var(--mu);font-size:10px;line-height:1.35}
#app[data-premium-view=home] .home-metric em{display:block;font-style:normal;font-size:15px;margin-bottom:5px}
#app[data-premium-view=home] .home-pulse{padding:13px 15px;margin:-5px 0 17px;border:1px solid var(--bd);border-radius:16px;background:linear-gradient(110deg,color-mix(in srgb,var(--olive) 8%,var(--card)),var(--card))}
#app[data-premium-view=home] .home-pulse-head{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:12px;font-weight:700}
#app[data-premium-view=home] .home-pulse-head span{font-size:11px;color:var(--mu);font-weight:600}
#app[data-premium-view=home] .home-pulse-track{height:6px;border-radius:20px;background:color-mix(in srgb,var(--mu) 16%,transparent);overflow:hidden;margin-top:10px}
#app[data-premium-view=home] .home-pulse-track i{display:block;height:100%;border-radius:inherit;background:var(--olive);transition:width .35s ease}
#app[data-premium-view=home] .home-pulse-foot{display:flex;justify-content:space-between;gap:8px;margin-top:7px;color:var(--mu);font-size:10px}
#app[data-premium-view=home] .fab{display:flex;gap:8px}
#app[data-premium-view=home] .fab button{flex:1}
#app[data-premium-view=home] h2{display:flex;align-items:center;gap:9px}
#app[data-premium-view=home] h2:after{content:'';height:1px;flex:1;background:var(--bd)}
#app[data-premium-view=home] .les{display:grid;grid-template-columns:92px minmax(0,1fr);gap:2px 10px;padding:10px 8px;border-bottom:1px solid var(--bd);border-left:3px solid var(--olive);}
#app[data-premium-view=home] .les:last-child{border-bottom:0}
#app[data-premium-view=home] .les b{grid-row:span 2;font-size:12px;font-variant-numeric:tabular-nums;color:var(--tx)}
#app[data-premium-view=home] .les .mu{grid-column:2}
/* Учёба / задания */
#app[data-premium-view=sched]>.row:first-child,#app[data-premium-view=hw]>.row:first-child,#app[data-premium-view=notes]>.row:first-child{margin-bottom:10px}
.section-lead{font-size:12px;line-height:1.55;color:var(--mu);margin:0 2px 13px}
.section-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:12px 0 15px}
.section-stat{padding:11px 12px;border:1px solid var(--bd);border-radius:14px;background:var(--card)}
.section-stat b{display:block;font:600 20px Georgia,serif;color:var(--tx)}
.section-stat span{font-size:10px;color:var(--mu)}
#app[data-premium-view=hw] .chip.on{box-shadow:0 3px 10px color-mix(in srgb,var(--olive) 20%,transparent)}
#app[data-premium-view=hw] #hwf{border-color:color-mix(in srgb,var(--olive) 40%,var(--bd));box-shadow:0 8px 24px rgba(35,25,18,.06)}
#app[data-premium-view=hw] .card:has([data-a^=st:]){transition:border-color .18s,transform .18s}
#app[data-premium-view=hw] .card:has([data-a^=st:]):active{transform:scale(.995)}
#app[data-premium-view=sched] .cal{padding:9px;background:var(--card);border:1px solid var(--bd);border-radius:17px}
#app[data-premium-view=sched] .cal .d{min-height:37px;display:grid;place-items:center}
#app[data-premium-view=sched] .cal .d.h:after{background:var(--olive)}
#app[data-premium-view=sched] .card:has(.les){padding:8px 13px}
#app[data-premium-view=sched] .cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px}
#app[data-premium-view=sched] .cal .w{font-size:10px;color:var(--mu);text-align:center;padding:5px 0}
#app[data-premium-view=sched] .cal .d{position:relative;cursor:pointer;transition:background .16s,transform .16s}
#app[data-premium-view=sched] .cal .d:active{transform:scale(.92)}
#app[data-premium-view=sched] .cal .d.h:not(.s):after{content:'';position:absolute;bottom:4px;width:4px;height:4px;border-radius:50%;background:var(--olive)}
/* Трекер: из фиолетового в кофейно-оливковую атмосферу */
#app[data-premium-view=trk]>.card:has(svg){background:linear-gradient(135deg,#392a22,#66503b 68%,#7b795d)!important;border:1px solid #ffffff18!important;box-shadow:0 14px 30px rgba(45,31,22,.17)}
#app[data-premium-view=trk] .tk{border-color:var(--bd)}
#app[data-premium-view=trk] .tk.cur{background:color-mix(in srgb,var(--olive) 12%,transparent);border-radius:12px}
/* Заметки: список как библиотека, редактор остаётся свободным */
#app[data-premium-view=notes] #nq{margin:5px 0 13px!important}
#app[data-premium-view=notes] #nl>.card{transition:transform .16s ease,border-color .16s ease}
#app[data-premium-view=notes] #nl>.card:active{transform:scale(.99)}
#app[data-premium-view=notes] #nl .card{padding:14px 15px}
#app[data-premium-view=notes] #nl .card .mu{margin-top:4px}
#app[data-premium-view=notes] #nl .card{border-radius:16px}
#app[data-premium-view=trk] .card{border-radius:17px}
#app[data-premium-view=trk] .tk{transition:background .16s,border-color .16s}
#app[data-premium-view=trk] .tk:active{transform:scale(.98)}
@media(max-width:370px){#app[data-premium-view=home] .home-metric{padding:10px 8px}#app[data-premium-view=home] .home-metric b{font-size:19px}#app[data-premium-view=home] .les{grid-template-columns:78px minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){#app[data-premium-view=notes] #nl>.card,#app[data-premium-view=hw] .card,#app[data-premium-view=sched] .cal .d,#app[data-premium-view=home] .home-pulse-track i{transition:none}}
`;
const st=document.createElement('style');st.id='dashboard-study-ui';st.textContent=css;document.head.appendChild(st);
function addLead(app,text){if(!app||app.querySelector('.section-lead'))return;const lead=document.createElement('p');lead.className='section-lead';lead.textContent=text;const first=app.querySelector(':scope > .row');if(first)first.insertAdjacentElement('afterend',lead);else app.insertBefore(lead,app.firstChild)}
function enhance(){const app=document.querySelector('#app');if(!app)return;const tab=ui.tab;app.dataset.premiumView=tab;
 if(tab==='home'){
  if(!app.querySelector('.home-overview')){
   const lessons=dayEv(ymd(new Date())).length,open=S.hw.filter(x=>x.st!=='done').length,notes=S.notes.length;
   const metrics=`<div class="home-overview"><div class="home-metric"><em>📅</em><b>${lessons}</b><span>занятий сегодня</span></div><div class="home-metric"><em>📚</em><b>${open}</b><span>активных заданий</span></div><div class="home-metric"><em>📝</em><b>${notes}</b><span>заметок в библиотеке</span></div></div>`;
   const hero=app.querySelector('.home-hero,.card.hero');const fab=app.querySelector('.fab');
   if(fab)fab.insertAdjacentHTML('beforebegin',metrics);else if(hero)hero.insertAdjacentHTML('afterend',metrics);else app.insertAdjacentHTML('beforeend',metrics);
  }
  if(!app.querySelector('.home-pulse')){
   const total=S.hw.length,done=S.hw.filter(x=>x.st==='done').length,active=Math.max(0,total-done),pct=total?Math.round(done/total*100):0;
   const due=S.hw.filter(x=>x.st!=='done'&&x.due&&x.due.slice(0,10)===ymd(new Date())).length;
   const pulse=`<div class="home-pulse"><div class="home-pulse-head">Прогресс по заданиям <span>${pct}% выполнено</span></div><div class="home-pulse-track"><i style="width:${pct}%"></i></div><div class="home-pulse-foot"><span>${done} из ${total} завершено</span><span>${due?due+' на сегодня':active+' активных'}</span></div></div>`;
   const metrics=app.querySelector('.home-overview');if(metrics)metrics.insertAdjacentHTML('afterend',pulse);
  }
 }
 if(tab==='sched')addLead(app,'Расписание, пары и учебная неделя — всё в одном месте. Выбери дату или переключись на недельный обзор.');
 if(tab==='hw'){
  addLead(app,'Собери задания в одном списке и отмечай прогресс по мере выполнения.');
  if(!app.querySelector('.section-stats')){
   const total=S.hw.length,done=S.hw.filter(x=>x.st==='done').length,late=S.hw.filter(x=>x.st!=='done'&&x.due&&x.due<nowS()).length;
   const row=document.createElement('div');row.className='section-stats';row.innerHTML=`<div class="section-stat"><b>${total}</b><span>всего</span></div><div class="section-stat"><b>${done}</b><span>выполнено</span></div><div class="section-stat"><b>${late}</b><span>просрочено</span></div>`;
   const chips=app.querySelector('.row.wrap');if(chips)chips.insertAdjacentElement('beforebegin',row);
  }
 }
 if(tab==='trk')addLead(app,'Небольшие шаги каждый день складываются в устойчивый ритм.');
 if(tab==='notes'&&!ui.note){addLead(app,`${S.notes.length} ${S.notes.length===1?'заметка':S.notes.length>=2&&S.notes.length<=4?'заметки':'заметок'} в личной библиотеке. Поиск работает по названиям, тегам и содержимому.`)}
}
const oldRender=render;render=function(){const r=oldRender.apply(this,arguments);try{enhance()}catch(e){console.warn('dashboard/study UI:',e)}return r};
})();
