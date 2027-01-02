'use strict';
const header=document.querySelector('.site-header'), menu=document.querySelector('.menu-toggle'), nav=document.querySelector('.site-nav');
if(header&&menu&&nav){
  const mq=matchMedia('(max-width:700px)'), links=Array.from(nav.querySelectorAll('a'));
  let open=false;
  header.classList.add('enhanced');
  function close(restore=false){
    open=false; nav.classList.remove('open'); document.body.classList.remove('menu-open'); menu.setAttribute('aria-expanded','false');
    menu.firstChild.textContent='Menu '; menu.querySelector('span').textContent='+';
    if(restore&&mq.matches)menu.focus();
  }
  function show(){
    open=true;nav.classList.add('open');document.body.classList.add('menu-open');
    menu.setAttribute('aria-expanded','true');menu.firstChild.textContent='Close ';menu.querySelector('span').textContent='×';links[0]?.focus();
  }
  function resize(){close(false);menu.hidden=!mq.matches}
  menu.addEventListener('click',()=>open?close(true):show());
  nav.addEventListener('click',e=>{if(e.target.closest('a')&&open)close(false)});
  document.addEventListener('keydown',e=>{
    if(!open)return;
    if(e.key==='Escape'){e.preventDefault();close(true)}
    if(e.key==='Tab'){
      const focusables=[menu,...links],first=focusables[0],last=focusables[focusables.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
    }
  });
  (mq.addEventListener?mq.addEventListener('change',resize):mq.addListener(resize));resize();
}
if('IntersectionObserver'in window && !matchMedia('(prefers-reduced-motion:reduce)').matches){
  const obs=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting){e.target.classList.add('motion-arrived');obs.unobserve(e.target)}
  },{threshold:.05});
  document.querySelectorAll('.motion').forEach(x=>obs.observe(x));
}
const sequence=document.querySelector('#sequence'),answers=document.querySelector('#answers'),feedback=document.querySelector('#feedback'),next=document.querySelector('#next-round'),label=document.querySelector('#round-label');
if(sequence&&answers&&feedback&&next&&label){
  const shapes={circle:'●',square:'■',triangle:'▲'};
  const rounds=[
    {items:['circle','square','circle','square'],answer:'circle',reason:'The circle–square unit repeats.'},
    {items:['square','square','triangle','square','square'],answer:'triangle',reason:'The unit is square, square, triangle.'},
    {items:['triangle','circle','square','triangle','circle'],answer:'square',reason:'The three-shape unit is triangle, circle, square.'}
  ];
  let current=0;
  const choices=Array.from(answers.querySelectorAll('button'));
  function tile(shape){let el=document.createElement('span');el.className='tile '+(shape||'blank');el.textContent=shape?shapes[shape]:'?';return el}
  function draw(){
    const r=rounds[current];
    sequence.replaceChildren(...r.items.map(tile),tile(null));sequence.setAttribute('aria-label',r.items.join(', ')+', blank');
    label.textContent='Exercise '+(current+1)+' of '+rounds.length;
    choices.forEach(b=>{b.disabled=false;b.setAttribute('aria-pressed','false')});
    feedback.textContent='Choose the missing shape, then read the explanation.';next.hidden=true;
  }
  choices.forEach(b=>b.addEventListener('click',()=>{
    const r=rounds[current], guess=b.dataset.shape;
    choices.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));
    if(guess!==r.answer){feedback.textContent='Try again. Find the smallest group that repeats in the same order.';return}
    sequence.lastElementChild.replaceWith(tile(r.answer));sequence.setAttribute('aria-label',r.items.concat(r.answer).join(', '));
    feedback.textContent='Correct. '+r.reason;
    choices.forEach(o=>o.disabled=true);next.textContent=(current===rounds.length-1?'Start over':'Next exercise')+' →';next.hidden=false;next.focus();
  }));
  next.addEventListener('click',()=>{current=(current+1)%rounds.length;draw();choices[0].focus()});
  answers.hidden=false;draw();
}
