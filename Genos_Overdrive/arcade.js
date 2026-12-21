function polygon(points,color){
 c.fillStyle=color;c.beginPath();c.moveTo(points[0],points[1])
 for(let j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1])
 c.closePath();c.fill()
}
function impact(x,y,t,heavy){
 let r=(heavy?37:22)*Math.min(1,t*13)
 c.save();c.translate(x,y);c.scale(1,.86)
 for(let [mul,color] of [[1,'#da2634'],[.82,'#ffb318'],[.55,'#fffddd']]){
  let points=[]
  for(let j=0;j<20;j++){
   let a=j*Math.PI/10,rad=r*mul*(j%2?.32:j%4?.68:1)
   points.push(Math.round(Math.cos(a)*rad),Math.round(Math.sin(a)*rad))
  }
  polygon(points,color)
 }
 c.restore()
}
// A heavy street enforcer with piston legs and a raised guard.
function streetBot(b){
 const black='#0a0920',shade='#27223f',steel='#596181',light='#b1c6df'
 const armor=b.flash>0?'#fff':stage===2?'#ee4f34':'#9644cd',rim=b.flash>0?'#fff':stage===2?'#ffae43':'#e980ff'
 const step=b.walking&&!b.stun&&!b.aim?Math.sin(12*b.t):0
 shadow(b.x,b.y,31)
 c.save();c.translate(Math.round(b.x),Math.round(b.y));c.scale(p.x<b.x?-1:1,1)
 for(let side of [-1,1]){
  let foot=Math.round(side*(13+10*step)),lift=Math.round(Math.max(0,step*side)*7)
  c.save();c.translate(foot,-lift)
  polygon([-foot-9,-42,-foot+10,-42,10,-22,8,-5,-9,-5,-12,-23],black)
  polygon([-foot-5,-38,-foot+5,-38,7,-21,-8,-21],steel)
  box(-10,-25,19,18,3,black);rect(-8,-21,14,12,shade);rect(-7,-20,4,9,steel)
  box(-8,-28,16,10,3,armor);rect(-6,-27,11,2,rim)
  box(-11,-11,27,11,3,black);rect(-8,-9,16,4,steel);rect(-8,-4,22,2,shade);rect(6,-7,7,2,light)
  c.restore()
 }
 c.translate(b.stun>0?-7:b.punch>0?6:0,Math.round(Math.abs(step)*3)+(b.stun>0?4:0))
 function arm(x,y,reach){
  box(x-11,-70,22,28,5,black);box(x-8,-67,16,18,4,armor)
  rect(x-5,-66,10,3,rim);rect(x-8,-53,15,4,steel)
  box(x-7,y+1,reach+11,16,4,black);rect(x-3,y+4,reach,5,steel)
  box(x+reach-9,y-7,22,24,5,black);box(x+reach-6,y-4,16,17,3,armor)
  for(let i=0;i<3;i++)rect(x+reach+3,y-2+i*5,6,3,rim)
  rect(x+reach-5,y+9,8,3,shade)
 }
 arm(13,b.punch>0?-65:-57,b.punch>0?37:b.aim?3:12)
 box(-19,-76,39,44,7,black);box(-16,-73,33,38,5,shade)
 rect(-12,-54,25,11,steel);rect(-11,-50,24,3,black)
 polygon([-16,-72,17,-72,16,-59,5,-53,-13,-57],armor)
 rect(-10,-70,23,3,rim);rect(1,-64,10,5,black);rect(3,-63,6,2,gold)
 rect(-16,-42,32,6,black);rect(1,-42,9,6,gold)
 box(-12,-94,31,25,5,black);box(-10,-92,26,19,4,steel);rect(-7,-91,19,3,light)
 for(let i=0;i<5;i++){rect(-14+i*5,-98-(4-i),6,9,black);rect(-12+i*5,-96-(4-i),3,6,rim)}
 rect(-6,-86,26,9,black);rect(-1,-84,18,4,b.aim?'#fff':pink);rect(1,-84,9,1,'white')
 rect(0,-75,14,4,shade);for(let i=0;i<4;i++)rect(2+i*3,-75,1,3,light)
 box(-14,-84,8,10,2,black);rect(-12,-82,4,6,armor)
 arm(-17,b.aim?-68:-52,b.aim?14:7)
 if(b.aim)label('!',26,-92,14,gold)
 c.restore()
 rect(b.x-17,b.y-110,34,4,ink);rect(b.x-16,b.y-109,32*b.hp/b.max,2,pink)
}

// Facades are anchored to the ground. Pan the distant skyline independently
// through the openings in the elevated track and the last stretch of road.
function city(){
 const x0=Math.round(cam),night='#100e2c',edge='#54557d'
 c.save();c.translate(-x0,0)
 const visible=(x,w)=>x+w>=x0&&x<=x0+view
 function facade(x,w,sx,sw,mirror=false){
  if(!visible(x,w))return
  c.save();c.translate(mirror?x+w:x,0);if(mirror)c.scale(-1,1)
  c.drawImage(pic.street,sx,0,sw,594,0,0,w,270)
  c.restore()
 }
 function sign(x,y,w,title,color){
  rect(x-3,y-3,w+6,30,night);rect(x,y,w,24,color);rect(x+2,y+2,w-4,20,'#151337')
  label(title,x+w/2,y+13,11,color)
 }
 function pillar(x){
  rect(x-15,0,30,267,night);rect(x-12,0,23,260,'#282449');rect(x-11,0,4,260,edge)
  rect(x+7,0,2,260,'#443162')
  for(let y of [81,91,188,238]){
   rect(x-16,y,32,8,night);rect(x-14,y,28,5,edge);rect(x-14,y,22,2,'#787496')
   for(let dx of [-11,8])rect(x+dx,y+2,3,2,night)
  }
  rect(x-11,205,20,30,'#171731')
  for(let i=0;i<3;i++)polygon([x-11,211+9*i,x+9,205+9*i,x+9,209+9*i,x-11,215+9*i],'#e6a53c')
  rect(x-18,256,36,11,night);rect(x-16,257,32,3,edge)
 }
 function vista(x,w,sx,sw,travel){
  if(!visible(x,w))return
  c.save();c.beginPath();c.rect(x,0,w,270);c.clip()
  rect(x,0,w,270,night)
  let dx=Math.round(clamp((x0+view/2-x)/w,0,1)*travel)
  let height=Math.round(270*sw/(w+travel))
  if(ok(pic.roma))c.drawImage(pic.roma,sx,767-height,sw,height,x+dx-travel,0,w+travel,270)
  rect(x,0,w,270,'#15104b30')
  rect(x,238,w,29,'#1b1736')
  for(let i=0;i<w;i+=7){
   rect(x+i,208,3,32,night);rect(x+i,208,1,29,edge)
   if(i%35===0){rect(x+i,204,5,37,night);rect(x+i,204,4,2,pink)}
  }
  for(let y of [211,231,237,259]){rect(x,y,w,5,night);rect(x,y,w,1,edge)}
  for(let i=0;i<w;i+=38){rect(x+i,244,36,12,'#33294b');rect(x+i,244,36,1,edge)}
  c.restore()
 }
 function bridge(x,w,title,color){
  if(!visible(x,w))return
  rect(x,0,w,60,night);rect(x,16,w,39,'#272341')
  for(let i=0;i<w-60;i+=80){
   polygon([x+i,15,x+i+12,15,x+i+80,55,x+i+68,55],night)
   polygon([x+i,55,x+i+12,55,x+i+80,15,x+i+68,15],night)
  }
  for(let y of [7,55,64]){rect(x,y,w,8,night);rect(x,y,w,2,edge)}
  for(let i=70;i<w;i+=185){
   rect(x+i,70,65,6,night);rect(x+i+4,72,57,3,color)
   polygon([x+i+5,75,x+i+60,75,x+i+110,220,x+i-45,220],color+'10')
  }
  for(let i=0;i<4;i++)pillar(x+Math.round(w*i/3))
  sign(x+Math.round(w/3)-77,92,155,title,color)
 }
 facade(0,695,0,1527)
 vista(695,875,90,1490,450)
 bridge(695,875,'ROMA  /  EST',gold)
 facade(1570,520,385,1142,true)
 if(visible(2090,340)){
  const x=2090
  rect(x,0,340,267,night)
  for(let i=0;i<16;i++)for(let j=0;j<9;j++){
   rect(x+j*37+3,i*16,35,14,['#34213d','#3c2342','#442444'][(i*13+j*7)%3])
  }
  rect(x+35,88,270,179,night)
  for(let i=0;i<20;i++){
   let y=103+i*8
   rect(x+41,y,258,7,'#333454');rect(x+41,y,258,2,edge);rect(x+45,y+2,7,5,'#49456a')
  }
  sign(x+44,70,252,'OFFICINA   07',gold)
  c.save();c.translate(x+170,179);c.transform(1,-.12,-.23,1,0,0)
  for(let [d,col] of [[5,night],[2,'#f4206f'],[0,'#ffadd1']])label('GENOS',0,d,39,col)
  rect(-84,29,145,3,pink);for(let i=0;i<6;i++)rect(i*27-69,28,2,6+i*7%13,pink)
  c.restore()
  pillar(x)
 }
 vista(2430,730,0,1360,345)
 if(visible(2430,730)){
  c.save();c.beginPath();c.rect(2430,79,730,130);c.clip()
  let trainX=3160-((elapsed*135+630)%2400)
  for(let i=0;i<5;i++){
   let x=Math.round(trainX)+i*213
   box(x,140,211,66,8,night);box(x+2,142,207,59,7,'#9089af')
   rect(x+2,148,207,29,'#333155');rect(x+2,183,207,7,'#ce384d')
   for(let k=0;k<6;k++){
    let left=x+10+k*33
    if(k===1||k===4){rect(left-1,145,29,55,night);rect(left+1,147,25,51,edge)}
    box(left+2,151,21,19,3,night);rect(left+4,153,17,14,k%3?gold:cyan)
    rect(left+4,153,17,4,'#fffbdd');rect(left+11,153,2,14,edge)
   }
  }
  c.restore()
  rect(2430,201,730,10,night);rect(2430,201,730,2,edge)
 }
 bridge(2430,730,'M  /  TERMINI',pink)
 facade(3160,510,0,1140)
 vista(3670,590,100,1572,185);pillar(3670)
 for(let i=0;i<end;i+=900){
  if(!visible(i,900))continue
  c.save();c.translate(i,270)
  if(i%1800){c.translate(900,0);c.scale(-1,1)}
  c.drawImage(pic.street,0,594,1983,199,0,0,900,90);c.restore()
 }
 rect(x0,0,view+1,360,'#09092744')
 let shade=c.createLinearGradient(0,0,0,360)
 shade.addColorStop(0,'#04031c97');shade.addColorStop(.4,'#12072c1d');shade.addColorStop(.72,'#09072766');shade.addColorStop(.77,'#25104118');shade.addColorStop(1,'#09072750')
 rect(x0,0,view+1,360,shade)
 for(let i=Math.floor(x0/320)*320;i<x0+view;i+=320){
  rect(i+14,339,45,7,night)
  for(let j=0;j<8;j++)rect(i+17+j*5,340,2,5,edge)
  for(let j=0;j<3;j++)polygon([i+91+12*j,324,i+98+12*j,324,i+107+12*j,329,i+98+12*j,334,i+91+12*j,334,i+100+12*j,329],'#ffda718f')
 }
 c.restore()
}
function foreground(){
 const scroll=Math.round(cam*1.28)
 for(let x=112-scroll%360;x<view+42;x+=360){
  for(let i=0;i<2;i++){
   let u=x+i*85
   box(u-8,337,16,30,4,'#090921');rect(u-6,340,3,20,'#3b375e')
   rect(u-6,341,12,3,i?pink:cyan);rect(u-5,338,10,1,'#ae92be')
  }
  for(let i=0;i<18;i++)rect(x+5*i,346+Math.sin(i*Math.PI/17)*10,6,3,'#090921')
 }
 if(!reduced)for(let i=0;i<view*.19;i++){
  let x=((i*193-elapsed*39-scroll*.44)%(view+7)+view+7)%(view+7),y=(i*127+elapsed*(211+i%4*30))%360
  rect(x,y,1,4,'#a5eaff53');rect(x-1,y+4,1,4,'#a5eaff34')
 }
}

function punchText(t,x,y,size,color=gold,align='center'){
 c.save();c.translate(x,y);c.transform(1,0,-.17,1,0,0)
 for(let [dx,dy] of [[-1,-1],[1,-1],[2,3],[-1,3],[2,1],[-1,1]])label(t,dx,dy,size,'#0c0619',align)
 label(t,0,1.5,size,'#cc3220',align);label(t,0,0,size,color,align)
 c.restore()
}
function arcadeHUD(){
 let black='#09071b'
 c.save()
 if(view<495&&W/H>1&&W<640)c.scale(.86,.86)
 polygon([7,7,288,7,274,53,7,53],black)
 polygon([53,10,285,10,280,25,53,25],'#311c36')
 rect(10,10,40,40,gold)
 face(choice,12,12,36,36)
 punchText('1P',57,17,11,'#ff8360','left');punchText(names[choice],85,17,11,gold,'left')
 for(let j=0;j<8;j++){
  let x=55+j*16,on=j<p.hp
  rect(x,29,15,11,on?'#fa6424':'#781628')
  if(on){rect(x,29,15,7,'#ffc125');rect(x,29,15,2,'#fff6bb')}
 }
 rect(55,43,127,5,'#27204b');rect(55,43,p.energy*1.27,5,p.energy>=100?gold:'#009ff2');rect(55,43,p.energy*1.27,2,p.energy>=100?'#fff':cyan)
 label(digits(score),232,18,12,'white');label('DNA '+collected+'/8',230,37,10,cyan)
 if(p.energy>=100){box(10,56,158,17,3,black);label(touch||eyes.active()?'DNA PRONTO!':'DNA PRONTO! PREMI C',89,64,8,gold)}
 if(targetBot&&!targetBot.boss&&targetBot.hp>0){
  let y=p.energy===100?76:56
  box(10,y,158,15,2,black);label(level>=5?['RAIL','GRU','ASTRO','CIAK','MARE'][level-5]||'ECO':level?level===1?'MED':'BASS':targetBot.punk?'PUNK':'CRT',17,y+7,8,pink,'left')
  rect(54,y+4,108,6,'#481734');rect(54,y+4,108*targetBot.hp/targetBot.max,6,pink)
 }
 c.restore()
 const counter=(room?outside.crates:crates).filter(a=>a.mission&&a.got).length
 let title=objectiveNames[level]+' '
 box(173,55,111,17,3,black)
 label(survival?'ONDATA '+round:title+(level?counter:Math.min(3,stage+1))+'/3',228,64,8,cyan)
 if(chain>=2){
  let x=view-14
  punchText(chain+' HIT!',x,68,chainTime>1.08?17:15,chain>=6?'#ff8b38':gold,'right')
 }
}

