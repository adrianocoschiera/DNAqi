nightMissions.push({
 title:'Tre colpi a Cinecittà',boss:'Il Montatore',goal:'FERMA I PROIETTORI',counter:'BOBINE',hint:'COLPISCI LA BOBINA',done:'BOBINA FERMA!',prize:'ECCO LA VOCE!',color:'#ffa951',sky:'#271633',floor:'#492b41',tempo:.116,portraits:[14,8],
 radio:['TEATRO CINQUE','STRADA DI CARTONE','SALA DI MONTAGGIO'],
 calls:[[14,'Stessa pausa. Al centesimo.'],[8,'Sotto le risate sento un motore.'],[16,'Conosco quel fischio. È il rimorchiatore!']],
 story:[
  [14,'Cinecittà • Ore 04.12','La radio batte tre colpi. Poi altri tre. Dopo un minuto, tutte le case di Roma chiedono aiuto insieme. Nightgene apre il suo orologio. «Anche i respiri sono identici.»'],
  [17,'Teatro 5 • In diretta','«Un milione di chiamate, Genos. Da quale cominci?» JJ avvia i proiettori. Dalle finestre del set si sente la voce della bambina del treno.'],
  [8,'Laura • Dietro le quinte','Un momento. Tra un giro di nastro e il successivo, qualcuno bussa fuori tempo. Fermiamo le tre bobine e togliamo la corrente al Montatore. Voglio sentire chi è.']
 ],
 debrief:['Spenti i proiettori, una donna sussurra «Lucciola».','Genos riconosce sua sorella. È al largo di Ostia.']
},{
 title:'Il faro di Ostia',boss:'Naufrago Zero',goal:'RAGGIUNGI LE TRE LUCI',counter:'LUCI',hint:'PASSA SULLA LUCE',done:'LUCE ACCESA!',prize:'ROTTA SICURA!',color:'#62faeb',sky:'#102847',floor:'#49384a',tempo:.123,portraits:[16,12],
 radio:['PONTILE DI LEVANTE','NEBBIA SUL MOLO','ULTIMA LANTERNA'],
 calls:[[12,'Prima luce. Sta virando verso di noi.'],[16,'Vedo la scia! Tieni duro.'],[17,'Chi ha riacceso il molo? Zero, sveglia!']],
 story:[
  [16,'Ostia • Canale di soccorso','«Ho raccolto sei persone alla deriva. Vediamo solo nebbia.» Mia sorella mi chiama Lucciola da quando ero piccolo. E io ho quasi scambiato la sua voce per un altro nastro.'],
  [12,'Xia-Nova • Sul pontile','Passa sulle tre lanterne dorate. Quando saranno accese, la barca potrà seguire la linea fino al porto. Io mi occupo del faro. Occhio al guardiano di JJ!']
 ],
 debrief:['Sette persone a terra. La radio resta accesa.','Sul molo, la bambina insegna a tutti il quarto colpo.']
})
const fourthKnock=[
 [16,'Ostia • Ore 05.51','Il motore tace. Per un istante Genos vede solo nebbia. Poi una mano gli porge una cima. «Hai finito la poesia, alla fine?» È sua sorella.'],
 [13,'Ruby-T • La radio','La bambina del treno bussa tre volte. «E come faccio a sapere che mi avete sentita?» Ruby-T sta per rispondere. Genos le chiede la radio.'],
 [16,'Il quarto colpo','Toc. Uno solo. Dall’altra parte la bambina ride. «Ho capito. Vuol dire ci sono.» Dalle finestre sul lungomare, una dopo l’altra, le famiglie rispondono.'],
 [14,'Nightgene • Dopo i titoli','Mentre tutti guardano il mare, l’orologio di Nightgene batte quattro colpi. Sul quadrante compare la data di domani. Poi la voce di JJ. «Ci siete ancora? Ho bisogno di voi.»']
]
function reel(x,y,r){
 speaker(x,y,r,'#ffd3a0')
 for(let j=0;j<5;j++){
  const a=elapsed*3+j*Math.PI*2/5
  box(x+Math.cos(a)*r*.58-r*.11,y+Math.sin(a)*r*.58-r*.11,r*.22,r*.22,1,'#ffb35a')
 }
}
function beacon(x,y,on){
 shadow(x,y,30)
 const col=on?cyan:gold
 rect(x-5,y-48,10,42,ink)
 box(x-17,y-13,34,11,3,ink)
 box(x-15,y-69,30,31,5,ink)
 rect(x-11,y-65,22,22,col)
 rect(x-6,y-63,12,17,on?'white':'#ce6137')
 polygon([x-19,y-68,x,y-83,x+19,y-68],ink)
 if(on)polygon([x,y-56,x-58,y-180,x+58,y-180],'#52fff954')
 else polygon([x-29,y+2,x+29,y+2,x+41,y+10,x-41,y+10],gold)
}
function studioBackdrop(){
 const sky=c.createLinearGradient(0,0,0,245)
 sky.addColorStop(0,'#1c183c');sky.addColorStop(1,'#ed7752')
 rect(0,0,view,255,sky)
 for(let x=-(cam*.21%360);x<view;x+=360){
  for(let j=0;j<9;j++){
   const h=38+(j*59)%87
   rect(x+40*j,235-h,41,h,'#4e3251')
   for(let k=0;k<4;k++)rect(x+5+j*40+k*9,244-h,5,9,k===2?gold:'#965777')
  }
  const beam=Math.sin(elapsed*.9+x*.003)*145
  polygon([x+100,223,x+beam,0,x+beam+90,0,x+110,223],'#ffe4b02a')
 }
 for(let x=-(cam*.66%430);x<view;x+=430){
  rect(x,139,235,114,'#602f45')
  polygon([x,139,x+40,95,x+195,95,x+235,139],'#3b253d')
  rect(x+14,130,208,32,ink);label('CINECITTA',x+118,146,17,'#ffe49e')
  for(let v=0;v<2;v++)for(let n=0;n<21;n++)rect(x+17+n*10,131+v*28,3,2,(Math.floor(elapsed*6)+n)%3?gold:'white')
  rect(x+22,167,191,86,'#221d37')
  for(let j=0;j<9;j++)rect(x+24+j*21,167,17,86,'#3f2a40')
  rect(x+302,0,7,256,ink)
  limb(x+302,204,x+348,250,3,ink);limb(x+302,204,x+263,250,3,ink)
  box(x+277,95,58,47,5,ink);reel(x+306,119,21)
  polygon([x+288,130,x+315,134,x+419,252,x+209,252],'#ffce7540')
 }
 rect(0,250,view,110,'#443044')
 for(let x=-(cam%120);x<view;x+=120){
  rect(x,256,117,6,'#a3635a');rect(x+10,302,59,3,'#c38465')
  rect(x,336,112,3,'#261930');rect(x+3,339,109,1,'#987484')
 }
}
function coastBackdrop(){
 const lights=crates.filter(a=>a.mission&&a.got).length
 const sky=c.createLinearGradient(0,0,0,190)
 sky.addColorStop(0,'#101735');sky.addColorStop(.7,'#785879');sky.addColorStop(1,'#ffc386')
 rect(0,0,view,190,sky)
 const sun=view*.7-cam*.036
 for(let j=-24;j<=24;j+=2){
  let h=Math.sqrt(576-j*j)
  rect(sun-h,151+j-lights*6,2*h,2,'#ffda88')
 }
 rect(0,188,view,67,'#215872')
 for(let x=-(cam*.24%350);x<view;x+=350){
  for(let j=0;j<42;j++)rect(x+(j*73+elapsed*11)%350,189+j*37%64,8+j%26,1,j%3?'#57a6ab':'#ffd18d')
  for(let j=0;j<4;j++){
   let bx=x+65+j*22,by=104+Math.sin(j)*13+Math.sin(elapsed*2)*4
   limb(bx-7,by-4,bx,by,1,ink);limb(bx,by,bx+6,by-3,1,ink)
  }
 }
 const tower=view*.88-cam*.09
 polygon([tower-18,189,tower-10,103,tower+10,103,tower+18,189],'#f6b793')
 for(let j=0;j<3;j++)rect(tower-11-j*2,112+26*j,23+j*4,11,'#aa4554')
 rect(tower-17,97,34,9,ink);rect(tower-10,82,20,15,gold)
 polygon([tower-16,82,tower,69,tower+16,82],ink)
 const dx=Math.cos(elapsed*1.6)*view
 polygon([tower,91,tower+dx,58,tower+dx,163],'#fff4af48')
 const boat=view*.37+Math.sin(elapsed*.6)*21,water=191+lights*10+Math.sin(elapsed*2)*2
 c.save();c.translate(boat,water);c.scale(.65+lights*.18,.65+lights*.18)
 polygon([-50,-13,58,-13,41,4,-35,4],ink)
 rect(-28,-28,49,15,'#dd977a');rect(-19,-38,30,10,ink)
 for(let j=0;j<4;j++)rect(-25+j*12,-24,8,6,gold)
 rect(-7,-51,3,14,ink);rect(-9,-54,7,4,cyan);c.restore()
 for(let x=-(cam*.72%115);x<view;x+=115){
  rect(x,220,9,41,ink);rect(x,220,9,4,'#e5925a')
  for(let j=0;j<23;j++)rect(x+j*5,226+Math.sin(Math.PI*j/23)*10,6,2,ink)
 }
 rect(0,251,view,109,'#87524c')
 for(let x=-(cam%44);x<view;x+=44){
  rect(x,251,42,109,'#64414a');rect(x,253,42,3,'#e4986f')
  rect(x+7,269,3,47,'#794c48');rect(x+31,326,4,4,ink)
 }
}
function actBoss(b){
 if(level===8){
  for(const x of [-14,14])reel(x,-85,13)
  rect(-22,-55,44,7,ink)
  for(let x=-19;x<20;x+=9)limb(x,-49,x+4,-54,1,'white')
 }else{
  box(-13,-97,26,19,3,ink)
  rect(-10,-94,20,12,b.aim?'white':cyan)
  polygon([0,-88,-138,-111,-138,-50],b.aim?'#ff7b795c':'#79e5ff36')
  for(let x of [-32,32])speaker(x,-48,11,'#e46f53')
 }
}
