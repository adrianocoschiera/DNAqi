// Slot 19 uses the same pixel rig in the editor, gallery, HUD and street.
const forge=(()=>{
const fields={
 cut:['Taglio','Ciuffo','Lunghi','Cresta','Caschetto','Rasati'],
 hair:['Capelli','Castani','Neri','Biondi','Rame','Viola','Argento'],
 skin:['Pelle','Pesca','Miele','Ambra','Bronzo','Cacao','Ebano'],
 iris:['Occhi','Blu','Verdi','Bruni','Viola'],
 outfit:['Completo','Armatura','Felpa','Mantello'],
 color:['Colore','Oceano','Rubino','Smeraldo','Viola','Sole','Grafite'],
 acc:['Accessorio','Occhiali','Visore','Cuffie','Nessuno'],
 chair:['Mobilità','A piedi','Carrozzina'],
 weapon:['Arma','Spada','Scettro','Martello','Blaster'],
 power:['Potere DNA','Onda d’urto','Rigenerazione','Gelo','Tempesta']
}
const pages=[['cut','hair','skin','iris'],['outfit','color','acc','chair'],['weapon','power']]
const effects=['Colpisci i nemici vicini e ottieni 2 s di protezione.','Recupera fino a 4 vite e blocca i nemici per 2 s.','Rallenta tutti i nemici per 4 s e infliggi danni.','Colpisci fino a 5 nemici con fulmini a catena.']
const hues=['#268cff','#ed365e','#09c894','#a767ff','#ffb332','#525675'],light=['#4bf7ff','#ff829b','#8affab','#da9fff','#ffed74','#d5ecff']
let data={name:'Nova',...Object.fromEntries(Object.keys(fields).map(k=>[k,0]))},draft,tab=0,art=[],anim=0
function clean(s){return String(s||'').replace(/[^a-zA-ZÀ-ÖØ-öø-ÿ0-9 '-]/g,'').trim().slice(0,12)||'Nova'}
function init(){
 try{const a=JSON.parse(localStorage.genosCustode);if(a){
 data.name=clean(a.name)
 for(const k in fields)if(Number.isInteger(a[k])&&a[k]>=0&&a[k]<fields[k].length-1)data[k]=a[k]
 }}catch{}
 threads[18]=['La voce di Roma','il trasmettitore']
 challenge10[18]=['dna',5,'Raccogli 5 eliche']
 lines11[18]='Mi senti, Roma? Ho riacceso il segnale. Ora tocca a noi.'
 apply()
}
function apply(){
 const d=data
 names[18]=d.name
 heroes[18]=[fields.weapon[d.weapon+1],fields.power[d.power+1],'Raccogli 5 eliche',light[d.color],180,[.25,.25,.35,.17][d.weapon],[105,0,96,0][d.weapon]]
 art=[]
}
function shade(hex,k){return '#'+hex.slice(1).match(/../g).map(x=>Math.min(255,Math.round(parseInt(x,16)*k)).toString(16).padStart(2,'0')).join('')}
const sheet=document.createElement('canvas');sheet.width=100;sheet.height=70
function sprite(d,time,walk=0,jump=0,hit=0,strike=0,hurt=false,travel=0){
 const g=sheet.getContext('2d');g.clearRect(0,0,100,70)
 const block=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(34+x),Math.round(68+y),w,h)}
 const ink='#0b0921',white='#fff9ee',metal='#7888ab',pants='#283557',a=hues[d.color],b=light[d.color],dark=shade(a,.55),skin=['#ffc7a0','#eca579','#d68656','#b66c45','#884730','#603628'][d.skin],tan=shade(skin,.75),hair=['#633626','#252036','#edae41','#c64223','#833ccc','#c6d6ef'][d.hair]
 const disk=(x,y,r,col)=>{for(let j=-r;j<=r;j++){let w=Math.floor(Math.sqrt(r*r-j*j));block(x-w,y+j,2*w+1,1,col)}}
 function line(x,y,u,v,r,col){const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);for(let i=0;i<=n;i++)block(x+(u-x)*i/n-r,y+(v-y)*i/n-r,2*r+1,2*r+1,col)}
 function limb(x,y,u,v,col,r=3){line(x,y,u,v,r+1,ink);line(x,y,u,v,r,col);line(x-1,y-1,u-1,v-1,1,shade(col,1.3))}
 const seated=d.chair,phase=walk?Math.sin(walk*28):0,sw=hit?Math.sin(Math.PI*Math.min(1,hit/(strike===2?.24:.17))):0
 let y=seated?-27:-30+(walk?Math.round(Math.abs(phase)*2):Math.round(Math.sin(time*3)*.65)),x=hurt?-3:Math.round(sw*3)
 if(d.outfit===2){for(let j=0;j<29;j++){let l=-10-Math.round(j*.57+Math.sin(j*.23+time*5)*2);block(l,y-10+j,17,1,ink);block(l+1,y-10+j,14,1,dark);block(l+2,y-10+j,3,1,a)}}
 if(seated){limb(-12,-34,-10,-14,pants);limb(-11,-15,14,-15,metal,2);limb(14,-15,19,-4,metal,1)}
 for(let i of [-1,1]){
 let foot=seated?18+i*3:i*(7+phase*8),knee=seated?14+i*2:i*5+4+(jump?6:0),fy=seated?-7:-4-(jump?i===1?10:4:Math.max(0,i*phase*6))
 limb(i*4,y+6,knee,seated?-17:-14,pants,4);limb(knee,seated?-17:-14,foot,fy,pants)
 disk(knee,seated?-17:-14,3,metal);block(foot-4,fy-2,11,6,ink);block(foot-3,fy-1,8,3,dark);block(foot-3,fy+2,10,1,b)
 }
 limb(x+7,y-7,14+sw*5,y+2,dark);limb(14+sw*5,y+2,17+sw*7,y-2,tan,2)
 if(d.cut===1||d.cut===3){block(x-12,y-27,24,d.cut===1?27:16,ink);block(x-11,y-26,22,d.cut===1?25:14,hair)}
 for(let j=0;j<20;j++){let w=j<3?7+j:j<10?10:8;block(x-w,y-12+j,w*2+1,1,ink);block(x-w+1,y-12+j,w*2-2,1,dark);block(x-w+4,y-12+j,w*2-6,1,a)}
 block(x-8,y+4,17,3,ink);block(x,y+4,4,3,'#ffca54')
 if(d.outfit===1){for(let i of [-4,4])block(x+i,y-10,1,7,white);block(x-4,y,10,2,dark)}
 else{block(x-7,y-8,16,2,pants);disk(x+1,y-6,4,ink);disk(x+1,y-6,3,b);block(x,y-7,3,3,white)}
 if(seated){
 for(let [wx,wy,r] of [[17,-4,4],[-8,-12,12]]){
 disk(wx,wy,r,ink);disk(wx,wy,r-2,metal);disk(wx,wy,r-3,pants)
 for(let j=0;j<6;j++){let t=j*Math.PI/3+travel/r;line(wx,wy,wx+Math.cos(t)*(r-2),wy+Math.sin(t)*(r-2),0,b)}
 disk(wx,wy,2,white)}
 }
 const h=y-23
 disk(x,h,12,ink);disk(x,h,11,hair)
 for(let j=-7;j<=10;j++){let w=j<6?9:15-j;block(x+1-w,h+j,2*w,1,tan);block(x+3-w,h+j,2*w-3,1,skin)}
 block(x-10,h+1,3,4,tan);block(x,h+7,4,1,'#713335')
 for(let i of [-3,6]){
 block(x+i-3,h-3,5,1,ink);block(x+i-2,h,5,4,white);block(x+i,h,3,4,ink);block(x+i,h+2,2,2,['#247eff','#16ae69','#915137','#c86aff'][d.iris]);block(x+i,h,1,1,white)
 if(hurt){block(x+i-2,h,5,4,skin);block(x+i-2,h+2,5,1,ink)}
 if(!d.acc){for(let z of [-3,4])block(x+i+z,h-1,1,6,ink);for(let z of [-2,5])block(x+i-3,h+z,8,1,ink)}
 }
 if(!d.acc)block(x,h,3,1,ink)
 if(d.acc===1){block(x-9,h-2,20,7,ink);block(x-8,h-1,18,4,b);block(x+4,h-1,3,4,white)}
 if(d.acc===2){block(x-13,h-2,5,8,ink);block(x-12,h-1,3,6,b)}
 if(d.cut===2){block(x-4,h-15,9,10,hair);block(x-2,h-15,3,8,shade(hair,1.6))}
 else if(d.cut!==4)for(let i=-9;i<10;i++){let len=5+((i+9)%6<3?2:0)-(d.cut===3?0:Math.floor((i+9)/5));block(x+i,h-9,1,len,hair);block(x+i,h-9+Math.floor((i+9)%6/2),1,2,shade(hair,1.5))}
 const hand=8+sw*14-phase*2,hy=y-1-sw*6,ex=hand+13+sw*16,ey=hy-26+sw*25
 limb(x-9,y-7,x-10+sw*13,y+1,a);limb(x-10+sw*13,y+1,hand,hy,dark,2)
 if(d.weapon===3){block(hand,hy-5,15,7,ink);block(hand+2,hy-4,12,4,metal);block(hand+4,hy-3,11,2,b)}
 else{
 line(hand,hy,ex,ey,2,ink);line(hand,hy,ex,ey,1,d.weapon?metal:b);line(hand,hy-1,ex,ey-1,0,white)
 if(!d.weapon){let u=hand+(ex-hand)*.21,v=hy+(ey-hy)*.21;line(u-5+sw*5,v-2-sw*4,u+5-sw*5,v+2+sw*4,1,'#ffbc36')}
 if(d.weapon===1){disk(ex,ey,6,ink);disk(ex,ey,5,'#ffc252');disk(ex,ey,3,b);disk(ex-1,ey-1,1,white)}
 if(d.weapon===2){block(ex-8,ey-5,16,11,ink);block(ex-7,ey-4,14,8,metal);block(ex-7,ey-4,14,2,white);block(ex-2,ey-4,4,8,b)}
 }
 disk(hand,hy,4,ink);disk(hand,hy,3,skin);block(hand-2,hy+1,5,2,tan)
 return sheet
}
function card(full){
 const i=+full
 if(!art[i]){
 const a=document.createElement('canvas');a.width=full?72:32;a.height=full?72:32;const g=a.getContext('2d')
 g.fillStyle='#161240';g.fillRect(0,0,a.width,a.height);g.fillStyle=shade(hues[data.color],.5)
 for(let j=0;j<a.height;j+=6)g.fillRect(0,j,a.width,1)
 g.drawImage(sprite(data,0),full?1:-18,full?1:(data.chair?-2:1));art[i]=a
 }
 return art[i]
}
function open(){draft={...data};tab=0;setMode('forge')}
function editor(){
 menu.innerHTML='<section id="forge"><div class="lab"><div class="figure"><strong>GENOS OVERDRIVE</strong><canvas width="96" height="80" aria-label="Anteprima del Custode"></canvas><label>Nome del Custode<input maxlength="12" autocomplete="off"></label></div><div class="tools"><h2>CREA IL TUO CUSTODE</h2><div class="tabs"></div><div class="parts"></div><div class="actions"></div><small role="status">Un profilo su questo dispositivo. Salvando sostituisci il precedente.</small></div></div></section>'
 const root=$('forge'),node=s=>root.querySelector(s),input=node('input')
 input.value=draft.name;input.oninput=()=>draft.name=input.value
 const btn=(par,label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;par.append(b);return b}
 const tabs=['Viso','Stile','Poteri'].map((s,i)=>btn(node('.tabs'),s,()=>{tab=i;parts()}))
 function parts(){
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===tab))
 const box=node('.parts');box.replaceChildren()
 for(const k of pages[tab]){
 const r=document.createElement('div'),txt=document.createElement('span'),val=document.createElement('b'),arr=fields[k]
 const refresh=()=>{val.textContent=arr[1+draft[k]];if(k==='power'&&node('p'))node('p').textContent=effects[draft.power]}
 const turn=dir=>{draft[k]=(draft[k]+dir+arr.length-1)%(arr.length-1);refresh()}
 btn(r,'◀',()=>turn(-1)).ariaLabel=arr[0]+' precedente'
 txt.textContent=arr[0];txt.append(val);r.append(txt);val.setAttribute('aria-live','polite')
 btn(r,'▶',()=>turn(1)).ariaLabel=arr[0]+' successivo'
 box.append(r);refresh()
 }
 if(tab===2){const p=document.createElement('p');p.textContent=effects[draft.power];box.append(p)}
 }
 parts()
 btn(node('.actions'),'Indietro',()=>setMode('home'))
 btn(node('.actions'),'Casuale',()=>{for(const k in fields)draft[k]=Math.floor(Math.random()*(fields[k].length-1));parts()})
 btn(node('.actions'),'Salva e gioca',()=>{
 draft.name=clean(input.value)
 try{localStorage.genosCustode=JSON.stringify(draft)}catch{node('small').textContent='Salvataggio non riuscito. Abilita la memoria del browser.';return}
 data={...draft};apply();choice=18;survival=false;newGame(false)
 })
 const g=node('canvas').getContext('2d')
 cancelAnimationFrame(anim)
 function paint(t){
 if(!root.isConnected)return
 t=reduced?0:t/1000;g.clearRect(0,0,96,80)
 g.fillStyle='#06102e';g.beginPath();g.ellipse(46,71,29,4,0,0,7);g.fill()
 g.drawImage(sprite(draft,t,t%5>3?t:0,0,t%5<.4?t%5*.42:0,0,false,t*16),6,3)
 anim=requestAnimationFrame(paint)
 }
 paint(0)
}
return {init,open,editor,card,get data(){return data},draw(t,walk,jump,attack,strike,hurt){
 c.drawImage(sprite(data,t,walk,jump,attack,strike,hurt,mode==='play'?p.travel:walk*100),-68,-136,200,140);return true
}}
})()
forge.init()
