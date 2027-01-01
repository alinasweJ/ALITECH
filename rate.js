// Live USD to Kwacha rate with a backup value
window.Rate={value:22.8,live:false,
 k(u){return 'K'+Math.round(u*this.value).toLocaleString('en-US')},
 both(u){return '$'+u.toFixed(2).replace('.00','')+' (≈ '+this.k(u)+')'},
 note(){document.querySelectorAll('.ratenote').forEach(e=>{e.textContent=(this.live?'Live rate':'Saved rate')+': $1 ≈ K'+this.value.toFixed(2)+'. Kwacha amounts are approximate.'})},
 load(cb){
  const done=()=>{this.note();cb&&cb()};
  done();
  fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(d=>{const z=d&&d.rates&&d.rates.ZMW;if(z>0){this.value=z;this.live=true;done()}}).catch(()=>{});
 }
};
