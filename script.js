'use strict';
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
const desktop=window.matchMedia('(min-width: 761px)');
const menu=$('.menu-button'), nav=$('.main-nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
$$('a',nav).forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu()});
const progress=$('.scroll-progress'),header=$('.site-header');
let ticking=false;
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${max>0?Math.min(100,scrollY/max*100):0}%`;header.classList.toggle('scrolled',scrollY>25);ticking=false}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
// Native disclosures: only one service or company is expanded at a time.
function accordion(items,callback){items.forEach((item,i)=>item.addEventListener('toggle',()=>{if(item.open){items.forEach(other=>{if(other!==item)other.open=false});if(callback)callback(i)}}))}
// Keep the Bit68 proposal accordion, but replace the old services accordion.
accordion($$('.proposal-item'));
$$('[data-service]').forEach(link => {
  const card = document.getElementById(`service-${link.dataset.service}`);
  if (card) link.setAttribute('href', `#${card.id}`);
});

// Product gallery, keyboard controls and swipe support.
const images=$$('.stage-img'),steps=$$('.walk-step'),stage=$('.screen-stage');let current=0,manualUntil=0;
function selectStage(i,{manual=false}={}){i=(i+images.length)%images.length;if(manual)manualUntil=Date.now()+1600;current=i;images.forEach((img,j)=>{img.classList.toggle('active',j===i);img.setAttribute('aria-hidden',String(j!==i))});steps.forEach((step,j)=>{step.classList.toggle('active',j===i);step.setAttribute('aria-pressed',String(j===i))});$('.stage-count').textContent=`${String(i+1).padStart(2,'0')} / ${String(images.length).padStart(2,'0')}`;$('.stage-caption').textContent=images[i].alt;if(manual&&!desktop.matches){const rail=$('.walk-steps');rail.scrollTo({left:steps[i].offsetLeft-rail.offsetLeft,behavior:reduced.matches?'instant':'smooth'})}}
steps.forEach((step,i)=>step.addEventListener('click',()=>selectStage(i,{manual:true})));
$('.stage-prev').addEventListener('click',()=>selectStage(current-1,{manual:true}));$('.stage-next').addEventListener('click',()=>selectStage(current+1,{manual:true}));stage.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();selectStage(current+(e.key==='ArrowRight'?1:-1),{manual:true})}});
let startX=0,startY=0;stage.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY},{passive:true});stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)selectStage(current+(dx<0?1:-1),{manual:true})},{passive:true});
if('IntersectionObserver'in window){const stageObserver=new IntersectionObserver(entries=>{if(!desktop.matches||reduced.matches||Date.now()<manualUntil)return;const match=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(match)selectStage(Number(match.target.dataset.step))},{rootMargin:'-28% 0px -42% 0px',threshold:[0,.3,.6]});steps.forEach(el=>stageObserver.observe(el));
const sections=$$('main section[id]').filter(el=>['home','services','work','about','contact'].includes(el.id));const navObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)$$('a',nav).forEach(a=>a.classList.toggle('active',a.hash===`#${entry.target.id}`))}},{rootMargin:'-15% 0px -65% 0px'});sections.forEach(el=>navObserver.observe(el));
if(!reduced.matches){document.body.classList.add('motion-ready');const reveal=$$('.section-intro,.service-experience,.process-steps,.meetmatch-case,.demo-heading,.video-feature,.bit68-heading,.proposal-list,.tekvora-copy,.about-copy,.about-proof');const observer=new IntersectionObserver((entries,o)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');o.unobserve(entry.target)}})},{threshold:.05});reveal.forEach(el=>{el.classList.add('reveal');observer.observe(el)})}}
selectStage(0);
// Full-size screenshots, no third-party library.
const dialog=$('.image-dialog'),dialogImage=$('.dialog-image');let previousFocus=null;
function showImage(src,alt){previousFocus=document.activeElement;dialogImage.src=src;dialogImage.alt=alt;$('.dialog-caption').textContent=alt;if(typeof dialog.showModal==='function')dialog.showModal();else window.open(src,'_blank','noopener')}
$('.expand-screen').addEventListener('click',()=>showImage(images[current].src,images[current].alt));$$('[data-enlarge]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();showImage(a.href,'MeetMatch award ceremony')}));$('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>previousFocus?.focus());
