// The three emergency calls arrive after the tower reopens the city's channels.
const nightMissions=[
 {
  title:'Il treno fantasma',boss:'Controllore di Rame',goal:'LIBERA GLI SCAMBI',counter:'SCAMBI',hint:'COLPISCI LO SCAMBIO',done:'SCAMBIO LIBERO!',prize:'TRENO AL SICURO!',color:'#ffad58',sky:'#171e39',floor:'#36354b',tempo:.139,portraits:[13,14],
  radio:['BINARIO OCCUPATO','SCAMBIO BLOCCATO','ULTIMA DEVIAZIONE'],
  calls:[[13,'Sento battere da un vagone.'],[14,'Ho fermato il segnale rosso!'],[13,'Il binario di ricovero è libero.']],
  story:[[13,'Metro B • Ultima corsa','Dal telefono della torre arrivano tre colpi. Una bambina batte sul vetro di un treno senza conducente. Il vecchio ordine di Genos viaggia ancora nei cavi di emergenza.'],
  [14,'Cabina scambi','Il treno ripassa qui ogni novanta secondi. Liberate i tre scambi: al prossimo giro posso instradarlo sul binario di ricovero.']],
  debrief:['Le porte si aprono. La bambina consegna a Ruby-T una radio.','Sul canale del padre, guardiano sul Tevere, si sente soltanto acqua.']
 },{
  title:'La piena del Tevere',boss:'Gru delle Chiuse',goal:'SBLOCCA LE CHIUSE',counter:'CHIUSE',hint:'LIBERA LA CHIUSA',done:'CHIUSA APERTA!',prize:'ARGINE IN SALVO!',color:'#60ead5',sky:'#173648',floor:'#34464c',tempo:.155,portraits:[2,15],
  radio:['MOLO SOMMERSO','LIVELLO IN SALITA','POMPA PRINCIPALE'],
  calls:[[2,'La prima paratia si muove!'],[15,'Vedo la cabina del guardiano.'],[2,'Acqua in discesa. Arrivo!']],
  story:[[2,'Argine • Ponte di Ferro','Il guardiano è sul tetto della cabina. Sotto di lui la gru tiene serrate le paratie. Se apro la porta adesso, la corrente se lo porta via.'],
  [15,'Sala pompe','Aprite le tre chiuse da monte a valle. Quando ricompare la passerella, togliete alla gru la centralina di comando.']],
  debrief:['Il guardiano torna a sentire sua figlia sulla radio.','Nella centralina lampeggia un indirizzo: Planetario, sala proiezioni.']
 },{
  title:'L’ultima costellazione',boss:'Atlante di Vetro',goal:'RIALLINEA LE LENTI',counter:'LENTI',hint:'RUOTA LA LENTE',done:'LENTE ALLINEATA!',prize:'ROTTA RITROVATA!',color:'#c6a5ff',sky:'#101534',floor:'#302641',tempo:.126,portraits:[12,16],
  radio:['LENTE DI ORIONE','LENTE DEL CIGNO','STELLA POLARE'],
  calls:[[12,'Orione indica il primo specchio.'],[3,'Il Cigno è tornato sulla cupola.'],[16,'La Polare! Ora vedo il comando.']],
  story:[[12,'Planetario • Cupola spenta','Da qui partiva il segnale di riserva. JJ ha nascosto il comando di arresto tra seimila stelle finte. Ma le stelle vere tornano ogni sera allo stesso posto.'],
  [16,'Proiettore centrale','Xia-Nova, guidaci tu. Riallineiamo le tre lenti, poi fermiamo Atlante prima che oscuri di nuovo la cupola.']],
  debrief:['La città ha di nuovo una frequenza per chiedere aiuto.','Sul registro della notte, accanto a ogni chiamata, c’è una risposta.']
 }
]
const lastBroadcast=[
 [12,'Planetario • Luci di sala','Eccola, la Polare. Genos gira la chiave e stacca il ripetitore. Nel silenzio, la radio di Ruby-T gracchia ancora.'],
 [13,'Canale di emergenza','È la bambina del treno. «Papà è tornato. Posso usare ancora questi tre colpi, se mi perdo?»'],
 [16,'Roma • Cambio turno','«Certo.» Genos prende una matita e disegna tre puntini sopra il tasto di chiamata. Questa volta, dall’altra parte, c’è qualcuno in ascolto.']
]
function nightBackdrop(m){
 const tint=m.color,scene=level-5
 let gradient=c.createLinearGradient(0,0,0,360)
 gradient.addColorStop(0,m.sky);gradient.addColorStop(.68,scene===0?'#42364b':scene===1?'#75888b':'#463866');gradient.addColorStop(1,m.floor)
 rect(0,0,view,360,gradient)
 for(let x=-(cam*.23%300);x<view;x+=300){
  if(scene===0){
   rect(x,103,278,98,'#703e43');rect(x,116,278,46,'#22334b')
   for(let j=0;j<7;j++){box(x+7+j*38,120,31,34,4,'#667b83');rect(x+11+j*38,124,3,23,'#b3c2b9')}
   rect(x,183,278,5,tint)
  }else if(scene===1){
   for(let j=0;j<5;j++){let h=19+(j*27)%60;rect(x+j*60,160-h,56,h,'#354554')}
   rect(x,152,300,91,'#346173')
   for(let j=0;j<16;j++)rect(x+(j*61+elapsed*18)%295,168+(j*23)%69,19,2,'#83b1ac')
  }else{
   for(let j=0;j<36;j++){let sx=x+(j*67)%299,sy=16+(j*43)%174;rect(sx,sy,2+(j%3===0),2,j%4?tint:'white')}
   for(let j=0;j<4;j++)limb(x+40+j*34,74+(j%2)*23,x+74+j*34,74+((j+1)%2)*23,1,'#61578d')
  }
 }
 for(let x=-(cam*.72%290);x<view;x+=290){
  if(scene===0){
   rect(x+18,0,12,249,'#151c2d');rect(x+30,0,4,249,'#615365')
   box(x+79,54,132,27,3,ink);label('METRO B',x+145,68,12,tint)
   rect(x+80,26,125,4,'#fff0c4')
  }else if(scene===1){
   rect(x,96,290,11,'#1c3440');limb(x,99,x+143,43,4,'#314551');limb(x+143,43,x+286,99,4,'#314551');rect(x+139,44,9,183,'#344f57')
  }else{
   box(x+81,166,63,82,6,'#1d1b32');speaker(x+111,174,25,tint)
   polygon([x+100,157,x+119,156,x+182,34,x+116,41],'#d2afff22')
  }
 }
 rect(0,248,view,112,m.floor);rect(0,250,view,4,tint)
 for(let x=-(cam%84);x<view;x+=84){rect(x,265,80,2,'#161c2c');rect(x,327,2,33,'#161c2c');rect(x+5,343,39,3,tint)}
}
function nightObjective(x,y){
 let m=nightMissions[level-5];rect(x-22,y-74,44,69,m.floor)
 if(level===5){limb(x-11,y-22,x+11,y-55,4,'#d7c8ac');box(x+4,y-64,15,12,4,m.color)}
 else if(level===6){speaker(x,y-41,18,m.color);for(let n=0;n<4;n++){let a=n*Math.PI/2+.5;limb(x,y-41,x+Math.cos(a)*14,y-41+Math.sin(a)*14,2,'#183b43')}}
 else{speaker(x,y-43,19,m.color);polygon([x,y-58,x+9,y-42,x,y-27,x-9,y-42],'#a0e9fa')}
}
