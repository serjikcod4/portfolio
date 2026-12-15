const dialog=document.querySelector('dialog'), video=dialog.querySelector('video');
const starts={showreel:'showreel',short:'zoz',cinematic:'apex',demo:'boarding',breakdown:'stages'};
function play(el){
 const key=el.dataset.clip;
 document.getElementById('title').textContent=el.dataset.label;
 dialog.classList.toggle('vertical',['zoz','kael','kailis','weightless'].includes(key));
 if(!dialog.open)dialog.showModal();
 video.poster='media/'+(key==='showreel'?'cover':key)+'.jpg';
 video.src='media/'+key+'.mp4';
 if(el.dataset.at)video.currentTime=Number(el.dataset.at);
 video.play().catch(()=>{});
}
document.querySelectorAll('[data-clip]').forEach(el=>el.onclick=()=>play(el));
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
dialog.onclose=()=>{
 video.pause(); video.removeAttribute('src'); video.removeAttribute('poster'); video.load();
 if(Object.hasOwn(starts,location.hash.slice(1))) history.replaceState(null,'',location.pathname+location.search);
};
function openLinked(){
 const id=location.hash.slice(1);
 if(Object.hasOwn(starts,id))play(document.querySelector('[data-clip="'+starts[id]+'"]'));
}
addEventListener('hashchange',openLinked);
document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
openLinked();
