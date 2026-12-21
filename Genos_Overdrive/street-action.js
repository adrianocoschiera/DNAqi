let houses, room, outside, props, flying
const roomWidth=610
const items=[
 {name:'SGABELLO',color:'#f7a94c',damage:10,radius:55},
 {name:'VALIGIA',color:'#fb6261',damage:13,radius:65},
 {name:'COPERTONE',color:'#70efff',damage:8,radius:46}
]
function resetStreet(){
 room=outside=null
 flying=[]
 const addresses=survival?[]:[0,8,9,18].includes(level)?[164,1120,2340,3620]:[1,2,6].includes(level)?[1120,2340]:[]
 houses=addresses.map((x,i)=>({x,style:(level+i)%3,number:8+i*2,exit:x+155}))
 props=[110,420,754,1280,1530,1990,2600,2830,3380,3835].map((x,i)=>({x,y:[323,283,331,303][i%4],kind:(level+i)%3}))
}
function nearestItem(){
 return props.find(o=>Math.abs(p.x-o.x)<54&&Math.abs(p.y-o.y)<46)
}
function doorAtPlayer(){
 if(survivor10())return 'save'
 if(room?.parent&&!room.roof&&room.clear&&Math.abs(p.x-305)<46)return 'lift'
 if(room){
  if(room.clear&&!room.parent&&Math.abs(p.x-305)<46)return 'up'
  if(p.x<116)return room.parent?'down':'front'
  if(p.x>roomWidth-116)return room.clear?'back':'blocked'
 }else if(!locked){
  return houses.find(a=>Math.abs(a.x-p.x)<53)
 }
}
function useDoor(){
 const door=doorAtPlayer()
 if(finish||p.z>0||liftTime>0)return
 if(door==='save')return rescue10()
 if(!door){announce('CERCA LA PORTA AZZURRA',.85);return}
 if(door==='blocked'){announce('LIBERA LA CASA!',.85);return}
 if(room){
  room.bots=bots.filter(b=>b.hp>0)
  room.props=props
  room.crates=crates
  if(door==='lift'){
   room.rooftop??={parent:room,roof:true,number:room.number,x:room.x,exit:room.exit+315,style:room.style}
   room=room.rooftop;loadApartment(72);liftTime=reduced?0:.8
   announce('TETTO / LIBERA IL PASSAGGIO',2)
  }else if(door==='up'||door==='down'){
   if(door==='up'){
    room.upper??={style:(room.style+1)%3,number:room.number,parent:room,x:room.x,exit:room.exit+225}
    room=room.upper
   }else room=room.parent
   loadApartment(door==='up'?72:305)
  }else{
  p.x=door==='back'?Math.min(room.exit,gates[stage]-6):room.x
  if(p.x<room.x)p.x=room.x
  ;({crates,props,pickups,bots,shots,cam,flying}=outside)
  room=outside=null
  announce('DI NUOVO IN STRADA',.85)
  }
 }else{
  outside={crates,props,pickups,bots,shots,cam,flying}
  room=door
  loadApartment(72)
 }
 p.y=304;p.dash=0;p.dir=1;p.support=p.x;p.inv=Math.max(p.inv,.6)
 fx=[];targetBot=null;chain=chainTime=0
 moveCamera(1)
 tone(180,.18,'triangle',.09,630)
}
function loadApartment(entry){
  p.x=entry
  bots=room.bots??(room.parent?[265,355,486]:[334,486]).map((x,i)=>({
   x,y:i?326:285,boss:false,punk:!!i,hp:7,max:7,t:i,flash:0,cd:.7,aim:0,stun:0,vx:0,punch:0
  }))
  props=room.props??[{x:134,y:300,kind:room.style},{x:410,y:329,kind:(room.style+1)%3}]
  crates=room.crates??[{x:477,y:277}]
  pickups=[];shots=[];flying=[];cam=0
  announce(room.parent?(room.clear?'PASSAGGIO APERTO':'PIANO 2 / LIBERA IL VARCO'):room.clear?'CASA LIBERA':'LIBERA LA CASA!',1)
}
function useItem(){
 if(finish)return
 if(!p.carry){
  const prop=nearestItem()
  if(!prop||p.z>0){announce('AVVICINATI A UN OGGETTO',.7);return}
  p.carry=prop
  props.splice(props.indexOf(prop),1)
  tone(320,.13,'square',.028,680)
  return
 }
 const direction=p.dir
 const target=bots.filter(b=>b.hp>0&&(b.x-p.x)*direction>0)
  .sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0]
 const duration=clamp(target?Math.abs(target.x-p.x)/490:.7,.2,.77)
 task10("throw")
 flying.push({owner:p,kind:p.carry.kind,x:p.x,y:p.y,z:107+p.z,startHeight:107+p.z,
  vx:direction*490,vy:target?(target.y-p.y)/duration:0,age:0,duration,seen:new Set()})
 p.carry=null;p.attack=.2;p.strike=2;p.cd=.22
 tone(650,.19,'triangle',.055,83)
}
function advanceThrows(dt){
 flying=flying.filter(o=>{
  o.age+=dt;o.x+=dt*o.vx;o.y+=dt*o.vy
  const t=Math.min(1,o.age/o.duration)
  o.z=o.startHeight*(1-t)+135*t*(1-t)+16*t
  const item=items[o.kind]
  const collision=bots.find(b=>b.hp>0&&!o.seen.has(b)&&Math.abs(b.x-o.x)<(b.boss?47:25)&&Math.abs(b.y-o.y)<34&&o.z<(b.boss?151:86))
  if(o.kind===2&&collision){
   asPlayer(o.owner,()=>hit(collision,item.damage,true));o.seen.add(collision)
  }
  if(t<1&&(!collision||o.kind===2))return true
  for(const b of bots){
   if(!o.seen.has(b)&&Math.abs(b.x-o.x)<item.radius&&Math.abs(b.y-o.y)<45)asPlayer(o.owner,()=>hit(b,item.damage,true))
  }
  breakAt(o.x,o.y,item.radius)
  for(const crate of crates)if(canBreak(crate)&&Math.abs(crate.x-o.x)<item.radius&&Math.abs(crate.y-o.y)<45)asPlayer(o.owner,()=>smash(crate))
  burst(o.x,o.y-o.z,item.color,19)
  tone(118,.15,'sawtooth',.045,42)
  return false
 })
}
function canBreak(a){return !a.got&&!(level===23&&a.mission&&a.x!==gates[stage]+73)&&!(isContact()&&a.mission)}
function updateRoom(){
 if(!room.clear&&!bots.length){
  room.clear=true
  for(const h of alive()){h.hp=Math.min(8,h.hp+2);if(room.parent)h.energy=100}
  score+=room.parent?1500:750
  announce(room.parent?'DNA CARICO! +1500':'CASA LIBERA! +750',1.25)
  if(level===1&&room.number===8&&!room.parent){
   announce('K-01 / IL NASTRO DI JJ',3)
   sayIT(15,'Riff! Sul secondo canale si sente Genos da bambino. Qualcuno ha montato quelle risate sulla sua voce.')
  }
  burst(p.x,p.y-57,gold,15,'+2 HP')
  tone(400,.34,'triangle',.1,1200)
 }
}
function itemArt(kind,x,y,angle=0){
 c.save();c.translate(x,y);c.rotate(angle)
 const color=items[kind].color
 if(kind===0){
  for(const sign of [-1,1]){
   limb(sign*8,-7,sign*12,14,3,ink)
   limb(sign*8,-7,sign*12,14,1.4,color)
  }
  rect(-11,5,22,3,'#b96334')
  box(-17,-14,34,10,3,ink);rect(-15,-12,30,6,'#cf662d');rect(-14,-12,28,2,'#ffec99')
 }else if(kind===1){
  box(-8,-15,16,10,2,ink);rect(-5,-12,10,5,'#786981')
  box(-18,-10,36,24,4,ink);box(-16,-8,32,20,3,'#9b3044')
  rect(-15,-7,30,7,color)
  for(const dx of [-11,8]){rect(dx,-8,3,20,ink);rect(dx-1,-1,5,4,gold)}
 }else{
  speaker(0,0,17,'#40526b')
  for(let i=0;i<10;i++){c.rotate(Math.PI/5);rect(-3,-16,5,3,'#6a7081')}
  speaker(0,0,9,color)
 }
 c.restore()
}
function drawItems(){
 for(const o of props){
  if(o.x<cam-20||o.x>cam+view+20)continue
  shadow(o.x,o.y,21)
  itemArt(o.kind,o.x,o.y-16)
  if(!p.carry){
   const y=o.y-43+Math.sin(elapsed*6)*2
   box(o.x-11,y-7,22,14,3,ink)
   label(touch?'+':'R',o.x,y,9,gold)
  }
 }
}
function drawThrows(){
 if(p.carry)itemArt(p.carry.kind,p.x,p.y-p.z-132+Math.sin(elapsed*7)*2)
 for(const o of flying){
  shadow(o.x,o.y,14)
  for(let trail=1;trail<=3;trail++)rect(o.x-trail*o.vx*.028,o.y-o.z+trail*3,11,2,items[o.kind].color)
  itemArt(o.kind,o.x,o.y-o.z,o.age*o.vx*.036)
 }
}
function interactionHUD(){
 const door=doorAtPlayer(),near=nearestItem()
 const action=p.carry?'LANCIA':bots.some(b=>!b.boss&&distance(p,b)<68)?'PRESA':near?'PRENDI':''
 const entry=door==='save'?'SALVA':door==='lift'?'TETTO':door==='up'?'SALI':door==='down'?'SCENDI':door==='blocked'?'BLOCCATA':door==='back'?'SUL RETRO':room?'ESCI':'ENTRA'
 if(eyes.active())eyes.hints(action||'PRENDI',mate&&mate.hp<=0?'AIUTO':door?entry:room?'ESCI':'ENTRA')
 if(touch){
  $('grab').textContent=action||'PRENDI'
  $('door').textContent=mate&&mate.hp<=0?'AIUTO':door?entry:room?'ESCI':'ENTRA'
  $('grab').classList.toggle('ready',!!action)
  $('door').classList.toggle('ready',!!door&&door!=='blocked')
 }
 const messages=[]
 if(action)messages.push((touch||eyes.active()?'':'R ')+action+(action==='PRESA'?'':' '+items[(p.carry||near).kind].name))
 if(door)messages.push((touch||eyes.active()||door==='blocked'?'':'E ')+entry)
 if(mate&&mate.hp>0){
  const msg=asPlayer(mate,()=>{
   const portal=doorAtPlayer()
   if(!p.carry&&bots.some(b=>!b.boss&&distance(p,b)<68))return 'T PRESA'
   if(portal&&portal!=='blocked')return 'Y '+(portal==='save'?'SALVA':portal==='lift'?'TETTO':portal==='up'?'SALI':portal==='down'?'SCENDI':room?'ESCI':'ENTRA')
   return p.carry?'T LANCIA':nearestItem()?'T PRENDI':''
  })
  if(msg)messages.push(msg)
 }
 if(messages.length){
  const line=messages.join('  /  '),width=Math.min(view,line.length*8.6+20)
  box((view-width)/2,337,width,21,3,ink)
  label(line,view/2,348,Math.min(10,(view-25)/line.length),gold)
 }
}
function doorArt(x,y,caption,open=true){
 const color=open?cyan:pink
 rect(x-38,y-118,76,118,ink);rect(x-34,y-114,68,114,'#574560')
 rect(x-30,y-110,60,110,color);rect(x-27,y-107,54,107,'#130f27')
 polygon([x-27,y-107,x+7,y-96,x+7,y-9,x-27,y],'#874551')
 rect(x-22,y-89,23,27,'#462545');rect(x-21,y-88,21,3,'#c37860')
 rect(x-2,y-48,5,5,gold)
 rect(x-38,y-2,76,4,color)
 if(open)polygon([x+8,y-7,x+27,y-7,x+63,y+22,x-18,y+22],'#6bffff30')
 box(x-43,y-140,86,20,3,ink);label(caption,x,y-130,9,color)
}
function drawHouses(){
 for(const a of houses){
  if(a.x<cam-95||a.x>cam+view+95)continue
  const x=a.x
  rect(x-72,90,144,171,'#31223b')
  for(let row=0;row<14;row++)for(let col=0;col<5;col++){
   rect(x-70+col*28,94+row*12,26,10,row%2?'#553042':'#452949')
  }
  rect(x-78,88,156,9,ink);rect(x-76,89,152,2,'#cd6e66')
  for(let dx of [-64,44]){
   rect(x+dx,141,20,42,ink);rect(x+dx+3,144,14,33,'#fa9a58');rect(x+dx+3,157,14,3,ink)
   rect(x+dx,208,20,8,'#be615b')
  }
  doorArt(x,261,level===1&&a.number===8?'K-01':'CASA '+a.number)
 }
}
function apartment(){
 if(room.roof)return roof10()
 if(level===1&&room.number===8&&!room.parent)return secret10()
 const style=room.style
 const wall=['#814858','#3e586c','#684977'][style],timber='#402038'
 rect(0,0,view,360,wall)
 c.save();c.translate(-cam,0)
 for(let x=-600;x<1220;x+=24)rect(x,0,3,246,'#17073328')
 rect(-600,240,1820,120,timber)
 for(let y=247;y<360;y+=15){
  for(let x=-600+y%2*52;x<1220;x+=114){
   rect(x,y,112,13,'#93535a');rect(x,y,112,2,'#d08165');rect(x+8,y+7,49,1,'#73364a')
  }
 }
 for(let x of [180,352]){
  rect(x,69,101,108,timber)
  if(ok(pic.roma))c.drawImage(pic.roma,x*2,160,346,430,x+4,73,93,100)
  rect(x+49,70,4,105,ink);rect(x,129,100,4,ink)
  for(let dx of [-3,83]){rect(x+dx,66,21,111,'#651d41');rect(x+dx+5,66,6,103,'#b53659')}
  rect(x-8,174,117,6,'#e39a6f')
  polygon([x+18,177,x+83,177,x+159,314,x+65,314],'#ffa88b21')
 }
 rect(170,277,278,57,'#612541');rect(176,280,266,51,'#c88953');rect(181,283,256,45,'#692643')
 for(let x=196;x<438;x+=23)polygon([x,288,x+9,304,x,321,x-9,304],'#ae5760')
 const seat=['#cd5363','#378492','#9e5e9d'][style]
 box(224,183,166,63,10,timber);box(228,186,158,50,8,seat)
 for(let x of [232,307]){box(x,210,72,18,4,timber);box(x+2,211,68,13,3,seat)}
 for(let x of [217,373])box(x,204,24,37,6,'#672946')
 for(let j=0;j<3;j++){
  const x=298+8*j
  rect(x,74+j*6,2,63,'#20162c')
  box(x-6,124+j*6,14,14,4,'#ffe392')
 }
 rect(414,192,50,52,timber)
 if(style===0){
  box(408,157,61,44,4,ink);rect(412,161,53,35,'#288697');label('TV',438,180,13,cyan)
 }else if(style===1){
  for(let i=0;i<6;i++)rect(415+i*8,159+i%3*6,7,33-i%3*6,i%2?gold:pink)
 }else{
  rect(437,152,4,40,ink);polygon([422,140,455,140,463,163,416,163],'#ffc976')
 }
 if(room.clear&&!room.parent){
  doorArt(305,248,'PIANO 2')
  for(let j=0;j<6;j++){rect(279,238-j*10,52-j*4,8,ink);rect(279,238-j*10,52-j*4,2,cyan)}
 }
 if(room.parent){
  box(260,97,96,23,3,ink);label('PIANO 2',308,108,10,gold)
  for(let j=0;j<4;j++){rect(147+j*13,188-j*5,10,57+j*5,ink);rect(149+j*13,193-j*5,6,9,cyan)}
 }
 if(room.parent&&room.clear){
  doorArt(305,248,'ASCENSORE')
  rect(278,143,54,102,'#546786');rect(304,143,3,102,ink)
  label('↑',305,165,21,gold)
 }
 doorArt(59,248,room.parent?'SCENDI':'USCITA')
 doorArt(roomWidth-59,248,room.clear?(room.parent?'VARCO':'RETRO'):'CHIUSO',room.clear)
 c.restore()
}
