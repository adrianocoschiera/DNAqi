// Both fighters share the world, camera, score and mission state.
let duo=false, pickingTwo=false, firstPick=0, partner=1, mate=null, keys2={}
let saved, cleared=[], records=[], difficulty=1, survival=false, round=1, costumes=0, voice=true, musicOn=true, resumeStage=null, unlockNotice=""
let spotlight=0, spotlightId=0, linked=0, slowMo=0, focusIndex=0, gamepadState=[]
const difficulties=['RELAX','ARCADE','ESPERTO']
try{
 const data=JSON.parse(localStorage.custodi8||'{}')
 saved=data.saved;cleared=data.cleared||[];records=data.records||[]
 difficulty=data.difficulty??1;costumes=Number(data.costumes)||0;voice=data.voice??true;musicOn=data.musicOn??true
}catch{}
function persist(){
 try{localStorage.custodi8=JSON.stringify({saved,cleared,records,difficulty,costumes,voice,musicOn})}catch{}
}
function checkpoint(next=false){
 if(survival)return
 saved={path10:next&&level===chapters.length-1?{}:{...path10},level:next?(level+1)%chapters.length:level,bank:next?(level===chapters.length-1?0:score):bank,choice,duo,partner,difficulty}
 persist()
}
function restoreRun(){
 if(!saved)return
 path10={...saved.path10}
 ;({level,bank,choice,duo,partner,difficulty}=saved)
 survival=pickingTwo=false;resumeStage=saved.sector;if(resumeStage)start();else beginStory()
}
function newGame(two){
 path10={}
 duo=two;pickingTwo=false;bank=level=slide=0;round=1
 if(survival)setMode('select');else regia.enter('film','select')
}
function confirmHero(){
 if(duo&&!pickingTwo){
  firstPick=choice;pickingTwo=true;selectHero(partner===choice?choice+1:partner);return
 }
 if(pickingTwo){
  if(firstPick===choice){tone(110);return}
  partner=choice;choice=firstPick;pickingTwo=false
 }
 if(survival)start();else beginStory()
}
function backSelect(){
 if(pickingTwo){choice=firstPick;pickingTwo=false;layout()}else setMode('home')
}
function pickMap(i){
 if(survival)round=1
 bank=0;level=i;setMode('select')
}
function asPlayer(hero,fn){
 if(!hero||hero===p)return fn()
 const prev=p,id=choice,held=keys
 p=hero;choice=hero.id;keys=hero.input
 try{return fn()}finally{p=prev;choice=id;keys=held}
}
const party=()=>mate?[p,mate]:[p]
const alive=()=>party().filter(a=>a.hp>0)
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function startTeam(){
 spotlight=linked=slowMo=0
 Object.assign(p,{id:choice,input:keys,slot:1,combo:0})
 mate=duo?{...p,id:partner,x:126,y:282,input:keys2,slot:2}:null
 if(mate)cast(partner)
 cast(choice);if(!resumeStage)checkpoint()
}
function keyForTwo(code){
 return ({KeyW:'up',KeyS:'down',KeyA:'left',KeyD:'right',KeyF:'fire',KeyG:'jump',KeyH:'ult',KeyT:'grab',KeyY:'door',KeyB:'guard'})[code]
}
function teamPress(hero,k){
 if(!hero||hero.hp<=0||!k||mode!=='play'||finish)return
 asPlayer(hero,()=>press(k))
}
function pollPads(){
 if(typeof navigator==='undefined'||!navigator.getGamepads)return
 let devices
 try{devices=Array.from(navigator.getGamepads()).filter(Boolean)}catch{return}
 for(let i=0;i<2;i++){
  const gp=devices[i],hero=i?mate:p,prev=gamepadState[i]||{}
  const b=n=>!!gp?.buttons[n]?.pressed
  const now={left:b(14)||gp?.axes[0]<-.45,right:b(15)||gp?.axes[0]>.45,up:b(12)||gp?.axes[1]<-.45,down:b(13)||gp?.axes[1]>.45,
    jump:b(0),fire:b(2),guard:b(1),ult:b(3),grab:b(4),door:b(5),start:b(9)}
  gamepadState[i]=now
  for(const k in now){
   if(prev[k]===now[k])continue
   if(!now[k]){if(prev[k]&&hero?.input)delete hero.input[k];continue}
   if(mode==='ride'){
    if(ride13.phase!=='live'&&(k==='jump'||k==='start'))menu.children[0]?.onclick()
    else if(k==='guard'&&ride13.phase!=='live')exit13()
    else input13(k==='start'?'pause':k==='jump'?'fire':k)
   }
   else if(mode==='train'&&car11===3&&(k==='fire'||k==='ult'))menu.children[k==='fire'?1:2]?.onclick()
   else if(mode==='home'&&k==='ult'){car11=0;setMode('train')}
   else if(mode==='roof'&&['up','down'].includes(k))shift11(k==='up'?-1:1)
   else if(mode==='roof'&&k==='guard')setMode('train')
   else if(mode==='train'&&['left','right'].includes(k)){car11=(car11+(k==='left'?4:1))%5;setMode('train')}
   else if(mode==='train'&&['up','down'].includes(k)){choice=(choice+(k==='up'?18:1))%19;setMode('train')}
   else if(mode==='train'&&k==='guard')setMode('home')
   else if(mode==='train'&&(k==='fire'||k==='ult')&&[1,4].includes(car11))menu.children[k==='fire'?1:2]?.onclick()
   else if(mode==='play'){
    if(k==='start')setMode('pause');else teamPress(hero,k)
   }else if(mode==='select'&&['up','down','left','right'].includes(k)){
    selectHero(choice+({up:-6,down:6,left:-1,right:1})[k])
   }else if(mode==='home'&&k==='fire')newGame(true)
   else if(mode==='finale'&&k==='fire'&&Array.isArray(script()[slide][3]))decide10(2)
   else if(k==='start'||k==='jump')menu.children[0]?.onclick()
   else if(k==='guard'&&mode==='select')backSelect()
  }
 }
}
function enterTogether(){
 const other=p.slot===2?lead:mate
 const before=room
 useDoor()
 if(room!==before&&other){
  Object.assign(other,{x:p.x+24,y:274,z:0,vz:0,dash:0,rail:false,inv:1,support:p.x+24})
 }
}
let lead
function coordinate(){
 if(!mate)return
 const front=p.x>=mate.x?p:mate,back=front===p?mate:p
 const gap=Math.min(view-140,300)
 if(front.x-back.x>gap)back.x=front.x-gap
 if(locked)for(const h of party())h.x=Math.max(gates[stage]-105,h.x)
}
function revive(){
 const other=p.slot===2?lead:mate
 if(!other||other.hp>0||distance(other,p)>78)return false
 other.hp=4;other.inv=1.6;other.z=other.vz=0;other.power=0
 burst(other.x,other.y-55,cyan,24,'+4 HP')
 announce(names[other.id]+' DI NUOVO IN PIEDI!',1.2);tone(330,.5,'triangle',.1,990)
 return true
}
function powerStart(){
 task10("ult");spotlight=reduced?0:.88;spotlightId=choice
 const other=p.slot===2?lead:mate
 if(other?.hp>0&&elapsed-other.activated<1.6){
  linked=1.55;combo11(other)
 }
 p.activated=elapsed
}
function defend(from){
 if(!keys.guard||p.z||p.dash||p.attack)return false
 p.dir=Math.sign(from-p.x)||p.dir
 const perfect=elapsed-p.guarded<=.29
 p.inv=perfect?.58:.22
 burst(p.x+p.dir*26,p.y-43,cyan,10,perfect?'RIPOSTA!':'PARATA')
 task10("guard");if(perfect){
  task10("perfect")
  p.energy=Math.min(100,p.energy+20)
  p.strike=1;p.attack=.17
  for(const b of bots)if(distance(p,b)<142)hit(b,8,true)
 }else p.energy=Math.max(0,p.energy-6)
 tone(700,.12,'triangle',.06,180)
 return true
}
function grapple(){
 if(p.carry||p.z||p.dash||p.throwTime>0)return false
 const victim=bots.find(b=>b.hp>0&&!b.boss&&!b.toss&&distance(p,b)<68)
 if(!victim)return false
 const dir=keys.left?-1:keys.right?1:p.dir
 p.dir=dir;p.throwTime=.48;p.inv=.55;p.cd=.4;p.attack=.24;p.strike=2
 task10('grab')
 victim.toss={age:0,origin:p.x,y:p.y,dir,owner:p,seen:new Set()}
 victim.aim=victim.warn12=victim.rush12=victim.arc12=0;victim.launch12=null
 burst(victim.x,victim.y-52,gold,6,'PRESA!')
 return true
}
function tossTick(b,dt){
 const t=b.toss;t.age+=dt
 const r=clamp((t.age-.18)/.52,0,1)
 b.x=clamp(t.origin+t.dir*(t.age<.18?28*Math.cos(t.age*31):21+220*r),34,room?roomWidth-34:end-30)
 b.y=t.y;b.lift=t.age<.18?t.age*395:71*(1-r)+170*r*(1-r)
 if(r<=0)return
 asPlayer(t.owner,()=>{
  for(const a of bots)if(a!==b&&a.hp>0&&!t.seen.has(a)&&distance(a,b)<58){
   t.seen.add(a);hit(a,10,true);burst(a.x,a.y-40,gold,6,'DOPPIO!')
  }
  if(r===1){
   b.toss=null;b.lift=0;hit(b,12,true);burst(b.x,b.y-8,gold,19)
  }
 })
}
function drawEnemy(b){
 c.save()
 if(b.toss){
  c.translate(b.x,b.y-b.lift-40);c.rotate(b.toss.dir*b.toss.age*9);c.translate(-b.x,40-b.y)
 }else if(b.launch12&&!reduced){
  c.translate(b.x,b.y-(b.arc12||0)-40);c.rotate(b.launch12.dir*(b.arc12||0)*.023);c.translate(-b.x,40-b.y)
 }else if(b.stun>0&&!b.boss&&!reduced){
  c.translate(b.x,b.y);c.rotate(Math.sign(b.vx)*b.stun*1.6);c.translate(-b.x,-b.y)
 }
 if(b.boss)titan(b);else robot(b);c.restore()
}
function drawTeammate(h){
 asPlayer(h,()=>{
  c.save()
  if(p.hp<=0){
   label(p.slot===1?'Y AIUTO':'E AIUTO',p.x,p.y-68,9,gold)
   c.globalAlpha=.6;c.translate(p.x,p.y);c.rotate(-1.25);c.translate(-p.x,-p.y)
  }else if(mate){
   const col=p.slot===1?gold:cyan
   label(p.slot+'P',p.x,p.y-p.z-147,9,col)
   polygon([p.x-5,p.y-p.z-140,p.x+5,p.y-p.z-140,p.x,p.y-p.z-135],col)
  }
  player()
  if(p===mate&&p.carry)itemArt(p.carry.kind,p.x,p.y-p.z-132)
  c.restore()
 })
}
function teamHUD(){
 const w=Math.min(182,(view-100)/2)
 for(const h of party()){
  const x=h.slot===1?8:w+14,col=h.slot===1?gold:cyan
  box(x,7,w,44,4,ink);face(h.id,x+4,11,36)
  label(h.slot+'P '+names[h.id],x+44,17,Math.min(10,(w-45)/(names[h.id].length+3)),col,'left')
  rect(x+44,27,w-50,9,'#531b38');rect(x+44,27,(w-50)*h.hp/8,9,col)
  rect(x+44,39,w-50,5,'#433a6c');rect(x+44,39,(w-50)*h.energy/100,5,h.energy===100?'white':'#178fed')
 }
 box(8,53,2*w+6,19,3,ink)
 const n=(room?outside.crates:crates).filter(a=>a.mission&&a.got).length
 label(digits(score)+'  DNA '+collected+'/8   '+(survival?'ONDATA '+round:objectiveNames[level]+' '+(level?n:Math.min(3,stage+1))+'/3'),w+10,62,9,cyan)
 if(chain>1)punchText(chain+' HIT!',view-8,67,13,gold,'right')
}
function cinema(){
 if(linked>0&&mate){
  for(let i=0;i<48;i++){
   let f=i/47,x=p.x+(mate.x-p.x)*f-cam,y=p.y+(mate.y-p.y)*f-50
   for(const d of [-1,1])rect(x,y+Math.sin(f*13+elapsed*11)*d*24,4,4,d===1?cyan:gold)
  }
 }
 if(spotlight<=0)return
 const col=heroes[spotlightId][3],y=132
 c.save()
 c.globalAlpha=Math.min(1,spotlight*7)
 polygon([0,y,view,y-16,view,y+43,0,y+60],col)
 polygon([0,y+3,view,y-13,view,y+40,0,y+57],ink)
 for(let i=0;i<9;i++)rect((i*93+spotlight*460)%view,y+i*4,25,1,col+'80')
 surge10(spotlightId,y,col)
 face(spotlightId,16,y-7,71)
 punchText(linked>0?link11:heroes[spotlightId][1],(view+80)/2,y+22,Math.min(20,(view-104)/heroes[spotlightId][1].length),col)
 c.restore()
}

function saveStage(){
 if(survival||!saved)return
 saved.sector={rescued10,stage,score,collected,items:pickups.map(a=>!!a.got),boxes:crates.map(a=>!!a.got),objects:sceneryObjects.map(a=>a.hp),props:props.map(a=>({...a})),homes:houses.map(a=>[!!a.clear,!!a.upper?.clear,!!a.upper?.rooftop?.clear]),team:party().map(h=>[h.x,h.y,h.hp,h.energy,h.carry,h.progress10])}
 persist()
}
function loadStage(a){
 rescued10=a.rescued10||0
 stage=a.stage;score=a.score;collected=a.collected
 pickups.forEach((v,i)=>v.got=a.items[i]);crates.forEach((v,i)=>v.got=a.boxes[i])
 sceneryObjects.forEach((v,i)=>v.hp=a.objects[i]??v.hp);props=a.props.map(v=>({...v}))
 houses.forEach((h,i)=>{
  if(a.homes[i]?.[0])Object.assign(h,{clear:true,bots:[],crates:[],props:[]})
  if(a.homes[i]?.[1])h.upper={...h,parent:h,style:(h.style+1)%3,exit:h.exit+225}
  if(a.homes[i]?.[2])h.upper.rooftop={...h.upper,parent:h.upper,roof:true,exit:h.exit+540}
 })
 party().forEach((h,i)=>{[h.x,h.y,h.hp,h.energy,h.carry,h.progress10]=a.team[i];h.inv=1})
 moveCamera(1)
}

const challenge10=[
 ['finish',2,'Chiudi 2 combo da sei'],['hit',14,'Metti a segno 14 colpi'],['save',3,'Salva 3 persone'],['dna',6,'Raccogli 6 eliche'],['air',4,'Esegui 4 attacchi in aria'],['guard',3,'Para 3 attacchi'],['throw',3,'Lancia 3 oggetti'],['perfect',1,'Esegui una riposta'],['heavy',6,'Centra 6 colpi forti'],['ult',3,'Usa 3 volte il potere'],['box',5,'Apri 5 casse'],['grab',2,'Esegui 2 prese'],['dna',8,'Raccogli 8 eliche'],['save',2,'Salva 2 persone'],['slide',3,'Esegui 3 scivolate'],['box',7,'Apri 7 casse'],['ult',4,'Attiva 4 duplicazioni'],['hit',20,'Metti a segno 20 colpi']
]
function task10(event,h=p){
 if(survival||!h)return
 const [type,n]=challenge10[h.id]
 if(event!==type||h.progress10>=n)return
 h.progress10=(h.progress10||0)+1
 if(h.progress10===n){
  score+=1500;h.hp=Math.min(8,h.hp+2)
  burst(h.x,h.y-70,gold,20,'+1500')
  announce(names[h.id].toUpperCase()+' / PROVA SUPERATA',1.45)
 }
}
function rumble10(power){
 if(reduced||typeof navigator==='undefined')return
 try{
  const device=Array.from(navigator.getGamepads?.()||[]).filter(Boolean)[p.slot-1]
  const motor=device?.vibrationActuator
  const duration=Math.round(24+power*95)
  if(motor?.playEffect)motor.playEffect('dual-rumble',{duration,strongMagnitude:power,weakMagnitude:power*.6})?.catch(()=>{})
  else if(touch)navigator.vibrate?.(duration)
 }catch{}
}
function surge10(i,y,col){
 const progress=1-spotlight/.88
 c.save()
 c.beginPath();c.rect(0,y-9,view,67);c.clip()
 const x=view*.31+progress*view*.62
 for(let j=0;j<16;j++){
  const a=j*Math.PI/8+progress*(1+i%4),r=(22+j%4*10)*(1+progress)
  glint(x+Math.cos(a)*r,y+25+Math.sin(a)*r*.52,2+j%5,col)
 }
 c.translate(x,y+54);c.scale(.65,.65)
 drawFighter(i,clock,0,0,.12,2,false)
 c.restore()
}

// One specialist per wave. Warnings lock onto a lane, allowing a sidestep or a parry.
function tactic12(b,dx,dy,dt){
 if(!b.role12||b.boss||room)return false
 if(b.rush12>0){
  b.rush12-=dt;b.walking=true
  b.x=clamp(b.x+b.dir12*dt*375,gates[stage]-120,gates[stage]+265)
  for(const h of alive())if(Math.abs(h.x-b.x)<32&&Math.abs(h.y-b.y)<19&&h.z<22){
   b.rush12=0;asPlayer(h,()=>damage(b.x));break
  }
  if(b.rush12<=0){b.cd=1.6;b.hold=.42;b.walking=false}
  return true
 }
 if(b.warn12>0){
  b.warn12-=dt;b.walking=false
  if(b.warn12<=0){
   b.cd=2.2;b.punch=.19
   if(b.role12===1)b.rush12=.36
   else{
    shots.push({enemy:true,sniper12:true,x:b.x,y:b.y,z:19,v:b.dir12*175,life:1.75})
    tone(360,.12,'triangle',.04,100)
   }
  }
  return true
 }
 const dist=Math.abs(dx)
 if(!b.aim&&b.cd<=.55&&dist>56&&dist<(b.role12===1?150:230)&&Math.abs(dy)<29){
  b.dir12=Math.sign(dx);b.warn12=[1.05,.81,.65][difficulty];b.walking=false
  tone(540,.09,'triangle',.045,850);return true
 }
 return false
}
function warnings12(){
 for(const b of bots)if(b.hp>0&&!b.toss&&!(b.stun>0)&&(b.warn12>0||b.rush12>0)){
  const charge=b.role12===1,d=b.dir12,n=charge?145:305,x=b.x,y=b.y,col=charge?'#ffa23d':pink
  c.save();c.translate(x,y);c.scale(d,1)
  rect(0,-13,n,26,charge?'#ff8b1938':'#fa228435')
  for(let j of [-13,12])rect(0,j,n,2,col)
  for(let a=12;a<n-12;a+=24)polygon([a,-6,a+9,0,a,6,a+4,0],col)
  c.restore()
  if(b.warn12>0){
   box(x-36,y-111,72,19,4,ink);label(charge?'CARICA':'TIRO',x,y-102,10,col)
   rect(x-33,y-95,66*clamp(b.warn12/[1.05,.81,.65][difficulty],0,1),2,col)
  }
 }
}
function recoil12(b,dt){
 const r=b.launch12
 if(!r)return
 r.t+=dt
 const f=Math.min(1,r.t/.32)
 b.arc12=96*f*(1-f)
 b.x=clamp(b.x+r.dir*dt*(345-200*f),35,room?roomWidth-35:end-35)
 for(const a of bots)if(a!==b&&a.hp>0&&!a.boss&&!a.toss&&!r.seen.has(a)&&Math.abs(a.y-b.y)<27&&Math.abs(a.x-b.x)<43){
  r.seen.add(a);asPlayer(r.owner,()=>hit(a,4,true))
  score+=125;burst(a.x,a.y-62,gold,9,'DOMINO!')
 }
 if(f===1){b.launch12=null;b.arc12=0;b.stun=.16;b.vx=0;burst(b.x,b.y,gold,6)}
}
