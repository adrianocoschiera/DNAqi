const $=id=>document.getElementById(id),screenEl=$('screen'),c=screenEl.getContext('2d'),menu=$('menu'),pad=$('pad');
const pic={};
const names=['Adriano','Gabriele','Olga','Fiammetta','Sara','Fabio','Davide','Carlotta','Laura','Ester','Nistagmo','Super K','Xia-Nova','Ruby-T','Nightgene','Professor K','Genos','JJ'];
let page=0, slide=0;
const portraits=new Map();
function cast(i,full=false){
 if(i===18)return forge.card(full)
 let key=names[i]+(full?'1':'');
 if(!portraits.has(key)){
 let img=new Image();img.src='cast/'+encodeURIComponent(key)+'.jpeg';portraits.set(key,img)
 if(full)for(let k of portraits.keys())if(k.endsWith('1')&&k!==key&&k!==names[1]+'1'&&k!==names[17]+'1')portraits.delete(k)
 }
 return portraits.get(key)
}
function turn(d){
 page=(page+names.length+d)%names.length;
 $('status').textContent=names[page];tone(550,.07)
}
for(const name of ['logo','roma','adriano','street']){
 let image=new Image();image.src=name+'.png';pic[name]=image
}
const ok=i=>i instanceof HTMLCanvasElement||i.complete&&i.naturalWidth;
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h)),rand=(l,h)=>l+Math.random()*(h-l);
let W,H,U,mid,narrow,clock=0,mode='home',lastMode='home',choice=0,record=0,touch=matchMedia('(pointer:coarse)').matches;
try{record=+localStorage.genosScore||0}catch{}
let keys={}
const digits=n=>String(n).padStart(6,'0')
let ac,enabled=true,beat=0,nextNote=0;
function audio(){
 if(!enabled)return
 try{if(!ac)ac=new AudioContext();if(ac.state==='suspended')ac.resume();if(blockedTrack===playing)playing=-1;blockedTrack=-1;music()}catch{}
}
function tone(f,d=.1,type='square',gain=.04,end=f){
 if(!ac||!enabled)return
 let o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime;
 o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d);
 v.gain.setValueAtTime(gain,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(v);v.connect(ac.destination);o.start();o.stop(t+d+.02)
}

const tracks=[]
let playing=-1,blockedTrack=-1
function music(){
 if(typeof Audio==='undefined')return
 const active=ac&&enabled&&musicOn&&!document.hidden&&mode!=='pause'&&!regia.paused()
 const k=!active?-1:mode==='ride'?(ride13.phase==='pause'?-1:ride13.water?2:1):mode!=='play'?0:locked&&stage===3?2:1
 if(k!==playing){
  if(playing>=0)tracks[playing].pause()
  playing=k
  if(k<0)return
  const a=tracks[k]??=new Audio('roma'+k+'.mp3')
  a.loop=true;a.volume=.26
  a.play()?.catch(()=>{if(playing===k)blockedTrack=k})
 }
 if(k>=0)tracks[k].volume=(regia.speaking()||window.speechSynthesis?.speaking)?.07:k===2?.35:.27
}
addEventListener('visibilitychange',music)
function syncSound(){
 $('sound').setAttribute('aria-label',enabled?'Disattiva audio':'Attiva audio');
 $('waves').setAttribute('d',enabled?'M16 8v8m4-11v14':'M16 9l6 6m0-6l-6 6')
}
syncSound()
$('sound').onclick=()=>{enabled=!enabled;if(!enabled)regia.stop();syncSound();audio();tone(660);$('sound').blur()}
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').hidden=true}$('full').blur()}
if(!document.fullscreenEnabled)$('full').hidden=true
document.onfullscreenchange=()=>{$('full').setAttribute('aria-label',document.fullscreenElement?'Esci da schermo intero':'Schermo intero');resize()}
$('pause').onclick=()=>setMode('pause')
function resize(){
 let scale=Math.min(2,Math.max(1,devicePixelRatio))
 W=innerWidth;H=innerHeight;mid=W*.5;U=Math.min(H/540,W/560);narrow=W/H<1.12
 screenEl.width=Math.round(W*scale);screenEl.height=Math.round(H*scale);c.setTransform(scale,0,0,scale,0,0);c.imageSmoothingEnabled=false;
 layout()
}
function ui(text,x,y,f,fun,main=false,width){
 let b=document.createElement('button'),art=buttonArt(text,main,width);
 b.appendChild(art);b.ariaLabel=text;
 Object.assign(b.style,{left:x+'px',top:y+'px',width:art.width*f+'px',height:art.height*f+'px'})
 b.onclick=()=>{audio();tone(main?440:330,.17,'square',.05,main?880:490);fun()}
 menu.append(b)
}
function layout(){
 if(mode==='forge'&&$('forge'))return
 menu.replaceChildren()
 const trainScreen=mode==='ride'||mode==='train'||mode==='roof'
 $('full').hidden=$('sound').hidden=trainScreen&&W<630*fit11()
 pad.hidden=!(mode==='play'&&touch&&!eyes.active());$('pause').hidden=mode!=='play'
 const u=U,v=Math.min(H/540,W/360),q=Math.min(v,Math.max(u,.84)),m=mid
 if(regia.active())return regia.buttons()
 if(mode==='forge')return forge.editor()
 if(mode==='ride')return rideUI13()
 if(mode==='train')return trainUI()
 if(mode==='roof')return roofUI()
 if(mode==='home'){
 homeButtons()
 }else if(mode==='atlas'||mode==='settings'){
 optionButtons()
 }else if(mode==='gallery'){
 let g=Math.min(W/450,H/560)
 ui('PREC.',m-140*g,H*.908,g,()=>turn(-1),false,125)
 ui('MENU',m,H*.908,g,()=>setMode('home'),true,125)
 ui('SUCC.',m+140*g,H*.908,g,()=>turn(1),false,125)
 }else if(mode==='select'){
 selectUI()
 }else if(mode==='help'){
 ui('INDIETRO',m,H*.847,q,()=>setMode(lastMode),true)
 }else if(mode==='prologue'||mode==='intro'||mode==='finale'){
 storyUI()
 }else if(mode==='pause'){
 ui('GIOCA A MODO TUO',m,H*.82,q,eyes.open,false,280)
 ui('RIPRENDI',m,H*.42,q,()=>setMode('play'),true)
 ui('COMANDI',m,H*.553,q,()=>{lastMode='pause';setMode('help')})
 ui('MENU',m,H*.686,q,()=>setMode('home'))
 }else if(mode==='win'||mode==='lose'){
 let next=mode==='win'&&level<chapters.length-1
 ui(next?'CONTINUA':mode==='win'?'RIGIOCA':'RIPROVA',m,H*.736,q,()=>{if(next){bank=score;level++;beginStory()}else if(mode==='win'){level=bank=0;path10={};beginStory()}else {if(survival)level=arena;else resumeStage=saved?.sector;start()}},true)
 ui('CAMBIA EROE',m,H*.86,q*.86,()=>{if(next){level++;bank=score}else if(mode==='win'){level=bank=0;path10={}}setMode('select')})
 ui('MENU',m,H*.95,q*.58,()=>setMode('home'))
 }
}
function setMode(s){
 mode=s;focusIndex=0
 if(s==='select')pickingTwo=false
 for(const input of [keys,keys2])for(let key in input)delete input[key]
 regia.stop()

 pad.querySelectorAll('button').forEach(b=>b.classList.remove('pressed'))
 layout();narrate();$('status').textContent=({ride:'Inseguimento',train:'GenoTreno',roof:'Tetto',home:'Genos Overdrive',select:names[choice],play:chapters[level],pause:'Pausa',win:'Missione compiuta',lose:'Riprova',help:'Comandi',gallery:names[page],prologue:prologue[slide]?.[2],intro:script()[slide]?.[2],finale:script()[slide]?.[2]})[mode]
}
const controls={ArrowRight:'right',ArrowLeft:'left',ArrowUp:'up',ArrowDown:'down',KeyA:'left',KeyD:'right',KeyW:'up',KeyS:'down',KeyX:'fire',KeyJ:'fire',Space:'jump',KeyZ:'jump',KeyC:'ult',KeyK:'ult',KeyR:'grab',KeyE:'door',KeyV:'guard'}
function press(k){
 if(!k||mode!=='play'||finish||p.hp<=0)return
 if(k==='guard')p.guarded=elapsed
 if(k==='door'){if(liftTime>0)return;if(!revive())enterTogether();return}
 if(k==='grab'){if(!grapple())useItem();return}
 keys[k]=true;if(k==='fire')p.buffer=.15;
 if(k==='jump'&&(p.z===0||p.rail||choice===4&&!p.double)){
 p.double=!!p.z&&!p.rail;p.rail=false;p.vz=choice===11?448:360;tone(220,.19,'square',.022,670)}
 if(k==='left'||k==='right'){
 if(p.lastKey===k&&elapsed-p.lastTap<.29&&elapsed>p.canDash){
 p.dash=.18;p.canDash=elapsed+.8;p.inv=Math.max(p.inv,.32);p.dashDir=k==='left'?-1:1;tone(320,.15,'triangle',.04,900)
 }
 p.lastKey=k;p.lastTap=elapsed
 }
 if(k==='ult')overdrive()
}
onkeydown=e=>{
 if(mode==='forge'){if(e.code==='Escape')setMode('home');return}
 if(eyes.dialogKey(e))return
 let code=e.code
 if(code==='Tab'||e.ctrlKey||e.altKey||e.metaKey)return
 if((code==='Enter'||code==='Space')&&document.activeElement?.tagName==='BUTTON'&&mode!=='play'&&!(mode==='ride'&&ride13.phase==='live'))return
 if(duo&&keyForTwo(code)||controls[code]||code==='Enter'||code==='Escape')e.preventDefault()
 if(e.repeat)return
 audio()
 if(mode==='ride'){
  const action={ArrowLeft:'left',ArrowRight:'right',KeyX:'fire',Space:'fire',KeyP:'pause',Escape:'pause',KeyF:'fire'}[code]
  if(ride13.phase!=='live'&&(code==='Enter'||code==='Space'))menu.children[0]?.onclick()
  else if(action)input13(action)
  else if(code==='Enter')input13('fire')
  return
 }
 if(mode==='train'&&['ArrowLeft','ArrowRight'].includes(code)){car11=(car11+(code==='ArrowRight'?1:4))%5;setMode('train');return}
 if(mode==='roof'&&['ArrowUp','ArrowDown','Escape'].includes(code)){if(code==='Escape')setMode('train');else shift11(code==='ArrowUp'?-1:1);return}
 if(mode==='finale'&&Array.isArray(script()[slide][3])&&['Digit1','Digit2','ArrowLeft','ArrowRight','Escape','KeyP'].includes(code)){
  if(code!=='Escape'&&code!=='KeyP')decide10(['Digit2','ArrowRight'].includes(code)?2:1)
  return
 }
 if(regia.active()&&code==='Escape')return regia.leave()
 if(regia.active()&&['Space','KeyP'].includes(code))return menu.children[1]?.click()
 if(code==='Escape'||code==='KeyP'){
 if(mode==='select')backSelect();else if(mode==='atlas')setMode('select');else if(mode==='finale')menu.children[1]?.onclick();else if(mode==='play')setMode('pause');else if(mode==='pause')setMode('play');else if(mode==='help')setMode(lastMode);else if(mode==='intro')setMode('select');else setMode('home');return}
 if(mode==='atlas'&&mapKey(code))return
 if(mode==='play'&&duo&&keyForTwo(code)){teamPress(mate,keyForTwo(code));return}
 if(mode==='gallery'&&['left','right'].includes(controls[code])){turn(controls[code]==='left'?-1:1);return}
 if(mode==='select'){
 let d={left:-1,right:1,up:-6,down:6}[controls[code]]
 if(d){selectHero(choice+d);return}
 if(code==='KeyM'){bank=0;level=(level+1)%chapters.length;layout();return}
 }
 if(mode!=='play'&&(code==='Enter'||code==='Space')){menu.querySelector('button canvas')?.parentElement.click();return}
 press(controls[code])
}
onkeyup=e=>{if(duo&&keyForTwo(e.code))delete keys2[keyForTwo(e.code)];else delete keys[controls[e.code]]}
for(let b of pad.querySelectorAll('button')){
 b.onpointerdown=e=>{e.preventDefault();audio();b.setPointerCapture(e.pointerId);b.classList.add('pressed');press(b.dataset.k)}
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{delete keys[b.dataset.k];b.classList.remove('pressed')}
}
addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&!touch){touch=true;if(mode==='play'&&!eyes.active())pad.hidden=false}audio()})
onblur=()=>{pause13();if(mode==='play')setMode('pause')}
document.onvisibilitychange=()=>{if(document.hidden)pause13();if(document.hidden&&mode==='play')setMode('pause')}
onresize=resize
function scenery(){
 let img=pic.roma
 if(ok(img)){
 let ww=Math.max(W,H*1.45),hh=Math.max(H,W*.524)
 c.drawImage(img,(W-ww)/2,(H-hh)/2,ww,hh)
 }
 const shade=c.createLinearGradient(0,0,0,H);
 shade.addColorStop(0,'#06021c44');shade.addColorStop(.4,'#08072411');shade.addColorStop(.72,'#07082440');shade.addColorStop(1,'#02021de8');rect(0,0,W,H,shade)
 for(let i=0;i<60;i++){
 let x=W*((i*.618+clock*.003)%1),y=H*((1+i*.763-clock*.015%1)%1),a=Math.sin(clock*1.7+i*14);
 if(a<0)continue;c.globalAlpha=a*.85;rect(x,y,2*U,2*U,i%2?cyan:gold);if(i%6===0){rect(x-2*U,y,6*U,U,'white');rect(x,y-2*U,U,6*U,'white')}
 }c.globalAlpha=1
}
function home(){
 let s=Math.min(H*.446,W*.64),top=H*(W<H?.115:.052)
 if(ok(pic.logo)){
 c.save();c.shadowColor='#12d9ff72';c.shadowBlur=s*.05;
 c.drawImage(pic.logo,mid-s/2,top+Math.sin(clock*1.9)*H*.004,s,s);c.restore()}
 let w=Math.min(W*1.076,H*1.24),h=w/8,y=W<H?Math.min(top+s+H*.072,H*.584):H*.555
 c.drawImage(title,mid-w/2,y-h*.45,w,h)
 let t=Math.min(H*.0185,W*.025),margin=Math.max(16,26*U)
 label(survival?'SOPRAVVIVENZA':'ROMA 2088',margin,H*.949,t,cyan,'left')
 label('RECORD '+digits(record),W-margin,H*.949,t,gold,'right')
}
function print(t,x,y,size,color='#fff',max=W*.93){
 c.font='bold '+size+'px "Courier New",monospace';c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.fillText(t,x,y,max)
}
function panel(){
 if(regia.active())return regia.art()
 if(mode==='forge')return
 if(mode==='ride')return rideArt13()
 if(mode==='train')return trainArt()
 if(mode==='roof')return roofArt()
 rect(0,0,W,H,'#05031bcc')
 let k=Math.min(W/575,H/485),m=mid
 const tag=(s,y,size,color)=>label(s,m,H*y,Math.min(size*k,W*.92/(s.length*.86)),color)
 if(mode==='gallery'){
 let size=Math.min(H*.635,W*.52),a=cast(page),b=cast(page,true)
 tag('GALLERIA',.106,17,cyan)
 let x=m-size*.902,y=H*.49;
 if(ok(a))c.drawImage(a,x,y-size/2,size,size)
 if(ok(b))c.drawImage(b,x+size*1.054,y-size/2,size*.75,size)
 if(!ok(a)&&!ok(b))tag('...',.5,15,cyan)
 let t=Math.min(H*.031,W*.05)
 label(names[page],m,H*.49+size*.5+t*1.08,t,gold)
 label(String(page+1).padStart(2,'0')+' / '+names.length,Math.max(14,U*22),H*.065,Math.min(U*12,W*.028),cyan,'left')
 }else if(mode==='select'){
 selectArt()
 }else if(mode==='help'){
 commandPanel()
 }else if(mode==='atlas'||mode==='settings'){
 optionsArt()
 }else if(mode==='prologue'||mode==='intro'||mode==='finale'){
 storyArt()
 }else if(mode==='pause')tag('PAUSA',.25,28,gold)
 else{
 let win=mode==='win'
 tag(win?level===chapters.length-1?'ROMA RISPONDE!':'MISSIONE COMPIUTA':'GAME OVER',.159,24,win?gold:pink)
 tag('PUNTI '+digits(score)+'   ELICHE '+collected+'/'+pickups.length,.255,13,cyan)
 if(win){
 print(reward11,m,H*.205,Math.min(14,H*.022),gold,W*.86)
 let r=Math.min(H*.18,W*.26)
 let duo=nightMissions[level-5]?.portraits||[[8,15],[7,17],[14,2],[14,16],[12,16]][level]
 duo.forEach((i,j)=>{
 let x=m+(j?.075:-1.075)*r
 box(x-2,H*.30-2,r+4,r+4,3,j?pink:cyan)
 face(i,x,H*.30,r)
 })
 let [a,b]=debrief[level]
 if(W/H<.93){
 const sz=Math.min(19,W/26,H*.023)
 for(let [i,line] of [a,b].entries()){
 let j=line.indexOf(' ',line.length/2-2)
 print(line.slice(0,j),m,H*(.488+i*.083),sz,i?cyan:'white')
 print(line.slice(j+1),m,H*(.488+i*.083)+sz*1.22,sz,i?cyan:'white')
 }
 }else{print(a,m,H*.536,Math.max(14,k*16));print(b,m,H*.59,Math.max(14,k*16),cyan)}
 tag(unlockNotice?'SBLOCCATA / '+unlockNotice:level===chapters.length-1?'FINE DELLA STORIA':'PROSSIMA • '+chapters[level+1],.659,12,gold)
 }else{
 tag(survival?'ONDATA '+round:chapters[level],.4,18,pink)
 print('Professor K  «Facciamo un altro tentativo!»',m,H*.52,Math.max(15,k*17))
 print('Salta gli impulsi e usa la supermossa DNA.',m,H*.6,Math.max(14,k*15),cyan)
 }
 }
}
let arena=0,p,score,pickups,collected,bots,shots,fx,stage,locked,cam,elapsed,callout,calltime,finish,boost,view=640;
const routeGates=[285,1370,2670,3950],end=4260
let gates=routeGates
const rails=[630,1810,3160]
let crates,reinforcements,freeze,shake,chain,chainTime,targetBot
let reduced=career11.calm||matchMedia('(prefers-reduced-motion: reduce)').matches
function announce(t,time=1.5){callout=t;calltime=time}
function start(){
 if(level===23)mirrorSetup()
 unlockNotice=''
 if(survival){arena=level;round=1;bank=0}
 gates=survival?[285,285,285,285]:routeGates
 p={x:72,y:306,dir:1,z:0,vz:0,hp:8,inv:0,attack:0,buffer:0,cd:0,energy:100,walk:0,dash:0,canDash:0,rail:false,travel:0,strike:0,lastStrike:-1}
 freeze=shake=chain=chainTime=0;targetBot=null
 score=bank;collected=stage=cam=elapsed=finish=boost=0;p.power=p.support=p.timer=0
 bots=[];shots=[];fx=[];locked=false
 pickups=[160,551,1035,1695,2230,3005,3610,3930].map((x,i)=>({x,y:[306,278,323,295,335,271,315,285][i]}))
 crates=[205,960,1230,2170,2490,3480,3780].map((x,i)=>({x,y:[310,319,289,330,297,282,312][i]}))
 reinforcements=0
 if(level&&!survival)for(let x of gates.slice(0,3))crates.push({x:x+73,y:305,mission:true})
 resetStreet();startTeam();lead=p;resetWorld();dangerZones=[];if(level===17)cast(17,true)
 if(resumeStage){loadStage(resumeStage);resumeStage=null}
 if(!survival&&level===23&&stage===3)awaken(lead)
 if(level===24){cast(1,true);cast(17,true)}
 setMode('play');announce(stage?'SETTORE '+(stage+1):survival?"SOPRAVVIVENZA":goals[level],2);beat=0
}
function wave(extra=false){
 if(!survival&&path10[4]===2)timeStop10=2
 locked=true
 let boss=stage===3,n=[2,3,4,1][stage]
 if(!extra)reinforcements=stage===1?1:stage===2?2:0
 if(extra)n=stage===1?2:3
 for(let i=0;i<n;i++){
 let hp=(boss?52:stage===2?6:4)+(boss?Math.min(9,level)*6:Math.min(10,level)),side=i===2||extra&&i===0?-1:1;
 let punk=!boss&&(i+stage+Number(extra))%2===1
 if(punk)hp+=2
 if(!survival&&boss&&level===24){hp=235;for(const h of alive()){h.energy=100;awaken(h)}}
 if(!survival&&boss&&path10[14]===1)hp*=.82
 hp=Math.ceil(hp*[.68,1,1.3][difficulty]*(mate?1.38:1)*(survival?1+round*.07:1))
 bots.push({role12:!boss&&i===(extra?0:1)&&(stage>0||level>0||survival)?1+(level+stage+Number(extra))%2:0,x:Math.max(p.x,mate?.x||0)+side*(boss?217:145+i*46),y:boss?300:[280,329,309,265][i],boss,punk,hp,max:hp,t:i+.7,flash:0,cd:boss?1.7:i===1?.79:1+i*.36,aim:0,stun:0,vx:0,punch:0})
 }
 announce(boss?bosses[level]:extra?'RINFORZI!':radio[level][stage])
 tone(145,.46,'sawtooth',.044,64)
}
function burst(x,y,col,n=10,msg=''){
 for(let j=0;j<n;j++)fx.push({x,y,vx:rand(-113,113),vy:rand(-160,8),life:rand(.16,.54),col:j%2?col:'#fff',size:rand(2,5)})
 if(msg)fx.push({x,y:y-18,vy:-44,vx:0,life:.67,col,msg})
}
function hit(b,d,heavy=d>=4){
 if(b.hp<=0)return
 if(p.legendUntil>elapsed)d+=Math.ceil(d*(p.id%3===1?.75:.5))
 rumble10(b.boss&&b.hp<=d?1:heavy?.63:.2)
 task10('hit');if(heavy)task10('heavy')
 if(mate&&b.lastSlot&&p.slot!==b.lastSlot&&elapsed-b.lastTime<.42&&elapsed>=(b.linkReady||0)){
  d+=4;b.linkReady=elapsed+1;score+=100
  burst(b.x,b.y-85,cyan,14,'STAFFETTA!')
  for(const h of alive())h.energy=Math.min(100,h.energy+6)
 }
 b.lastSlot=p.slot;b.lastTime=elapsed
 if(b.warn12>0||b.rush12>0){
  b.warn12=b.rush12=0;b.cd=1.65;score+=75
  burst(b.x,b.y-82,cyan,8,'INTERROTTO!')
 }
 b.hp-=d;b.flash=.115
 if(b.boss)transformBoss(b)
 if(b.boss&&b.hp<=0&&!reduced)slowMo=.68
 const dir=Math.sign(b.x-p.x)||p.dir
 targetBot=b;chain=chainTime>0?chain+1:1;chainTime=1.2
 if(!b.boss){
 b.vx=dir*(heavy?325:90);b.stun=heavy?.23:.09
 if(heavy){b.aim=0;b.cd=.52}
 }
 if(heavy||b.hp<=0||!choice){
 freeze=Math.max(freeze,heavy?.058:.028)
 if(!reduced)shake=Math.max(shake,b.boss&&b.hp<=0?9:heavy?4:1.5)
 tone(heavy?141:175,heavy?.21:.12,'sine',.17,38)
 }
 fx.push({spark:true,heavy:heavy||b.hp<=0,x:b.x-dir*(b.boss?40:19),y:b.y-(b.boss?61:b.punk?54:39),life:.145,vx:0,vy:0})
 score+=25;p.energy=Math.min(100,p.energy+(d===1?4:8))
 if(b.hp<=0){
 score+=b.boss?2000:250;burst(b.x,b.y-58,gold,b.boss?120:25,b.boss?'KABOOM!':['SBAM!','POW!','CRASH!'][chain%3])
 tone(205,.21,'sawtooth',.046,34)
 }else{burst(b.x,b.y-42,cyan,5);tone(235,.08,'square',.025,80)}
}
function damage(from){
 if(p.inv>0||finish||boost>0||mode!=='play')return
 if(defend(from))return
 p.hp=Math.max(0,p.hp-1);p.inv=[1.65,1.18,.88][difficulty];p.hurt=.18
 chainTime=chain=0
 p.x=clamp(p.x+Math.sign(p.x-from)*18,38,end-35)
 burst(p.x,p.y-48,pink,13,'AHI!');tone(275,.24,'sawtooth',.056,68)
 if(p.hp<=0){
  if(!mate||!lead.hp&&!mate.hp)complete(false)
  else {p.power=p.attack=p.dash=0;announce('AVVICINATI E RIANIMA! '+(p.slot===1?'Y':'E'))}
 }
}
function complete(win){
 if(win)score+=alive().reduce((n,a)=>n+a.hp,0)*100
 if(win&&!survival){
  if(!cleared.includes(level)){cleared.push(level);unlockNotice=uniforms.find(a=>a[1]===cleared.length)?.[0]}
  reward11=party().map(h=>names[h.id]+' +'+award11(h.id,'m'+level,100+20*rescued10)+' XP').join('   /   ')
  if(level===23)earnLegend()
  checkpoint(true)
 }
 {
  records.push({difficulty,id:lead.id,mate:duo?partner:null,score,level,round:survival?round:0})
  records=records.sort((a,b)=>b.score-a.score).filter((r,i,all)=>all.slice(0,i).filter(q=>!!q.round===!!r.round&&(q.difficulty??1)===(r.difficulty??1)).length<5);persist()
 }
 record=Math.max(record,score)
 try{localStorage.genosScore=record}catch{}
 if(win&&!survival&&level===24)regia.enter('credits','win')
 else setMode(win?'win':'lose')
 tone(win?440:230,.72,'triangle',.13,win?1100:55)
}
function overdrive(){
 if(p.energy<100||finish)return
 if(!survival&&(legends.includes(p.id)||(level===24||level===23)&&stage===3))awaken(p)
 powerStart();sayIT(choice,linked?link11:heroes[choice][1]);boost=1.3;if(!linked)announce(heroes[choice][1]+'!',1.25)
 shots=shots.filter(s=>!s.enemy);p.timer=0
 p.power=[4,3,4,4,3,6,6,3,3,4,2,4,3,3,4,4,5,2,4][choice]+stats11(choice).skills[2]
 const living=bots.filter(b=>b.hp>0),col=heroes[choice][3]
 const nearest=[...living].sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))
 const wave=(range,dmg)=>{for(const bot of living)if(Math.abs(bot.x-p.x)<range)hit(bot,dmg,true)}
 switch(choice===18?[7,2,9,17][forge.data.power]:choice){
 case 0:wave(210,14);break
 case 1:wave(180,6);break
 case 2:p.hp=Math.min(8,p.hp+4);for(const bot of living)bot.hold=2;break
 case 3:case 12:case 16:break
 case 4:wave(165,13);break
 case 5:wave(90,8);break
 case 6:p.support=p.x;break
 case 7:wave(150,19);p.inv=2;break
 case 8:for(const dir of [-1,1])shots.push({owner:p,x:p.x,y:p.y,z:47,v:dir*410,life:1.55,heavy:true,id:10,color:col,seen:new Set()});break
 case 9:for(const bot of living){bot.hold=1.25;bot.slow=4;hit(bot,4)}break
 case 10:for(const bot of living)if(Math.abs(bot.y-p.y)<46)hit(bot,18);break
 case 11:wave(225,14);break
 case 13:for(const bot of living)bot.hold=3;break
 case 14:break
 case 15:for(const [j,dy] of [-32,-16,0,16,32].entries())shots.push({owner:p,x:p.x,y:p.y+dy,z:48,v:p.dir*(410+j*14),life:1.3,heavy:true,id:15,color:col,seen:new Set()});break
 case 17:nearest.slice(0,5).forEach((bot,j)=>{hit(bot,18-j*2);burst(bot.x,bot.y-45,col,12)});break
 }
 p.energy=0;tone(110,.76,'sawtooth',.048,810)
}
function smash(a){
 if(!a.mission)task10("box")
 a.got=true
 if(a.mission){
 if(level===23&&crates.filter(q=>q.mission&&q.got).length===3){awaken(lead);lead.energy=100}
 score+=400;p.hp=Math.min(8,p.hp+1)
 announce(nightMissions[level-5]?.done||['','MUSICISTA LIBERO!','AMPLI SPENTO!','NASTRO RECUPERATO!','CANALE APERTO!'][level],1.35)
 if(level===1)fx.push({free:true,x:a.x,y:a.y,vx:100,vy:-30,life:1.45,msg:'GRAZIE!'})
 }
 burst(a.x,a.y-25,gold,15,'+100');score+=100;p.energy=Math.min(100,p.energy+12);tone(175,.1,'triangle',.07,80)
}
function attack(){
 let [, , ,color,speed,cd,reach]=heroes[choice]
 let near=bots.filter(b=>b.hp>0&&Math.abs(b.y-p.y)<(b.boss?42:30)).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0]
 if(near&&(!reach||Math.abs(near.x-p.x)<reach+15))p.dir=Math.sign(near.x-p.x)||p.dir
 p.combo=elapsed-p.lastStrike<.68?(p.combo+1)%6:0;p.lastStrike=elapsed
 p.strike=p.combo%3
 const air=p.z>0&&!p.rail
 if(air&&!p.airKick){
  task10("air")
  p.airKick=true;p.kick=.28;p.inv=Math.max(.31,p.inv);p.vz=Math.min(p.vz,40)
  p.kickDir=p.dir
 }
 if(p.dash){task10('slide');p.slide=.22;p.inv=Math.max(p.inv,.32)}
 if(p.combo===5||air||p.slide>0)reach=Math.max(reach,105)
 if(p.combo===5)task10('finish')
 if(p.combo===5)burst(p.x,p.y-78,color,10,'FINALE!')

 let heavy=p.strike===2||!!p.dash||air
 p.span12=p.attack=heavy?.24:.17;p.buffer=0;p.cd=cd*(heavy&&reach?1.38:1)*(p.power>0&&[1,4,15].includes(choice)?.61:1)
 if(heavy&&reach)p.lunge=.095
 if(reach)breakStreet(reach)
 if(!reach&&near&&Math.abs(near.x-p.x)<64&&p.z<60)reach=70;
 if(!reach){
 let v=choice===17?535:395
 let origin=choice===3?52:choice===2?36:24
 if(origin>24)for(let a of [...bots,...crates]){
  let dx=(a.x-p.x)*p.dir
  if(!a.got&&a.hp!==0&&dx>=0&&Math.abs(a.y-p.y)<(a.boss?42:a.mission?40:30))origin=Math.min(origin,dx)
 }
 shots.push({owner:p,x:p.x+origin*p.dir,y:p.y,z:(choice===3?55:47)+p.z,v:p.dir*v,life:1.12,heavy,color,id:choice===18?(forge.data.weapon===1?3:18):choice,seen:new Set()})
 if(p.power>0&&choice===16)shots.push({owner:p,x:p.x-30*p.dir,y:p.y,z:52+p.z,v:p.dir*v,life:1.12,color,id:16,seen:new Set()})
 tone(heavy?180:310,.11,'sine',.13,55)
 if(choice===3)tone([740,880,1109][p.strike],.21,'sine',.055,1480)
 if(choice===2)tone(810,.048,'triangle',.04,340)
 if(choice===1)tone([523,659,784,1047][Math.floor(elapsed*5)%4],.13,'triangle',.06,260)
 }else{
 tone(120,.12,'triangle',.07,415)
 if((choice===7||choice===8)&&heavy)p.inv=Math.max(p.inv,.28)
 for(let a of crates)if(canBreak(a)&&Math.abs(a.x-p.x)<reach&&Math.abs(a.y-p.y)<(a.mission?40:29)&&p.z<34)smash(a)
 for(let b of bots){
 let dx=(b.x-p.x)*p.dir
 if(dx>=-35&&dx<reach+(b.boss?30:0)&&Math.abs(b.y-p.y)<(b.boss?44:34)&&p.z<110){
 let d=(p.combo===5?5:air?2:0)+(choice===0&&p.power>0?3:0)+(heavy?4:2)+(choice===11||choice===5?1:0)+(choice===11&&p.power>0?2:0)
 hit(b,d,heavy)
 if(heavy&&!b.boss&&!b.toss&&b.hp>0&&!b.launch12){
  b.launch12={owner:p,t:0,dir:p.dir,seen:new Set()}
  if(p.combo===5&&!reduced)slowMo=.13
 }
 if(choice===13)b.hold=heavy?.56:.13
 }
 }
 }
}
function tickSupport(dt){
 if(p.power<=0)return
 p.power-=dt
 if(choice===5)p.inv=.15
 if(![3,6,12].includes(choice)||(p.timer-=dt)>0)return
 let b=bots.find(b=>b.hp>0)
 if(!b)return
 p.timer=choice===3?.28:.4
 let x=choice===6?p.support:p.x-15
 shots.push({owner:p,x,y:b.y,z:choice===6?32:91,v:Math.sign(b.x-x||1)*415,life:1.55,heavy:true,id:choice===3?3:12,lunar:choice===3,color:heroes[choice][3],seen:new Set()})
}
function projectile(s,b){
 if(s.seen.has(b))return true
 s.seen.add(b)
 hit(b,(s.heavy?2:1)+(s.id===1?0:s.id===15?Number(s.heavy):1),s.heavy)
 if(s.return12&&b.hp>0)hit(b,4,true)
 if(s.id===9)b.slow=1.1
 if(s.heavy&&!b.boss&&!b.toss&&b.hp>0&&!b.launch12)b.launch12={owner:p,t:0,dir:Math.sign(s.v),seen:new Set()}
 if(s.id===17){
 let next=bots.find(a=>a!==b&&a.hp>0&&Math.abs(b.x-a.x)<145)
 if(next){hit(next,1);burst(next.x,next.y-44,cyan,4)}
 }
 return s.id===10
}
function update(dt){
 if(liftTime>0){liftTime=Math.max(0,liftTime-dt);return}
 timeStop10=Math.max(0,timeStop10-dt)
 spotlight=Math.max(0,spotlight-dt);linked=Math.max(0,linked-dt)
 if(slowMo>0){slowMo-=dt;dt*=.28}
 else if(spotlight>0)dt*=.42

 if(freeze>0){freeze-=dt;return}
 shake=Math.max(0,shake-21*dt)
 if((chainTime-=dt)<=0){chain=0;targetBot=null}
 elapsed+=dt;calltime-=dt;boost-=dt
 fx=fx.filter(a=>{a.life-=dt;a.x+=a.vx*dt;a.y+=a.vy*dt;if(!a.msg)a.vy+=380*dt;return a.life>0})
 if(finish){if((finish-=dt)<=0){if([4,7,9,14,19,24].includes(level)){slide=0;setMode('finale')}else complete(true)}return}
 for(const hero of alive())asPlayer(hero,()=>stepHero(dt))
 coordinate()
 if(!room&&!locked&&alive().some(a=>a.x>=gates[stage]))wave()
 alliedFire(dt);advanceThrows(dt);worldTick(dt);advanceZones(dt);if(mode!=='play')return
 const stopped=timeStop10>0||alive().some(a=>a.power>0&&[13,14].includes(a.id))
 const icy=alive().some(a=>a.power>0&&a.id===9)

 for(let b of bots){
 if(b.hp<=0)continue
 b.flash-=dt
 if(b.toss){tossTick(b,dt);continue}
 if(b.hold>0){b.hold-=dt;continue}
 if(stopped)continue
 let delta=dt*((b.slow>0||icy)?.48:1)
 b.slow=(b.slow||0)-dt
 b.t+=delta;b.cd-=delta;b.punch-=delta
 if(b.launch12){recoil12(b,delta);continue}
 if(b.stun>0){
 b.x=clamp(b.x+b.vx*dt,35,room?roomWidth-35:end-35);b.vx*=Math.exp(-dt*5);b.stun-=dt;continue
 }
 const aim=alive().sort((a,d)=>distance(a,b)-distance(d,b))[0]
 if(!aim)return
 let dx=aim.x-b.x,dy=aim.y-b.y,dir=Math.sign(dx),range=b.boss?75:38
 if(tactic12(b,dx,dy,delta))continue
 if(!b.aim){
 b.walking=Math.abs(dx)>(b.boss?94:range)
 if(b.walking)b.x+=dir*delta*(b.boss?45:(b.punk?76:61)+stage*5)
 b.y+=clamp(dy,-delta*36,delta*36)
 if(b.cd<=0&&(b.boss||Math.abs(dx)<53&&Math.abs(dy)<23)){
 b.aim=b.boss?.52:.4;tone(380,.1,'triangle',.035,700)
 }
 }else if((b.aim-=delta)<=0){
 b.aim=0;b.punch=.16;b.cd=b.boss?(b.hp<22?.8:1.22):1.47
 if(b.boss){
 for(let side of [-1,1])shots.push({enemy:true,x:b.x,y:b.y,z:15,v:side*(181+level*14),life:2.7})
 if((level===1||level===3)&&bots.length<3)b.spawn=true
 if(level===5)shots.push({enemy:true,x:b.x,y:b.y,z:13,v:dir*115,life:2.8})
 if(level===6)for(let lane of [-42,42])shots.push({enemy:true,x:b.x,y:b.y+lane,z:16,v:dir*185,life:2.5})
 if(level>=10)bossMove(b,dir)
 else if(b.rage)zoneAttack(b)
 if(b.form===3){
  b.cd=1.1
  const lane=b.y>300?273:331
  shots.push({enemy:true,x:b.x,y:lane,z:14,v:dir*154,life:3})
 }
 if(level===8)shots.push({enemy:true,x:b.x+90,y:b.y,z:13,v:dir*225,life:2.7})
 if(level===9){
  b.volley=(b.volley||0)+1
  const lane=b.volley%2?270:334
  shots.push({enemy:true,x:b.x,y:lane,z:18,v:dir*208,life:2.7})
 }
 if(level>=8){
  b.cycle=((b.cycle||0)+1)%3
  if(!b.cycle){
   b.hold=1.45;b.punch=0
   burst(b.x,b.y-107,gold,9,'COLPISCI ORA!')
  }
 }
 if(level===7){b.volley=(b.volley||0)+1;let lane=b.volley%2?277:329;shots.push({enemy:true,x:b.x,y:lane,z:18,v:dir*270,life:2.6})}
 if(level===4)shots.push({enemy:true,x:b.x,y:clamp(p.y+18,262,338),z:38,v:dir*210,life:2.6});
 if(level===2)shots.push({enemy:true,x:b.x+90,y:b.y,z:10,v:-240,life:2.6,echo:true})
 tone(312,.19,'sawtooth',.025,70)
 }
 for(const h of alive())if(Math.abs(h.x-b.x)<range+22&&Math.abs(h.y-b.y)<25&&h.z<25)asPlayer(h,()=>damage(b.x))
 }
 if(mode!=='play')return
 }
 if(bots[0]?.spawn&&bots[0].hp>0){
 bots[0].spawn=false;bots.push({...bots[0],x:gates[3]-73,y:320,boss:false,max:3,hp:3,punk:false,cd:1.1})
 }
 shots=shots.filter(s=>{
 if(s.enemy&&stopped)return true
 if(!s.enemy&&s.z<62&&breakAt(s.x,s.y,18))return false
 if(s.id===12||s.lunar){
 let b=bots.find(a=>a.hp>0&&(a.x-s.x)*s.v>=0)
 if(b){s.y+=clamp(b.y-s.y,-dt*210,dt*210);s.z+=(43-s.z)*dt*9}
 }
 s.life-=dt;s.x+=dt*s.v
 if(s.enemy){
 for(const h of alive())if(Math.abs(s.x-h.x)<24&&Math.abs(s.y-h.y)<31&&h.z<22){
   if(s.sniper12&&h.input.guard&&!h.inv&&!h.attack&&!h.dash&&!h.z&&elapsed-h.guarded<=.29){
    asPlayer(h,()=>defend(s.x))
    Object.assign(s,{enemy:false,owner:h,v:-s.v*2,z:38,life:1.2,heavy:true,id:h.id,color:heroes[h.id][3],seen:new Set(),return12:true})
    burst(h.x,h.y-80,cyan,8,'RIFLESSO!');score+=150;return true
   }
   asPlayer(h,()=>damage(s.x));return false
  }
 }else{
 for(let a of crates)if(canBreak(a)&&Math.abs(a.x-s.x)<24&&Math.abs(a.y-s.y)<(a.mission?40:30)&&s.z<58){asPlayer(s.owner,()=>smash(a));return false}
 for(let b of bots)if(b.hp>0&&Math.abs(b.x-s.x)<(b.boss?53:27)&&Math.abs(b.y-s.y)<(b.boss?42:29)&&s.z<(b.boss?143:82)){if(!asPlayer(s.owner,()=>projectile(s,b)))return false}
 }
 return s.life>0
 })
 if(mode!=='play')return
 bots=bots.filter(b=>b.hp>0)
 if(room){updateRoom();moveCamera(dt);return}
 if(stage===3&&locked&&!bots[0]?.boss)bots=[]
 if(survival&&locked&&!bots.length){
  shots=[]
  round++;stage=(round-1)%4;reinforcements=0
  for(const h of alive()){h.x=clamp(h.x,155,300);h.hp=Math.min(8,h.hp+1)}
  if(round%4===1)level=(level+1)%chapters.length
  wave();reinforcements=0;announce('ONDATA '+round);return
 }
 if(locked&&!bots.length){
 if(reinforcements){reinforcements--;wave(true);return}
 let obj=crates.find(a=>a.mission&&!a.got&&a.x===gates[stage]+73)
 if(obj){
 if(calltime<.1)announce((obj.x<p.x?'< ':'')+ (level===23?(mirrorTouch()?'TOCCA L’ANELLO':'COLPISCI IL BLOCCO'):targetHints[level])+(obj.x>=p.x?' >':''),.65)
 return moveCamera(dt)
 }
 locked=false;stage++;shots=shots.filter(s=>!s.enemy)
 if(stage<4)for(const h of alive())h.hp=Math.min(8,h.hp+(path10[14]===2?3:2))
 if(stage===4){finish=1.45;announce(recoveries[level],1.5)}
 else {p.radioUntil=elapsed+3.45;calltime=0;saveStage();const line=calls[level]?.[stage-1];if(line)sayIT(line[0],line[1])}
 }
 moveCamera(dt)
}
function moveCamera(dt){
 if(mate){
  const center=(p.x+mate.x)/2
  const to=room?roomWidth:end
  const front=locked?Math.max(p.x,mate.x,...bots.map(b=>b.x)):Math.max(p.x,mate.x)
  cam=to<=view?(to-view)/2:clamp(Math.max(center-view*.46,front-view+60),0,Math.min(to-view,Math.max(0,Math.min(p.x,mate.x)-50)))
  return
 }
 if(room){cam=view>=roomWidth?(roomWidth-view)/2:clamp(p.x-view/2,0,roomWidth-view);return}
 let target=p.x-Math.min(view*.30,136)
 if(locked)target=clamp(target,Math.max(p.x,...bots.map(b=>b.x))-view+65,Math.min(p.x,...bots.map(b=>b.x))-58)
 cam=clamp(cam+(target-cam)*Math.min(1,dt*10),0,end-view)
 cam=clamp(cam,Math.max(0,p.x-view+60),Math.max(0,Math.min(end-view,p.x-60)))
}

function shadow(x,y,r){
 c.fillStyle='#050220ac';c.beginPath();c.ellipse(x,y,r,r*.23,0,0,Math.PI*2);c.fill()
}
function player(){
 if(p.legendUntil>elapsed)wings(p)
 shadow(p.x,p.y,choice===1?44:31)
 c.save();c.translate(Math.round(p.x),Math.round(p.y-p.z));c.scale(p.dir,1)
 if(!reduced&&p.inv>0&&Math.floor(p.inv*10)%2)c.globalAlpha=.5
 if(!reduced&&!p.z){
  if(p.hurt)c.translate(-4,1)
  else if(p.attack&&!p.throwTime){
   const f=1-clamp(p.attack/(p.span12||.17),0,1)
   c.translate((choice===1?3:7)*Math.sin(Math.PI*f),0)
  }else if(p.walk&&choice!==1&&!(choice===18&&forge.data.chair))c.translate(0,-Math.abs(Math.sin(p.walk*9*Math.PI))*2)
 }
 fighterPose()
 if(choice>0){
 if(choice===1&&(p.walk||p.z))for(let i=0;i<6;i++)rect(-38-i*3,-17+(i%2)*5,rand(6,14),3,i%2?pink:cyan)
 drawFighter(choice,elapsed,p.walk,p.z,p.kick?0:p.attack,p.strike,p.hurt>0)
 }else{
 c.scale(1.1,1.1)
 let f=p.hurt>0?5:p.kick?3:p.attack?4:p.z?3:p.walk?1+(Math.floor(p.walk*9)%2):0
 let cx=[256,250,260,235,185,255][f],cy=[475,450,473,380,480,474][f]
 c.save()
 if(f===4){c.translate(0,-45);c.rotate([-.12,.13,-.25][p.strike]*p.attack*4);c.translate(0,45)}
 if(ok(pic.adriano))c.drawImage(suit10(pic.adriano,0,true),(f%3)*512,Math.floor(f/3)*512,512,512,-cx*.23,-cy*.23,512*.23,512*.23)
 c.restore()
 if(f===4)for(let i=0;i<23;i++){
 let a=i*.061-.68;rect(8+Math.cos(a)*68,-56+Math.sin(a)*44*(p.strike===1?-1:1),3+i*.14,p.strike===2?5:3,i<14?p.strike===2?gold:cyan:'#fff')
 }
 }
 if(choice)strike12()
 c.restore()
 fighterEffects()
 if(p.power>0)powerArt()
 if(boost>0){
 for(let j=0;j<3;j++){c.beginPath();c.strokeStyle=j%2?pink:cyan;c.lineWidth=3;c.arc(p.x,p.y-52,((1.3-boost)*315+j*120)%360,0,Math.PI*2);c.stroke()}
 }
}
function robot(b){
 if(level&&(b.boss||!b.punk)){machine(b);return}
 if(b.punk){streetBot(b);return}
 let scale=b.boss?2.16:1,shell=b.boss?'#802e92':'#413779',led=b.aim?gold:pink
 shadow(b.x,b.y,23*scale)
 c.save();c.translate(Math.round(b.x),Math.round(b.y));c.scale(scale,scale)
 let bob=Math.round(Math.sin(b.t*5)*2)
 c.translate(0,bob)
 for(let sign of [-1,1]){
 c.save();c.scale(sign,1)
 for(let j=0;j<6;j++)rect(4+j*2,-54-j*2,3,4,'#a4a4ef')
 box(12,-68,7,7,2,led)
 box(20,-41,12,23,3,ink);rect(23,-36,6,16,shell)
 box(24,-28,11,14,2,'#191339');rect(26,-26,7,6,led)
 box(6,-16,11,10,2,'#141228');rect(8,-14,7,6,'#7b66b2')
 rect(10,-6,4,3+bob,cyan);c.restore()
 }
 box(-26,-55,52,42,6,'#0e0922')
 box(-24,-53,48,38,5,b.flash>0?'#fff':shell)
 rect(-19,-52,39,2,'#c6aedc')
 box(-21,-49,42,27,4,'#13122b')
 box(-19,-47,38,23,3,b.aim?'#651336':'#241335')
 for(let j=0;j<5;j++)rect(-17,-44+j*4,34,1,'#482356')
 for(let i=0;i<4;i++){rect(-15+i*3,-43+i*2,4,5,led);rect(12-i*3,-43+i*2,4,5,led)}
 rect(-9,-32,18,4,led)
 for(let i=-6;i<9;i+=5)rect(i,-32,2,4,ink)
 for(let j=0;j<3;j++)rect(-17+j*4,-20,2,3,ink)
 rect(10,-20,6,3,cyan)
 if(b.aim)label('!',0,-66,12,gold)
 c.restore()
 if(!b.boss){rect(b.x-17,b.y-80,34,4,ink);rect(b.x-16,b.y-79,32*b.hp/b.max,2,pink)}
}
function helix(item){
 let y=item.y-40+Math.sin(elapsed*3+item.x)*4;
 shadow(item.x,item.y,11)
 for(let j=0;j<12;j++){
 let a=Math.sin(j*.5+elapsed*3)*8
 if(j%2===0)rect(item.x-Math.abs(a),y+j*2,2*Math.abs(a),2,'#dbfbff')
 rect(item.x+a-2,y+j*2,4,4,cyan);rect(item.x-a-2,y+j*2,4,4,gold)
 }
}
function render(){
 let scale=Math.min((eyes.active()?H-eyes.height():H*(touch?.73:1))/360,W/410)
 view=Math.min(W/scale,1100)
 let w=view*scale,h=360*scale,top=eyes.active()?(H-eyes.height()-h)/2:(H-h)*(touch?(W>H?.09:.38):.5)
 eyes.viewport(scale,top,(W-w)*.5)
 rect(0,0,W,H,'#0a0521')
 c.save();c.translate((W-w)*.5,top);c.scale(scale,scale);c.beginPath();c.rect(0,0,view,360);c.clip()
 c.save()
 if(!reduced&&shake>0)c.translate(Math.round(shake*Math.cos(elapsed*150)),Math.round(shake*Math.sin(elapsed*106)*.65))
 if(room)apartment();else if(level===0)city();else if(level===1)laboratory();else if(level===2)concert();else if(level<5)relayHall();else if(level<8)nightBackdrop(nightMissions[level-5]);else if(level===8)studioBackdrop();else if(level===9)coastBackdrop();else if(level>=20){panorama();ensemble()}else futureBackdrop()
 c.save();c.translate(-Math.round(cam),0)
 if(!room){
 drawHouses();streetProps()
 for(let i=0;i<end;i+=64){rect(i,348,42,2,'#48dcffa6');rect(i+8,351,26,1,'#e8c1ff9d')}
 for(let x of rails){
 for(let d of [8,148,298]){rect(x+d,274,6,31,ink);rect(x+d,274,2,31,cyan);rect(x+d-5,302,16,4,ink)}
 rect(x,273,310,7,ink);rect(x,273,310,3,cyan);rect(x,278,310,1,pink)
 }
 }
 if(level===9)for(const a of crates)if(a.mission)beacon(a.x,a.y,a.got)
 if(level>=10&&isContact())for(const a of crates)if(a.mission&&!a.got&&(level!==23||a.x===gates[stage]+73))futureTarget(a.x,a.y)
 for(let a of crates)if(canBreak(a)){
 if(a.mission){missionObject(a);continue}
 let x=a.x,y=a.y;shadow(x,y,26);box(x-22,y-45,44,45,5,ink);box(x-19,y-42,38,38,4,'#814433')
 for(let d of [-17,12]){rect(x+d,y-40,5,34,gold);rect(x-17,y-23+d,34,5,'#ffb13a')}
 label('?',x,y-22,15,'white')
 }
 drawZones();warnings12();drawItems()
 let stack=party().map(h=>[h.y+.01,()=>drawTeammate(h)])
 for(let b of bots)stack.push([b.y,()=>drawEnemy(b)])
 for(let a of pickups)if(!a.got)stack.push([a.y,()=>helix(a)])
 stack.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]())
 drawThrows()
 for(let s of shots){
 let x=s.x,y=s.y-s.z
 if(s.enemy){box(x-10,y-10,20,20,5,pink);box(x-6,y-6,12,12,4,gold);rect(x-3,y-3,6,6,'white')}
 else if(s.id!==1)shotArt(s)
 else{
 let dir=Math.sign(s.v)
 for(let i=0;i<3;i++)rect(x-dir*(17+i*7)-4,y-2+i,9,4-i,s.heavy?'#ff753cc0':'#72faff91')
 rect(x-10,y-2,20,4,s.heavy?'#ff8a28':gold);rect(x-10,y-2,20,1,'white');rect(x+8*dir-2,y-3,6,6,'#fff')
 }
 }
 for(let a of fx)if(a.spark)impact(a.x,a.y,a.life,a.heavy)
 else if(a.free){musician(a.x,a.y,1);punchText(a.msg,a.x,a.y-70,10)}
 else if(a.msg){
 punchText(a.msg,a.x,a.y,12,a.col)
 }else rect(a.x,a.y,a.size,a.size,a.col)
 c.restore()
 if(!level&&!room)foreground();weather();c.restore()
 if(mate)teamHUD();else arcadeHUD()
 interactionHUD()
 if(!survival&&!room&&stage!==3&&calltime<=0&&!locked&&!(elapsed<p.radioUntil)){
  box(view/2-Math.min(view-16,322)/2,82,Math.min(view-16,322),mate?31:17,4,'#0a0521e8')
  const goals=party().map(h=>challenge10[h.id][2]+'  '+(h.progress10||0)+'/'+challenge10[h.id][1])
  goals.forEach((v,i)=>print((i?'2P  ':'1P  ')+v+(i?'':'   SOS '+rescued10+'/3'),view/2,90+i*14,11,i?cyan:gold,Math.min(310,view-26)))
 }
 const activeForms=party().filter(h=>h.legendUntil>elapsed)
 if(activeForms.length)print(activeForms.map(h=>mirrors[h.id][3]+' '+Math.ceil(h.legendUntil-elapsed)+'s').join('   /   '),view/2,340,13,gold,view-24)
 if(timeStop10>0)label('TEMPO SOSPESO',view/2,154,10,cyan)
 if(stage===3&&locked&&bots[0]){
 let b=bots[0],x=view/2
 box(x-110,80,220,24,4,ink);label(bosses[level]+' / '+(b.form||1)+'-3',x,87,8,pink);for(let n of [1,2])rect(x-104+208*n/3,94,2,7,ink);rect(x-104,95,208,5,'#42214d');rect(x-104,95,208*b.hp/b.max,5,pink)
 }
 if(calltime>0){
 let y=stage===3&&locked?128:111
 punchText(callout,view/2,y,Math.min(17,(view-28)/callout.length))
 }else if(room){
 const hint=room.clear?room.roof?'SCORCIATOIA  >':room.parent?'ASCENSORE O VARCO  >':'SALI O ESCI  >':'LIBERA LA CASA'
 box(view/2-92,98,184,20,3,ink)
 label(hint,view/2,108,10,cyan)
 }else if(!locked){
 if(stage>0&&stage<=3&&elapsed<p.radioUntil)transmission()
 let x=view-61+Math.sin(clock*6)*5
 punchText('VAI',x-4,145,16,gold)
 for(let i=0;i<2;i++)for(let j=0;j<7;j++)rect(x+29+i*10-Math.abs(j-3)*3,136+j*3,7,4,i?'#ff6829':gold)
 }else if((stage===0||stage===3)&&elapsed<6){
 let t=eyes.prompt()|| (eyes.active()?'FISSA UN BERSAGLIO':stage===3?(touch?'SALTA GLI IMPULSI':'SPAZIO PER SALTARE'):(touch?'TIENI PREMUTO AZIONE':'TIENI PREMUTO X'))
 box(view/2-104,116,208,21,3,'#0c0931cd');label(t,view/2,126,9,'white')
 }
 cinema();if(liftTime>0)elevator10();c.restore()
}
let previous
function frame(t){
 let dt=Math.min(.05,(t-(previous??t))/1000);previous=t;clock+=dt
 if(eyes.tick(t)){requestAnimationFrame(frame);return}
 if(regia.active())regia.tick(dt)
 dt*=eyes.rate();pollPads();music()
 if(mode==='play'&&(!ok(pic.street)||party().some(a=>a.id!==18&&!(usesCard(a.id)?cardLayers(a.id):ok(a.id?framesFor(a.id)[0]:pic.adriano))))){
 rect(0,0,W,H,ink)
 label('CARICAMENTO...',mid,H*.5,16*U,cyan);requestAnimationFrame(frame);return
 }
 if(mode==='ride')rideTick13(dt)
 if(mode==='roof')roofStep(dt)
 if(mode==='play'&&!eyes.waiting())update(dt)
 if(mode==='play')render()
 else{
 rect(0,0,W,H,'#0e092b');scenery()
 if(mode==='home')home();else panel()
 }
 requestAnimationFrame(frame)
}
resize();requestAnimationFrame(frame)


function stepHero(dt){
 p.energy=Math.min(100,p.energy+dt*(2+stats11(choice).skills[1]*2+(elapsed<p.rhythm11?10:0)))
 tickSupport(dt)
 for(let k of ['attack','buffer','cd','inv','throwTime','hurt','kick','slide','lunge'])p[k]=Math.max(0,(p[k]||0)-dt)
 let dx=(+!!keys.right)-(+!!keys.left),dy=(+!!keys.down)-(+!!keys.up)
 if(dx&&!p.attack)p.dir=dx
 let oldX=p.x,oldY=p.y
 p.dash=Math.max(0,p.dash-dt)
 let speed=p.dash?p.dashDir*450:dx*(1+.08*stats11(choice).skills[0])*(p.rail?350:heroes[choice][4])*(choice===4&&p.power>0?1.5:1)
 if(p.kick)speed=p.kickDir*250
 if(keys.guard&&!p.dash)speed*=.3
 if(p.dash)burst(p.x,p.y-14,cyan,2)
 if(!room&&!locked&&stage>0&&p.x<gates[stage]-145&&!p.dash&&!p.rail&&dx===1)speed*=1.32
 p.x=clamp(p.x+speed*dt,locked?gates[stage]-105:38,room?roomWidth-35:locked?gates[stage]+258:end-35)
 if(stage===3&&locked&&bots[0])p.x=Math.min(p.x,bots[0].x-80)
 p.y=clamp(p.y+dy*dt*100,268,336)
 const mx=p.x-oldX,my=p.y-oldY,moved=Math.hypot(mx,my)
 p.walk=moved?p.walk+dt:0
 if((choice===1||choice===18&&forge.data.chair)&&(!p.z||p.rail))p.travel+=moved*(mx?Math.sign(mx)*p.dir:Math.sign(my))/1.13
 let prevZ=p.z
 p.vz-=940*dt;p.z=Math.max(0,p.z+p.vz*dt);if(!p.z){p.vz=0;p.double=p.airKick=false}
 if(!room&&prevZ>=32&&p.z<=32&&Math.abs(p.y-305)<24&&rails.some(x=>p.x>=x&&p.x<x+310)){
 if(!p.rail){score+=250;announce('GRIND! +250',.8)}
 p.z=32;p.vz=0;p.rail=true
 if(dx)burst(p.x,p.y-p.z,gold,1)
 }else p.rail=false
 if(prevZ>=50&&p.z<50)for(let b of bots)if(!b.boss&&Math.abs(p.x-b.x)<42&&Math.abs(p.y-b.y)<26){
 hit(b,4);p.vz=295;p.z=51;tone(340,.17,'square',.04,820);break
 }

 if(isContact())for(const a of crates)if(a.mission&&!a.got&&(level!==23||a.x===gates[stage]+73)&&Math.abs(a.x-p.x)<34&&Math.abs(a.y-p.y)<45&&p.z<34)smash(a)
 if(choice===3)for(let a of pickups)if(!a.got&&Math.abs(a.x-p.x)<103){a.x+=(p.x-a.x)*dt*6;a.y+=(p.y-a.y)*dt*6}
 if((keys.fire||p.buffer||(career11.assist&&bots.some(b=>b.hp>0&&Math.abs(b.x-p.x)<72&&Math.abs(b.y-p.y)<24&&(b.x-p.x)*p.dir>=0)))&&!keys.guard&&!p.cd)attack()
 for(let item of pickups)if(!item.got&&Math.abs(p.x-item.x)<26&&Math.abs(p.y-item.y)<23&&p.z<39){
 task10("dna");item.got=true;collected++;score+=150;p.energy=Math.min(100,p.energy+23);p.hp=Math.min(8,p.hp+1)
 burst(item.x,item.y-36,cyan,12,'+150');tone(600,.21,'square',.032,1180)
 }
}
