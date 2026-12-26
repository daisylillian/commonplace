/* ================= THE POEMS TO KNOW BEST (25 Dec 2026) =================
   #drills.few: any of the fifteen can be printed, but the partner has to come from memory. Pupils choose the few poems they will know
   best, and a crayon line runs from every poem to its best partner among them (drVerdict and rankPartners decide how strong it is).
   Fours that give all fifteen a strong partner are worked out here, not listed. Saved: U.notes.few = "lp,s29,…". State: V.few. */
const FEW_NAME={wwtp:"Parted",lp:"Philosophy",porph:"Porphyria",s29:"Sonnet 29",nt:"Neutral",lfy:"Yorkshire",fb:"Farmer",wa:"Walking",er:"Eden",fol:"Follower",mad:"Mother",bywm:"Before",ws:"Swans",ss:"Singh",cmg:"Climbing"};
Object.assign(SPOT,{few:`<circle class="b" cx="60" cy="46" r="38" stroke-dasharray="2 9.9"/><circle class="b" cx="46" cy="34" r="7"/><circle class="b" cx="76" cy="38" r="7"/><circle class="b" cx="58" cy="64" r="7"/><path class="r" d="M39 31L25 28M44 27L41 12M80 31L88 18M83 40L97 44M63 70L72 82M51 67L38 78M45 41L24 58"/>`});
Object.assign(SPOT_WASH,{few:`<circle class="wr" cx="47" cy="35" r="7"/><circle class="wb" cx="77" cy="39" r="7"/><circle class="wy" cx="59" cy="65" r="7"/>`});
const fewIds=()=>String(U.notes.few||"").split(",").filter((x,i,a)=>x&&POEM(x)&&a.indexOf(x)===i);
const FEW_V={};const fewV=(a,b)=>{const k=a+"_"+b;return k in FEW_V?FEW_V[k]:FEW_V[k]=drVerdict(a,b).v};
/* the best partner for one printed poem from those chosen: the strength first, then the order the Pairs page gives */
function fewBest(a,ids){const R=rankPartners(a,"").map(r=>r.p.id).filter(id=>ids.includes(id));return R.sort((x,y)=>fewV(a,y)-fewV(a,x))[0]||""}
/* what to say about a pair: the shared idea and the difference, in the guide's own words */
function fewWhy(a,b){const s=pairInfo(a,b)||routeInfo(a,b)||(POEM(a).pairs||[]).find(x=>x.w===b)||(POEM(b).pairs||[]).find(x=>x.w===a);if(s)return `Both are about ${s.idea.replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase())}.`;
  const n=rankPartners(a,"").find(x=>x.p.id===b).shared.map(k=>HEAD(k).name.toLowerCase());return n.length?`Both belong under ${n.join(" and ")}. Work out the difference first.`:"The guide puts them under different themes."}
let FEW_SETS=null;
function fewSets(){if(FEW_SETS)return FEW_SETS;const I=POEMS.map(p=>p.id),out=[];for(let a=0;a<15;a++)for(let b=a+1;b<15;b++)for(let c=b+1;c<15;c++)for(let d=c+1;d<15;d++){const s=[a,b,c,d];if(I.every((x,i)=>s.some(j=>j!==i&&fewV(x,I[j])===2)))out.push(s.map(j=>I[j]))}return FEW_SETS=out}
function fewRing(ids,best){const P=POEMS.map((p,i)=>{const t=-Math.PI/2+i*2*Math.PI/15;return {p,x:50+41*Math.cos(t),y:50+41*Math.sin(t)}}),at=id=>P.find(o=>o.p.id===id);
  const thr=P.filter(o=>best[o.p.id]).map(o=>{const q=at(best[o.p.id]),v=fewV(o.p.id,q.p.id),mx=(o.x+q.x)/2,my=(o.y+q.y)/2,cx=mx+(50-mx)*.55,cy=my+(50-my)*.55,cut=(x,y)=>{const d=Math.hypot(cx-x,cy-y)||1;return [(x+(cx-x)/d*8).toFixed(1),(y+(cy-y)/d*8).toFixed(1)]},s=cut(q.x,q.y),e=cut(o.x,o.y);
    return `<path class="${v===2?"r":"b"}${V.few.now===q.p.id?" new":""}" pathLength="1" d="M${s}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${e}"/>`}).join("");
  return `<div class="few-ring" role="group" aria-label="The fifteen poems. Choose the ones you will know best"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><filter id="few-cr" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale=".9"/></filter></defs><g filter="url(#few-cr)">${thr}</g></svg>${P.map(o=>{const on=ids.includes(o.p.id),b=best[o.p.id];
    return `<button type="button" class="few-n${on?" on":""}${b&&fewV(o.p.id,b)===2?" ok":""}" style="left:${o.x.toFixed(1)}%;top:${o.y.toFixed(1)}%" data-act="fewTap" data-p="${o.p.id}" aria-pressed="${on}" aria-label="${esc(o.p.title)}">${emb(o.p.id)}<span aria-hidden="true">${FEW_NAME[o.p.id]}</span></button>`}).join("")}</div>`}
function fewView(){V.few=V.few||{};const ids=fewIds(),best={};POEMS.forEach(p=>{best[p.id]=fewBest(p.id,ids)});
  const strong=POEMS.filter(p=>best[p.id]&&fewV(p.id,best[p.id])===2),gaps=POEMS.filter(p=>!strong.includes(p)),kn=htKnown(),n=ids.length;
  /* the next poem that would help most */
  const help=gaps.length&&n?POEMS.filter(p=>!ids.includes(p.id)).map(p=>({p,g:gaps.filter(q=>q!==p&&fewV(q.id,p.id)===2).length})).sort((a,b)=>b.g-a.g)[0]:null;
  const say=!n?`<p class="d-hand">Tap a poem to start.</p><p>Most people begin with the two they like best.</p>`
   :!gaps.length?`<p class="d-hand">All fifteen are covered.</p><p>${n>4?"It can be done with four. Is there one you could leave out?":"Four is the fewest that will do it. Now learn them thoroughly."}</p>`
   :`<p class="d-hand">${strong.length} of 15 have a strong partner.</p><p>${gaps.length<7?`Not yet: ${gaps.map(p=>esc(p.title)).join(", ").replace(/, ([^,]*)$/," and $1")}.`:"Keep going."}${help&&help.g&&S.show<3?` <b>${esc(help.p.title)}</b> would help with ${help.g} of them.`:""}</p>`;
  return `${drHead("The poems to know best","The exam prints one poem for you. The second has to come from your memory, so it helps to know a few poems very well.")}
  <div class="few"><div>${fewRing(ids,best)}${n?`<p class="note few-k">Red lines join strong pairs. ${POEMS.some(p=>best[p.id]&&fewV(p.id,best[p.id])<2)?"Faint ones only share a theme.":""}</p>`:""}</div>
   <div class="few-s"><div id="few-msg" tabindex="-1" role="status">${say}</div>
    ${n?`<ul class="few-l">${ids.map(id=>{const k=kn.filter(x=>x.p.id===id).length,m=POEMS.filter(p=>best[p.id]===id).length;return `<li>${emb(id)}<div><b>${esc(POEM(id).title)}</b><span>Partner for ${m} poem${m===1?"":"s"}. ${k?`${k} line${k===1?"":"s"} by heart.`:"No lines by heart yet."}</span></div><button type="button" class="btn sm" data-go="play.heart.${id}">Learn a line</button></li>`}).join("")}</ul>`:""}
    <div class="row"><button type="button" class="btn${n?"":" pri"}" data-act="fewShow">${V.few.shown?"Show me another four":"Show me four that work"}</button>${n?`<button type="button" class="btn" data-act="fewClear">Start again</button>`:""}</div>
    <p class="note">Learning a few poems best is advice, not a rule. Keep reading all fifteen, because any of them could be the one printed.</p></div></div>
  ${n?`<section class="home-sec few-t"><h3 class="ghub-h">If this poem is printed</h3><ul>${POEMS.map(p=>{const b=best[p.id],v=b?fewV(p.id,b):0;return `<li class="v${v}"><b>${esc(p.title)}</b>${b?`<span class="few-b">${v===2?"✓":"?"} ${esc(POEM(b).title)}</span><p>${esc(fewWhy(p.id,b))}</p><button type="button" class="btn sm" data-go="face.${p.id}.${b}" aria-label="${esc(p.title)} and ${esc(POEM(b).title)}, side by side">Side by side</button>`:`<span class="few-b">No partner yet</span>`}</li>`}).join("")}</ul>
   <p class="note" data-d="2">✓ is a pair the guide recommends. ? means they share a theme, but you would have to find the argument yourself. The words of the question still decide: test your partner against them.</p></section>`:""}`}
const fewPut=(ids,now)=>{V.few=Object.assign(V.few||{},{now});U.notes.few=ids.join(",");save();rerender();V.few.now=""};
ACT.fewTap=b=>{const id=b.dataset.p,I=fewIds(),on=I.includes(id);if(!on&&I.length>=6){toast("Six is plenty. Take one out first.");return}V.few.shown=false;fewPut(on?I.filter(x=>x!==id):I.concat(id),on?"":id)};
ACT.fewClear=()=>{V.few.shown=false;V.few.was=U.notes.few;fewPut([],"")};
/* a four that keeps as many of the pupil's own choices as it can, and a different one each time it is asked */
ACT.fewShow=()=>{const mine=V.few.shown?V.few.mine||[]:fewIds();V.few.mine=mine;V.few.i=V.few.shown?(V.few.i||0)+1:0;V.few.shown=true;
  const L=fewSets().slice().sort((a,b)=>b.filter(x=>mine.includes(x)).length-a.filter(x=>mine.includes(x)).length);fewPut(L[V.few.i%L.length],"")};
{const _d=VIEWS.drills;VIEWS.drills=a=>a==="few"?fewView():_d(a)}
