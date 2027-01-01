// Shared helpers for the ALITECH demos and NyumbaStay
const PHONE='260760992861', MAIL='alitechinnovationszambia@gmail.com';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const waLink=t=>'https://wa.me/'+PHONE+'?text='+encodeURIComponent(t);
const openWa=t=>window.open(waLink(t),'_blank','noopener');
function toast(m){document.querySelectorAll('.tst').forEach(e=>e.remove());const t=document.createElement('div');t.className='tst';t.setAttribute('role','status');t.textContent=m;(document.querySelector('dialog[open]')||document.body).append(t);setTimeout(()=>t.remove(),2600)}
const today=(n=0)=>{const d=new Date(Date.now()+n*864e5);return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
(function(){const a=document.createElement('a');a.className='wa-float';a.href=waLink('Hello ALITECH, I saw your work online.');a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Chat with ALITECH on WhatsApp');
a.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.300-2.9c-.3-.4.2-.4.700-1.300a.5.5 0 0 0 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700s1.900 2.900 4.600 4c1.700.7 2.400.8 3.200.7.500-.1 1.500-.6 1.700-1.200s.2-1.100.2-1.200-.3-.2-.5-.3z"/></svg>';
document.body.append(a)})();
