
const $=s=>document.querySelector(s),ink='#252039'
function pixel(rows,w,palette={}){let colors={x:ink,p:'#ff92af',w:'#fff9ea',y:'#ffda64',g:'#514767',...palette};return '<svg aria-hidden="true" viewBox="0 0 '+rows[0].length+' '+rows.length+'" width="'+w+'" shape-rendering="crispEdges">'+rows.map((r,y)=>[...r].map((c,x)=>colors[c]?'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+colors[c]+'"/>':'').join('')).join('')+'</svg>'}
const kitty=pixel(['..xx............xx..','..xgx..........xgx..','..xppx........xppx..','..xppgxxxxxxxxgppx..','..xpgxxxxxxxxxxgpx..','.xxxxxxxxxxxxxxxxxx.','.xxxxwwxxxxxxwwxxxx.','xxxxxwyxxxxxxwyxxxxx','xxxxxxxxxppxxxxxxxxx','xxpppxxxxxxxxxxpppxx','xxxxxxxwxwwxwxxxxxxx','.xxxxxxxxxxxxxxxxxx.','..xgggxxxxxxxxgggx..','..xgxgxxxxxxxxgxgx..','...xxx........xxx...'],'100%')
$('#cat').innerHTML=kitty
const heart=pixel(['.xx.xx.','xppxppx','xp wppx'.replace(' ','p'),'xpppppx','.xpppx.','..xpx..','...x...'],34)
for(let i=0;i<38;i++){let el=document.createElement('div');el.innerHTML=i%7===0?heart:pixel(['...x...','..xwx..','..xwx..','.xwwwx.','xwwywwx','.xwwwx.','..xwx..','..xwx..','...x...'],i%3?16:33,{x:i%2?ink:'#fff9ea',w:i%2?'#ffda64':'#fff9ea'});el.firstChild.style.cssText='left:'+(i*37+6)%99+'%;top:'+(i*23+8)%94+'%';$('#sky').append(el)}
function clock(){$('time').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,10000)
const warn=pixel(['.......xx.......','......xyyx......','......xyyx......','.....xyyyyx.....','....xyyxxyyx....','....xyyxxyyx....','...xyyyxxyyyx...','...xyyyxxyyyx...','..xyyyyxxyyyyx..','..xyyyyyyyyyyx..','.xyyyyyxxyyyyyx.','xyyyyyyxxyyyyyyx','xyyyyyyyyyyyyyyx','.xxxxxxxxxxxxxx.'],84)
let locked=true,n=0
function btn(label,action,p=''){return '<button class="'+p+'" onclick="'+action+'">'+label+'</button>'}
function page(title,html){$('#titlebar').textContent=title;$('article').innerHTML=html;scrollTo(0,0)}
function warning(){
 locked=true
 document.title='Dana_22.exe'
 page('Security alert',warn+'<h1>Virus detected!</h1><p id=msg><b>Dana_22.exe</b> · October 31<br>Publisher: Probably Karin<br>Opening this file may transport you to another world.</p><div class=row>'+btn('Enter another world →','openIt()','pink')+btn('Stay unemployed in this one','cancelIt()')+'</div>')
}
function cancelIt(){
 if(!$('#msg'))return
 $('#msg').textContent=['You’ve read 500 isekais and NOW you’re scared?','Dana. Seriously?','You think I coded all this for you to press Cancel?','Eddie has been notified of your behavior.'][n++%4]
}
function closeApp(){cancelIt()}
function home(){if(locked)cancelIt();else location.hash='home'}
warning()
