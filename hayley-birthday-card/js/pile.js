// All 38 dolls drop in and cover the screen, then fly out of frame.
const PILE={fall:1.35,hold:.4,burst:1.2}; // seconds: dropping in, covering the screen, flying out
// one picture holds every doll: [x, y, width, height in it, then size, center and feet measured in doll heights]
const PILE_DOLLS=[[0,1575,427,354,1.293,1.073,0.326,1.073],[414,1208,403,361,1.222,1.095,0.354,1.069],[826,821,408,377,1.236,1.141,0.334,1.089],[431,1575,452,354,1.37,1.073,0.324,1.072],[1238,821,515,377,1.56,1.143,0.312,1.084],[989,0,378,406,1.146,1.23,0.32,1.084],[1177,1575,444,351,1.344,1.064,0.298,1.062],[1537,1208,465,357,1.409,1.083,0.326,1.083],[821,1208,305,359,0.923,1.089,0.322,1.087],[0,419,438,398,1.328,1.205,0.327,1.06],[2188,419,327,383,0.991,1.161,0.319,1.06],[0,1933,466,348,1.413,1.056,0.314,1.056],[1334,1933,500,347,1.516,1.051,0.314,1.049],[374,821,448,379,1.358,1.149,0.327,1.082],[584,0,401,410,1.216,1.242,0.323,1.062],[1838,1933,492,346,1.492,1.047,0.334,1.047],[2006,1208,432,357,1.309,1.083,0.314,1.083],[442,419,328,398,0.994,1.207,0.352,1.064],[1729,0,286,404,0.867,1.224,0.341,1.069],[470,1933,427,348,1.295,1.054,0.327,1.051],[0,1208,410,363,1.241,1.099,0.323,1.099],[1790,419,394,384,1.193,1.163,0.328,1.085],[0,821,370,383,1.122,1.161,0.325,1.05],[2101,1575,417,349,1.264,1.058,0.312,1.056],[1757,821,286,374,0.868,1.132,0.323,1.043],[0,2285,537,346,1.628,1.049,0.33,1.049],[774,419,431,392,1.305,1.188,0.318,1.057],[2047,821,297,374,0.901,1.132,0.313,1.075],[2019,0,269,404,0.816,1.224,0.339,1.073],[0,0,295,415,0.894,1.258,0.336,1.109],[1371,0,354,406,1.072,1.23,0.33,1.07],[1506,419,280,387,0.848,1.174,0.319,1.061],[887,1575,286,352,0.866,1.066,0.35,1.064],[1209,419,293,389,0.889,1.179,0.323,1.057],[299,0,281,411,0.853,1.245,0.35,1.075],[901,1933,429,348,1.301,1.056,0.297,1.056],[1625,1575,472,350,1.431,1.062,0.333,1.039],[1130,1208,403,359,1.222,1.087,0.328,1.085]];
let pileArt=null;
function loadPile(){ // fetched when someone starts the form, so it is ready when they sign
  if(!pileArt){const im=new Image();im.src='img/doll-pile.webp';new Image().src='img/background-pink.webp';pileArt=im.decode().then(()=>im,()=>null)}
  return pileArt;
}
// host: the full screen element to draw in. covered: called while the dolls hide everything behind them.
async function dollsCover(host,covered){
  const art=await Promise.race([loadPile(),new Promise(r=>setTimeout(r,2500,null))]);
  if(!art){covered();return}
  const rnd=(a,b)=>a+Math.random()*(b-a),clamp=x=>Math.max(0,Math.min(1,x));
  const W=host.clientWidth,H=host.clientHeight,S=Math.min(1.5,devicePixelRatio||1);
  const cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;cv.className='pile';host.append(cv);
  const g=cv.getContext('2d'),d=.335*Math.sqrt(W*H),rows=Math.max(3,Math.round(H/(.5*d))),n=PILE_DOLLS.length,dolls=[];
  for(let r=0,i=0;r<rows;r++){
    const c=Math.round((n-i)/(rows-r)),gap=W/(c-(r%2?.15:0));
    for(let j=0;j<c;j++,i++){
      const [sx,sy,sw,sh,iw,ih,ix,feet]=PILE_DOLLS[(i*7)%n];
      const sp=document.createElement('canvas');sp.width=Math.ceil(iw*d*S);sp.height=Math.ceil(ih*d*S);sp.getContext('2d').drawImage(art,sx,sy,sw,sh,0,0,sp.width,sp.height);
      const x=(j+.5)*gap-(r%2?gap*.08:0)+rnd(-.05,.05)*d,y=H*(r+.62)/rows+rnd(-.04,.04)*d,dx=x-W/2,dy=y-H/2,far=Math.hypot(dx,dy)||1;
      const a=far<d*.3?rnd(0,6.28):Math.atan2(dy,dx)+rnd(-.25,.25);
      dolls.push({sp,w:iw*d,h:ih*d,ox:ix*d,oy:(feet-.5)*d,x,y,rot:rnd(-.42,.42),spin:rnd(-1.6,1.6),delay:(rows-1-r)/rows*.62+rnd(0,.14),ux:Math.cos(a),uy:Math.sin(a),out:rnd(-5,5),wait:far/Math.hypot(W,H)*.34,fast:rnd(.9,1.25)});
    }
  }
  await new Promise(end=>{
    const t0=performance.now();let hid=false;
    requestAnimationFrame(function frame(now){
      const t=Math.max(0,now-t0)/1000,b=t-PILE.fall-PILE.hold;
      if(!host.isConnected||b>PILE.burst+.35){end();return}
      if(!hid&&b>-PILE.hold*.4){hid=true;covered()}
      g.setTransform(S,0,0,S,0,0);g.clearRect(0,0,W,H);
      for(const o of dolls){
        let x=o.x,y=o.y,r=o.rot,sq=1;const u=(t-o.delay)/.5;
        if(u<0)continue;
        if(u<1){y-=(H+d)*(1-u*u);r+=o.spin*(1-u)}
        else{const v=(u-1)*1.5;if(v<1)y-=Math.sin(v*Math.PI)*d*.09;sq=1-.1*Math.exp(-5*(u-1))*Math.cos((u-1)*11)}
        if(b>=0){ // a quick squeeze inward, then out of frame, the middle ones first
          const e=clamp((b-.1-o.wait)/(PILE.burst*.72)),pull=Math.sin(clamp(b/.16)*Math.PI)*.06,far=(Math.hypot(W,H)*.5+d*1.5)*o.fast*(1-(1-e)**1.6*(1-e*.4));
          x+=(W/2-x)*pull+o.ux*far;y+=(H/2-y)*pull+o.uy*far+e*e*H*.1;r+=o.out*e;if(e>=1)continue;
        }
        g.save();g.translate(x,y+d*.5*(1-sq));g.rotate(r);g.scale(1/Math.sqrt(sq),sq);g.drawImage(o.sp,-o.ox,-o.oy,o.w,o.h);g.restore();
      }
      requestAnimationFrame(frame);
    });
  });
}
