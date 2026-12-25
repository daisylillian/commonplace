/* =====================================================================
   THE SCRAPBOOK (#play): three things to make and a quiz, then a wall where everything the pupil has made is pasted in
   (blackout poems, letters, postcards, woven cloths, their own sixteenth poem, the patchwork, the certificate), then what the
   book hides. The wall saves nothing of its own: it reads what each tool has already saved under U.notes.
   ===================================================================== */
const MAKES=()=>[{go:"play.blackout."+(S.lastPoem||"fol"),s:"blackout",t:"Blackout poem",d:"Black out the words of a poem until a smaller one is left."},
 {go:"reply."+(S.lastPoem||"fol"),s:"reply",t:"Write back",d:"Answer a poem as the person it speaks to."},
 {go:"play.card",s:"card",t:"Revision postcards",d:"A quotation on the front, and a note to yourself on the back."},
 {go:"play.who",s:"who",t:"Which poem are you?",d:"Six silly questions, and one answer to argue with."}];
/* everything made so far: {k:kind, go, h:html}. Text is cut to a few lines; the tool holds the whole of it */
function scrapItems(){const N=U.notes||{},out=[],obj=o=>o&&typeof o==="object"?o:{},cut=(t,n)=>{t=String(t).trim();return t.length>n?t.slice(0,n).replace(/\s+\S*$/,"")+" …":t};
  Object.keys(obj(N.blackout)).forEach(id=>{const p=POEM(id);if(!p||!N.blackout[id])return;const f=dBoFound(p,dBoGet(id)),L=f.flat();if(!L.length)return;
    const words=L.join(" ").split(/\s+/).length,all=p.text.stanzas.flat().join(" ").split(/\s+/).length;if(words>all*.6)return;
    out.push({k:"bo",go:"play.blackout."+id,h:`${L.slice(0,7).map(l=>`<span>${esc(l)}</span>`).join("")}${L.length>7?"<span>…</span>":""}<i>found in ‘${esc(p.title)}’</i>`})});
  Object.keys(obj(N.reply)).forEach(id=>{const p=POEM(id),t=String(N.reply[id]||"").trim();if(p&&t&&REPLY[id])out.push({k:"let",go:"reply."+id,h:`<em>To ${esc(REPLY[id].to)}</em><span>${esc(cut(t,170))}</span><i>from ${esc(REPLY[id].as)}</i>`})});
  Object.keys(obj(N.cards)).forEach(k=>{const m=k.match(/^c_([a-z0-9]+)_/),p=m&&POEM(m[1]),t=String(N.cards[k]||"").trim();if(p&&t)out.push({k:"pc",go:"play.card",h:`${emb(p.id)}<span>${esc(cut(t,120))}</span><i>${esc(p.title)}</i>`})});
  wvPairs().forEach(x=>{if(+dPlay()[wvKey(x.k)])out.push({k:"wv",go:"play.weave."+x.k,h:`${wvLoom(x.k,true)}<i>${esc(POEM(x.a).title)} with ${esc(POEM(x.b).title)}</i>`})});
  if(String(N.p16||"").trim())out.push({k:"six",go:"sixteen",h:`<span>${esc(cut(N.p16,220)).replace(/\n/g,"<br>")}</span><i>number sixteen, by you</i>`});
  const sewn=POEMS.filter(p=>rdState(p.id)).length;if(sewn)out.push({k:"qu",go:"ready",h:`<span class="rd-mini">${POEMS.map(p=>`<u class="fab f${p.n%5}${rdState(p.id)?" on":""}" style="--c:${p.colour}"></u>`).join("")}</span><i>the patchwork, ${sewn} of 15</i>`});
  if(dFound()===7)out.push({k:"ct",go:"play.cert",h:`<span>☞</span><i>a certificate for noticing</i>`});
  return out}
function scrapView(){const L=scrapItems(),f=dFound(),n=dXFound();
  return `<header class="head"><p class="kick">The margins of the book</p><h2 class="h2">Scrapbook</h2><p class="lede">Make something out of a poem and it is pasted in here for you to find later.</p></header>
  <section class="sc-m" aria-label="Things to make">${MAKES().map(m=>`<button type="button" class="sc-b" data-go="${m.go}">${spot(m.s)}<span><b>${m.t}</b><span>${m.d}</span></span></button>`).join("")}</section>
  <section class="sc-w" aria-labelledby="sc-h"><h3 class="h3" id="sc-h">Pasted in</h3>
   ${L.length?`<div class="sc-l">${L.map((x,i)=>`<button type="button" class="sc-i ${x.k}" style="--r:${((dRnd(i,7)-.5)*4.4).toFixed(2)}deg;--t:${(20+dRnd(i,3)*52).toFixed(0)}%" data-go="${x.go}"><span class="d-tape" aria-hidden="true"></span>${x.h}</button>`).join("")}</div>`
   :`<div class="sc-l none">${[["bo","your first blackout poem"],["let","a letter to somebody in a poem"],["wv","a cloth from Weave a comparison"],["pc","a postcard to yourself"]].map(([k,t],i)=>`<span class="sc-i ${k}" style="--r:${[-1.4,1,-.6,1.6][i]}deg"><i>${t}</i></span>`).join("")}</div>`}</section>
  <section class="sc-s" aria-labelledby="sc-s"><h3 class="h3" id="sc-s">Hidden in the book</h3><div class="sc-m two">
   <button type="button" class="sc-b" data-go="play.flyleaf">${spot("flyleaf")}<span><b>The flyleaf</b><span>${D_X.length} secrets, with a riddle for each. ${n?`You have found ${n}.`:"None found yet."}</span></span></button>
   <div class="sc-b">${spot("hands")}<span><b>Seven small hands</b><span>One waits where the book was begun, and one sits beside a poet’s dates. The rest are in the quiet sentences under the big headings. ${f?`You have found ${f}.`:""}</span>${f===7?`<button type="button" class="btn sm" data-go="play.cert">Your certificate</button>`:""}</span></div></div></section>`}
