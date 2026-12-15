'use strict';
(()=>{
const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q);

const nav=$('#ssab-nav'), toggle=$('.nav-trigger');
if(nav && toggle){
  document.documentElement.classList.add('enhanced');
  function set(open){
    nav.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.lastElementChild.textContent=open?'×':'+';
  }
  toggle.addEventListener('click',()=>set(!nav.classList.contains('open')));
  document.addEventListener('click',ev=>{if(!toggle.contains(ev.target))set(false)});
  document.addEventListener('focusin',ev=>{if(!ev.target.closest('header'))set(false)});
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&nav.classList.contains('open')){set(false);toggle.focus()}});
  window.addEventListener('resize',()=>{if(innerWidth>800)set(false)});
}
const destination=$('#country');
if(destination){
 const key='ssab.destination';
 const header=$('header');
 const measure=()=>document.documentElement.style.setProperty('--header-height',Math.ceil(header.getBoundingClientRect().height)+'px');
 measure();
 if('ResizeObserver' in window)new ResizeObserver(measure).observe(header);
 const allowed=[...destination.options].map(o=>o.value);
 function remember(code){try{sessionStorage.setItem(key,code)}catch{}}
 function restore(){
   let code='';
   try{code=sessionStorage.getItem(key)||''}catch{}
   if(allowed.includes(code))destination.value=code;
 }
 destination.addEventListener('change',()=>remember(destination.value));
 restore();window.addEventListener('pageshow',restore);
}
// Retain the original in-page music experience in production, only after a click.
if(location.origin==='https://ssabtattoo.com' && $('.listen')){
 const listen=$('.listen');
 listen.addEventListener('click',ev=>{
  if(ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
  ev.preventDefault();
  const player=document.createElement('iframe');
  player.title='DALBIT Sounds — Moonlit Courtyard';
  player.src='https://www.youtube-nocookie.com/embed/MtxbTx8e6wo';
  player.allowFullscreen=true;
  player.style.cssText='width:100%;aspect-ratio:16/9;border:0';
  listen.replaceWith(player);
 });
}
})();
