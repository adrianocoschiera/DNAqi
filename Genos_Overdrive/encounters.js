// Silhouettes for the guardians of the signal, in local boss coordinates.
function signalBoss(b){
 const t=b.t,base=routes[level-10][5],col=b.flash>0?'white':b.rage?pink:base
 const trim=b.aim?gold:'#f6edf9',steel='#43456a',deep='#1c1738'
 function mirror(fn){for(const sign of [-1,1]){c.save();c.scale(sign,1);fn(sign);c.restore()}}
 function ring(x,y,r,width,color){
  c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.stroke()
 }
 shadow(b.x,b.y,62)
 c.save();c.translate(b.x,b.y);c.scale(1.84,1.84)
 c.translate(0,Math.round(2*Math.sin(t*5)))
 if(level===23){c.scale(-.88,.88);c.globalAlpha=.85;drawFighter(lead.id,t,b.walking?t:0,0,b.punch,1,false);c.globalAlpha=1;ring(0,-54,54,2,col)}else if(level===24){
  c.translate(0,-47);for(let i=0;i<8;i++){c.save();c.rotate(i*Math.PI/4+t*.25);polygon([-14,-28,0,-59,15,-32,0,-18],i%2?col:'#fff9ed');c.restore()}
  ring(0,0,31,5,ink);ring(0,0,28,3,col);polygon([-26,-13,0,-26,26,-13,23,17,0,29,-23,17],trim);polygon([-21,-6,0,-1,21,-6,14,6,0,11,-14,6],ink);glint(0,4,8,pink)
 }else if(level===17){
  const copy=cardLayers(17)
  if(copy){
   c.save();c.scale(-.75,.75);c.filter='hue-rotate(135deg) saturate(1.9)'
   if(b.flash>0)c.filter='brightness(2)'
   drawOriginal(17,t,b.walking?t:0,0,b.punch>0?b.punch:0,0,false);c.restore()
   for(let j=0;j<7;j++)rect(-38,-(t*60+j*13)%86,76,1,'#ff468b99')
  }else face(17,-35,-82,70)
 }else if(level===16||level===19||level===14){
  const clock=level===16,sea=level===14
  c.translate(0,-49+Math.sin(3*t)*4)
  mirror(s=>{
   for(let j=0;j<3;j++){
    if(sea){
     for(let k=0;k<15;k++){
      const x=19+j*6+k*1.25+Math.sin(k*.5+t*4+j)*7,y=-10+3.9*k-j*6
      box(x-6,y-5,10-k*.4,9-k*.25,3,steel);rect(x-5,y-3,3,3,col)
     }
    }else if(clock){
     const x=37+j*4,y=(j-1)*23
     ring(x,y,7,3,col);ring(x,y,3,1,gold)
    }else{
     const dy=Math.sin(t*5)*5
     polygon([19,-18+j*13,57-j*5,-47+j*28+dy,47-j*4,-18+j*22,22,6+j*11],steel)
     polygon([21,-18+j*13,57-j*5,-47+j*28+dy,44-j*4,-29+j*27+dy],col)
    }
   }
  })
  ring(0,0,33,6,ink);ring(0,0,32,3,col)
  c.fillStyle=deep;c.beginPath();c.arc(0,0,30,0,7);c.fill()
  for(let i=0;i<12;i++){
   c.save();c.rotate(i*Math.PI/6+(clock?0:t*.6));rect(-1,-30,2,5,i%3?base:trim);c.restore()
  }
  if(clock){
   for(const v of [t*.85,t*3]){c.save();c.rotate(v);rect(-1,-22,3,24,gold);c.restore()}
  }else if(sea){
   polygon([-24,1,-9,-11,11,-11,24,1,9,10,-10,10],trim);ring(0,0,6,5,col);rect(-3,-8,6,16,ink)
  }else{
   for(let k=0;k<110;k++){
    const a=k*Math.PI/55,x=Math.sin(a)*20,y=Math.sin(2*a)*10
    rect(x-2,y-2,4,4,col);rect(x-1,y-1,2,2,trim)
   }
  }
  glint(0,0,b.aim?10:4,'white')
  c.translate(0,49)
 }else{
  const bull=level===10,rail=level===11||level===12,flight=level===15,twins=level===13
  mirror(s=>{
   const arm=b.punch>0?12:Math.sin(t*5)*4*s
   if(flight)for(let i=0;i<5;i++){
    polygon([12,-69+i*7,62-i*6,-89+arm+i*16,51-i*4,-63+arm+i*13,18,-34+i*3],i%2?steel:col)
   }
   if(!flight){
    box(6,-26,15,24,3,steel);box(5,-11,21,10,3,ink);rect(7,-9,16,4,col)
    if(rail){ring(16,-9,8,4,steel);ring(16,-9,4,2,trim)}
   }
   limb(20,-53,37+arm,-32,7,steel)
   box(25+arm,-44,23,24,5,ink);box(28+arm,-41,17,18,4,col)
   for(let j=0;j<3;j++)rect(29+arm+5*j,-40,3,6,trim)
  })
  polygon([-33,-63,33,-63,21,-22,0,-12,-21,-22],ink)
  polygon([-29,-59,29,-59,17,-24,0,-17,-17,-24],steel)
  mirror(s=>{
   polygon([0,-51,32,-62,21,-44,0,-34],col)
   if(bull)polygon([9,-76,24,-73,34,-91,34,-72,23,-60,11,-64],gold)
   if(level===18)polygon([17,-61,34,-40,39,-7,15,-18],'#723597')
  })
  if(rail){
   box(-30,-82,60,44,7,ink);box(-27,-79,54,38,5,col)
   for(let x of [-24,2]){rect(x,-68,22,15,deep);rect(x+2,-66,18,3,trim);rect(x+2,-60,6,6,gold)}
   label(level===11?'B / 02':'EXP',0,-73,6,ink)
   for(let x of [-22,16])rect(x,-50,6,6,trim)
   for(let j=0;j<7;j++)rect(-12+j*4,-35,2,8,ink)
  }else{
   for(let x of twins?[-14,14]:[0]){
    const w=twins?13:19
    box(x-w,-84,w*2,30,5,ink);box(x-w+3,-81,w*2-6,16,3,steel)
    for(let d of [-1,1]){rect(x+d*w*.45-4,-71,7,4,trim);rect(x+d*w*.45-2,-70,3,3,col)}
    if(bull){box(-12,-63,24,12,4,deep);ring(0,-55,5,2,gold)}
    if(flight)polygon([-7,-64,7,-64,0,-48],gold)
   }
   ring(0,-37,10,4,ink);ring(0,-37,7,3,col);glint(0,-37,4,trim)
  }
 }
 if(b.rage)for(let j=0;j<13;j++)glint(Math.sin(j*.49+t)*51,-49+Math.cos(j*.49+t)*44,3,gold)
 if(b.aim)label('!',0,-96,13,gold)
 c.restore()
}
function zoneAttack(b){
 const mode=level%4
 for(const h of alive()){
  const x=mode===0?h.x+Math.sin(b.t)*32:h.x
  const y=mode===1?300:h.y
  dangerZones.push({x,y,delay:mode===2?1.2:.88,w:mode===1?56:90,h:mode===1?77:26,mode})
 }
}
let dangerZones=[]
function advanceZones(dt){
 if(room||!bots.some(b=>b.boss&&b.hp>0)){dangerZones=[];return}
 if(alive().some(a=>a.power>0&&[13,14].includes(a.id)))return
 dangerZones=dangerZones.filter(z=>{
  if((z.delay-=dt)>0)return true
  burst(z.x,z.y-12,pink,16)
  for(const a of alive())if(Math.abs(a.x-z.x)<z.w/2&&Math.abs(a.y-z.y)<z.h/2&&a.z<25)asPlayer(a,()=>damage(z.x))
  return false
 })
}
function drawZones(){
 for(const {x,y,w,h,delay} of dangerZones){
  rect(x-w/2,y-h/2,w,h,'#ff40675c')
  rect(x-w/2,y+h/2,w,3,pink)
  rect(x-w/2,y+h/2,w*Math.max(0,1-delay),3,gold)
  label('!',x,y,12,'white')
 }
}
function transformBoss(b){
 const prev=b.form||1
 if(prev===3||b.hp>b.max*(3-prev)/3)return
 b.form=prev+1;b.rage=true;b.hp=Math.max(1,b.hp)
 b.shift=b.t;b.aim=0;b.cd=.55
 announce(b.form===2?'FASE 2 / CORAZZA':'FASE 3 / TITANO',1)
 burst(b.x,b.y-78,b.form===2?cyan:gold,30)
 tone(70,.48,'sawtooth',.061,b.form===2?320:610)
 if(!reduced)slowMo=.32
 if(b.form===3)zoneAttack(b)
}
function titan(b){
 const n=b.form||1,hot=n===3,col=hot?gold:cyan
 const grow=n===1||reduced?1:clamp((b.t-b.shift)*3,0,1)
 const size=(level&&level<10?1.18:1)+[0,0,.14,.26][n]-(1-grow)*.13
 c.save();c.translate(b.x,b.y);c.scale(size,size)
 if(n>1){
  for(const d of [-1,1]){
   c.save();c.scale(d,1)
   if(hot){
    for(let i=0;i<3;i++){
     let h=-105+i*29,k=105-i*10+Math.sin(b.t*5)*4
     polygon([29,h,k,h-41,k-13,h-8,43,h+23],ink)
     polygon([37,h,k-6,h-34,k-16,h-10,46,h+17],'#ad3853')
     polygon([48,h,k-9,h-31,k-19,h-20,48,h+5],gold)
    }
   }
   const x=58+Math.sin(b.t*3)*6
   polygon([x-24,-101,x,-122,x+23,-99,x+15,-45,x,-28,x-18,-56],ink)
   polygon([x-18,-99,x,-115,x+17,-97,x+11,-50,x,-36,x-12,-56],hot?'#763048':'#25587b')
   for(let j=0;j<3;j++)polygon([x-12,-95+j*14,x,-86+j*14,x+12,-95+j*14,x,-78+j*14],col)
   c.restore()
  }
 }
 c.translate(-b.x,-b.y);robot(b);c.restore()
 if(grow<1){c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.arc(b.x,b.y-78,20+grow*89,0,Math.PI*2);c.stroke()}
}
