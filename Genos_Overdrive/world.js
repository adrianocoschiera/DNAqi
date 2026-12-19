let sceneryObjects=[]
function resetWorld(){
 rescued10=liftTime=timeStop10=0
 sceneryObjects=survival?[]:[649,1610,2100,2990,3250].map((x,i)=>({
 x,y:i%2?286:311,type:i===0||i===4?([0,2,6,8,9,10,18].includes(level)?2:0):i%2,hp:i===0||i===4?2:1,flash:0
 }))
 if(!survival)for(const x of [815,1850,3125])sceneryObjects.push({x,y:304,type:3,hp:1,flash:0})
}
function breakAt(x,y,reach){
 if(room||survival)return false
 const a=sceneryObjects.find(o=>o.hp>0&&Math.abs(o.x-x)<reach+(o.type===2?40:14)&&Math.abs(o.y-y)<(o.type===3?55:36))
 if(!a)return false
 a.hp--;a.flash=.12
 const col=a.type===1?cyan:gold
 burst(a.x,a.y-32,col,15,a.hp?'CRACK!':'+200')
 if(!a.hp){score+=200;tone(173,.2,'sawtooth',.04,44)}
 return true
}
function breakStreet(reach){if(!p.z)breakAt(p.x,p.y,reach)}
function worldTick(dt){
 if(room)return
 for(const a of sceneryObjects)a.flash=Math.max(0,a.flash-dt)
}
function streetProps(){
 for(const {x,y,hp,type,flash} of sceneryObjects){
 if(x<cam-90||x>cam+view+90)continue
 if(type===3){glass10(x,y,hp);continue}
 if(!hp){
  for(let i=0;i<8;i++)rect(x-25+i*7,y-i*7%5,6,3,i%2?ink:'#94aacc')
  if(type===2)for(let i=0;i<5;i++){
   let f=(elapsed*.8+i/5)%1
   box(x+Math.sin(i*28+f)*16,y-14-f*54,10+f*10,10+f*10,5,'#8e89ac66')
  }
  continue
 }
 const col=flash?'white':type===2?'#e34257':'#248883'
 shadow(x,y,type===2?57:26)
 if(type===2){
  polygon([x-43,y-22,x-28,y-49,x+19,y-49,x+42,y-22],ink)
  polygon([x-36,y-23,x-25,y-45,x+17,y-45,x+35,y-23],'#5c92bb')
  rect(x-7,y-45,4,22,ink)
  box(x-58,y-29,116,24,5,ink);rect(x-54,y-26,108,16,col)
  rect(x-53,y-26,106,3,'#ffb080');rect(x+41,y-22,13,6,gold)
  for(const s of [-35,35]){box(x+s-10,y-19,20,20,9,ink);box(x+s-5,y-14,10,10,5,'#969ab2')}
  if(hp===1)polygon([x-20,y-43,x-16,y-33,x-22,y-33,x-17,y-25,x-26,y-36,x-20,y-36],'white')
 }else if(type===1){
  box(x-24,y-74,48,74,3,ink);rect(x-20,y-70,40,52,flash?'white':'#399ccc')
  polygon([x-20,y-69,x+4,y-69,x-20,y-40],'#c4f1ff')
  rect(x-16,y-13,32,4,pink);glint(x+13,y-44,6,'white')
 }else{
  box(x-19,y-41,38,41,4,ink);rect(x-16,y-39,32,34,col)
  for(let d=-10;d<14;d+=8)rect(x+d,y-30,3,22,'#15525e')
  rect(x-22,y-44,44,7,ink);rect(x-19,y-43,38,3,cyan)
 }
 }
}
function weather(){
 if(reduced||room||![0,6,9,12,15,16,18].includes(level))return
 const snow=level===16
 for(let i=0;i<view/6;i++){
  const y=(i*163.1+elapsed*(snow?32:305)*(1+i%3*.27))%360
  const x=((i*317.7-cam*.67-y*(level===12?1.86:.3)+Math.sin(i+elapsed)*6)%view+view)%view
  if(snow)rect(x,y,2,2,'#d7f6ffba')
  else polygon([x,y,x+1,y,x+(level===12?-15:-1),y+8,x+(level===12?-16:-2),y+8],'#99dbff70')
 }
}

let liftTime=0,timeStop10=0
function survivor10(){
 return !room&&!survival&&sceneryObjects.find(a=>a.type===3&&a.hp===0&&Math.abs(a.x-p.x)<64)
}
function rescue10(){
 const a=survivor10()
 if(!a)return
 task10("save");a.hp=-1;score+=500;rescued10++
 if(path10[4]===1)for(const h of alive())h.energy=Math.min(100,h.energy+30)
 burst(a.x,a.y-60,cyan,24,'+500')
 announce(rescued10===3?threads[lead.id][0].toUpperCase()+' / COMPLETATA':'IN SALVO  '+rescued10+'/3',1.8)
 if(rescued10===3){for(const h of alive())h.energy=100;sayIT(lead.id,'Al sicuro. Abbiamo recuperato '+threads[lead.id][1]+'.')}
 tone(520,.26,'triangle',.08,1040)
}
function glass10(x,y,hp){
 const color=hp>0?pink:hp===0?gold:cyan
 rect(x-48,y-104,96,104,ink)
 rect(x-43,y-82,86,79,'#272555')
 for(let j=0;j<4;j++)rect(x-44+j*22,y-86,21,8,j%2?'#e65372':'#ffe6c1')
 if(hp>=0){
  const n=Math.sin(elapsed*6)*4
  rect(x-11,y-27,8,24,'#2d8eaa');rect(x+3,y-27,8,24,'#2d8eaa')
  rect(x-13,y-48,26,26,'#ff9944')
  rect(x-10,y-65,20,19,'#fec28d');rect(x-12,y-69,24,8,ink)
  for(const d of [-1,1]){rect(x+d*5-2,y-58,3,3,ink);rect(x+d*15-4,y-45,8,20,gold)}
  rect(x+13,y-56+n,7,17-n,'#fec28d')
 }
 if(hp>0){
  rect(x-42,y-78,84,72,'#66dfff72')
  polygon([x-41,y-42,x-15,y-77,x-5,y-77,x-41,y-30],'#cbfcff')
  rect(x-1,y-77,3,73,ink)
 }else for(let j=0;j<9;j++)rect(x-40+j*10,y-4+j%3,6,3,cyan)
 label(hp>0?'SOS • ROMPI':hp===0?'SALVA':'LIBERO',x,y-95,10,color)
}
function roof10(){
 rect(0,0,view,360,'#16113c')
 for(let j=0;j<28;j++)rect(0,65+j*7,view,7,'rgba(255,66,156,'+j/40+')')
 box(380-cam*.25,84,83,83,41,'#ffe7a9')
 for(let k=0;k<2;k++)for(let j=0;j<30;j++){
  const x=j*55-cam*(.15+k*.38)-200,y=132+k*39+j*73%61
  rect(x,y,52,124,k?ink:'#522563')
  for(let n=0;n<12;n++)rect(x+7+n%4*10,y+9+Math.floor(n/4)*12,5,7,n%3?cyan:gold)
 }
 c.save();c.translate(-cam,0)
 rect(-500,245,1700,115,'#292752')
 for(let j=-15;j<40;j++){rect(j*32,248,2,112,'#42406a');rect(j*32,220,3,25,ink)}
 rect(-500,220,1700,3,pink);rect(-500,245,1700,3,cyan)
 for(const x of [165,445]){
  rect(x,105,4,126,ink);rect(x-21,126,46,3,ink)
  glint(x+2,104,5+Math.sin(clock*5)*2,pink)
 }
 doorArt(59,248,'PIANO 2')
 doorArt(551,248,room.clear?'SCORCIATOIA':'TETTO',room.clear)
 c.restore()
}
function elevator10(){
 const u=liftTime/.8
 rect(0,0,view,360,ink)
 for(let j=0;j<6;j++)rect(0,(j*60+u*360)%360,view,4,'#35285b')
 const w=Math.min(205,view*.62)
 for(let d of [-1,1])rect(view/2+d*w/2,0,4,360,cyan)
 rect(view/2-w/2,119,w,108,'#25174c')
 punchText('PIANO '+Math.ceil(3-u),view/2,160,20,gold)
 label('↑   TETTI DI ROMA',view/2,197,12,cyan)
}

function secret10(){
 rect(0,0,view,360,'#0e1630')
 c.save();c.translate(-cam,0)
 for(let k=-15;k<35;k++){
  rect(k*42,0,2,248,'#17324c');rect(k*42,248,40,112,'#213852')
 }
 for(let y=247;y<360;y+=18)rect(-500,y,1700,2,'#41647c')
 for(const x of [165,447]){
  box(x-48,60,96,189,12,ink);box(x-42,69,84,169,10,'#07536b')
  rect(x-38,75,7,154,'#4395af')
  for(let i=0;i<31;i++){
   const off=Math.sin(clock*2+i*.26)*24
   const y=79+i*5
   rect(x-Math.abs(off),y,2*Math.abs(off),1,'#50cbbe')
   rect(x+off,y,5,4,cyan);rect(x-off,y,5,4,gold)
  }
  rect(x-46,231,92,9,'#356488')
 }
 box(228,75,154,38,5,ink);label('K−01  /  APE RIFF',305,94,12,cyan)
 doorArt(59,248,'USCITA');doorArt(551,248,room.clear?'RETRO':'CHIUSO',room.clear)
 if(room.clear)doorArt(305,258,'PIANO 2')
 else{
  rect(230,130,148,80,ink)
  for(let j=0;j<35;j++){
   const h=Math.abs(Math.sin(j*.5+clock*2)*Math.cos(j*.17)*31)
   rect(235+j*4,170-h,3,2*h,j%4?cyan:pink)
  }
 }
 c.restore()
}
