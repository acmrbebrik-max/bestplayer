'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const jobs=[
 ['Карточки товара','800 ₽ за 5 слайдов','Обложка и четыре слайда для WB или Ozon.','Карточки','Три слайда из концепта для маркетплейса. На обложке показал силуэт, затем крупно выделил молнию и показал посадку с двух сторон.'],
 ['Видеомонтаж','от 1 500 ₽','Короткие ролики, склейки, цвет и титры.','Монтаж','Короткая видеопетля для карточки товара. В движении видно, как сидят капюшон и воротник. Ролик идёт без звука.'],
 ['Графический дизайн','от 500 ₽','Афиши, баннеры и обложки для соцсетей.','Дизайн','Концепт афиши фестиваля дизайна. Ритм задают смещённые контуры, а крупное название остаётся читаемым на экране телефона.'],
 ['Сайт','от 3 000 ₽','Одностраничный сайт с адаптацией под телефон.','Сайты','Концепт первого экрана лендинга наушников. Переключите тему, чтобы сравнить светлый и тёмный варианты оформления.']
];
const modal=$('#modal'), panel=$('#screen'), menu=$('#menu'), burger=$('#burger');
function nav(open){menu.classList.toggle('open',open);burger.setAttribute('aria-expanded',open)}
burger.onclick=()=>nav(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!burger.contains(e.target))nav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)});
for(let i=0;i<34;i++){
 const n=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
 for(const [k,v] of Object.entries({cx:250,cy:155,rx:160+i,ry:30+i*1.6,transform:'rotate('+(-21+i*3.4)+' 250 155)',fill:'none',stroke:'#15120f','stroke-width':3}))n.setAttribute(k,v);
 $('.wave').append(n);
}
['Все',...jobs.map(j=>j[3])].forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',!i);
 b.onclick=()=>{
  all('.filters button').forEach(t=>t.setAttribute('aria-pressed',b===t));
  all('.project').forEach(p=>p.hidden=!!i&&+p.dataset.job!==i-1);
  b.scrollIntoView({block:'nearest',inline:'nearest'});
 };
 $('.filters').append(b);
});
jobs.forEach(([name,price,info],i)=>{
 const b=document.createElement('button');b.className='row';
 b.innerHTML='<span><strong>'+name+'</strong><small>'+info+'</small></span><span class="price">'+price+'</span><span class="plus" aria-hidden="true">+</span>';
 b.onclick=()=>start(i);$('#rates').append(b);
});
function show(markup,viewer=false){
 panel.innerHTML=markup;
 modal.classList.toggle('viewer',viewer);
 if(!modal.open)modal.showModal();
 $('#modalTitle').tabIndex=-1;$('#modalTitle').focus({preventScroll:true});modal.scrollTop=0;
}
$('.close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>{panel.replaceChildren();modal.onkeydown=null});
all('.project').forEach(p=>p.onclick=()=>{
 const i=+p.dataset.job;
 let art=p.querySelector('.art').outerHTML;
 if(i===0)art='<img class="slide" src="yb0.webp" alt="Анорак"><div class="thumbs"></div>';
 if(i===1)art='<video class="movie" src="yb-motion.mp4" controls autoplay muted loop playsinline></video>';
 if(i===3)art+='<div class="swatches"><button aria-pressed="true">Светлая</button><button aria-pressed="false">Тёмная</button></div>';
 show('<div class="eyebrow">Концепт / '+jobs[i][0]+'</div><h2 id="modalTitle">'+p.querySelector('strong').textContent+'</h2>'+art+'<p class="description">'+jobs[i][4]+'</p><div class="actions"><button class="primary" id="like">Обсудить похожий проект</button></div>',true);
 $('#like').onclick=()=>start(i);
 if(i===0){
  let active=0;
  ['Обложка','Детали','Посадка'].forEach((label,k)=>{
   const b=document.createElement('button');b.setAttribute('aria-pressed',!k);
   b.innerHTML='<img src="yb'+k+'.webp" alt="'+label+'">';
   b.onclick=()=>{active=k;$('.slide').src=b.firstChild.src;$('.slide').alt=label;all('.thumbs button').forEach(t=>t.setAttribute('aria-pressed',b===t))};
   $('.thumbs').append(b);
  });
  modal.onkeydown=e=>{
   if(['ArrowRight','ArrowLeft'].includes(e.key))all('.thumbs button')[(active+(e.key==='ArrowRight'?1:2))%3].click();
  }
 }
 if(i===3){
  const small=panel.querySelector('small');small.textContent='Подробнее';
  all('.swatches button').forEach((b,k)=>b.onclick=()=>{
   panel.querySelector('.forma').classList.toggle('ice',!!k);
   all('.swatches button').forEach(t=>t.setAttribute('aria-pressed',b===t));
  })
 }
});
const deadlines=['За 1–2 дня','В течение недели','В течение месяца','Обсудим срок'];
let brief;
function start(i){
 modal.onkeydown=null;
 brief={job:i,deadline:'',date:'',budget:'',info:''};
 step(i==null?0:1);
}
all('[data-start]').forEach(b=>b.onclick=()=>start(null));
function step(s){
 const title=['Что вам нужно?','К какому сроку?','Какой бюджет?','Проверьте заявку'][s];
 let inner='<div class="eyebrow">Обсудить проект · '+(s+1)+' / 4</div><div class="steps">'+[0,1,2,3].map(n=>'<i class="'+(n<=s?'done':'')+'"></i>').join('')+'</div><h2 id="modalTitle">'+title+'</h2>';
 const opts=(arr,v)=>arr.map(([name,desc],k)=>'<button type="button" class="option" aria-pressed="'+(k===v)+'">'+name+(desc?'<small>'+desc+'</small>':'')+'</button>').join('');
 const back='<button class="ghost" id="back" type="button">Назад</button>';
 if(s===0)inner+=opts(jobs,brief.job);
 if(s===1){
  const now=new Date();const min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  inner+='<p class="hint">'+jobs[brief.job][0]+' · '+jobs[brief.job][1]+'</p>'+opts(deadlines.map(n=>[n]),deadlines.indexOf(brief.deadline))+'<form><label>Или выберите дату<input type="date" min="'+min+'" value="'+brief.date+'" required></label><div class="actions">'+back+'<button class="primary">Далее</button></div></form>';
 }
 if(s===2)inner+='<p class="hint">'+jobs[brief.job][0]+' · '+jobs[brief.job][1]+'</p><form><label>Бюджет в рублях<input type="number" min="1" max="999999999" step="1" inputmode="numeric" placeholder="Обсудим" id="amount"></label><label>Пару слов о задаче, если хотите<textarea rows="4" maxlength="500" id="info" placeholder="Что нужно сделать? Какие материалы уже есть?"></textarea></label><div class="actions">'+back+'<button class="primary">Проверить заявку</button></div></form>';
 if(s===3)inner+='<label>Текст сообщения<textarea rows="8" id="message" maxlength="900" required></textarea></label><button class="copy">Скопировать текст</button><p class="hint" role="status">Откроется чат с @fnjkeej. Нажмите «Отправить» в Telegram.</p><div class="actions">'+back+'<a class="primary" id="send" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true"><use href="#plane"/></svg>В Telegram</a></div>';
 show(inner);
 if(s>0)$('#back').onclick=()=>step(s-1);
 if(s===0)all('.option').forEach((b,k)=>b.onclick=()=>{brief.job=k;step(1)});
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
  m.value=['Привет! Хочу обсудить проект.','','Услуга — '+jobs[brief.job][0],'Срок — '+brief.deadline,'Бюджет — '+budget,'',brief.info.trim()].join('\n').trim();
  m.oninput=()=>{send.href='https://t.me/fnjkeej?text='+encodeURIComponent(m.value.trim());m.setCustomValidity(m.value.trim()?'':'Введите текст сообщения');copy.textContent='Скопировать текст'};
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
