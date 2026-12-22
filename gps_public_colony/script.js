(() => {
  const button=document.querySelector('#menu'),dialog=document.querySelector('#nav-overlay'),close=document.querySelector('#close');
  if (dialog && typeof dialog.showModal === 'function') {
    button.hidden=false;
    button.addEventListener('click',()=>{dialog.showModal();button.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';close.focus();});
    close.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{button.setAttribute('aria-expanded','false');document.body.style.overflow='';button.focus();});
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
    window.addEventListener('resize',()=>{if(window.innerWidth>=1024&&dialog.open)dialog.close();});
  }
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');document.querySelectorAll('.chapter-nav a').forEach(a=>{const on=a.getAttribute('href')==='#'+e.target.id;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}})
    },{rootMargin:'-17% 0px -47% 0px',threshold:0});
    document.querySelectorAll('.spread').forEach(s=>observer.observe(s));
  }
})();
