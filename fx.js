/* ALITECH background effects: off until the visitor picks one */
(function(){
const MOTIONS=[['none','None'],['wander','Wander'],['flow','Flow'],['drift','Drift'],['vertical','Vertical']];
const COLORS={blue:{name:'ALITECH Blue',h:[212],dot:'#007bff'},cyan:{name:'Cyan',h:[187],dot:'#00e5ff'},indigo:{name:'Indigo',h:[232],dot:'#4a6cf7'},aurora:{name:'Aurora',h:[212,187,265],dot:'linear-gradient(135deg,#007bff,#00e5ff,#8b5cf6)'}};
const get=(k,d)=>{try{return localStorage.getItem(k)||d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let motion=get('fx-motion','none'),color=get('fx-color','blue');
if(!MOTIONS.some(m=>m[0]===motion))motion='none';if(!COLORS[color])color='blue';
const root=document.documentElement,still=matchMedia('(prefers-reduced-motion: reduce)');
const cv=document.createElement('canvas');cv.id='fx-canvas';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const x=cv.getContext('2d');let W,H,P=[],raf=0;
const rnd=(a,b)=>a+Math.random()*(b-a);
function size(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)}
function make(){const n=W<760?40:90;P=Array.from({length:n},(_,i)=>({x:rnd(0,W),y:rnd(0,H),vx:rnd(-.2,.2),vy:rnd(-.2,.2),r:rnd(1.6,3.8),p:rnd(0,6.28),s:rnd(.4,1),len:rnd(16,40),i}))}
const clamp=(p,max)=>{const s=Math.hypot(p.vx,p.vy);if(s>max){p.vx*=max/s;p.vy*=max/s}};
function move(p){
 if(motion==='wander'){p.vx+=rnd(-.01,.01);p.vy+=rnd(-.01,.01);clamp(p,.8)}
 else if(motion==='flow'){p.p+=.004*p.s;const a=Math.sin(p.y*.006+p.p)*.9+.3;p.vx+=(Math.cos(a)*.9-p.vx)*.02;p.vy+=(Math.sin(a)*.6-p.vy)*.02}
 else if(motion==='drift'){p.p+=.006*p.s;p.vx+=(Math.sin(p.p)*.25-p.vx)*.02;p.vy+=(Math.cos(p.p*.7)*.2-.08-p.vy)*.02}
 else{p.p+=.02*p.s;p.vy+=(Math.sin(p.p)*.8-p.vy)*.02;p.vx+=(Math.sin(p.p*.7)*.1-p.vx)*.01}
 p.x+=p.vx;p.y+=p.vy;if(p.x<-30)p.x=W+30;if(p.x>W+30)p.x=-30;if(p.y<-30)p.y=H+30;if(p.y>H+30)p.y=-30}
function draw(){x.clearRect(0,0,W,H);const light=root.classList.contains('light-mode'),hs=COLORS[color].h;
 for(const p of P){const h=hs[p.i%hs.length],c=a=>`hsla(${h},95%,${light?46:62}%,${a})`;
  if(motion==='vertical'){x.strokeStyle=c(light?.45:.4);x.lineWidth=2;x.lineCap='round';x.beginPath();x.moveTo(p.x,p.y-p.len/2);x.lineTo(p.x,p.y+p.len/2);x.stroke()}
  x.fillStyle=c(.12);x.beginPath();x.arc(p.x,p.y,p.r*3,0,6.29);x.fill();x.fillStyle=c(light?.55:.65);x.beginPath();x.arc(p.x,p.y,p.r,0,6.29);x.fill()}}
function loop(){P.forEach(move);draw();raf=requestAnimationFrame(loop)}
function backdrop(){root.classList.remove('fx-on');root.style.backgroundColor='';if(motion==='none')return;
 let bg=getComputedStyle(document.body).backgroundColor;if(!bg||bg==='rgba(0, 0, 0, 0)')bg=root.classList.contains('light-mode')?'#f5f7fb':'#020813';
 root.style.backgroundColor=bg;root.classList.add('fx-on')}
function apply(){cancelAnimationFrame(raf);backdrop();cv.hidden=motion==='none';
 document.querySelectorAll('[data-fx-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fxM===motion));
 document.querySelectorAll('[data-fx-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fxC===color));
 if(motion==='none')return;size();if(!P.length)make();if(still.matches)draw();else loop()}
/* panel and buttons */
const panel=document.createElement('div');panel.id='fx-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Background effects');
panel.innerHTML=`<div class="fx-head"><b>Background effects</b><button type="button" class="fx-close" aria-label="Close">×</button></div><p>Motion</p><div class="fx-opts">${MOTIONS.map(([k,n])=>`<button type="button" data-fx-m="${k}">${n}</button>`).join('')}</div><p>Colour</p><div class="fx-opts">${Object.entries(COLORS).map(([k,c])=>`<button type="button" data-fx-c="${k}"><i style="background:${c.dot}"></i>${c.name}</button>`).join('')}</div>${still.matches?'<small>Your device has animations turned off, so particles stay still.</small>':''}`;
document.body.append(panel);
const theme=document.getElementById('themeToggle');
if(theme){const b=document.createElement('button');b.type='button';b.className='fx-btn';b.setAttribute('data-fx-open','');b.innerHTML='<i class="fas fa-magic"></i> Effects';theme.before(b)}
const menu=document.querySelector('.mobile-sidebar .sidebar-nav');
if(menu){const li=document.createElement('li');li.innerHTML='<a href="#" data-fx-open><i class="fas fa-magic"></i>Effects</a>';menu.append(li)}
document.addEventListener('click',e=>{const open=e.target.closest('[data-fx-open]'),m=e.target.closest('[data-fx-m]'),c=e.target.closest('[data-fx-c]');
 if(open){e.preventDefault();const shut=document.getElementById('closeSidebar'),side=document.querySelector('.mobile-sidebar.active');if(side&&shut)shut.click();panel.hidden=!panel.hidden;return}
 if(m){motion=m.dataset.fxM;put('fx-motion',motion);apply();return}
 if(c){color=c.dataset.fxC;put('fx-color',color);if(motion==='none'){motion='drift';put('fx-motion',motion)}apply();return}
 if(e.target.closest('.fx-close')||!e.target.closest('#fx-panel'))panel.hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')panel.hidden=true});
addEventListener('resize',()=>{if(motion!=='none'){const w=W;size();if((w<760)!==(W<760))make();if(still.matches)draw()}});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden&&motion!=='none'&&!still.matches)loop()});
new MutationObserver(()=>{if(root.classList.contains('light-mode')!==wasLight){wasLight=!wasLight;apply()}}).observe(root,{attributes:true,attributeFilter:['class']});
let wasLight=root.classList.contains('light-mode');
apply();
})();
