const v=$('#view'),nav=$('nav'),dlg=$('dialog'),routes=['home','eddie','museum','wisdom','history','rock','letter','isekai'],names=['Home','Eddie.exe','Zoro Museum','Wisdom','History','ONE OK ROCK','For You ♥','Isekai']
const captions=['Off duty','The landlord','A formal portrait','Do not disturb','Tiny bear','Reserved seating','Another meeting?','Looking expensive','Desk supervisor','Floor inspector','Your move','Solar powered','Window shopping','The final boss']
const art=['Emerald moon','Golden hour','Stillness','The goggles','Three swords','A small smirk','Clear skies','Dressed to kill','Nothing happened','A worthy opponent','In ink','Wanted','The raised eyebrow']
function photo(type,i){let e=type==='e',titles=e?captions:art
dlg.innerHTML='<img src="'+type+i+(e?'.jpg':'.webp')+'" alt="'+titles[i]+'"><h3>'+titles[i]+'</h3>'+(e?'':'<p>'+plaques[i]+'</p>')+'<div class=row>'+btn('←','step(-1)')+btn('Close','dlg.close()')+btn('→','step(1)')+'</div>'
window.step=d=>photo(type,(i+d+titles.length)%titles.length)
if(!dlg.open)dlg.showModal()}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
function route(){
 $("#burst").replaceChildren();
dlg.close();let i=routes.indexOf(location.hash.slice(1));locked=i<0
nav.hidden=v.hidden=locked;document.body.className=locked?'':'inside'
if(locked){warning();return}
nav.innerHTML='<a href="./">♥ Dana.exe</a>'+[0,1,2,7,3,4,5,6].map(j=>'<a class="'+(i===j?'active':'')+'" href="#'+routes[j]+'">'+names[j]+'</a>').join('')
v.className=routes[i];document.title=names[i]+' · Birthday.exe';scrollTo(0,0)
if(i===0)profile()
if(i===1)v.innerHTML='<b>★ LEGENDARY FAMILIAR ★</b><h1>Eddie joined your party!</h1><p>Dear Dana, thank you for the free housing and the food. My contribution to combat remains zero.<br>Love, Eddie, your legal owner.</p><progress max=10 value='+pets+' aria-label="Affection"></progress><p id=mood>Affection · '+pets*10+'%</p><div class=row>'+btn('Eddie explosion','explode()','pink')+btn('Pet Eddie ♥','pet(this)')+'</div><div class=album>'+captions.map((s,j)=>'<button onclick="photo(&quot;e&quot;,'+j+')"><img loading=lazy src=e'+j+'.jpg alt="Eddie">'+s+'</button>').join('')+'</div>'
if(i===2)gallery()
if(i===3)wisdom(0);if(i===4)archivePage(0);if(i===5)quest();if(i===6)letter();if(i===7)isekai()
}
let pets=0
function pet(){pets=(pets+1)%11;$('#view progress').value=pets;$('#mood').textContent=pets===10?'100% ♥ Feed me now, Dana.':pets?'Affection · '+pets*10+'%':'He ate. Affection reset to zero.';if(pets===10)explode()}
function wishNow(){$('#wish').textContent='Wish received. Eddie will review it after his nap.';$('#wishBtn').remove();explode()}
page=(title,html)=>{v.innerHTML='<div class=center><b>'+title+'</b>'+html+'</div>';scrollTo(0,0)}
letterPage=()=>location.hash='letter'
window.onhashchange=route
let yaw,x,z,f,drag,held
function gallery(){
x=0;z=400;yaw=0;held=null
v.innerHTML='<div id=lens><div id=world><div class=floor></div>'+[[2,9,0],[7,6,3],[4,8,10,11],[12,1,5]].map((list,j)=>'<div class=wall style="transform:rotateY('+(-90*j)+'deg) translateZ(-1200px)">'+list.map(i=>'<div><button onclick="photo(&quot;z&quot;,'+i+')"><img src=z'+i+'.webp alt="'+art[i]+'"></button><span>'+art[i]+'</span></div>').join('')+'</div>').join('')+'</div></div><div class=hud>Dana’s National Museum of Roronoa Zoro</div><div class=pad>Drag to look · Tap a frame · WASD to walk<br>'+['↶','←','↑','↓','→','↷'].map((s,i)=>'<button data-dir='+i+'>'+s+'</button>').join('')+btn('Reset','gallery()')+'</div>'
const lens=$('#lens')
lens.onpointerdown=e=>{drag=[e.clientX,yaw];let origin=drag;if(!e.target.closest('button'))lens.setPointerCapture(e.pointerId)}
lens.onpointermove=e=>{if(drag&&e.buttons) {yaw=drag[1]+(drag[0]-e.clientX)*.004;paint()}}
lens.onclick=e=>{}
lens.addEventListener('click',e=>{if(drag&&Math.abs(drag[0]-e.clientX)>6)e.stopPropagation()},true)
lens.onpointercancel=()=>drag=null
lens.onpointerup=()=>setTimeout(()=>drag=null,0)
document.querySelectorAll('[data-dir]').forEach(b=>b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);held=+b.dataset.dir;move(held)})
paint()}
function paint(){if(!$('#lens'))return
f=Math.min(v.clientHeight*.96,v.clientWidth*.87);$('#lens').style.perspective=f+'px'
$('#world').style.transform='translateZ('+f+'px) rotateY('+yaw+'rad) translate3d('+(-x)+'px,0,'+(-z)+'px)'}
function move(i){if(!$('#lens')||dlg.open)return
let a=[0,-42,0,0,42,0][i],b=[0,0,42,-42,0,0][i]
yaw+=i===0?-.08:i===5?.08:0
let clamp=t=>Math.max(-940,Math.min(940,t))
x=clamp(x+a*Math.cos(yaw)+b*Math.sin(yaw));z=clamp(z+a*Math.sin(yaw)-b*Math.cos(yaw));paint()}
window.onpointerup=window.onpointercancel=()=>held=null
setInterval(()=>{if(held!=null)move(held)},40)
window.onresize=paint
onkeydown=e=>{if(dlg.open){if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);return}
let i=['arrowleft','a','w','s','d','arrowright','arrowup','arrowdown'].indexOf(e.key.toLowerCase());if(i>=0&&$('#lens')){e.preventDefault();move(i>5?i-4:i)}}

const originals = [5,2,1,7,12,6,4,3,8,9,10,11,13,0].map(id=>{
  const img=new Image()
  img.src='e'+id+'.jpg'
  return img
})
const warningPage = (title,html)=>{
  $('#titlebar').textContent=title
  $('article').innerHTML=html
}
const renderSection=page
page=(...args)=>(locked?warningPage:renderSection)(...args)
let entering=false
function openIt(){
 if(entering)return
 entering=true
 boot()
}

function explode(intro=false){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const layer=$('#burst'),scene=document.createElement('div')
 scene.className='reveal'
 layer.replaceChildren(scene)
 const size=Math.min(innerWidth*.205,innerHeight*.21,155)
 const pose=(x,y,angle,scale,opacity=1)=>({transform:'translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) rotate('+angle+'deg) scale('+scale+')',opacity})
 originals.forEach((source,i)=>{
  const card=source.cloneNode(),a=i*2.4-.6,dx=Math.cos(a),dy=Math.sin(a)
  const x=dx*innerWidth*.39,y=dy*innerHeight*.38,r=dx*(i%2?24:-23)
  card.alt='';card.style.width=size*(.79+.1*(i%4))+'px'
  scene.append(card)
  card.animate([
   {...pose(0,0,0,.12,0),easing:'ease-out'},
   {...pose(.27*x,.27*y-26,r*.24,.89),offset:.10,easing:'cubic-bezier(.15,.68,.32,1)'},
   {...pose(x,y-25,r,1.04),offset:.41,easing:'ease-in-out'},
   {...pose(x*1.05,y,r*1.15,1),offset:.59,easing:'cubic-bezier(.5,0,.9,.55)'},
   pose(dx*innerWidth*.83,dy*innerHeight*.85+innerHeight*.09,r*2.8,.78,0)
  ],{duration:1430+i%3*80,delay:28*i,fill:'both'})
 })
 if(intro)document.querySelectorAll('.home img,.home h1,.home .hero b,.home .row').forEach((el,i)=>el.animate([{opacity:0,translate:'0 22px',scale:'.92'},{opacity:1,translate:'0 0',scale:'1'}],{duration:550,delay:220+i*110,easing:'cubic-bezier(.2,.75,.25,1)',fill:'backwards'}))
 setTimeout(()=>scene.remove(),2100)
}
const tracks = setlist.map(song => song[0]);
const videos = setlist.map(song => song[1]);
let track=0,player
function concert(){
 v.innerHTML='<div class="gig live"><div class=show><b>★ &nbsp; FORCED EXPOSURE WORLD TOUR &nbsp; / &nbsp; VIP &nbsp; ★</b><h1>ONE OK ROCK</h1>'+stageSet()+'<h2 id=song></h2><div class=row><button onclick="playTrack(track-1)">← Prev</button><a id=watch target=_blank rel=noopener>Open on YouTube ↗</a><button onclick="playTrack(track+1)">Next →</button></div></div><aside><h2>Setlist</h2><div id=list>'+tracks.map((name,i)=>'<button onclick="playTrack('+i+')"><small>'+String(i+1).padStart(2,'0')+'</small>'+name+'</button>').join('')+'</div><a target="_blank" rel="noopener" href="https://www.youtube.com/watch_videos?video_ids='+videos.join(',')+'">Full set on YouTube ↗</a><a href="#letter">Encore &nbsp; ♥ &nbsp; For you →</a></aside></div>'
 playTrack(0)
 if(!window.YT&&!$('#ytapi')){
 let s=document.createElement('script');s.id='ytapi';s.src='https://www.youtube.com/iframe_api';document.head.append(s)}
}
function playTrack(i,auto=false){
 track=(i+tracks.length)%tracks.length
 const id=videos[track]
 $('#song').textContent=tracks[track]
 $('#watch').href='https://www.youtube.com/watch?v='+id
 document.querySelectorAll('#list button').forEach((b,k)=>{
 b.classList.toggle('playing',k===track)
 if(k===track){let l=$('#list');l.scrollTop=b.offsetTop-l.clientHeight/2+b.clientHeight/2}
 })
 showPoster()
 if(auto)startVideo()
}
function showPoster(blocked=false){
 const screen=$('#screen'),id=videos[track]
 if(!screen)return
 const card=document.createElement(blocked?'a':'button')
 card.style.cssText='display:grid;place-items:center;position:relative;width:100%;aspect-ratio:16/9;min-height:200px;overflow:hidden;background:linear-gradient(145deg,#431744,#100e22 55%,#154639);color:white;border:0;padding:0;box-shadow:none'
 if(blocked){
  card.href=$('#watch').href
  card.target='_blank'
  card.rel='noopener'
 }else card.onclick=startVideo
 const cover=new Image()
 cover.alt=''
 cover.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover'
 const sizes=['maxresdefault','hqdefault','mqdefault']
 function next(){
  if(!sizes.length){cover.remove();return}
  cover.src='https://i.ytimg.com/vi/'+encodeURIComponent(id)+'/'+sizes.shift()+'.jpg'
 }
 cover.onerror=next
 cover.onload=()=>{if(cover.naturalWidth<=120)next()}
 const play=document.createElement('span')
 play.style.cssText='position:relative;background:#10101ad9;color:#edff96;padding:12px 19px;border-radius:30px;font:bold 15px monospace'
 play.textContent=blocked?'▶ Watch on YouTube':'▶ Play'
 card.setAttribute('aria-label',play.textContent+' '+tracks[track])
 card.append(cover,play)
 screen.replaceChildren(card)
 next()
}
function startVideo(){
 const id=videos[track]
 const frame=document.createElement('iframe')
 frame.id='stageVideo'
 frame.title=tracks[track]
 frame.allowFullscreen=true
 frame.allow='autoplay; encrypted-media; picture-in-picture'
 frame.referrerPolicy='strict-origin-when-cross-origin'
 frame.src='https://www.youtube.com/embed/'+encodeURIComponent(id)+'?playsinline=1&autoplay=1&enablejsapi=1&origin='+encodeURIComponent(location.origin)
 $('#screen').replaceChildren(frame)
 connectPlayer()
 setTimeout(()=>{if(frame.isConnected&&!frame.dataset.ready)showPoster(true)},12000)
}
function connectPlayer(){
 const frame=$('#stageVideo')
 if(!frame||!window.YT?.Player||frame.dataset.connected)return
 frame.dataset.connected='yes'
 player=new YT.Player(frame,{events:{
  onReady(){frame.dataset.ready='yes'},
  onError(e){
   if(!frame.isConnected)return
   console.warn('YouTube embed error',e.data,tracks[track])
   showPoster(true)
  },
  onStateChange(e){
   if(e.data===0&&frame.isConnected&&track<tracks.length-1)playTrack(track+1,true)
  }
 }})
}
window.onYouTubeIframeAPIReady=connectPlayer
const archive=[["Eddie could get a job","Britain’s Royal Mail employed cats. One of its most famous staff members was called Tibs the Great.","https://www.smithsonianmag.com/smart-news/brief-history-post-office-cats-180958061/"],["The forbidden sandwich","In 1965, John Young smuggled a corned beef sandwich aboard Gemini III and offered some to his crewmate in orbit.","https://www.nasa.gov/missions/gemini/contraband-corned-beef-and-the-early-days-of-space-biology-the-gemini-iii-mission/"],["The potato incident","In 1859, a pig wandered into Lyman Cutlar’s potato patch on San Juan Island. He shot it, setting off the international standoff known as the Pig War.","https://www.nps.gov/places/lyman-cutlar-homestead.htm"],["Sir, that’s a penguin","Edinburgh Zoo’s king penguin Nils Olav was knighted. His full title includes both “Major General” and “Sir.”","https://www.edinburghzoo.org.uk/animals/animal-inhabitants/king-penguin"],["The comments section, in plaster","Someone in Pompeii wrote on a wall to express amazement that it was still standing under the weight of everyone’s boring graffiti.","https://ancientgraffiti.org/Graffiti/themes/Pompeii"],["Airborne beavers","In 1948, Idaho wildlife officials relocated beavers by dropping them from aircraft in boxes attached to parachutes.","https://www.smithsonianmag.com/air-space-magazine/beavers-on-parachutes-144129480/"],["Is there any coffee left?","The world’s first webcam pointed at a coffee pot in the University of Cambridge’s Trojan Room.","https://www.csap.cam.ac.uk/network/quentin-stafford-fraser/"],["A very creative shortcut","During the 1904 Olympic marathon in St. Louis, runner Fred Lorz covered part of the course in a car. He crossed the finish line first and was disqualified.","https://www.smithsonianmag.com/history/how-the-1904-marathon-became-one-of-the-weirdest-olympic-events-of-all-time-14910747/"],["A concert in orbit","Gemini astronauts Wally Schirra and Tom Stafford performed “Jingle Bells” in space with a tiny harmonica and bells.","https://www.nasa.gov/wp-content/uploads/2015/05/dec2015_0.pdf#page=22"],["Before camera drones","Julius Neubronner fitted pigeons with miniature cameras to take aerial photographs.","https://publicdomainreview.org/collection/dr-julius-neubronner-s-miniature-pigeon-camera"],["Special delivery","After the US launched Parcel Post in 1913, some families actually sent their children through the postal service. Postal workers accompanied them.","https://www.smithsonianmag.com/smart-news/the-atlantic-revisits-sending-babies-through-the-mail-55557/"],["London Bridge moved out","The exterior stones of the 1831 London Bridge were used to rebuild it in Lake Havasu City, Arizona, in 1971.","https://www.golakehavasu.com/london-bridge/faq/"],["Bathtime in the Pacific","A cargo ship lost containers of bath toys in the Pacific in 1992. The floating toys became clues for studying ocean currents.","https://mynasadata.larc.nasa.gov/sites/default/files/2020-08/Scientifically%20Interesting%20Stories-%20Ocean%20Circulation%2C%20Intermediate_Teacher_0.pdf#page=4"],["The longest walk to a tee","Alan Shepard brought golf to the Moon. He became the first person to hit a golf ball on its surface.","https://www.nasa.gov/learning-resources/for-kids-and-students/who-was-alan-shepard/"],["The London Beer Flood","In 1814, a giant vat of porter broke at a London brewery. Beer flooded the surrounding streets and eight people died.","https://www.smithsonianmag.com/smart-news/1814-beer-flood-killed-eight-people-180964256/"],["Still in the oven","Archaeologists excavating Pompeii found bread left inside bakery ovens when Vesuvius erupted in AD 79.","https://www.smithsonianmag.com/travel/a-glimpse-of-old-pompeii-10918623/"],["A very large disposal problem","In 1970, Oregon officials tried to dispose of a dead whale on a beach using dynamite. A local TV crew caught the explosion on film.","https://www.opb.org/article/2026/11/12/portland-newscaster-reflects-on-viral-exploding-whale-story/"],["Space potatoes","On a 1995 flight of the shuttle Columbia, researchers grew tiny potato tubers in space.","https://ntrs.nasa.gov/citations/20040120699"],["The dancing outbreak","Historical accounts describe outbreaks of compulsive group dancing in Europe, including one in Strasbourg in 1518. The cause remains uncertain.","https://www.smithsonianmag.com/smart-news/strange-case-dancing-mania-struck-germany-six-centuries-ago-today-180959549/"],["A pigeon at the Smithsonian","The Smithsonian preserved the body of Cher Ami, a First World War messenger pigeon. The taxidermists used arsenic, a common preservative at the time.","https://www.smithsonianmag.com/smithsonian-institution/cher-ami-the-iconic-world-war-i-carrier-pigeon-makes-his-debut-at-carnegie-hall-180983212/"],["Burgers at your car window","The early McDonald’s Barbeque restaurant had carhops who brought orders right to customers’ cars.","https://www.smithsonianmag.com/history/story-how-mcdonalds-first-got-its-start-180960931/"],["The Great Molasses Flood","In January 1919, a wave of molasses swept through Boston’s North End after a storage tank failed. The flood killed 21 people.","https://www.history.com/this-day-in-history/January-15/molasses-floods-boston-streets"],["Peaches at the Olympics","During the 1904 Olympic marathon, Félix Carvajal asked people in a car for a peach. They refused, so he grabbed two and ate them as he ran.","https://www.smithsonianmag.com/history/how-the-1904-marathon-became-one-of-the-weirdest-olympic-events-of-all-time-14910747/"],["A heavyweight in the mail room","The Royal Mail’s cat Tibs the Great grew to weigh 23 pounds, just over 10 kilograms.","https://www.smithsonianmag.com/smart-news/brief-history-post-office-cats-180958061/"]]
function archivePage(i){
 const [title,story,url]=archive[i],n=archive.length
 v.innerHTML=`<div class="paper"><div class="edition">DANA’S HISTORY ARCHIVE &nbsp; ✦ &nbsp; ${i+1} / ${n}</div><h1>${title}</h1><p>${story}</p><a target="_blank" rel="noopener" href="${url}">Read the source · ${new URL(url).hostname.replace(/^www\./,'')} ↗</a><div class=row>${btn('← Previous','archivePage('+(i+n-1)%n+')')}${btn('Surprise me','archivePage('+(i+1+Math.floor(Math.random()*(n-1)))%n+')','pink')}${btn('Next →','archivePage('+(i+1)%n+')')}</div></div>`
}
function ticket(){
 v.innerHTML=`<div class="gig entry"><div class="admit"><div class="face"><b>★ &nbsp; FORCED EXPOSURE WORLD TOUR &nbsp; ★</b><h1>ONE OK<br>ROCK</h1><div class="stub">DANA · OCT 31 · FRONT ROW · SEAT 22<br>Admission against her will</div><button onclick="concert()">Enter the venue →</button></div><div class="tear"><strong>VIP</strong><span>ADMIT ONE</span><div class="barcode"></div><small>DANA-3110-22</small></div></div></div>`
}
function stageSet(){
 const fans=Array.from({length:48},(_,i)=>{
 const x=i*22,y=103-Math.sin(i*19)*11
 return `<g transform="translate(${x} ${y})"><circle r="12"/><path d="M-22 45 Q-24 6 0 8 Q23 6 23 45Z"/>${i%3===0?`<path d="M0 20 L-18 -2 L-24 -35 M-24 -35 l-5 -12 M-24 -35 l4 -12" stroke="#08070e" stroke-width="7" stroke-linecap="round"/>`:''}${i%4===1?'<path d="M6 18 L14 -22" stroke="#08070e" stroke-width="9"/><rect x="9" y="-42" width="13" height="22" rx="2" fill="#e0ffff" stroke="#111" stroke-width="3"/>':''}</g>`
 }).join('')
 const lights=Array.from({length:8},(_,i)=>`<i style="left:${5+i*12.85}%;--color:${['#f84d99','#a98aff','#65fada','#ffcc81'][i%4]};animation-delay:-${i*1.47}s"></i>`).join('')
 return `<div class="venue"><div class=rig aria-hidden="true">${lights}</div><div class="stack left"></div><div class="stack right"></div><div id=screen></div><div class="deck"></div><svg aria-hidden="true" class="fans" viewBox="0 0 1024 144" preserveAspectRatio="none" fill="#08070e">${fans}</svg></div>`
}
route()
