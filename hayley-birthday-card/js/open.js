// The card is closed when the page loads, then opens once it is on screen.
const OPEN={seen:.7,hold:700,swing:1500}; // seen: share of the card on screen before it opens. Then milliseconds: wait while closed, opening

// Puts the front cover on a card. Returns the cover, when its pictures are ready, and functions that open it or close it.
function closeCard(book,card){
  // wide card: folds down the middle like a real one. Narrow card (phones): a full-width cover swings off to the left.
  const half=card.offsetWidth>=560;
  const leaf=document.createElement('div');leaf.className='leaf';leaf.setAttribute('aria-hidden','true');
  const inside=document.createElement('div');inside.className='face-in';
  if(half){const copy=card.cloneNode(true);copy.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));copy.removeAttribute('id');inside.append(copy)}
  leaf.append(inside,document.getElementById('cover').content.cloneNode(true));
  leaf.style.transformOrigin=half?'100% 50%':'0 50%';
  const shade=document.createElement('div');shade.className='shade';shade.style.opacity=.22;
  book.classList.add(half?'half':'full');book.append(shade,leaf);
  if(half){card.style.clipPath='inset(-40px -40px -40px calc(50% + 2px))';leaf.style.transform='rotateY(180deg)';book.style.transform='translateX(-25%)'}
  const ready=Promise.race([Promise.all([document.fonts.ready,...[...leaf.querySelectorAll('.cover img')].map(i=>i.decode().catch(()=>{}))]),new Promise(r=>setTimeout(r,2500))]);
  // the swing, played forward to open the card or backward to close it
  const turn=(ms,direction)=>{
    leaf.style.pointerEvents='none';
    const t={duration:ms,easing:'cubic-bezier(.6,.05,.25,1)',fill:'both',direction};
    const swing=half?leaf.animate({transform:['rotateY(180deg)','rotateY(0deg)']},t)
                    :leaf.animate([{transform:'rotateY(0deg)',opacity:1},{opacity:1,offset:.7},{transform:'rotateY(-125deg)',opacity:0}],t);
    if(half){
      card.style.clipPath='inset(-40px -40px -40px calc(50% - 1px))'; // no gap along the fold
      book.animate({transform:['translateX(-25%)','none']},t);
      // the cover's shadow must not fall on the fold, or the fold looks dark until the card is fully open
      leaf.animate([{boxShadow:'0 7px 18px #21172555'},{boxShadow:'0 7px 18px #21172500',offset:.5},{boxShadow:'0 7px 18px #21172500'}],t);
    }
    shade.animate({opacity:[.22,0]},t);
    return swing.finished;
  };
  const open=async(ms=OPEN.swing)=>{
    await turn(ms,'normal');
    leaf.remove();shade.remove();card.style.clipPath='';book.style.transform='';book.getAnimations().forEach(a=>a.cancel());book.classList.remove('half','full');
  };
  return {leaf,ready,open,close:ms=>turn(ms,'reverse')};
}

(async()=>{
  const root=document.documentElement,book=document.getElementById('book'),card=document.getElementById('card');
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!book.animate){root.className='';return}
  const {leaf,ready,open}=closeCard(book,card);
  await ready;root.className='';
  // start when the card has come well into view, or right away if someone taps the cover
  await new Promise(go=>{
    leaf.addEventListener('click',go,{once:true});
    // open once most of the card is on screen, so phones see it closed first and then opening
    const steps=[...Array(21)].map((_,i)=>i/20);
    const io=new IntersectionObserver(([e])=>{
      const room=Math.min(e.boundingClientRect.height,(e.rootBounds||{}).height||innerHeight);
      if(e.isIntersecting&&e.intersectionRect.height>=room*OPEN.seen){io.disconnect();setTimeout(go,OPEN.hold)}
    },{threshold:steps});io.observe(card);
  });
  open();
})();
