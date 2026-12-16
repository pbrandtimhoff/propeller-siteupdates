// Every birthday note. These are made-up samples: replace them with real ones before going live.
// pen: caveat, indie, grace, apple, gloria or reenie (handwriting style). ink: blue or black. tilt: degrees.
// card: 'left' or 'right' puts the note on the card itself. All notes show in the "See all birthday wishes" window.
const NOTES=[
  {text:"Happy 38th! Hope there's a ridiculous amount of cake.",from:'Jess, Texas',pen:'caveat',ink:'blue',tilt:-2,card:'left'},
  {text:'Wishing you a year of rest and joy.',from:'Kat, Ohio',pen:'gloria',ink:'blue',tilt:2,card:'right'},
  {text:'38 looks good on you!',from:'Priya, New Jersey',pen:'apple',ink:'blue',tilt:2,card:'left'},
  {text:'Sending so much love from Minnesota.',from:'Ari, Minnesota',pen:'grace',ink:'black',tilt:1.5,card:'right'},
  {text:'Happy birthday, Hayley. Hope today is loud.',from:'Luis, Arizona',pen:'reenie',ink:'blue',tilt:-1.5,card:'right'},
  {text:'HAPPY BIRTHDAY!!!',from:'Max, Colorado',pen:'grace',ink:'black',tilt:-.6,card:'left'},
  {text:'Thank you for the songs. Have the best birthday.',from:'Sam, Oregon',pen:'indie',ink:'black',tilt:-1.2,card:'right'},
  {text:'Make a wish! Make it a big one.',from:'Nina, Michigan',pen:'apple',ink:'blue',tilt:-1.5},
  {text:'Cake for breakfast today, okay?',from:'Theo, Georgia',pen:'gloria',ink:'black',tilt:1.3,card:'left'},
  {text:'Happy birthday from me and my daughter. We both want cake now.',from:'Rae, Illinois',pen:'caveat',ink:'blue',tilt:-1.2},
];
function noteEl(n){
  const el=document.createElement('div');el.className=`note ${n.pen} ${n.ink}`;el.style.setProperty('--tilt',n.tilt+'deg');
  for(const [text,cls] of [[n.text,''],['- '+n.from,'from']]){const p=document.createElement('p');p.textContent=text;p.className=cls;el.append(p)}
  return el;
}
for(const n of NOTES)if(n.card)document.getElementById(n.card).append(noteEl(n));

// Extra made-up notes, only here to fill the window and show how it scrolls. Delete this whole block before going live.
const PENS=['indie','caveat','apple','grace','gloria','reenie'];
`Have the loudest, happiest birthday ever.|Dana, Nevada
38 and still my favorite voice in the car.|Chris, Indiana
Hope someone else does the dishes today.|Bea, Vermont
Happy birthday! Eat the corner piece.|Marcus, Alabama
Your music got me through nursing school. Thank you, thank you, thank you. Have a beautiful birthday.|Tori, Kentucky
Happy birthday from all three of my cats.|Wes, Washington
Cheers to you!|Lena, Wisconsin
Wishing you a slow morning and a big party.|Omar, Virginia
I hope the cake is as good as the encore.|Jules, Florida
Happy 38th from a fan since middle school. I am now very much not in middle school.|Amy, Missouri
Dance in the kitchen today.|Ro, Maine
Sending you sunshine from the desert.|Elena, New Mexico
HAPPY HAPPY HAPPY BIRTHDAY|Finn, Utah
May every candle go out on the first try.|Grace, Kansas
Thanks for making it okay to be loud.|Sky, Pennsylvania
Have a wonderful day, Hayley!|Pete, Iowa
My sister and I sing your songs at every road trip. Happy birthday from the back seat.|Noor, Maryland
Birthday hugs from Boise.|Cal, Idaho
You deserve two cakes.|Mina, Hawaii
Here's to 38 and to whatever comes next.|Devon, Louisiana
Happy birthday! Hope it's full of good people and good snacks.|Holly, Nebraska
So glad you were born.|Trey, South Carolina
Wear the party hat all day.|Kim, Oklahoma
Happy birthday from the whole dorm floor!|Abby, Connecticut
Thank you for every single song. I hope today feels like the first warm day of spring.|Ines, Massachusetts
Make it a good one.|Rob, Montana
38 candles is a lot of fire. Be careful. Happy birthday!|Sunny, Arkansas
Have the best day, from my mom too.|Leo, Rhode Island
Happy birthday, superstar.|Tasha, Mississippi
Rest, laugh, repeat.|Quinn, Alaska
I learned guitar because of you. I am still bad at it. Happy birthday!|Nate, Delaware
Wishing you the softest blanket and the strongest coffee.|Opal, North Dakota
Yay for you!|Gus, Wyoming
Happy birthday from a very excited third grade teacher.|Mrs. B, Tennessee
Hope you get to sleep in.|Yuki, California
Big love from a tiny town.|Dell, South Dakota
May your year be full of color.|Ana, Puerto Rico
Happy birthday! You make the world a brighter place.|Ivy, North Carolina
Turn it up today.|Reggie, New York
Two words: ice cream.|Tam, New Hampshire
Happy 38th! I'm blowing out a candle for you here too.|Faye, West Virginia
All the good things, all year long.|Hank, Washington DC`.split('\n').forEach((line,i)=>{
  const [text,from]=line.split('|');
  NOTES.push({text,from,pen:PENS[i%6],ink:i%4===1||i%7===3?'black':'blue',tilt:[-1.5,1,-.6,1.6,-1,.5,1.3][i%7]});
});
