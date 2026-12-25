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
  </svg><figcaption class="note">The tone line: one reading of how the feeling moves. If you read it differently, say why: that is an argument you can write.</figcaption></figure>`;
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

/* Fold long pages: on any view with four or more panels, each panel becomes a <details> that opens on its heading,
   so a pupil sees the shape of the page before the detail. The first two stay open; a poem page has leaves instead (src/features/leaves.js); what you open is remembered
   for this visit (V.fold). Jump chips open their panel. */
V.fold=V.fold||{};
const FOLD_OPEN={};
function foldPanels(r){
  const ps=$$("#main section.panel").filter(s=>s.firstElementChild&&s.firstElementChild.classList.contains("ph3"));
  if(ps.length<4)return;
  if(r.v==="poem"&&$("#main .lf-pg")){leafPage();return}
  const key=r.v+"."+(r.a||""),st=V.fold[key]||(V.fold[key]={});
  ps.forEach((s,i)=>{
    const d=document.createElement("details");for(const a of s.attributes)d.setAttribute(a.name,a.value);
    const head=s.firstElementChild,id=head.id.replace(/^pn-/,"");
    const sum=document.createElement("summary");sum.append(head);d.append(sum);while(s.firstChild)d.append(s.firstChild);
    d.open=id in st?st[id]:FOLD_OPEN[r.v]?FOLD_OPEN[r.v].includes(id):i<2;
    d.addEventListener("toggle",()=>{st[id]=d.open;if(d.open)requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")))});
    s.replaceWith(d);
  });
  const first=$("#main details.panel");
  if(first&&!$("#main .pn-all"))first.insertAdjacentHTML("beforebegin",`<div class="pn-all"><button type="button" class="btn sm" data-act="foldAll" data-k="${esc(key)}">Open every section</button></div>`);
}
ACT.foldAll=b=>{const ds=$$("#main details.panel"),open=!ds.every(d=>d.open);ds.forEach(d=>{d.open=open});b.textContent=open?"Close every section":"Open every section"};

/* Next step (from Hereafter): one suggested move at the foot of each poem page, chosen from what the pupil has done */
function nextStepHTML(p){
  const id=p.id,ex=U.ex[id]||{},exploded=Object.values(ex).some(o=>o&&typeof o==="object"&&Object.values(o).some(v=>v&&String(v).trim()));
  const kept=U.saved.filter(s=>s.p===id).length,partner=p.page.pairs[0]&&POEM(p.page.pairs[0].id),tl=p.turn&&p.turn.l;
  const opts=[];
  if(!exploded&&tl)opts.push(["Explode the turn",`Line ${tl}: ‘${p.turn.w}’. Where the feeling changes is where the marks are.`,`data-act="explode" data-p="${id}" data-l="${tl}"`]);
  if(kept<3)opts.push(["Keep three lines",`You have kept ${kept} from this poem. Three exact quotations are enough to write about it from memory.`,`data-act="jump" data-k="moments"`]);
  if(partner)opts.push([`Compare with ‘${partner.title}’`,`${p.page.pairs[0].sim||"The strongest partner for this poem."}`,`data-act="drill" data-a="${id}" data-b="${partner.id}"`]);
  if(VIEWS.soon)opts.push(["Test yourself in fifteen minutes","A Do Now, cover and recall, one model, one next step.",`data-go="soon.${id}"`]);
  const [a,b]=opts;if(!a)return "";
  return `<section class="nextstep"><p class="ns-h">Next step</p><div class="ns-row"><button type="button" class="ns-go" ${a[2]}><b>${esc(a[0])}</b><span>${esc(a[1])}</span></button>${b?`<button type="button" class="ns-go ns-2" ${b[2]}><b>Or: ${esc(b[0])}</b><span>${esc(b[1])}</span></button>`:""}</div></section>`;
}
