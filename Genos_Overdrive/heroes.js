// Attack, overdrive, signature ability, tint, speed, recovery, reach (zero for ranged)
const heroes=[
 ['Mazza da baseball','Presidente furioso','Combo a sei colpi',gold,162,.26,88],
 ['Bacchette','Rullo di tuono','Cadenza rapidissima','#ff965c',185,.17,0],
 ['Ferri da maglia','Maglia del cuore','DNA cura 4 vite','#ff639a',180,.24,0],
 ['Scettro lunare','Eclissi stellare','Attira le eliche','#ffce46',172,.26,0],
 ['Lame azzurre','Ciclone','Doppio salto',cyan,212,.19,80],
 ['Scudo genetico','Bastione','DNA protegge 6 s','#61c5ff',154,.31,92],
 ['Bulloni','Sentinella','DNA crea una torretta','#ffa15c',170,.24,0],
 ['Spada','Luna crescente','Parata al terzo colpo','#e695ff',186,.26,108],
 ['Spada','Aurora','Parata al terzo colpo',pink,186,.26,108],
 ['Cristalli','Gelo polare','Rallenta i bersagli','#a4edff',180,.29,0],
 ['Lampo solare','Occhio del tuono','Fulmine perforante',gold,160,.31,0],
 ['Pugno cinetico','Kappa Max','Salto potenziato','#ff8436',182,.32,81],
 ['Stella guida','Supernova','Stelle a ricerca','#9ba6ff',193,.29,0],
 ['Chiave dorata','Apriti mondo','Blocca i circuiti',gold,180,.28,102],
 ['Lancette','Ora zero','DNA ferma il tempo','#80e4ff',165,.27,0],
 ['Ape Riff','Arcobaleno','Raffica multicolore','#ff97ca',174,.22,0],
 ['Siero inverso','Duplicazione','DNA evoca un clone','#63ffa7',163,.29,0],
 ['Saetta','Sovraccarico','Scarica a catena',cyan,196,.28,0]
]
const thumbnails=[]
function face(i,x,y,s){
 if(i===18){c.drawImage(forge.card(false),x,y,s,s);return}
 if(!thumbnails[i]){
  let im=cast(i)
  if(!ok(im))return
  let a=makeCanvas(256,256),g=a.getContext('2d')
  g.imageSmoothingQuality='high'
  const [u,v,w]=({1:[378,360,1292],14:[364,229,1320],15:[282,270,1480],16:[350,165,1348],17:[546,213,956],10:[362,270,1324]})[i]||[404,257,1240]
  g.drawImage(im,u,v,w,w,0,0,256,256)
  thumbnails[i]=a;portraits.delete(names[i])
 }
 c.drawImage(thumbnails[i],x,y,s,s)
}
function board(){
 let tall=W/H<1.10,w=tall?554:830,h=tall?814:500,z=Math.min(W/w,H/h)
 return {tall,w,h,z,x:(W-w*z)/2,y:(H-h*z)/2,grid:tall?112:79}
}
function selectHero(i){
 if(pickingTwo&&(i+19)%19===firstPick)i+=i>choice?1:-1
 choice=(i+19)%19;tone(490+choice*9,.09);layout()
 $('status').textContent=names[choice]+' • '+heroes[choice][0]+' • '+chapters[level]
}
function selectUI(){
 const {tall,w,h,z,x,y,grid}=board()
 const button=(t,u,v,f,fn,primary,len)=>ui(t,x+u*z,y+v*z,z*f,fn,primary,len)
 button(duo&&!pickingTwo?'AVANTI':'INIZIA',w-101,h-48,1.08,confirmHero,true,156)
 button('INDIETRO',97,h-48,.89,backSelect,false,173)
 button('MAPPA '+(level+1)+' / '+chapters.length,w/2,h-48,1,()=>{if(pickingTwo){choice=firstPick;pickingTwo=false}mapIndex=level;setMode('atlas')},false,190)
 if(!pickingTwo||firstPick!==18)button(choice===18?'★ '+names[18]:'IL MIO EROE',tall?438:549,tall?71:43,.78,()=>selectHero(18),choice===18,192)
 for(let i=0;i<18;i++){
  const b=document.createElement('button');b.ariaLabel=names[i];b.disabled=pickingTwo&&firstPick===i;b.setAttribute('aria-pressed',choice===i)
  Object.assign(b.style,{left:x+(62+i%6*86)*z+'px',top:y+(grid+47+Math.floor(i/6)*103)*z+'px',width:82*z+'px',height:99*z+'px'})
  b.onfocus=()=>b.style.outline='2px solid white';b.onblur=()=>b.style.outline=''
  b.onclick=()=>{audio();selectHero(i)}
  menu.append(b)
 }
}
function selectArt(){
 const {tall,w,h,z,x,y,grid}=board(),[a,b,d,col]=heroes[choice]
 c.save();c.translate(x,y);c.scale(z,z)
 punchText(duo?(pickingTwo?'2P / SCEGLI IL COMPAGNO':'1P / SCEGLI IL CUSTODE'):'SCEGLI IL CUSTODE',22,tall?71:46,tall?17:21,cyan,'left')
 for(let i=0;i<18;i++){
  let u=22+i%6*86,v=grid+Math.floor(i/6)*103,on=choice===i
  box(u-1,v-1,81,98,4,on?gold:'#544889')
  rect(u+2,v+2,75,92,on?gold:'#171237')
  face(i,u+2,v+2,75)
  label(names[i],u+39,v+86,Math.min(10,80/names[i].length),on?ink:'white')
  if(pickingTwo&&firstPick===i){rect(u,v,75,75,'#090618a0');label('1P',u+36,v+37,19,gold)}
  if(on){rect(u,v,23,15,gold);label(pickingTwo?'2P':'1P',u+11,v+7,9,ink)
   for(let j of [0,1])rect(u-3+80*j,v+21,5,39,'#fff6b8')}
 }
 let u=tall?20:554,v=tall?435:77,r=tall?514:253,s=tall?208:304
 box(u,v,r,s,8,col);box(u+2,v+2,r-4,s-4,6,'#120e32')
 let im=cast(choice,true),height=tall?194:176,width=height*.75,cx=u+(tall?84:r/2)
 if(choice>0||costumes)armedPreview(choice,cx,v+7,height)
 else if(ok(im))c.drawImage(im,cx-width/2,v+7+Math.sin(clock*3)*2,width,height)
 let xx=u+(tall?332:r/2),yy=v+(tall?38:200),gap=tall?34:22
 punchText(names[choice],xx,yy,tall?26:19,gold)
 print((pickingTwo?'F  ':'X  ')+a,xx,yy+gap*1.25,tall?21:15,'white',tall?320:240)
 print((pickingTwo?'H  ':'C  ')+b,xx,yy+gap*2.23,tall?21:15,col,tall?320:240)
 print(level===23?mirrors[choice][0]:legends.includes(choice)?'DNA • '+mirrors[choice][3]:d,xx,yy+gap*3.23,tall?19:14,'#dbcfff',tall?320:240)
 label(String(level+1).padStart(2,'0')+'  /  '+(level===23?'SPECCHIO • '+legends.length+' SU 19':chapters[level]),w/2,h-100,13,cyan)
 c.restore()
}
// Silhouette paths in the source portrait coordinate space.
const heads=[
 null,null,
 [619,529,708,393,901,306,1101,304,1292,433,1380,620,1398,871,1440,1129,1362,1350,1172,1435,1208,1205,953,1320,801,1237,660,1042,643,791],
 [600,740,637,537,755,411,937,339,1131,343,1323,441,1442,614,1458,826,1407,1038,1284,1146,1205,1288,1044,1386,903,1392,733,1212,667,973],
 [557,988,595,693,690,478,948,290,1184,309,1380,512,1472,773,1579,968,1536,1144,1596,1460,1283,1438,1241,1118,1030,1314,909,1304,740,1129,722,1411,541,1373],
 [605,799,627,622,708,490,932,318,1146,333,1359,481,1456,757,1370,937,1348,1041,1314,1059,1275,1204,1152,1375,1014,1421,866,1361,754,1223,715,1054,676,1039],
 [669,550,728,466,900,352,1138,385,1315,528,1339,787,1379,818,1354,998,1309,1020,1280,1192,1111,1370,987,1404,854,1341,741,1157,717,1069,652,968,659,854,688,847],
 [561,1242,649,752,695,575,877,368,961,375,1015,326,1137,339,1291,466,1390,655,1436,997,1481,1399,1215,1453,1185,1126,1054,1208,949,1204,846,1100,784,1425,570,1456],
 [516,953,578,735,681,524,932,366,1153,355,1244,447,1362,529,1432,773,1511,811,1497,898,1450,992,1489,1151,1429,1286,1247,1329,1174,1395,1024,1375,832,1268,815,1550,508,1503],
 [402,1463,496,848,548,653,722,414,902,289,1110,302,1324,401,1443,629,1443,864,1480,890,1440,999,1453,1479,1232,1549,1194,1438,1108,1509,968,1491,716,1357,678,1521],
 [482,468,575,360,697,359,806,460,999,381,1247,465,1350,357,1460,364,1542,496,1502,624,1436,663,1541,913,1500,1051,1326,1223,1090,1281,880,1253,700,1198,539,1030,509,869,623,648,506,600],
 [714,726,668,601,776,470,704,451,895,371,810,288,1002,303,958,250,1169,340,1221,293,1240,389,1342,398,1277,445,1384,536,1324,567,1314,717,1360,755,1326,888,1268,925,1209,1057,1084,1167,983,1167,829,1046,777,915,700,854],
 [473,1242,536,844,584,601,728,382,955,256,1225,286,1417,405,1484,616,1537,929,1590,1137,1489,1280,1222,1254,1046,1287,880,1261,638,1297],
 [557,804,553,607,641,492,596,476,744,414,759,325,817,372,966,301,1177,347,1341,447,1411,647,1347,865,1360,961,1300,1094,1117,1282,967,1261,760,1113,621,1046],
 [616,718,619,556,737,417,950,312,1101,324,1286,436,1362,599,1329,725,1365,769,1328,890,1288,933,1248,1011,1098,1116,937,1083,747,914,663,873],
 [419,788,676,750,877,692,1054,767,1225,708,1431,777,1620,751,1504,998,1642,1072,1537,1114,1652,1269,1502,1245,1549,1425,1319,1388,1296,1530,1146,1495,1023,1649,855,1502,757,1530,720,1422,491,1434,576,1295,407,1289,544,1151,429,1086,597,996],
 [680,546,695,392,830,255,1095,179,1288,189,1516,310,1560,536,1544,664,1597,713,1573,881,1496,989,1435,990,1355,1190,1190,1435,1021,1441,864,1319,769,1009,691,963,689,868,740,789],
 [774,475,772,351,847,282,840,360,1025,254,999,330,1164,291,1141,362,1230,298,1241,440,1292,421,1232,553,1225,640,1262,654,1245,766,1202,803,1171,896,1074,997,970,996,854,886,833,798,777,744,778,650,816,634]
]
const tunics=['','','#bca66c','#333245','#26314b','#292936','#e9dfba','#29304d','#fff3db','#2d3146','#353957','#363949','#1d87a5','#25604d','#383c55','#f3ecdb','#f5f8ff','#32436c']
function limb(x,y,u,v,r,color){
 let d=Math.hypot(u-x,v-y)
 c.save();c.translate(x,y);c.rotate(Math.atan2(y-v,x-u)+Math.PI/2)
 box(-r-2,-r,2*r+4,d+r*2,4,'#0c091e')
 box(-r,2-r,r*2,d+r*2-4,3,color)
 rect(-r,1,r*.48,d,'#070d285e');rect(r-3,0,2,d*.83,'#ffffff4d')
 c.restore()
}
function glint(x,y,r,col){
 polygon([x-r,y,x-1,y-1,x,y-r*1.35,x+1,y-1,x+r,y,x+1,y+1,x,y+r*1.35,x-1,y+1],col)
}
function crescent(t){
 // Two offset arcs leave the inner sky visible.
 for(let [r,col] of [[14,ink],[12.5,'#dc771e'],[11.5,gold],[9.6,'#fffac1']]){
  let path=[]
  for(let n=0;n<21;n++){
   let a=(.32+n*.068)*Math.PI
   path.push(Math.cos(a)*r,Math.sin(a)*r)
  }
  for(let n=0;n<21;n++){
   let a=(1.68-n*.068)*Math.PI
   path.push(Math.cos(a)*(r*.77)+4.8,Math.sin(a)*(r*.77))
  }
  polygon(path,col)
 }
 let y=Math.sin(t*5)*1.6
 polygon([-4,y,3,y-9,10,y,3,y+9],ink)
 polygon([-2,y,3,y-7,8,y,3,y+7],'#9c47fe')
 polygon([-2,y,3,y-7,4,y,3,y+5],pink)
 glint(3,y-2,3,'white')
 glint(11,-11,3.8+Math.cos(t*7),cyan)
}
function moonWand(t,push){
 c.save();c.rotate(.32+push*1.13+Math.sin(t*3)*.035)
 box(-4,-32,8,47,3,ink);rect(-2,-30,4,43,'#7954d6');rect(-2,-30,1,42,cyan)
 for(let y of [-26,-22,-9,10])rect(-3,y,6,3,gold)
 polygon([-9,-29,0,-18,9,-29,0,-25],gold)
 c.translate(0,-38);crescent(t);c.restore()
}
function yarnBall(x,y,t,col){
 c.save();c.translate(x,y);c.rotate(t)
 box(-9,-9,18,18,6,ink);box(-8,-8,16,16,6,'#95255b');box(-7,-8,14,13,5,col)
 for(let j=-4;j<=4;j+=4){
  polygon([-6,j-2,0,j+1,6,j-1,5,j+1,0,j+3,-6,j],'#ffe5ee')
 }
 polygon([-7,3,1,-7,4,-6,-5,6],'#d62768')
 c.restore()
}
function knitTool(side,push){
 c.save()
 c.rotate(side===1?-.61+push*.34:.82-push*.62)
 polygon([-2.4,14,-2.4,-30,0,-39,2.4,-30,2.4,14],ink)
 polygon([-1.45,12,-1.45,-30,0,-36,1.45,-30,1.45,12],'#85d5ff')
 rect(-1,-30,1.2,38,'white')
 box(-4,8,8,7,2,ink);box(-3,9,6,5,2,'#ff4979');rect(-2,9,3,2,'white')
 for(let j=0;j<3;j++)rect(-3,-14-3*j,6,2,j===1?'#fff5b6':'#ff5389')
 c.restore()
}
function silverSword(push,strike,phase){
 c.save()
 let a=phase?(strike===1?1.98-phase*1.45:.45+phase*1.62):.57
 c.rotate(a)
 box(-4,-12,8,26,3,ink);rect(-2,-10,4,23,'#7851be')
 box(-4,9,8,6,2,gold)
 polygon([-6,-10,-6,-54,0,-67,6,-54,6,-10],ink)
 polygon([-4,-11,-4,-53,0,-63,4,-53,4,-11],'#abebff')
 polygon([0,-63,4,-53,4,-12,0,-12],'#6483da')
 rect(-4,-52,2,41,'#ffffff')
 polygon([-12,-16,0,-11,12,-16,11,-8,0,-5,-11,-8],ink)
 polygon([-10,-14,0,-10,10,-14,9,-9,0,-6,-9,-9],gold)
 box(-3,-12,6,6,2,'#8440e0');rect(-2,-12,3,2,'white')
 if(push>.4)glint(-4,-48,5,'white')
 c.restore()
}
function armedPreview(i,x,y,h){
 const phase=reduced?0:clock%5.2,scale=h/150;
 const run=phase>1&&phase<2.4?phase-1:0;
 const leap=phase>=2.4&&phase<3?Math.sin((phase-2.4)*Math.PI/.6)*22:0;
 const hit=phase>=3&&phase<4.2,combo=Math.floor((phase-3)/.4);
 const attack=hit?Math.max(0,(combo===2?.24:.17)-(phase-3)%.4):0;
 c.save();c.translate(x,y+h-12-leap);c.scale(scale,scale);
 if(costumes)uniformArt(i)
 if(!drawFighter(i,clock,run,leap,attack,hit?combo:0,phase>4.2&&phase<4.55)){
  let card=cast(i,true);if(ok(card))c.drawImage(card,-47,-126,94,126);
 }
 c.restore()
}
function avatar(i,t,step,jump,attack,strike){
 const tint=heroes[i][3],shirt=tunics[i],coat=i===15||i===16,pants=i===13?'#57392d':i===12||i===8?'#436295':i===14||i===16?'#27253c':'#2e3751'
 const wave=jump?1:step?Math.sin(step*14):0,bob=jump?-2:step?Math.abs(wave)*4:Math.sin(t*4)*1.3
 const push=attack?Math.sin(Math.PI*Math.min(.99,attack/(strike===2?.24:.17))):0
 let wide=i===10||i===17||i===11?18:14
 c.save()
 if([12,13,14,10].includes(i))c.scale(.93,.93)
 if([10,12,13].includes(i)){
  let tail=step?20:5,cloth=i===12?'#334dba':'#b51d42'
  polygon([-10,-76,-40-tail,-22+Math.sin(t*9)*5,-15,-30,10,-16,11,-70],'#0e0920')
  polygon([-9,-74,-37-tail,-26+Math.sin(t*9)*5,-13,-33,6,-22,9,-67],cloth)
  polygon([-10,-72,-23-tail,-32,-14,-36,5,-29],'#160c356b')
 }
 for(let d of [1,-1]){
  let xx=d*(12+wave*14),lift=jump?(d===1?16:6):step?Math.max(0,d*Math.cos(step*14))*12:0
  let kx=d*8+wave*d*7+lift*.68+3,ky=-25-lift*.64
  limb(d*7,-44+bob,kx,ky,7,pants);limb(kx,ky,xx,-8-lift,6,pants)
  box(kx-6,ky-4,13,10,3,'#151326');rect(kx-3,ky-3,8,4,'#666575')
  box(xx-7,-11-lift,21,11,4,'#08071a');rect(xx-4,-9-lift,13,5,'#4e4256');rect(xx-5,-3-lift,17,2,i===16?'#676789':'#ecd7bf')
 }
 c.translate(push*4,bob)
 function arm(d){
  let x=d*(wide+5)-wave*d*7,y=-50-Math.abs(wave)*3
  let tx=x+10,ty=y-10
  if(jump){x+=d*7;y-=16;tx=x+d*3;ty=y-12}
  if(d===-1&&attack){x=-6+push*18;y=-53-push*4;tx=14+push*24;ty=-51-push*8}
  if(i===2){
   tx=(d===1?29:7)+push*(d===1?2:34);ty=-56+(d===1?-2:4)-push*4
  }else if(d===-1&&(i===3||i===7||i===8)){
   tx=21+push*18;ty=-54-push*4+wave*2
  }
  limb(d*(wide-3),-68,x,y,5,shirt)
  limb(x,y,tx,ty,4,coat||i>=10||i===5?shirt:'#e9a277')
  c.save();c.translate(tx,ty)
  if(i===2)knitTool(d,push)
  if(d===-1&&i===3)moonWand(t,push)
  if(d===-1&&(i===7||i===8))silverSword(push,strike,attack?Math.max(.01,1-attack/(strike===2?.24:.17)):0)
  c.restore()
  box(tx-6,ty-6,14,13,4,'#0a0a23');box(tx-4,ty-5,10,8,3,i===15?'#55e4a0':'#544b62');rect(tx-3,ty-4,9,2,tint)
  if(d===-1&&i===5){box(tx+2,ty-17,14,38,5,ink);box(tx+4,ty-14,10,32,4,'#2361a6');rect(tx+10,ty-9,3,22,cyan)}
  if(d===-1&&i===13){rect(tx+2,ty-1,31,4,gold);rect(tx+28,ty+1,4,6,gold);box(tx-4,ty-5,12,10,3,gold);rect(tx,ty-3,4,5,ink)}
  if(d===-1&&attack){
   if(i===4)polygon([tx+2,ty-2,tx+49,ty-17,tx+35,ty-4,tx+2,ty+4],'#f6fcff')
   if(heroes[i][6]){
    c.save();c.translate(tx-4,ty);c.scale(1,strike===1?-1:1)
    for(let n=0;n<20;n++){
     let a=n*.085-.88,r=heroes[i][6]*.54
     rect(Math.cos(a)*r,Math.sin(a)*31,3+n*.19,4,n<12?tint:'white')
    }
    c.restore()
   }else if(i!==3&&i!==2)box(tx+6,ty-5,11,11,3,tint)
  }
 }
 arm(1)
 if(coat)polygon([-16,-68,-31,-21,-1,-27,9,-50,21,-24,14,-72],'#b3bcd7')
 box(-wide-2,-77,wide*2+4,39,7,'#0a081d');box(-wide,-75,wide*2,34,5,shirt)
 rect(-wide,-69,5,24,'#0e0e3c66');rect(-wide+3,-73,wide*2-6,3,'#ffffff5d')
 if(i===6)for(let k=-10;k<13;k+=6)rect(k,-73,2,27,'#494659')
 if(i===9)for(let j=0;j<5;j++)rect(-7+j*4,-65+j%2*8,3,2,j%2?'#da8657':cyan)
 if(coat||i===14){polygon([-8,-76,4,-49,12,-76],i===15?'#ffcd55':'#1f2033');rect(1,-69,3,20,ink)}
 if([7,3,5,11].includes(i))label(({7:'C',3:'•',5:'T',11:'K'})[i],3,-63,i===11?14:9,i===11?'#98a0a8':gold)
 if(i===10||i===12||i===17){for(let j=0;j<48;j++)rect(1+Math.sin(j*.14)*9,-64+Math.sin(j*.28)*4,3,3,i===10?gold:cyan)}
 rect(-wide,-49,wide*2,6,'#251627');rect(-4,-49,10,6,gold);rect(-2,-48,6,3,ink)
 let im=cast(i),path=heads[i],xs=path.filter((_,k)=>k%2===0),ys=path.filter((_,k)=>k%2),x0=Math.min(...xs),y0=Math.min(...ys)
 let h=i===15?44:i===10?43:i===14?41:39,scale=h/(Math.max(...ys)-y0),w=(Math.max(...xs)-x0)*scale
 c.save();c.translate(3-w/2,-72-h)
 c.beginPath();for(let j=0;j<path.length;j+=2)c.lineTo((path[j]-x0)*scale,(path[j+1]-y0)*scale)
 c.closePath();c.strokeStyle='#120b1d';c.lineWidth=3;c.stroke();c.clip()
 if(ok(im)){c.imageSmoothingEnabled=true;c.drawImage(im,x0,y0,w/scale,h/scale,0,0,w,h)}
 c.restore()
 arm(-1)
 if(i===2){
  c.beginPath();c.moveTo(20+push*26,-64);c.quadraticCurveTo(13,-34,-16,-41);c.strokeStyle='#ff6388';c.lineWidth=1.6;c.stroke()
  yarnBall(-16,-42,t*.5,tint)
 }
 if(i===15){
 let x=-26+Math.sin(t*4)*7,y=-103+Math.cos(t*6)*4
 box(x-8,y-6,16,12,4,ink);rect(x-5,y-4,5,8,gold);rect(x+3,y-3,4,4,cyan)
 rect(x-8,y-6,16,Math.sin(t*30)*4,'#befaff')
 }
 c.restore()
}
function powerArt(){
 let col=heroes[choice][3]
 if(choice===16){
 c.save();c.translate(p.x-p.dir*48,p.y-p.z);c.scale(p.dir,1);c.globalAlpha=.52;drawFighter(choice,elapsed,p.walk,p.z,p.attack,p.strike,false);c.restore()
 }
 if(choice===6){
 box(p.support-18,p.y-32,36,32,5,ink);rect(p.support-13,p.y-26,26,13,col);rect(p.support-5,p.y-37,25,7,'#8484bc')
 }
 for(let j=0;j<20;j++){
 let t=elapsed*3+j*.314
 rect(p.x+Math.sin(t)*40,p.y-p.z-53+Math.cos(t)*56,4,4,col)
 }
}
function shotArt(s){
 const x=s.x,y=s.y-s.z,col=s.color
 c.save();c.translate(x,y);c.scale(Math.sign(s.v),1)
 for(let j=0;j<5;j++)rect(-8-j*5,-3+j*.5,6,6-j,s.id===15?[pink,gold,'#70fa5c',cyan,'#9566ff'][j]:col+'99')
 if(s.id===3){
  c.scale(.82,.82);crescent(elapsed);glint(-17,-6,4,'white');glint(-26,5,3,gold)
 }else if(s.id===17||s.id===10)polygon([-22,2,-1,-7,-3,-2,15,-5,-6,7,-4,1],col)
 else if(s.id===12){c.rotate(elapsed*8);for(let j=0;j<4;j++){rect(-2,-11,4,11,col);c.rotate(Math.PI/2)}}
 else if(s.id===2){
  c.beginPath();c.moveTo(-36,4);c.bezierCurveTo(-31,-16,-18,14,-4,0);c.lineWidth=2;c.strokeStyle=col;c.stroke()
  yarnBall(0,0,elapsed*15,col)
 }
 else if(s.id===14){box(-8,-8,16,16,5,gold);box(-6,-6,12,12,4,ink);c.rotate(elapsed*16);rect(-1,-6,2,7,'white')}
 else if(s.id===9)polygon([-13,0,2,-7,11,0,2,7],col)
 else{box(-7,-6,14,12,4,col);rect(-4,-4,8,7,ink)}
 rect(-2,-2,4,4,'white');c.restore()
}
