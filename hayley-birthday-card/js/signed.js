// After "Sign the card": the open card fills the screen and the visitor's message writes itself in.
// The card snaps shut, its front shows for half a second, the dolls rain down and cover it, then they fly out of frame and the page is back.
const SIGNED={arrive:550,look:250,zoom:500,write:2200,rest:700,close:600,rain:1050,leave:350}; // milliseconds. rain: how long after the card starts closing the dolls start falling (their own timing is in js/pile.js)
async function showSigned(note,done){ // done: puts the message on the page's own card
  const card=document.getElementById('card');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!card.animate){done();return}
  loadPile();
  const el=(tag,cls)=>{const e=document.createElement(tag);e.className=cls;return e};
  const win=el('dialog','moment'),fit=el('div','fit'),book=el('div','book');win.setAttribute('aria-label','Your message on the card');
  const copy=card.cloneNode(true),spot=copy.querySelector('#yours');
  copy.removeAttribute('style');spot.classList.remove('empty');copy.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));copy.removeAttribute('id');
  // the message, split into letters that appear one by one
  const letters=[];
  spot.replaceChildren(...[[note.text,''],['- '+note.from,'from']].map(([text,cls])=>{
    const p=el('p',cls);
    text.split(/(\s+)/).forEach(w=>{
      if(!w.trim()){p.append(' ');return}
      const wd=el('span','wd');
      for(const c of w){const s=el('span','ch');s.textContent=c;wd.append(s);letters.push(s)}
      p.append(wd)});
    return p}));
  book.append(copy);fit.append(book);win.append(fit);document.body.append(win);
  const w=card.offsetWidth;fit.style.width=w+'px';win.showModal();win.scrollTop=0;
  const vw=win.clientWidth,vh=win.clientHeight,s=Math.min(vw*.95/w,vh*.94/copy.offsetHeight);
  if(w<560&&copy.offsetHeight*s<vh*.92)copy.style.minHeight=vh*.92/s+'px'; // phones: stretch the card to fill the screen
  const base=`translate(-50%,-50%) scale(${s})`;fit.style.transform=base; // keep the scaled card centered
  // camera move: a gentle push in on the message
  const b=spot.getBoundingClientRect(),z=w<560?1.45:1.18;
  const dx=(vw/2-(b.left+b.width/2))*(z-1)*1.6,dy=(vh/2-(b.top+b.height/2))*(z-1)*1.6;
  const near=`translate(${dx}px,${dy}px) translate(-50%,-50%) scale(${s*z})`;
  let skip,over=false;const skipped=new Promise(r=>skip=r);win.addEventListener('click',()=>skip('skip'));win.addEventListener('cancel',e=>{e.preventDefault();skip('skip')});
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  const move=(to,ms,ease)=>fit.animate({transform:to},{duration:ms,easing:ease,fill:'forwards'}).finished;
  const back=()=>{if(!over){over=true;done();fit.style.visibility='hidden';win.style.background='none'}}; // the page is behind the dolls now
  const show=async()=>{
    win.animate({opacity:[0,1]},{duration:250});
    await move([`translate(-50%,-30%) scale(${s*.8}) rotate(-3deg)`,base],SIGNED.arrive,'cubic-bezier(.2,.9,.3,1.1)');
    await wait(SIGNED.look);
    await move([base,near],SIGNED.zoom,'ease-in-out');
    const gap=Math.min(55,SIGNED.write/letters.length);
    letters.forEach((l,i)=>l.animate([{opacity:0,transform:'translate(-3px,5px) rotate(-8deg)'},{opacity:1,transform:'none'}],{duration:170,delay:i*gap,easing:'ease-out',fill:'both'}));
    await wait(letters.length*gap+400);
    await move([near,base],SIGNED.zoom,'ease-in-out');
    await wait(SIGNED.rest);
    letters.forEach(l=>l.style.opacity=1); // so the closing page shows the message too
    closeCard(book,copy).close(SIGNED.close);
    await wait(SIGNED.rain);
    await dollsCover(win,back);
  };
  if(await Promise.race([show(),skipped])==='skip')await win.animate({opacity:[1,0]},{duration:SIGNED.leave,easing:'ease-in',fill:'forwards'}).finished;
  if(!over){over=true;done()}
  win.close();win.remove();
}
