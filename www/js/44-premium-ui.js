/* ===== 44: тёплая премиальная оболочка интерфейса + центр обновлений ===== */
(function(){
'use strict';
const css=`
:root{
 --coffee-950:#211a17;--coffee-900:#2b211c;--coffee-800:#392b24;--coffee-700:#514034;
 --cream-100:#f5efe5;--cream-200:#e9dfd0;--olive:#858d70;--olive-2:#a1a78b;
 --premium-shadow:0 12px 32px rgba(29,20,15,.10);
}
html.premium-base:not([data-theme=dark]){--bg:#f3eee6;--card:#fbf8f2;--tx:#2d241e;--mu:#85796d;--bd:#e4d9ca;--ac:#7e896d;--ok:#6f8c68;--wa:#bd9258;--er:#b96b5d}
html.premium-base[data-theme=dark]{--bg:#211a17;--card:#2d241f;--tx:#f0e7da;--mu:#b3a596;--bd:#493a30;--ac:#a0a982;--ok:#8ba27b;--wa:#d0a56c;--er:#d17e70}
html:not(.premium-base){--olive:var(--ac)}
body{font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:-.012em;background-color:var(--bg);background-image:radial-gradient(70% 34% at 50% 0%,rgba(190,151,108,.13),transparent 72%);background-attachment:fixed}
#app{max-width:680px;padding:24px 18px calc(112px + env(safe-area-inset-bottom,0px))}
#app h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(25px,6vw,31px);font-weight:600;letter-spacing:-.035em;line-height:1.15;color:var(--tx);margin:0 0 5px;background:none;-webkit-text-fill-color:currentColor}
#app h2{font-size:14px;font-weight:750;letter-spacing:.075em;text-transform:uppercase;color:var(--mu);margin:24px 2px 10px}
#app .mu{color:var(--mu);font-size:12px;line-height:1.55}
#app .card{background:var(--card);border:1px solid var(--bd);border-radius:19px;padding:15px 16px;margin-bottom:11px;box-shadow:0 3px 14px rgba(35,25,18,.035)}
html.premium-base #app .card.hero{background:linear-gradient(135deg,#3b2b23,#5a4434 65%,#75634b);color:#f7eee2;border:1px solid rgba(255,255,255,.10);box-shadow:0 14px 32px rgba(49,34,25,.18)}
html.premium-base #app .card.hero .mu{color:#e6d7c6cc}
html.premium-base #app .card.hero .bar{background:#ffffff30}
html.premium-base #app .card.hero .bar i{background:#d4c49d}
#app button,#app .btn{font-family:inherit;font-weight:650;letter-spacing:-.01em;border-radius:13px;min-height:42px;padding:9px 14px;background:var(--olive);color:#fff;box-shadow:0 4px 12px rgba(73,83,56,.14);transition:transform .18s ease,filter .18s ease,box-shadow .18s ease}
#app button:active{transform:translateY(1px) scale(.985)}
#app button.g,#app .chip{background:transparent;color:var(--tx);border:1px solid var(--bd);box-shadow:none}
#app button.sm{min-height:34px;padding:6px 11px}
#app .chip{border-radius:999px;padding:6px 12px}
#app .chip.on{background:var(--olive);border-color:var(--olive);color:#fff}
#app input,#app select,#app textarea{background:color-mix(in srgb,var(--card) 90%,var(--bg));border:1px solid var(--bd);border-radius:12px;color:var(--tx);padding:11px 12px;outline:none;box-shadow:none}
#app input:focus,#app select:focus,#app textarea:focus{border-color:var(--olive);box-shadow:0 0 0 3px color-mix(in srgb,var(--olive) 17%,transparent)}
#app label{color:var(--mu);font-size:12px;font-weight:600;letter-spacing:.01em}
#app .tag{border-radius:8px;font-weight:650}
#app .cal .d{border-radius:11px}
#app .cal .d.t{border-color:var(--olive)}#app .cal .d.s{background:var(--olive)}
#app .les{border-left-width:3px;border-radius:0 9px 9px 0;padding-top:4px;padding-bottom:4px}
nav{background:transparent;border:0;padding:0 14px calc(12px + env(safe-area-inset-bottom,0px));pointer-events:none}
nav #nav{pointer-events:auto;max-width:620px;width:100%;margin:0 auto;padding:7px;background:color-mix(in srgb,var(--card) 92%,transparent);border:1px solid var(--bd);border-radius:21px;box-shadow:0 12px 36px rgba(30,22,17,.16);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);gap:3px}
nav button{flex:1;min-width:0;background:transparent!important;color:var(--mu)!important;box-shadow:none!important;border-radius:15px!important;min-height:54px!important;padding:5px 2px!important;font-size:10px!important;font-weight:650!important}
nav button b{font-size:19px!important;line-height:1.25;margin-bottom:2px;filter:saturate(.7)}
nav button.on{background:color-mix(in srgb,var(--olive) 14%,transparent)!important;color:var(--olive)!important}
#toast{border:1px solid #ffffff22;box-shadow:0 12px 30px #0003;backdrop-filter:blur(12px)}
.premium-more-intro{padding:16px 2px 6px}.premium-more-intro p{margin:4px 0 0;color:var(--mu);font-size:13px}.premium-quick-label{font-size:10px;font-weight:750;letter-spacing:.13em;color:var(--mu);margin-top:19px}
.premium-shortcuts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:12px 0 22px}
.premium-shortcut{display:flex;align-items:center;gap:11px;text-align:left!important;min-height:68px!important;padding:12px!important;background:var(--card)!important;color:var(--tx)!important;border:1px solid var(--bd)!important;box-shadow:none!important;border-radius:16px!important}
.premium-shortcut .pi{width:37px;height:37px;display:grid;place-items:center;flex:none;border-radius:12px;background:color-mix(in srgb,var(--olive) 13%,transparent);font-size:18px}
.premium-shortcut small{display:block;color:var(--mu);font-size:11px;font-weight:500;margin-top:2px}
.premium-release{border:1px solid var(--bd);border-radius:17px;padding:15px;margin:10px 0;background:var(--card)}
.premium-release .pr-date{font-size:11px;color:var(--mu);margin-bottom:5px}
.premium-release h3{margin:0 0 8px;font-size:15px}
.premium-release ul{margin:0;padding-left:19px;color:var(--mu);font-size:13px;line-height:1.7}
.premium-update-hero{padding:19px;border-radius:19px;background:linear-gradient(135deg,#3b2b23,#65513d);color:#f6eee3;margin:14px 0}
.premium-update-hero .mu{color:#e5d7c6}
@media(min-width:700px){#app{padding-left:24px;padding-right:24px}.premium-shortcuts{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){#app button,nav button{transition:none!important}}
@media(prefers-color-scheme:dark){html.premium-base:not([data-theme=light]){--bg:#211a17;--card:#2d241f;--tx:#f0e7da;--mu:#b3a596;--bd:#493a30;--ac:#a0a982;--ok:#8ba27b;--wa:#d0a56c;--er:#d17e70}}
.more-fold{background:var(--card);border:1px solid var(--bd);border-radius:16px;margin:9px 0;overflow:hidden;box-shadow:0 3px 14px rgba(35,25,18,.035)}
.more-fold>summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 16px;cursor:pointer;font-size:13px;font-weight:750;letter-spacing:.055em;text-transform:uppercase;color:var(--mu)}
.more-fold>summary::-webkit-details-marker{display:none}.more-fold>summary:after{content:'⌄';font-size:18px;font-weight:400;transition:transform .18s}.more-fold[open]>summary:after{transform:rotate(180deg)}
.more-fold-body{padding:0 13px 13px}.more-fold-body>.card{box-shadow:none;margin:0 0 8px}.more-fold-body>h2{display:none}
#app[data-premium-view=home] .home-hero{position:relative;overflow:hidden;border-radius:22px;padding:20px;margin-top:14px}
#app[data-premium-view=home] .home-hero:after{content:'';position:absolute;width:170px;height:170px;right:-80px;top:-95px;border:1px solid #ffffff20;border-radius:50%;box-shadow:0 0 0 24px #ffffff08,0 0 0 48px #ffffff05;pointer-events:none}
#app[data-premium-view=home] .home-quick-actions{margin:13px 0 19px}
`;
const style=document.createElement('style');style.id='premium-ui';style.textContent=css;document.head.appendChild(style);
const syncBaseTheme=()=>document.documentElement.classList.toggle('premium-base',!S.th||S.th==='std'||S.th==='auto');
syncBaseTheme();
if(typeof applyTheme==='function'){const _applyTheme=applyTheme;applyTheme=function(id){const r=_applyTheme.apply(this,arguments);syncBaseTheme();return r}}

/* Короткие маршруты собирают разрозненные инструменты в понятные группы. */
const _more=more;
more=function(){
 const shortcuts=[
  ['📊','Статистика','Итоги и динамика','stat'],['💰','Финансы','План и расходы','fin'],
  ['🎬','Кинозал','Фильмы, сериалы и книги','cine'],['🔄','Обновления','Версии и изменения','updates']
 ];
 const cards=shortcuts.map(([ic,n,d,k])=>`<button class="premium-shortcut" data-a="tab:${k}"><span class="pi">${ic}</span><span><b>${n}</b><small>${d}</small></span></button>`).join('');
 const rest=_more().replace(/^\s*<h1>Ещё<\/h1>/,'').replace(/<div class="row" style="margin:8px 0"><button class="g" style="flex:1;border-color:#c9a45c88;color:#f1d9a0" data-a="tab:cine">🎞 Кинозал · фильмы, сериалы, книги<\/button><\/div>/,'');
 return `<div class="premium-more-intro"><h1>Ещё</h1><p>Инструменты, настройки и пространство приложения.</p><div class="premium-quick-label">БЫСТРЫЙ ДОСТУП</div></div><div class="premium-shortcuts">${cards}</div>`+rest;
};

function updatesV(){return `<div class="row sp"><button class="g sm" data-a="tab:more">← Назад</button><span class="mu">ПЛАННЕР · CHANGELOG</span></div><h1 style="margin-top:16px">Обновления</h1><p class="mu">Что менялось в приложении и какие возможности появились.</p>
<div class="premium-update-hero"><div class="mu">ТЕКУЩАЯ СБОРКА</div><div style="font:600 25px Georgia,serif;margin:4px 0">${window.BUILD||'Планнер'}</div><div class="mu">Проверка и инструменты — ниже. В браузере сайт обновляется автоматически, в приложении обновление устанавливается при следующем запуске.</div></div>
<h2 style="margin-top:22px">Инструменты</h2>${['live','sched','backup'].map(k=>{try{return (window.__uCards&&window.__uCards[k])?window.__uCards[k]():''}catch(e){return ''}}).join('')}<div class="card"><b>🤖 Помощник</b><p class="mu">Открыть чат с помощником.</p><button data-aio="1">Открыть помощника</button></div>
<div class="row sp" style="margin:20px 2px 8px"><h2 style="margin:0">История релизов</h2><span class="mu">последние версии</span></div>
<div class="premium-release"><div class="pr-date">РЕЛИЗ · v10.7.0</div><h3>Порядок в «Ещё», покупки и единые цвета</h3><ul><li>Расписание, обновления, резервные копии и колонки заметок собраны на этой странице.</li><li>«Интерфейс» — отдельный раздел: виджеты, цвета и фон, панель и кнопки.</li><li>В трекере появились «Покупки» — списки в формате to-do.</li><li>Документы стали обычным подприложением: в «Учёбе» и в «Ещё».</li><li>Кинозал умеет экспортировать фильмы, сериалы и книги (TXT, CSV, JSON).</li><li>Выбор основного, контрастного цвета и фона; выбивающиеся элементы перекрашены.</li></ul></div>
<div class="premium-release"><div class="pr-date">ОБНОВЛЕНИЕ · v10.3.1</div><h3>Полировка главной и рабочих экранов</h3><ul><li>На главной добавлена наглядная полоса выполнения домашних заданий.</li><li>Календарь стал удобнее для выбора даты и визуального поиска дней с занятиями.</li><li>Карточки заданий, заметок и трекера получили более аккуратные состояния и микроанимации.</li></ul></div>
<div class="premium-release"><div class="pr-date">РЕЛИЗ · v10.3</div><h3>Главная и основные разделы</h3><ul><li>На главной появилась компактная сводка занятий, активных заданий и заметок.</li><li>Учёба, домашние задания, трекер и заметки получили более ясную визуальную иерархию.</li><li>Календарь, списки и карточки приведены к общей кофейно-оливковой системе.</li></ul></div>
<div class="premium-release"><div class="pr-date">РЕЛИЗ · v10.2</div><h3>Тёплый интерфейс и центр обновлений</h3><ul><li>Кофейная палитра, мягкие поверхности и оливковый акцент.</li><li>Главная стала выразительнее, раздел «Ещё» собран в компактные группы.</li><li>Появился отдельный центр обновлений с историей релизов.</li></ul></div>
<div class="premium-release"><div class="pr-date">РЕЛИЗ · v10.1</div><h3>Чистка и устойчивость проекта</h3><ul><li>Очищена структура репозитория и обновлена карта проекта.</li><li>Проверка проекта выявляет синтаксические ошибки и рассинхронизацию списка файлов.</li><li>Поведение приложения в этом релизе не менялось.</li></ul></div>
<div class="premium-release"><div class="pr-date">РЕЛИЗ · v10</div><h3>Кинозал</h3><ul><li>Фильмы, сериалы и книги в одной личной коллекции.</li><li>Списки «Любимое», «Хочу» и «Просмотрено», оценки и комментарии.</li><li>Поиск обложек и описаний через TMDB и Open Library.</li></ul></div>
<div class="premium-release"><div class="pr-date">РАНЕЕ · v9–v6</div><h3>Расписание, ИИ и облако</h3><ul><li>Автоматическое обновление расписания и резервный источник данных.</li><li>ИИ-помощник, история данных и синхронизация между устройствами.</li><li>Веб-версия и механизм обновления приложения.</li></ul></div>
<div class="mu" style="margin:18px 4px">Подробный журнал разработки хранится в CHANGELOG.md. Список здесь — краткое описание основных пользовательских изменений.</div></div>`}
window.updatesV=updatesV;
function polishRenderedView(){
 const app=$('#app');if(!app)return;
 if(ui.tab==='home'){
  app.dataset.premiumView='home';
  const head=app.querySelector(':scope > .row.sp');if(head)head.classList.add('home-heading');
  const date=head&&head.nextElementSibling;if(date&&date.classList.contains('mu'))date.classList.add('home-date');
  const hero=app.querySelector('.hero');if(hero)hero.classList.add('home-hero');
  const fab=app.querySelector('.fab');if(fab)fab.classList.add('home-quick-actions');
 }else if(ui.tab==='more'){
  app.dataset.premiumView='more';
  const title=app.querySelector('h1');if(title)title.classList.add('premium-page-title');
  [...app.querySelectorAll(':scope > h2')].forEach((head,index)=>{
   const fold=document.createElement('details');fold.className='more-fold';if(index<2)fold.open=true;
   const summary=document.createElement('summary');summary.textContent=head.textContent.trim();
   const body=document.createElement('div');body.className='more-fold-body';let node=head.nextSibling;
   while(node&&!(node.nodeType===1&&node.matches('h1,h2'))){const next=node.nextSibling;body.appendChild(node);node=next}
   fold.append(summary,body);head.replaceWith(fold);
  });
 }else app.dataset.premiumView='section';
}
const _render=render;
render=function(){if(ui.tab==='updates'){document.documentElement.dataset.theme=S.theme==='auto'?'':S.theme;$('#nav').innerHTML=[['home','🏠','Главная'],['sched','📅','Учёба'],['trk','🔥','Трекер'],['notes','📝','Заметки'],['more','⋯','Ещё']].map(([k,i,t])=>`<button class="${ui.tab===k?'on':''}" data-a="tab:${k}"><b>${i}</b>${t}</button>`).join('');$('#app').innerHTML=window.updatesV();$('#app').dataset.premiumView='updates';return}
 const result=_render.apply(this,arguments);try{polishRenderedView()}catch(e){console.warn('premium UI:',e)}return result};
})();
