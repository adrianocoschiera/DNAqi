/* Motore di lettura: tutto sul telefono, nessuna rete. */
const BY={};DECK.forEach(c=>BY[c.id]=c);
const EL={M:'Arcani Maggiori',B:'Bastoni',C:'Coppe',S:'Spade',D:'Denari'};
const ELN={B:'Fuoco',C:'Acqua',S:'Aria',D:'Terra'};
const RANK=['','Asso','Due','Tre','Quattro','Cinque','Sei','Sette','Otto','Nove','Dieci','Fante','Cavaliere','Regina','Re'];
const POS=['Passato','Presente','Futuro'];
/* Letture. Ogni posizione: [nome, tipo di testo, usa il tema]. k = carta chiave */
const LETTURE={
 tempo:{n:'Passato, presente, futuro',d:'Da dove vieni, dove sei, dove vai.',p:[['Passato','p0',1],['Presente','p1',1],['Futuro','p2',1]],k:1,tema:1},
 una:{n:'Una carta',d:'Un messaggio diretto, o un sì e un no.',p:[['Il messaggio','p1',1]],k:0,tema:1},
 nodo:{n:'Situazione, ostacolo, consiglio',d:'Quando qualcosa è bloccato.',p:[['La situazione','p1',1],["L'ostacolo",'ost'],['Il consiglio','cons']],k:0,tema:1},
 amore:{n:'Voi due',d:'Tu, l\'altra persona, il legame.',p:[['Tu','tu'],["L'altra persona",'alt'],['Il legame','leg'],['Dove può andare','p2']],k:2},
 scelta:{n:'Due strade',d:'Per scegliere tra due possibilità.',p:[['Dove sei','p1'],['La prima strada','str'],['La seconda strada','str'],['Quello che non vedi','nas'],['Il consiglio','cons']],k:0},
 croce:{n:'Croce Celtica',d:'La lettura più completa.',p:[['Il cuore della questione','p1',1],['Quello che incrocia','ost'],['Le radici','p0'],['Il passato recente','rec'],['Quello che può emergere','pot'],['Il futuro prossimo','p2'],['Tu','tu'],['Intorno a te','amb'],['Speranze e timori','spe'],["L'esito",'p2',1]],k:0,tema:1}};
const suit=c=>c.id[0], rank=c=>c.id[0]==='M'?0:+c.id.slice(1), major=c=>c.id[0]==='M';
function rnd(n){const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n}
function mix(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function shuffled(rev){return mix(DECK.map(c=>c.id)).map(id=>({id,r:rev?rnd(2)===1:false}))}
/* @ = desinenza secondo come la persona vuole essere chiamata */
const gen=(s,g)=>s.replace(/@/g,g==='f'?'a':'o');
/* "Il Matto" -> "dal Matto", "La Stella" -> "alla Stella", "Asso di Coppe" -> "all'Asso di Coppe" */
function art(c){let n=c.n,a;
  if(major(c)){let m=n.match(/^(Il|La|Gli|L')\s?(.+)$/);a=m[1].toLowerCase();n=m[2]}
  else a=/^[AO]/.test(n)?"l'":/^Regina/.test(n)?'la':'il';
  const P={da:{il:'dal ',la:'dalla ',gli:'dagli ',"l'":"dall'"},a:{il:'al ',la:'alla ',gli:'agli ',"l'":"all'"},di:{il:'del ',la:'della ',gli:'degli ',"l'":"dell'"},'':{il:'il ',la:'la ',gli:'gli ',"l'":"l'"}};
  return p=>P[p||''][a]+n}
const cap=s=>s[0].toUpperCase()+s.slice(1);

const ARC={
 chiara:["Le tre carte vanno d'accordo tra loro. Quello che hai costruito regge, e il momento ti accompagna: il compito, qui, è non dare tutto per scontato.",
  "È una lettura luminosa dall'inizio alla fine. Non promette che sarà tutto facile, ma dice che stai camminando nella direzione giusta."],
 dura:["È una lettura esigente, senza scorciatoie. Le carte non annunciano una sventura: mettono in fila un nodo che si ripete, e un nodo riconosciuto si può sciogliere.",
  "Le tre carte insistono sullo stesso punto difficile. È un invito a non affrontarlo da sol@ e a cambiare una cosa, anche piccola, nel modo in cui lo guardi."],
 risale:["La lettura sale. Dietro c'è un tratto faticoso, davanti lo spazio si apre: quello che ti è costato comincia a servirti.",
  "Il movimento è verso l'alto. Il peso maggiore sta nella prima carta e la luce nell'ultima, con il presente a fare da ponte."],
 attenzione:["La lettura parte bene e poi chiede prudenza. Il futuro qui è un avviso, non una condanna: mostra dove porta la strada se non correggi niente.",
  "C'è una buona base alle spalle e una curva davanti. Vederla adesso è un vantaggio, perché resta il tempo per rallentare."],
 valle:["Il presente è il punto più basso delle tre carte, e tutto intorno il terreno è migliore. Stai attraversando una valle: ne sei già uscit@ altre volte.",
  "Il nodo è adesso, stretto tra un prima e un dopo più larghi. Non prendere questo momento per l'intera storia."],
 vetta:["Il presente è la carta più forte. Hai in mano, ora, qualcosa che prima mancava: usalo mentre c'è, senza rimandare.",
  "L'energia si concentra nel momento attuale. Conta quello che fai oggi, più di quello che è stato e di quello che temi."],
 mista:["Le tre carte non spingono tutte dalla stessa parte. È il ritratto di una situazione viva, dove le tue scelte pesano più delle circostanze.",
  "La lettura è in equilibrio, con spinte e freni che si alternano. Nessuna carta decide per le altre: la direzione la dai tu."]};
function arc(t){const[p,n,f]=t;
  if(p>=1&&n>=1&&f>=1)return'chiara';if(p<0&&n<0&&f<0)return'dura';
  if(n<0&&p>n&&f>n&&p+f>=1)return'valle';
  if(n>0&&n>p&&n>f)return'vetta';
  if(f>=1&&f-p>=2)return'risale';if(f<=-1&&p-f>=2)return'attenzione';return'mista'}

const LINK={
 MM:["due Arcani Maggiori di seguito dicono che il passaggio è profondo e tocca chi sei, prima ancora di ciò che fai.","un tema grande passa il testimone a un altro tema grande: serve tempo, e merita rispetto."],
 Mm:["da un tema di fondo si scende nella vita di ogni giorno. Quello che hai capito va messo in pratica in cose piccole.","l'arcano maggiore indica la lezione, la carta minore mostra dove applicarla, in concreto."],
 mM:["da una faccenda quotidiana si arriva a una questione più grande. Non è solo un episodio: ti sta insegnando qualcosa.","un fatto pratico apre una porta importante. Vale la pena prenderlo sul serio."],
 BB:["il Fuoco chiama altro Fuoco. L'energia non manca, va incanalata prima che bruci in fretta.","stessa fiamma, passo dopo passo: la voglia di agire resta il motore."],
 CC:["l'Acqua continua a scorrere. Il filo sono i sentimenti, ed è lì che va cercata la risposta.","da un'emozione a un'altra: la questione è di cuore, anche quando si presenta come pratica."],
 SS:["l'Aria segue l'Aria. La testa lavora senza sosta, e una pausa farebbe più luce di un altro ragionamento.","un pensiero ne chiama un altro. Le parole, dette bene, sono la chiave del passaggio."],
 DD:["la Terra poggia sulla Terra. Si procede con lentezza e concretezza, un mattone alla volta.","dalle basi al costruito: contano tempo, soldi, corpo, abitudini."],
 BC:["Fuoco e Acqua si scontrano. Voler agire e voler sentire tirano in due direzioni, e serve un passo che rispetti entrambe.","tra slancio ed emozione c'è vapore: prima di muoverti, chiediti che cosa provi."],
 BS:["l'Aria alimenta il Fuoco. Un'idea chiara dà forza all'azione, e l'azione conferma l'idea.","pensiero e slancio si aiutano. È un buon passaggio per decidere e partire."],
 BD:["il Fuoco incontra la Terra. L'entusiasmo deve accettare i tempi delle cose, e le cose hanno bisogno di un po' di entusiasmo.","slancio e concretezza si misurano: un progetto diventa vero quando ha una data."],
 CS:["l'Acqua incontra l'Aria. Quello che senti chiede di essere detto, con parole che non feriscano.","cuore e testa si parlano: ascoltali tutti e due prima di concludere."],
 CD:["l'Acqua nutre la Terra. Gli affetti diventano gesti, casa, cose che durano.","sentimenti e concretezza si danno una mano: è un terreno fertile."],
 SD:["l'Aria e la Terra faticano a capirsi. Il piano è chiaro sulla carta, e ora va provato con i mezzi che hai.","dal ragionamento ai fatti: una verifica pratica vale più di altre ipotesi."]};
const lk=(a,b)=>{const x=suit(a),y=suit(b);if(x==='M'&&y==='M')return'MM';if(x==='M')return'Mm';if(y==='M')return'mM';return LINK[x+y]?x+y:y+x};

const NUM={1:"Gli Assi parlano di inizi: c'è più di una porta che si apre.",2:"I Due parlano di scelte e di legami: qualcosa va deciso, o condiviso.",3:"I Tre parlano di crescita: ciò che era un'idea sta prendendo corpo, insieme ad altri.",
 4:"I Quattro parlano di stabilità: consolida prima di muoverti ancora.",5:"I Cinque parlano di prove: c'è un attrito da attraversare, e dopo si riparte con più esperienza.",6:"I Sei parlano di equilibrio ritrovato: aiuto, ritorni, acque più calme.",
 7:"I Sette parlano di verifica: fermati a valutare prima di proseguire.",8:"Gli Otto parlano di movimento e di impegno: le cose cambiano ritmo.",9:"I Nove parlano di quasi arrivo: manca l'ultimo tratto, quello che chiede più costanza.",10:"I Dieci parlano di fine ciclo: qualcosa è pieno, e chiede un nuovo inizio.",
 11:"I Fanti portano notizie e curiosità: resta con gli occhi aperti.",12:"I Cavalieri portano movimento: qualcuno, o qualcosa, sta arrivando.",13:"Le Regine portano cura e lucidità: ascolta chi sa capire.",14:"I Re portano decisione ed esperienza: è tempo di prendere posizione."};
const DOM={B:"Tre carte di Bastoni: è una questione di energia e iniziativa. Il rischio è correre troppo.",C:"Tre carte di Coppe: è una questione di cuore, qualunque forma abbia la domanda.",S:"Tre carte di Spade: è una questione di pensieri e parole. Cerca un po' di riposo dalla testa.",D:"Tre carte di Denari: è una questione concreta. Tempo, lavoro, corpo e casa contano più delle ipotesi."};
const PAIR=[
 ['M16','M17',"La Torre e la Stella insieme sono una delle coppie più belle del mazzo: dopo il crollo, il cielo aperto."],
 ['M18','M19',"Luna e Sole nella stessa stesa: ciò che era confuso e ciò che è chiaro si stanno dando il cambio."],
 ['M0','M21',"Il Matto e il Mondo aprono e chiudono il viaggio degli Arcani: una fine e un inizio si toccano."],
 ['M13','M20',"La Morte e il Giudizio parlano di una vera rinascita: si chiude un capitolo e si risponde a una chiamata."],
 ['M6','M15',"Gli Amanti e il Diavolo mettono a confronto un legame scelto e un legame che trattiene. Chiediti in quale ti trovi."],
 ['M2','M5',"La Papessa e il Papa: la voce interiore e quella della tradizione. Ascoltale entrambe, poi scegli."],
 ['M3','M4',"L'Imperatrice e l'Imperatore insieme uniscono cura e struttura: è una base molto solida."],
 ['M9','M19',"L'Eremita e il Sole: dalla lanterna alla luce piena, ciò che hai capito da sol@ può essere condiviso."],
 ['M1','M0',"Il Matto e il Mago: la voglia di partire ha trovato gli strumenti."],
 ['M12','M7',"L'Appeso e il Carro chiedono cose opposte, fermarsi e avanzare. Il segreto è nell'ordine in cui le fai."],
 ['M8','M15',"La Forza e il Diavolo: hai la dolcezza e la fermezza che servono per allentare quella catena."],
 ['M14','M16',"La Temperanza e la Torre: la scossa c'è, e c'è anche la pazienza per rimettere insieme i pezzi."],
 ['C2','M6',"Il Due di Coppe e gli Amanti insieme rafforzano molto il tema dell'incontro alla pari."],
 ['S3','C5',"Tre di Spade e Cinque di Coppe insieme parlano di un dispiacere che ha bisogno di tempo e di qualcuno accanto."],
 ['S9','M18',"Nove di Spade e Luna: la paura si nutre del buio. Accendi una luce, parlane con qualcuno."],
 ['S10','M19',"Dieci di Spade e Sole: la notte più scura è già finita."]];

function notes(cs,dr){const out=[],ids=cs.map(c=>c.id);
  PAIR.forEach(p=>{if(ids.includes(p[0])&&ids.includes(p[1]))out.push(p[2])});
  const m=cs.filter(major).length,rv=dr.filter(d=>d.r).length;
  if(m===3)out.push("Tre Arcani Maggiori su tre: è un momento che conta, di quelli che si ricordano. Dagli il tempo che merita.");
  const s=suit(cs[0]);if(s!=='M'&&cs.every(c=>suit(c)===s))out.push(DOM[s]);
  const cnt={};cs.forEach(c=>{if(!major(c))cnt[rank(c)]=(cnt[rank(c)]||0)+1});
  Object.keys(cnt).forEach(k=>{if(cnt[k]>1)out.push((cnt[k]===3?'Lo stesso numero tre volte. ':'Lo stesso numero torna due volte. ')+NUM[k])});
  if(rv===3)out.push("Tutte e tre le carte sono rovesciate: l'energia è trattenuta, o rivolta verso l'interno. Il lavoro da fare è dentro, prima che fuori.");
  const rk=cs.map(rank);if(!m&&rk[1]===rk[0]+1&&rk[2]===rk[1]+1)out.push("I numeri salgono in ordine: le cose stanno procedendo un gradino alla volta, come devono.");
  if(cs.filter(c=>rank(c)>10).length>=2)out.push("Le figure di corte sono più d'una: altre persone hanno un ruolo in questa storia, oppure sono lati diversi di te.");
  if(m===2)out.push("Due Arcani Maggiori su tre: sotto la domanda che hai fatto ce n'è una più grande.");
  if(m===0)out.push("Nessun Arcano Maggiore: la questione si gioca nelle scelte di ogni giorno, ed è in buona parte nelle tue mani.");
  if(!out.length&&rv===0)out.push("Nessuna carta rovesciata: ciò che vedi è espresso in modo aperto, senza troppi freni.");
  return out.slice(0,3)}


/* Testo di una carta secondo il ruolo della posizione */
function voce(tipo,c,d){const k=d.r?'r':'u',kw=d.r?c.kr:c.ku,t=c.t[d.r?1:0];
  if(tipo[0]==='p'&&tipo!=='pot')return c[k+tipo[1]];
  switch(tipo){
   case'rec':return'È qualcosa di vicino, di cui senti ancora l\'eco. '+c[k+0];
   case'ost':return t>0?'È una carta favorevole in un posto scomodo: la sua forza c\'è, ma ora è troppa, oppure non riesci a usarla. Il rischio si chiama così: '+c.kr+'. '+c.r1:'Quello che frena ha un nome: '+kw+'. '+c[k+1];
   case'cons':return'Porta l\'attenzione su questo: '+kw+'. '+c['t'+k];
   case'tu':return'In questa storia porti con te '+kw+'. '+c['t'+k];
   case'alt':return'L\'altra persona arriva in questo rapporto con '+kw+'. L\'immagine che la racconta: '+c.d[0].toLowerCase()+c.d.slice(1);
   case'leg':return'Tra voi, adesso, si muove questo: '+kw+'. '+c['a'+k];
   case'str':return'Prendendo questa strada incontri '+kw+'. '+c[k+2];
   case'nas':return'Sotto la superficie c\'è altro: '+kw+'. '+c['t'+k];
   case'pot':return'Se lo coltivi, può venire alla luce questo: '+c.ku+'. '+c.tu;
   case'amb':return'Le persone e le circostanze intorno a te portano '+kw+'. '+(t<0?'Tienine conto, senza farti carico di tutto.':t>0?'È un appoggio: usalo.':'Osserva ancora un po\' prima di fidarti.');
   case'spe':return'Qui speranza e timore si toccano. Da una parte '+c.ku+', dall\'altra '+c.kr+'. La carta è '+(d.r?'rovesciata: adesso parla più forte il timore.':'diritta: adesso parla più forte la speranza.')}}
const TONO={su:["Nel complesso è una lettura favorevole. Le carte ti incoraggiano, e ti chiedono di fare la tua parte.","La stesa ha il vento a favore. Non toglie le difficoltà, ma dice che hai di che affrontarle."],
 giu:["È una lettura che chiede attenzione. Non annuncia sventure: indica con precisione dove il peso è maggiore, e quindi da dove cominciare.","Le carte mostrano un tratto in salita. Prendilo un pezzo alla volta e non portarlo da sol@."],
 pari:["Spinte e freni si bilanciano. La situazione è aperta, e quello che farai conterà più di quello che è già successo.","La lettura ha luci e ombre in parti simili. Nessuna carta decide per te: mostrano il terreno, la strada la scegli tu."]};
const UNA={su:"La carta ha una luce chiara. Quello che indica è a portata di mano.",giu:"La carta chiede di guardare un punto scomodo. Farlo adesso ti toglie un peso dopo.",pari:"La carta non si schiera. Ti invita a osservare meglio prima di decidere."};
function noteN(cs,dr){const n=cs.length,out=[],ids=cs.map(c=>c.id),m=cs.filter(major).length,rv=dr.filter(d=>d.r).length;
  PAIR.forEach(p=>{if(out.length<1&&ids.includes(p[0])&&ids.includes(p[1]))out.push(p[2])});
  if(m*2>=n+1)out.push('Gli Arcani Maggiori sono '+m+' su '+n+': i temi in gioco sono importanti, più grandi del singolo episodio.');else if(!m)out.push('Nessun Arcano Maggiore: la questione si gioca nelle scelte di ogni giorno, ed è in buona parte nelle tue mani.');
  const e={};cs.forEach(c=>{if(!major(c))e[suit(c)]=(e[suit(c)]||0)+1});const t=Object.entries(e).sort((a,b)=>b[1]-a[1])[0];
  if(t&&t[1]*2>=n)out.push('Prevalgono le carte di '+EL[t[0]]+': '+{B:'è una questione di energia e iniziativa.',C:'è una questione di cuore, qualunque forma abbia la domanda.',S:'è una questione di pensieri e parole.',D:'è una questione concreta, di tempo, lavoro, corpo e casa.'}[t[0]]);
  const q={};cs.forEach(c=>{if(!major(c))q[rank(c)]=(q[rank(c)]||0)+1});const w=Object.entries(q).filter(x=>x[1]>1).sort((a,b)=>b[1]-a[1])[0];if(w)out.push('Lo stesso numero torna '+(w[1]===2?'due':w[1]===3?'tre':'quattro')+' volte. '+NUM[w[0]]);
  if(rv*3>=n*2)out.push('Molte carte sono rovesciate: l\'energia è trattenuta, o rivolta verso l\'interno. Il lavoro da fare è dentro, prima che fuori.');
  return out.slice(0,3)}
const minu=s=>s[0].toLowerCase()+s.slice(1);

/* dr = [{id,r}...], tema = '', 'a', 'l', 't', o = {tipo, q, A, B} */
function reading(dr,tema,g,o){o=o||{};const tipo=o.tipo||'tempo',L=LETTURE[tipo];
  const cs=dr.map(d=>BY[d.id]),k=d=>d.r?'r':'u',t=dr.map((d,i)=>cs[i].t[d.r?1:0]),n=dr.length,G=s=>gen(s,g);
  const v=dr.reduce((s,d)=>s+[...d.id].reduce((a,c)=>a*31+c.charCodeAt(0),7)+(d.r?1:0),0)%2;
  if(!L.tema)tema='';
  const nomi=L.p.map((p,i)=>tipo==='scelta'&&i===1&&o.A?o.A:tipo==='scelta'&&i===2&&o.B?o.B:p[0]);
  const R={tipo,carte:dr.map((d,i)=>({pos:nomi[i],id:d.id,r:d.r,nome:cs[i].n,chiavi:d.r?cs[i].kr:cs[i].ku,testo:G(voce(L.p[i][1],cs[i],d)),tema:tema&&L.p[i][2]?G(cs[i][tema+k(d)]):''})),fili:[],note:[]};
  const med=t.reduce((a,b)=>a+b,0)/n,tn=med>=.6?'su':med<=-.5?'giu':'pari',link=(a,b)=>LINK[lk(cs[a],cs[b])][v];
  const cq=i=>G(cs[i]['c'+k(dr[i])]);R.domanda=G(cs[L.k].q);
  R.titolo=n===1?cs[0].n:tipo==='scelta'?'Tra '+art(cs[1])()+' e '+art(cs[2])():cap(art(cs[0])('da'))+' '+art(cs[n-1])('a');
  if(tipo==='tempo'){const a=arc(t),k1=lk(cs[0],cs[1]),k2=lk(cs[1],cs[2]);R.arco=a;R.intro=G(ARC[a][v]);
    R.fili=["Tra passato e presente, "+LINK[k1][v],"Tra presente e futuro, "+LINK[k2][k1===k2?1-v:v]];R.note=notes(cs,dr).map(G);R.consiglio=[['Adesso',cq(1)],['Più avanti',cq(2)]];return R}
  R.arco=tn;
  if(n===1){R.intro=UNA[t[0]>0?'su':t[0]<0?'giu':'pari'];R.consiglio=[['Adesso',cq(0)]];const q=(o.q||'').trim();
    if(q&&!avviso(q)&&!/^(e |ma |a |in |con |di |da |per )?(come|cosa|che|chi|dove|quando|quale|quali|qual|perch|quant)/i.test(q))R.note=[t[0]>0?'Se cerchi un sì o un no, la carta tende al sì.':t[0]<0?'Se cerchi un sì o un no, la carta tende al no, o a un «non così».':'Se cerchi un sì o un no, la carta non si sbilancia: manca ancora un elemento.'];return R}
  R.intro=G(TONO[tn][v]);R.note=noteN(cs,dr).map(G);
  if(tipo==='nodo'){R.fili=['Tra la situazione e il consiglio, '+link(0,2)];R.consiglio=[['Da fare',cq(2)]]}
  if(tipo==='amore'){R.fili=['Tra te e l\'altra persona, '+link(0,1),'Le carte raccontano il rapporto visto da te. Quello che prova l\'altra persona lo può dire solo lei: chiederglielo vale più di qualunque stesa.'];R.consiglio=[['Adesso',cq(2)],['Più avanti',cq(3)]]}
  if(tipo==='scelta'){const x=t[1]-t[2],A=o.A?'«'+o.A+'»':'la prima strada',B=o.B?'«'+o.B+'»':'la seconda strada';
    R.fili=[x===0?'Le due strade si equivalgono nelle carte. La differenza la fa ciò che conta di più per te.':'Nelle carte '+(x>0?A:B)+' appare più scorrevole, mentre '+(x>0?B:A)+' chiede di più. Più facile non vuol dire più giusta: guarda quale delle due ti somiglia.'];R.consiglio=[['Prima di scegliere',cq(4)]]}
  if(tipo==='croce'){R.fili=['Tra il cuore della questione e l\'esito, '+link(0,9),'Tra le radici e il futuro prossimo, '+link(2,5)];R.consiglio=[['Adesso',cq(0)],['Più avanti',cq(9)]]}
  return R}

function temaDa(q){q=q.toLowerCase();
  if(/\bamor|amat|\bex\b|fidanzat|marito|moglie|compagn[oa]\b|relazion|innamor|matrimon|\bcoppia|gelos|tradi(ment|t|sc)|sposar|\blei mi\b|\blui mi\b/.test(q))return'a';
  if(/lavor|colleg|\bcapo\b|ufficio|stipendi|soldi|denaro|esam[ei]|concors|progett|colloqui|aziend|carrier|promozion|studi[oa]|universit|affar/.test(q))return'l';
  if(/chi sono|me stess|crescer|cambiare vita|paur[ae]|autostima|serenit|felic/.test(q))return't';return''}
function avviso(q){q=q.toLowerCase();
  if(/suicid|uccidermi|ammazzarmi|farla finita|togliermi la vita|farmi (del )?male|voglio morire|vorrei morire|non voglio (più )?vivere/.test(q))return'crisi';
  if(/tumor|cancro|malatti|malat[oa]\b|diagnos|gravidanz|incinta|terapi[ae]|operazion|guarir|\bmorir|\bmorte\b|medicin|farmac|sintom|ricover/.test(q))return'salute';
  if(/invest|(in|la) borsa\b|cript|crypto|bitcoin|scommess|\blotto\b|gratta|tribunal|avvocat|\bprocesso\b|denunci|causa legale/.test(q))return'soldi';return''}

function testo(R,q){let s='';if(q)s+='Domanda: '+q+'\n\n';s+=R.titolo+'\n'+R.intro+'\n\n';
  R.carte.forEach(c=>{s+=c.pos.toUpperCase()+': '+c.nome+(c.r?' (rovesciata)':'')+'\n'+c.testo+(c.tema?' '+c.tema:'')+'\n\n'});
  s+=(R.fili.length||R.note.length?(R.carte.length>1?'IL FILO':'LA RISPOSTA')+'\n'+R.fili.concat(R.note).join(' ')+'\n\n':'')+'IL CONSIGLIO\n'+R.consiglio.map(x=>x[1]).join(' ')+'\n\nDA PORTARE CON TE\n'+R.domanda;return s}
function richiestaAI(R,q,tema){return'Aiutami a riflettere su questa stesa di tarocchi Rider-Waite: '+LETTURE[R.tipo].n+'.\n'+(q?'La mia domanda: "'+q+'"\n':'Non ho una domanda precisa.\n')+({a:'Ambito: amore.\n',l:'Ambito: lavoro e denaro.\n',t:'Ambito: crescita personale.\n'}[tema]||'')+
  R.carte.map(c=>'- '+c.pos+': '+c.nome+(c.r?' rovesciata':' diritta')).join('\n')+'\nInterpreta ogni carta nella sua posizione, '+(R.carte.length>1?'poi collega le carte tra loro ':'')+'e rispondi alla mia domanda. Usa i tarocchi come spunto di riflessione, senza previsioni certe e senza consigli medici, legali o finanziari. Chiudi con un consiglio pratico e fammi una domanda.'}
if(typeof module!=='undefined')module.exports={};
