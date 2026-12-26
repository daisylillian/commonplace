/* ================= BY HEART (25 Dec 2026) =================
   #play.heart and #play.heart.<poem>-<moment>: one quotation at a time loses its words. Say it aloud, rub out some more, and in
   the end write it with nothing to help. Checked word for word by drCheck (features/drills.js). A line learnt here stays on
   the list for a fortnight, then asks to be said again. State: V.ht {k, step, t, r}. Saved: U.notes.heart["<poem>_<moment>"] = time. */
Object.assign(SPOT,{heart:`<path class="b" d="M8 24H58M8 40H40M8 56H28"/><path class="b" d="M66 24H76M84 24H90M48 40H52M60 40H64M36 56H39"/><path class="r" d="M58 62L84 36L108 58L84 82H76ZM70 50L94 72M50 82H112"/>`});
Object.assign(SPOT_WASH,{heart:`<path class="wr" d="M60 64L72 52L96 74L86 84H78Z"/><path class="wb" d="M72 52L86 38L110 60L96 74Z"/>`});
const HT_STEPS=4;
const htWords=q=>q.split(" ").filter(w=>/[a-z]/i.test(w)).length;
const htAll=p=>p.page.moments.filter(m=>{const n=htWords(m.q);return n>3&&n<18&&(S.show>1||m.must)});
const htSaved=()=>{const n=U.notes.heart;return n&&typeof n==="object"&&!Array.isArray(n)?n:{}};
const htState=k=>{const t=+htSaved()[k];return !t?"":Date.now()-t>14*DAY?"again":"on"};
const htKnown=()=>POEMS.flatMap(p=>p.page.moments.filter(m=>htState(p.id+"_"+m.id)).map(m=>({p,m,k:p.id+"_"+m.id})));
/* which words have gone at each step: the longest-lasting is the key word */
function htGone(q,step,key){const W=q.split(" "),I=W.map((w,i)=>i).filter(i=>/[a-z]/i.test(W[i])),r=I.slice().sort((a,b)=>(W[a].includes(key||"§")?1:0)-(W[b].includes(key||"§")?1:0)||dRnd(a,3)-dRnd(b,3)),n=Math.round(I.length*[0,.34,.67,1,1][step]);return new Set(r.slice(0,n))}
function htLine(m,step,was){const g=htGone(m.q,step,m.k),o=was===undefined?g:htGone(m.q,was,m.k);let i=-1;
  return m.q.split(" / ").map(l=>`<span class="ht-ln">${l.split(" ").map(w=>{i++;if(!g.has(i))return `<span>${esc(w)}</span>`;const c=w.replace(/^[^A-Za-z]+/,""),f=step===3?esc(c[0]||""):"";return `<span class="ht-g${o.has(i)?"":" new"}" style="--n:${Math.max(2,c.length-1)}"><i aria-hidden="true">${esc(w)}</i><b>${f}</b><span class="sr">${f?`${f}, missing word`:"missing word"}</span></span>`}).join(" ")}</span>`).join("")}
function htView(b,c){const p=POEM(b)||POEM(V.ht&&V.ht.k&&V.ht.k.split("_")[0])||POEM(S.lastPoem)||POEMS[0],L=htAll(p),m=p.page.moments.find(x=>x.id===c)||L.find(x=>htState(p.id+"_"+x.id)!=="on")||L[0],k=p.id+"_"+m.id;
  if(!V.ht||V.ht.k!==k)V.ht={k,step:0,t:"",r:null};const Z=V.ht,kn=htKnown(),done=Z.r&&Z.r.k==="ok",li=L.indexOf(m),nx=L.slice(li+1).concat(L).find(x=>x!==m&&htState(p.id+"_"+x.id)!=="on");
  const ask=["Read it aloud twice. Listen for the words that sound alike.","Some words have gone. Say the whole line, gaps and all.","Again, without stopping.","Only the first letters now. Say it twice.","Now write it. Get the words right first, then check your spelling."][Z.step];
  return `${shHead("Games · memory","By heart","One line, said aloud, with a few more words rubbed out each time. Two minutes for each, and three lines are plenty for one evening.")}
  <div class="ht"><div class="ht-s"><label class="lab" for="ht-p">Poem</label><select class="inp" id="ht-p" data-ch="htP">${POEMS.map(x=>`<option value="${x.id}"${x===p?" selected":""}>${esc(x.title)}</option>`).join("")}</select>
    <ul>${L.map(x=>{const s=htState(p.id+"_"+x.id);return `<li><button type="button" data-go="play.heart.${p.id}-${x.id}" ${x===m?'aria-current="true"':""}><span>${esc(x.q.split(" / ")[0].replace(/[,;:]$/,""))}${x.q.includes(" / ")?" …":""}</span>${s?`<i>${s==="on"?"✓ by heart":"say it again"}</i>`:""}</button></li>`}).join("")}</ul></div>
   <div class="ht-m"><div class="ht-c">${emb(p.id)}<p class="note">‘${esc(p.title)}’, line${/–/.test(String(m.l))?"s":""} ${esc(m.l)} · ${done?"learnt":`step ${Z.step+1} of ${HT_STEPS+1}`}</p>
     ${Z.step<4||done?`<p class="ht-q${done?" done":""}">${htLine(m,done?0:Z.step,Z.was)}</p>`:`<textarea class="ta ht-t" rows="${m.q.split(" / ").length+1}" data-in="htT" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Write the quotation from memory">${esc(Z.t)}</textarea>`}
     <div id="sh-msg" tabindex="-1">${done?`<p><b>Word for word.</b> ${esc(m.lens&&m.lens.m||"")}</p>`:Z.r?`<p>${Z.r.k==="near"?`Nearly. The poem says ‘${Z.r.h}’.`:Z.r.k==="part"?`That much is right: ‘${esc(Z.r.t)}’. There is more of it.`:Z.r.k==="short"?"Write as much of it as you can.":"Not this line yet. Go back a step and say it once more."}</p>`:`<p class="ht-a">${ask}</p>`}</div>
     <div class="row">${done?`${nx?`<button type="button" class="btn pri" data-go="play.heart.${p.id}-${nx.id}">Another line</button>`:""}<button type="button" class="btn" data-act="explode" data-p="${p.id}" data-m="${m.id}">Look at it closely</button><button type="button" class="btn" data-act="htTo" data-n="0">Do it again</button>`
      :Z.step<4?`<button type="button" class="btn pri" data-act="htTo" data-n="${Z.step+1}">${["Rub some out","Rub out more","Leave only first letters","I’m ready to write it"][Z.step]}</button>${Z.step?`<button type="button" class="btn" data-act="htTo" data-n="${Z.step-1}">Put some back</button>`:""}`
      :`<button type="button" class="btn pri" data-act="htCheck">Check it</button><button type="button" class="btn" data-act="htTo" data-n="3">Show me the first letters</button>`}</div></div></div></div>
  ${kn.length?`<section class="home-sec ht-k"><h3 class="ghub-h">Lines you know by heart</h3><p class="ghub-d">${kn.length} so far, from ${new Set(kn.map(x=>x.p.id)).size} of the fifteen poems.${kn.some(x=>htState(x.k)==="again")?" The ones marked with a dash have not been said for two weeks.":""}</p><ul>${kn.map(x=>`<li${htState(x.k)==="again"?' class="old"':""}><button type="button" data-go="play.heart.${x.p.id}-${x.m.id}"><span>${esc(x.m.q)}</span><i>${esc(x.p.title)}</i></button></li>`).join("")}</ul></section>`:""}`}
CH.htP=t=>go("play.heart."+t.value);
IN.htT=t=>{V.ht.t=t.value};
ACT.htTo=b=>{const Z=V.ht,n=+b.dataset.n;Z.was=Z.step;if(Z.r&&Z.r.k==="ok"||n<4&&Z.step===4)Z.was=n;Z.step=n;Z.r=null;if(n!==4)Z.t="";rerender();Z.was=undefined;const f=n===4?$(".ht-t"):$('#main .ht-m .btn.pri');f&&f.focus({preventScroll:true})};
ACT.htCheck=()=>{const Z=V.ht,[pid,mid]=Z.k.split("_"),p=POEM(pid),m=p.page.moments.find(x=>x.id===mid),want=drWords(m.q).length,r=drCheck(p,Z.t),full=drWords(Z.t).length>=want&&r.k==="ok"&&drWords(Z.t).join(" ").includes(drWords(m.q).join(" "));
  Z.r=full?{k:"ok"}:r.k==="ok"?{k:"part",t:r.t}:r;
  if(full){if(!U.notes.heart||typeof U.notes.heart!=="object"||Array.isArray(U.notes.heart))U.notes.heart={};U.notes.heart[Z.k]=Date.now();const g=ITEMS["gap."+pid+"."+mid];if(g)mark(g.id,true);save()}
  rerender();shFocus()};
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&e.target.classList&&e.target.classList.contains("ht-t")&&drWords(e.target.value).length>=drWords(POEM(V.ht.k.split("_")[0]).page.moments.find(x=>x.id===V.ht.k.split("_")[1]).q).length){e.preventDefault();ACT.htCheck()}});
{const _v=shelfView;shelfView=(a,b)=>a==="heart"?htView(...String(b||"").split("-")):_v(a,b)}
