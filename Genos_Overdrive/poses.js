const poseCache=new Map();
function framesFor(hero){
 if(!poseCache.has(hero)){
  poseCache.set(hero,Array.from({length:6},(_,frame)=>{
   const image=new Image();image.src=genosFrames[hero+'-'+frame+'.webp'];return image;
  }));
 }
 return poseCache.get(hero);
}
function poseIndex(step,jump,attack,hurt){
 if(hurt)return 5;
 if(attack)return 4;
 if(jump)return 3;
 return step?1+Math.floor(step*9)%2:0;
}
function drawFighter(hero,time,step,jump,attack,strike,hurt){
 if(hero===18)return forge.draw(time,step,jump,attack,strike,hurt)
 if(hero===0){
  if(!ok(pic.adriano))return false
  const f=poseIndex(step,jump,attack,hurt)
  c.drawImage(suit10(pic.adriano,0,true),(f%3)*512,Math.floor(f/3)*512,512,512,-[256,250,260,235,185,255][f]*.23,-[475,450,473,380,480,474][f]*.23,118,118)
  return true
 }
 if(usesCard(hero))return drawOriginal(hero,time,step,jump,attack,strike,hurt)
 const recovery=mode==='play'&&!jump&&!hurt&&attack>0&&attack<.047&&!reduced
 const frame=recovery?1:poseIndex(step,jump,attack,hurt);
 const frames=framesFor(hero);
 const image=ok(frames[frame])?frames[frame]:frames[0];
 if(!ok(image))return false;
 const youth=[10,12,13,14,15].includes(hero)?.88:1;
 const height=[111,104,104,88,98,77][frame]*youth;
 const width=height*image.naturalWidth/image.naturalHeight;
 const swing=frame===4?Math.sin(Math.PI*Math.min(1,attack/(strike===2?.24:.17))):0;
 c.save();
 c.translate(recovery?3:swing*(strike===2?9:5),frame===0&&!reduced?Math.sin(time*3)*1.3:0);
 if(frame===4){
  const lean=[0,0,-.08,.07,-.16,.11,.08,.14,-.13,-.05,.12,-.12,.09,.06,-.04,.04,.08,0][hero]
  c.translate(0,-42);c.rotate((lean+[-.085,.06,-.13][strike])*swing);c.translate(0,42)
 }
 flourish10(hero,time,swing)
 c.drawImage(suit10(image,hero),-width*(frame===4?.36:.5),-height,width,height);
 c.restore();
 if(mode!=='play'&&frame===4&&swing>.38){
  c.save();c.strokeStyle=heroes[hero][3];c.lineWidth=strike===2?4:2;
  c.beginPath();c.ellipse(14,-48,59,39,strike===1?.4:-.35,-.65,.45);c.stroke();c.restore();
 }
 return true;
}

// Cache a clothing palette per source pose. Keep skin, faces, highlights and outlines.
const wardrobe=new WeakMap()
function suit10(img,id,atlas=false){
 if(!costumes||!img)return img
 const key=costumes+'-'+id
 let cache=wardrobe.get(img)
 if(!cache){cache=new Map();wardrobe.set(img,cache)}
 if(cache.has(key))return cache.get(key)
 const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height
 const canvas=makeCanvas(w,h),g=canvas.getContext('2d')
 if(!g.getImageData)return img
 g.drawImage(img,0,0)
 let data
 try{data=g.getImageData(0,0,w,h)}catch{return img}
 if(!data?.data)return img
 const a=data.data, rgb=uniforms[costumes].slice(2).map(s=>s.slice(1).match(/../g).map(v=>parseInt(v,16)))
 for(let j=0;j<a.length;j+=4){
  const y=atlas?(j/4/w%512)/512:j/4/w/h
  if(!a[j+3]||y<([10,12,13,14,15].includes(id)?.36:id===1||id===17?.30:.26))continue
  const r=a[j],b=a[j+2],v=a[j+1],lum=(r+v*2+b)/4
  if(lum<22||lum>239||(r>v*1.1&&v>b*1.08))continue
  const light=Math.min(1,lum/210+(y>.56&&y<.60?.45:0)),shade=Math.min(1,lum/85)
  for(let n=0;n<3;n++)a[j+n]=a[j+n]*.18+.82*shade*(rgb[1][n]*(1-light)+rgb[0][n]*light)
 }
 g.putImageData(data,0,0);cache.set(key,canvas);return canvas
}
function flourish10(i,t,swing){
 if(!swing||reduced)return
 const col=heroes[i][3]
 const tilt=[-.45,.21,-.26,.5,-.35,.14,-.12,.52,-.55,.29,.12,-.33,.22,-.19,.25,-.08,.46,.05][i]
 c.save();c.translate(25,-50);c.rotate(tilt*2)
 for(let j=0;j<10;j++){
  const a=j*.17+t*3,r=20+swing*38+j%3*3
  const x=Math.cos(a)*r,y=Math.sin(a)*r*.58
  rect(x,y,3+j%3,2,j%2?col:'white')
 }
 c.restore()
}

// Short arcs follow each weapon's reach. The energy ribbons are drawn in local space.
function strike12(){
 if(reduced||!p.attack||p.hurt||p.throwTime||p.kick)return
 const f=clamp(1-p.attack/(p.span12||.17),0,1),col=heroes[choice][3]
 const blade=choice===7||choice===8,heavy=p.strike===2
 c.save()
 c.globalAlpha*=Math.min(1,(1-f)*3)
 if(choice===1){
  for(let i=0;i<3;i++){
   const x=44+f*38-i*9,y=-54+i*8
   rect(x-20,y,20,3,col);rect(x-6,y,6,2,'white')
  }
 }else if(choice===17){
  for(let j=0;j<2;j++)for(let i=0;i<16;i++){
   const z=i*.32+f*5+j*Math.PI
   rect(24+i*4,-55+Math.sin(z)*11,6,3,i%4?cyan:'white')
  }
 }else if(choice===2){
  for(let j=0;j<2;j++)for(let k=0;k<38;k++){
   let x=25+k*1.6,y=-52+Math.sin(k*.21+f*7+j*Math.PI)*(4+f*9)
   rect(x,y,3,2,j?col:'#fff4d2')
  }
 }else{
  const reach=blade?96:choice===0?82:heroes[choice][6]||60
  const side=(p.strike===1?-1:1)*(choice===8?-1:1)
  for(let i=0;i<32;i++){
   const a=side*(-1.16+f*2.35+i*.035),r=reach*(heavy?1.12:1)
   const x=6+Math.cos(a)*r,y=-51+Math.sin(a)*(blade?51:35)
   rect(x,y,2+i*.13,2+i*(heavy?.16:.07),i>25?'white':col)
   if(heavy)rect(x*.84,y+7,3,3,gold)
  }
  if(choice===3||choice===12)for(let k=0;k<6;k++){
   const a=k*1.047+f*2,x=43+Math.cos(a)*f*35,y=-60+Math.sin(a)*f*35
   rect(x-4,y,9,2,gold);rect(x,y-4,2,9,'white')
  }
 }
 c.restore()
}
