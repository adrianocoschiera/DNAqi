/* Versione web: fa nel browser quello che nell'app Android fa il telefono. */
(function(){
const css=document.createElement('style');css.textContent='@supports(height:100dvh){html,body{height:100dvh}}body{padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px)}.fo{padding-bottom:12px}a.btn{display:flex;align-items:center;justify-content:center;text-decoration:none}';document.head.appendChild(css);
const S=window.speechSynthesis,CIELO='#e5c33f',NOTTE='#10242b';let giro=0;
const voce=()=>{const v=S.getVoices();return v.find(x=>/^it/i.test(x.lang)&&x.localService)||v.find(x=>/^it/i.test(x.lang))};
if(S)S.getVoices();
const fine=()=>window.vocestato&&vocestato(false);
function copia(t){
  const vecchio=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;left:0;width:1px;height:1px;min-height:0;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok};
  return navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(t).then(()=>true,vecchio):Promise.resolve(vecchio())}
const esito=ok=>toast(ok?'Testo copiato':'Copia non riuscita');
window.Nativo={
  tic(){if(navigator.vibrate)navigator.vibrate(8)},
  barre(c){const k=c==='cielo'?CIELO:NOTTE;document.querySelector('meta[name=theme-color]').content=k;document.body.style.background='linear-gradient('+k+','+k+') 0 0/100% env(safe-area-inset-top,0px) no-repeat '+NOTTE},
  condividi(t){if(navigator.share&&matchMedia('(pointer:coarse)').matches)navigator.share({text:t}).catch(e=>{if(e.name!=='AbortError')copia(t).then(esito)});else copia(t).then(esito)},
  ai(t){const f=foglio('Approfondisci con la tua AI','<p>Scegli la tua chat: copio domanda e carte e la apro in una nuova scheda. Lì incolla il testo e invia.</p><div style="display:grid;gap:10px">'+
      [['ChatGPT','https://chatgpt.com/'],['Claude','https://claude.ai/new'],['Gemini','https://gemini.google.com/app']].map(x=>'<a class="btn o" target="_blank" rel="noopener" href="'+x[1]+'">'+x[0]+'</a>').join('')+'<button class="btn" id="cp">Copia solo il testo</button></div><label class="lab" for="tx">Il testo da incollare</label><textarea id="tx" readonly rows="9"></textarea>');
    f.querySelector('#tx').value=t;f.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>copia(t).then(esito)));f.querySelector('#cp').onclick=()=>copia(t).then(esito)},
  parla(t){if(!S)return'no';const v=voce();if(!v)return S.getVoices().length?'no':'attendi';
    S.cancel();const io=++giro,P=t.replace(/\n+/g,'. ').replace(/\.\s*\./g,'.').match(/[^.!?]+[.!?»]*\s*/g)||[t];
    P.forEach((x,i)=>{const u=new SpeechSynthesisUtterance(x.trim());u.voice=v;u.lang=v.lang;u.rate=.96;if(i===P.length-1)u.onend=()=>io===giro&&fine();u.onerror=e=>{if(io===giro&&!/cancel|interrupt/.test(e.error))fine()};S.speak(u)});return'ok'},
  zitto(){giro++;if(S)S.cancel();fine()}};
addEventListener('pagehide',()=>S&&S.cancel());
/* tasto Indietro del browser */
let sent=false;const guardia=()=>{if(!sent){sent=true;history.pushState({s:1},'')}};
addEventListener('pointerup',guardia);addEventListener('keyup',guardia);
addEventListener('popstate',()=>{if(!sent)return;sent=false;if(window.indietro())guardia();else history.back()});
/* uso senza connessione */
if('serviceWorker'in navigator&&location.protocol==='https:'||'serviceWorker'in navigator&&/^(localhost|127\.)/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
