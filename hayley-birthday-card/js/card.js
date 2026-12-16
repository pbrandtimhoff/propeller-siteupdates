// The form. The message goes on the card during the signing animation, not while typing.
// This is a design preview: nothing is saved or sent.
const $=id=>document.getElementById(id),note=$('note'),who=$('name'),state=$('state'),box=$('yours'),status=$('status');
let mine=null; // the visitor's own note, once signed
for(const f of [note,who,state]){f.addEventListener('input',()=>{f.classList.remove('bad');$('count').textContent=note.value.length+' / 140';status.textContent=''});f.addEventListener('focus',loadPile,{once:true})}
$('form').addEventListener('submit',e=>{
  e.preventDefault();
  const missing=[note,who,state].filter(f=>{const no=!f.value.trim();f.classList.toggle('bad',no);return no});
  if(missing.length){status.textContent='Add a note, your first name and your state.';missing[0].focus();return}
  mine={text:note.value.trim(),from:who.value.trim()+', '+state.value,pen:'caveat',ink:'mine',tilt:-1};
  const done=()=>{box.classList.remove('empty');box.replaceChildren(...noteEl(mine).childNodes);status.textContent='You signed the card! (Preview: nothing was sent.)'};
  document.activeElement.blur();
  showSigned(mine,done);
});

// "See all birthday wishes" window
const all=$('all');
$('more').addEventListener('click',()=>{
  $('wall').replaceChildren(...(mine?[mine]:[]).concat(NOTES).map(noteEl));
  all.showModal();all.querySelector('.scroll').scrollTop=0;
});
$('close').addEventListener('click',()=>all.close());
all.addEventListener('click',e=>{if(e.target===all)all.close()}); // click outside the window
