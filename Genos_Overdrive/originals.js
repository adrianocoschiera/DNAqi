// Coordinates are measured on the 480 x 640 character cards.
// Keep each moving part in the same local coordinate space as its pivot.
const originalLayers = new Map()
const usesCard = hero => hero === 1 || hero === 17

function cardLayers(hero) {
 const key=hero+costumes*20
 if (originalLayers.has(key)) return originalLayers.get(key)
 const source = cast(hero,true)
 if (!ok(source)) return null
 function part(outline) {
  const layer = makeCanvas(480,640)
  const g = layer.getContext('2d')
  g.imageSmoothingQuality = 'high'
  g.beginPath()
  for (let i=0; i<outline.length; i+=2) g.lineTo(outline[i],outline[i+1])
  g.closePath()
  g.clip()
  g.drawImage(source,0,0,480,640)
  return layer
 }
 const layers = hero === 1 ? {
  chair: part([50,306,86,301,91,284,100,279,122,277,132,285,130,295,151,296,170,316,203,322,302,322,349,302,352,262,362,243,379,250,381,265,366,278,357,279,357,307,374,309,379,293,408,287,417,295,417,304,432,309,440,319,439,352,429,360,414,362,404,379,398,405,385,412,357,410,331,395,324,416,372,418,387,426,396,448,398,491,393,524,377,552,355,558,335,551,319,531,313,509,302,520,308,549,304,577,290,588,271,584,265,564,265,531,270,515,251,526,247,566,233,574,166,567,166,551,141,550,132,566,117,570,105,562,104,550,84,547,84,530,94,528,108,455,118,433,115,396,102,376,98,364,55,361,42,353,42,318]),
  body: part([111,229,118,211,124,193,139,189,148,193,151,203,150,222,155,246,177,212,191,202,221,189,211,154,210,142,214,140,217,120,227,108,238,103,251,103,266,108,274,120,276,141,280,144,274,163,271,184,287,192,291,178,329,176,343,186,345,212,340,217,362,225,364,244,360,255,353,301,350,312,328,335,309,344,317,361,316,366,303,356,281,361,229,356,201,356,179,357,166,345,166,328,179,317,182,277,164,293,151,296,138,284,132,268,129,241,123,249,117,247,121,231]),
  stick: part([139,192,163,123,167,122,169,126,145,197]),
  lettering: part([188,223,280,223,280,278,188,278])
 } : {
  torso: part([204,114,208,99,212,108,217,96,226,104,246,92,245,101,258,94,254,105,267,99,263,112,276,103,265,131,271,140,263,161,263,173,293,190,306,197,311,220,292,264,285,299,295,341,264,378,243,384,215,375,183,346,194,298,183,269,165,235,173,200,216,173,216,164,207,149,207,138,211,136]),
  arm: part([182,190,163,199,147,220,146,238,136,265,116,284,109,312,100,310,88,316,75,336,83,350,110,360,123,340,151,313,158,289,172,278,181,249,190,217]),
  leg: part([193,327,165,365,150,408,145,444,126,472,125,512,118,540,97,568,93,591,103,599,129,597,154,576,153,548,166,511,183,484,181,458,210,421,238,378,220,345])
 }
 if(costumes)for(const k of Object.keys(layers))if(k!=='stick'&&k!=='lettering')layers[k]=suit10(layers[k],hero)
 originalLayers.set(key,layers)
 return layers
}
function limbLayer(layer,x,y,angle) {
 c.save()
 c.translate(x,y)
 c.rotate(angle)
 c.drawImage(layer,-x,-y)
 c.restore()
}
function liveWheel(layer,x,y,rx,ry,distance) {
 c.save()
 c.translate(x,y)
 c.scale(rx/ry,1)
 c.rotate(distance/ry)
 c.beginPath()
 c.arc(0,0,ry,0,Math.PI*2)
 c.clip()
 c.drawImage(layer,x-rx,y-ry,rx*2,ry*2,-ry,-ry,ry*2,ry*2)
 for(let i=0;i<5;i++){
  c.rotate(Math.PI*2/5)
  rect(-2,-ry+2,5,ry*.27,i===0?gold:'white')
 }
 c.restore()
}
function drawOriginal(hero,time,step,jump,attack,strike,hurt) {
 const layers=cardLayers(hero)
 if(!layers) return false
 const push=attack?Math.sin(Math.PI*Math.min(1,attack/(strike===2?.24:.17))):0
 const stride=step?Math.sin(step*16):0
 const facing=mode==='play'?p.dir:1
 c.save()
 if(hero===1) {
  const distance=mode==='play'?p.travel:step*130
  c.scale(-.235,.235)
  c.translate(-240,-588)
  c.translate(240,507)
  c.rotate(jump?.105:hurt?.055:-.025*push)
  c.translate(-240,-507)
  c.drawImage(layers.chair,0,0)
  liveWheel(layers.chair,372,493,23,48,-distance/.235)
  liveWheel(layers.chair,293,560,8,17,-distance/.235)
  c.translate(0,Math.sin(time*4)*2+stride*3)
  c.translate(240,347)
  c.rotate(hurt?.12:-push*.07)
  c.translate(-240,-347)
  c.drawImage(layers.body,0,0)
  if(facing===1) {
   c.save();c.translate(468,0);c.scale(-1,1);c.drawImage(layers.lettering,0,0);c.restore()
  }
  limbLayer(layers.stick,142,195,-push*[1.52,1.08,1.78][strike]+.08*stride)
  if(push>.3)impact(47,330,.09,strike===2)
 } else {
  c.scale(.235,.235)
  c.translate(-240,-599)
  const bob=jump?16:step?Math.abs(stride)*15:Math.sin(time*3)*4
  for(const side of [-1,1]){
   c.save()
   if(side===1){c.translate(480,0);c.scale(-1,1)}
   c.translate(0,-Math.max(0,side*stride)*19)
   limbLayer(layers.leg,212,354,jump?.42:stride*.34)
   c.restore()
  }
  c.translate(push*29-(hurt?32:0),-bob)
  c.drawImage(layers.torso,0,0)
  for(const side of [-1,1]){
   c.save()
   if(side===1){c.translate(480,0);c.scale(-1,1)}
   const extension=side===1?push*[1.45,1.12,1.56][strike]:push*(strike===2?1.32:.31)
   const angle=extension+stride*.32*side+(jump?.3:0)
   limbLayer(layers.arm,172,211,angle)
   c.translate(172,211);c.rotate(angle);c.translate(-172,-211)
   const phase=reduced?0:Math.floor(time*12)
   c.lineJoin='bevel'
   c.shadowColor='#36efff'
   c.shadowBlur=6
   for(let j=0;j<2;j++){
    const dx=Math.cos(phase*1.3+j*3)*14
    const path=[97,335,69+dx,319,76,293,50+dx,302,47+dx,278,33+dx,263-j*12]
    c.beginPath()
    for(let k=0;k<path.length;k+=2)c.lineTo(path[k],path[k+1])
    c.strokeStyle='#20eaff';c.lineWidth=7;c.stroke()
    c.strokeStyle='white';c.lineWidth=3.5;c.stroke()
   }
   c.restore()
  }
 }
 c.restore()
 return true
}
