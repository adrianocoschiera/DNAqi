// Atto VI – Il quarto rintocco
const varchi=[
 ['Roma sotterranea','Talpa di ferro','SFIATI','APRI GLI SFIATI','COLPISCI LO SFIATO','#ffaf63','#622b38',14,6,
 'Sul biglietto del Binario 0 è comparsa una scritta. «Se senti il quarto colpo, rispondi». Ho bussato. Qualcuno sotto la banchina ha bussato di nuovo.',
 'Sotto Termini passa un acquedotto. Tre sfiati sono murati. Apriteli a colpi e ascoltate. Qualcuno sta usando i tubi come un telefono.',
 ['Il primo colpo viene da est.','Due colpi. Una voce da bambina.','«Genos, papà, apri la porta!»'],
 ['La voce conosce il codice di Genos.','Una scala scende oltre il binario.']],
 ['Il laboratorio segreto di Genos','Archivista','NASTRI','RECUPERA I NASTRI','TOCCA IL NASTRO','#5affcf','#124962',16,15,
 'Mia figlia Ada parla con le mani. Avevo inciso i suoi gesti per capirla meglio. Poi le ho costruito una voce senza chiederle quale volesse.',
 'Riff ha trovato tre nastri dietro lo specchio. Passaci dentro. L’Archivista ha conservato ogni risposta di Ada, anche quelle che Genos ha cancellato.',
 ['Ada indica una finestra.','Sul vetro disegna tre città.','Ha scritto «Voglio scegliere io».'],
 ['Sul vetro si aprono tre finestre.','Ognuna guarda su una Roma diversa.']],
 ['Il multiverso delle differenze','Prisma','VARCHI','ATTRAVERSA I VARCHI','ENTRA NEL VARCO','#ca94ff','#482682',12,13,
 'In questa Roma le case rispondono con i colori. In un’altra si parla battendo i piedi. Nella terza si disegnano le parole nel cielo.',
 'Ada ha lasciato una chiave in ogni città. Attraversa i tre varchi. Il Custode che troverai dall’altra parte avrà il tuo viso.',
 ['Roma di luce. Le strade si accendono.','Roma di ritmo. Il suolo canta.','Roma dei segni. Il cielo ci risponde.'],
 ['Le tre chiavi formano uno specchio.','Sul retro è inciso il tuo nome.']],
 ['Lo specchio dei Custodi','Riflesso','FRAMMENTI','LIBERA IL RIFLESSO','CERCA IL FRAMMENTO','#ff82c9','#58194e',0,14,
 'Il mio riflesso si è fermato. Mi sta aspettando.',
 'Recupera i tre frammenti. La tua forma leggendaria resterà con te anche nelle altre missioni.',
 ['Un primo ricordo.','Ci siamo quasi.','Ti riconosco.'],
 ['Lo specchio si apre sulla città.','Dal cielo scende una pagina bianca.']],
 ['Tutte le voci di Roma','Pagina Bianca','FARI','ACCENDI I TRE FARI','COLPISCI IL FARO','#ffda72','#422571',17,16,
 'Pagina Bianca è il comando che usavo per ricominciare una registrazione. Adesso sta cancellando intere città. Un faro per ogni Roma. Chiamate tutti!',
 'Ada mi ha fatto segno di aspettare. Poi ha acceso la sua finestra. Accendete gli altri tre fari a colpi. Quando arriverà la squadra, usate il DNA insieme.',
 ['Le finestre si accendono.','Il ritmo corre lungo il Tevere.','Ada alza le mani. Adesso!'],
 ['Roma risponde in mille modi diversi.','Sulla banchina resta un posto per te.']]
]
// Ogni specchio ha un titolo, un oggetto, una battuta, una forma e una sequenza di azioni.
const mirrors=[
 ['La prima riunione','SEDIE','Ho trovato la sala vuota. Prima di aprire le porte voglio sistemare le sedie in cerchio.','Leone di Roma','101'],
 ['Un ritmo tutto mio','TAMBURI','Il metronomo continua a correggermi. Gli farò sentire quanto può durare una pausa.','Tuono vivo','000'],
 ['La sciarpa infinita','GOMITOLI','La mia sciarpa si è disfatta tra le città. Con quel filo posso ricucire la strada di casa.','Tessitrice','111'],
 ['Le lune spente','LUNE','Tre lune si sono nascoste nel fiume. Le richiamerò con lo scettro, una per volta.','Regina lunare','001'],
 ['Il salto del vento','PIUME','La mia ombra ha paura di saltare. Raccolgo le sue piume e le insegno ad atterrare.','Ciclone blu','110'],
 ['Difesa del ponte','SCUDI','Gli scudi del ponte sono bloccati. Se li libero, anche l’ultimo convoglio potrà passare.','Titano','010'],
 ['La radio rotta','VALVOLE','Il primo messaggio che ho trasmesso è ancora in viaggio. Riparo la radio per sapere chi ha risposto.','Sentinella solare','011'],
 ['Il giardino di brina','BOCCIOLI','Il ghiaccio tiene prigionieri i fiori. Uso la punta della spada per liberarli senza tagliare i petali.','Brina eterna','000'],
 ['L’alba in frantumi','SPECCHI','La mia lama riflette solo la notte. Riunisco gli specchi e porto il sole dall’altra parte.','Lama aurorale','100'],
 ['La neve di agosto','CRISTALLI','Ogni cristallo conserva un giorno d’estate. Li riporto a chi non ha mai visto il mare.','Stella polare','111'],
 ['Il faro gentile','LENTI','Questo faro abbaglia chi cerca la costa. Con le lenti giuste illuminerà solo la strada.','Occhio d’oro','101'],
 ['Una porta per tutti','BLOCCHI','Hanno stretto la porta della scuola. Tolgo i blocchi così passiamo insieme.','Kappa gigante','000'],
 ['Un cielo nuovo','STELLE','La mia costellazione si è persa. Porto a casa le stelle e lascio a loro la scelta del disegno.','Via Lattea','111'],
 ['La casa aperta','SERRATURE','In questa strada una chiave apre una porta e ne chiude due. Voglio lasciarle tutte aperte.','Chiave dei mondi','010'],
 ['Il minuto regalato','OROLOGI','Ho sempre riavvolto il tempo. Vorrei provare a regalarne un po’ a chi sta ancora finendo una frase.','Tempo libero','011'],
 ['Il volo di Riff','FIORI','Riff ha perso i colori delle ali. Un po’ di polline da ogni Roma e potrà tornare a volare.','Spettro solare','110'],
 ['Il tasto cancella','FILTRI','Ogni filtro contiene una parola che ho imposto ad Ada. Stavolta cancello le mie.','Genoma libero','000'],
 ['Il fischio di casa','NOTE','Mio fratello fischiava quando si perdeva. Rimetto in fila le note per fargli sapere che sono qui.','Infinito vivo','100'],
 ['La mia firma','SIMBOLI','Nessuno ha ancora scritto la mia storia. Scelgo tre segni e li metto insieme. Questa è la mia firma.','Origine','101']
]
function mirrorSetup(){
 if(level!==23)return
 const [title,item,line,form,seq]=mirrors[choice]
 const m=nightMissions[18]
 radio[23]=Array.from(seq,(v,i)=>(v==='1'?'TOCCA':'COLPISCI')+' / '+item+' 0'+(i+1))
 m.portraits=[choice,14];m.done=item+' +1'
 objectiveNames[23]=item;goals[23]=item+' / '+(seq[0]==='1'?'TOCCA':'COLPISCI')
 story[23]=[[choice,title,line],[14,'Forma • '+form,'Obiettivo personale • '+item.toLowerCase()+'. Attraversa gli anelli e colpisci i blocchi. Al terzo frammento ti trasformi. Vinci per conservare la forma.']]
 calls[23]=[1,2,3].map(n=>[choice,n===3?form+'! Il mio riflesso è libero.':item+' '+n+'/3 • '+(seq[n]==='1'?'Attraversa il prossimo anello.':'Colpisci il prossimo blocco.')])
 debrief[23]=[names[choice]+' ha liberato il suo riflesso.',form+' si attiva con il potere DNA.']
}
const mirrorTouch=()=>mirrors[lead?.id??choice][4][stage]==='1'
let legends=[]
try{legends=JSON.parse(localStorage.leggendeRoma||'[]').filter(i=>mirrors[i])}catch{}
function earnLegend(){
 if(!legends.includes(lead.id))legends.push(lead.id)
 try{localStorage.leggendeRoma=JSON.stringify(legends)}catch{}
 unlockNotice=mirrors[lead.id][3]
}
function awaken(h){
 h.legendUntil=elapsed+10;h.inv=Math.max(h.inv,h.id%3===2?4:2);h.hp=Math.min(8,h.hp+(h.id%3===0?4:2))
 burst(h.x,h.y-84,gold,18,mirrors[h.id][3].toUpperCase())
}
function wings(h){
 const col=heroes[h.id][3],t=reduced?0:elapsed,kind=h.id%3
 c.save();c.translate(h.x,h.y-h.z-62)
 for(let s of [-1,1]){
 c.save();c.scale(s,1);c.rotate(.06*Math.sin(t*5))
 for(let i=0;i<4;i++){
 let x=82-i*9,y=-69+i*26
 if(kind===1){
 polygon([12,8,x+6,y-9,x-26,y+20,x-9,y+19,13,39,x-38,y+24,x-52,y+25],col)
 polygon([14,9,x,y,x-30,y+22,x-18,y+21,13,32,x-39,y+23],gold)
 continue
 }
 if(kind===2){
 const u=48+12*Math.sin(i*.95),v=y+21
 polygon([u-13,v-7,u,v-15,u+13,v-7,u+13,v+7,u,v+15,u-13,v+7],gold)
 polygon([u-10,v-6,u,v-12,u+10,v-6,u+10,v+6,u,v+12,u-10,v+6],col)
 glint(u,v,5,'white')
 continue
 }
 polygon([12,0,x,y,x-9,y+20,17,28],col+'bf')
 polygon([17,0,x-3,y+4,x-8,y+12,21,16],i%2?'#fff9de':gold)
 }
 c.restore()
 }
 for(let i=0;i<6;i++)glint(49*Math.cos(t*2+i*1.047),56*Math.sin(t*2+i*1.047),4,gold)
 polygon([-21,-71,-22,-84,-9,-76,0,-91,9,-76,22,-84,21,-71],gold)
 c.restore()
}
const lastPages=[
 [16,'Il silenzio','Lo schermo è bianco. Per un istante credo di aver perso Ada. Poi vedo la sua mano dietro il vetro. Sta chiedendo la mia matita.'],
 [15,'Un foglio nuovo','Ada disegna una porta. Accanto traccia diciannove piccoli segni, uno diverso dall’altro. Riff lascia una zampata di polline. Venti.'],
 [17,'Il quarto rintocco','Tre colpi sul vetro. Aspettiamo. Il quarto arriva dal fondo della piazza. Un bambino ci ha risposto battendo il cucchiaio sulla sua tazza.'],
 [14,'Binario 0 • Roma, ore 06.14','Il treno riparte. Sul tabellone, al posto della destinazione, Ada ha scritto una domanda. «Dove andiamo insieme?»']
]
function panorama(){
 const col=routes[level-10][5],t=reduced?0:elapsed,arch=level===20,lab=level===21
 const g=c.createLinearGradient(0,0,0,270)
 g.addColorStop(0,'#080622');g.addColorStop(.72,routes[level-10][6]);g.addColorStop(1,col)
 c.fillStyle=g;c.fillRect(0,0,view,270)
 function loop(x,y,r,width,color){
 c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.arc(x,y,r,0,7);c.stroke()
 }
 for(let i=0;i<110;i++)rect((i*71.7+view*10-cam*.14)%view,(i*39.7+t*4)%250,2,2,i%3?col:'white')
 if(arch||lab){
 for(let x=-cam*.29%148;x<view+148;x+=148){
 if(arch){
 for(let i=0;i<11;i++)for(let j=0;j<5;j++)rect(x+j*30-(i%2)*15,i*22,29,21,(j+i)%2?'#3e2435':'#492939')
 for(let r of [62,54,49]){
 const k=r===62?'#915248':r===54?'#241729':'#0e1028'
 c.fillStyle=k;c.beginPath();c.arc(x+74,164,r,Math.PI,Math.PI*2);c.fill()
 rect(x+74-r,163,2*r,102,k)
 }
 for(let i=0;i<7;i++)rect(x+27+14*i,160,4,103,'#281e39')
 box(x-5,144,14,30,4,col);rect(x,146,4,26,'#fffada')
 }else{
 box(x+7,53,134,206,10,ink);box(x+11,58,126,194,9,'#173750')
 box(x+23,77,102,156,25,'#096068');rect(x+28,107,4,96,col+'88')
 for(let i=0;i<23;i++){
 const a=Math.sin(t*1.6+i*.37+x)*30,y=91+i*6
 rect(x+74-Math.abs(a),y,2*Math.abs(a),1,'#52e9d477')
 rect(x+72+a,y,5,4,col);rect(x+72-a,y,5,4,pink)
 }
 for(let i=0;i<7;i++)rect(x+30+13*i,240,9,4,i===stage?gold:col)
 }
 }
 for(let y of [65,82]){rect(0,y,view,8,ink);rect(0,y+1,view,2,'#937594')}
 }else{
 for(let x=-cam*.23%298;x<view+298;x+=298){
 let k=level===22?[cyan,pink,gold][Math.abs(Math.round((x+cam*.23)/298))%3]:col
 loop(x,170,109,9,ink);loop(x,170,107,3,k);loop(x,170,94,1,k)
 for(let i=0;i<12;i++){
 const a=t*.3+i*Math.PI/6;glint(x+101*Math.cos(a),170+101*Math.sin(a),5,k)
 }
 for(let i=0;i<9;i++){
 let h=33+(i*47)%87,u=x-99+22*i
 rect(u,256-h,22,h,'#201848');rect(u,255-h,20,2,k)
 for(let j=0;j<h-9;j+=10)rect(u+4,262-h+j,9,3,k+'88')
 }
 if(level===23){c.save();c.translate(x,238);c.scale(-1,1);c.globalAlpha=.7;drawFighter(lead.id,t,0,0,0,0,false);c.restore()}
 }
 }
 rect(0,253,view,107,'#100e29');rect(0,254,view,3,col)
 for(let y of [261,276,298,328,357])rect(0,y,view,2,'#49345f')
 for(let x=-cam%75-75;x<view+75;x+=75)limb(x,255,x+(x-view/2)*.33,360,1,'#624677')
 for(let x=-cam%180;x<view;x+=180)rect(x,265,87,2,col)
}
function chorus(){
 return names.map((_,i)=>i).filter(i=>i!==lead.id&&i!==mate?.id)
}
function alliedFire(dt){
 if(level!==24||survival||stage!==3||!locked)return
 const b=bots[0]
 if(!b?.boss||b.hp<=1)return
 b.beat=(b.beat||0)+dt
 if(b.beat<.29)return
 b.beat=0
 const ids=chorus(),i=ids[b.turn||0]
 b.turn=((b.turn||0)+1)%ids.length
 b.hp=Math.max(1,b.hp-(lead.legendUntil>elapsed||mate?.legendUntil>elapsed?4:2))
 transformBoss(b)
 burst(b.x,b.y-69,heroes[i][3],4)
 if(b.hp===1)announce('TOCCA A TE!',1)
}
function ensemble(){
 if(level!==24||survival||stage!==3||finish)return
 const ids=chorus(),b=bots[0],t=reduced?0:elapsed
 for(let j=0;j<ids.length;j++){
 const i=ids[j],row=j>8?1:0,n=row?ids.length-9:9
 const x=view*.722*((j%9+.5)/n),y=169+row*55,s=Math.min(.44,view/1230)
 const firing=b?.boss&&b.hp>1&&(b.turn||0)===j,col=heroes[i][3]
 box(x-17,y-2,34,4,2,col)
 c.save();c.translate(x,y);c.scale(x>(b?.x??view/2)-cam?-s:s,s)
 drawFighter(i,t,0,0,firing?.15:0,1,false);c.restore()
 if(firing){
 const tx=b.x-cam,ty=b.y-70,f=(b.beat||0)/.29
 if(!reduced){limb(x,y-20,tx,ty,1,col+'88');glint(x+(tx-x)*f,y-20+(ty-y+20)*f,6,col)}
 print(names[i],x,y-8,10,'white',view/9)
 }
 }
}
