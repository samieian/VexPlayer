
const $=s=>document.querySelector(s),icons={home:'M3 10L12 3 21 10V21H15V14H9V21H3Z',library:'M4 4V20M9 4V20M14 5L20 20',heart:'M12 21L3 12C-2 5 7 0 12 7C17 0 26 5 21 12Z',queue:'M3 5H21M3 11H15M3 17H12M17 14L22 17 17 20Z',plus:'M12 4V20M4 12H20',search:'M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10M16 16L22 22',play:'M6 3L21 12 6 21Z',pause:'M6 4H10V20H6ZM14 4H18V20H14Z',prev:'M5 5V19M19 5L7 12 19 19Z',next:'M19 5V19M5 5L17 12 5 19Z',shuffle:'M3 6H6C11 6 13 18 18 18H21M18 15L21 18 18 21M3 18Q7 18 9 15M14 9Q16 6 21 6M18 3L21 6 18 9',repeat:'M20 10V8Q20 5 17 5H4L7 2M4 5L7 8M4 14V16Q4 19 7 19H20L17 16M20 19L17 22',sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',silent:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9',list:'M3 5H20M3 11H12M3 17H9M16 19V10L21 9M16 19A2 2 0 1 1 12 19A2 2 0 1 1 16 19',more:'M5 12h.5M12 12h.5M19 12h.5',clock:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M12 7V12L15 14'}
Object.assign(icons,{
 folder:'M2 7V5Q2 4 4 4H9L12 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18ZM2 9H22',
 grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
 lines:'M3 5H5M9 5H21M3 12H5M9 12H21M3 19H5M9 19H21',
 sort:'M3 5H21M3 11H15M3 17H10',
 eq:'M5 3V11M5 15V21M3 13H7V15H3ZM12 3V6M12 10V21M10 6H14V9H10ZM19 3V14M19 18V21M17 14H21V17H17Z',
 up:'M4 16V19Q4 21 6 21H18Q20 21 20 19V16M12 16V3M6 9L12 3 18 9',
 right:'M9 5L16 12 9 19',
 more2:'M8 3H16L21 8V18Q21 21 18 21H6Q3 21 3 18V8ZM3 10H21M7 16H8M11 16H12',
 arrow:'M4 12H20M12 4L20 12 12 20',
 playCircle:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M10 8L16 12 10 16Z',
 help:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9C9 5 16 6 15 10Q15 11 12 13V14M12 17V17.1',
 check:'M4 13L9 18 20 6',
 close:'M5 5L19 19M5 19L19 5'
})

function icon(i){return '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="'+(i=='more'?3.5:1.8)+'" fill="'+(['prev','next','play','pause'].includes(i)?'currentColor':'none')+'"><path d="'+icons[i]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
function art(h,wide=false){
 const c=document.createElement('canvas'),x=c.getContext('2d'),w=c.width=wide?1600:320,H=c.height=wide?500:320
 let seed=h+1,r=()=>((seed=seed*16807%2147483647)/2147483647),color=(v,l)=>'hsl('+v+' 66% '+l+'%)',g=x.createLinearGradient(0,0,0,H*.8)
 ;[color(h-25,10),color(h,48),color(h+28,72),color(h+100,79)].forEach((a,i)=>g.addColorStop(i/3,a))
 x.fillStyle=g;x.fillRect(0,0,w,H)
 for(let i=0;i<w;i++){x.fillStyle='rgba(255,255,255,'+r()*.85+')';x.fillRect(w*r(),H*r()*.6,r()*2,2)}
 const X=w*(wide?.748:.5),Y=H*.415
 x.shadowBlur=H*.16;x.shadowColor='#ffd0ff';x.fillStyle='#ffede5';x.beginPath();x.arc(X,Y,H*.22,0,7);x.fill();x.shadowBlur=0
 for(let j=0;j<7;j++){
 x.fillStyle=color(h-2*j,51-j*7.7);x.beginPath();x.moveTo(0,H)
 let a=0
 for(let i=0;i<w;i++){a=a*.978+(r()-.5)*H*.012;let y=H*(.56+.07*j-.24*Math.abs(i-X)/H*.42+.06*Math.sin(i/90+j*2)+.026*Math.cos(i/36+j))+a;x.lineTo(i,y);if(j>3&&r()<.21){let t=r()*H*.011*(j-2);x.lineTo(i+2,y-t);x.lineTo(i+4,y)}}
 x.lineTo(w,H);x.fill()}
 if(wide){g=x.createLinearGradient(0,0,w*.7,0);g.addColorStop(0,'#100d24ee');g.addColorStop(1,'#18112d00');x.fillStyle=g;x.fillRect(0,0,w,H)}
 let im=x.getImageData(0,0,w,H);for(let i=0;i<im.data.length;i+=4){let k=(r()-.5)*14;for(let j=0;j<3;j++)im.data[i+j]+=k}x.putImageData(im,0,0);return c.toDataURL('image/jpeg',.91)
}
const covers=[260,180,340,15,212,305].map(h=>art(h)),audio=new Audio(),dialog=$('dialog'),query=$('#query'),files=$('#files'),seek=$('#seek'),vol=$('#vol')

let tracks=[],order=[],cur=null,view=0,repeat=0,shuffle=false,db,timer,src,likes=[],lists=[],shown=[],past=[]
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const time=n=>isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'–:–'
const get=id=>tracks.find(t=>t.id===id),btn=(i,f,title,cl='',label='')=>'<button class="'+cl+'" title="'+esc(title)+'" onclick="'+f+'">'+icon(i)+(label?'<span class=cut>'+esc(label)+'</span>':'')+'</button>'
function toast(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3500)}
function save(){try{localStorage.vexPlayer1=JSON.stringify({likes,lists,volume:vol.value})}catch{toast('Settings are temporary in this browser')}}
try{let p=JSON.parse(localStorage.vexPlayer1||'{}');likes=p.likes||[];lists=p.lists||[];vol.value=p.volume??75}catch{}
function persist(t){if(!db)return;let tx=db.transaction('tracks','readwrite');tx.onabort=()=>toast('Storage full. This import is temporary.');tx.objectStore('tracks').put(t)}
function start(){try{let req=indexedDB.open('VexPlayer1',1);req.onupgradeneeded=()=>req.result.createObjectStore('tracks',{keyPath:'id'});req.onsuccess=()=>{db=req.result;let all=db.transaction('tracks').objectStore('tracks').getAll();all.onsuccess=()=>{for(let t of all.result)if(!get(t.id))tracks.push(t);tracks.sort((a,b)=>b.id-a.id);cur??=tracks[0];if(!order.length)order=tracks.map(t=>t.id);render();legacyPrompt()}};req.onerror=()=>toast('Storage unavailable. Session only.')}catch{toast('Session only')}}
function go(n){stage.hidden=true;view=n;query.value='';$('main').scrollTop=0;render()}
function heart(id){let added=!likes.includes(id);likes=likes.includes(id)?likes.filter(x=>x!=id):[id,...likes];save();render();if(added)document.querySelectorAll('.liked').forEach(el=>anim(el,[{transform:'scale(.6)'},{transform:'scale(1.42)'},{transform:'scale(1)'}],400))}
const like=id=>btn('heart','heart('+id+')','Like',likes.includes(id)?'liked':'')
const meta=t=>'<img alt="" loading=lazy src="'+(t?cover(t):$('link[rel=icon]').href)+'"><div class=meta><b dir=auto>'+esc(t?.name||'VexPlayer')+'</b><span dir=auto>'+esc(t?.artist||'Play local music')+'</span></div>'
function render(){
 let names=['Home','Library','Liked songs','Play queue',...lists.map(l=>l.name)],q=query.value.trim().toLowerCase()
 let nav=names.map((n,i)=>btn(['home','library','heart','queue'][i]||'list','go('+i+')',n,i===view&&!q?'on':'',n))
 $('nav').innerHTML=nav.slice(0,4).join('');$('#lists').innerHTML=nav.slice(4).join('')
 shown=q?tracks.filter(t=>(t.name+' '+t.artist).toLowerCase().includes(q)):view<2?tracks:(view==2?likes:view==3?order:lists[view-4].ids).map(get).filter(Boolean)
 sortTracks()
 $('#hero').hidden=view!==0||!!q
 $('#hero small').textContent='VEXPLAYER   /   OFFLINE'
 $('#hero h1').textContent=cur?cur.name:'Your sound.'
 $('#hero h1').className='cut';$('#hero h1').style.maxWidth='94%'
 $('#hero p').textContent=cur?cur.artist:'Bring your music together in one place.'
 $('#featured').innerHTML=cur?icon(audio.paused?'play':'pause')+(audio.paused?'Play now':'Pause'):icon('up')+'Import tracks'
 $('#fav').hidden=!cur;$('#fav').title='Like';$('#fav').className=likes.includes(cur?.id)?'liked':'';$('#fav').innerHTML=icon('heart')
 $('#heading').innerHTML='<div style="display:flex;align-items:center;gap:12px"><h2 class=cut>'+esc(q?'Search results':view?names[view]:'Tracks')+'</h2>'+(shown.length?btn('play','playAll()','Play all'):'')+(view>=4&&!q?btn('more','manage()','Manage playlist'):'')+'</div>'
 $('#rows').innerHTML=shown.length?'<div class="row head"><span>#</span><span>Title</span><span>Format</span><span></span>'+icon('clock')+'</div>'+shown.map((t,i)=>'<div class="row '+(cur===t?'active':'')+'" data-track="'+t.id+'" onclick="if(!event.target.closest(&quot;button&quot;))choose('+i+')"><span>'+(cur===t&&!audio.paused?'<span class=eq><i></i><i></i><i></i></span>':i+1)+'</span><button class=info onclick="choose('+i+')">'+meta(t)+'</button><span class=cut>'+esc(t.ext)+'</span>'+like(t.id)+'<span>'+time(t.duration)+'</span>'+btn('more','menu('+t.id+')','Track options')+'</div>').join(''):'<div class=empty>'+(q?'No matching tracks':view==2?'Tap a heart to save a song.':view>=4?'Use the ••• menu on a track to add it here.':icon('up')+'<strong>Drop your music here</strong>or click to browse MP3, WAV, FLAC and M4A files')+'</div>'
 $('.now').innerHTML=meta(cur)+(cur?like(cur.id):'')
 $('.controls').innerHTML=btn('shuffle','mix()','Shuffle',shuffle?'on':'')+btn('prev','back()','Previous')+btn(audio.paused?'play':'pause','toggle()',audio.paused?'Play':'Pause','round')+btn('next','next()','Next')+btn('repeat','cycle()',['Repeat off','Repeat all','Repeat one'][repeat],repeat?'on':'',repeat===2?'1':'')
 progress();refresh()
}
function resetPosition(){tickMeasure(true);audio.currentTime=0}
function playAll(){if(!shown.length)return;order=shown.map(x=>x.id);past=[];let first=shown[0];if(shuffle)randomize(first.id);if(cur===first&&src)resetPosition();play(first)}
function choose(i){let t=shown[i];if(!t)return;order=shown.map(x=>x.id);past=[];if(shuffle)randomize(t.id);if(cur===t&&src)toggle();else play(t)}
function play(t){if(!t)return;setupSound();if(cur!==t||!src){tickMeasure(true);if(src)URL.revokeObjectURL(src);cur=t;audio.src=src=URL.createObjectURL(t.file)}audio.play().catch(e=>{if(e.name!='AbortError')toast('Cannot play this file. Try MP3 or WAV.')});render()}
function toggle(){if(!cur)return files.click();audio.paused?play(cur):audio.pause()}
function next(auto=false){if(!cur)return;let i=order.indexOf(cur.id)+1;if(auto&&repeat==2){resetPosition();return play(cur)}if(i>=order.length&&auto&&!repeat){resetPosition();return render()}past.push(cur.id);resetPosition();play(get(order[i%order.length]))}
function back(){if(!cur)return;if(audio.currentTime>3){resetPosition();return}resetPosition();play(get(past.pop()??order[(order.indexOf(cur.id)+order.length-1)%order.length]))}
function randomize(id){let a=order.filter(x=>x!==id);for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}order=[id,...a]}
function mix(){shuffle=!shuffle;if(cur&&shuffle)randomize(cur.id);else order=tracks.filter(t=>order.includes(t.id)).map(t=>t.id);render()}
function cycle(){repeat=(repeat+1)%3;render()}
audio.onended=()=>next(true);audio.onpause=audio.onplay=render
function paint(el){el.style.setProperty('--v',100*el.value/el.max+'%')}
function progress(){let n=src?audio.duration:cur?.duration;$('#elapsed').textContent=time(audio.currentTime);$('#total').textContent=time(n||0);seek.value=n?1000*audio.currentTime/n:0;paint(seek)}
audio.ontimeupdate=audio.ondurationchange=progress;seek.oninput=()=>{tickMeasure(true);if(!src&&cur){setupSound();audio.src=src=URL.createObjectURL(cur.file)}if(cur?.duration)audio.currentTime=seek.value*cur.duration/1000;paint(seek)}
function volume(){audio.volume=vol.value/100;$('#mute').innerHTML=icon(audio.muted||!audio.volume?'silent':'sound');paint(vol)}
vol.max=100;vol.oninput=()=>{audio.muted=false;volume();save()};$('#mute').onclick=()=>{audio.muted=!audio.muted;volume()};volume()
function popup(title,body){dialog.innerHTML='<h2 class=cut>'+esc(title)+'</h2>'+body+'<button onclick="dialog.close()">Cancel</button>';if(!dialog.open)dialog.showModal()}
function createList(id){popup('New playlist','<form><input required maxlength=60 placeholder="Playlist name" autofocus><button class="pill primary">Create</button></form>');$('form').onsubmit=e=>{e.preventDefault();let name=$('form input').value.trim();if(!name)return;lists.push({name,ids:id?[id]:[]});save();dialog.close();go(lists.length+3)}}
function manage(){popup('Playlist','<button onclick="lists.splice(view-4,1);save();dialog.close();go(0)">Delete playlist only</button>')}
Object.assign(icons,{
 bin:'M3 6H21M9 6V3H15V6M5 6L6 21H18L19 6M10 10V17M14 10V17',
 edit:'M4 16L16 4Q18 2 20 4Q22 6 20 8L8 20 3 21ZM14 6L18 10',
 append:'M3 5H20M3 11H13M3 17H10M18 12V22M13 17H23',
 replay:'M4 4V10H10M4 10A9 9 0 1 1 4 16'
})
function menu(id,page='main'){
 const t=get(id);if(!t)return
 const selected=t===cur,live=selected&&!audio.paused,liked=likes.includes(id)
 const art=cover(t),action=(i,code,label,cl='')=>btn(i,code,label,cl,label)
 const cancel='<button type=button class=neutral id=backSheet>Back</button>'
 const listCount=lists.filter(l=>l.ids.includes(id)).length
 let body=''
 if(page==='main'){
  body='<div class=mini>'+action(live?'pause':'play','sheetPlay('+id+')',live?'Pause':'Play now')+action('heart','sheetLike('+id+')',liked?'Liked':'Like',liked?'liked':'')+'</div><div class=sheetRows>'+
   (selected?action('replay','restartSong('+id+')','Restart track'):action('queue','enqueue('+id+')','Play next')+action('append','queueLast('+id+')','Add to end of queue'))+
   '<button id=pickList>'+icon('list')+'<span>Playlists</span><em class=end>'+(listCount||'')+icon('right')+'</em></button>'+
   action('plus','createList('+id+')','New playlist')+'</div><div class=sheetRows>'+
   action('edit','menu('+id+',&quot;edit&quot;)','Edit track info')+
   action('bin','menu('+id+',&quot;delete&quot;)','Remove from library','danger')+
   '</div><div class=sheetFoot><button onclick="dialog.close()">Cancel</button></div>'
 }else if(page==='delete'){
  body='<div class=songPage><h3>Remove this track?</h3><p>This removes the track from your library and playlists. Your original audio file and Wrapped history will stay on this PC.</p><div class=mini>'+cancel+'<button class=confirm id=confirmDelete>Remove</button></div></div>'
 }else if(page==='edit'){
  body='<form class=songPage id=trackEdit><h3>Edit track info</h3><label>Track title<input id=rename value="'+esc(t.name)+'" maxlength=240 dir=auto required></label><label>Artist<input id=artistEdit value="'+esc(t.artist)+'" dir=auto maxlength=160></label><p>Changes apply to your library only.</p><div class=mini><button type=submit>Save changes</button>'+cancel+'</div></form>'
 }else{
  body='<div class=songPage><h3>Playlists</h3>'+action('plus','createList('+id+')','New playlist')+
   '<div class="sheetRows scrollList">'+lists.map((l,i)=>'<button data-index="'+i+'" class="'+(l.ids.includes(id)?'selected':'')+'" aria-pressed="'+l.ids.includes(id)+'">'+icon('list')+'<span class=cut dir=auto>'+esc(l.name)+'</span><em class=end>'+icon(l.ids.includes(id)?'check':'plus')+'</em></button>').join('')+'</div><div class=mini><button id=backSheet>Done</button></div></div>'
 }
 dialog.innerHTML='<div id=songSheet><div class=songTop><img class=ambient alt="" src="'+art+'"><img class=artwork alt="" src="'+art+'"><div class=meta><b dir=auto title="'+esc(t.name)+'">'+esc(t.name)+'</b><span dir=auto>'+esc(t.artist)+'</span><small>'+esc(t.ext)+' &nbsp; &#183; &nbsp; '+time(t.duration)+' &nbsp; &#183; &nbsp; '+(t.file.size/1048576).toFixed(1)+' MB</small></div><button title="Close" class=dismiss onclick="dialog.close()">'+icon('close')+'</button></div>'+body+'</div>'
 if(!dialog.open)dialog.showModal()
 if($('#pickList'))$('#pickList').onclick=()=>menu(id,'lists')
 if($('#backSheet'))$('#backSheet').onclick=()=>menu(id)
 if($('#confirmDelete'))$('#confirmDelete').onclick=()=>{removeTrack(id);toast('Removed from library')}
 if($('#trackEdit'))$('#trackEdit').onsubmit=e=>{
  e.preventDefault();let name=$('#rename').value.trim();if(!name){$('#rename').focus();return}
  t.name=name;t.artist=$('#artistEdit').value.trim()||'Local files'
  persist(t);lastId=-1;dialog.close();render();toast('Track info saved')
 }
 dialog.querySelectorAll('[data-index]').forEach(el=>el.onclick=()=>{
  const l=lists[Number(el.dataset.index)],has=l.ids.includes(id)
  l.ids=has?l.ids.filter(n=>n!==id):[...l.ids,id];save();render()
  el.classList.toggle('selected',!has);el.setAttribute('aria-pressed',String(!has));el.querySelector('em').innerHTML=icon(has?'plus':'check')
 })
}
function sheetPlay(id){dialog.close();if(cur===get(id))toggle();else{let i=shown.findIndex(t=>t.id===id);if(i>=0)choose(i);else{order=tracks.map(t=>t.id);play(get(id))}}}
function sheetLike(id){heart(id);let b=dialog.querySelector('.mini button:nth-child(2)'),v=likes.includes(id);b.classList.toggle('liked',v);b.title=v?'Liked':'Like';b.querySelector('span').textContent=b.title}
function restartSong(id){dialog.close();resetPosition();play(get(id))}
function queueLast(id){dialog.close();order=order.filter(v=>v!==id);order.push(id);render();toast('Moved to end of queue')}

function change(id,i){let l=lists[i];l.ids=l.ids.includes(id)?l.ids.filter(v=>v!=id):[...l.ids,id];save();dialog.close();render()}
function enqueue(id){dialog.close();if(id===cur.id)return;order=order.filter(x=>x!=id);order.splice(order.indexOf(cur.id)+1,0,id);render();toast('Playing next')}
function removeTrack(id){if(thumbs.has(id)){URL.revokeObjectURL(thumbs.get(id));thumbs.delete(id)}dialog.close();if(db)db.transaction('tracks','readwrite').objectStore('tracks').delete(id);tracks=tracks.filter(t=>t.id!=id);for(let a of [likes,order,...lists.map(l=>l.ids)])if(a.includes(id))a.splice(a.indexOf(id),1);past=[];if(cur?.id==id){tickMeasure(true);audio.pause();audio.removeAttribute('src');audio.load();if(src)URL.revokeObjectURL(src);src=null;cur=tracks[0];order=tracks.map(t=>t.id)}save();render()}
async function addMusic(items,silent=false){
 let n=0
 for(let file of items){
 if(!silent&&items.length>12&&n%10===0)toast("Importing "+n+" / "+items.length)
 if(tracks.some(t=>t.file.name===file.name&&t.file.size===file.size))continue
 let a=new Audio(),url=URL.createObjectURL(file)
 let duration=await new Promise(ok=>{let timer=setTimeout(()=>ok(0),4500);a.onloadedmetadata=a.onerror=()=>{clearTimeout(timer);ok(a.duration)};a.preload='metadata';a.src=url})
 URL.revokeObjectURL(url);if(!duration||!isFinite(duration))continue
 let parts=file.name.replace(/\.[^.]+$/,'').split(' - '),artist=parts.length>1?parts.shift():'Local files'
 let tag=await tags(file);let t={file,artist,name:parts.join(' - '),...tag,ext:file.name.split('.').pop().toUpperCase(),duration,id:Math.max(Date.now(),(tracks[0]?.id||0)+1),cover:tracks.length%covers.length}
 tracks.unshift(t);order.push(t.id);cur??=t;persist(t);n++;if(n===1&&!silent)go(0)
 }
 if(silent)return; render();toast(n?n+' added':'No new playable files')
}
$('#create').innerHTML=icon('plus');$('#create').onclick=()=>createList();$('#add').onclick=()=>files.click();$('#featured').onclick=toggle;$('#fav').onclick=()=>heart(cur.id);$('#queue').onclick=()=>go(3);files.onchange=()=>{addMusic([...files.files]);files.value=''};query.oninput=render;document.ondragover=e=>e.preventDefault();document.ondrop=e=>{e.preventDefault();addMusic([...e.dataTransfer.files])}
document.onkeydown=e=>{if(dialog.open||e.target.matches('input,button:focus-visible'))return;if(e.code==='Space'){e.preventDefault();toggle()}}
const stage=$('#stage'),meter=$('#meter'),ctx=meter.getContext('2d')
let lastView=-1,lastId=-1,ac,analyser,data,raf,prevTime=0



for(let i=0;i<34;i++){let el=document.createElement('i');el.className='star';el.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*55+'%;animation-delay:-'+Math.random()*5+'s';$('#hero').append(el)}
function anim(el,frames,duration=480,delay=0){if(el)el.animate(frames,{duration,delay,fill:'backwards',easing:'cubic-bezier(.16,.84,.22,1)'})}
function enter(el,d){anim(el,[{opacity:el.id==='hero'?.55:0,transform:'translateY(17px)'},{opacity:1,transform:'none'}],470,d)}
function setupSound(){
 try{if(!ac){ac=new AudioContext();analyser=ac.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=.79;data=new Uint8Array(analyser.frequencyBinCount);soundChain()}if(ac.state==='suspended')ac.resume()}catch{}
}
function loop(){
 cancelAnimationFrame(raf);ctx.clearRect(0,0,1000,100)
 if(stage.hidden||document.hidden||audio.paused||!analyser)return
 function frame(t){
 if(t-prevTime>30){prevTime=t;analyser.getByteFrequencyData(data);ctx.clearRect(0,0,1000,100);ctx.fillStyle=getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#ddceff'
 for(let i=0;i<80;i++){let h=4+94*(data[Math.floor(2*Math.pow(350,Math.abs(i-39.5)/40))]/255)**2;ctx.beginPath();ctx.roundRect(i*12.5,(100-h)/2,7,h,4);ctx.fill()}}
 raf=requestAnimationFrame(frame)}
 raf=requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',loop)
function focusMode(){
 if(!cur)return files.click()
 if(stage.hidden){stage.hidden=false;enter(stage,0);anim($('#vinyl'),[{transform:'translateY(100px) rotate(-35deg) scale(.65)'},{transform:'none'}],750);loop()}
 else{stage.hidden=true;loop();enter($('main'),0)}
}
$('#expand').onclick=$('#closeStage').onclick=focusMode
$('.now').addEventListener('click',e=>{if(e.target.tagName==='IMG')focusMode()})
document.addEventListener('keydown',e=>{if(dialog.open||e.target.matches('input'))return;if(e.key==='Escape'&&!stage.hidden)focusMode();if(e.key.toLowerCase()==='f'&&!e.ctrlKey&&!e.altKey&&!e.metaKey)focusMode()})
function refresh(){
 decorate()
 document.body.classList.toggle('playing',!audio.paused)
 if(!cur)stage.hidden=true
 if(lastView!==view){lastView=view;enter($('#hero'),0);enter($('#heading'),30);document.querySelectorAll('.row:nth-child(-n+14)').forEach((el,i)=>enter(el,30+i*32))}
 if(lastId!==cur?.id){
 lastId=cur?.id;let cover=cur?.picture||covers[cur?.cover||0]
 $('#sky').style.backgroundImage='url('+cover+')';$('#disc').src=cover;$('#title').textContent=cur?.name||'';$('#singer').textContent=cur?.artist||''
 
 for(let el of document.querySelectorAll('#hero h1,#hero p,#title,#singer,.now .meta'))enter(el,30)
 for(let el of [$('.now img'),$('#vinyl')])anim(el,[{transform:'scale(.7) rotate(-17deg)',opacity:.1},{transform:'scale(1.05) rotate(3deg)',offset:.7},{transform:'none',opacity:1}],540)
 if('mediaSession' in navigator)navigator.mediaSession.metadata=cur?new MediaMetadata({title:cur.name,artist:cur.artist,artwork:[{src:cover,type:'image/jpeg'}]}):null
 }
 $('.now img').title='Now playing (F)'
 loop()
}
if('mediaSession' in navigator)for(let [k,f] of Object.entries({nexttrack:()=>next(),previoustrack:back,play:()=>cur&&play(cur),pause:()=>audio.pause()}))try{navigator.mediaSession.setActionHandler(k,f)}catch{}
document.addEventListener('dragover',()=>$('#drop').hidden=false)
document.addEventListener('dragleave',e=>{if(!e.relatedTarget)$('#drop').hidden=true})
document.addEventListener('drop',()=>{$('#drop').hidden=true;stage.hidden=true;loop()})


const libraryUI=$('#quick'),plate=$('#platter'),sticker=$('#sticker'),sideCount=$('#sideCount'),options=['Newest first','Title A-Z','Artist A-Z','Longest first']
const native=!!window.chrome?.webview,legacy=location.hash==='#legacy'
let tiled=false,mode=0,bands=[0,0,0,0,0],filters=[],headroom,homeKey='',lastPlaying=false,lastSort='',lastQueue=[],importing=false
const EQ={'Flat':[0,0,0,0,0],'Bass':[6,3,0,0,1],'Vocal':[-3,-1,4,3,0],'Bright':[-2,-1,1,3,5]}
try{let v=JSON.parse(localStorage.vpLayout||'{}');tiled=!!v.grid;mode=options[v.mode]?v.mode:0;if(v.bands?.length===5&&v.bands.every(x=>Number.isFinite(x)&&Math.abs(x)<=12))bands=v.bands}catch{}
function layoutSave(){try{localStorage.vpLayout=JSON.stringify({grid:tiled,mode,bands})}catch{}}
function sortTracks(){
 if(view===3&&!query.value.trim())return
 if(mode===1||mode===2){let field=mode===1?'name':'artist';shown.sort((a,b)=>a[field].localeCompare(b[field],undefined,{sensitivity:'base',numeric:true}))}
 if(mode===3)shown.sort((a,b)=>b.duration-a.duration)
}
function sortMenu(){
 popup('Sort tracks',options.map((name,i)=>btn(i===mode?'check':'sort','sortBy('+i+')',name,mode===i?'opt':'',name)).join(''))
}
function sortBy(n){dialog.close();mode=n;layoutSave();render()}
function tileToggle(){tiled=!tiled;layoutSave();render()}
const stamp='<svg viewBox="0 0 140 140"><defs><path id="ring" d="M70 70m-54 0a54 54 0 1 1 108 0a54 54 0 1 1 -108 0"/></defs><circle cx="70" cy="70" r="65" fill="none" stroke="#432258" opacity=".5"/><text font-size="9" font-weight="800" letter-spacing="2.1" fill="#341b54"><textPath href="#ring" textLength="337">VEXPLAYER &#8226; STEREO &#8226; 33 RPM &#8226; VEXPLAYER &#8226; STEREO &#8226; 33 RPM &#8226; </textPath></text><path d="M45 31H57L69 51 84 29H96L75 60H63Z" fill="#391355"/><g fill="#391355" text-anchor="middle" font-size="8" font-weight="800" letter-spacing="1"><text x="70" y="92">SIDE A</text><text x="70" y="103" font-size="6">V P   /   0 2</text></g></svg>'
const thumbs=new Map()
function cover(t){
 if(!t?.picture)return covers[t?.cover||0]
 if(!thumbs.has(t.id)){
  let raw=atob(t.picture.split(',')[1]),bytes=new Uint8Array(raw.length)
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
  thumbs.set(t.id,URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'})))
 }
 return thumbs.get(t.id)
}
function decorate(){
 let q=query.value.trim(),playing=!audio.paused
 syncThemeTitle()
 $('#hero small').innerHTML=cur?(playing?'<span class=eq><i></i><i></i><i></i></span> Now playing':'Ready to play'):'VEXPLAYER &nbsp; / &nbsp; LOCAL MUSIC'
 $('#hero h1').dir='auto';$('#hero p').dir='auto'
 $('#hero h1').title=cur?.name||''
 $('#hero h1').style.fontSize=cur?.name?.length>20?'clamp(28px,4cqw,52px)':''
 $('#toStage').hidden=!cur;plate.title=cur?'Now playing (F)':'Choose music'
 libraryUI.hidden=view!==0||!!q
 let quickKey=[likes.length,tracks.length,order.length].join('.')
 if(homeKey!==quickKey){
  homeKey=quickKey;sideCount.textContent=tracks.length+' track'+(tracks.length===1?'':'s')
  libraryUI.innerHTML=[['heart','Liked songs',2,likes.length],['library','Your library',1,tracks.length],['queue','Play queue',3,order.length]].map(([i,label,num,n])=>'<button onclick="go('+num+')"><div class=tile>'+icon(i)+'</div><div class=meta><b>'+label+'</b><span>'+n+' track'+(n===1?'':'s')+'</span></div>'+icon('right')+'</button>').join('')
 }
 if(lastId!==cur?.id){
  sticker.innerHTML=cur?'<img alt="" src="'+cover(cur)+'">':stamp
  let hue=[0,-95,65,112,-30,42][cur?.cover||0]
  $('#ribbon').style.filter='hue-rotate('+hue+'deg)'
  anim($('#record'),[{opacity:.4,transform:'rotate(-35deg) scale(.91)'},{opacity:1,transform:'none'}],730)
  anim(sticker,[{opacity:.3,scale:.5},{opacity:1,scale:1}],540)
 }
 if(lastPlaying!==playing){lastPlaying=playing;anim($('.round'),[{scale:.72},{scale:1.13,offset:.6},{scale:1}],420)}
 let rows=$('#rows')
 rows.classList.toggle('grid',!!shown.length&&tiled)
 if(shown.length){
  $('#heading').insertAdjacentHTML('beforeend','<div class=options>'+((view===3&&!q)?'':btn('sort','sortMenu()','Sort tracks','',options[mode]))+btn(tiled?'lines':'grid','tileToggle()',tiled?'List view':'Grid view')+'</div>')
  if(lastSort!==mode+'-'+tiled+'-'+q&&lastView===view)rows.querySelectorAll('.row:nth-child(-n+14)').forEach((el,i)=>enter(el,i*17))
 }else if(!q&&view<2){
  let empty=rows.querySelector('.empty');empty.classList.add('dropHere');empty.onclick=()=>files.click()
 }
 lastSort=mode+'-'+tiled+'-'+q
 $('#equal').classList.toggle('active',bands.some(n=>n!==0))
}
function soundChain(){
 if(!ac)return
 let last=ac.createMediaElementSource(audio)
 headroom=ac.createGain()
 last.connect(headroom);last=headroom
 filters=[60,250,1000,4000,12000].map((hz,i)=>{
  let f=ac.createBiquadFilter();f.type=i===0?'lowshelf':i===4?'highshelf':'peaking';f.frequency.value=hz;f.Q.value=1.05
  last.connect(f);last=f;return f
 })
 last.connect(analyser);analyser.connect(ac.destination);applyEQ()
}
function applyEQ(){
 if(headroom){headroom.gain.setTargetAtTime(10**(-Math.max(0,...bands)/20),ac.currentTime,.018);filters.forEach((f,i)=>f.gain.setTargetAtTime(bands[i],ac.currentTime,.018))}
 $('#equal').classList.toggle('active',bands.some(n=>n!==0))
}
function setBands(preset){bands=EQ[preset].slice();applyEQ();layoutSave();eqSync()}
function eqSync(){
 document.querySelectorAll('#bands input').forEach((e,i)=>{e.value=bands[i];e.style.setProperty('--v',(bands[i]+12)/24*100+'%');e.previousElementSibling.textContent=(bands[i]>0?'+':'')+bands[i]})
 document.querySelectorAll('#presets button').forEach(e=>e.classList.toggle('on',EQ[e.textContent].every((v,i)=>bands[i]===v)))
}
function equalizer(){
 popup('Equalizer','<div id=presets>'+Object.keys(EQ).map(p=>'<button>'+p+'</button>').join('')+'</div><div id=bands>'+['60','250','1k','4k','12k'].map(hz=>'<label><b></b><input type=range min=-12 max=12 step=1>'+hz+' Hz</label>').join('')+'</div>')
 dialog.lastElementChild.textContent='Done'
 document.querySelectorAll('#presets button').forEach(b=>b.onclick=()=>setBands(b.textContent))
 document.querySelectorAll('#bands input').forEach((el,i)=>el.oninput=()=>{bands[i]=Number(el.value);applyEQ();layoutSave();eqSync()})
 eqSync()
}
function help(){
 popup('Player tools','<div>'+[['Play or pause','Space'],['Now playing','F'],['Search music','Ctrl + K'],['Add tracks','Ctrl + O'],['Equalizer','Ctrl + E'],['Seek 5 seconds','&larr; &rarr;']].map(([n,k])=>'<div class=pair>'+n+'<kbd>'+k+'</kbd></div>').join('')+'</div><hr style="border:0;border-bottom:1px solid #fff2;margin:16px 0">'+btn('folder','chooseBackup()','Import a library','','Import library backup')+btn('up','backup()','Export library','','Export library backup'))
 dialog.lastElementChild.textContent='Close'
}
function chooseBackup(){dialog.close();$('#backupFile').click()}
async function backup(){
 if(!tracks.length){if(dialog.open)dialog.close();toast('No tracks to export');return}
 if(dialog.open)dialog.close()
 let data=tracks.map(t=>({name:t.name,artist:t.artist,id:t.id,filename:t.file.name,type:t.file.type,size:t.file.size}))
 let head=new TextEncoder().encode(JSON.stringify({version:2,tracks:data,likes,lists})),a=document.createElement('a')
 let url=URL.createObjectURL(new Blob(['VEXLIB02',String(head.length).padStart(10,'0'),head,...tracks.map(t=>t.file)],{type:'application/octet-stream'}))
 a.href=url;a.download='VexPlayer-Library.vexlib';a.click();setTimeout(()=>URL.revokeObjectURL(url),120000)
 toast('Backup prepared')
}
async function restore(f){
 if(!f||importing)return
 importing=true
 try{
  let h=await f.slice(0,18).text(),pos=18+Number(h.slice(8))
  if(h.slice(0,8)!=='VEXLIB02'||pos>16000000||!Number.isInteger(pos)||pos<=18)throw Error()
  let lib=JSON.parse(await f.slice(18,pos).text())
  if(!Array.isArray(lib.tracks)||!Array.isArray(lib.likes)||!Array.isArray(lib.lists)||!db)throw Error()
  let ids=new Map(),n=0
  for(let m of lib.tracks){
   if(!Number.isSafeInteger(m.size)||m.size<1||pos+m.size>f.size||typeof m.filename!=='string')throw Error()
   let file=new File([f.slice(pos,pos+m.size)],m.filename,{type:String(m.type||'')});pos+=m.size
   let t=tracks.find(t=>t.file.size===m.size&&t.file.name===m.filename)
   if(!t){let before=tracks.length;await addMusic([file],true);if(tracks.length===before)continue;t=tracks[0];if(typeof m.name==="string"&&typeof m.artist==="string"){t.name=m.name;t.artist=m.artist;persist(t)}n++}
   ids.set(m.id,t.id)
  }
  for(let id of lib.likes)if(ids.has(id)&&!likes.includes(ids.get(id)))likes.push(ids.get(id))
  for(let list of lib.lists){
   if(!list||typeof list.name!=='string'||!Array.isArray(list.ids))continue
   let restored=list.ids.filter(id=>ids.has(id)).map(id=>ids.get(id)),name=list.name.slice(0,60)
   if(!lists.some(l=>l.name===name&&l.ids.join()===restored.join()))lists.push({name,ids:restored})
  }
  save();go(0);toast(n+' tracks imported')
 }catch{toast('Could not read this library backup.')}finally{importing=false}
}
function legacyPrompt(){
 if(!legacy)return
 popup('Transfer your library','<p>Save your tracks, liked songs and playlists to a .vexlib file. Return to VexPlayer 2.0 and select ? then Import library backup.</p><button class="pill primary" onclick="backup()">Save library backup</button>')
}
async function tags(file){
 if(!/\.mp3$/i.test(file.name))return {}
 try{
  let buf=new Uint8Array(await file.slice(0,10).arrayBuffer())
  if(String.fromCharCode(...buf.slice(0,3))!=='ID3'||![3,4].includes(buf[3]))return {}
  let v=buf[3],number=(i,b)=>buf.slice(i,i+4).reduce((a,c)=>a*b+c,0),end=Math.min(number(6,128)+10,6*1024*1024),out={}
  buf=new Uint8Array(await file.slice(0,end).arrayBuffer())
  for(let i=10;i+10<=buf.length;){
   let id=String.fromCharCode(...buf.slice(i,i+4)),len=number(i+4,v===4?128:256)
   if(len<=0||i+10+len>buf.length)break
   let value=buf.subarray(i+10,i+10+len);i+=10+len
   if(id==='TIT2'||id==='TPE1'){
    let enc=['windows-1252','utf-16le','utf-16be','utf-8'][value[0]]||'utf-8'
    if(value[0]===1&&value[1]===254)enc='utf-16be'
    let s=new TextDecoder(enc).decode(value.slice(1,1025)).replace(/\0/g,' ').trim()
    if(s)out[id==='TIT2'?'name':'artist']=s
   }
   if(id==='APIC'&&!out.picture){
    let j=value.indexOf(0,1)+2,k=value[0]===0||value[0]===3?1:2
    if(j<3)continue
    for(;j<value.length;j+=k)if(value[j]===0&&(k===1||value[j+1]===0)){j+=k;break}
    if(value[j]!==255&&value[j]!==137&&value[j]!==82)continue
    try{
     let bmp=await createImageBitmap(new Blob([value.slice(j)]),{resizeWidth:420,resizeQuality:'high'})
     let cn=document.createElement('canvas'),g=cn.getContext('2d');cn.width=cn.height=420
     let m=Math.max(420/bmp.width,420/bmp.height)
     g.drawImage(bmp,(420-bmp.width*m)/2,(420-bmp.height*m)/2,bmp.width*m,bmp.height*m);bmp.close()
     out.picture=cn.toDataURL('image/jpeg',.9)
    }catch{}
   }
  }
  return out
 }catch{return {}}
}
$('#equal').onclick=equalizer;$('#shortcuts').onclick=help
$('#toStage').onclick=plate.onclick=focusMode
$('#folderAdd').onclick=()=>$('#folder').click()
$('#folder').onchange=e=>{let v=[...e.target.files].filter(f=>/\.(mp3|wav|flac|ogg|aac|m4a|opus|webm|oga)$/i.test(f.name));e.target.value='';addMusic(v)}
$('#backupFile').onchange=e=>{restore(e.target.files[0]);e.target.value=''}
seek.onpointermove=e=>{let a=seek.getBoundingClientRect();let hint=$('#seekTime');hint.textContent=time(Math.round((cur?.duration||0)*Math.min(1,Math.max(0,(e.clientX-a.left)/a.width))));hint.style.left=(e.clientX-$('footer').getBoundingClientRect().left)+'px';hint.hidden=!cur}
seek.onpointerleave=()=>$('#seekTime').hidden=true
document.addEventListener('keydown',e=>{
 if(dialog.open)return
 if(e.ctrlKey&&['k','e','o'].includes(e.key.toLowerCase())){e.preventDefault();let k=e.key.toLowerCase();if(k==='k'){if(!stage.hidden)focusMode();query.focus();query.select()}else if(k==='e')equalizer();else files.click();return}
 if(e.target.matches('input'))return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){if(src){e.preventDefault();tickMeasure(true);audio.currentTime=Math.max(0,Math.min(audio.duration||0,audio.currentTime+(e.key==='ArrowRight'?5:-5)))}}
})
document.addEventListener('pointerdown',e=>{
 let button=e.target.closest('button')
 if(button&&button!==plate)anim(button,[{scale:1},{scale:.92,offset:.3},{scale:1}],280)
})
dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})

const recap=$('#wrapped'),prefix='VexDay2/',monthNames=['Farvardin','Ordibehesht','Khordad','Tir','Mordad','Shahrivar','Mehr','Aban','Azar','Dey','Bahman','Esfand']
let measure=null,calendar='gregory',wrappedMonth='',statError=false
try{if(localStorage.vexCalendar==='persian')calendar='persian'}catch{}
const jalali=new Intl.DateTimeFormat('en-US-u-ca-persian',{year:'numeric',month:'numeric',day:'numeric'})
function dateKey(d,cal='gregory'){
 let y=d.getFullYear(),m=d.getMonth()+1,n=d.getDate()
 if(cal==='persian'){let v=Object.fromEntries(jalali.formatToParts(d).map(p=>[p.type,p.value]));y=v.year;m=v.month;n=v.day}
 return [y,('0'+m).slice(-2),('0'+n).slice(-2)].join('-')
}
function addSession(track,end,ms){
 if(!track||!Number.isFinite(ms)||ms<1)return
 ms=Math.round(ms)
 while(ms>0){
  let dt=new Date(end-1),start=new Date(dt.getFullYear(),dt.getMonth(),dt.getDate()).getTime(),amount=Math.min(ms,end-start)
  if(amount<=0)return
  let key=prefix+dateKey(dt)+'/'+track.id
  try{
   let row=JSON.parse(localStorage.getItem(key)||'null')||{name:track.name,artist:track.artist,cover:track.cover,ms:0}
   row.ms+=amount;localStorage.setItem(key,JSON.stringify(row))
  }catch{if(!statError)toast('History storage unavailable');statError=true;return}
  ms-=amount;end-=amount
 }
}
function beginMeasure(){
 measure=cur&&!audio.paused&&!audio.seeking&&src?{track:cur,t:audio.currentTime,clock:performance.now(),silent:audio.muted||audio.volume===0}:null
}
function tickMeasure(stop=false){
 let m=measure
 if(m&&m.track===cur&&!audio.seeking&&!m.silent){
  let heard=(audio.currentTime-m.t)*1000,wall=performance.now()-m.clock
  if(heard>0&&heard<=wall+120)addSession(m.track,Date.now(),Math.min(heard,wall+10))
 }
 if(stop)measure=null;else if(m)beginMeasure()
}
audio.addEventListener('playing',beginMeasure)
for(let type of ['waiting','pause','ended','emptied'])audio.addEventListener(type,()=>tickMeasure(true))
audio.addEventListener('timeupdate',()=>tickMeasure())
audio.addEventListener('seeking',()=>measure=null)
audio.addEventListener('seeked',beginMeasure)
audio.addEventListener('volumechange',()=>tickMeasure())
window.addEventListener('pagehide',()=>tickMeasure(true))
function stats(){
 let months=new Map()
 try{
  for(let key of Object.keys(localStorage)){
   if(!key.startsWith(prefix))continue
   let [day,id]=key.slice(prefix.length).split('/'),r=JSON.parse(localStorage.getItem(key))
   if(!(r.ms>0))continue
   let d=new Date(day+'T12:00:00'),date=dateKey(d,calendar),month=date.slice(0,7)
   if(!months.has(month))months.set(month,{tracks:new Map(),artists:new Map(),total:0,days:{},date:d})
   let m=months.get(month),a=r.artist.trim(),dayNo=Number(date.slice(-2))
   m.total+=r.ms;m.days[dayNo]=(m.days[dayNo]||0)+r.ms
   let known=get(Number(id));if(known)a=known.artist;let t=m.tracks.get(id)||{id:Number(id),name:known?.name||r.name,artist:a,cover:r.cover,ms:0}
   t.ms+=r.ms;m.tracks.set(id,t)
   if(a&&a!=='Local files'&&a!=='Telegram'){
    let k=a.toLowerCase(),artist=m.artists.get(k)||{name:a,ms:0};artist.ms+=r.ms;m.artists.set(k,artist)
   }
  }
 }catch{statError=true}
 return months
}
function monthLabel(k){
 let [y,m]=k.split('-').map(Number)
 return calendar==='persian'?monthNames[m-1]+' '+y:new Date(y,m-1,1).toLocaleDateString('en-US',{month:'long',year:'numeric'})
}
function durationLabel(ms){
 let n=Math.floor(ms/1000);return ms<1000&&ms>0?'&lt;1s':(n>=60?Math.floor(n/60)+'m ':'')+(n%60)+'s'
}
function topRows(map,artist=false){
 let entries=[...map.values()].sort((a,b)=>b.ms-a.ms).slice(0,5)
 if(!entries.length)return '<p>Artist names appear here when available in tags or filenames.</p>'
 return entries.map((t,i)=>'<div class=rank style="animation-delay:'+i*45+'ms"><em>'+(i+1)+'</em>'+(artist?'':'<img alt="" src="'+cover(get(t.id)||t)+'">')+'<div class=meta><b dir=auto title="'+esc(t.name)+'">'+esc(t.name)+'</b>'+(artist?'':'<span dir=auto>'+esc(t.artist)+'</span>')+'<i style="width:'+Math.max(1,100*t.ms/entries[0].ms)+'%"></i></div><time>'+durationLabel(t.ms)+'</time></div>').join('')
}
function showMonth(key){
 tickMeasure()
 let all=stats(),now=dateKey(new Date(),calendar).slice(0,7)
 let choices=[...new Set([now,...all.keys()])].sort().reverse()
 wrappedMonth=choices.includes(key)?key:now
 let m=all.get(wrappedMonth),total=m?.total||0,days=Object.keys(m?.days||{}).length
 let dates=choices.map(k=>'<option value="'+k+'" '+(k===wrappedMonth?'selected':'')+'>'+monthLabel(k)+'</option>').join('')
 let swirl='<svg viewBox="0 0 300 300" fill="none">'+Array.from({length:42},(_,i)=>'<ellipse cx="150" cy="111" rx="66" ry="97" transform="rotate('+i*360/42+' 150 150)" stroke="'+(i%2?'#f8c5fe':'#fff')+'" stroke-opacity=".6" stroke-width="1.5"/>').join('')+'</svg>'
 let body='<div id=wrapHead><div>'+recap.querySelector('svg').outerHTML+'<strong>Wrapped</strong></div><div><select id=whichCal aria-label="Calendar"><option value=gregory>Gregorian</option><option value=persian>Jalali</option></select><select id=whichMonth aria-label="Month">'+dates+'</select><button title="Close Wrapped" onclick="dialog.close()">'+icon('close')+'</button></div></div><div id=wrapBody><section id=wrapHero>'+swirl+'<small>'+monthLabel(wrappedMonth)+(wrappedMonth===now?' &nbsp; / &nbsp; SO FAR':'')+'</small><h3><b id=minutes>0</b> <span>minutes</span></h3><div class=score><b>'+durationLabel(total)+'</b><span>'+(m?.tracks.size||0)+' tracks</span><span>'+days+' active days</span></div></section>'
 if(m){
  let d=new Date(m.date);d.setDate(d.getDate()-Number(dateKey(d,calendar).slice(-2))+1)
  let bars='',i=0,max=Math.max(...Object.values(m.days))
  while(dateKey(d,calendar).startsWith(wrappedMonth)&&i<31){
   i++;let ms=m.days[i]||0
   bars+='<i title="Day '+i+' &#183; '+durationLabel(ms)+'" style="height:'+100*ms/max+'%;opacity:'+(ms?1:.17)+';animation-delay:'+i*10+'ms"></i>';d.setDate(d.getDate()+1)
  }
  body+='<div class=toplists><div><h4>Top tracks</h4>'+topRows(m.tracks)+'</div><div><h4>Top artists</h4>'+topRows(m.artists,true)+'</div></div><h4>Daily listening</h4><div id=calendarBars>'+bars+'</div><div class=ends><span>1</span><span>'+i+'</span></div><p>Ranked by listening time on this PC. Pauses, skips and player mute are excluded.</p>'
 }else body+='<h4>Your month starts with a song</h4><p>Play a track to start your listening history. Earlier versions did not record play time.</p>'
 if(statError)body+='<p>History storage is unavailable or incomplete.</p>'
 popup('Monthly Wrapped',body+'</div>')
 $('#whichCal').value=calendar
 $('#whichCal').onchange=e=>{calendar=e.target.value;try{localStorage.vexCalendar=calendar}catch{}showMonth()}
 $('#whichMonth').onchange=e=>showMonth(e.target.value)
 let target=$('#minutes'),start=performance.now(),minutes=total/60000
 function count(t){if(!target.isConnected)return;let f=Math.min(1,Math.max(0,(t-start)/720));target.textContent=minutes>0&&minutes<.1?'<0.1':Number((minutes*(1-(1-f)**3)).toFixed(1)).toLocaleString('en-US');if(f<1)requestAnimationFrame(count)}
 requestAnimationFrame(count)
 if(wrappedMonth!==now)try{localStorage['seenWrap/'+calendar+'/'+wrappedMonth]='1'}catch{}
 markWrapped()
}
function markWrapped(){
 let now=dateKey(new Date(),calendar).slice(0,7),prev=[...stats().keys()].sort().reverse().find(k=>k<now)
 try{recap.classList.toggle('new',!!prev&&!localStorage['seenWrap/'+calendar+'/'+prev])}catch{}
 recap.onclick=()=>showMonth(recap.classList.contains('new')?prev:null)
}
markWrapped()
setInterval(()=>{if(!document.hidden){let k=dateKey(new Date(),calendar).slice(0,7);if(k!==markWrapped.last){markWrapped.last=k;markWrapped()}}},60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)markWrapped()})

const context=$('#context')
let contextReturn=null
function closeContext(restore=false){
 if(context.hidden)return
 context.hidden=true
 if(restore&&contextReturn?.isConnected)contextReturn.focus({preventScroll:true})
 contextReturn=null
}
function contextAction(fn){closeContext();fn()}
function openContext(event,keyboard=false){
 if(dialog.open){if(!event.target.closest('input,textarea,[contenteditable]'))event.preventDefault();return}
 const target=event.target
 let row=target.closest('.row[data-track]'),track=row?get(Number(row.dataset.track)):target.closest('.now,#platter,#vinyl')?cur:null
 if(target.closest('input,textarea,[contenteditable]'))return
 event.preventDefault()
 contextReturn=target.closest('button')||document.activeElement
 let actions=[]
 function act(i,label,fn,cl=''){actions.push({i,label,fn,cl})}
 const selected=track&&cur===track
 if(track){
  act(selected&&!audio.paused?'pause':'play',selected&&!audio.paused?'Pause':'Play now',()=>sheetPlay(track.id))
  if(selected)act('replay','Restart track',()=>restartSong(track.id))
  else{act('queue','Play next',()=>enqueue(track.id));act('append','Add to end of queue',()=>queueLast(track.id))}
  act('heart',likes.includes(track.id)?'Remove like':'Like track',()=>heart(track.id),likes.includes(track.id)?'liked':'')
  act('list','Playlists',()=>menu(track.id,'lists'))
  act('plus','New playlist',()=>createList(track.id))
  act('edit','Edit track info',()=>menu(track.id,'edit'))
  act('more2','Track options',()=>menu(track.id))
  act('bin','Remove from library',()=>menu(track.id,'delete'),'danger')
 }else{
  act('plus','Add music',()=>files.click())
  act('folder','Add folder',()=>$('#folder').click())
  act('list','New playlist',()=>createList())
  if(shown.length)act('sort','Sort tracks',sortMenu)
  act('eq','Equalizer',equalizer)
  act('clock','Monthly Wrapped',()=>showMonth());act('help','Appearance',themes)
 }
 context.innerHTML=(track?'<div class=ctxHead><img alt="" src="'+cover(track)+'"><div class=meta><b dir=auto>'+esc(track.name)+'</b><span dir=auto>'+esc(track.artist)+'</span></div></div>':'')+actions.map((a,i)=>(a.cl==='danger'?'<hr>':'')+'<button role=menuitem data-action="'+i+'" class="'+a.cl+'">'+icon(a.i)+'<span>'+esc(a.label)+'</span></button>').join('')
 context.querySelectorAll('button').forEach(button=>button.onclick=()=>contextAction(actions[Number(button.dataset.action)].fn))
 context.hidden=false;context.style.left='0px';context.style.top='0px'
 let rect=context.getBoundingClientRect(),at=keyboard?target.getBoundingClientRect():null
 let x=keyboard?at.left:event.clientX,y=keyboard?at.bottom:event.clientY
 context.style.left=Math.max(8,Math.min(x,innerWidth-context.offsetWidth-8))+'px'
 context.style.top=Math.max(8,Math.min(y,innerHeight-context.offsetHeight-8))+'px'
 if(keyboard)context.querySelector('button').focus({preventScroll:true})
}
document.addEventListener('contextmenu',e=>{openContext(e)},true)
document.addEventListener('pointerdown',e=>{if(!context.contains(e.target))closeContext()},true)
document.addEventListener('wheel',e=>{if(!context.contains(e.target))closeContext()},true)
document.addEventListener('scroll',e=>{if(!context.contains(e.target))closeContext()},true)
window.addEventListener('resize',()=>closeContext())
window.addEventListener('blur',()=>closeContext())
document.addEventListener('keydown',e=>{
 if(e.key==='ContextMenu'||e.shiftKey&&e.key==='F10'){openContext(e,true);return}
 if(context.hidden)return
 if(e.key==='Escape'||e.key==='Tab'){closeContext(e.key==='Escape');if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation()}return}
 if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
  e.preventDefault();e.stopImmediatePropagation()
  let buttons=[...context.querySelectorAll('button')],at=buttons.indexOf(document.activeElement)
  buttons[e.key==='Home'?0:e.key==='End'?buttons.length-1:e.key==='ArrowDown'?(at+1)%buttons.length:(at<0?buttons.length-1:(at+buttons.length-1)%buttons.length)].focus({preventScroll:true})
 }
},true)


const palettes=[
 {id:'dark',name:'Dark',desc:'Classic black and violet',base:'#101017',side:'#24232c',accent:'#bd9cff'},
 {id:'black',name:'Pure Black',desc:'True black with silver accents',base:'#000000',side:'#101010',accent:'#eeeeee'},
 {id:'purple',name:'Midnight Purple',desc:'Deep plum and luminous pink',base:'#150b25',side:'#352049',accent:'#d57af4'},
 {id:'arctic',name:'Arctic Light',desc:'Frosted white and ocean blue',base:'#f8faff',side:'#dce7f3',accent:'#347bc0'}]
const themeButton=$('#themeSelect')
let chosenTheme='dark'
try{let stored=localStorage.vexTheme;if(palettes.some(x=>x.id===stored))chosenTheme=stored}catch{}
if(native&&location.hash==='#self-test-black')chosenTheme='black'
function syncThemeTitle(){
 document.title=native?'VP2|'+Number(!audio.paused)+'|'+chosenTheme+'|'+(cur?cur.name+(cur.artist==='Local files'?'':'   /   '+cur.artist):'Local music'):cur?cur.name+' - VexPlayer':'VexPlayer'
}
function applyTheme(id){
 if(!palettes.some(p=>p.id===id))return
 chosenTheme=id;document.documentElement.dataset.theme=id
 themeButton.title='Theme: '+palettes.find(p=>p.id===id).name
 try{localStorage.vexTheme=id}catch{}
 if($('#themePicker'))for(let item of dialog.querySelectorAll('.themeItem')){
  let selected=item.dataset.theme===id
  item.classList.toggle('chosen',selected);item.setAttribute('aria-pressed',String(selected));item.querySelector('i').innerHTML=selected?icon('check'):''
 }
 syncThemeTitle()
}
function themes(){
 let body='<div id=themePicker><div class=themeHead><h3>Appearance</h3><button title="Close appearance" onclick="dialog.close()">'+icon('close')+'</button></div>'+palettes.map(p=>'<button class=themeItem data-theme="'+p.id+'" aria-pressed="false"><div class=themeSample style="--sampleBase:'+p.base+';--sampleSide:'+p.side+';--sampleAccent:'+p.accent+'"><div></div><div></div><div></div></div><div class=meta><b>'+p.name+'</b><span>'+p.desc+'</span></div><i></i></button>').join('')+'</div>'
 popup('Appearance',body)
 dialog.querySelectorAll('.themeItem').forEach(el=>el.onclick=()=>applyTheme(el.dataset.theme))
 applyTheme(chosenTheme)
}
themeButton.onclick=themes
document.documentElement.dataset.theme=chosenTheme
themeButton.title='Theme: '+palettes.find(p=>p.id===chosenTheme).name

;(()=>{
 const tip=document.createElement('div');tip.className='vex-tip';tip.id='vex-tooltip';tip.setAttribute('role','tooltip');tip.hidden=true;tip.setAttribute('popover','manual');document.body.append(tip)
 let target=null,timer=0,mode='',previousDescription=null
 function dismiss(){clearTimeout(timer);if(target&&target.getAttribute('aria-describedby')==='vex-tooltip'){if(previousDescription!==null)target.setAttribute('aria-describedby',previousDescription);else target.removeAttribute('aria-describedby')}target=null;mode='';if(tip.matches(':popover-open'))tip.hidePopover();tip.hidden=true}
 function position(){if(!target||!target.isConnected||target.getClientRects().length===0){dismiss();return}const r=target.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+(r.width-w)/2))+'px';tip.style.top=Math.max(8,Math.min(innerHeight-h-8,r.top>=h+10?r.top-h-8:r.bottom+8))+'px'}
 function takeTitle(el){if(!el.hasAttribute('title'))return;const val=el.getAttribute('title');el.removeAttribute('title');if(val)el.dataset.vexTip=val;else delete el.dataset.vexTip;if(val&&el.matches('button,input,[role=button]')&&!el.textContent.trim()){if(!el.hasAttribute('aria-label')||el.hasAttribute('data-vex-auto-label')){el.setAttribute('aria-label',val);el.setAttribute('data-vex-auto-label','')}}if(target===el&&!tip.hidden){if(!val)dismiss();else{tip.textContent=val;position()}}}
 function scan(root){if(root.nodeType!==1)return;takeTitle(root);root.querySelectorAll('[title]').forEach(takeTitle);root.querySelectorAll('select').forEach(enhance);if(root.matches('select'))enhance(root)}
 function arm(el,via){if(!el||!el.dataset.vexTip||el.matches(':disabled')){dismiss();return}if(target===el&&mode===via)return;dismiss();target=el;mode=via;timer=setTimeout(()=>{if(!target?.isConnected)return dismiss();tip.textContent=target.dataset.vexTip;previousDescription=target.getAttribute('aria-describedby');target.setAttribute('aria-describedby','vex-tooltip');(target.closest("dialog")||document.body).append(tip);tip.hidden=false;tip.showPopover();position()},via==='focus'?330:430)}
 document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const el=e.target.closest?.('[data-vex-tip]');if(el)arm(el,'pointer');else if(mode==='pointer')dismiss()})
 document.addEventListener('pointerout',e=>{if(mode==='pointer'&&target&&!target.contains(e.relatedTarget))dismiss()})
 document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))arm(e.target.closest('[data-vex-tip]'),'focus')})
 document.addEventListener('focusout',e=>{if(mode==='focus')dismiss()})
 for(const type of ['pointerdown','contextmenu','scroll','wheel'])document.addEventListener(type,dismiss,true)
 window.addEventListener('resize',dismiss);window.addEventListener('blur',dismiss)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss()},true)
 const menu=document.createElement('div');menu.className='vex-options';menu.hidden=true;menu.setAttribute('popover','manual');menu.setAttribute('role','listbox');menu.id='vex-select-options';document.body.append(menu)
 let active=null
 function closeSelect(restore=false){if(!active)return;const btn=active.nextElementSibling;active=null;if(menu.matches(':popover-open'))menu.hidePopover();menu.hidden=true;btn.setAttribute('aria-expanded','false');if(restore&&btn.isConnected)btn.focus({preventScroll:true})}
 function openSelect(s,keyboard=false){dismiss();if(active===s){closeSelect(true);return}closeSelect();active=s;const btn=s.nextElementSibling;btn.setAttribute('aria-expanded','true');menu.setAttribute('aria-label',s.getAttribute('aria-label')||'Options');menu.replaceChildren()
  for(const [i,o] of Array.from(s.options).entries()){const item=document.createElement('button');item.type='button';item.setAttribute('role','option');item.setAttribute('aria-selected',String(i===s.selectedIndex));item.disabled=o.disabled;item.textContent=o.text;if(i===s.selectedIndex)item.insertAdjacentHTML('beforeend',icon('check'));item.onclick=()=>{s.selectedIndex=i;closeSelect(true);update(s);s.dispatchEvent(new Event('change',{bubbles:true}))};menu.append(item)}
  (s.closest("dialog")||document.body).append(menu);menu.hidden=false;menu.showPopover();const r=btn.getBoundingClientRect();menu.style.minWidth=Math.max(120,r.width)+'px';const w=menu.offsetWidth,h=menu.offsetHeight;menu.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';menu.style.top=Math.max(8,Math.min(innerHeight-h-8,r.bottom+h+8<=innerHeight?r.bottom+6:r.top-h-6))+'px';if(keyboard)(menu.querySelector('[aria-selected=true]:not(:disabled)')||menu.querySelector('button:not(:disabled)'))?.focus()
 }
 function update(s){const x=s.nextElementSibling?.querySelector('span');if(x){const text=s.selectedOptions[0]?.text||'Select';if(x.textContent!==text)x.textContent=text}}
 function enhance(s){if(s.closest('.vex-select')||s.multiple||s.size>1)return;const wrap=document.createElement('span');wrap.className='vex-select';s.before(wrap);wrap.append(s);const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',s.getAttribute('aria-label')||'Select option');b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls',menu.id);b.innerHTML='<span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>';wrap.append(b);update(s);s.addEventListener('change',()=>update(s));b.onclick=e=>openSelect(s,e.detail===0);b.addEventListener('keydown',e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();e.stopPropagation();openSelect(s,true)}})}
 document.addEventListener('pointerdown',e=>{if(active&&!menu.contains(e.target)&&!active.parentElement.contains(e.target))closeSelect()},true)
 document.addEventListener('keydown',e=>{if(!active)return;if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeSelect(true)}else if(e.key==='Tab'){closeSelect()}else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();const items=Array.from(menu.querySelectorAll('button:not(:disabled)'));let i=items.indexOf(document.activeElement);items[e.key==='Home'?0:e.key==='End'?items.length-1:e.key==='ArrowDown'?(i+1)%items.length:(i<0?items.length-1:(i-1+items.length)%items.length)]?.focus()}},true)
 window.addEventListener('resize',()=>closeSelect());window.addEventListener('blur',()=>closeSelect())
 dialog.addEventListener('close',()=>{closeSelect();dismiss()});document.addEventListener('invalid',e=>{e.preventDefault();const field=e.target;field.setAttribute('aria-invalid','true');field.dataset.vexTip=field.validity.valueMissing?'Please enter a value.':'Please check this field.';field.focus();arm(field,'focus');field.addEventListener('input',()=>{field.removeAttribute('aria-invalid');delete field.dataset.vexTip;dismiss()},{once:true})},true)
 const observer=new MutationObserver(records=>{for(const m of records){if(m.type==='attributes'){if(m.attributeName==='title')takeTitle(m.target)}else for(const n of m.addedNodes)scan(n)}if(target&&!target.isConnected)dismiss();if(active&&!active.isConnected)closeSelect();document.querySelectorAll('.vex-select>select').forEach(update)})
 scan(document.body);observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['title']})
})()





render();start()
