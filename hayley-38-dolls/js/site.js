(()=>{
const P=window.PAGE,photos=P.photos,order=P.dollOrder,pad=n=>String(n).padStart(2,'0');
const bigDoll=k=>`img/dolls/doll-${pad(k)}.webp`;
const largeDoll=k=>`img/dolls-large/doll-${pad(k)}.webp`;
const fit=k=>{const [w,h,x,feet]=P.dollFit[k];return `--iw:${w};--ih:${h};--ix:${x};--drop:${(h-feet).toFixed(3)}`};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],on=(s,f)=>$(s).addEventListener('click',f);
const cycle=(i,n)=>(i%n+n)%n;
let photo=0,mode='',index=0;
const viewer=$('#viewer'),preview=$('#preview'),wish=$('#wish');

/* ---- Make a wish: one clip loops while the candles are lit, a second plays when they are blown out ---- */
const blowout=$('#blowout');let wishing=false;
function burn(){wishing=false;$('#blow').disabled=false;blowout.pause();blowout.classList.remove('on');if(!still)wish.play().catch(()=>{})}
blowout.onended=()=>{burn();setTimeout(()=>{if(!wishing)blowout.currentTime=0},450)};
on('#blow',()=>{if(wishing)return;wishing=true;$('#blow').disabled=true;blowout.currentTime=0;blowout.play().then(()=>blowout.classList.add('on')).catch(burn)});

/* ---- Slideshow ---- */
function showPhoto(i){
 photo=cycle(i,photos.length);const p=photos[photo];
 $('#feature').src=p.src;$('#feature').alt=p.alt;$('#feature').style.objectPosition='50% '+p.focus+'%';
 $('.stage').classList.toggle('live',!photo);burn();if(photo)wish.pause();
 $('#frame').textContent=pad(photo+1)+' / '+photos.length;
 const thumbs=$('#thumbs');thumbs.replaceChildren();
 for(let j=0;j<Math.min(6,photos.length);j++){
  const k=Math.max(0,Math.min(photos.length-6,Math.floor(photo/5)*5))+j,b=document.createElement('button');
  b.setAttribute('aria-label','Show photo '+(k+1)+', '+photos[k].alt);
  b.innerHTML='<img alt="">'+(j===5&&k<photos.length-1?'<span class="more">+'+(photos.length-k)+'</span>':'');
  b.firstChild.src=photos[k].src;b.firstChild.style.objectPosition='50% '+photos[k].focus+'%';if(k===photo)b.className='current';
  b.onclick=()=>{showPhoto(k);$('#thumbs .current').focus({preventScroll:true})};thumbs.append(b)
 }
}

/* ---- Full-screen viewer for photos and dolls ---- */
function slide(type,i){
 mode=type;const isDoll=type==='dolls',n=isDoll?order.length:photos.length;
 index=cycle(i,n);if(!isDoll&&!index)index=i<0||i===0?n-1:1; // the video slide is skipped here
 viewer.classList.toggle('doll',isDoll);
 const big=$('#big'),k=order[index];big.style.cssText=isDoll?fit(k):'';big.src=isDoll?bigDoll(k):photos[index].src;
 // the cake picture shows at once, then the sharper one replaces it
 if(isDoll){const hd=new Image();hd.src=largeDoll(k);hd.decode().then(()=>{if(mode==='dolls'&&order[index]===k)big.src=hd.src}).catch(()=>{})}

 $('#big').alt=isDoll?'Hand-painted Hayley doll':photos[index].alt;
 $('.viewnav span').textContent=(isDoll?'Doll ':'Photo ')+pad(index+1)+' / '+n;
 if(!viewer.open)viewer.showModal();
}
function swipe(el,fn){
 let origin=null;
 el.addEventListener('touchstart',e=>{origin=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{if(!origin)return;const t=e.changedTouches[0],dist=origin.clientX-t.clientX;if(Math.abs(dist)>48&&Math.abs(dist)>Math.abs(origin.clientY-t.clientY)*1.6)fn(Math.sign(dist));origin=null},{passive:true});
}
on('#prev',()=>showPhoto(photo-1));on('#next',()=>showPhoto(photo+1));on('#expand',()=>{if(photo)slide('photos',photo)});
on('.viewnav .back',()=>slide(mode,index-1));on('.viewnav button:last-child',()=>slide(mode,index+1));
viewer.onclose=()=>{if(mode==='photos')showPhoto(index);mode=''};
document.addEventListener('keydown',e=>{
 if(viewer.open&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slide(mode,index+(e.key==='ArrowLeft'?-1:1))}
 if(e.key==='Escape'&&$('nav').classList.contains('open'))$('#menu').click()
});
for(const d of [viewer,preview]){
 d.querySelector('.x').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
}
// in the doll close-up, a click anywhere off the doll's body closes it
viewer.addEventListener('click',e=>{if(mode!=='dolls'||e.target.closest('button'))return;const b=$('#big').getBoundingClientRect(),d=b.width/P.dollFit[order[index]][0];if(Math.abs(e.clientX-innerWidth/2)>d*.35||Math.abs(e.clientY-innerHeight/2)>d*.55)viewer.close()});
swipe(viewer,n=>{if(mode==='photos')slide(mode,index+n)});
// swiping between dolls: the doll follows the finger, slides off, and the next one slides in
{
 const big=$('#big');let from=null,dx=0,busy=false;
 const back=()=>{big.animate([{transform:`translateX(${dx}px)`},{transform:'none'}],{duration:180,easing:'ease-out'});big.style.transform=''};
 viewer.addEventListener('touchstart',e=>{if(mode!=='dolls'||busy||e.target.closest('button'))return;from=e.touches.length===1?{x:e.touches[0].clientX,t:e.timeStamp}:null;dx=0},{passive:true});
 viewer.addEventListener('touchmove',e=>{if(!from)return;dx=e.touches[0].clientX-from.x;big.style.transform=`translateX(${dx}px)`},{passive:true});
 viewer.addEventListener('touchcancel',()=>{if(from){from=null;back()}});
 viewer.addEventListener('touchend',async e=>{
  if(!from)return;const quick=Math.abs(dx)/(e.timeStamp-from.t)>.35;from=null;
  if(!dx)return;
  if(Math.abs(dx)<60&&!(quick&&Math.abs(dx)>20))return back();
  const dir=dx<0?1:-1,off=innerWidth*1.1;busy=true;
  try{
   if(!still)await big.animate([{transform:`translateX(${dx}px)`},{transform:`translateX(${-dir*off}px)`}],{duration:150,easing:'ease-in',fill:'none'}).finished;
   big.style.transform='';if(viewer.open)slide('dolls',index+dir);
   if(!still)await big.animate([{transform:`translateX(${dir*off}px)`},{transform:'none'}],{duration:220,easing:'ease-out'}).finished
  }catch(_){}finally{busy=false}
 });
}swipe($('.stage'),n=>showPhoto(photo+n));showPhoto(0);
on('#menu',()=>$('#menu').setAttribute('aria-expanded',String($('nav').classList.toggle('open'))));

/* ---- The cake ---- */
const candles=(list,n)=>(list||[]).flatMap(([at,tall])=>(at*2===n?[at]:[at,n-at]).map(x=>`<img class="candle" src="img/candle.webp" alt="" style="--at:${x};--tall:${tall}">`)).join('');
function cake(){
 const big=innerWidth>=920,rows=big?P.tiersDesktop:P.tiersPhone,art=big?P.layersDesktop:P.layersPhone,lit=big?P.candlesDesktop:P.candlesPhone,last=rows[rows.length-1],vw=document.documentElement.clientWidth;let i=0;
 $('#cake').style.setProperty('--w',(big?Math.min(80,(vw*.9-20)/(last+1)):Math.min(54,(vw-16)/(last+.5)))+'px');
 $('#cake').innerHTML=rows.map((n,t)=>`<div class="tier" style="--n:${n}"><div class="row">${candles(lit[t],n)}${order.slice(i,i+=n).map(k=>`<button data-k="${k}" aria-label="See this doll up close"><img src="${bigDoll(k)}" alt="" style="${fit(k)}"></button>`).join('')}</div><img class="layer" src="${art[t].src}" style="--aw:${art[t].w};--ah:${art[t].h}" alt=""></div>`).join('')
}
cake();let vw=innerWidth;addEventListener('resize',()=>{if(vw!==innerWidth){vw=innerWidth;cake()}});
on('#cake',e=>{const b=e.target.closest('button');if(b)slide('dolls',order.indexOf(+b.dataset.k))});

/* ---- Sticky "Enter now" button on phones ---- */
new IntersectionObserver(([e])=>$('#bar').classList.toggle('off',e.isIntersecting||e.boundingClientRect.top<0&&scrollY<$('#collection').offsetTop-200),{rootMargin:'0px 0px -90px'}).observe($('#donation'));

/* ---- Donation box (design preview only: nothing is charged or submitted) ---- */
const G=P.gift,field=$('#money'),special=$('#special input'),custom=$('#other input'),fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
function update(){
 const fixed=special.checked,raw=fixed?String(G.amount):field.value.trim(),amount=Number(raw),valid=/^\d+(\.\d{0,2})?$/.test(raw)&&amount>0;
 const bonus=amount===G.amount,entries=bonus?G.entries:Math.min(G.maxEntries,Math.floor(amount*G.entriesPerDollar+1e-6)),label=fmt(entries)+(entries===1?' entry':' entries');
 $('#special').classList.toggle('selected',fixed);$('#other').classList.toggle('selected',!fixed);
 $('#rate').textContent=!fixed&&valid?(bonus?fmt(G.entries)+' incl. bonus':label):G.entriesPerDollar+' entries / $1';
 $('#tip').hidden=fixed||!valid||amount<=G.amount||amount*G.entriesPerDollar>=G.entries;
 $('#donate').disabled=!valid;$('#donate span').textContent=valid?'Donate $'+fmt(amount)+' · Get '+label:'Enter an amount';
 return {amount,entries,label,valid,bonus}
}
function choose(){custom.checked=true;update()}
on('#other',()=>{choose();field.focus()});field.onfocus=choose;field.oninput=choose;
special.onchange=()=>{if(special.checked)field.value='';update()};custom.onchange=choose;update();
function result(title,description){$('#result').textContent=title;$('#preview p').textContent=description;preview.showModal()}
$('#donation').onsubmit=e=>{e.preventDefault();const a=update();if(a.valid)celebrate({entries:a.entries,bonus:a.bonus?G.bonus:0})};
all('.free').forEach(a=>a.onclick=e=>{e.preventDefault();result('Enter without contributing','This link opens Propeller’s free entry form on the campaign page. No purchase or donation is necessary to enter or win. This preview doesn’t submit entries.')});
on('.done',()=>preview.close());on('.timing a',()=>{$('#finePrint').open=true});
all('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'});
})();
