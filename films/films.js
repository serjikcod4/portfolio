const dialog=document.querySelector('dialog'), video=dialog.querySelector('video');
const compare=dialog.querySelector('.ad-compare');
let activeCard=null;
function updateVersion(card,version){
 const name=card.dataset.brand,cover=card.querySelector('.ad-cover');
 cover.dataset.clip='ads/'+card.dataset.product+'-'+version;
 cover.dataset.label=name+' · '+version.toUpperCase();
 cover.setAttribute('aria-label',card.querySelector('[data-version="'+version+'"]').getAttribute('aria-label'));
 for(const area of [card,compare]){
  area.querySelectorAll('[data-version]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.version===version)));
 }
 card.querySelectorAll('[data-line]').forEach(line=>line.hidden=line.dataset.line!==version);
 compare.querySelector('span').textContent=card.querySelector('[data-line="'+version+'"]').textContent;
}
document.querySelectorAll('[data-version]').forEach(btn=>{
 btn.onclick=()=>{
  const card=btn.closest('.ad-card')||activeCard;
  updateVersion(card,btn.dataset.version);
  play(card.querySelector('.ad-cover'));
 };
});
const starts={showreel:'showreel',short:'zoz',cinematic:'apex',demo:'boarding',breakdown:'stages',veluna:'veluna'};
function play(el){
 const key=el.dataset.clip;
 activeCard=el.closest('.ad-card');
 compare.hidden=!activeCard;
 dialog.classList.toggle('comparing',!!activeCard);
 if(activeCard)updateVersion(activeCard,activeCard.querySelector('[aria-pressed="true"]').dataset.version);
 document.getElementById('title').textContent=el.dataset.label;
 dialog.classList.toggle('vertical',!!activeCard||['zoz','kael','kailis','weightless','veluna'].includes(key));
 if(!dialog.open)dialog.showModal();
 video.poster=activeCard?el.querySelector('img').src:'media/'+(key==='showreel'?'cover':key)+'.jpg';
 video.src='media/'+key+'.mp4';
 if(el.dataset.at)video.currentTime=Number(el.dataset.at);
 video.play().catch(()=>{});
}
document.querySelectorAll('[data-clip]').forEach(el=>el.onclick=()=>play(el));
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{
 activeCard=null;
 video.pause(); video.removeAttribute('src'); video.removeAttribute('poster'); video.load();
 if(location.hash==='#veluna'){
  history.replaceState(null,'',location.pathname+location.search+'#ugc');
  document.getElementById('ugc').scrollIntoView();
  openLinked();
 }else if(Object.hasOwn(starts,location.hash.slice(1))) history.replaceState(null,'',location.pathname+location.search);
};
function openLinked(){
 const id=location.hash.slice(1);
 document.querySelectorAll('.langs a').forEach(a=>a.hash=['ads','ugc','veluna'].includes(id)?id:'');
 if(Object.hasOwn(starts,id))play(document.querySelector('[data-clip="'+starts[id]+'"]'));
}
addEventListener('hashchange',openLinked);
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
openLinked();
