/* ================= TAP THE BEAT (25 Dec 2026) =================
   #play.beat and #play.beat.<poem>: a few lines cut into syllables (src/content/beats.js). Tap the ones you would lean on,
   hear the pattern as soft knocks, then see what the beat is doing. The sound is made in the browser and only ever plays
   when it is asked for. State: V.bt[poem] {on, done}. Saved: U.notes.beat.<poem>, the pupil's own sentence. */
Object.assign(SPOT,{beat:`<path class="b" d="M22 40C22 28 98 28 98 40V70C98 84 22 84 22 70ZM22 40C22 52 98 52 98 40"/><path class="b" d="M30 49L42 78M48 51L54 80M72 51L66 80M90 49L78 78"/><path class="r" d="M44 34L14 8M78 34L108 6"/><path class="r" d="M12 4a5 5 0 1 0 .1 0M110 2a5 5 0 1 0 .1 0"/>`});
Object.assign(SPOT_WASH,{beat:`<path class="wb" d="M24 44C40 54 82 54 100 44V74C98 86 26 86 24 74Z"/><path class="wy" d="M24 42C24 30 100 30 100 42C100 54 24 54 24 42Z"/>`});
V.bt=V.bt||{};
/* the syllables of an item: {t text, s 0 weak · 1 either · 2 strong, w starts a word, l line, n number} */
const btSyl=(()=>{const M={};return B=>M[B.p]||(M[B.p]=(()=>{let n=0;return [[B.l,B.t],[B.l2,B.t2]].filter(x=>x[1]).flatMap(([l,T],g)=>T.map((t,i)=>({l:l+i,g,s:t.split(" ").flatMap((w,j)=>w.split("|").map((x,k)=>({t:x.replace(/[\^~]/g,""),s:/\^/.test(x)?2:/~/.test(x)?1:0,w:j,n:n++,quiet:!/[a-z]/i.test(x)})))})))})())})();
const btSt=p=>V.bt[p]||(V.bt[p]={on:[],done:false});
function btView(b){const at=Math.max(0,BEATS.findIndex(x=>x.p===b)),B=BEATS[at],p=POEM(B.p),Z=btSt(B.p),L=btSyl(B),nx=BEATS[(at+1)%BEATS.length],all=L.flatMap(x=>x.s).filter(x=>!x.quiet);
  const hit=all.filter(x=>x.s===2&&Z.on.includes(x.n)).length,strong=all.filter(x=>x.s===2).length,over=all.filter(x=>!x.s&&Z.on.includes(x.n)).length;
  const row=x=>`<div class="bt-l"><span class="bt-n">${x.l}</span><div>${x.s.map((y,i,A)=>(i&&A[i-1].w===y.w?"":'<span class="bt-wd">')+(y.quiet?`<i class="bt-q">${esc(y.t)}</i>`:`<button type="button" class="bt-s${Z.done?(y.s===2?" st":y.s===1?" ei":""):""}" data-act="btTap" data-n="${y.n}" aria-pressed="${Z.on.includes(y.n)}">${esc(y.t)}</button>`)+(A[i+1]&&A[i+1].w===y.w?"":"</span>")).join("")}</div></div>`;
  return `${shHead("Games · sound","Tap the beat","Say the lines aloud, slowly. Tap each part of a word that your voice leans on, then listen.")}
  <div class="bt-ps" role="group" aria-label="Choose a poem">${BEATS.map(x=>`<button type="button" data-go="play.beat.${x.p}" ${x===B?'aria-current="true"':""}>${emb(x.p)}<span>${esc(POEM(x.p).title)}</span></button>`).join("")}</div>
  <div class="bt"><div class="bt-w"><p class="bt-a">${esc(B.ask)}</p>${L.map((x,i)=>(i&&x.g!==L[i-1].g?'<p class="bt-gap" aria-hidden="true">⁂</p>':"")+row(x)).join("")}
    <div class="row bt-go"><button type="button" class="btn" data-act="btPlay">${V.btOn?"Stop":"Hear the beat"}</button>${Z.done?`<button type="button" class="btn" data-act="btClear">Try it again</button>`:`<button type="button" class="btn pri" data-act="btShow">Show me one way to say it</button>`}</div></div>
   <div class="bt-r" id="sh-msg" tabindex="-1">${Z.done?`<p class="note">${Z.on.length?`You leaned on ${hit} of the ${strong} strongest${over?`, and on ${over} more that this reading passes over lightly`:""}. `:""}Dots mark the strong beats${all.some(x=>x.s===1)?"; an open dot could go either way":""}. Nobody says a poem in exactly the same way.</p>
     <h3 class="h3">What the beat is doing</h3><p>${esc(B.why)}</p><p class="bt-say" data-d="2"><i>In an essay:</i> ${esc(B.say)}</p><div>${ta("notes.beat."+B.p,"The rhythm here …, which suggests …",3,"Now say it your way, in one sentence")}</div><div class="row"><button type="button" class="btn pri" data-go="play.beat.${nx.p}">Next: ${esc(POEM(nx.p).title)}</button><button type="button" class="btn" data-go="poem.${B.p}">Open the poem</button></div>`
     :`${spot("beat")}<p class="note">There are no marks for naming a metre. The marks come from saying what the beat does to the meaning.</p>`}</div></div>
  <p class="note" style="margin-top:16px" data-d="2">‘Winter Swans’, ‘Climbing My Grandfather’ and ‘Letters from Yorkshire’ have no regular beat at all. That is a choice too: they sound closer to thinking, or talking.</p>`}
/* sound: a soft knock, higher and shorter for a weak syllable */
let btAC=null,btT=[];
function btKnock(s){try{const C=btAC,o=C.createOscillator(),g=C.createGain(),t=C.currentTime;o.type="triangle";o.frequency.setValueAtTime(s?210:420,t);o.frequency.exponentialRampToValueAtTime(s?90:300,t+.08);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(s?.5:.09,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+(s?.2:.07));o.connect(g).connect(C.destination);o.start(t);o.stop(t+.25)}catch(e){}}
function btStop(){btT.forEach(clearTimeout);btT=[];V.btOn=false;$$(".bt-s.now").forEach(x=>x.classList.remove("now"));const b=$('[data-act="btPlay"]');if(b)b.textContent="Hear the beat"}
ACT.btPlay=b=>{if(V.btOn)return btStop();const A=window.AudioContext||window.webkitAudioContext;try{btAC=btAC||(A?new A():null);btAC&&btAC.resume&&btAC.resume()}catch(e){}
  const B=BEATS.find(x=>x.p===btCur());V.btOn=true;b.textContent="Stop";let at=120;
  btSyl(B).forEach((L,i,A)=>{if(i&&L.g!==A[i-1].g)at+=700;L.s.filter(x=>!x.quiet).forEach(x=>{const len=x.s===2?400:270;btT.push(setTimeout(()=>{const s=$(`.bt-s[data-n="${x.n}"]`);if(!s)return btStop();if(btAC)btKnock(x.s===2);$$(".bt-s.now").forEach(y=>y.classList.remove("now"));s.classList.add("now");if(x.s===2&&!dQuiet()&&s.animate)s.animate([{transform:"translateY(0)"},{transform:"translateY(-9px)",offset:.3},{transform:"translateY(0)"}],{duration:340,easing:"ease-out"})},at));at+=len});at+=420});
  btT.push(setTimeout(btStop,at))};
ACT.btTap=b=>{const Z=btSt(btCur()),n=+b.dataset.n,i=Z.on.indexOf(n);i<0?Z.on.push(n):Z.on.splice(i,1);b.setAttribute("aria-pressed",String(i<0))};
const btCur=()=>(BEATS.find(x=>$(`[data-go="play.beat.${x.p}"][aria-current]`))||BEATS[0]).p;
ACT.btShow=()=>{btStop();btSt(btCur()).done=true;rerender();shFocus()};
ACT.btClear=()=>{btStop();V.bt[btCur()]=null;rerender();const x=$(".bt-s");x&&x.focus({preventScroll:true})};
window.addEventListener("hashchange",()=>{if(V.btOn)btStop()});
{const _v=shelfView;shelfView=(a,b)=>a==="beat"?btView(b):_v(a,b)}
