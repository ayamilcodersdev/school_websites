document.documentElement.classList.add('js');
const menu=document.querySelector('#menu'), overlay=document.querySelector('#overlay'), close=document.querySelector('#close');
const main=document.querySelector('main'), header=document.querySelector('header'), footer=document.querySelector('footer');
const openMenu=()=>{overlay.hidden=false;document.body.classList.add('menu-open');menu.setAttribute('aria-expanded','true');main.inert=true;header.inert=true;footer.inert=true;close.focus()};
const closeMenu=()=>{if(overlay.hidden)return;overlay.hidden=true;document.body.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');main.inert=false;header.inert=false;footer.inert=false;menu.focus()};
menu.addEventListener('click',openMenu);close.addEventListener('click',closeMenu);
overlay.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeMenu()}if(e.key==='Tab'){let nodes=[...overlay.querySelectorAll('button,a[href]')],first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
matchMedia('(min-width:1280px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
document.querySelectorAll('.print-btn').forEach(button=>button.addEventListener('click',()=>window.print()));
const values=[0,1,2,3].map(i=>document.querySelector('#v'+i));
if(values.every(Boolean)){
 const update=()=>{const n=values.map(v=>Number(v.value));n.forEach((v,i)=>{document.querySelector('#o'+i).textContent=v;document.querySelector('#b'+i).style.height=v*5+'%'});const mean=n.reduce((a,b)=>a+b,0)/n.length;document.querySelector('#sum').textContent='Mean '+Number(mean.toFixed(2))+' cm · Range '+Number((Math.max(...n)-Math.min(...n)).toFixed(2))+' cm'};
 values.forEach(v=>v.addEventListener('input',update));document.querySelector('#reset').addEventListener('click',()=>{values.forEach((v,i)=>v.value=[5,8,11,7][i]);update()});update();
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){const obs=new IntersectionObserver(es=>{for(const x of es){if(x.isIntersecting){x.target.animate([{opacity:.76,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:450,easing:'ease-out'});obs.unobserve(x.target)}}},{threshold:.18});document.querySelectorAll('.chapter .frame').forEach(el=>obs.observe(el))}
