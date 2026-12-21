// The last ten transmissions. Each clue is spoken at one of the three checkpoints.
const routes=[
 ['Il Colosseo sotterraneo','Minotauro RX','SIGILLI','SPEZZA I SIGILLI','COLPISCI IL SIGILLO','#ffac54','#45172d',17,14,
 'Mi sentite? Qui è già domani. Sono sotto il Colosseo. Ogni volta che provo a dire il mio nome, dalla bocca esce la voce di un altro.',
 'Il mio orologio anticipa la sua voce di un giorno. Se rompiamo i tre sigilli delle arcate, posso riportarlo qui. JJ, continua a parlare.',
 ['Prima arcata. Sento passi doppi.','Il pendolo gira al contrario.','JJ è qui. Ma chi sta parlando ancora?'],
 ['Dal fondo del pozzo risponde una seconda voce.','«Benvenuti. Io sono Unisono.»']],
 ['La metro impazzita','Capolinea','SCAMBI','RIAPRI GLI SCAMBI','PASSA SULLO SCAMBIO','#ff6262','#30213f',8,2,
 'Sui tabelloni è rimasta una sola destinazione. Ogni convoglio punta al centro, anche quelli che stanno tornando al deposito.',
 'Ho legato un filo ai binari giusti. Passate sui tre scambi illuminati. C’è ancora un macchinista a bordo. Ci sta facendo segno di salire.',
 ['Un filo per il binario blu.','Adesso la linea rossa.','La porta di coda è aperta!'],
 ['Il macchinista si sfila la maschera. È una copia di JJ.','Tiene in mano un biglietto da bambino.']],
 ['Il treno in corsa','Controllore','FRENI','SBLOCCA I FRENI','COLPISCI IL BLOCCO','#ffc544','#164565',17,7,
 'Quel biglietto era mio. Da piccolo scappavo in fondo alla linea per sentire gli annunci in tutte le lingue. Non l’ho mai raccontato a nessuno.',
 'Allora quella copia ha anche i tuoi ricordi. Corro sul tetto. Se sganciamo i tre blocchi, il treno fermerà davanti alla vecchia clinica.',
 ['Attenti al vento!','Mancano due gallerie.','Vedo la clinica. Giù la testa!'],
 ['Il biglietto porta la firma del dottor Genos.','Sul retro, un disegno di due bambini identici.']],
 ['Il segreto di Genos','Doppio cieco','MEMORIE','APRI LE MEMORIE','TOCCA LA MEMORIA','#7bffc4','#113550',16,15,
 'L’avevo costruito per prestare la mia voce a chi la chiedeva. JJ voleva riascoltare suo fratello. Gli promisi che avrei conservato la registrazione.',
 'Unisono ha mischiato tutte le voci e ha scelto la più frequente. Entrate nelle tre memorie originali. Dobbiamo scoprire che cosa ha scartato.',
 ['Una voce sussurra.','Questa ride a metà frase.','La terza… sta cantando sott’acqua.'],
 ['Una piantina mostra la vecchia Roma sotto il Tevere.','Un puntino lampeggia nella stanza dei cori.']],
 ['La città sommersa','Abisso','CAMPANE','SUONA LE CAMPANE','COLPISCI LA CAMPANA','#61f8ff','#062a54',12,13,
 'Le luci sotto il fiume sono le finestre di un intero quartiere. La cupola tiene, ma nessuno sa che laggiù c’è ancora gente.',
 'Ho trovato la chiave della chiusa. Suoniamo le tre campane e aspettiamo la risposta prima di aprire. Ricordate il quarto colpo?',
 ['Una finestra si accende.','Ci rispondono in cento!','Qualcosa tira la cupola verso il cielo.'],
 ['La cupola si apre. Le famiglie raggiungono la riva.','Una fortezza emerge dalle nuvole.']],
 ['La fortezza volante','Aquila IX','ANCORE','LIBERA LE ANCORE','COLPISCI L’ANCORA','#ffc276','#734364',3,5,
 'Il riflesso della luna mi ha mostrato una catena dietro le nuvole. La fortezza sta sollevando le antenne di Roma.',
 'Io tengo fermo il ponte. Spezzate le tre ancore prima che tutta la città resti senza radio. Nightgene, perché il tuo orologio ha due ombre?',
 ['Il ponte sta cedendo.','Tieni duro, Fabio!','Una lancetta apre una porta.'],
 ['Oltre la porta ci sono mille versioni di domani.','In tutte, Nightgene cammina da solo.']],
 ['Il tempo di Nightgene','Pendolo','MINUTI','RIPRENDI I MINUTI','ENTRA NEL QUADRANTE','#e1b5ff','#371f60',14,9,
 'Ho già vissuto questa giornata. Ogni volta che la riavvolgo per salvarvi, Unisono impara le vostre prossime mosse. Ho paura di lasciar scorrere il tempo.',
 'Allora stavolta inventiamo qualcosa. Attraversiamo i tre quadranti e lasciamo andare le lancette. Io resto qui con te.',
 ['Un minuto senza tornare indietro.','Guarda, sta nevicando a Roma.','Il futuro è diventato bianco. Possiamo scriverlo.'],
 ['Nightgene chiude il coperchio dell’orologio.','Qualcuno ha già aperto la cassaforte.']],
 ['Il tradimento','Falso JJ','COPIE','SPEGNI LE COPIE','COLPISCI LA COPIA','#ff528e','#4d1646',17,0,
 'Ho consegnato io le chiavi a Unisono. Mi ha fatto ascoltare mio fratello. Mi ha promesso che potevo tenerlo qui, se gli lasciavo tutte le altre voci.',
 'E ora? Vieni a spegnere le tre copie con noi. Quando avremo finito, mi racconti di tuo fratello. A modo tuo.',
 ['Questa risata è finta.','Anche qui, lo stesso identico fiato.','Aspetta. Lui fischiava sempre dopo una risata.'],
 ['JJ ritrova il fischio in un vecchio messaggio.','In sottofondo si sente la prima riunione dei Custodi.']],
 ['L’origine dei Custodi','Custode vuoto','NOMI','RITROVA I NOMI','RAGGIUNGI LA VOCE','#b9f572','#274151',2,16,
 'A quel tavolo ognuno aveva lasciato il proprio nome su un filo colorato. Qualcuno aveva disegnato un sole. Adesso Unisono li chiama tutti «utente uno».',
 'Ricordo il sole. Lo disegnò mia sorella. Recuperate i tre fili. Io stacco la mia voce dal sistema. Quando lo farò, dovrete chiamarmi voi.',
 ['Olga. Ti sento.','JJ. Sono qui.','Genos? Genos, rispondi!'],
 ['Tre colpi alla radio. Poi un quarto, debolissimo.','La voce di Genos arriva da ogni antenna di Roma.']],
 ['La battaglia dell’infinito','Unisono','VOCI','LIBERA LE TRE VOCI','SPEZZA IL FILTRO','#90fffa','#281250',17,12,
 'Unisono mi offre un mondo dove nessuno ride di chi è diverso. Ho sentito come suona. Anche le risate felici sono sparite.',
 'Ogni stella ha la sua luce. Se le rendi tutte uguali, nessuno ritrova più la strada. Spezzate i tre filtri. Poi tocca a Roma rispondere.',
 ['Una voce da Ostia.','Una dal Colosseo.','La terza arriva da domani. È la tua.'],
 ['Il sole sorge su una città piena di voci diverse.','Sul primo filo del tavolo c’è un posto per te.']]
]
routes.push(...varchi)
for(const [i,r] of routes.entries()){
 const [title,boss,counter,goal,hint,color,sky,a,b,line,reply,voices,debrief]=r
 nightMissions.push({title,boss,counter,goal,hint,color,sky,done:counter+' +1',prize:'SEGNALE LIBERO!',portraits:[a,b],tempo:.109+i%3*.009,
  radio:voices.map((_,j)=>counter+' 0'+(j+1)),calls:voices.map((s,j)=>[j===1?a:b,s]),
  story:[[a,title,line],[b,'Canale dei Custodi',reply]],debrief})
}
const aboveRome=[
 [13,'Sulla riva','Una bambina mi ha chiesto se si può essere Custodi anche senza una chiave. Le ho affidato la radio. Ora tiene insieme due quartieri.'],
 [17,'Il ponte sospeso','«JJ, non credergli.» La voce viene dal cielo. È mio fratello. Questa volta sta dicendo il mio nome.']
]
const lastSong=[
 [16,'Piazza del Popolo • Ore 06.12','La piazza è piena. Genos spiega un foglio tutto stropicciato. «Era qui che avevo smesso di leggere.» La bambina gli tiene il microfono.'],
 [16,'La fine della poesia','«Una voce è un filo, da sola attraversa il buio. Con la tua diventa un ponte. Con tutte le altre, una città.»'],
 [17,'JJ • Prima fila','Per un momento nessuno parla. Poi JJ fischia le prime tre note di una canzone. Qualcuno sul fondo la conosce. La finisce per lui.'],
 [14,'Nightgene • Domani','L’orologio batte quattro colpi. Questa volta segna l’ora giusta. Nightgene lo infila in tasca. «Dai, perdiamo il prossimo treno. Andiamo a piedi.»']
]
const isContact=()=>level===23?mirrorTouch():[9,11,13,16,18,21,22].includes(level)
function bossMove(b,dir){
 const phase=b.rage

 const lanes=[[272],[332],[267,335],[302],[272,334]][level%5]
 for(const y of lanes)shots.push({enemy:true,x:b.x,y,z:13,v:(dir||-1)*(140+level*3),life:2.9})
 if(phase)zoneAttack(b)
 if(phase&&[12,15,19].includes(level))shots.push({enemy:true,x:b.x,y:b.y,z:17,v:-128,life:3})
 if(level===19&&!b.summoned&&phase){b.summoned=true;b.spawn=true}
}
function futureTarget(x,y){
 const color=routes[level-10][5]
 shadow(x,y,31)
 if(isContact()){
  c.strokeStyle=color;c.lineWidth=4;c.beginPath();c.ellipse(x,y-38,27,42,0,0,Math.PI*2);c.stroke()
  polygon([x-9,y-94,x+9,y-94,x,y-83],gold)
  if(level===18)musician(x,y,1)
  else glint(x,y-39,14+4*Math.sin(elapsed*6),color)
 }else{
  box(x-21,y-67,42,67,6,ink);rect(x-18,y-61,36,47,color)
  speaker(x,y-42,16,ink);glint(x,y-42,11,gold)
  for(let n=0;n<3;n++)rect(x-15+n*11,y-10,7,5,color)
 }
}
function futureBackdrop(){
 const m=routes[level-10],col=m[5],sky=m[6],t=reduced?0:elapsed
 const g=c.createLinearGradient(0,0,0,262)
 g.addColorStop(0,'#090927');g.addColorStop(.58,sky);g.addColorStop(1,col)
 rect(0,0,view,263,g)
 const train=level===12,water=level===14,clouds=level===15,clockwork=level===16
 const speed=train?210:clouds?46:0
 for(let i=0;i<52;i++){
  const x=((i*213.1-cam*.14-t*speed*.2)%view+view)%view,y=i*87%201
  if(water||clockwork)box(x,210-(i*87+t*26)%182,3+i%5,3+i%5,2,'#b3fcff70')
  else if(clouds||train){rect(x,66+i%9*13,45+i,11,'#ffffff14');rect(x+13,60+i%9*13,43,9,'#ffe7ce13')}
  else rect(x,y,2,2,'#fffbed88')
 }
 if(clouds||train||level===18){
  const sun=view*.68
  for(let j=-38;j<=38;j+=3){let r=Math.sqrt(1460-j*j);rect(sun-r,138+j,r*2,2,'#ffdea4')}
 }
 for(let x=-((cam*.27+t*speed)%79),k=0;x<view;x+=79,k++){
  const n=Math.floor((cam*.27+t*speed)/79)+k,h=32+Math.abs(Math.sin(n*27))*67
  rect(x,248-h,72,h,'#1c1b42');rect(x+7,237-h,52,13,'#363256')
  for(let j=0;j<5;j++)for(let row=0;row<h/16;row++)if((row+j+n)%3)rect(x+7+12*j,255-h+row*13,6,4,col+'88')
 }
 if(level===10||level===18){
  for(let x=-(cam*.68%140);x<view;x+=140){
   const brick=level===10?'#6c3840':'#30365b'
   rect(x,0,140,96,brick);rect(x,93,26,161,brick);rect(x,97,5,153,'#f8ae7466')
   polygon([x+26,146,x+26,96,x+66,96,x+41,116],brick)
   polygon([x+140,146,x+140,96,x+104,96,x+128,115],brick)
   for(let d of [93,151,232,245])rect(x-4,d,34,8,'#2c1f3b')
   if(level===10){limb(x+8,177,x+9,202,3,ink);glint(x+9,170,11+Math.sin(14*t)*2,gold)}
   else {for(let j=0;j<6;j++)rect(x+37+j*15,108+Math.sin(j*.67)*8,13,20,[pink,cyan,gold][j%3]);rect(x+26,209,111,36,ink)}
  }
 }else if(level===11||train){
  const step=train?430:110
  for(let x=-((cam*.66+t*step)%382);x<view;x+=382){
   if(!train){
    rect(x,0,383,252,'#192042');for(let j=0;j<10;j++)rect(x,90+j*16,380,14,'#323751')
    rect(x,139,381,12,col);rect(x+21,69,178,4,'#ffffdf')
    box(x+45,106,166,35,3,ink);label('COLOSSEO / B',x+128,124,11,'#fff')
   }else{rect(x,0,9,249,ink);rect(x-30,95,120,7,ink);rect(x,108,380,2,'#33253b')}
  }
  for(let x=-((cam*.83+t*(train?75:32))%257);x<view;x+=257){
   const y=train?220:163
   box(x,y,255,90,7,'#111433');rect(x+4,y+3,247,78,'#a4a8cc');rect(x+3,y+51,248,14,col)
   for(let j=0;j<5;j++){box(x+11+48*j,y+10,41,31,4,ink);rect(x+15+48*j,y+14,33,23,'#4c4880')}
  }
 }else if(clouds||water){
  if(water)rect(0,0,view,250,'#056b9670')
  for(let x=-(cam*.5%288);x<view;x+=288){
   if(water){
    polygon([x,0,x+42,0,x+180,245,x+33,245],'#9cffff20')
    for(let i=0;i<4;i++){
     let u=x+((t*32+i*58)%234),v=130+i*12+Math.sin(t+i)*8
     polygon([u,v,u+14,v-5,u+22,v,u+14,v+4,u,v-5],ink)
    }
   }else{
    polygon([x,194,x+72,162,x+204,162,x+260,191,x+179,211,x+62,211],ink)
    for(let i=0;i<5;i++){rect(x+72+i*29,185,20,4,col);rect(x+87+i*21,205,5,38,'#ffcf6a88')}
    box(x+87,119,70,50,5,ink);rect(x+96,133,51,9,cyan)
   }
  }
 }else if(clockwork||level===19){
  for(let x=75-(cam*.4%265);x<view+100;x+=265){
   c.save();c.translate(x,151);c.rotate(t*.25)
   for(let i=0;i<36;i++){c.rotate(Math.PI/18);rect(-2,-95,4,i%3?5:12,col)}
   if(clockwork){rect(-3,-74,6,78,'white');c.rotate(t*.9);rect(-2,-43,4,46,gold)}
   else for(let j=0;j<180;j++)rect(Math.sin(j*.035)*79,Math.sin(j*.07)*37,5,5,j%2?cyan:'white')
   c.restore()
  }
 }else{
  for(let x=-(cam*.55%138);x<view;x+=138){
   box(x+5,28,118,219,10,ink);rect(x+14,44,100,182,sky);rect(x+21,49,6,167,col+'77')
   for(let i=0;i<15;i++){
    let a=Math.sin(i*.47+t*2)*28
    rect(x+64-a,62+i*10,a*2,3,'#ffffff66');rect(x+59+a,60+i*10,8,7,col);rect(x+59-a,60+i*10,8,7,'white')
   }
   rect(x,224,132,21,ink);rect(x+7,226,122,3,col)
  }
 }
 rect(0,244,view,116,'#151430')
 for(let j=0;j<6;j++){
  const y=248+j*18
  rect(0,y,view,17,j%2?'#383053':'#302a4b')
  for(let x=-(cam%102);x<=view+100;x+=102)rect(x+9*j-47,y,2,18,'#211736')
 }
 rect(0,245,view,4,col);rect(0,344,view,3,col)
}

