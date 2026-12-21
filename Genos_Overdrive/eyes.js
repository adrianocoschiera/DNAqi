// Genos Overdrive · controlli oculari opzionali per P1
const eyes=(()=>{
 const el=document.createElement('div')
 el.innerHTML=`
 <div id="eyeDialog" hidden role="dialog" aria-modal="true" aria-labelledby="eyeTitle"><section>
 <h2 id="eyeTitle">GIOCA A MODO TUO</h2>
 <div><button id="eyeOff">Disattivato</button><button id="eyeMouse">Puntatore oculare</button><button id="eyeCam">Occhi · Beta</button></div>
 <div><button id="eyeHand">☝ Mano</button><button id="eyeHead">↔ Testa</button><button id="eyeScan">Pulsante unico</button></div>
 <p id="eyeInstructions"></p>
 <div><button id="eyeHelp"></button><button id="eyeCycle"></button></div>
 <div><button id="eyeTime"></button><button id="eyeSpeed"></button></div>
 <p>Mano, testa e occhi usano la webcam sul dispositivo. Nessun video registrato.</p>
 <p id="eyeMsg" role="status"></p>
 <div><button id="eyeDone">Torna al gioco</button></div>
 </section></div>
 <div id="eyeCal" hidden><p id="eyeInfo"></p><span id="eyeTarget" hidden></span><button id="eyeCancel">Annulla</button></div>
 <div id="eyeGuide" role="status" hidden></div><div id="eyeSteps" hidden></div><div id="eyeBar" hidden></div><div id="eyeCursor" hidden></div>`
 document.getElementById('stage').append(el)
 const get=id=>document.getElementById('eye'+id),dialog=get('Dialog'),cal=get('Cal'),cursor=get('Cursor'),bar=get('Bar'),target=get('Target')
 const delays=[350,550,800,1100,1500],speeds=[1,.75,.5]
 let anchor=null,source='',delay=550,speed=.75,point=null,focus=null,since=0,fired=false,held='',lock=null,scene='',until=0,scale=1,top=0,left=0
 try{const a=JSON.parse(localStorage.genosEyes);if(a.pointer)source='pointer';if(delays.includes(a.delay))delay=a.delay;if(speeds.includes(a.speed))speed=a.speed}catch{}
 const label=()=>({cam:'OCCHI',pointer:'PUNTATORE',head:'TESTA',hand:'MANO',scan:'PULSANTE'})[source]||'OFF'
 const height=()=>Math.round(Math.min(H*.25, W/H<1.2?148:Math.min(96,Math.max(52,H*.13))))
 function refresh(msg){
  saveAccess()
  for(const [id,key] of [['Off',''],['Mouse','pointer'],['Cam','cam'],['Hand','hand'],['Head','head'],['Scan','scan']])get(id).setAttribute('aria-pressed',source===key)
  get('Time').textContent='Fissazione · '+delay+' ms'
  get('Speed').textContent='Velocità · '+Math.round(100*speed)+'%'
  get('Msg').textContent=msg??('Modalità · '+label())
  try{localStorage.genosEyes=JSON.stringify({pointer:source==='pointer',delay,speed})}catch{}
 }
 function release(){if(held)delete keys[held];held=''}
 function reset(){
  release();focus?.classList?.remove('eyeFocus');focus=null;lock=null;fired=false;cursor.hidden=true
 }
 function open(){reset();dialog.hidden=false;refresh();get('Done').focus({preventScroll:true})}
 function close(){reset();dialog.hidden=true;until=performance.now()+500;layout()}
 function switchTo(key,msg){unmark();runUntil=0;stop();reset();anchor=null;point=null;source=key;refresh(msg);layout()}
 get('Off').onclick=()=>switchTo('')
 get('Mouse').onclick=()=>switchTo('pointer','Attivo. Prova a fissare il tasto qui sotto.')
  let simple=false,scanMs=1100,selected=null,nextScan=0,runUntil=0,task='',lastCue='',cueAt=0
 const guide=get('Guide'),stepBar=get('Steps')
 const cameraMode=()=>['cam','hand','head'].includes(source)
 const prompts={hand:'Muovi l’indice come un cursore. Fermati sul comando per sceglierlo.',head:'Gira il viso a destra o sinistra, alza o abbassa il mento. Fermati per scegliere.',scan:'Premi Spazio o Invio sulla scelta illuminata. In battaglia il tempo si ferma mentre scegli.',cam:'Segui i 9 punti con gli occhi. Fissa un comando per sceglierlo.',pointer:'Il dispositivo muove il mouse. Fissa un comando per sceglierlo.'}
 const instructions=()=>prompts[source]||'Scegli un controllo per il giocatore 1. La guida con simboli si può usare anche con i comandi classici.'
 try{const a=JSON.parse(localStorage.genosAccess);simple=a.simple===true;if(a.scan)source='scan';if([700,1100,1600,2200].includes(a.ms))scanMs=a.ms}catch{}
 function saveAccess(){
  get('Help').setAttribute('aria-pressed',simple)
  get('Help').textContent='Guida CAA · '+(simple?'Sì':'No')
  get('Cycle').textContent='Scansione · '+scanMs+' ms'
  get('Instructions').textContent=instructions()
  try{localStorage.genosAccess=JSON.stringify({simple,scan:source==='scan',ms:scanMs})}catch{}
 }
 get('Help').onclick=()=>{simple=!simple;refresh();layout()}
 get('Cycle').onclick=()=>{scanMs=({700:1100,1100:1600,1600:2200,2200:700})[scanMs];refresh()}
 get('Scan').onclick=()=>switchTo('scan')
 for(const [id,key] of [['Hand','hand'],['Head','head'],['Cam','cam']])get(id).onclick=()=>startCamera(key)
 function unmark(){selected?.classList.remove('scanNow');selected=null;nextScan=0}
 function scan(t){
  const area=!dialog.hidden?dialog:mode==='play'?stepBar:menu
  const list=[...area.querySelectorAll('button:not(:disabled)')].filter(b=>b.offsetWidth)
  if(!list.includes(selected)||t>=nextScan){
   const n=(list.indexOf(selected)+1)%list.length
   unmark();selected=list[n];nextScan=t+scanMs
   selected?.classList.add('scanNow')
   selected?.scrollIntoView({block:'nearest'})
  }
 }
 window.addEventListener('keydown',e=>{
  if(e.target.tagName==='INPUT'||!['Space','Enter','NumpadEnter'].includes(e.code))return
  if(source!=='scan')return
  e.preventDefault();e.stopImmediatePropagation()
  if(!e.repeat&&selected?.isConnected){audio();selected.click();nextScan=performance.now()+scanMs}
 },true)
 // A held switch at the title screen starts scanning even on a fresh install.
 let holdTimer
 window.addEventListener('blur',()=>{clearTimeout(holdTimer);holdTimer=null})
 window.addEventListener('keydown',e=>{
  if(e.code!=='Space'||source||mode!=='home'||!dialog.hidden)return
  e.preventDefault();e.stopImmediatePropagation()
  if(!e.repeat)holdTimer=setTimeout(()=>{if(mode==='home'&&dialog.hidden){switchTo('scan');open()}},1250)
 },true)
 window.addEventListener('keyup',e=>{
  if(e.code==='Space'&&holdTimer){clearTimeout(holdTimer);holdTimer=null;if(!source&&mode==='home'&&dialog.hidden)menu.children[0]?.click()}
 },true)
 const tasks={auto:'▶ AVANTI',back:'◀ INDIETRO',jump:'↑ SALTA',ult:'✦ DNA',use:'✋ USA',pause:'Ⅱ PAUSA'}
 for(const [k,name] of Object.entries(tasks)){
  const b=document.createElement('button');b.textContent=name;stepBar.append(b)
  b.onclick=()=>{
   if(mode!=='play'||source!=='scan'||runUntil)return
   unmark();release()
   if(k==='pause')return setMode('pause')
   task=k;runUntil=performance.now()+1050
   if(k==='use')action(doorAtPlayer()?'door':'grab')
   if(k==='jump'||k==='ult')action(k)
  }
 }
 function mission(){return crates.find(a=>!a.got&&a.mission&&a.x===gates[stage]+73)}
 function single(t){
  if(mode!=='play'||!dialog.hidden){runUntil=0;scan(t);return}
  if(finish||p.hp<=0){unmark();release();runUntil=0;return}
  if(runUntil&&t>=runUntil){runUntil=0;release()}
  if(!runUntil){scan(t);return}
  release()
  if(task==='auto'){
   const enemy=bots.filter(a=>a.hp>0).sort((a,b)=>distance(a,p)-distance(b,p))[0]
   const obj=locked&&mission()
   if(enemy)return drive(enemy)
   if(obj&&!isContact())return drive(obj)
   if(obj&&Math.abs(obj.y-p.y)>13)held=obj.y>p.y?'down':'up'
   else held=obj&&obj.x<p.x?'left':'right'
  }else if(task==='back')held='left'
  else if(task==='jump')held='right'
  if(held)keys[held]=true
 }
 function cue(t){
  guide.hidden=!simple||!dialog.hidden||!cal.hidden||!['play','select','home','pause','intro','prologue','ride','roof'].includes(mode)
  if(guide.hidden){lastCue='';return}
  const playing=mode==='play'
  let line=({select:'☝ Scegli un eroe',home:'▶ Scegli come giocare',pause:'Ⅱ Pausa',ride:'↔ Evita gli ostacoli',roof:'↕ Cambia corsia'})[mode]||'▶ Segui la storia'
  if(playing){
   const obj=mission()
   line=finish?'★ Missione finita':bots.some(a=>a.hp>0)?(source==='scan'?'▶ Avanti per attaccare':'⚔ Attacca il nemico'):locked&&obj?(isContact()?'◆ Raggiungi il simbolo':'▣ Colpisci il bersaglio'):room?.clear?'🚪 Vai alla porta':'➜ Vai a destra'
  }
  guide.classList.toggle('inGame',playing)
  if(lastCue!==line){
   lastCue=line;guide.textContent=line;cueAt=t+500
  }
  if(cueAt&&t>=cueAt){cueAt=0;if(!['intro','prologue'].includes(mode))sayIT(choice,line.slice(line.indexOf(' ')+1))}
 }
 function position(kind,r){
  if(kind==='hand'){
   const finger=r.multiHandLandmarks?.[0]?.[8]
   return finger&&[1-finger.x,finger.y]
  }
  if(kind==='head'){
   const a=r.multiFaceLandmarks?.[0]
   if(!a)return
   const w=Math.abs(a[454].x-a[234].x),h=Math.abs(a[152].y-a[10].y)
   if(w<.05||h<.08)return
   return [((a[454].x+a[234].x)/2-a[1].x)/w,(a[1].y-a[10].y)/h]
  }
  return features(r.multiFaceLandmarks?.[0],r.image.width/r.image.height)
 }

 get('Cancel').onclick=()=>switchTo('','Calibrazione annullata.')
 get('Done').onclick=close
 get('Time').onclick=()=>{delay=delays[(delays.indexOf(delay)+1)%delays.length];refresh()}
 get('Speed').onclick=()=>{speed=speeds[(speeds.indexOf(speed)+1)%speeds.length];refresh()}
 const continuous=['left','right','up','down','fire','guard']
 function action(k){
  if(mode!=='play')return
  lock=null;release()
  if(k==='pause')return setMode('pause')
  if(k==='dash'){const d=p.dir<0?'left':'right';press(d);press(d);delete keys[d];return}
  press(k)
  if(continuous.includes(k))held=k
  else delete keys[k]
 }
 for(const [k,name] of Object.entries({left:'◀ SX',right:'DX ▶',up:'▲ SU',down:'▼ GIÙ',fire:'AZIONE',jump:'SALTA',grab:'PRENDI',door:'ENTRA',guard:'PARA',dash:'SCATTO',ult:'DNA',pause:'PAUSA'})){
  const b=document.createElement('button');b.textContent=name;b.dataset.action=k;bar.append(b)
  b.onclick=()=>{if(!fired||focus!==b){action(k);if(held)setTimeout(()=>{if(held===k&&focus!==b)release()},220)}}
 }
 window.addEventListener('pointermove',e=>{if(source==='pointer'&&e.pointerType!=='touch')point={x:e.clientX,y:e.clientY}})
 function lost(){
  reset();point=null
  if(mode==='play')setMode('pause')
  pause13()
 }
 document.addEventListener('pointerleave',()=>{if(source==='pointer')lost()})
 window.addEventListener('blur',()=>{if(source)lost()})
 window.addEventListener('pagehide',()=>{if(cameraMode())switchTo('')})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&cameraMode()){lost();switchTo('');open();refresh('Webcam spenta. Riattivala per riprendere.')}})
 function drive(enemy){
  release()
  const dx=enemy.x-p.x,dy=enemy.y-p.y
  if(!p.attack)p.dir=dx<0?-1:1
  held=Math.abs(dy)>13?(dy<0?'up':'down'):Math.abs(dx)>(enemy.boss?95:49)?(dx<0?'left':'right'):'fire'
  keys[held]=true
 }
 function tick(t){
  cue(t)
  stepBar.hidden=source!=='scan'||mode!=='play'||!dialog.hidden
  if(!stepBar.hidden)stepBar.style.height=height()+'px'
  if(source==='scan'){
   bar.hidden=true;single(t);return !dialog.hidden
  }
  if(!cal.hidden||(!dialog.hidden&&!source))return true
  const playing=source&&mode==='play'
  bar.hidden=!playing
  if(!source)return false
  if(playing){
   bar.style.height=height()+'px'
  }
  const state=mode+':'+dialog.hidden
  if(state!==scene){scene=state;reset();until=t+350}
  if(cameraMode()&&t-seen>350){reset();if(t-seen>1200)lost();return !dialog.hidden}
  if(!point||t<until||document.hidden)return !dialog.hidden
  const {x,y}=point
  if(anchor){if(Math.hypot(anchor.x-x,anchor.y-y)<Math.min(25,H*.033))return !dialog.hidden;anchor=null}
  cursor.hidden=false;cursor.style.left=x+'px';cursor.style.top=y+'px'
  let b=document.elementFromPoint(x,y)?.closest('button')
  if(b?.disabled||!dialog.hidden&&!dialog.contains(b))b=null
  if(!b&&playing&&!finish&&p.hp>0){
   const u=(x-left)/scale+Math.round(cam),v=(y-top)/scale
   let best=Infinity
   for(const bot of bots){
    if(bot.hp<=0)continue
    const d=Math.hypot((bot.x-u)*1.3,bot.y-(bot.z||0)-(bot.boss?68:38)-v)
    if(d<(bot.boss?94:57)&&d<best){best=d;b=bot}
   }
   if(!b&&v>245&&v<350&&!p.carry&&props.some(a=>Math.abs(a.x-u)<32&&Math.abs(a.y-v)<39&&a===nearestItem()))b=bar.children[6]
   if(!b&&!room&&v>160&&v<290&&houses.some(a=>Math.abs(a.x-u)<42&&a===doorAtPlayer()))b=bar.children[7]
  }
  if(b!==focus){
   reset()
   cursor.hidden=false;focus=b;since=t;focus?.classList?.add('eyeFocus')
  }
  const k=b?.dataset?.action
  const duration=continuous.includes(k)?Math.min(240,delay):delay
  const progress=b?Math.min(1,(t-since)/duration):0
  cursor.style.setProperty('--fill',100*progress+'%')
  if(progress===1&&!fired){
   fired=true
   if(k)action(k)
   else if(b instanceof HTMLElement){anchor={x,y};b.click();until=t+280}
   else lock=b
  }
  if(lock&&playing&&lock.hp>0&&bots.includes(lock)&&!finish)drive(lock)
  else if(lock)reset()
  return !dialog.hidden
 }
 // Iris centres relative to the canthi, projected onto the local eye axes.
 let serial=0,stream,mesh,seen=0,loader
 function stop(){
  serial++;stream?.getTracks().forEach(track=>track.stop());stream=null
  if(mesh)Promise.resolve(mesh.close()).catch(()=>{})
  mesh=null;cal.hidden=target.hidden=true
 }
 function loadModel(kind){
  if(kind==='hand'){
   if(window.Hands)return Promise.resolve()
   return new Promise((ok,bad)=>{const s=document.createElement('script');s.src='hand/hands.js';s.onload=ok;s.onerror=bad;document.head.append(s)})
  }
  if(window.FaceMesh)return Promise.resolve()
  if(!loader)loader=new Promise((resolve,reject)=>{
   const s=document.createElement('script');s.src='eye/face_mesh.js'
   s.onload=resolve;s.onerror=()=>{loader=null;reject(Error('model'))};document.head.append(s)
  })
  return loader
 }
 function features(a,ratio){
  if(!a?.[477])return
  const xy=i=>[a[i].x*ratio,a[i].y]
  function eye(i,j,k){
   const [x,y]=xy(i),[u,v]=xy(j),[h,l]=xy(k)
   const dx=u-x,dy=v-y,n=dx*dx+dy*dy
   return [((h-x)*dx+(l-y)*dy)/n,((l-y)*dx-(h-x)*dy)/n]
  }
  const r=eye(33,133,468),l=eye(362,263,473)
  const f=r.map((v,i)=>(v+l[i])/2)
  if(f.every(Number.isFinite))return f
 }
 // Least squares affine map from nine medians. Reject flat or inconsistent trials.
 function fit(rows){
  const mean=k=>rows.reduce((s,r)=>s+r[k],0)/rows.length
  const cx=mean(0),cy=mean(1)
  let a=0,b=0,d=0
  for(const [x,y] of rows){a+=(x-cx)**2;b+=(x-cx)*(y-cy);d+=(y-cy)**2}
  const det=a*d-b*b
  if(det<1e-8)return
  const weights=[2,3].map(k=>{
   let u=0,v=0
   for(const r of rows){u+=(r[0]-cx)*(r[k]-.5);v+=(r[1]-cy)*(r[k]-.5)}
   return [(u*d-v*b)/det,(v*a-u*b)/det]
  })
  const predict=([x,y])=>weights.map(([u,v])=>.5+u*(x-cx)+v*(y-cy))
  if(rows.some(r=>predict(r).some((n,i)=>Math.abs(n-r[i+2])>.27)))return
  return predict
 }
 async function startCamera(kind){
  switchTo('')
  if(!navigator.mediaDevices?.getUserMedia)return refresh('Webcam non disponibile. Usa HTTPS o scegli il puntatore.')
  const id=serial,video=document.createElement('video'),info=get('Info')
  const fail=msg=>{if(id===serial){lost();switchTo('');open();refresh(msg)}}
  cal.hidden=false;info.style.transform='';info.textContent=kind==='hand'?'Mostra l’indice al centro dell’inquadratura.':kind==='head'?'Guarda al centro e tieni la testa ferma.':'Consenti la webcam. Tieni il viso fermo e segui i 9 punti con gli occhi.'
  try{
   const camera=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false})
   if(id!==serial){camera.getTracks().forEach(a=>a.stop());return}
   stream=camera;video.muted=video.playsInline=true;video.srcObject=stream
   stream.getVideoTracks()[0].onended=()=>fail('Webcam scollegata.')
   await Promise.all([video.play(),loadModel(kind)])
   if(id!==serial)return
   const model=mesh=kind==='hand'?new Hands({locateFile:f=>'hand/'+f}):new FaceMesh({locateFile:f=>'eye/'+f})
   model.setOptions(kind==='hand'?{maxNumHands:1,modelComplexity:0,minDetectionConfidence:.6,minTrackingConfidence:.5}:{maxNumFaces:1,refineLandmarks:kind==='cam',minDetectionConfidence:.55,minTrackingConfidence:.55})
   const targets=[[.5,.5],[.09,.1],[.5,.1],[.91,.1],[.91,.5],[.91,.9],[.5,.9],[.09,.9],[.09,.5]]
   const rows=[]
   let start=0,samples=[],map,begin=performance.now()
   model.onResults(r=>{
    if(id!==serial)return
    const f=kind==='cam'?features(r.multiFaceLandmarks?.[0],video.videoWidth/video.videoHeight):position(kind,r)
    const now=performance.now()
    if(!f){
     if(!map){target.hidden=true;start=0;samples=[];info.textContent=kind==='hand'?'Mostra la mano con l’indice al centro.':'Viso non rilevato. Guarda la webcam e migliora la luce.'}
     return
    }
    const gap=now-seen;seen=now
    if(!map&&kind!=='cam'){
     if(!start)start=now
     info.style.transform='translateY(-21vh)'
     info.textContent=kind==='head'?'Guarda al centro e resta fermo':'Tieni l’indice al centro'
     target.hidden=false;target.style.left=target.style.top='50%'
     target.style.setProperty('--fill',Math.min(100,(now-start)/16)+'%')
     if(now-start>650)samples.push(f)
     if(now-start<1600||samples.length<5)return
     const center=[0,1].map(k=>samples.map(a=>a[k]).sort((a,b)=>a-b)[samples.length>>1])
     const gain=kind==='head'?[3.5,5]:[1.9,1.9]
     map=vec=>vec.map((v,k)=>.5+(v-center[k])*gain[k])
     source=kind;cal.hidden=true;refresh('Fissa un pulsante per selezionarlo.');layout();reset()
    }
    if(map){
     const [x,y]=map(f),blend=point&&gap<350?.32:1
     point={x:clamp((point?.x||0)*(1-blend)+x*W*blend,2,W-2),y:clamp((point?.y||0)*(1-blend)+y*H*blend,2,H-2)}
     return
    }
    if(!start){start=now;info.textContent='Segui il punto · '+(rows.length+1)+' / 9';info.style.transform='translateY(-21vh)'}
    const [x,y]=targets[rows.length],ms=now-start
    target.hidden=false;target.style.left=x*100+'%';target.style.top=y*100+'%'
    target.style.setProperty('--fill',Math.min(100,ms/16)+'%')
    if(ms>750)samples.push(f)
    if(ms<1600||samples.length<5)return
    const median=k=>samples.map(a=>a[k]).sort((a,b)=>a-b)[samples.length>>1]
    rows.push([median(0),median(1),x,y]);start=0;samples=[]
    if(rows.length===9){
     map=fit(rows)
     if(!map)return fail('Calibrazione imprecisa. Riprova con più luce e la testa ferma.')
     source='cam';cal.hidden=true;refresh('Webcam attiva. Prova il cursore e fissa «Torna al gioco».');layout();reset()
    }
   })
   async function read(){
    if(id!==serial)return
    try{
     if(!map&&performance.now()-begin>90000)return fail('Tempo scaduto. Riprova o scegli il puntatore.')
     await model.send({image:video})
     if(id===serial)setTimeout(read,42)
    }catch(e){fail('Modello webcam non disponibile. Verifica WebGL e le cartelle eye e hand.')}
   }
   read()
  }catch(e){fail(e.name==='NotAllowedError'?'Permesso webcam negato. Usa il puntatore o modifica i permessi.':'Webcam non disponibile. Verifica il dispositivo e i file del gioco.')}
 }
 return {open,label,tick,height,prompt:()=>source==='scan'?'PREMI SUL COMANDO':simple?'SEGUI I SIMBOLI':'',
  waiting:()=>source==='scan'&&mode==='play'&&!runUntil&&!finish&&p.hp>0,
  active:()=>!!source,rate:()=>source&&['play','ride','roof'].includes(mode)?speed:1,
  hints:(a,d)=>{if(bar.children[6].textContent!==a)bar.children[6].textContent=a;if(bar.children[7].textContent!==d)bar.children[7].textContent=d},
  viewport:(s,y,x)=>{scale=s;top=y;left=x},
  dialogKey:e=>{
   if(dialog.hidden)return false
   if(e.code==='Escape'){if(cal.hidden)close();else get('Cancel').click();e.preventDefault()}
   return true
  }}
})()
