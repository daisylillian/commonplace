/* ================= POETRY PAGE ADDITIONS (second edition) =================
   The tone line, the AO-labelled sections and "Did you know?" with each poem's secret.
   Data: p.tone [{at,v,w}], p.turn {l,w,why}, p.ao [{ao,h,pts:[{q,l,t,d,h}]}], p.facts, p.secret. */

/* the tone line: one crayon thread from the first line to the last, warm above, dark below */
function toneSVG(p){
  const pts=(p.tone||[]).filter(t=>t&&typeof t.v==="number");if(pts.length<2)return "";
  const N=allLines(p).length||1,x0=40,x1=690,X=n=>x0+(Math.max(1,Math.min(N,n))-1)*(x1-x0)/Math.max(1,N-1),Y=v=>92-v*30;
  const sorted=pts.slice().sort((a,b)=>a.at-b.at);
  let d=`M${X(sorted[0].at).toFixed(1)} ${Y(sorted[0].v).toFixed(1)}`;
  for(let i=1;i<sorted.length;i++){const a=sorted[i-1],b=sorted[i],xa=X(a.at),xb=X(b.at),mx=(xa+xb)/2;d+=` C${mx.toFixed(1)} ${Y(a.v).toFixed(1)} ${mx.toFixed(1)} ${Y(b.v).toFixed(1)} ${xb.toFixed(1)} ${Y(b.v).toFixed(1)}`}
  let acc=0;const seps=[];p.text.stanzas.forEach((s,i)=>{acc+=s.length;if(i<p.text.stanzas.length-1)seps.push(acc+.5)});
  const tl=p.turn&&p.turn.l?X(p.turn.l):null;
  const lab=sorted.map(t=>"line "+t.at+", "+t.w).join("; ");
  return `<figure class="toneline" style="--pc:${esc(p.colour||"var(--rose)")}"><svg viewBox="0 0 720 190" role="img" aria-label="How the tone moves through the poem: ${esc(lab)}.${p.turn&&p.turn.l?" The turn comes at line "+p.turn.l+".":""}">
    <text class="tl-k" x="4" y="36">warm</text><text class="tl-k" x="4" y="156">dark</text>
    <line class="tl-mid" x1="${x0}" x2="${x1}" y1="92" y2="92"/>
    ${seps.map(s=>`<line class="tl-sep" x1="${X(s)}" x2="${X(s)}" y1="18" y2="168"/>`).join("")}
    ${tl!=null?`<line class="tl-turn" x1="${tl}" x2="${tl}" y1="14" y2="172"/><text class="tl-tt" x="${tl}" y="186" text-anchor="middle">the turn · l.${p.turn.l}</text>`:""}
    <path class="tl-path" d="${d}" pathLength="1"/>
    ${sorted.map((t,i)=>{const x=X(t.at),y=Y(t.v),up=t.v<0;return `<g class="tl-pt" style="--i:${i}"><circle cx="${x}" cy="${y}" r="5"/><text x="${Math.min(x1-4,Math.max(x0+4,x))}" y="${up?y+20:y-11}" text-anchor="middle">${esc(t.w)}</text></g>`}).join("")}
  </svg><figcaption class="note">The tone line: one reading of how the feeling moves. Disagree with it? That is an argument worth writing.</figcaption></figure>`;
}

/* AO-labelled sections: Language, Structure, Form (AO2), Context (AO3), Interpretations (AO1) */
const AO_LAB={AO1:"Your argument and interpretations",AO2:"How the poet’s methods make meaning",AO3:"Contexts that change the reading"};
function aoPanels(p){
  const secs=(p.ao||[]).filter(s=>s&&s.pts&&s.pts.length);if(!secs.length)return "";
  const tabs=secs.map((s,i)=>`<button type="button" class="aotab" data-act="aoTab" data-p="${p.id}" data-i="${i}" aria-pressed="${(V.aoT[p.id]||0)===i}"><span class="aotag">${esc(s.ao)}</span>${esc(s.h)}</button>`).join("");
  const cur=secs[V.aoT[p.id]||0]||secs[0];
  const pt=x=>`<div class="aopt"${x.d>1?` data-d="${x.d}"`:""}>${x.h?`<h4>${esc(x.h)} ${x.d?lvlChip(x.d):""}</h4>`:""}${x.q?`<blockquote>“${esc(x.q).replace(/ \/ /g," / ")}”${x.l?` <span class="mono muted">l. ${esc(String(x.l))}</span>`:""}${x.l?`<button type="button" class="exa" data-act="explode" data-p="${p.id}" data-l="${parseInt(x.l)}" aria-label="Explode line ${esc(String(x.l))}" title="Explode"><span class="ast" aria-hidden="true">✳</span></button>`:""}</blockquote>`:""}<p>${esc(x.t)}</p></div>`;
  return `<div class="aotabs" role="group" aria-label="Sections by assessment objective">${tabs}</div>
   <p class="note aolab">${esc(AO_LAB[cur.ao]||"")}</p>
   <div class="aopts">${cur.pts.map(pt).join("")}</div>`;
}
V.aoT=V.aoT||{};
ACT.aoTab=b=>{V.aoT[b.dataset.p]=+b.dataset.i;rerender()};

/* Did you know? and the poem's secret: a sealed envelope that opens once, and is remembered */
function factsHTML(p){
  const found=(U.eggs||[]).includes("s."+p.id);
  return `<ul class="facts-l">${(p.facts||[]).map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
   ${p.secret?`<div class="secret${found?" open":""}"><button type="button" class="seal-b" data-act="secret" data-p="${p.id}" aria-expanded="${found}"><span class="wax" aria-hidden="true">✳</span><span>${found?"A secret you found":"A sealed note. Open it?"}</span></button><p class="secret-x"${found?"":" hidden"}>${esc(p.secret)}</p></div>`:""}`;
}
ACT.secret=b=>{const id=b.dataset.p;const k="s."+id;const box=b.closest(".secret");
  if(!U.eggs.includes(k)){U.eggs.push(k);save();toast(U.eggs.filter(x=>/^s\./.test(x)).length+" of "+POEMS.filter(p=>p.secret).length+" secrets found")}
  box.classList.add("open");b.setAttribute("aria-expanded","true");b.querySelector("span:last-child").textContent="A secret you found";box.querySelector(".secret-x").hidden=false};
