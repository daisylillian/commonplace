/* =====================================================================
   WEAVE A COMPARISON (#play.weave, #play.weave.<a>-<b>): six true claims about two poems. Is each one true of the first, the
   second or both? Every answer weaves a band of cloth: red for the first poem, blue for the second, both together where the
   poems meet. Then the pupil writes the sentence that joins them. Content in src/content/weave.js.
   Game state is V.wv; the best score for each pair is dPlay()["weave_<a>_<b>"], and the sentence is U.notes.weave.<a>_<b>.
   ===================================================================== */
const WV_JOINS=[["Similarly","… Similarly, …"],["but","Both … , but …"],["whereas","… , whereas …"],["In contrast","… . In contrast, …"]];
const wvPairs=()=>PAIRS.filter(p=>WEAVE[p.a+"-"+p.b]).map(p=>Object.assign({k:p.a+"-"+p.b},p));
const wvKey=k=>"weave_"+k.replace("-","_");
/* the cloth: warp threads always strung; each woven band is four passes of the shuttle, over and under */
function wvCloth(rows,o){o=o||{};const C=20,X=9,Y=6,W=C*X,H=rows.length*Y*4;
  let s=`<path class="wv-warp" d="${Array.from({length:C},(_,c)=>`M${c*X+X/2} -8V${H+8}`).join("")}"/>`;
  rows.forEach((r,i)=>{if(!r)return;for(let p=0;p<4;p++){const n=i*4+p,y=n*Y+Y/2,cls=r.s==="ab"?(p%2?"b":"a"):r.s;
      let over="";for(let c=n%2;c<C;c+=2)over+=`M${c*X+X/2} ${y-Y/2}v${Y}`;
      s+=`<path class="wv-w ${cls}${i===o.fresh?" new":""}${n%2?" rt":""}" style="--p:${p}" d="M-1 ${y}H${W+1}"/><path class="wv-over" d="${over}"/>`}
    if(r.miss)s+=`<path class="wv-knot" d="M${W-1} ${i*Y*4+12}c-7-9 8-10 6-1s-11 7-5-3m3 2l8 5m-9-3l4 9"/>`});
  return `<svg class="wv-cloth" viewBox="-10 -14 ${W+22} ${H+28}" aria-hidden="true"><path class="wv-bar" d="M-5 -9H${W+5}M-5 ${H+9}H${W+5}"/>${s}</svg>`}
const wvLoom=(k,o)=>wvCloth(WEAVE[k].c.map(c=>o?{s:c.s}:null));
function wvStart(k){V.wv={k,n:0,score:0,pick:null,order:shuffle(WEAVE[k].c.map((_,i)=>i)),res:[]}}
function wvList(){const P=dPlay(),L=wvPairs(),done=L.filter(p=>+P[wvKey(p.k)]).length;
  return `${shHead("Scrapbook · comparison","Weave a comparison","Choose two poems. Sort six claims: true of one poem, of the other, or of both? Each answer weaves a band of cloth, and the bands where both colours meet are where your comparison begins.")}
  <p class="note" style="margin-top:12px">${done?`${done} of ${L.length} cloths woven. Come back to any pair to weave it again without a knot.`:"Ten pairs, ten patterns. No two cloths come out the same."}</p>
  <div class="wv-grid">${L.map(p=>{const A=POEM(p.a),B=POEM(p.b),b=+P[wvKey(p.k)]||0;return `<button type="button" class="wv-sw${b?" done":""}" data-go="play.weave.${p.k}">${wvLoom(p.k,b)}<span class="wv-n"><b>${esc(A.title)}</b><i>with</i><b>${esc(B.title)}</b><span class="mono">${b?`Best: ${b} of 6`:esc(p.idea)}</span></span></button>`}).join("")}</div>`}
function wvView(k){
  const P=wvPairs().find(p=>p.k===k);if(!P)return wvList();
  if(!V.wv||V.wv.k!==k)wvStart(k);const G=V.wv,W=WEAVE[k],A=POEM(P.a),B=POEM(P.b),N=W.c.length;
  const rows=W.c.map((_,i)=>G.res[i]||null),over=G.n>=N;
  const loom=`<div class="wv-loom">${wvCloth(rows,{fresh:G.pick&&!over?G.n:-1})}<p class="wv-key"><span class="a">${emb(A.id)}<span>${esc(A.title)}</span></span><span class="b">${emb(B.id)}<span>${esc(B.title)}</span></span></p></div>`;
  const back=`<p class="d-back"><button type="button" class="btn sm" data-go="play.weave">← All ten pairs</button></p>`;
  if(over){const both=W.c.filter(c=>c.s==="ab"),j=G.join||"whereas",J=WV_JOINS.find(x=>x[0]===j)||WV_JOINS[2];
    return `${back}<header class="head"><p class="kick">Scrapbook · comparison</p><h2 class="h2">Weave a comparison</h2><p class="lede">${G.score===N?"Not one knot in it.":`${G.score} of ${N} first time. ${G.score<N-2?"The knots show you which lines to look at again.":"A good, honest cloth."}`} Now join the poems in a sentence.</p></header>
    <div class="wv-play">${loom}<div class="wv-side">
      <div class="wv-threads"><div class="ab"><p class="lab">What they share</p><ul>${both.map(c=>`<li>${esc(c.t)}</li>`).join("")}</ul></div>
        <div class="a"><p class="lab">Only ‘${esc(A.title)}’</p><ul>${W.c.filter(c=>c.s==="a").map(c=>`<li>${esc(c.t)}</li>`).join("")}</ul></div>
        <div class="b"><p class="lab">Only ‘${esc(B.title)}’</p><ul>${W.c.filter(c=>c.s==="b").map(c=>`<li>${esc(c.t)}</li>`).join("")}</ul></div></div>
      <p class="lab" style="margin-top:16px">Tie them with a joining word</p><span class="seg" role="group" aria-label="Joining word">${segBtns("wvJoin",j,WV_JOINS.map(x=>[x[0],x[0]]))}</span>
      <p class="frame" style="margin-top:8px">${esc(J[1])}</p>
      ${ta("notes.weave."+k.replace("-","_"),"One sentence with both poems in it. Quote a word or two from each.",3,"Your comparison")}
      <button type="button" class="showm" data-act="showModel" data-lab="Compare with a model sentence" aria-expanded="false">Compare with a model sentence</button><p class="lmodel" hidden>${esc(W.model)}</p>
      <p class="note" data-d="3" style="margin-top:8px"><span class="lvl">Stretch</span> Start with the difference instead. Which poem has the stronger evidence for it?</p>
      <div class="row" style="margin-top:14px"><button type="button" class="btn pri" data-act="planPair" data-a="${A.id}" data-b="${B.id}">Plan an essay on this pair</button><button type="button" class="btn sm" data-act="wvAgain">Weave it again</button></div></div></div>`}
  const c=W.c[G.order[G.n]],p=G.pick,name={a:"‘"+A.title+"’",b:"‘"+B.title+"’",ab:"Both poems"};
  const opt=(s,html)=>`<button type="button" class="wv-o ${s}${p?(s===c.s?" ok":s===p?" bad":""):""}" data-act="wvPick" data-s="${s}"${p?' aria-disabled="true"':""}>${html}</button>`;
  return `${back}<header class="head"><p class="kick">Scrapbook · comparison · thread ${G.n+1} of ${N}</p><h2 class="h2">Weave a comparison</h2><p class="lede">This claim is true. Which poem is it true of?</p></header>
  <div class="wv-play">${loom}<div class="wv-side"><p class="wv-claim">${esc(c.t)}</p>
    <div class="wv-opts" role="group" aria-label="Which poem is the claim true of?">${opt("a",`${emb(A.id)}<span>${esc(A.title)}</span>`)}${opt("ab","<span>Both</span>")}${opt("b",`${emb(B.id)}<span>${esc(B.title)}</span>`)}</div>
    ${p?`<div class="d-msg" id="sh-msg" tabindex="-1"><p><b>${p===c.s?"Yes.":"A knot in the thread."}</b> ${esc(name[c.s])}. ${c.s==="ab"?"The words that prove it:":"Here is the proof:"}</p>${c.qa?`<p class="wv-q a">“${esc(c.qa)}”</p>`:""}${c.qb?`<p class="wv-q b">“${esc(c.qb)}”</p>`:""}</div>
      <div class="row"><button type="button" class="btn pri" data-act="wvNext">${G.n===N-1?"Take it off the loom":"Next thread"}</button></div>`:`<p class="note" data-d="1">Not sure? Think of one line from each poem and test the claim against it.</p>`}</div></div>`}
ACT.wvPick=b=>{const G=V.wv;if(!G||G.pick)return;const c=WEAVE[G.k].c[G.order[G.n]];G.pick=b.dataset.s;const ok=G.pick===c.s;G.res[G.n]={s:c.s,miss:!ok};if(ok)G.score++;rerender();shFocus()};
ACT.wvNext=()=>{const G=V.wv;G.n++;G.pick=null;if(G.n>=WEAVE[G.k].c.length)shSave(wvKey(G.k),Math.max(1,G.score));rerender();window.scrollTo(0,0)};
ACT.wvAgain=()=>{wvStart(V.wv.k);rerender()};
ACT.wvJoin=b=>{V.wv.join=b.dataset.v;rerender()};
{const _v=shelfView,_p=shelfPieces;
 shelfView=(a,b)=>a==="weave"?wvView(b):_v(a,b);
 shelfPieces=()=>{const n=wvPairs().filter(p=>+dPlay()[wvKey(p.k)]).length;return `<button type="button" class="d-piece d-p6" data-go="play.weave"><span class="d-tape" aria-hidden="true"></span>
      <span class="d-art" aria-hidden="true">${spot("weave")}</span>
      <h3 class="h3">Weave a comparison</h3><p>Two poems, six claims, one piece of cloth. Then write the sentence that ties them together.${n?` <b>${n} of 10 woven.</b>`:""}</p></button>`+_p()}}
