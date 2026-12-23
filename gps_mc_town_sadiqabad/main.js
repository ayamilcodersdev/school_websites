(() => {
 const menu=document.querySelector('.menu'); const summary=menu?.querySelector('summary');
 const progress=document.querySelector('#progress');
 const update=()=>{const full=document.documentElement.scrollHeight-innerHeight;progress.style.width=(full>0?Math.max(0,Math.min(100,scrollY/full*100)):0)+'%';};
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
 if(menu){
  let prior;
  menu.addEventListener('toggle',()=>{if(menu.open){prior=document.activeElement;document.body.style.overflow='hidden';summary.setAttribute('aria-expanded','true');}else{document.body.style.overflow='';summary.setAttribute('aria-expanded','false');if(prior&&document.contains(prior))prior.focus();}});
  addEventListener('keydown',event=>{
   if(!menu.open)return;
   if(event.key==='Escape'){event.preventDefault();menu.open=false;summary.focus();}
   if(event.key==='Tab'){const items=[summary,...menu.querySelectorAll('nav a')];if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items.at(-1).focus();}else if(!event.shiftKey&&document.activeElement===items.at(-1)){event.preventDefault();items[0].focus();}}
  });
  matchMedia('(min-width:1121px)').addEventListener('change',event=>{if(event.matches)menu.open=false;});
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reduced.matches&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const dial=entry.target.querySelector('.dial');if(dial)dial.animate([{rotate:'-8deg',opacity:.75},{rotate:'0deg',opacity:1}],{duration:650,easing:'cubic-bezier(.2,.7,.3,1)'});io.unobserve(entry.target);}}),{threshold:.3});
  document.querySelectorAll('.art').forEach(x=>io.observe(x));
 }
})();
