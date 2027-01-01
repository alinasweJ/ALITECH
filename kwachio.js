const CATS=['Food','Transport','School','Data and airtime','Rent and bills','Other'];
const load=()=>{let s=store.get('kwachio2',null);if(!s){const old=store.get('kwachio',[]);s={data:Array.isArray(old)?old:[],budget:+store.get('kwachio_budget',0)||0,income:0,budgets:{},seen:false}}return s};
let S=load(),demo=false,view='Dashboard',edit=null,q='',month=today().slice(0,7);
const sample=()=>({income:3500,budget:2500,seen:true,budgets:{Food:900,Transport:400,'Data and airtime':200},data:[['Groceries','Food',420,1],['Bus fare','Transport',180,2],['Data bundle','Data and airtime',170,3],['Rent share','Rent and bills',800,4],['Books','School',260,5],['Lunch','Food',390,0]].map(([n,k,a,d],i)=>({n,k,a,d:today().slice(0,8)+String(Math.max(1,new Date().getDate()-d)).padStart(2,'0'),note:''}))});
let D=S;const keep=()=>{if(!demo)store.set('kwachio2',S)};
const K=v=>'K'+(+v).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const inMonth=()=>D.data.filter(x=>x.d.startsWith(month)),total=l=>l.reduce((s,x)=>s+x.a,0);
const meter=(label,v,max)=>`<div class="bar"><div class="row"><span>${esc(label)}</span><span>${K(v)}${max?' / '+K(max):''}</span></div><div class="track"><i style="width:${max?Math.min(100,v/max*100):0}%;${max&&v>=max*.8?'background:#dc2626':''}"></i></div></div>`;
const rows=l=>l.length?`<ul>${l.map(x=>`<li><div>${esc(x.n)}<small>${esc(x.k)} · ${x.d}${x.note?' · '+esc(x.note):''}</small></div><b>${K(x.a)}</b><button data-edit="${D.data.indexOf(x)}">Edit</button><button class="del" data-del="${D.data.indexOf(x)}" aria-label="Delete ${esc(x.n)}">×</button></li>`).join('')}</ul>`:'<p class="muted">No expenses here yet. Tap + to add one.</p>';
function show(){const m=inMonth(),sum=total(m),by={};m.forEach(x=>by[x.k]=(by[x.k]||0)+x.a);
$('t').textContent=K(sum);$('sub').textContent='≈ $'+(sum/Rate.value).toFixed(2)+' · '+m.length+(m.length===1?' entry':' entries');
let h='';
if(view==='Dashboard'){const days=[...Array(7)].map((_,i)=>today(i-6)),v=days.map(d=>total(D.data.filter(x=>x.d===d))),mx=Math.max(1,...v),top=Object.entries(by).sort((a,b)=>b[1]-a[1]);
h=`<div class="stats"><div class="box"><b>${K(sum)}</b>Spent this month</div><div class="box"><b>${D.budget?K(D.budget-sum):'–'}</b>Budget left</div><div class="box"><b>${D.income?K(D.income-sum):'–'}</b>Income left</div><div class="box"><b>${top[0]?esc(top[0][0]):'–'}</b>Biggest category</div></div>
<div class="box"><h2>Last 7 days</h2><div class="cols">${days.map((d,i)=>`<div title="${K(v[i])}"><i style="height:${v[i]/mx*110}px"></i>${d.slice(8)}</div>`).join('')}</div></div>
<div class="box"><h2>By category</h2>${top.map(([k,a])=>meter(k,a,sum)).join('')||'<p class="muted">Your chart appears here.</p>'}</div>
<div class="box"><h2>Recent</h2>${rows([...m].sort((a,b)=>b.d.localeCompare(a.d)).slice(0,4))}</div>`}
if(view==='Expenses')h=`<div class="box"><h2>Expenses</h2><input type="month" id="month" value="${month}" aria-label="Month"><input type="search" id="q" placeholder="Search expenses" aria-label="Search expenses" value="${esc(q)}"><div id="list">${rows(m.filter(x=>(x.n+x.k+(x.note||'')).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b.d.localeCompare(a.d)))}</div><p class="acts"><button class="ghost" id="csv">Export CSV (spreadsheet)</button><button class="ghost" id="pdf">Export PDF (print)</button></p></div>`;
if(view==='Budgets')h=`<div class="box"><h2>Monthly budget (K)</h2><input type="number" min="0" data-b="" value="${D.budget||''}" aria-label="Monthly budget">${meter('All spending',sum,D.budget)}</div><div class="box"><h2>Budget per category (K)</h2>${CATS.map(k=>`<label>${k}<input type="number" min="0" data-b="${k}" value="${D.budgets[k]||''}"></label>${D.budgets[k]?meter(k,by[k]||0,D.budgets[k]):''}`).join('')}</div>`;
if(view==='Settings')h=`<div class="box"><h2>Settings</h2><label>Monthly income (K)<input type="number" min="0" id="inc" value="${D.income||''}"></label><p class="acts"><button class="ghost" id="tour">Run setup again</button><button class="ghost" id="wipe">Delete my data</button></p></div><div class="box"><h2>Kwacha converter</h2><input id="usd" type="number" min="0" step="0.01" placeholder="US dollars" aria-label="US dollars"><input id="zmw" type="number" min="0" step="0.01" placeholder="Kwacha" aria-label="Kwacha"><p class="muted ratenote"></p><p class="muted"><a href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates By Exchange Rate API</a></p></div>`;
$('view').innerHTML=h;Rate.note();}
function alerts(k){const m=inMonth(),s=total(m),c=total(m.filter(x=>x.k===k));if(D.budgets[k]&&c>=D.budgets[k]*.8)return toast('⚠ '+k+': '+K(c)+' of '+K(D.budgets[k])+' used');if(D.budget&&s>=D.budget*.8)return toast('⚠ Monthly budget: '+K(s)+' of '+K(D.budget)+' used');toast('Saved')}
function open(x){edit=x;const f=$('ef');f.reset();f.n.value=x?.n||'';f.a.value=x?.a||'';f.k.value=x?.k||'Food';f.d.value=x?.d||today();f.note.value=x?.note||'';$('ft').textContent=x?'Edit expense':'Add expense';$('addd').showModal()}
let step=0;function setup(){const S3=[['Add your income','How much do you get each month? (Kwacha)',`<input id="ov" type="number" min="0" aria-label="Monthly income" value="${S.income||''}">`],['Set a budget','How much do you want to spend at most?',`<input id="ov" type="number" min="0" aria-label="Monthly budget" value="${S.budget||''}">`],['Start tracking','Tap the + button any time you spend money. Your entries stay in this browser.','']][step];
$('onb').innerHTML=`<div class="dbody"><small>Step ${step+1} of 3</small><h2>${S3[0]}</h2><p>${S3[1]}</p>${S3[2]}<button class="main" id="next">${step<2?'Next':'Start'}</button><button class="ghost" id="skip">Skip</button></div>`;if(!$('onb').open)$('onb').showModal()}
const done=()=>{S.seen=true;keep();$('onb').close();show()};
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
if(t.id==='add')open(null);
if(t.classList.contains('x'))t.closest('dialog').close();
if(t.dataset.edit)open(D.data[+t.dataset.edit]);
if(t.dataset.del){const x=D.data[+t.dataset.del];if(confirm('Delete "'+x.n+'"?')){D.data.splice(+t.dataset.del,1);keep();show()}}
if(t.id==='next'){const v=$('ov');if(v){S[step?'budget':'income']=+v.value||0}if(step<2){step++;keep();setup()}else done()}
if(t.id==='skip')done();
if(t.id==='tour'){demo=false;D=S;$('demo').checked=false;step=0;setup()}
if(t.id==='wipe'&&confirm('Delete all your entries and budgets?')){S={data:[],budget:0,income:0,budgets:{},seen:true};demo=false;D=S;$('demo').checked=false;keep();show()}
if(t.id==='csv'){const safe=v=>'"'+String(v??'').replace(/^([=+\-@])/,"'$1").replace(/"/g,'""')+'"';const r=[['Date','Item','Category','Amount (ZMW)','Note'],...D.data.map(x=>[x.d,x.n,x.k,x.a,x.note])].map(r=>r.map(safe).join(',')).join('\r\n');const u=URL.createObjectURL(new Blob(['\ufeff'+r],{type:'text/csv'})),a=document.createElement('a');a.href=u;a.download='kwachio-expenses.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
if(t.id==='pdf')print()});
document.addEventListener('input',e=>{const t=e.target;
if(t.id==='q'){q=t.value;$('list').innerHTML=rows(inMonth().filter(x=>(x.n+x.k+(x.note||'')).toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b.d.localeCompare(a.d)))}
if(t.id==='usd')$('zmw').value=t.value?(t.value*Rate.value).toFixed(2):'';
if(t.id==='zmw')$('usd').value=t.value?(t.value/Rate.value).toFixed(2):''});
document.addEventListener('change',e=>{const t=e.target;
if(t.id==='month'){month=t.value||month;show()}
if(t.dataset.b!==undefined){const v=+t.value||0;if(t.dataset.b)D.budgets[t.dataset.b]=v;else D.budget=v;keep();show()}
if(t.id==='inc'){D.income=+t.value||0;keep();show()}
if(t.id==='demo'){demo=t.checked;D=demo?sample():S;month=today().slice(0,7);show();toast(demo?'Showing sample data. Your own data is safe.':'Back to your data')}});
$('ef').onsubmit=e=>{e.preventDefault();const f=e.target,a=+f.a.value*(f.c.value==='USD'?Rate.value:1);if(!(a>0)||!f.n.value.trim())return;const x={n:f.n.value.trim(),a:Math.round(a*100)/100,k:f.k.value,d:f.d.value,note:f.note.value.trim()};if(edit)Object.assign(edit,x);else D.data.push(x);month=x.d.slice(0,7);keep();$('addd').close();show();alerts(x.k)};
$('ef').k.innerHTML=CATS.map(k=>`<option>${k}</option>`).join('');
const route=()=>{const h=location.hash.slice(1);view=['Dashboard','Expenses','Budgets','Settings'].includes(h)?h:'Dashboard';show()};addEventListener('hashchange',route);
route();if(!S.seen)setup();Rate.load(show);
