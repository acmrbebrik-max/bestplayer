'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const jobs=[
 ['Карточки товара','800 ₽ за 5 слайдов','Обложка и четыре слайда для WB или Ozon.','Карточки','Выстраиваю серию от общего вида к деталям и показываю товар в использовании. Подбираю шрифты и собираю инфографику. Отдаю готовые JPG или PNG.','Фото, размеры и характеристики товара, ссылка на площадку.'],
 ['Видеомонтаж','от 1 500 ₽','Ролики для соцсетей и витрин маркетплейсов.','Монтаж','Отбираю фрагменты, собираю ритм, выравниваю цвет и добавляю титры. Подгоняю кадр под вертикальный или горизонтальный формат и отдаю MP4.','Исходное видео, пример желаемого темпа, длительность и площадка.'],
 ['Графический дизайн','от 500 ₽','Афиши, баннеры и обложки для соцсетей.','Дизайн','Расставляю акценты в тексте, подбираю палитру и собираю макет под нужное разрешение. Дополнительные размеры обсуждаем отдельно.','Текст, логотип, пожелания по стилю и размер макета.'],
 ['Сайт','от 3 000 ₽','Лендинги, портфолио и страницы продуктов.','Сайты','Продумываю порядок блоков, оформляю страницу под компьютер и телефон, настраиваю навигацию и кнопки связи. Домен и публикацию обсуждаем до старта.','Цель страницы, материалы о продукте и контакт для заявок.'],
 ['Логотип','По договорённости','Фирменный знак для бренда или проекта.','Логотипы','Разработаю знак и подберу шрифт. Проверю, как логотип читается в цвете и в одном тоне. Количество вариантов, форматы и цену согласуем до начала работы.','Название, сфера деятельности, примеры стиля и места, где будет использоваться логотип.'],
 ['Аватарка','300 ₽ за 1 шт.','Одна аватарка для профиля или канала.','Аватарки','Оформлю одну квадратную картинку и проверю, как она смотрится в круге. Пришлю готовый файл для загрузки в профиль.','Ник или название, пожелания по цветам и стилю. Если хотите использовать фото или готовый знак, пришлите его.']
];
const modal=$('#modal'), panel=$('#screen'), menu=$('#menu'), burger=$('#burger');
function nav(open){menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',open)}
burger.onclick=()=>{nav(!menu.classList.contains('open'));if(menu.classList.contains('open'))menu.querySelector('a').focus({preventScroll:true})};
document.addEventListener('click',e=>{if(!burger.contains(e.target))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){nav(false);burger.focus()}});
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const hero=$('.hero');
let look=0;
all('.pager button').forEach((el,k)=>el.onclick=()=>{
 look=(look+(k?1:2))%3;
 all('.look').forEach((el,i)=>el.classList.toggle('active',i===look));
 hero.dataset.scene=look;
 $('#num').textContent='0'+(look+1);
 if(!reduce.matches)$('.intro').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'});
});
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const projects=[
 {id:'ryvok',name:'Рывок',job:4,tag:'Логотип бренда',views:['Логотип','Карточки','Сайт'],jobs:[4,0,3],
 task:'Придумать знак для бегового бренда, который легко узнать и на кепке, и на экране телефона.',
 solution:'Три наклонные полосы повторяют направление движения. На чёрной ткани знак выделяется красной вышивкой, а на яркой бирке работает в один цвет.',
 result:'Концепт логотипа на кепке и бирке, серия карточек и макет сайта для двух размеров экрана.'},
 {id:'rush',name:'Rush / Run 01',job:0,tag:'Беговые кроссовки',views:['Обложка','Материал'],
 task:'Зацепить взгляд в ленте маркетплейса, а на следующем слайде дать рассмотреть материал кроссовка.',
 solution:'Поставил подошву по диагонали и оставил под ней тень. Так у кроссовка появился разгон. На втором слайде приблизил шнуровку и показал плетение сетки.',
 result:'Два слайда одной серии для каталога спортивной обуви.'},
 {id:'forma',name:'Forma® Air 01',job:3,tag:'Лендинг наушников',views:['Серебро','Графит'],
 task:'Сделать первый экран для запуска беспроводных наушников. Сразу показать форму чашек, материал и название модели.',
 solution:'Увеличил наушники почти до высоты экрана. Навигацию и короткий заголовок оставил слева. Для разных настроений собрал две версии оформления.',
 result:'Концепт первого экрана в светлой и тёмной палитрах.'},
 {id:'lume',name:'Lumé',job:0,tag:'Парфюмерия',views:['Флакон','Аромат'],
 task:'Передать в карточке аромата ощущение тёплого света и показать детали флакона.',
 solution:'Подобрал близкие по тону стекло, камень и лепестки. На первом слайде оставил видимой надпись, а на втором собрал пирамиду аромата рядом с фрагментом снимка.',
 result:'Две карточки для парфюмерной линии в персиковой палитре.'},
 {id:'plum',name:'Plum!',job:5,tag:'Аватарка и логотип',views:['Аватарка','Логотип'],jobs:[5,4],
 task:'Создать дружелюбный знак для студии иллюстрации и придумать, как он появится в начале ролика.',
 solution:'Собрал персонажа из круглых лепестков. Он моргает, качается и пружинит в такт буквам. Взял три цвета, чтобы знак работал и как маленькая аватарка.',
 result:'Анимированный логотип и статичная версия для соцсетей.'},
 {id:'casa',name:'Casa Serena',job:3,tag:'Сайт виллы',views:['Главная','О вилле'],
 task:'Показать атмосферу средиземноморской виллы и пригласить посетителя на виртуальную прогулку.',
 solution:'Повторил форму арки в шрифте и оставил свободное место между строками. На главной весь экран занимает архитектура. На втором макете рядом с фото появляется рассказ о доме.',
 result:'Пара экранов для сайта бутик-отеля.'},
 {id:'motion',name:'YB Motion',job:1,tag:'Видео для карточки',
 task:'Показать, как сидят капюшон и высокий воротник, без длинной демонстрации и пояснений.',
 solution:'Выбрал крупный план и короткий поворот головы. Движение остаётся по центру квадратного кадра, поэтому силуэт хорошо виден и в маленьком окне.',
 result:'Зацикленный фрагмент без звука для товарной галереи.'},
 {id:'anorak',name:'YB / 01',job:0,tag:'Анорак',views:['Обложка','Детали','Посадка'],
 task:'Помочь покупателю понять крой чёрного анорака, рассмотреть фурнитуру и оценить посадку со спины.',
 solution:'Собрал три плана. На первом — силуэт и название, на втором — молния крупно, на третьем — вид спереди и сзади. Красные плашки связывают серию.',
 result:'Три слайда для карточки бренда уличной одежды.'},
 {id:'north',name:'Север',job:3,tag:'Сайт экспедиций',views:['Компьютер','Телефон'],
 task:'Передать масштаб горного маршрута и подвести посетителя к программе экспедиции.',
 solution:'Использовал фигуру в красной куртке как точку отсчёта для масштаба. На узком экране изменил кадрирование и перенёс название выше линии гор.',
 result:'Два макета первого экрана для разных устройств.'},
 {id:'shift',name:'Сдвиг',job:2,tag:'Айдентика фестиваля',views:['Афиша','Публикация'],
 task:'Придумать узнаваемый визуальный язык для фестиваля графики и типографики.',
 solution:'Соединил холодный хром с кислотным фоном. Ломаная форма контрастирует с плотным набором. Для квадратной публикации развернул композицию и вынес дату в угол.',
 result:'Вертикальная афиша и квадратная обложка для соцсетей.'}
];
const order=['rush','ryvok','forma','plum','lume','north','motion','anorak','casa','shift'];
projects.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
const img=(file,alt='')=>'<img src="'+file+'.webp" alt="'+alt+'" draggable="false">';
function art(id,k=0,detail=false){
 const wrap=(s,cl='')=>'<span class="art '+id+' '+cl+'">'+s+'</span>';
 switch(id){
 case 'lume':return wrap(img('lume','Флакон среди лепестков')+(k?'<b>Lumé</b><span>ВЕРХНЯЯ НОТА<br><i>Белый персик</i><br>СЕРДЦЕ<br><i>Магнолия</i><br>ШЛЕЙФ<br><i>Мягкий мускус</i></span>':'<em>EAU DE PARFUM</em><small>50 ML</small>'),k?'scent':'');
 case 'casa':return wrap(img('casa','Арка виллы и бассейн')+'<span>CS　/　ITALIA</span><b>Casa <i>Serena</i></b>'+(k?'<em>Светлый камень, тень оливы и утренний свет. Из внутреннего двора открывается вид на море.</em>':'<em>ВИЛЛА НА ПОБЕРЕЖЬЕ</em>'),k?'room':'');
 case 'ryvok':return wrap(img('ryvok'+[1,0,2][k],['Вышивка на кепке и бирка','Карточки беговых кроссовок','Сайт на ноутбуке и телефоне'][k]));
 case 'plum':return wrap('<span class="bloom">'+Array.from({length:10},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'<b><i></i><i></i></b><em></em></span><b class="plogo">'+[...'Plum!'].map((c,i)=>'<i style="--i:'+i+'">'+c+'</i>').join('')+'</b><small>ILLUSTRATION CLUB</small>',!k?'avatar paused':reduce.matches?'paused':'');
 case 'rush':return wrap(img(k?'mesh':'sprint',k?'Фактура сетки и шнуровка':'Кроссовок в движении')+
 (k?'<b>СЕТКА</b><em>ФАКТУРА ВЕРХА</em><i></i>':'<b>RUSH</b><em>RUN / 01</em><small>БЕГОВЫЕ КРОССОВКИ</small>'),k?'zoom':'');
 case 'forma':return wrap(img('forma','Серебристые наушники')+'<span class="fnav"><b>forma®</b><span>Звук　　 Дизайн　　 Характеристики</span></span><span class="fmain"><b>Air 01</b><span>Только вы<br>и ваша музыка.</span><small>Выбрать цвет</small></span><i>01 ━━━ 02</i>',k?'dark':'');
 case 'motion':return detail?'<video class="movie" src="yb-motion.mp4" controls autoplay muted loop playsinline aria-label="Анорак в движении"></video>':wrap(img('hero','Модель в капюшоне')+'<small>YB® &nbsp; MOTION</small><span class="play">'+icon('play')+'</span><em>00:03</em>');
 case 'anorak':return detail?'<img class="slide" src="yb'+k+'.webp" alt="'+['Анорак, обложка','Детали молнии','Посадка спереди и сзади'][k]+'">':wrap(img('yb1')+img('yb2')+img('yb0','Серия слайдов об анораке'));
 case 'north':return wrap(img('north','Человек на снежном хребте')+'<span class="nhead">▲ &nbsp; Высота<span>Экспедиции　　О нас　　Контакты</span></span><b>СЕВЕР</b><em>ПУТЕШЕСТВИЕ ПО КАМЧАТКЕ</em><small>Программа тура</small>',k?'mobile':'');
 case 'shift':return wrap(img('shift','Хромированная скульптура')+'<b>СДВИГ</b><span>ФЕСТИВАЛЬ<br>ДИЗАЙНА</span><em>24—26 МАЯ</em>'+icon('spark'),k?'post':'');
 }
}
const grid=$('.grid');
projects.forEach(p=>{
 const b=document.createElement('a');b.className='project';b.dataset.job=p.job;b.href='#project-'+p.id;
 b.setAttribute('aria-label','Открыть проект «'+p.name+'»');
 b.innerHTML=art(p.id)+'<span class="caption"><strong>'+p.name+'</strong><span>'+p.tag+'</span></span>';
 grid.append(b);
});
const phone=matchMedia('(max-width:620px)');
let filter='Все', expanded=false;
const more=$('#more');
function refreshGrid(){
 let count=0;
 projects.forEach((p,i)=>{
  const matches=filter==='Все'||(p.jobs||[p.job]).some(j=>jobs[j][3]===filter);
  const a=grid.children[i];
  if(p.jobs){
   const variant=Math.max(0,p.jobs.findIndex(j=>jobs[j][3]===filter));
   if(Number(a.dataset.variant||0)!==variant){
    a.querySelector('.art').outerHTML=art(p.id,variant);
    a.querySelector('.caption>span').textContent=variant?p.views[variant]:p.tag;
    a.dataset.variant=variant;
   }
  }
  a.hidden=!matches||(phone.matches&&!expanded&&count>=4);
  if(matches)count++;
 });
 more.hidden=!phone.matches||count<=4||expanded;
 more.textContent='Все работы ('+count+') ↓';
}
more.onclick=()=>{expanded=true;refreshGrid();grid.children[4].focus({preventScroll:true});grid.children[4].scrollIntoView({block:'start'})};
phone.addEventListener('change',refreshGrid);
['Все','Карточки','Логотипы','Сайты','Монтаж','Дизайн'].forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',!i);
 b.onclick=()=>{
  all('.filters button').forEach(t=>t.setAttribute('aria-pressed',b===t));
  filter=name;expanded=false;refreshGrid();
 };
 $('.filters').append(b);
});
refreshGrid();
const serviceOrder=[0,4,5,3,1,2];
serviceOrder.forEach((id,position)=>{
 const [name,price,info,cat,what,needs]=jobs[id];
 const d=document.createElement('details');
 if(id===4)d.id='logos';
 if(id===5)d.id='avatar';
 d.innerHTML='<summary><small>0'+(position+1)+'</small><strong>'+name+'</strong><span>'+info+'</span><b>'+price+'</b></summary><div class="scope"><div><h3>Что сделаю</h3><p>'+what+'</p></div><div><h3>Что понадобится</h3><p>'+needs+'</p></div><button class="primary">'+(id===5?'Заказать аватарку':id===4?'Обсудить логотип':'Обсудить проект')+'</button></div>';
 d.querySelector('button').onclick=()=>start(id);$('#rates').append(d);
});
$('.brandLink').onclick=()=>{$('#logos').open=true};
let release=()=>{};

function show(markup,kind='brief'){
 release();release=()=>{};modal.onkeydown=null;
 panel.innerHTML=markup;
 modal.className=kind;
 if(!modal.open)modal.showModal();
 $('#modalTitle').tabIndex=-1;$('#modalTitle').focus({preventScroll:true});modal.scrollTop=0;
}
$('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
function clearProject(){
 if(location.hash.startsWith('#project-'))history.replaceState(null,'',location.pathname+location.search+'#work');
}
modal.addEventListener('close',()=>{release();release=()=>{};panel.replaceChildren();modal.onkeydown=null;clearProject()});
function openProject(p){
 const text=['Задача','Решение','Формат'].map((head,i)=>'<h3>'+head+'</h3><p>'+[p.task,p.solution,p.result][i]+'</p>').join('');
 show('<div class="case"><div class="gallery"><div class="stage" data-id="'+p.id+'">'+art(p.id,0,true)+'</div><div class="variants"></div></div><div class="story"><div class="eyebrow">Концепт / '+jobs[p.job][3]+'</div><h2 id="modalTitle">'+p.name+'</h2>'+text+'<button class="primary" id="like">Обсудить похожий проект</button><button class="nextCase">Следующий проект '+icon('chev')+'</button></div></div>','viewer');
 $('#like').onclick=()=>{clearProject();start(p.job,p.name)};
 $('.nextCase').onclick=()=>{const next=projects[(projects.indexOf(p)+1)%projects.length];history.replaceState(null,'','#project-'+next.id);openProject(next)};
 if(!p.views)return;
 let active=0;
 function choose(k){const id=p.jobs?.[k]??p.job; $('.story .eyebrow').textContent='Концепт / '+jobs[id][3];$('#like').textContent=id===5?'Заказать аватарку · 300 ₽':id===4?'Обсудить логотип':'Обсудить похожий проект'; $('#like').onclick=()=>{clearProject();start(id,p.name)};}
 choose(0);
 p.views.forEach((v,k)=>{
  const b=document.createElement('button');b.textContent=v;b.setAttribute('aria-pressed',!k);
  b.onclick=()=>{active=k;choose(k);$('.stage').innerHTML=art(p.id,k,true);all('.variants button').forEach(t=>t.setAttribute('aria-pressed',b===t))};
  $('.variants').append(b);
 });
 const selected=p.jobs?.findIndex(j=>jobs[j][3]===filter);
 if(selected>0)all('.variants button')[selected].click();
 const stage=$('.stage');
 let point;
 stage.addEventListener('touchstart',ev=>{point=ev.touches.length===1?ev.touches[0]:null},{passive:true});
 stage.addEventListener('touchend',ev=>{
  if(!point)return;
  const dx=ev.changedTouches[0].clientX-point.clientX,dy=ev.changedTouches[0].clientY-point.clientY;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.6)all('.variants button')[(active+(dx<0?1:-1)+p.views.length)%p.views.length].click();
  point=null;
 },{passive:true});
 modal.onkeydown=e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){
   e.preventDefault();const n=p.views.length;
   all('.variants button')[(active+(e.key==='ArrowRight'?1:n-1))%n].click();
  }
 };
}
function route(){
 const p=projects.find(p=>location.hash==='#project-'+p.id);
 if(p)openProject(p);else if(modal.open)modal.close();
 if(location.hash==='#logos')$('#logos').open=true;
}
window.addEventListener('hashchange',route);
route();
const deadlines=['За 1–2 дня','В течение недели','В течение месяца','Обсудим срок'];
let brief;
function start(i,ref){
 modal.onkeydown=null;
 brief={job:i,deadline:'',date:'',budget:i===5?'300':'',info:ref?'Мне понравился проект «'+ref+'». ':''};
 step(i==null?0:1);
}
all('[data-start]').forEach(b=>b.onclick=()=>start(null));
function step(s){
 const title=['Что вам нужно?','К какому сроку?','Какой бюджет?','Проверьте заявку'][s];
 let inner='<div class="eyebrow">Обсудить проект · '+(s+1)+' / 4</div><div class="steps">'+[0,1,2,3].map(n=>'<i class="'+(n<=s?'done':'')+'"></i>').join('')+'</div><h2 id="modalTitle">'+title+'</h2>';
 const opts=(arr,v)=>arr.map(([name,desc],k)=>'<button type="button" class="option" aria-pressed="'+(k===v)+'">'+name+(desc?'<small>'+desc+'</small>':'')+'</button>').join('');
 const back='<button class="ghost" id="back" type="button">Назад</button>';
 if(s===0)inner+=opts(serviceOrder.map(n=>jobs[n]),serviceOrder.indexOf(brief.job));
 if(s===1){
  const now=new Date();const min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  inner+='<p class="hint">'+jobs[brief.job][0]+' · '+jobs[brief.job][1]+'</p>'+opts(deadlines.map(n=>[n]),deadlines.indexOf(brief.deadline))+'<form><label>Или выберите дату<input type="date" min="'+min+'" value="'+brief.date+'" required></label><div class="actions">'+back+'<button class="primary">Далее</button></div></form>';
 }
 if(s===2)inner+='<p class="hint">'+jobs[brief.job][0]+' · '+jobs[brief.job][1]+'</p><form><label>Бюджет в рублях<input type="number" min="1" max="999999999" step="1" inputmode="numeric" placeholder="Обсудим" id="amount"></label><label>Расскажите о задаче<textarea rows="4" maxlength="500" id="info" placeholder="Что нужно сделать? Какие материалы уже есть?"></textarea></label><div class="actions">'+back+'<button class="primary">Проверить заявку</button></div></form>';
 if(s===3)inner+='<label>Текст сообщения<textarea rows="8" id="message" maxlength="900" required></textarea></label><button class="copy">Скопировать текст</button><p class="hint" role="status">Откроется чат с @fnjkeej. Нажмите «Отправить» в Telegram.</p><div class="actions">'+back+'<a class="primary" id="send" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#plane"/></svg>В Telegram</a></div>';
 show(inner);
 if(s>0)$('#back').onclick=()=>step(s-1);
 if(s===0)all('.option').forEach((b,k)=>b.onclick=()=>{if(brief.job!==serviceOrder[k])brief.budget=serviceOrder[k]===5?'300':'';brief.job=serviceOrder[k];step(1)});
 if(s===1){
  const date=$('dialog input');
  all('.option').forEach((b,k)=>b.onclick=()=>{brief.deadline=deadlines[k];brief.date='';step(2)});
  date.oninput=()=>all('.option').forEach(b=>b.setAttribute('aria-pressed','false'));
  $('dialog form').onsubmit=e=>{e.preventDefault();brief.date=date.value;brief.deadline='До '+date.value.split('-').reverse().join('.');step(2)};
 }
 if(s===2){
  const amount=$('#amount'), info=$('#info');
  amount.value=brief.budget;info.value=brief.info;
  amount.oninput=()=>brief.budget=amount.value;info.oninput=()=>brief.info=info.value;
  $('dialog form').onsubmit=e=>{e.preventDefault();step(3)};
 }
 if(s===3){
  const m=$('#message'),send=$('#send'),copy=$('.copy');
  const budget=brief.budget?Number(brief.budget).toLocaleString('ru-RU')+' ₽':'Обсудим';
  const prepared=['Привет! Хочу обсудить проект.','','Услуга — '+jobs[brief.job][0],'Срок — '+brief.deadline,'Бюджет — '+budget,'',brief.info.trim()].join('\n').trim();
  m.value=brief.previous===prepared?brief.draft:prepared;brief.previous=prepared;
  m.oninput=()=>{brief.draft=m.value;send.href='https://t.me/fnjkeej?text='+encodeURIComponent(m.value.trim());m.setCustomValidity(m.value.trim()?'':'Введите текст сообщения');copy.textContent='Скопировать текст'};
  m.oninput();
  send.onclick=e=>{if(!m.reportValidity())e.preventDefault()};
  copy.onclick=async()=>{
   if(!m.reportValidity())return;
   try{await navigator.clipboard.writeText(m.value);copy.textContent='Текст скопирован'}catch{
    m.focus();m.select();copy.textContent=document.execCommand('copy')?'Текст скопирован':'Текст выделен. Выберите «Копировать»';
   }
  };
 }
}


if(!reduce.matches&&'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  entries.forEach(({target:t,isIntersecting})=>{
   if(!isIntersecting)return;
   reveal.unobserve(t);
   t.animate([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:35*(Number(t.dataset.delay)||0),easing:'cubic-bezier(.18,.67,.26,1)',fill:'backwards'});
  })
 },{threshold:.035});
 all('.project,#rates details,.bio,.portrait,.qa,.stepsGrid>div,.contact').forEach((el,i)=>{
  el.dataset.delay=i%3;reveal.observe(el);
 });
 all('.project').forEach(a=>{
  const art=a.querySelector('.art');
  a.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse')return;
   const box=a.getBoundingClientRect();
   art.style.setProperty('--tiltX',((e.clientX-box.left)/box.width-.5)*8+'deg');
   art.style.setProperty('--tiltY',-((e.clientY-box.top)/box.height-.5)*8+'deg');
  });
  a.addEventListener('pointerleave',()=>{art.style.removeProperty('--tiltX');art.style.removeProperty('--tiltY')});
 });
}

// A silent, seekable edit rendered from the same artwork as the gallery.
$('.reelBtn').onclick=async()=>{
 show('<h2 id="modalTitle">YUNGBOY　/　ШОУРИЛ</h2><canvas width="1280" height="720" aria-label="Шоурил проектов без звука"></canvas><div class="controls"><button id="toggle" aria-label="Пауза">'+icon('play')+'</button><input id="seek" type="range" min="0" max="12" value="0" step="0.01" aria-label="Позиция видео"><output>00:00 / 00:12</output></div>','cinema');
 const canvas=$('canvas'),ctx=canvas.getContext('2d'),seek=$('#seek'),toggle=$('#toggle'),out=$('output');
 const pics={};
 let request,playing=false,disposed=false,pos=0,startTime;
 release=()=>{disposed=true;cancelAnimationFrame(request)};
 const names=['rush','sprint','mesh','forma','yb0','yb1','yb2','lume','north','casa','shift','hero'];
 const rect=(color,x=0,y=0,w=1280,h=720)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
 const title=(str,x,y,size,color='#fff',font='bold',align='center')=>{
  ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='middle';
  ctx.font=font+' '+size+'px '+(font==='italic'?'Georgia,serif':'Arial,sans-serif');
  ctx.fillText(str,x,y);
 };
 const photo=(id,x,y,w,h,scale=1,ax=.5,ay=.5)=>{
  const im=pics[id];if(!im||!im.naturalWidth)return;
  const ratio=Math.max(w/im.width,h/im.height)*scale;
  const iw=im.width*ratio,ih=im.height*ratio;
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
  ctx.drawImage(im,x-(iw-w)*ax,y-(ih-h)*ay,iw,ih);ctx.restore();
 };
 const ease=n=>1-(1-Math.min(1,Math.max(0,n)))**3;
 const white='#fbfaf8',red='#ff3925',black='#0c0c0d';
 const fill=(id,s=1,x=.5,y=.5)=>photo(id,0,0,1280,720,s,x,y);
 function draw(t){
  rect(black);
  if(t<1.38){
   fill('rush',1.13-.09*t,.72,.4);
   ctx.save();ctx.translate(-700+ease(t*2.7)*760,0);ctx.transform(.76,0,-.14,1.52,0,-170);
   title('YUNG',70,290,161,white,'bold italic','left');title('BOY',70,420,161,white,'bold italic','left');ctx.restore();
   rect(red,0,690,1280*t/1.38,30);
  }else if(t<2.8){
   let u=t-1.38;fill('mesh',1.2+u*.16);
   photo('sprint',265,0,750,720,1.24-.24*ease(u*1.7));
   ctx.save();ctx.translate(640,350);ctx.rotate(-.16);
   title('RUSH',-650+1320*ease(u*.85),-225,178,white,'bold italic');
   title('RUN 01',650-1320*ease(u*.85),235,168,white,'bold italic');ctx.restore();
  }else if(t<4.2){
   let u=t-2.8;rect('#fce0d2');photo('lume',530,0,750,720,1+u*.12);
   title('Lumé',268,325+80*(1-ease(u*1.6)),159,'#6d352b','italic');
   title('E A U   D E   P A R F U M',268,465,22,'#6d352b','normal');
   rect('#a04639',84,490,ease(u)*368,2);
  }else if(t<5.55){
   let u=t-4.2;fill('forma',1.22-.19*ease(u),.67,.53);
   title('forma®',60,90,54,black,'bold','left');
   title('Air 01',58,350,144,black,'normal','left');title('ТОЛЬКО ВЫ И ВАША МУЗЫКА',66,461,23,black,'normal','left');
   for(let i=0;i<32;i++){const h=6+68*Math.pow(Math.sin(i*.22+u*5),2)*Math.sin(i/32*Math.PI);rect(black,67+i*12,586-h/2,4,h)}
  }else if(t<7){
   let u=t-5.55;rect('#232324');
   for(let i=0;i<3;i++){photo('yb'+i,i*428,(-1)**i*(1-ease(2.5*u-i*.24))*760,424,720,1.02+.04*u)}
  }else if(t<8.4){
   let u=t-7;fill('casa',1.16-u*.1,.48,.42);rect('#2e1f1633');title('Casa Serena',640,380-42*ease(u),127,white,'italic');
  }else if(t<9.65){
   let u=t-8.4;fill('north',1.2-u*.14,.5,.5);rect('#03294926');title('СЕВЕР',640,143,156);title('К А М Ч А Т К А',640,240,23);
  }else if(t<10.75){
   let u=t-9.65;rect('#cff600');ctx.save();ctx.translate(640,360);ctx.rotate(u*.64);photo('shift',-390,-390,780,780);ctx.restore();title('СДВИГ',640,350,240,black);
  }else{
   let u=t-10.75;fill('hero',1.1-.08*ease(u),.77,.5);rect('#0007');
   title('YUNGBOY',640,307,167,white,'bold italic');title('@fnjkeej',640,458,53,white,'normal');
   rect(red,0,700,ease(u)*1280,20);
  }
  for(const cut of [1.38,2.8,4.2,5.55,7,8.4,9.65,10.75]){
   const u=(t-cut)/.18;
   if(Math.abs(u)<1&&!reduce.matches){ctx.save();ctx.transform(1,0,-.23,1,100,0);rect(cut===2.8||cut===7?'#ffdfd3':cut===9.65?'#d2f606':black,1490*u-140,0,1580,720);ctx.restore()}
  }
  seek.value=t;out.textContent='00:'+String(Math.floor(t)).padStart(2,'0')+' / 00:12';
 }
 draw(0);title('Загрузка…',640,360,32,white,'normal');
 await Promise.all(names.map(async n=>{let im=new Image();im.src=n+'.webp';pics[n]=im;try{await im.decode()}catch{}}));
 if(disposed)return;
 function play(on){
  cancelAnimationFrame(request);playing=on;
  toggle.innerHTML=playing?'<svg viewBox="0 0 16 16" fill="currentColor"><path d="M3 1h3v14H3zM10 1h3v14h-3z"/></svg>':icon('play');
  toggle.setAttribute('aria-label',playing?'Пауза':pos===12?'Повторить':'Воспроизвести');
  if(playing){if(pos>=12)pos=0;startTime=performance.now()-pos*1000;request=requestAnimationFrame(tick)}
 }
 function tick(now){
  if(disposed)return;pos=Math.max(0,Math.min((now-startTime)/1000,12));draw(pos);
  if(pos>=12)play(false);else request=requestAnimationFrame(tick);
 }
 seek.oninput=()=>{pos=+seek.value;draw(pos);startTime=performance.now()-pos*1000};
 canvas.onclick=toggle.onclick=()=>play(!playing);
 modal.onkeydown=e=>{if(e.code==='Space'&&e.target!==toggle&&e.target!==$('.close')){e.preventDefault();play(!playing)}};
 draw(0);play(true);
};
const changeCover=$('.swap');
changeCover.onclick=()=>$('.pager button[aria-label="Следующая обложка"]').click();
let touchStart=null;
hero.addEventListener('touchstart',ev=>{
 touchStart=ev.touches.length===1?[ev.touches[0].clientX,ev.touches[0].clientY]:null;
},{passive:true});
hero.addEventListener('touchend',ev=>{
 if(!touchStart)return;
 const x=ev.changedTouches[0].clientX-touchStart[0], y=ev.changedTouches[0].clientY-touchStart[1];
 if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.8)all('.pager button[aria-label]')[x<0?1:0].click();
 touchStart=null;
},{passive:true});
if(!reduce.matches){
 hero.addEventListener('pointermove',ev=>{
  if(ev.pointerType!=='mouse')return;
  const r=hero.getBoundingClientRect();
  hero.style.setProperty('--panX',((ev.clientX-r.left)/r.width-.5)*1.5+'%');
  hero.style.setProperty('--panY',((ev.clientY-r.top)/r.height-.5)*1.45+'%');
 });
 hero.addEventListener('pointerleave',()=>{hero.style.removeProperty('--panX');hero.style.removeProperty('--panY')});
}



