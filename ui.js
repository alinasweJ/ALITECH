(function(){
const root=document.documentElement,body=document.body;
const label=()=>document.querySelectorAll('[data-theme-btn] i').forEach(i=>i.className='fa-solid '+(root.classList.contains('dark')?'fa-sun':'fa-moon'));
document.addEventListener('click',e=>{
 if(e.target.closest('[data-theme-btn]')){const d=root.classList.toggle('dark');try{localStorage.setItem('theme',d?'dark':'light')}catch(x){}label()}
 if(e.target.closest('.burger'))body.classList.add('open');
 if(e.target.closest('.veil,.drawer-x,.drawer a'))body.classList.remove('open');
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')body.classList.remove('open')});
const mark=()=>{const here=location.pathname.split('/').pop()||'index.html',hash=location.hash,first=(document.querySelector('.nav-links a')||{}).hash,def=(document.querySelector('.nav-links a')||{getAttribute:()=>''}).getAttribute('href');document.querySelectorAll('.nav-links a,.drawer nav a').forEach(a=>{const h=a.getAttribute('href'),[p,f]=h.split('#');a.classList.toggle('on',p?(p===here&&!f):(h===(hash||(def.startsWith('#')?def:''))))})};
document.addEventListener('error',e=>{if(e.target.classList&&e.target.classList.contains('ph'))e.target.classList.add('gone')},true);
addEventListener('hashchange',mark);mark();label();
})();
