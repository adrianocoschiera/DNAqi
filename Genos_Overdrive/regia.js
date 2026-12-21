const regia=(()=>{
 const clips=new Map(battute.map(([id,text],n)=>[id+'|'+text,n]))
 let player=null,serial=0,scene=0,time=0,paused=false,returnTo='settings',played=-1
 const stop=()=>{
  serial++
  if(player){player.pause();player=null}
  window.speechSynthesis?.cancel();if(window.speechSynthesis?.paused)window.speechSynthesis.resume()
 }
 function dub(i,line){
  stop()
  if(!enabled||!voice)return
  const n=clips.get(i+'|'+line)
  if(n===undefined)return systemVoice(i,line)
  const ticket=serial
  player=new Audio('voci/'+n+'.mp3')
  player.play().catch(()=>{if(ticket===serial){player=null;systemVoice(i,line)}})
 }
 const lengths=[3.5,3.8,4.35,3.25,3.65,5,2.4,4.4]
 const credits=[
 ['IL DIRETTIVO',[0,2,3,5,8,4,6]],
 ['I CUSTODI',[1,7,9,10]],
 ['EROI TRA I MONDI',[11,12,13,14]],
 ['OLTRE IL SEGNALE',[15,16,17,18]],
 ['DIETRO LE VOCI',[]],
 ['I CUSTODI DEL DNA',[]]]
 const active=()=>mode==='film'||mode==='credits'
 const total=()=>mode==='film'?lengths.length:credits.length
 const duration=()=>mode==='film'?lengths[scene]:[8,6,6,6,6,9][scene]
 function enter(m,back){
  scene=time=0;paused=false;played=-1;returnTo=back
  if(m==='film')cast(16)
  setMode(m);cue()
 }
 function cue(){
  if(mode==='film'){
   $('status').textContent=scene===7?'Genos Overdrive':battute[scene][1]
   if(scene<7)dub(...battute[scene])
   else {stop();tone(170,.9,'sine',.26,32);tone(339,2.7,'sine',.17,337);tone(675,1.8,'sine',.09,675)}
  }else{
   const [key,ids]=credits[scene]
   $('status').textContent=key+' '+ids.map(i=>names[i]).join(', ')
   if(scene===5)dub(...battute[7])
  }
 }
 function leave(){stop();setMode(returnTo)}
 function advance(){
  stop()
  if(++scene>=total())return leave()
  paused=false;time=0;layout();cue()
 }
 function buttons(){
  let z=Math.min(W/474,H/490)
  ui('SALTA',mid-144*z,H-32*z,z,leave,false,128)
  ui(paused?'RIPRENDI':'PAUSA',mid,H-32*z,z,()=>{
   paused=!paused
   if(paused){player?.pause();window.speechSynthesis?.pause()}
   else{if(player&&!player.ended&&enabled&&voice)player.play().catch(()=>{});window.speechSynthesis?.resume()}
   layout()
  },false,142)
  ui(scene===total()-1?'FINE':'AVANTI',mid+144*z,H-32*z,z,advance,true,128)
 }
 function tick(dt){
  if(paused||document.hidden)return
  time+=dt
  if(mode==='credits'&&scene===5&&time>=3.9&&played!==scene){dub(...battute[8]);played=scene}
  if(time>=duration()&&(!player||player.ended||time>duration()+2.5))advance()
 }
 function text(s,x,y,size,color,max){
  c.font='bold '+size+'px Arial,sans-serif';c.fillStyle=color;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y,max)
 }
 function art(){
  const tall=W/H<1.08,w=tall?480:960,h=tall?760:540,z=Math.min(W/w,H/h)
  const u=time/duration(),f=reduced?.5:Math.min(1,u),t=reduced?0:time
  rect(0,0,W,H,'#050417')
  c.save();c.translate(mid-w*z/2,(H-h*z)/2);c.scale(z,z)
  const top=tall?90:52,bottom=h-(tall?200:156),m=w/2,cy=(top+bottom)/2
  c.save();c.beginPath();c.rect(0,top,w,bottom-top);c.clip()
  if(ok(pic.roma)){
   let k=Math.max(w/1672,(bottom-top)/941)*(mode==='film'?1.04+.18*f:1.04)
   c.drawImage(pic.roma,m-836*k+(scene%2?1:-1)*f*38,cy-470*k,1672*k,941*k)
  }
  rect(0,top,w,bottom-top,mode==='credits'?'#060523de':scene===0?'#11043738':'#0a0529aa')
  if(mode==='film'){
   for(let j=0;j<93;j++)rect((j*193+27*t)%w,(83*j+310*t)%h,1,7,'#b3faff55')
   if(scene===0){
    label('R O M A',m,cy-22,tall?50:77,'white');label('2 0 8 8',m,cy+54,22,gold)
   }else if(scene===1||scene===2){
    c.save();c.translate(m,cy);let a=(tall?.69:1)*(1+f*.08);c.scale(a,a)
    box(-260,-130,520,260,18,'#615380');box(-252,-122,504,244,14,'#110e2a')
    for(let d of [-1,1]){
     c.save();c.translate(115*d,-15)
     for(let [r,col] of [[97,'#9b93c4'],[90,'#231d47'],[76,'#ca815a'],[64,'#3b2140'],[18,cyan]]){
      c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill()
     }
     c.rotate(t*1.6);for(let n=0;n<6;n++){c.rotate(Math.PI/3);rect(-9,27,18,26,'#101026')}
     c.restore()
    }
    label('REC',0,-17,13,pink);label('ARCHIVIO   /   01',0,99,13,cyan);c.restore()
   }else if(scene<7){
    const s=(tall?485:610)*(1+.12*f),x=tall?m:w*(scene===6?.5:.69)
    face(16,x-s/2,cy-s*(scene===6?.53:.46),s)
    if(!tall&&scene!==6){label('GENOS',169,cy-14,43,'white');label('IN DIRETTA',169,cy+33,17,pink)}
   }else{
    for(let j=0;j<4;j++){c.beginPath();c.strokeStyle='#71ffff90';c.lineWidth=3;c.arc(m,cy,(f*600+150*j)%600,0,7);c.stroke()}
    rect(0,cy-72,w,144,'#08071ce6');c.drawImage(title,w*.05,cy-w*.056,w*.9,w*.112)
   }
   for(let j=0;j<w;j+=6){
    let a=3+Math.abs(Math.sin(j*.06+t*6)*Math.cos(j*.013-t*4))*23
    rect(j,bottom-a,4,a,j%18?cyan:pink)
   }
  }else{
   const [key,ids]=credits[scene],row=tall?2:4
   if(ids.length){
    const per=tall&&ids.length>4?3:row,rows=Math.ceil(ids.length/per),dy=(bottom-top-20)/rows
    const s=Math.min(dy-36,w/per-22,176)
    ids.forEach((id,j)=>{
     let x=m+((j%per)-(Math.min(per,ids.length-Math.floor(j/per)*per)-1)/2)*(s+20)
     let y=top+10+dy*(Math.floor(j/per)+.5)-s/2-15
     rect(x-s/2-3,y-3,s+6,s+6,j%2?pink:cyan);face(id,x-s/2,y,s)
     print(names[id],x,y+s+17,19,'white',s+10)
    })
   }else if(scene===4){
    ;['DOPPIAGGIO ITALIANO','Voci sintetiche Piper','Paola  /  Riccardo','19 profili vocali','Con Ada e Ape Riff'].forEach((a,i)=>print(a,m,cy-102+51*i,i?23:27,i? 'white':gold,w-32))
   }else if(ok(pic.logo))c.drawImage(pic.logo,m-145,cy-145,290,290)
  }
  if(!reduced){c.globalAlpha=clamp(1-Math.min(time,duration()-time)*4,0,1);rect(0,top,w,bottom-top,'#050417')}
  c.restore()
  label(mode==='film'?'RADIO ROMA   /   21.08':credits[scene][0],m,top-23,tall?15:16,cyan)
  let line=mode==='film'?(scene===7?'I Custodi del DNA':battute[scene][1]):scene===5?battute[time<3.9?7:8][1]:['I Custodi del DNA','Roma • 2088','Il multiverso delle differenze','Con il tuo Custode personalizzato','Genos Overdrive'][scene]
  const rows=['']
  for(let word of line.split(' ')){if((rows.at(-1)+' '+word).length>(tall?32:60))rows.push(word);else rows[rows.length-1]=(rows.at(-1)+' '+word).trim()}
  rows.forEach((r,j)=>text(r,m,bottom+(tall?61:42)+(j-(rows.length-1)/2)*31,25,'white',w-26))
  rect(0,h-78,w,3,'#21204b');rect(0,h-78,w*(scene+Math.min(1,u))/total(),3,gold)
  c.restore()
 }
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&active()&&!paused)menu.children[1]?.click()
  else if(document.hidden&&!active())stop()
 })
 return {paused:()=>active()&&paused,active,art,buttons,enter,tick,leave,dub,stop,speaking:()=>player&&!player.paused}
})()
