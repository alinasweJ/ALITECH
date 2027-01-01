(function(){
const card=document.getElementById('tourCard'); if(!card) return;
const $=id=>document.getElementById(id);
const intro=$('tourIntro'), guide=$('tourGuide'), btn=$('tourBtn'), title=$('tourTitle'), sub=$('tourSub');
const tg=$('tg'), screen=$('tgScreen'), cap=$('tgCap'), bar=$('tgBar'), pause=$('tgPause');
let ready=false, current=-1, lastFocus=null;

function showLearn(){
  if(ready) return; ready=true; card.classList.add('ready');
  title.innerHTML='Tap the <em>Learn more</em> button';
  sub.textContent='and I’ll guide you.';
  btn.textContent='Learn more';
}
btn.addEventListener('click',()=>{
  if(ready) return openGuide();
  if(!intro.paused){ intro.pause(); showLearn(); return; }
  btn.textContent='🔊 Playing… tap to skip';
  intro.play().catch(showLearn);
});
intro.addEventListener('timeupdate',()=>{ if(intro.currentTime>=11.5) showLearn(); });
intro.addEventListener('ended',showLearn);
intro.addEventListener('error',showLearn);
intro.addEventListener('playing',()=>card.classList.add('speaking'));
['pause','ended'].forEach(e=>intro.addEventListener(e,()=>card.classList.remove('speaking')));

const head=(icon,step,h)=>`<div class="tg-ico"><i class="fas ${icon}"></i></div><div class="tg-step">${step}</div><h2>${h}</h2>`;
const chips=a=>`<div class="tg-chips">${a.map(x=>`<span>${x}</span>`).join('')}</div>`;
const link=(s,t)=>`<a href="start.html?service=${encodeURIComponent(s)}">${t}</a>`;
const SCREENS=[
 [0,head('fa-handshake','Welcome','How we work together')],
 [4.2,head('fa-hand-pointer','Step 1','Choose what you need')+`<div class="tg-chips">${link('Website Design','Website')}${link('Web App','Web app')}${link('Software Development','Software')}${link('Logo Design','Logo')}</div>`],
 [11.2,head('fa-lightbulb','Step 2','Tell us your idea')+chips(['Your idea','Your budget','Your deadline'])],
 [16.5,head('fa-file-signature','Step 3','We agree before work begins')+chips(['Price','Payment method','Delivery date'])],
 [24,head('fa-laptop-code','Step 4','We design and build')],
 [27.4,head('fa-comments','Step 5','You review and ask for changes')+chips(['Within what we agreed'])],
 [34.2,head('fa-box-open','Step 6','We deliver your finished product')],
 [36.95,head('fa-rocket','Ready?','Let’s build your project')+`<div class="tg-chips"><a class="fill" href="start.html">Start a project</a><a href="https://wa.me/260760992861" target="_blank" rel="noopener">Ask on WhatsApp</a><a href="work.html">See our sites</a></div>`]
];
const CAPS=[[0,'Thank you for your interest.'],[2.3,'Here’s how we work together.'],[4.2,'Step one. Please choose what you need: a website,'],[8.2,'a web app, software, or a logo.'],[11.2,'Step two. Tell us about your idea, your budget,'],[14.5,'and when you would like it done.'],[16.5,'Step three. Before any work begins, we agree with you on the price, the payment method,'],[22.2,'and the delivery date.'],[24,'Step four. We design and build your project.'],[27.4,'Step five. You review our work,'],[29.7,'and let us know about any changes you would like,'],[32.4,'within what we agreed.'],[34.2,'Step six. We deliver your finished product.'],[36.95,'When you’re ready, please tap “Start a project”.'],[39.75,'If you have any questions, you’re welcome to message us on WhatsApp.'],[43.85,'Thank you for choosing ALITECH. We look forward to working with you.']];
const at=(list,t)=>{let i=0; while(i+1<list.length && t>=list[i+1][0]) i++; return i;};
function render(t){
  const i=at(SCREENS,t);
  if(i!==current){ current=i; screen.innerHTML=`<div class="tg-screen">${SCREENS[i][1]}</div>`; }
  const c=CAPS[at(CAPS,t)][1]; if(cap.textContent!==c) cap.textContent=c;
  bar.style.width=Math.min(100,t/(guide.duration||47.45)*100)+'%';
}
function playGuide(){ guide.play().catch(()=>{ pause.textContent='Play'; }); }
function openGuide(){
  intro.pause(); lastFocus=document.activeElement;
  tg.classList.add('open'); document.body.style.overflow='hidden';
  guide.currentTime=0; current=-1; render(0); playGuide(); $('tgClose').focus();
}
function close(){ guide.pause(); tg.classList.remove('open'); document.body.style.overflow=''; if(lastFocus) lastFocus.focus(); }
$('tgClose').addEventListener('click',close);
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&tg.classList.contains('open')) close(); });
pause.addEventListener('click',()=>{ if(guide.paused){ if(guide.ended) guide.currentTime=0; playGuide(); } else guide.pause(); });
$('tgReplay').addEventListener('click',()=>{ guide.currentTime=0; render(0); playGuide(); });
$('tgSkip').addEventListener('click',()=>{ guide.pause(); current=-1; render(36.95); bar.style.width='100%'; });
guide.addEventListener('timeupdate',()=>{ if(!guide.paused) render(guide.currentTime); });
guide.addEventListener('playing',()=>{ pause.textContent='Pause'; tg.classList.add('speaking'); });
['pause','ended'].forEach(e=>guide.addEventListener(e,()=>{ pause.textContent='Play'; tg.classList.remove('speaking'); }));
window.addEventListener('pagehide',()=>{ intro.pause(); guide.pause(); });
})();
