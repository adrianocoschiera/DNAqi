let mapIndex=0
function homeButtons(){
 const z=Math.min(H/540,W/458),y=H*.696
 ui('1 GIOCATORE',mid-112*z,y,z,()=>newGame(false),true,210)
 ui('2 GIOCATORI',mid+112*z,y,z,()=>newGame(true),false,210)
 ui('GENOTRENO',mid-137*z,y+99*z,.82*z,()=>{car11=0;setMode('train')},false,177)
 ui('GIOCA A MODO TUO',mid+82*z,y+99*z,.82*z,eyes.open,true,336)
 ui('CREA IL TUO PERSONAGGIO',mid,y+142*z,.75*z,()=>forge.open(),false,370)
 const row=(texts,fns,h)=>texts.forEach((s,i)=>ui(s,mid+(i-1)*147*z,y+h*z,.77*z,fns[i],false,177))
 row([saved?'RIPRENDI':'MISSIONI','COMANDI','EXTRA'],[()=>{if(saved)restoreRun();else{duo=false;mapIndex=level;setMode('atlas')}},()=>{lastMode='home';setMode('help')},()=>setMode('settings')],51)
}
function mapLayout(){
 const tall=W/H<1.12,cols=tall?4:5,w=tall?412:685,h=tall?650:470,z=Math.min(W/w,H/h)
 const x=mid-w*z/2,y=(H-h*z)/2
 const point=i=>{
  const [u,v]=[[42,45],[63,22],[77,12],[25,32],[12,14],[89,34],[34,62],[42,9],[91,83],[8,89],[55,55],[70,43],[73,65],[51,27],[19,66],[91,9],[27,10],[10,40],[42,82],[60,85],[7,59],[25,85],[37,26],[76,85],[88,54]][i]
  return [u*w/100,(tall?106:68)+v*(tall?4.25:2.65)]
 }
 return {cols,w,h,z,x,y,point}
}
function mapKey(code){
 const d=({ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]})[code]
 if(!d)return false
 const {point}=mapLayout(),[u,v]=point(mapIndex)
 let best=Infinity
 for(let i=0;i<chapters.length;i++){
  const [x,y]=point(i),dx=x-u,dy=y-v,along=dx*d[0]+dy*d[1],cost=Math.hypot(dx,dy)+Math.abs(dx*d[1]-dy*d[0])*2
  if(along>0&&cost<best){best=cost;mapIndex=i}
 }
 layout();return true
}
function romeMap(w,h){
 const tall=h===650,top=tall?106:68,m=tall?425:265
 c.save();c.translate(0,top);c.scale(w/685,m/265)
 rect(0,0,685,265,'#100e2d')
 for(let j=0;j<390;j++){
  const x=(j*149)%677,y=(j*67)%258
  rect(x,y,5+j%6,3+j%5,j%7?'#231c45':'#263558')
 }
 c.beginPath();c.ellipse(359,127,245,109,-.04,0,Math.PI*2);c.strokeStyle='#534578';c.lineWidth=3;c.stroke()
 for(let j=0;j<13;j++)limb(360,127,360+292*Math.cos(j*.485),127+131*Math.sin(j*.485),1,'#48396b')
 const river=[[329,1],[293,40],[273,63],[230,79],[252,118],[296,131],[281,159],[222,198],[218,223],[126,249],[37,264]]
 for(let j=1;j<river.length;j++)for(const r of [6,3])limb(...river[j-1],...river[j],r,r===6?'#12345e':'#16769d')
 for(let x=0;x<5;x++)for(let y=0;y<2;y++){
  rect(311+x*11,151+y*12,11,12,'#b57261');box(313+x*11,154+y*12,7,10,3,ink)
 }
 rect(310,149,57,3,'#fec589')
 for(let i=0;i<10;i++)rect(521+i*6,211-i%2*4,4,36,'#635583')
 c.restore()
 const marks=[['OSTIA',19,93],['TEVERE',30,86],['COLOSSEO',49,72],['CINECITTA',82,95],['TERMINI',67,31]]
 for(const [name,x,y] of marks)label(name,x*w/100,top+y*m/100,tall?7:8,'#ccbcec')
}
function optionButtons(){
 if(mode==='atlas'){
  const {w,h,z,x,y,point}=mapLayout()
  ui('SCEGLI',mid+91*z,y+(h-36)*z,z,()=>pickMap(mapIndex),true,162)
  ui('INDIETRO',mid-91*z,y+(h-36)*z,z,()=>setMode('select'),false,164)
  chapters.forEach((title,i)=>{
   let [u,v]=point(i)
   const b=document.createElement('button')
   Object.assign(b.style,{left:x+u*z+'px',top:y+v*z+'px',width:44*z+'px',height:42*z+'px'})
   b.ariaLabel=(i+1)+' '+title
   b.onclick=()=>{if(i===mapIndex)pickMap(i);else{mapIndex=i;tone(490);layout()}}
   menu.append(b)
  })
  return
 }
 const z=Math.min(W/450,H/560)
 const opt=(t,n,fn)=>ui(t,mid,H/2+n*z,z,()=>{fn();persist();layout()},false,356)
 opt('DIFFICOLTA / '+difficulties[difficulty],-186,()=>difficulty=(difficulty+1)%3)
 opt(survival?'MODO / SOPRAVVIVENZA':'MODO / STORIA',-133,()=>survival=!survival)
 const soundOpt=(t,x,fn)=>ui(t,mid+x*z,H/2-80*z,z,()=>{fn();persist();layout()},false,175)
 soundOpt('VOCI / '+(voice?'SI':'NO'),-91,()=>{voice=!voice;if(voice)sayIT(choice,lines11[choice]);else regia.stop()})
 soundOpt('ROCK / '+(musicOn?'SI':'NO'),91,()=>musicOn=!musicOn)
 opt('DIVISA / '+uniforms[costumes][0],-27,()=>{costumes=(costumes+1)%uniforms.filter(a=>cleared.length>=a[1]).length})
 ui('ACCESSO / '+eyes.label(),mid,H/2+182*z,z,eyes.open,false,356)
 ui('GALLERIA',mid-128*z,H/2+235*z,.87*z,()=>setMode('gallery'),false,147)
 ui('TITOLI',mid,H/2+235*z,.87*z,()=>regia.enter('credits','settings'),false,134)
 ui('MENU',mid+128*z,H/2+235*z,.87*z,()=>setMode('home'),true,134)
}
function optionsArt(){
 if(mode==='settings'){
  const z=Math.min(W/450,H/560)
  c.save();c.translate(mid,H/2);c.scale(z,z)
  punchText('IMPOSTAZIONI',0,-238,24,gold)
  const next=uniforms.find(a=>a[1]>cleared.length)
  print(next?next[0]+'  /  '+cleared.length+' di '+next[1]+' missioni completate':'Tutte le divise sbloccate',0,12,15,gold,395)
  label('RECORD / '+(survival?'ONDATE':'STORIA')+' / '+difficulties[difficulty],0,43,12,cyan)
  const ranking=records.filter(a=>!!a.round===survival&&(a.difficulty??1)===difficulty)
  ranking.slice(0,4).forEach((a,i)=>print((i+1)+'  '+names[a.id]+(a.mate!=null?' + '+names[a.mate]:'')+'   '+digits(a.score)+'   '+(a.round?'ONDATA '+a.round:'M'+(a.level+1)),0,65+i*24,16,i?'white':gold,406))
  if(!ranking.length)print('Nessun punteggio in questa categoria.',0,90,15,'white',390)
  c.restore();return
 }
 const {w,h,z,x,y,point}=mapLayout()
 c.save();c.translate(x,y);c.scale(z,z)
 punchText('ROMA 2088',w/2,h===650?64:41,24,cyan)
 romeMap(w,h)
 if(mapIndex>0){
  const [a,b]=point(mapIndex-1),[u,v]=point(mapIndex)
  for(let n=0;n<26;n++)rect(a+(u-a)*n/26,b+(v-b)*n/26,4,3,gold)
 }
 for(let i=0;i<chapters.length;i++){
  const [u,v]=point(i),sel=i===mapIndex,col=sel?gold:cleared.includes(i)?'#88ffaf':i>=20?pink:cyan
  if(sel)box(u-24,v-20,48,40,7,'#ff934544')
  box(u-20,v-16,40,32,5,col);box(u-18,v-14,36,28,4,sel?'#84341d':'#151038')
  label(String(i+1).padStart(2,'0'),u,v,13,col)
  if(cleared.includes(i))glint(u+17,v-14,5,'white')
 }
 label(chapters[mapIndex],w/2,h-106,Math.min(18,(w-30)/chapters[mapIndex].length),gold)
 print((survival?'Arena iniziale':'Missione '+(mapIndex+1))+'  /  '+bosses[mapIndex],w/2,h-80,16,'white',w-22)
 c.restore()
}
function commandPanel(){
 const z=Math.min(W/537,H/540)
 c.save();c.translate(mid,H/2);c.scale(z,z)
 punchText('COMANDI',0,-213,22,gold)
 const lines=[['AZIONE','1P','2P'],['Movimento','Frecce','W A S D'],['Combo / in aria','X','F'],['Salto','Spazio','G'],['DNA','C','H'],['Parata / riposta','V','B'],['Presa / oggetto','R','T'],['Porta / salva / cura','E','Y']]
 lines.forEach((row,i)=>row.forEach((v,j)=>print(v,[-139,45,177][j],-176+i*26,17,!i?gold:j===1?cyan:'white',j?116:221)))
 const tips=['Doppia freccia + attacco per scivolare.','Colpisci sulla fascia o esci dalla corsia.','Parata perfetta su TIRO: rispedisci il colpo.','2P: colpi alternati in 0,42 s o DNA in 1,6 s.','Pad   A salto   X colpo   B para   Y DNA','LB presa   RB porta   Start pausa   P / Esc pausa']
 tips.forEach((s,i)=>print(s,0,42+i*22,15,i>3?gold:cyan,516))
 c.restore()
}
function sayIT(i,line){regia.dub(i,line)}
function systemVoice(i,line){
 if(!voice||!enabled||typeof speechSynthesis==='undefined'||typeof SpeechSynthesisUtterance==='undefined')return
 const a=new SpeechSynthesisUtterance(line)
 const it=speechSynthesis.getVoices().filter(v=>/^it(-|_|$)/i.test(v.lang))
 if(it.length)a.voice=it[i%it.length]
 a.lang='it-IT';a.pitch=[.89,1.08,1.12,1.16,1.04,.94,.87,1.14,1.08,1.13,1.24,.98,1.2,1.17,.92,1.06,.72,.8][i]||1
 a.rate=[.98,1.07,1.01,1.06,.95,1,.94,1.1,1.03,1.08,1,.99,1.02,1.1,.89,1.13,.91,.96][i]||1
 speechSynthesis.cancel();speechSynthesis.speak(a)
}
function narrate(){
 if(!['intro','finale','prologue'].includes(mode))return
 const [i,,line]=script()[slide];sayIT(i,line)
}
function fighterPose(){
 if(costumes)uniformArt(choice)
 if(p.slide&&choice!==1){c.translate(12,1);c.rotate(-.53)}
 if(p.kick&&choice!==1)c.rotate(-.24)
 if(p.lunge)c.translate(p.lunge*79,0)
 if(p.attack&&p.combo>=3)c.rotate(p.combo===4?.18:-.14)
 if(keys.guard&&!p.z){c.translate(-4,3);c.rotate(.06)}
}
function fighterEffects(){
 if(!p.hp)return
 const x=p.x,y=p.y-p.z,col=heroes[choice][3]
 c.save();c.translate(x,y);c.scale(p.dir,1)
 if(keys.guard&&!p.attack&&!p.z){
  c.strokeStyle=elapsed-p.guarded<.29?'white':cyan;c.lineWidth=4
  c.beginPath();c.arc(-3,-52,59,-1,1);c.stroke()
  polygon([20,-78,48,-69,46,-46,33,-30,20,-42],'#49caff70')
 }
 if(p.slide||p.kick){
  const n=p.slide?13:36,reach=78
  for(let i=0;i<5;i++)rect(10-i*11,-n+i*3-8,reach-i*6,2,i%2?col:'white')
  impact(69,-n,.09,true)
 }
 if(p.attack&&p.combo===5){
  c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.arc(14,-48,75,-1.7,1.03);c.stroke()
 }
 if(p.power>0){
  if(choice===0||choice===7||choice===8||choice===1){
   for(let j=0;j<3;j++){
    const r=(elapsed*160+j*55)%165
    c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.ellipse(0,choice===1?-55:-6,r,r*(choice===1?.43:.19),0,0,Math.PI*2);c.stroke()
   }
  }
  if(choice===13||choice===14){
   c.strokeStyle=gold;c.lineWidth=2;c.beginPath();c.ellipse(-35,-60,choice===13?24:35,41,0,0,Math.PI*2);c.stroke()
   if(choice===14){rect(-36,-85,3,25,gold);rect(-36,-61,18,3,gold)}
  }
  if(choice===15)for(let j=0;j<6;j++)glint(Math.sin(elapsed*3+j)*52,-60+Math.cos(elapsed*3+j)*56,7,[pink,gold,cyan][j%3])
 }
 c.restore()
 if(choice===2&&p.power>0)for(const b of bots)if(b.hold>0)for(let i=0;i<4;i++){c.strokeStyle=pink;c.lineWidth=2;c.beginPath();c.ellipse(b.x,b.y-38+i*5,38,10,.4*i,0,Math.PI*2);c.stroke()}
}
const uniforms=[['CLASSICA',0],['NEON',3,'#20eae9','#126188'],['SCARLATTA',7,'#ff746f','#a61840'],['SOLARE',12,'#ffe584','#cb6228'],['INFINITO',20,'#fff8ff','#7836c0']]
function uniformArt(id){
 const [,,light,dark]=uniforms[costumes],h=id===1?68:[10,12,13,14,15].includes(id)?61:79
 const wave=reduced?0:Math.sin(clock*6)*4
 c.save();c.translate(-8,-h)
 const tip=-45-costumes*5+wave
 polygon([1,0,-23,10,tip-6,h-8,tip+21,h-16,-1,h-6,14,15],ink)
 polygon([0,4,-21,12,tip,h-12,tip+23,h-20,0,h-11,11,15],dark)
 polygon([-21,12,tip,h-12,tip+7,h-14,-15,11],light)
 if(costumes===2||costumes===4)polygon([-14,6,-60,12+wave,-73,7+wave,-57,22+wave,-14,16],light)
 if(costumes>=3)for(let k=0;k<4;k++)glint(tip+6*k,((clock*26+k*17)%65)-15,3,light)
 if(costumes===4)print('∞',-34,39,16,light)
 c.restore()
}

// GenoTreno. Keep career data independent of the current campaign slot.
let reward11='',car11=0,run11,link11='DOPPIA ELICA',offline11=false
const career11={heroes:{},calm:false,assist:false,links:{},record:0}
try{Object.assign(career11,JSON.parse(localStorage.custodi11||'{}'))}catch{}
function save11(){try{localStorage.custodi11=JSON.stringify(career11);offline11=false}catch{offline11=true}}
function stats11(i){return career11.heroes[i]??={xp:0,skills:[0,0,0],wins:{}}}
function points11(a){return Math.min(6,Math.floor(a.xp/100))-a.skills.reduce((a,b)=>a+b,0)}
function award11(i,key,xp){
 const a=stats11(i),gain=Math.max(0,xp-(a.wins[key]||0))
 a.xp+=gain;a.wins[key]=xp>0?Math.max(xp,a.wins[key]||0):0;save11();return gain
}
function combo11(other){
 const pair=[p.id,other.id].sort((a,b)=>a-b).join('-')
 const combo={'2-3':'RETE LUNARE','0-1':'DOPPIO RITMO','7-8':'LAME GEMELLE','13-14':'ORA ZERO','12-15':'STELLA POLARE'}[pair]
 link11=combo||'DOPPIA ELICA'
 career11.links[pair]=link11;save11()
 if(pair==='2-3'||pair==='13-14')timeStop10=pair==='2-3'?4:5
 for(const h of [p,other]){
  if(pair==='12-15'||pair==='2-3')h.hp=Math.min(8,h.hp+2)
  h.inv=pair==='12-15'?5:1.6
 }
 for(const b of bots)hit(b,pair==='7-8'?36:24,true)
 if(pair==='0-1')for(const h of [p,other])h.rhythm11=6
 announce(link11+'!',1.7)
}
const cars11=['CABINA','LAB DNA','SQUADRA','GARAGE','OPZIONI']
const lines11=['Ho lasciato il registro sul sedile. Non manca più nessuno.','Senti quel colpo fuori tempo? È un drone sopra di noi.','Se tiro questo filo, si accendono tutte le finestre.','Olga, tendi la rete. Alla luce ci penso io.','Ho diviso il codice. La seconda metà viaggia con JJ.','Il rifugio è aperto. Li aspetto alla stazione.','Radio libera chiama Roma. Battete sui binari se ci siete.','Laura, al mio segnale. Tagliamo i cavi insieme.','Carlotta, copro io la porta. Tu prendi il ponte.','Nei campioni c’è ghiaccio. Eppure qualcuno respira.','Chiudi gli occhi. Conta i passi tra le porte.','Questa K era un numero di serie. Ora è la mia firma.','Le stelle sono ferme. Siamo noi a tornare indietro.','La chiave gira solo quando il treno si ferma.','Il mio orologio segna domani. Il biglietto anche.','Riff ha trovato un segnale nel ronzio dei motori.','Una volta leggevo poesie a JJ. Prima della sirena.','Genos ha cancellato il mio nome. Ho conservato la sua voce.']
const fit11=()=>Math.min(W/472,H/516)
function trainUI(){
 const z=fit11(),add=(s,x,y,fn,w=155,on=false,f=.82)=>ui(s,mid+x*z,H/2+(y-258)*z,z*f,fn,on,w/f)
 const refresh=()=>setMode('train')
 const nav=d=>{car11=(car11+d+5)%5;refresh()}
 if(car11===0)add('MISSIONI',0,388,()=>{duo=false;survival=false;mapIndex=level;setMode('atlas')},205,true)
 if(car11===1){
 const a=stats11(choice)
 ;['SCATTO','CARICA','POTERE'].forEach((s,i)=>add(s+' '+a.skills[i],(i-1)*146,386,()=>{
 if(points11(a)>0&&a.skills[i]<2){a.skills[i]++;save11();refresh()}else tone(100,.1)
 },139,points11(a)>0&&a.skills[i]<2,.74))
 add('RIDISTRIBUISCI',0,425,()=>{a.skills=[0,0,0];save11();refresh()},192,false,.65)
 }
 if(car11===2)add('ASCOLTA',0,405,()=>sayIT(choice,lines11[choice]),175,true)
 if(car11===3){
 add('TETTO',-148,402,begin11,136)
 add('MOTO',0,402,()=>launch13(false),136,true)
 add('TEVERE',148,402,()=>launch13(true),136)
 }
 if(car11===4){
 for(const [key,name,x] of [['calm','CALMA',-110],['assist','AUTO',110]])add(name+(career11[key]?' ON':' OFF'),x,397,()=>{career11[key]=!career11[key];reduced=career11.calm||matchMedia('(prefers-reduced-motion: reduce)').matches;save11();refresh()},201,career11[key])
 }
 add('PREC.',-162,221,()=>{choice=(choice+18)%19;refresh()},105)
 add('SUCC.',162,221,()=>{choice=(choice+1)%19;refresh()},105)
 add('INDIETRO',-149,478,()=>nav(-1),140)
 add('MENU',0,478,()=>setMode('home'),130)
 add('AVANTI',149,478,()=>nav(1),140)
}
function sky11(t){
 rect(0,0,472,516,'#090b26')
 for(let j=0;j<28;j++)rect(0,46+j*6,472,6,'rgb('+(28+j*5)+',34,'+(84+j*3)+')')
 rect(355,84,38,38,'#ffb070');rect(349,91,50,24,'#ffb070')
 for(let layer=0;layer<2;layer++)for(let i=0;i<18;i++){
 const x=(i*34-t*(layer?74:25)%612+612)%612-50,y=127+layer*34-(i*47%48)
 rect(x,y,35,213-y,layer?'#181339':'#452560');rect(x+5,y-7,18,8,'#251947')
 for(let k=0;k<4;k++)for(let j=0;j<3;j++)if((i+k+j)%3)rect(x+5+j*9,y+6+k*10,4,4,(i+k)%2?'#fd869d':'#9db8fa')
 }
}
function trainArt(){
 const z=fit11(),a=stats11(choice),t=reduced?0:clock,col=[cyan,'#7affa6',gold,pink,'#aeacff'][car11]
 c.save();c.translate(mid-236*z,H/2-258*z);c.scale(z,z)
 sky11(t)
 for(let i=0;i<5;i++){
 rect(5+i*93,7,90,35,i===car11?col:'#25234c')
 print(cars11[i],50+i*93,25,15,i===car11?ink:'white',88)
 }
 for(let x of [0,117,344,461]){rect(x,47,11,166,ink);rect(x+2,47,3,166,'#504881')}
 rect(0,47,472,31,ink);rect(0,78,472,2,col)
 print('GENOTRENO   /   0'+(car11+1)+'   '+cars11[car11],236,62,18,col)
 rect(0,178,472,81,'#191536');rect(0,181,472,3,col)
 for(let x=0;x<472;x+=37)rect(x,188,30,4,'#423665')
 rect(161,226,150,6,col);rect(175,223,122,6,ink)
 c.save();c.translate(236,223);c.scale(1.19,1.19);drawFighter(choice,t,0,0,0,0,0);c.restore()
 print(names[choice].toUpperCase()+'   LV '+(1+Math.min(6,Math.floor(a.xp/100)))+'   '+a.xp+' XP',236,248,18,gold)
 rect(19,262,434,4,'#403575');rect(19,262,434*Math.min(600,a.xp)/600,4,col)
 const line=(s,y,color='white',sz=16)=>print(s,236,y,sz,color,438)
 if(!car11){
 line('BINARIO ZERO',295,col,21)
 line('Un SOS arriva dal tetto del treno.',324)
 line('Sfoglia i vagoni con AVANTI o le frecce.',348)
 line(cleared.length+' / 20 missioni vinte  ·  '+Object.keys(career11.links).length+' coppie DNA',429,gold)
 }else if(car11===1){
 line('Punti disponibili '+points11(a)+'  /  100 XP per punto',288,col)
 line('Vittoria +100 XP   ·   Ogni soccorso +20',311)
 line('Conta il miglior risultato di ogni missione.',332)
 line('+8% corsa       +2 DNA/s       +1 s durata',355,gold)
 }else if(car11===2){
 line(threads[choice][0].toUpperCase(),287,col,19)
 let w=lines11[choice].split(' '),j=Math.ceil(w.length/2)
 line(w.slice(0,j).join(' '),313);line(w.slice(j).join(' '),333)
 line('In due, attivate i poteri entro 1,6 secondi.',360,cyan)
 line(['Adriano + Gabriele / Doppio ritmo','Olga + Fiammetta / Rete lunare','Carlotta + Laura / Lame gemelle','Ruby-T + Nightgene / Ora zero','Xia-Nova + Professor K / Stella polare'][([0,1].includes(choice)?0:[2,3].includes(choice)?1:[7,8].includes(choice)?2:[13,14].includes(choice)?3:[12,15].includes(choice)?4:Math.floor(t/4)%5)],378,gold,14)
 }else if(car11===3){
 line('MISSIONI SPECIALI',289,col,20)
 line('Tetto / 6 SOS con ↑ ↓   ·   Record '+career11.record+'/12',316)
 line('Moto sul GRA / Intercetta il segnale di JJ',338)
 line('Tevere / Ferma la cannoniera',360,gold)
 }else{
 line('COMANDI ASSISTITI',294,col,20)
 line('Calma riduce scosse e animazioni.',323)
 line('Auto attacca i nemici vicini in campagna.',347)
 }
 if(offline11)line('Memoria locale non disponibile',450,pink,14)
 c.restore()
}
function begin11(){
 run11={lane:1,pos:1,hp:3,n:0,t:0,rows:Array.from({length:12},(_,i)=>({x:545+i*278,s:[1,0,2,1,2,0,1,2,1,0,2,1][i],done:false}))}
 setMode('roof')
}
function shift11(d){if(!run11.end)run11.lane=clamp(run11.lane+d,0,2)}
function roofUI(){
 const z=fit11(),add=(s,x,fn,main=false)=>ui(s,mid+x*z,H/2+205*z,.86*z,fn,main,154)
 if(run11.end)add('RIPROVA',-145,begin11,true)
 else {add('SU',-145,()=>shift11(-1));add('GIU',145,()=>shift11(1))}
 add('TRENO',0,()=>setMode('train'))
}
function roofStep(dt){
 const a=run11
 if(a.end)return
 a.t+=dt
 a.pos+=clamp(a.lane-a.pos,-dt*8,dt*8)
 for(const r of a.rows){
 r.x-=dt*(career11.assist?130:153+Math.min(96,a.t*6))
 if(r.done||r.x>87)continue
 r.done=true
 if(Math.round(a.pos)===r.s){a.n++;tone(740,.12,'triangle',.04,980)}else if(Math.round(a.pos)!==(r.s+1)%3){a.hp--;tone(120,.16)}
 if(!a.hp||r===a.rows[11]){
 a.end=true;a.win=a.hp>0&&a.n>=6
 career11.record=Math.max(career11.record,a.n)
 a.gain=award11(choice,'roof',a.win?a.n*10:0);layout();break
 }
 }
}
function roofArt(){
 const a=run11,z=fit11(),t=reduced?0:a.t
 c.save();c.translate(mid-236*z,H/2-258*z);c.scale(z,z);c.beginPath();c.rect(0,0,472,516);c.clip()
 sky11(t)
 print('SOS '+a.n+'/12     TETTO     SCUDI '+a.hp,236,26,19,gold)
 rect(0,137,472,284,'#222342')
 for(let j=0;j<3;j++){
 let y=193+j*89
 rect(0,y-48,472,83,'#373961')
 for(let i=0;i<8;i++){const x=i*80-t*210%80;rect(x,y-48,3,83,'#262548');rect(x+5,y+24,6,5,'#9491bd')}
 rect(0,y+36,472,2,cyan)
 for(const r of a.rows)if(!r.done&&r.x<510){
 const safe=j===r.s
 if(!safe&&j===(r.s+1)%3)continue
 const color=safe?cyan:pink
 box(r.x-23,y-21,46,42,8,color);box(r.x-20,y-18,40,36,6,ink)
 print(safe?'SOS':'X',r.x,y,18,color)
 }
 }
 c.save();c.translate(87,221+a.pos*89);c.scale(.75,.75);drawFighter(choice,t,t,0,0,0,0);c.restore()
 print('SU / GIÙ    •    Prendi i SOS, evita le X',236,499,15,cyan)
 if(a.end){
 box(24,178,424,129,12,ink)
 print(a.win?'SEGNALE RICEVUTO':'SEGNALE PERSO',236,209,22,gold)
 print(a.win?'«Binario zero. Domani. Porta la chiave.»':'Riprova seguendo i segnali azzurri.',236,243,16,'white',400)
 print(a.n+' SOS   /   +'+a.gain+' XP',236,278,18,cyan)
 }
 c.restore()
}

// Vehicle interludes share a projection and controls, but have separate objectives.
let ride13
function launch13(water,campaign=false){
 const assist=career11.assist||difficulty===0
 ride13={water,campaign,assist,phase:'brief',t:0,lane:0,x:0,shields:assist?6:difficulty===2?3:4,
  cd:0,flash:0,boost:0,inv:0,items:[],n:0,next:.6,boss:0,hp:12,hits:0,fire:0,bolts:[],gain:0}
 setMode('ride')
}
function enter13(){
 if(!survival&&(level===2||level===6))launch13(level===6,true)
 else start()
}
function pause13(){
 if(mode==='ride'&&ride13.phase==='live'){ride13.phase='pause';layout()}
}
function resume13(){ride13.phase='live';layout()}
function exit13(){
 const r=ride13
 if(r.campaign){
  start()
  if(r.phase==='win'){
   for(const h of party())h.inv=4
   announce('SCUDO CONVOGLIO / 4 S',2)
  }
 }else setMode('train')
}
function finish13(ok){
 const r=ride13
 r.phase=ok?'win':'loss'
 if(ok){
  const key=r.water?'boat':'bike',xp=100+5*r.shields
  r.gain=award11(choice,key,xp)
  if(duo&&r.campaign)award11(partner,key,xp)
 }
 tone(ok?510:170,.4,'triangle',.1,ok?920:60);layout()
}
function input13(k){
 const r=ride13
 if(k==='pause'){if(r.phase==='pause')resume13();else pause13();return}
 if(r.phase!=='live')return
 if(k==='left'||k==='right'){r.lane=clamp(r.lane+(k==='left'?-1:1),-1,1);return}
 if(k!=='fire'||r.cd>0)return
 if(r.water){
  r.bolts.push({lane:r.lane,z:0});r.cd=.52
  tone(980,.12,'triangle',.06,180)
 }else{
  r.boost=.75;r.cd=r.assist?1.5:2.55;tone(130,.23,'sawtooth',.045,460)
 }
}
function rideUI13(){
 const r=ride13,z=fit11(),add=(s,x,y,fn,w=132,on=false,f=.87)=>ui(s,mid+x*z,H/2+(y-258)*z,z*f,fn,on,w/f)
 if(r.phase==='live'){
  add('SIN',-150,480,()=>input13('left'))
  add(r.water?'FUOCO':'TURBO',0,480,()=>input13('fire'),148,true)
  add('DES',150,480,()=>input13('right'))
  add('PAUSA',178,34,pause13,94,false,.68)
 }else{
  const done=['win','loss'].includes(r.phase)
  if(r.phase==='win')add(r.campaign?'CONTINUA':'TRENO',0,472,exit13,224,true)
  else{
   add(done?'RIPROVA':r.phase==='pause'?'RIPRENDI':'PARTI',97,472,done?()=>launch13(r.water,r.campaign):resume13,182,true)
   add(r.campaign?(done?'PROSEGUI':'SALTA'):'TRENO',-103,472,exit13,181)
  }
 }
}
function rideTick13(dt){
 const r=ride13
 if(r.phase!=='live')return
 r.t+=dt;r.cd-=dt;r.boost-=dt;r.inv-=dt;r.flash-=dt
 r.x+=clamp(r.lane-r.x,-dt*6,dt*6)
 const fast=r.hp<=6
 if(r.water){
  r.boss=[0,-1,1,0,1,-1][Math.floor(r.t/2.6)%6]
  r.ship=(r.ship||0)+clamp(r.boss-(r.ship||0),-dt*3,dt*3)
  if(r.assist&&Math.abs(r.ship-r.lane)<.1)input13('fire')
  for(const a of r.bolts){
   a.z+=dt*2.6
   if(a.z>=.76&&Math.abs(a.lane-r.ship)<.49){
    r.hp--;r.flash=.12;tone(210,.12,'square',.045,60)
    if(!r.hp){finish13(true);return}
   }
  }
  r.bolts=r.bolts.filter(a=>a.z<.76)
 }
 if(r.t>=r.next&&(r.water||r.n<16)){
  const i=r.n++,lane=[0,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1][i%16]
  if(r.water){
   r.items.push({lane:i%2?r.lane:lane,z:.76,type:'mine'})
   if(fast&&i%3===0)r.items.push({lane:r.items[r.items.length-1].lane===1?0:1,z:.76,type:'mine'})
   r.next+=r.assist?2:fast?1.15:1.55
  }else{
   r.items.push({lane,z:1,type:'chip'})
   for(const j of [-1,0,1])if(j!==lane&&(i%4===3||j===(lane+2)%3-1))r.items.push({lane:j,z:1,type:'wall'})
   r.next+=r.assist?1.8:1.45
  }
 }
 for(const a of r.items){
  a.z-=dt*(r.assist?.34:r.water?.49:.45)
  if(a.z>0||Math.round(r.x)!==a.lane)continue
  if(a.type==='chip'){
   r.hits++;tone(655,.14,'triangle',.055,1040)
  }else if(r.boost>0){r.hits++;tone(340,.17,'square',.04,780)}
  else if(r.inv<=0){r.shields--;r.inv=1;tone(180,.2,'sawtooth',.04,45)}
 }
 r.items=r.items.filter(a=>a.z>0)
 if(!r.shields)return finish13(false)
 if(r.water&&r.t>=40)return finish13(false)
 if(!r.water&&r.n===16&&!r.items.length)finish13(r.hits>=8)
}
function project13(z,lane){
 const k=(1-z)/(1+1.6*z),r=ride13
 const bend=reduced?0:Math.sin(r.t*.82)*75
 return [236+bend*(1-k)*(1-k)+lane*(26+103*k),149+232*k,.21+.79*k]
}
function ground13(t){
 const r=ride13,w=r.water
 for(let j=0;j<68;j++){
  const k=j/68,z=(1-k)/(1+1.6*k)
  const [x,y]=project13(z,0),d=39+155*k,b=Math.floor((z+t*.45)*26)%2
  rect(0,y,472,5,w?'#453861':'#18143a')
  rect(x-d-9,y,2*d+18,5,w?'#9685a2':b?'#ff4465':'#ffd9a6')
  rect(x-d,y,2*d,5,w?b?'#156997':'#165e89':b?'#343152':'#302c50')
  if(b)for(let l of [-1,1])rect(x+l*d/3-1,y,1+3*k,5,w?'#51bad6':'#dfdaf6')
  if(w)rect(x+Math.sin(j*51+Math.floor(t*5))*d*.83,y,5+k*18,2,'#44a5c9')
 }
 for(let i=0;i<8;i++){
  const z=(i/8+t*.45)%1,[x,y,s]=project13(1-z,0)
  for(const side of [-1,1]){
   const u=x+side*(196*s+6)
   rect(u,y-97*s,5*s,97*s,'#161337')
   rect(u+(side>0?-22:0)*s,y-98*s,26*s,6*s,w?cyan:gold)
  }
 }
}
function vehicle13(x,y,s,boat,enemy=false){
 const r=ride13,col=enemy?pink:heroes[choice][3],lean=enemy?0:(r.lane-r.x)
 c.save();c.translate(x,y);c.scale(s,s);c.rotate(lean*.18)
 shadow(0,2,37)
 if(boat){
  for(const side of [-1,1])for(let i=0;i<7;i++)rect(side*(32+i*3),-10+i*4,11,3,i%2?cyan:'white')
  polygon([-47,-25,-29,-46,29,-46,47,-25,34,2,-34,2],ink)
  polygon([-42,-23,-27,-41,27,-41,42,-23,32,-8,-32,-8],col)
  box(-25,-56,50,31,5,ink);rect(-20,-51,40,18,enemy?'#be2552':'#438dba')
  for(const side of [-1,1]){
   rect(side*32-6,-30,12,24,'#171539');rect(side*32-5,-14,10,5,'#fff')
   if(enemy)rect(side*31-3,-60,7,30,'#a4a8cc')
  }
  if(enemy){rect(-19,-46,38,5,gold);if(r.hp<=6)for(let i=0;i<3;i++)rect(-17+i*14,-65,7,8,pink)}
  else{rect(-12,-38,24,16,'#282551');rect(-19,-23,38,5,'white')}
 }else{
  for(const side of [-1,1]){
   rect(22*side-7,-39,14,30,ink);rect(21*side-5,-22,10,8,'#a6b6cf')
   rect(side*24-8,-53,16,6,col)
   if(r.boost>0)polygon([side*20-6,-14,side*20+6,-14,side*22,23],cyan)
  }
  box(-14,-29,28,37,5,ink)
  for(let i=0;i<4;i++)rect(-9,-25+i*8+Math.floor(r.t*70)%8,18,3,'#454662')
  polygon([-30,-44,-16,-61,16,-61,30,-44,17,-16,-17,-16],ink)
  polygon([-24,-42,-14,-56,14,-56,24,-42,13,-21,-13,-21],col)
  box(-18,-87,36,35,8,ink);box(-14,-84,28,25,6,col)
  rect(-14,-73,28,7,'#242648');rect(-11,-73,17,2,'white')
  rect(-17,-34,34,10,ink);rect(-14,-32,28,5,'#ff3154')
 }
 c.restore()
}
function rideArt13(){
 const r=ride13,w=r.water,z=fit11(),t=reduced?0:r.t,live=r.phase==='live'
 c.save();c.translate(mid-236*z,H/2-258*z);c.scale(z,z);c.beginPath();c.rect(0,0,472,516);c.clip()
 sky11(t);ground13(t)
 if(w){
  const [x,y,s]=project13(.76,r.ship||0)
  vehicle13(x,y,1.55*s,true,true)
  if(r.flash>0&&!reduced)impact(x,y-16,.1,false)
  for(const a of r.bolts){const [x,y,s]=project13(a.z,a.lane);rect(x-4,y-29,8,24,cyan);rect(x-2,y-27,4,18,'white')}
 }
 for(const a of [...r.items].reverse()){
  const [x,y,s]=project13(a.z,a.lane)
  c.save();c.translate(x,y);c.scale(s,s)
  if(a.type==='chip'){
   polygon([0,-65,21,-36,0,-7,-21,-36],ink);polygon([0,-59,16,-36,0,-13,-16,-36],cyan)
   rect(-4,-47,8,22,'white')
  }else if(w){
   box(-22,-29,44,29,7,ink);rect(-26,-20,52,7,pink)
   for(let j of [-15,0,15])rect(j-3,-37,6,12,gold)
  }else{
   rect(-42,-39,84,39,ink);rect(-39,-36,78,27,'#fa4967')
   for(let j=-38;j<30;j+=21)polygon([j,-10,j+10,-10,j+22,-35,j+12,-35],'#ffda82')
  }
  c.restore()
 }
 const [x,y]=project13(0,r.x)
 vehicle13(x,y,1,w)
 if(r.inv>0||r.boost>0){c.beginPath();c.strokeStyle=r.boost>0?cyan:pink;c.lineWidth=4;c.arc(x,y-32,55,0,Math.PI*2);c.stroke()}
 rect(0,0,472,73,ink);face(choice,7,7,57)
 print(w?'TEVERE / '+Math.ceil(40-r.t)+' s':'GRA / DATI '+r.hits+' / 8',204,23,19,cyan,259)
 print('SCUDI '+r.shields+'   '+(w?'NEMICO '+r.hp+'/12':r.boost>0?'TURBO!':r.cd>0?'TURBO '+r.cd.toFixed(1):'TURBO OK'),204,51,16,gold)
 rect(0,70,472*(w?r.hp/12:r.n/16),3,w?pink:cyan)
 rect(0,399,472,117,ink)
 if(live){
  print(w?(r.hp<=6?'DOPPIE MINE / '+(r.ship<-.5?'SINISTRA':r.ship>.5?'DESTRA':'CENTRO'):'Allineati e spara alla cannoniera'):'Prendi i rombi o sfonda col turbo',236,415,17,gold,445)
  print('←  →   sterza     X / Spazio   '+(w?'fuoco':'turbo')+(duo&&r.campaign?'    2P F':''),236,437,15,'white',452)
 }else{
  const win=r.phase==='win',done=win||r.phase==='loss'
  const lines=done?win?[w?'Cannoniera fuori uso. Via libera alle chiuse!':'Segnale agganciato. JJ è sul palco mobile.','+'+r.gain+' XP  /  '+(r.campaign?'Scudo per 4 secondi':'Premio sul miglior risultato')]:['Puoi riprovare senza perdere progressi.',r.campaign?'Oppure prosegui a piedi.':'Torna al GenoTreno per cambiare eroe.']:w?['La cannoniera protegge la gru delle chiuse.','Colpiscila 12 volte in 40 secondi.','Cambia corsia per evitare le mine.']:['JJ sta trasmettendo dal suo palco mobile.','Raccogli 8 rombi per rintracciarlo.','Con il turbo, anche le barriere valgono un dato.']
  box(12,191,448,148,9,cyan);box(15,194,442,142,8,ink)
  punchText(done?win?'VIA LIBERA':'CORSA FINITA':r.phase==='pause'?'PAUSA':w?'PONTE DI FERRO':'CACCIA SUL GRA',236,219,19,gold)
  lines.forEach((v,i)=>print(v,236,255+i*26,16,i===1?cyan:'white',421))
  print(duo&&r.campaign?'1P guida  /  2P usa F per '+(w?'sparare':'il turbo'):w?'←  →   sterza     X   fuoco':'←  →   sterza     X   turbo',236,422,16,'white',452)
 }
 c.restore()
}
