function boot(){
 const lines=['Identifying player... Dana','Character level... 22','Friendship save file... 5 years','Checking reading history...','ERROR: Insufficient storage','Summoning fictional husband...','ERROR: He got lost.','Summoning Eddie instead...']
 page('Loading Dana_22.exe','<div id=log aria-live=polite></div><progress max=8 value=0></progress><br><button onclick="finishBoot()">Skip →</button>')
 let i=0
 function tick(){
 if(!entering||!$('#log'))return
 if(i===lines.length)return finishBoot()
 const line=document.createElement('div')
 line.textContent=lines[i++]
 $('#log').append(line)
 $('progress').value=i
 setTimeout(tick,i>4?530:305)
 }
 tick()
}
function finishBoot(){
 if(!entering)return
 entering=false
 history.pushState(null,'','#home')
 route()
 explode(true)
}
function profile(){
 v.innerHTML=`<div class="welcome"><div class=hero><span>🎃 &nbsp; OCTOBER 31 &nbsp; ✦ &nbsp; LV. 22</span><h1>Happy 22nd,<br><em>Dana!</em></h1><p id=wish>Five years of friendship and I still couldn’t find a card with Eddie, Zoro and a mandatory rock concert on it. So I made you one.</p><div class=row><button id=wishBtn class=pink onclick="wishNow()">Make a wish 🕯</button><a href="#isekai">Enter your isekai →</a></div></div><div class=sheet><img alt="Eddie" src=e1.jpg><h2>★ Player profile ★</h2><dl>${[['Class','Isekai addict'],['Spawn date','October 31'],['Familiar','Eddie'],['Companion','Karin · 5 years'],['Special move','Just one more chapter'],['Weakness','Green-haired swordsmen'],['Quest','Survive another year']].map(([k,val])=>'<dt>'+k+'</dt><dd>'+val+'</dd>').join('')}</dl></div></div>`
}
const plaques=['The moon is green. Dana has already decided to stay.','A rare smile. The curator has requested twelve copies.','He looks peaceful. Nobody has asked him for directions yet.','Protective eyewear for the glare from Dana’s phone at 3 a.m.','Three swords. Zero sense of direction.','He just said he knows a shortcut.','Dana, please step away from the glass.','The outfit that nearly bankrupted the acquisition committee.','Nothing happened. Dana is handling it very normally.','Eddie has requested a meeting with casting.','The artist used ink. Dana used up her phone storage.','The reward is for anyone who can get him to the right address.','This exhibit is protected by international delusion laws.']
const stories=[
['That Time I Got Reincarnated as the Villainess but My Cat Was the Demon Lord','Disgraced duchess','Get Eddie off the throne before he shreds it.'],
['I Married the Cold Duke of the North but He Has No Sense of Direction','Accidental navigator','Find Zoro. He went south.'],
['I Woke Up in My Favorite Novel but the Translation Was Discontinued','Unpaid translator','Convince the author to release chapter 83.'],
['I Escaped to Another World but Karin Still Found Me With a Playlist','Reluctant VIP','Survive fifteen songs without admitting you like one.'],
['I Got Hit by Truck-kun and Still Have Assignments Due Tomorrow','Overdue sorceress','Ask the dragon for an extension.'],
['The Villainess Wants a Quiet Life but Her Cat Has Other Plans','Royal can opener','Negotiate peace before Eddie’s second breakfast.'],
['I Was Summoned on Halloween and Everyone Thought My Costume Was Real','Pumpkin empress','Break the curse before your 23rd birthday.']]
let last=-1
function isekai(){
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 last=(last+1+Math.floor(Math.random()*(stories.length-1)))%stories.length
 const [title,job,mission]=stories[last]
 v.innerHTML=`<div class="center novel"><b>✦ &nbsp; DANA’S NEXT LIFE &nbsp; ✦</b><h1>${title}</h1><div class=stats><strong>Class</strong> · ${job}<br><strong>Skill</strong> · ${pick(['Spot a second male lead in three panels','Summon snacks at 3 a.m.','Read 100 chapters before sunrise','Detect a red flag and ignore it','Skip a 40-page royal family tree'])}<br><strong>Companion</strong> · ${pick(['Eddie, Lord of Darkness','Karin, traveling bard','Zoro, unreliable guide','Eddie, certified chaos mage'])}<br><strong>Mission</strong> · ${mission}</div><button class=pink onclick="isekai()">Reincarnate me! ↻</button></div>`
}
function wisdom(i){
 const q=['Dana, the duke is cold because he lives in the North. Please stop trying to fix him.','“Just one more chapter” is a unit of time ranging from five minutes to tomorrow.','“I know a shortcut.” — Zoro, three kingdoms ago','“I have never been fed.” — Eddie, fourteen seconds after dinner','A five-year friendship is just two people taking turns saying “wait, look at this.”','If the villainess knows the plot and still falls for the duke, what hope do we have?','You’re 22 now. You can legally close a tab without finishing the entire novel.']
 page('Things Dana needs to hear','<p>'+q[i]+'</p>'+btn('More wisdom →','wisdom('+(i+1)%q.length+')'))
}
function quest(){
 v.innerHTML=`<div class="gig entry"><div class=quest><b>✦ MANDATORY SIDE QUEST ✦</b><h1>Develop good<br>music taste.</h1><p>Assigned by Karin<br>Difficulty: Apparently impossible<br>Reward: Karin finally shuts up about ONE OK ROCK.</p><div class=row><button class=pink onclick="ticket()">Accept quest</button><button onclick="decline(this)">Decline quest</button></div><p id=refusal aria-live=polite></p></div></div>`
}
function decline(b){$('#refusal').textContent='That’s adorable. You thought you had a choice.';b.textContent='Fine, give me the ticket';b.onclick=ticket}
function letter(){
 v.innerHTML='<div class="center mail"><b>FIVE YEARS OF FRIENDSHIP &nbsp; ♥ &nbsp; OCT 31</b><h1>For Dana</h1><button class=envelope onclick="readLetter()">♥<br>Open your letter</button></div>'
}
function readLetter(){v.innerHTML='<div class="center mail"><div class=note>'+$('#message').innerHTML+'</div></div>';scrollTo(0,0)}
let keys=''
document.addEventListener('keydown',e=>{
 if(locked||e.ctrlKey||e.altKey||e.metaKey||e.key.length!==1||dlg.open)return
 keys=(keys+e.key.toLowerCase()).slice(-4)
 if(keys==='dana'){dlg.innerHTML='<h2>★ Secret unlocked ★</h2><p>Five years in and you’re still my favorite plot twist. ♥</p>'+btn('Close','dlg.close()');dlg.showModal()}
})
let oldTitle
document.addEventListener('visibilitychange',()=>{if(document.hidden){oldTitle=document.title;document.title='DANA COME BACK!'}else if(oldTitle)document.title=oldTitle})
