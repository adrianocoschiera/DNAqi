let level=0,bank=0
const chapters=['Roma Neon','Clinica Mutante','Concerto sulla Tangenziale','Archivio delle Eco','Torre del Silenzio']
const bosses=['Videomostro CRT','Primario 3000','DJ Tachicardia','Archivista a Nastro','Direttore Zero']
const goals=['FERMA LA TRASMISSIONE','LIBERA I PRIGIONIERI','SPEGNI GLI AMPLI','RECUPERA I NASTRI','RIAPRI I CANALI']
const objectiveNames=['ONDATA','CAPSULE','AMPLI','NASTRI','CANALI']
const targetHints=['','ROMPI LA CAPSULA','SPEGNI AMPLI','LIBERA IL NASTRO','APRI IL CANALE']
const recoveries=['DISCO RECUPERATO!','MIXER RECUPERATO!','FREQUENZA TROVATA!','NASTRI RECUPERATI!','ROMA IN ASCOLTO!']
const radio=[
 ['SEGNALE AL COLOSSEO','I TV RUBANO LE VOCI!','FERMA IL RIPETITORE'],
 ['ROMPI LE CAPSULE','I CLONI SI SVEGLIANO','TROVA LA REGIA'],
 ['DISTRUGGI GLI AMPLI','IL DJ ALZA IL VOLUME','RIPRENDI IL PALCO'],
 ['PRIMA BOBINA','SEGUI IL FILO ROSSO','SALVA IL NASTRO MADRE'],
 ['CANALE DI QUARTIERE','APRI LA LINEA CIVICA','ULTIMA FREQUENZA']
]
const prologue=[
 [16,'Genos • Trasmissione pirata','Da bambino, in questa radio, lessi una poesia. Mi inceppai su una parola. Il tecnico lasciò aperto il microfono. Tutta Roma sentì le risate.'],
 [16,'Tutte le frequenze • 21.08','Per anni ho sognato di cancellare quel nastro. Stasera posso fare di meglio. Al terzo rintocco, ogni voce di Roma diventerà la mia. Ascoltate il primo.']
]
const epilogue=[
 [16,'Microfono aperto','Mi ricordo la parola. Era «lucciola». Non ero mai arrivato alla fine del verso.'],
 [12,'Ai piedi della torre','Dalla prima fila arriva una voce sottile. «E come finiva?» Genos guarda il foglio. Per la prima volta nessuno gli suggerisce la risposta.'],
 [16,'Roma • Prima luce','«Una lucciola basta a ritrovare la strada». Gli trema ancora la voce. Dal banco abbassa la leva e lascia aperti tutti i canali.']
]
const debrief=[
 ['Dal televisore rotto esce una richiesta di aiuto.','Sul disco è inciso un indirizzo: Clinica Mutante, piano meno tre.'],
 ['I musicisti riconoscono la sigla impressa sul mixer.','È il marchio di JJ. Il suo palco viaggia sulla Tangenziale.'],
 ['Spenti gli ampli, dal palco arriva ancora una risata.','Il cavo scende sotto la strada. Porta a un archivio.'],
 ['Sul nastro originale una voce dice: «Lascialo finire».','Genos riconosce sua sorella. Poi la torre suona due volte.'],
 ['I telefoni di Roma tornano a squillare.','In una cucina qualcuno risponde. Stavolta è proprio la nonna.']
]
const story=[
 [[15,'Colosseo • Primo rintocco','Un tassista chiama sua figlia. Dal telefono risponde Genos. Il segnale rimbalza sulle arcate: abbattete il Videomostro e recuperate il disco delle voci.']],
 [[8,'Clinica • Ingresso di servizio','Dietro il vetro tre musicisti battono un ritmo. Le loro copie stanno già salendo sul palco. Rompete le capsule: solo i veri musicisti conoscono la frequenza del mixer.']],
 [[17,'Tangenziale • Palco mobile','Grazie del mixer, Custodi! Genos voleva una città intonata. Io preferisco una città che rida a comando. Ho già messo in loop la serata della sua poesia. Sentite?']],
 [[14,'Archivio sotterraneo • Binario morto','Il mio orologio perde un secondo a ogni risata. È un montaggio: qualcuno ha tagliato via il silenzio tra le voci. Recuperiamo le tre bobine prima che vengano cancellate.'],
 [2,'Sala delle bobine','Questo filo rosso passa da una bobina alla successiva. Lo terrò teso io. Seguitelo fino al nastro madre.']],
 [[16,'Torre radio • Secondo rintocco','Quella sera qualcuno voleva ascoltarmi. JJ ha conservato soltanto le risate. Io ho fatto lo stesso, per anni. I tre canali si riaprono dal basso. Io salgo al microfono.'],
 [17,'Regia automatica','Troppo tardi. Il Direttore Zero obbedisce allo spartito. Al terzo rintocco chiuderà ogni canale. Provate a cambiargli il finale.']]
]
function script(){
 if(mode==='prologue')return prologue
 if(mode==='finale'||mode==='intro')return chapter10()
 return story[level]
}
function beginStory(){
 if(level===23)mirrorSetup()
 slide=0;setMode('intro')
}
function storyArt(){
 let [i,place,line]=script()[slide],tall=W/H<1.12,w=tall?410:762,h=tall?644:440,z=Math.min(W/w,H/h)
 c.save();c.translate(mid-w*z/2,(H-h*z)/2);c.scale(z,z)
 let col=i===16||i===17?pink:cyan
 label(mode==='prologue'?'PROLOGO':mode==='finale'?(level===4?'FINE ATTO I':level===7?'FINE ATTO II':level===9?'FINE ATTO III':level===14?'FINE ATTO IV':level===19?'FINE ATTO V':'FINALE'): 'MISSIONE '+String(level+1).padStart(2,'0')+' / '+chapters.length,21,tall?65:38,13,gold,'left')
 punchText(mode==='prologue'?'Il primo rintocco':chapters[level],21,tall?103:77,Math.min(tall?25:32,(w-40)/chapters[level].length),cyan,'left')
 let s=tall?204:224,x=tall?w/2-s/2:24,y=tall?128:119
 c.save();c.translate(x+s/2,y+s/2);c.rotate(-.045)
 rect(-s/2-5,-s/2-5,s+12,s+12,ink);rect(-s/2-3,-s/2-3,s+6,s+6,col);if(mode==='finale'||place.includes('K-01'))film10(s,i);else face(i,-s/2,-s/2,s)
 rect(-s/2,s/2-27,s,27,'#0c072df5');label(names[i],0,s/2-14,15,col);c.restore()
 let l=tall?15:268,t=tall?353:124,r=w-l-18,b=tall?197:216
 box(l,t,r,b,7,'#eeeafe');box(l+3,t+3,r-6,b-6,5,'#141033')
 print(place.toUpperCase(),l+r/2,t+27,17,gold,r-25)
 rect(l+16,t+47,r-32,2,col)
 c.textAlign='left';c.fillStyle='white';c.font='bold '+(tall?17:20)+'px monospace'
 let rows=['']
 for(let word of line.split(' ')){
  let last=rows.length-1,trial=(rows[last]+' '+word).trim()
  if(c.measureText(trial).width>r-38)rows.push(word);else rows[last]=trial
 }
 rows.forEach((v,j)=>c.fillText(v,l+19,t+51+(b-51)/2+(j-(rows.length-1)/2)*(tall?23:27)))
 c.restore()
}
function storyUI(){
 let tall=W/H<1.12,z=Math.min(W/(tall?410:762),H/(tall?644:440)),y=H/2+(tall?273:171)*z,last=slide===script().length-1
 const options=script()[slide][3]
 if(Array.isArray(options)){
  options.forEach((v,j)=>ui(v,mid+(j?93:-93)*z,y,z,()=>decide10(j+1),!j,180))
  return
 }
 const ending=mode==='finale',endScene=()=>{
 if(ending&&crossroads[level]&&slide<script().length-2){slide=script().length-2;layout();narrate();return}
 return mode==='prologue'?setMode('select'):ending?complete(true):enter13()}
 ui(last?(ending?(level<chapters.length-1?'CONTINUA':'FINE'):mode==='prologue'?'SCEGLI EROE':'VIA!'):'AVANTI',mid+88*z,y,z,()=>{if(last)endScene();else{slide++;layout();narrate();$('status').textContent=script()[slide][2]}},true,166)
 ui('SALTA',mid-90*z,y,.91*z,endScene,false,160)
}
const calls=[
 [[8,'Sulla lama vedo il riflesso di Genos!'],[14,'Senti il ronzio? Viene dalle arcate.'],[15,'Il disco è dentro quel televisore!']],
 [[7,'Un basso! Ora troviamo la chitarra.'],[8,'Manca la cantante. La sento da qui!'],[15,'Band al completo. Ci serve il mixer!']],
 [[17,'Bel colpo! Ne restano ancora due.'],[3,'Ultimo ampli. Punto al cavo rosso!'],[17,'DJ, falli ballare!']],
 [[14,'Prima bobina al sicuro.'],[2,'Il filo gira sotto la passerella.'],[16,'Aspetta. Conosco quella voce.']],
 [[12,'Il quartiere ci sente!'],[15,'Due spie accese. Ancora una!'],[16,'Passami il microfono. Sono pronto.']]
]
function transmission(){
 const [id,line]=calls[level][stage-1],w=Math.min(370,view-28),x=(view-w)/2
 box(x,80,w,39,4,cyan);box(x+1,81,w-2,37,4,ink)
 face(id,x+4,84,31)
 label(names[id],x+42,91,9,gold,'left')
 print(line,x+38+(w-44)/2,106,13,'white',w-46)
}
function cross(x,y,col,s=1){
 rect(x-s*3,y-s*9,s*6,s*18,col);rect(x-s*9,y-s*3,s*18,s*6,col)
}
function speaker(x,y,r,col){
 for(let [k,ch] of [[1,'#090925'],[.89,col],[.81,'#271b4b'],[.64,'#141034'],[.43,'#383452'],[.25,col]]){
 c.fillStyle=ch;c.beginPath();c.arc(x,y,r*k,0,Math.PI*2);c.fill()
 }
}
function musician(x,y,n){
 c.save();c.translate(x,y)
 for(let i of [-1,1]){
 limb(3*i,-20,7*i,-3,3,'#354376')
 limb(6*i,-32,13*i,-45,2,'#ee9869')
 }
 box(-9,-36,18,19,3,[pink,cyan,gold][n%3]);rect(-9,-23,18,4,ink)
 box(-8,-51,16,16,3,'#fdb581');box(-10,-56,20,9,3,'#421e43')
 rect(-5,-44,3,3,ink);rect(3,-44,3,3,ink);rect(-3,-39,6,2,'white')
 c.restore()
}
function missionObject(a){
 if(level>=10){futureTarget(a.x,a.y);return}
 let {x,y}=a
 shadow(x,y,36)
 box(x-26,y-80,52,80,6,'#09091f')
 if(level===1){
 box(x-22,y-73,44,66,8,'#1ea2aa')
 musician(x,y-8,Math.floor(x/1000))
 rect(x-20,y-66,40,59,'#5afffa55');rect(x-18,y-65,4,50,'#ceffffad')
 rect(x-21,y-73,42,3,cyan);rect(x-24,y-6,48,3,'#33e9d1')
 }else if(level===8){
  for(const dx of [-12,12])reel(x+dx,y-59,12)
  rect(x-19,y-38,38,27,'#794652');rect(x-14,y-28,28,5,gold)
 }else if(level>=5){nightObjective(x,y)
 }else if(level>=3){
 rect(x-22,y-76,44,72,'#234453')
 if(level===3){for(let dx of [-11,11])speaker(x+dx,y-54,9,gold);rect(x-15,y-35,30,4,'#dc7257')}
 else{for(let j=0;j<3;j++){rect(x-14,y-64+j*17,29,6,ink);rect(x-12+j*5,y-65+j*17,7,9,cyan)}}
 }else{
 rect(x-23,y-77,46,74,'#41245f');speaker(x,y-54,17,gold);speaker(x,y-21,20,pink)
 }
 let d=y-90+Math.sin(elapsed*6)*4
 polygon([x-9,d-7,x+9,d-7,x,d+3],gold)
}
function laboratory(){
 let bg=c.createLinearGradient(0,0,0,360)
 bg.addColorStop(0,'#081234');bg.addColorStop(.58,'#14737e');bg.addColorStop(1,'#1e1938')
 rect(0,0,view,360,bg)
 for(let x=-Math.round(cam*.28)%130;x<view;x+=130){
  rect(x,0,112,252,'#0e334c');rect(x+3,33,106,210,'#15516a')
  for(let n=0;n<3;n++){
   let l=x+7+n*34
   box(l,103,30,118,7,'#081c40');box(l+3,109,24,106,6,'#068394')
   rect(l+5,113,3,94,'#76f8ed99')
   box(l+11,133,10,14,4,'#1f4767');box(l+8,148,16,32,5,'#1b4362')
   for(let j=0;j<2;j++)rect(l+10+j*7,176,4,23,'#1b4362')
   for(let k=0;k<8;k++)rect(l+6+(k*7)%18,209-(elapsed*21+k*13+n*5)%93,2,2,cyan)
  }
  rect(x+1,222,110,14,'#0c2541')
 }
 for(let x=-Math.round(cam*.64)%340;x<view;x+=340){
  for(let n=0;n<4;n++){
   rect(x,7+14*n,340,12,'#07162e');rect(x,10+14*n,340,3,'#456580')
  }
  polygon([x+49,71,x+239,71,x+320,247,x-35,247],'#83ffe715')
  rect(x+39,61,210,12,ink);rect(x+49,65,191,6,'#b4fcff')
  rect(x,0,29,260,'#06122c');rect(x+5,0,12,252,'#34466b');rect(x+6,10,3,236,'#5dbdc3')
  for(let j=0;j<4;j++)rect(x-2,45+j*61,32,7,'#0e1e3d')
  box(x+180,120,115,74,6,'#100f2b');rect(x+186,126,103,61,'#081d33')
  for(let j=0;j<24;j++)rect(x+190+j*4,153+Math.sin(j*.5+elapsed*2)*13,3,3,cyan)
  cross(x+200,137,pink,.6);label('LAB 0'+(1+stage),x+255,178,7,cyan)
 }
 rect(0,235,view,27,'#0e172c');rect(0,241,view,3,cyan)
 for(let x=-Math.round(cam)%540;x<view;x+=540){
  rect(x+32,85,154,168,'#0b112d');rect(x+39,91,140,159,'#4c6780')
  for(let j=0;j<2;j++){
   let l=x+44+j*65;rect(l,113,63,137,'#142444');rect(l+3,115,57,132,'#2d4863');rect(l+10,134,41,38,'#091631');rect(l+14,138,33,30,'#1d7b8c');rect(l+14,138,3,30,cyan)
  }
  rect(x+43,93,131,18,ink);label(['TRIAGE','CLONAZIONE','ISOLAMENTO','DIREZIONE','USCITA'][stage],x+109,102,9,cyan)
  cross(x+110,198,'#ff738c',1.65)
  for(let k=0;k<5;k++)rect(x+341+k*12,232,8,7,k===stage?gold:'#16a6b0')
 }
 rect(0,253,view,107,'#213453')
 for(let j=0;j<6;j++){
  let y=253+8*j+j*j*2.85
  rect(0,y,view,2,'#0e193a');rect(0,y+2,view,1,'#396477')
 }
 for(let x=-Math.round(cam)%90-90;x<view+100;x+=90){
  polygon([x,253,x+2,253,x+38,360,x+35,360],'#0c1935')
  rect(x+9,261,64,3,'#9bfff755');rect(x+17,267,45,2,'#5fffee20')
 }
 rect(0,342,view,4,'#1db1ac')
}
function concert(){
 let scroll=cam*.36+elapsed*58,pulse=.5+.5*Math.cos(elapsed*3.14159/.124)
 c.drawImage(pic.roma,0,0,view,275)
 rect(0,0,view,267,'#1d084a80')
 for(let x=-scroll%196;x<view;x+=196){
  for(let k=0;k<5;k++){
   let top=130+Math.sin(k*14)*30
   rect(x+42*k,top,41,134,'#160d38')
   for(let j=0;j<12;j++)rect(x+5+k*42,top+7+j*8,22,3,j%3?'#553671':'#f7779a')
  }
 }
 for(let x=-(scroll*1.7)%460;x<view;x+=460){
  rect(x+5,30,6,200,ink);rect(x,30,312,8,ink)
  box(x+22,45,190,53,4,'#0d162a');box(x+25,48,184,47,3,'#187373')
  label('TANGENZIALE EST',x+117,63,11,'white');label('ROMA   >>>',x+117,82,9,gold)
  rect(x+304,30,7,210,ink)
 }
 rect(0,213,view,61,'#27162f')
 for(let x=-(Math.round(cam+elapsed*175)%80);x<view;x+=80)rect(x,232,52,3,'#cfbca6')
 for(let x=-((cam+elapsed*112)%412);x<view;x+=412){
  box(x,193,113,38,7,'#090820');box(x+10,184,70,25,5,'#4e3470');rect(x+14,187,59,12,'#1c1943')
  rect(x+2,204,108,14,'#ac345a');rect(x,206,11,6,gold);rect(x+98,206,13,6,pink)
  for(let k=0;k<2;k++)speaker(x+21+65*k,226,11,'#645a79')
 }
 for(let x=-(Math.round(cam)%510);x<view;x+=510){
  let r=x+44+Math.sin(elapsed*2)*114
  polygon([x+21,81,x+41,81,r+189,252,r,252],'#ff5fd925')
  polygon([x+447,81,x+465,81,r+130,252,r+330,252],'#5bcdff27')
  rect(x,0,510,10,ink)
  for(let k of [14,459]){
   rect(x+k,0,35,82,ink);rect(x+k+3,74,28,6,'#ffe9b9')
   box(x+k-7,124,52,130,6,'#090923')
   for(let j=0;j<3;j++)speaker(x+k+18,148+j*41,18+pulse*2,j%2?pink:gold)
  }
  for(let k=0;k<26;k++){
   let h=Math.round(3+2*Math.sin(k*12+elapsed*3)+2*pulse)
   for(let j=0;j<h;j++)rect(x+61+k*15,249-j*5,12,4,j>4?pink:j>2?gold:cyan)
  }
 }
 rect(0,253,view,107,'#261640');rect(0,253,view,4,pink)
 for(let x=-Math.round(cam)%150;x<view;x+=150){
  for(let j=0;j<3;j++){
   rect(x+1,259+j*30,147,28,'#413056')
   rect(x+2,260+j*30,145,2,'#755078')
   for(let k of [5,139])rect(x+k,264+j*30,4,4,'#151430')
  }
  for(let k=0;k<10;k++)polygon([x+k*15,349,x+k*15+7,349,x+k*15+1,360,x+k*15-6,360],gold)
 }
}
function machine(b){
 if(b.boss&&level>=10)return signalBoss(b)
 const med=level===1,main=b.flash>0?'white':nightMissions[level-5]?.color||(med?'#9ae6da':'#b7428e'),rim=b.aim?gold:med?'#35dfcf':'#f59332',s=b.boss?1.86:.96
 shadow(b.x,b.y,35*s);c.save();c.translate(b.x,b.y);c.scale(s,s)
 let bob=Math.round(Math.sin(b.t*7)*2)
 for(let d of [-1,1]){
  let x=d*12
  limb(x,-22,x+d*4,-6,5,'#515273')
  box(x-7,-9,16,9,3,'#080727');rect(x-4,-6,10,3,rim)
  let hand=d*(b.punch>0?48:32),h=-31+Math.sin(b.t*6)*6*d
  limb(d*17,-45,hand,h,5,'#474e6e')
  box(hand-8,h-8,16,16,4,ink);box(hand-6,h-6,12,11,3,main)
 }
 c.translate(0,bob)
 box(-25,-56,50,42,8,ink);box(-22,-54,44,36,6,main);rect(-18,-51,36,2,'white')
 if(level>=5){label(['B','~','*','9','O'][level-5]||String(level+1),0,-35,19,ink)}
 else if(med){cross(0,-35,'#c72052',1.32);rect(-19,-24,8,3,ink);rect(11,-24,8,3,ink)}
 else{for(let x of [-10,10])speaker(x,-35,10,rim)}
 box(-19,-78,38,28,6,ink);box(-16,-75,32,21,5,'#463569')
 rect(-16,-70,32,10,ink)
 for(let d of [-1,1]){rect(d*8-4,-68,8,5,rim);rect(d*8-4,-68,5,2,'white')}
 if(med){box(-15,-84,30,13,3,main);cross(0,-78,pink,.58)}
 else{
 box(-24,-71,7,16,2,gold);box(17,-71,7,16,2,gold)
 for(let j=0;j<7;j++)rect(-13+j*4,-80-j%3*3,3,9,rim)
 }
 if(b.boss&&level>=5){
  if(level>=8)actBoss(b)
  else if(level===5){
   box(-23,-85,46,9,3,'#554334');rect(-19,-87,38,5,gold)
   for(let d of [-1,1]){box(d*18-9,-11,19,10,3,'#292d38');speaker(d*18,-6,5,'#c48551')}
  }else if(level===6){
   limb(-16,-50,-46,-85,5,gold);limb(-46,-85,-65,-63,4,gold)
   limb(-65,-63,-65,-45,1,'white');limb(-65,-45,-60,-40,2,rim);limb(-60,-40,-55,-46,2,rim)
  }else{
   c.save();c.translate(0,-62);c.rotate(b.t*.8)
   for(let n=0;n<6;n++){c.rotate(Math.PI/3);polygon([-3,-20,0,-34,4,-21],'#c1dfff')}
   c.restore()
  }
 }
 if(b.aim)label('!',0,-93,13,gold)
 if(!b.boss){rect(-17,-91,34,4,ink);rect(-16,-90,32*b.hp/b.max,2,pink)}
 c.restore()
}
function relayHall(){
 const tower=level===4,accent=tower?'#59e8ff':'#e6ac64'
 const sky=c.createLinearGradient(0,0,0,360)
 sky.addColorStop(0,tower?'#181339':'#181725');sky.addColorStop(.7,tower?'#874970':'#5a3a37');sky.addColorStop(1,'#141526')
 rect(0,0,view,360,sky)
 for(let x=-(cam*.23%160);x<view;x+=160){
  if(tower){
   for(let j=0;j<5;j++){let h=65+(j*33)%79;rect(x+j*32,248-h,31,h,'#252440');for(let k=0;k<4;k++)rect(x+j*32+8,259-h+12*k,5,3,accent)}
  }else{
   rect(x+2,57,152,188,'#30232c')
   for(let j=0;j<4;j++)for(let k=0;k<6;k++){rect(x+9+k*22,66+j*42,17,34,'#835d48');rect(x+12+k*22,72+j*42,11,4,'#d7ad81')}
  }
 }
 for(let x=-(cam*.66%236);x<view;x+=236){
  rect(x,0,8,251,'#151326');rect(x,43,236,4,accent)
  if(tower){for(let j=0;j<4;j++){limb(x,60*j,x+60,60*j+58,3,'#48405c');limb(x+60,60*j,x,60*j+58,3,'#48405c')}rect(x+60,0,5,249,'#151326')}
  else{box(x+27,96,164,143,4,'#1c1c2a');for(let j of [72,147]){speaker(x+j,153,29,accent);for(let z=0;z<3;z++){let angle=elapsed*.9+z*2.094;rect(x+j+Math.cos(angle)*15-3,150+Math.sin(angle)*15,7,6,ink)}}rect(x+45,212,126,6,accent)}
 }
 rect(0,250,view,110,tower?'#30334b':'#3e3439')
 for(let x=-(cam%120);x<view;x+=120){rect(x,250,116,4,accent);for(let j=0;j<4;j++)rect(x,263+j*26,115,2,'#191a28')}
}

for(const m of nightMissions){
 chapters.push(m.title);bosses.push(m.boss);goals.push(m.goal);objectiveNames.push(m.counter)
 targetHints.push(m.hint);recoveries.push(m.prize);radio.push(m.radio);calls.push(m.calls)
 story.push(m.story);debrief.push(m.debrief)
}

// Decisions travel with the campaign, including sector checkpoints.
let path10={}, rescued10=0
const crossroads={
 4:[[15,'Laboratorio K • Piano −3','Ho costruito Unisono per ricucire le pause di Genos. JJ gli prestò la voce. Adesso la macchina chiama «errore» ogni pausa di Roma.'],
 [14,'Il tradimento','Sono stato io a consegnare a Genos le frequenze. Mi aveva promesso un minuto in più con mia sorella. Mi ha dato un minuto in loop.'],
 [14,'Decidi • 1 oppure 2','Spezzo il quadrante e libero le voci? O tengo il minuto per rallentare i nemici all’inizio di ogni scontro?',['LIBERA','RALLENTA']]],
 14:[[17,'Sala di registrazione • K-01','Io e mio fratello dividevamo un microfono. Quando lui ha perso la voce, ho inciso tutte le sue parole. Mancava solo il suo nome.'],
 [16,'Pista isolata','JJ, in fondo al nastro c’è il suo respiro. Se lo mandi in onda, Unisono perderà la voce. Ma perderai l’unica copia.'],
 [17,'Decidi • 1 oppure 2','Trasmetto il nastro e indebolisco i boss, oppure lo custodisco e uso il segnale per curare la squadra a ogni settore?',['TRASMETTI','CUSTODISCI']]]
}
const threads=[
 ['Ultimo appello','il registro dei nomi'],['Battito di riserva','il ritmo del quartiere'],['Il filo rosso','la trama della rete'],['Luce riflessa','i riflessi della luna'],['Lame gemelle','le due metà del codice'],['Riparo','le mappe dei rifugi'],['Radio libera','i pezzi del ripetitore'],['Falce di luna','la firma della clinica'],['Alba','il percorso dei corrieri'],['Brina','i campioni congelati'],['Occhi aperti','le immagini perdute'],['Il peso della K','le prove del progetto K'],['Atlante','le coordinate celesti'],['Tre serrature','i calchi delle chiavi'],['Secondi rubati','i minuti rubati'],['Il diario di Riff','gli appunti del laboratorio'],['Fuori onda','le strofe della poesia'],['Lato B','le registrazioni di tuo fratello']
]
function chapter10(){
 if(level===24&&mode==='finale')return [...lastPages,[choice,'I Custodi del DNA',names[choice]+(duo?' e '+names[partner]:'')+' • '+legends.length+' forme conquistate su 19. Torna alla missione 24 con un altro Custode per scoprire la sua storia.']]
 if(mode==='intro'){
  const [title,item]=threads[choice]
  const clip=level===1?[[15,'K-01 • Ingresso segreto','Cerca la porta K-01 dopo il primo scontro. Riff ha trovato una bobina con due voci sovrapposte. Una è di JJ.']]:[]
  return [...story[level],...clip,[15,names[choice]+' • '+title,challenge10[choice][2]+' (+1500). Recupera '+item+'. Rompi le vetrine SOS e premi E o SALVA vicino ai civili.']]
 }
 if(level===19){
  const radio=path10[14]===1,free=path10[4]===1
  const scene=radio?[[17,'In diretta','Il nastro si sfilaccia. Mio fratello inspira. Per una volta lascio che sia lui a decidere quando parlare.'],[17,'Antenna spenta','«JJ.» Una sola parola. I ripetitori si spengono, ma la piazza continua a chiamarmi.']]:
  [[17,'La bobina intatta','Ho tolto il nastro e ho lasciato girare i piatti a vuoto. Unisono continua ad ascoltare il silenzio. Ho ancora la voce di mio fratello.']]
  return [...scene,...lastSong.slice(0,3),free?[14,'Il tempo restituito','L’orologio è in pezzi. Per la prima volta non so che ora sia. Da una radio arriva la voce di mia sorella. «Sei in ritardo.» È dal vivo.']:lastSong[3],
  [12,radio?'Epilogo • Radio di strada':'Epilogo • La casa delle voci',radio?'Ogni balcone diventa una stazione. Per sentire il finale delle storie bisogna bussare al vicino.':'Nel vecchio laboratorio apriamo un archivio. Il primo a entrare è JJ. Su ogni nastro scrive a mano il nome di chi parla.'],
  [15,'Fine atto V • I Custodi del DNA','In missione con '+names[choice]+(duo?' e '+names[partner]:'')+'. Soccorsi nell’ultima missione: '+rescued10+'/3. Roma, ore 06.13. Regia radio di Ape Riff.'],
  [14,'Atto VI • Binario 0',rescued10===3?'I tre superstiti mi hanno dato un biglietto. C’è la data di domani e la mia firma. Sul retro, una parola: «GenoTreno».':'Da sotto i binari arriva un quarto rintocco. Il tabellone si accende. «GenoTreno in arrivo. Provenienza: domani.»']]
 }
 const old=level===4?epilogue:level===7?lastBroadcast:level===9?fourthKnock:aboveRome
 if(!crossroads[level])return old
 const answers=level===4?['Il vetro si spezza. Ho perso il mio minuto. Sento mille persone prendere fiato insieme. Da ora ogni soccorso vi ricarica.','Il minuto è salvo. Vi regalerò due secondi a ogni ondata. Poi dovrò tornare ad ascoltare la stessa frase.']:['La bobina gira. Ogni gigante perde parte della sua forza. Quando finirà, non potrò più riavvolgerla.','Porterò il nastro con me. Al termine di ogni settore il suo battito vi restituirà una vita in più.']
 return [...old,...crossroads[level],[level===4?14:17,'La tua scelta',answers[(path10[level]||1)-1]]]
}
function decide10(n){
 path10[level]=n
 if(saved){saved.path10={...path10};persist()}
 slide++;layout();narrate();$('status').textContent=script()[slide][2]
}
function film10(s,i){
 const t=reduced?0:clock,accent=heroes[i][3]
 c.save();c.beginPath();c.rect(-s/2,-s/2,s,s-27);c.clip()
 c.translate(-s/2,-s/2)
 rect(0,0,s,s,ink)
 for(let j=0;j<20;j++){
  const x=(j*31+t*13)%620-32,h=22+j*93%74
  rect(x,s-h-36,29,h,'#353266')
  for(let k=0;k<h-10;k+=10)rect(x+5,s-h-31+k,8,3,(k+j)%3?accent:gold)
 }
 for(let k=0;k<2;k++){
  const x=s*(.25+.5*k),y=s*.26
  c.strokeStyle=accent;c.lineWidth=2;c.beginPath();c.arc(x,y,36,0,Math.PI*2);c.stroke()
  if(k===0)rect(x,y+36,s*.5,2,accent)
  rect(x-5,y-2,10,2,accent)
  c.save();c.translate(x,y);c.rotate(t*(k?1:-1))
  for(let j=0;j<12;j++){c.rotate(Math.PI/6);rect(0,0,2,35,accent);rect(-3,32,8,4,'white')}
  c.restore()
 }
 rect(0,s-40,s,3,accent)
 c.translate(s/2+Math.sin(t)*18,s-37);c.scale(1.13,1.13)
 drawFighter(i,t,t,0,t%3<.2?.18:0,1,false)
 c.restore()
}
