'use strict';
const $ = (s,root=document)=>root.querySelector(s);
const all = (s,root=document)=>Array.from(root.querySelectorAll(s));
const pauseOthers = current=>all('video').forEach(v=>{if(v!==current)v.pause()});
for(const tab of all('[data-tab]')){
 tab.onclick=()=>{
   pauseOthers();
   all('[data-tab]').forEach(t=>t.setAttribute('aria-pressed',String(tab===t)));
   all('.stage').forEach(s=>s.hidden=s.id!==tab.dataset.tab);
 };
}
for(const stage of all('.stage')){
 const video=$('video',stage), start=$('.start',stage), speed=$('select',stage), seek=all('[data-seek]',stage);
 function show(time){
   video.controls=true;
   start.hidden=true;
   const go=()=>{video.currentTime=time;video.playbackRate=parseFloat(speed.value);video.play().catch(()=>{video.controls=true})};
   if(video.readyState===0){video.addEventListener('loadedmetadata',go,{once:true});video.load()}else go();
 }
 start.onclick=()=>show(0);
 speed.onchange=()=>video.playbackRate=parseFloat(speed.value);
 seek.forEach(b=>b.onclick=()=>show(Number(b.dataset.seek)));
 video.onplay=()=>pauseOthers(video);
 video.ontimeupdate=()=>{
  const active=seek.filter(b=>+b.dataset.seek<=video.currentTime+.01).pop();
  seek.forEach(b=>b.classList.toggle('active',active===b&&!video.ended));
 };
 video.onended=()=>{video.controls=false;start.hidden=false;seek.forEach(b=>b.classList.remove('active'))};
}
const panel=$('dialog'), movie=$('video',panel), still=$('img',panel);
const titles={showreel:'Serhii Kushnir · Gameplay Showreel',orbit:'Iron Constellations',hex:'HEXBORNE',forge:'Forgefall',zombik:'Project Zombik',micro:'MicroCar Racing',skat:'Iron Constellations · Skat',fleet:'Iron Constellations'};
all('[data-image],[data-film]').forEach(b=>b.onclick=()=>{
 const name=b.dataset.film||b.dataset.image;
 pauseOthers();$('b',panel).textContent=titles[name];
 movie.hidden=!b.dataset.film;still.hidden=!b.dataset.image;
 panel.showModal();
 if(b.dataset.film){movie.src='media/'+name+'.mp4'+(name==='showreel'?'?v=2':'');movie.play().catch(()=>{})}
 else{still.alt=titles[name];still.src=$('img',b).src}
});
panel.onclose=()=>{movie.pause();movie.removeAttribute('src');movie.load();still.removeAttribute('src')};
panel.onclick=e=>{if(e.target===panel)panel.close()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseOthers()});
function showLinkedVideo(){
 if(location.hash==='#showreel'&&!panel.open){
  const trigger=$('[data-film="showreel"]');
  trigger.click();
  movie.poster='media/roar.jpg';
  movie.addEventListener('play',()=>movie.removeAttribute('poster'),{once:true});
 }
}
panel.addEventListener('close',()=>{
 movie.removeAttribute('poster');
 if(location.hash==='#showreel')history.replaceState(null,'',location.pathname+location.search);
});
window.addEventListener('hashchange',showLinkedVideo);
showLinkedVideo();
