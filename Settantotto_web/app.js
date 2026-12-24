const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const N=window.Nativo||null,V=$('#v');
const mem={get(k,d){try{const x=localStorage.getItem(k);return x===null?d:JSON.parse(x)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
const nuova=()=>({q:'',tema:'',toc:false,tipo:P.tipo||'tempo',A:'',B:''});let P=Object.assign({rov:true,g:''},mem.get('pref',{})),S=null,stato='home',giro=0;
S=nuova();const salvaP=()=>mem.set('pref',P);
const tic=()=>{try{N&&N.tic()}catch(e){}};
const zitto=()=>{try{N&&N.zitto()}catch(e){}};
const barre=c=>{try{N&&N.barre(c)}catch(e){}};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,3200)}
const img=id=>'c/'+id+'.webp';
function K(d,su,attr){const c=BY[d.id];return `<span class="k${su?' su':''}${d.r?' r':''}" ${attr||''}><i><s><img src="back.webp" alt=""></s><b><img src="${img(d.id)}" alt="${su?esc(c.n)+(d.r?', rovesciata':''):''}" loading="lazy" draggable="false"></b></i></span>`}
const data=t=>new Date(t).toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'})+', '+new Date(t).toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'});
const giorno=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};

function vai(v){zitto();giro++;stato=v;V.scrollTop=0;$$('.fo').forEach(e=>e.remove());
  $('#nav').hidden=['mescola','scelta'].includes(v);
  $$('#nav button').forEach(b=>{const on=b.dataset.v===v||(v==='lettura'&&b.dataset.v===(S.da?'diario':'home'));on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});
  barre(v==='home'?'cielo':'notte');({home,mescola,scelta,lettura,oggi,mazzo,diario})[v]()}

/* schema della stesa: posizioni in celle da 10x17 */
const SCH={tempo:[[0,0],[1,0],[2,0]],una:[[1,0]],nodo:[[0,.25],[1,0],[2,.25]],amore:[[0,0],[2,0],[1,0],[3,0]],scelta:[[1,.0],[0,.35],[2,.35],[3,.0],[4,.35]],croce:[[1,1],[1,1],[1,2],[0,1],[1,0],[2,1],[3.4,2],[3.4,1],[3.4,0]]};
const schema=t=>{const p=SCH[t],sc=t==='croce'?.62:1,X=p.map(a=>a[0]*13),Y=p.map(a=>a[1]*20),w=Math.max(...X)+10,h=Math.max(...Y)+17;return `<svg viewBox="-1 -1 ${w+2} ${h+2}" style="height:${t==='croce'?40:Math.round((h+2)*1.45)}px" aria-hidden="true">${p.map((a,i)=>t==='croce'&&i===1?'<rect x="9.5" y="23.5" width="17" height="10" rx="1"/>':`<rect x="${X[i]}" y="${Y[i]}" width="10" height="17" rx="1"/>`).join('')}</svg>`};
const nCarte=n=>n===1?'1 carta':n+' carte';
const TEMI=[['','In generale'],['a','Amore'],['l','Lavoro e denaro'],['t','Me stess@']];
function home(){
  V.innerHTML=`<div class="cielo"><header><span>Settantotto</span><button id="imp" aria-label="Impostazioni"><svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg></button></header>
  <h1>Pesca le carte, leggi la tua storia</h1><div class="trio" aria-hidden="true">${['M18','M17','M19'].map(i=>K({id:i},true)).join('')}</div>
  <svg class="colli" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34L46 12l38 20 44-26 52 30 40-16 48 20 46-26 42 24 44-18v44H0z" fill="#5a93a3" stroke="#171411" stroke-width="1.6"/><path d="M0 46c70-20 120 6 200-4s140-14 200 2v24H0z" fill="#10242b" stroke="#171411" stroke-width="1.6"/></svg></div>
  <div class="pad"><div style="display:grid;gap:10px"><span class="lab">Scegli la lettura</span><div class="let6" id="lt">${Object.keys(LETTURE).map(k=>`<button data-l="${k}" aria-pressed="${S.tipo===k}"><span class="sk">${schema(k)}</span><strong>${LETTURE[k].n}</strong><small>${nCarte(LETTURE[k].p.length)}</small></button>`).join('')}</div><p class="mut" id="ld"></p></div>
  <div style="display:grid;gap:8px"><label class="lab" for="q">Che cosa vuoi chiedere?</label>
  <textarea id="q" maxlength="300" placeholder="Per esempio: come posso affrontare questo cambiamento?">${esc(S.q)}</textarea></div>
  <div id="ab" class="duo"><div><label class="lab" for="qa">Prima strada</label><input id="qa" maxlength="40" placeholder="Per esempio: resto" value="${esc(S.A)}"></div><div><label class="lab" for="qb">Seconda strada</label><input id="qb" maxlength="40" placeholder="Per esempio: parto" value="${esc(S.B)}"></div></div>
  <div style="display:grid;gap:8px" id="tw"><span class="lab">Di che cosa si tratta?</span><div class="chips" id="tm">${TEMI.map(t=>`<button data-t="${t[0]}" aria-pressed="${S.tema===t[0]}">${gen(t[1],P.g)}</button>`).join('')}</div></div>
  <div id="gg" style="display:grid;gap:8px" ${P.g?'hidden':''}><span class="lab">Come vuoi che ti parli?</span><div class="chips"><button data-g="f">Al femminile</button><button data-g="m">Al maschile</button></div></div>
  </div><div class="fis"><button class="btn" id="go">Mescola le carte</button></div>`;
  const quale=()=>{$$('#lt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===S.tipo));$('#ab').hidden=S.tipo!=='scelta';$('#tw').hidden=!LETTURE[S.tipo].tema;$('#ld').textContent=LETTURE[S.tipo].d};quale();
  $('#lt').onclick=e=>{const b=e.target.closest('button');if(b){S.tipo=P.tipo=b.dataset.l;salvaP();quale();tic()}};$('#qa').oninput=e=>S.A=e.target.value.trim();$('#qb').oninput=e=>S.B=e.target.value.trim();
  const q=$('#q');
  const segna=()=>$$('#tm button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===S.tema));
  q.oninput=()=>{S.q=q.value;if(!S.toc){S.tema=temaDa(S.q);segna()}};
  $('#tm').onclick=e=>{const b=e.target.closest('button');if(b){S.tema=b.dataset.t;S.toc=true;segna();tic()}};
  $('#gg').onclick=e=>{const b=e.target.closest('button');if(b){P.g=b.dataset.g;salvaP();$('#gg').hidden=true;$('#tm [data-t=t]').textContent=gen('Me stess@',P.g)}};
  $('#imp').onclick=impost;
  $('#go').onclick=()=>{S.q=q.value.trim();q.blur();if(avviso(S.q)==='crisi')return crisi();vai('mescola')}}

function foglio(t,h){const f=document.createElement('section');f.className='fo';f.setAttribute('role','dialog');f.setAttribute('aria-label',t);
  f.innerHTML=`<div class="x"><h2>${esc(t)}</h2><button data-x>Chiudi</button></div><div class="pad">${h}</div>`;
  f.querySelector('[data-x]').onclick=()=>chiudi(f);$('#app').appendChild(f);barre('notte');f.querySelector('[data-x]').focus({preventScroll:true});return f}
function chiudi(f){f.remove();if(!$('.fo')&&stato==='home')barre('cielo')}

function crisi(){foglio('Prima delle carte',`<p class="big">Quello che hai scritto conta più di una stesa. Se stai pensando di farti del male, parlane adesso con qualcuno.</p>
  <p class="big">Se sei in pericolo chiama il <strong>112</strong>: risponde sempre, giorno e notte, ed è gratuito.</p><p>Se puoi, chiama anche una persona di cui ti fidi e chiedile di restare con te. Bastano poche parole: «Non sto bene, puoi venire?»</p>
  <a class="btn" style="text-decoration:none;display:grid;place-items:center" href="tel:112">Chiama il 112</a>`)}

function impost(){const f=foglio('Impostazioni',`<button class="rig" role="switch" aria-checked="${P.rov}" id="rv"><span>Carte rovesciate<br><span class="mut">Metà delle carte può uscire capovolta, con un significato diverso.</span></span><span class="sw"></span></button>
  <div style="display:grid;gap:8px"><span class="lab">Come vuoi che ti parli?</span><div class="chips" id="g2"><button data-g="f" aria-pressed="${P.g==='f'}">Al femminile</button><button data-g="m" aria-pressed="${P.g!=='f'}">Al maschile</button></div></div>
  <div style="display:grid;gap:10px"><h3 style="font-size:25px">Come funziona</h3><p>Il mazzo viene mescolato davvero, 78 carte diverse. La carta che tocchi è quella che esce: l'app non la cambia dopo.</p>
  <p>Ogni carta ha testi diversi secondo il posto in cui cade, diritta e rovesciata. Il filo della lettura nasce dal confronto fra le carte che hai scelto.</p>
  <p>Domande, note e diario restano in questo browser: non vengono inviati a nessuno. Se cancelli i dati del sito, il diario si perde.</p>
  <p class="mut">Le carte sono quelle disegnate da Pamela Colman Smith per il mazzo Rider-Waite del 1909. I tarocchi sono uno strumento di riflessione: non predicono il futuro e non sostituiscono medici, avvocati o consulenti.</p></div>`);
  $('#rv').onclick=()=>{P.rov=!P.rov;salvaP();$('#rv').setAttribute('aria-checked',P.rov);tic()};
  $('#g2').onclick=e=>{const b=e.target.closest('button');if(b){P.g=b.dataset.g;salvaP();$$('#g2 button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(stato==='home')home()}}}

function mescola(){V.innerHTML=`<div class="ms"><div><h1 style="font-size:32px">${S.q?'Pensa alla tua domanda':'Pensa a ciò che ti sta a cuore'}</h1>${S.q?`<p class="mut" style="margin-top:8px;overflow-wrap:anywhere">${esc(S.q)}</p>`:''}</div>
  <div class="maz" id="mz" aria-hidden="true">${[0,1,2,3].map(()=>'<span class="k"><i><s><img src="back.webp" alt=""></s></i></span>').join('')}</div>
  <div style="width:100%;display:grid;gap:10px"><p class="mut">Ferma il mazzo quando te la senti.</p><button class="btn" id="fm">Ferma il mazzo</button></div></div>`;
  const io=giro;S.mazzo=shuffled(P.rov);const t=setInterval(()=>{if(io!==giro)return clearInterval(t);S.mazzo=shuffled(P.rov)},150);
  const ok=()=>{clearInterval(t);tic();vai('scelta')};$('#fm').onclick=ok;$('#mz').onclick=ok}

function scelta(){const PP=LETTURE[S.tipo].p.map((p,i)=>S.tipo==='scelta'&&i===1&&S.A?S.A:S.tipo==='scelta'&&i===2&&S.B?S.B:p[0]),NC=PP.length,sc=[],R=640,D=3.25,n=78;let ult=0,att=0,ang=0,vel=0,raf=0,dr=null,fermo=false;const io=giro;
  V.innerHTML=`<div class="sc"><div class="sl n${NC}">${PP.map((p,i)=>`<div class="c${i%3}" id="s${i}">${S.tipo==='tempo'?p:NC>5?'':i+1}<div class="vuoto"></div></div>`).join('')}</div>
  <div class="inv"><h2 id="iv" aria-live="polite"></h2><p class="mut">Scorri il ventaglio e tocca una carta.</p></div>
  <div class="ruota" id="ru"><div class="asse" id="as"></div></div><div style="padding:8px 20px 18px"><button class="btn o" id="ca">Scegli tu per me</button></div></div>`;
  const as=$('#as'),ru=$('#ru'),max=(n-1)/2*D;const alt=ru.clientHeight,CW=Math.round(Math.max(84,Math.min(126,(alt-70)*.45))),CH=Math.round(CW*640/372);as.style.top=(R+Math.max(22,(alt-CH)/2-22))+'px';as.style.setProperty('--w',CW+'px');as.style.setProperty('--h',CH+'px');
  as.innerHTML=S.mazzo.map((c,i)=>`<button class="wc" data-i="${i}" aria-label="Carta coperta ${i+1} di 78" style="transform:rotate(${(i-(n-1)/2)*D}deg) translateY(-${R}px)"></button>`).join('');
  const W=$$('.wc',as);let da=-1,a2=-1;
  const disegna=()=>{ang=Math.max(-max,Math.min(max,ang));as.style.transform=`rotate(${ang}deg)`;const c=(n-1)/2-ang/D,f=Math.max(0,Math.floor(c-11)),t=Math.min(n-1,Math.ceil(c+11));if(f!==da||t!==a2){W.forEach((w,i)=>w.style.visibility=i<f||i>t?'hidden':'');da=f;a2=t}};
  const dice=()=>{$$('.sl>div').forEach((e,i)=>e.classList.toggle('on',i===sc.length));if(sc.length<NC)$('#iv').innerHTML=S.tipo==='tempo'?'Scegli la carta del <span class="c'+sc.length+'">'+POS[sc.length].toLowerCase()+'</span>':'<span class="c'+sc.length%3+'">'+esc(PP[sc.length])+'</span>'};
  disegna();dice();const per=180/Math.PI/R;
  const inerzia=()=>{if(io!==giro||Math.abs(vel)<.02)return;ang+=vel;vel*=.94;disegna();raf=requestAnimationFrame(inerzia)};
  ru.onpointerdown=e=>{cancelAnimationFrame(raf);vel=0;dr={x:e.clientX,x0:e.clientX,y0:e.clientY,t:e.timeStamp,m:false,c:e.target.closest('.wc')}};
  ru.onpointermove=e=>{if(!dr)return;const dx=e.clientX-dr.x;if(!dr.m&&Math.hypot(e.clientX-dr.x0,e.clientY-dr.y0)>9){dr.m=true;try{ru.setPointerCapture(e.pointerId)}catch(_){}}
    if(dr.m){ang+=dx*per;vel=dx*per*.9;dr.t=e.timeStamp;if(!att){att=1;requestAnimationFrame(()=>{att=0;disegna()})}}dr.x=e.clientX};
  
  ru.onpointerup=e=>{if(!dr)return;const d=dr;dr=null;if(d.m){if(e.timeStamp-d.t>80)vel=0;inerzia()}else if(d.c){ult=Date.now();prendi(d.c)}};ru.onpointercancel=()=>dr=null;ru.addEventListener('wheel',e=>{e.preventDefault();cancelAnimationFrame(raf);ang-=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*per*.6;disegna()},{passive:false});
  as.onclick=e=>{if(Date.now()-ult>400&&e.detail===0){const c=e.target.closest('.wc');if(c)prendi(c)}};
  as.addEventListener('focusin',e=>{const c=e.target.closest('.wc');let fv=false;try{fv=c&&c.matches(':focus-visible')}catch(_){}if(fv&&!dr){ang=-((+c.dataset.i)-(n-1)/2)*D;disegna()}});
  function prendi(w){if(fermo||w.dataset.p||sc.length>=NC)return;fermo=true;w.dataset.p=1;tic();const i=sc.length;sc.push(S.mazzo[+w.dataset.i]);
    const ds=$('#s'+i+' .vuoto').getBoundingClientRect(),o=w.getBoundingClientRect(),f=document.createElement('div');f.className='vola';
    f.style.cssText=`left:${o.left+(o.width-CW)/2}px;top:${o.top+(o.height-CH)/2}px;width:${CW}px;height:${CH}px`;w.style.display='none';document.body.appendChild(f);f.getBoundingClientRect();
    Object.assign(f.style,{left:ds.left+'px',top:ds.top+'px',width:ds.width+'px',height:ds.height+'px'});
    setTimeout(()=>{f.remove();if(io!==giro)return;$('#s'+i+' .vuoto').outerHTML='<span class="k" style="margin-top:6px"><i><s><img src="back.webp" alt="Carta scelta, coperta"></s></i></span>';fermo=false;dice();if(sc.length===NC){$('#iv').textContent=NC===1?'La tua carta':'Le tue carte';fermo=true;S.carte=sc;S.id=0;S.girate=sc.map(()=>0);setTimeout(()=>{if(io===giro)vai('lettura')},650)}},580)}
  $('#ca').onclick=()=>{const l=W.filter(w=>!w.dataset.p&&w.style.visibility!=='hidden');prendi(l[rnd(l.length)])}}

function lettura(){const io=giro,R=reading(S.carte,S.tema,P.g,S),NC=S.carte.length,TIT=NC===1?'La tua carta':'Le tue carte',cr=S.tipo==='croce',av=avviso(S.q),gia=S.girate.every(Boolean);
  V.innerHTML=`<div class="pad"><h2 id="ti" style="font-size:28px;text-align:center">${gia?TIT:NC===1?'Tocca la carta per girarla':'Tocca le carte per girarle'}</h2>
  <div class="tre n${NC}">${S.carte.map((d,i)=>`<div class="q${i}"><span class="c${i%3}">${cr?i+1:esc(R.carte[i].pos)}</span><button style="width:100%" data-c="${i}" aria-label="${S.girate[i]?esc(R.carte[i].nome):'Gira la carta: '+esc(R.carte[i].pos)}">${K(d,S.girate[i])}</button>${cr?'':`<em id="n${i}">${S.girate[i]?nome(R.carte[i]):''}</em>`}</div>`).join('')}</div>
  <div id="corpo"></div></div>`;
  function nome(c){return esc(c.nome)+(c.r?'<br><span class="mut" style="font-size:14px">rovesciata</span>':'')}
  $('.tre').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;const i=+b.dataset.c;if(S.girate[i])return dettaglio(S.carte[i].id,S.carte[i].r);gira(i)};
  function gira(i){if(S.girate[i])return;S.girate[i]=1;tic();const b=$(`[data-c="${i}"]`);$('.k',b).classList.add('su');b.setAttribute('aria-label',R.carte[i].nome+(R.carte[i].r?', rovesciata':'')+'. Apri i dettagli');
    setTimeout(()=>{const e=$('#n'+i);if(io===giro&&e)e.innerHTML=nome(R.carte[i])},380);if(S.girate.every(Boolean)){const g=$('#gt');if(g)g.disabled=true;setTimeout(()=>{if(io===giro){$('#ti').textContent=TIT;corpo()}},900)}}
  if(gia)corpo();else{$('#corpo').innerHTML='<button class="btn o" id="gt">'+(NC===1?'Girala':'Girale tutte')+'</button>';$('#gt').onclick=()=>S.carte.forEach((_,i)=>setTimeout(()=>{if(io===giro)gira(i)},i*(NC>5?220:420)))}
  function corpo(){
    if(!S.id){S.id=Date.now();S.nota='';const L=mem.get('diario',[]);L.unshift({t:S.id,q:S.q,tema:S.tema,c:S.carte,tipo:S.tipo,A:S.A,B:S.B});if(!mem.set('diario',L.slice(0,300)))toast('Non riesco a salvare nel diario: memoria piena.')}
    const T=testo(R,S.q);
    $('#corpo').innerHTML=`<div class="let">${S.q?`<p class="mut" style="text-align:center;overflow-wrap:anywhere">${esc(S.q)}</p>`:''}
    ${av?`<p class="avv">${av==='salute'?'Per la salute le carte non possono dare risposte. Prendi questa lettura come uno spunto e parla con il tuo medico.':'Per soldi e questioni legali le carte non bastano. Prendi questa lettura come uno spunto e chiedi a un professionista.'}</p>`:''}
    <div style="display:grid;gap:12px"><h2>${esc(R.titolo)}</h2><p class="big">${R.intro}</p></div>
    ${R.carte.map((c,i)=>`<article class="cap"><button data-d="${i}" aria-label="Apri ${esc(c.nome)}">${K(c,true)}</button><div style="align-self:center"><span class="pos c${i%3}">${cr?i+1+'. ':''}${esc(c.pos)}</span><h3>${esc(c.nome)}${c.r?' rovesciata':''}</h3><p class="mut">${c.chiavi}</p></div><div class="t"><p>${c.testo}</p>${c.tema?`<p>${c.tema}</p>`:''}</div></article>`).join('')}
    ${R.fili.length||R.note.length?`<div style="display:grid;gap:10px">${NC>1?'<h2 style="font-size:28px">Il filo tra le carte</h2>':''}${R.fili.concat(R.note).map(x=>`<p style="font-size:19px">${esc(x)}</p>`).join('')}</div>`:''}
    <div class="cons"><h3>Il consiglio</h3>${R.consiglio.map(x=>`<p><strong>${x[0]}</strong><br>${x[1]}</p>`).join('')}</div>
    <p class="dom">${R.domanda}</p>
    <div style="display:grid;gap:8px"><label class="lab" for="no">La tua nota</label><textarea id="no" maxlength="2000" placeholder="Che cosa ti ha colpito?">${esc(S.nota||'')}</textarea></div>
    <div style="display:grid;gap:10px"><div class="duo"><button class="btn o" id="as2">Ascolta</button><button class="btn o" id="co">Condividi</button></div>
    <button class="btn o" id="ai">Approfondisci con la tua AI</button><p class="mut">Prepara il testo da incollare in ChatGPT, Claude o Gemini.</p>
    <button class="btn" id="nu">Nuova stesa</button></div></div>`;
    $('#corpo').onclick=e=>{const b=e.target.closest('[data-d]');if(b){const d=S.carte[+b.dataset.d];dettaglio(d.id,d.r)}};
    $('#no').onchange=$('#no').onblur=()=>{S.nota=$('#no').value.trim();const L=mem.get('diario',[]),x=L.find(y=>y.t===S.id);if(x){x.n=S.nota;mem.set('diario',L)}};
    $('#as2').onclick=()=>{if(window.parla)return zitto(),vocestato(false);if(!N)return toast('La lettura a voce funziona nell\'app Android.');const r=N.parla(T);if(r==='no')toast('Questo browser non ha una voce italiana.');else if(r==='attendi')toast('Preparo la voce, riprova tra un attimo.');else vocestato(true)};
    $('#co').onclick=()=>condividi(T+'\n\nLetta con Settantotto');$('#ai').onclick=()=>N.ai(richiestaAI(R,S.q,S.tema));
    $('#nu').onclick=()=>{S=nuova();vai('home')}}}
window.vocestato=on=>{window.parla=on;const b=$('#as2');if(b)b.textContent=on?'Ferma la voce':'Ascolta'};
function condividi(t){if(N)return N.condividi(t);navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>toast('Testo copiato'),()=>toast('Copia non riuscita'))}

function dettaglio(id,r){const c=BY[id],g=x=>gen(x,P.g);r=!!r;const f=foglio(c.n,'');f.classList.add('det');const p=$('.pad',f);
  const fai=()=>{const k=r?'r':'u';p.innerHTML=`${K({id,r},true)}<div class="chips" style="justify-content:center"><button data-r="0" aria-pressed="${!r}">Diritta</button><button data-r="1" aria-pressed="${r}">Rovesciata</button></div>
  <p class="big" style="text-align:center;color:var(--sky)">${r?c.kr:c.ku}</p><p>${c.d}</p>
  <dl>${POS.map((q,i)=>`<div><dt class="c${i}">${q}</dt><dd>${g(c[k+i])}</dd></div>`).join('')}<div><dt>Amore</dt><dd>${g(c['a'+k])}</dd></div><div><dt>Lavoro e denaro</dt><dd>${g(c['l'+k])}</dd></div><div><dt>Crescita personale</dt><dd>${g(c['t'+k])}</dd></div><div><dt>Consiglio</dt><dd>${g(c['c'+k])}</dd></div></dl><p class="dom">${g(c.q)}</p>`;
  $('.chips',p).onclick=e=>{const b=e.target.closest('button');if(b){r=b.dataset.r==='1';tic();fai()}}};fai()}

function oggi(){const io=giro;let o=mem.get('oggi',null);if(!o||o.g!==giorno()){const x=shuffled(P.rov)[0];o={g:giorno(),id:x.id,r:x.r,su:false};mem.set('oggi',o)}
  const c=BY[o.id],k=o.r?'r':'u',g=x=>gen(x,P.g);
  const testo=()=>`<div class="let" style="text-align:center"><div style="display:grid;gap:4px"><h2>${esc(c.n)}${o.r?' rovesciata':''}</h2><p class="mut">${o.r?c.kr:c.ku}</p></div><p class="big">${g(c[k+1])}</p><div class="cons" style="text-align:left"><h3>Per oggi</h3><p>${g(c['c'+k])}</p></div><p class="dom">${g(c.q)}</p></div>`;
  V.innerHTML=`<div class="pad"><h1 style="font-size:32px;text-align:center">La carta di oggi</h1><button id="og" class="tre" style="display:block;width:min(56%,230px);margin:0 auto" aria-label="${o.su?esc(c.n):'Gira la carta di oggi'}">${K(o,o.su)}</button><div id="ot">${o.su?testo():'<p class="mut" style="text-align:center">Una carta al giorno. Toccala per girarla.</p>'}</div></div>`;
  $('#og').onclick=()=>{if(o.su)return dettaglio(o.id,o.r);o.su=true;mem.set('oggi',o);tic();$('#og .k').classList.add('su');$('#og').setAttribute('aria-label',c.n);setTimeout(()=>{if(io===giro)$('#ot').innerHTML=testo()},700)}}

let filtro='M';
function mazzo(){V.innerHTML=`<div class="pad"><h1 style="font-size:32px">Le 78 carte</h1><div class="chips" id="fi">${Object.keys(EL).map(k=>`<button data-k="${k}" aria-pressed="${k===filtro}">${EL[k]}</button>`).join('')}</div>
  <p class="mut">${{M:'Le ventidue tappe del viaggio, dal Matto al Mondo.',B:'Fuoco: azione, creatività, passione.',C:'Acqua: emozioni, affetti, intuito.',S:'Aria: pensieri, parole, decisioni.',D:'Terra: lavoro, denaro, corpo, casa.'}[filtro]}</p>
  <div class="gri">${DECK.filter(c=>c.id[0]===filtro).map(c=>`<button data-id="${c.id}">${K({id:c.id},true)}<span>${filtro==='M'?esc(c.n):RANK[rank(c)]}</span></button>`).join('')}</div></div>`;
  $('#fi').onclick=e=>{const b=e.target.closest('button');if(b){filtro=b.dataset.k;mazzo()}};$('.gri').onclick=e=>{const b=e.target.closest('[data-id]');if(b)dettaglio(b.dataset.id,false)}}

function diario(){const L=mem.get('diario',[]);
  V.innerHTML=`<div class="pad"><h1 style="font-size:32px">Diario</h1>${L.length?`<div>${L.map((x,i)=>`<button class="voce" data-i="${i}"><span class="m">${x.c.slice(0,3).map(d=>K(d,true)).join('')}</span><span><strong>${esc(x.q||'Senza domanda')}</strong><span class="mut">${LETTURE[x.tipo||'tempo'].n}<br>${data(x.t)}</span>${x.n?`<br><span style="font-size:16px;overflow-wrap:anywhere">${esc(x.n.length>90?x.n.slice(0,90)+'…':x.n)}</span>`:''}</span></button>`).join('')}</div><button class="btn o" id="sv">Svuota il diario</button>`:`<p class="big">Qui ritrovi le tue stese, con le carte uscite e le tue note.</p><button class="btn" id="pr">Fai la prima stesa</button>`}</div>`;
  if(!L.length){$('#pr').onclick=()=>vai('home');return}
  $$('.voce').forEach(b=>b.onclick=()=>{const x=L[+b.dataset.i];S={q:x.q,tema:x.tema,toc:true,carte:x.c,id:x.t,nota:x.n||'',girate:x.c.map(()=>1),da:1,tipo:x.tipo||'tempo',A:x.A||'',B:x.B||''};vai('lettura')});
  let ok=false;$('#sv').onclick=()=>{if(ok){mem.set('diario',[]);diario();return}ok=true;$('#sv').textContent='Tocca ancora per cancellare tutto';setTimeout(()=>{ok=false;const b=$('#sv');if(b)b.textContent='Svuota il diario'},4000)}}

$('#nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.v==='home'&&stato==='lettura')S=nuova();vai(b.dataset.v)};
/* tasto Indietro di Android: true se l'app ha gestito il gesto */
window.indietro=()=>{const f=$$('.fo').pop();if(f){chiudi(f);return true}if(stato==='home')return false;if(stato==='lettura'){const d=S.da;S=nuova();vai(d?'diario':'home');return true}vai('home');return true};
vai('home');
