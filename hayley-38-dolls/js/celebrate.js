/* The celebration after "Donate": all 38 dolls pile up, burst out of frame, and reveal the entries earned.
   Then it closes by itself and you are back on the page. Change the timing here (in seconds). */
(()=>{
const TIME={pile:1.35, hold:.55, burst:1.35, show:2.5};
// flying sprinkles: three flat pinks taken from the cake photo, each with the same plain outline
const SHADES=['#fb9db4','#f0718f','#e24a6d'],STROKE='#211725';
const box=document.querySelector('#celebrate'),cv=box.querySelector('canvas'),g=cv.getContext('2d');
const win=box.querySelector('.win'),num=box.querySelector('.num'),word=box.querySelector('.word'),pill=box.querySelector('.pill');
const order=window.PAGE.dollOrder,fit=window.PAGE.dollFit,rnd=(a,b)=>a+Math.random()*(b-a),clamp=x=>Math.max(0,Math.min(1,x));
let W,H,S,d,dolls,bits,t0,tBurst,shown,raf=0,closing,timer;

function build(){
 S=Math.min(1.5,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*S;cv.height=H*S;
 // doll size and rows are worked out so that 38 dolls fill the screen, whatever its shape
 d=.315*Math.sqrt(W*H);const rows=Math.max(3,Math.round(H/(.5*d))),n=order.length;dolls=[];let i=0;
 for(let r=0;r<rows;r++){
  const left=n-i,c=Math.round(left/(rows-r)),gap=W/(c-(r%2?.15:.0));
  for(let j=0;j<c;j++,i++){
   const k=order[(i*7)%n],im=document.querySelector(`#cake [data-k="${k}"] img`),[iw,ih,ix,feet]=fit[k];
   if(!im||!im.naturalWidth)continue;
   const sp=document.createElement('canvas');sp.width=Math.ceil(iw*d*S);sp.height=Math.ceil(ih*d*S);sp.getContext('2d').drawImage(im,0,0,sp.width,sp.height);
   // r counts from the top row (drawn first, at the back) to the bottom row (in front, lands first)
   const x=(j+.5)*gap-(r%2?gap*.08:0)+rnd(-.05,.05)*d,y=H*(r+.62)/rows+rnd(-.04,.04)*d;
   let dx=x-W/2,dy=y-H/2;const far=Math.hypot(dx,dy)||1;const a=far<d*.3?rnd(0,6.28):Math.atan2(dy,dx)+rnd(-.25,.25);
   dolls.push({sp,w:iw*d,h:ih*d,ox:ix*d,oy:(feet-.5)*d,x,y,rot:rnd(-.42,.42),spin:rnd(-1.6,1.6),
    delay:(rows-1-r)/rows*.62+rnd(0,.14),ux:Math.cos(a),uy:Math.sin(a),out:rnd(-5,5),wait:far/Math.hypot(W,H)*.34,sp2:rnd(.9,1.25)})
  }
 }
 bits=[]
}
function sprinkle(){
 const n=Math.round(Math.min(160,64+W*H/10000)),v=Math.hypot(W,H);
 for(let i=0;i<n;i++){const a=rnd(0,6.28),s=rnd(.25,1.05)*v*.85,l=rnd(28,40)*(W<600?.85:1.2);
  bits.push({x:W/2,y:H*.46,vx:Math.cos(a)*s,vy:Math.sin(a)*s-v*.12,l,r:rnd(0,6.28),vr:rnd(-7,7),c:i%3})}
}
// one flat sprinkle per shade, drawn once and reused
const candy=SHADES.map(fill=>{
 const c=document.createElement('canvas'),q=c.getContext('2d');c.width=c.height=120;q.translate(60,60);q.lineCap='round';
 for(const [w,col] of [[34,STROKE],[25,fill]]){q.beginPath();q.moveTo(-26,0);q.lineTo(26,0);q.lineWidth=w;q.strokeStyle=col;q.stroke()}
 return c});
let last=0;
function frame(now){
 const t=(now-t0)/1000,dt=Math.min(.034,(now-last)/1000);last=now;
 if(tBurst==null&&t>TIME.pile+TIME.hold)tBurst=t;
 g.setTransform(S,0,0,S,0,0);g.clearRect(0,0,W,H);
 const b=tBurst==null?-1:t-tBurst;
 if(b>.1&&!shown){shown=true;win.classList.add('on');sprinkle();count();timer=setTimeout(close,(TIME.burst+TIME.show)*1000)}
 for(const p of bits){p.vx*=1-2.1*dt;p.vy=p.vy*(1-2.1*dt)+H*.85*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
  if(p.y>H+30)continue;
  const m=candy[p.c];g.save();g.translate(p.x,p.y);g.rotate(p.r);g.drawImage(m,-p.l*.75,-p.l*.75,p.l*1.5,p.l*1.5);g.restore()}
 if(b<TIME.burst+.5)for(const o of dolls){
  let x=o.x,y=o.y,r=o.rot,sq=1;const u=(t-o.delay)/.5;
  if(u<0)continue;
  if(u<1){y-=(H+d)*(1-u*u);r+=o.spin*(1-u)}
  else{const v=(u-1)*1.5;if(v<1)y-=Math.sin(v*Math.PI)*d*.09;sq=1-.1*Math.exp(-5*(u-1))*Math.cos((u-1)*11)}
  if(b>=0){
   // a quick squeeze inward, then out of frame, the middle ones first
   const e=clamp((b-.1-o.wait)/(TIME.burst*.72)),pull=Math.sin(clamp(b/.16)*Math.PI)*.06,far=(Math.hypot(W,H)*.5+d*1.5)*o.sp2*(1-(1-e)**1.6*(1-e*.4));
   x+=(W/2-x)*pull+o.ux*far;y+=(H/2-y)*pull+o.uy*far+e*e*H*.1;r+=o.out*e;if(e>=1)continue
  }
  g.save();g.translate(x,y+d*.5*(1-sq));g.rotate(r);g.scale(1/Math.sqrt(sq),sq);g.drawImage(o.sp,-o.ox,-o.oy,o.w,o.h);g.restore()
 }
 raf=requestAnimationFrame(frame)
}
function count(){ // the number runs up to the real amount and stops exactly on it
 const s=performance.now(),to=+num.dataset.to;(function f(n){const e=clamp((n-s)/750);num.textContent='+'+Math.round(to*(1-(1-e)**3)).toLocaleString('en-US');if(e<1&&!closing)requestAnimationFrame(f)})(s)
}
function close(){
 if(closing||!box.open)return;closing=true;clearTimeout(timer);
 const end=()=>{cancelAnimationFrame(raf);box.close();box.classList.remove('bye');dolls=bits=null};
 box.classList.add('bye');setTimeout(end,matchMedia('(prefers-reduced-motion:reduce)').matches?0:430)
}
function next(){if(closing)return;if(shown)close();else if(tBurst==null)tBurst=(performance.now()-t0)/1000}
box.addEventListener('click',e=>e.target.closest('.x')?close():next());
box.addEventListener('cancel',e=>{e.preventDefault();close()});
addEventListener('resize',()=>{if(box.open&&dolls&&(innerWidth!==W)){shown||build()}});

// fetch the background once the page has settled, so it is ready when Donate is pressed
addEventListener('load',()=>setTimeout(()=>{new Image().src='img/celebrate-frosting.webp'},600));

window.celebrate=({entries,bonus})=>{
 if(box.open)return;
 const text='+'+entries.toLocaleString('en-US');
 num.dataset.to=entries;num.textContent=text;num.style.setProperty('--len',Math.max(3.2,text.length));
 word.textContent=entries===1?'Entry':'Entries';pill.hidden=!bonus;pill.textContent=bonus?'Includes '+bonus.toLocaleString('en-US')+' birthday bonus':'';
 win.classList.remove('on');closing=shown=false;tBurst=null;dolls=[];bits=[];
 box.showModal();
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){shown=true;win.classList.add('on');timer=setTimeout(close,3000);return}
 num.textContent='+0';build();t0=last=performance.now();raf=requestAnimationFrame(frame)
};
})();
