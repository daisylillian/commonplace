/* ================= WHAT YOU HAVE WRITTEN (25 Dec 2026) =================
   My commonplace book gathers the sentences a pupil has typed anywhere on the site, under the poem they belong to, with a way back to
   where each was written. Nothing new is saved: it reads U.notes, U.plan and U.ex by the paths below. GT_FROM: first part of the path
   → rest of the path → {p: poem id, b: second poem, t: what it was, go: route}. A path not listed here is not shown. */
const gtOne=(t,go)=>r=>POEM(r[0])?{p:r[0],t,go:go(r[0])}:null;
const gtTwo=(t,go)=>r=>{const [a,b]=r[0].split("_");return POEM(a)&&POEM(b)?{p:a,b,t,go:go(a,b)}:null};
const GT_FROM={
 beat:gtOne("The rhythm",p=>"play.beat."+p),boWhy:gtOne("What I left out of a found poem",()=>"play.blackout"),turnSay:gtOne("Where it turns",p=>"play.turn."+p),
 reply:gtOne("My reply",p=>"reply."+p),replyPoint:gtOne("The point my reply makes",p=>"reply."+p),
 margSay:r=>{const p=r[0].split("_")[0];return POEM(p)?{p,t:"Whose side I took",go:"poem."+p}:null},
 drc:r=>POEM(r[0])&&{d:1,r:1,c:1}[r[1]]?{p:r[0],t:{d:"First draft",r:"Second draft",c:"Compared with a model"}[r[1]],go:"write"}:null,
 weave:gtTwo("Both poems in a sentence",(a,b)=>`play.weave.${a}-${b}`),thesis:gtTwo("First sentence of an essay",()=>"drills.thesis"),oddp:gtTwo("An unlikely pair",()=>"pairs"),
 face:gtTwo("Side by side",(a,b)=>`face.${a}.${b}`),
 pq:r=>{const X=xBItems(),q=X.past.concat(X.hyp).find(x=>x.id===r[0]),t={focus:"The focus",a:"Poem 1",b:"Poem 2",claim:"My one-sentence answer"}[r[1]];return q&&t?{p:q.poem,t:`${t}: ${qTopic(q.q)}`,go:"pastq"}:null},
 sprint:r=>{const s=UNSEEN_SETS.find(x=>x.id===r[0].split("_")[0]);return s?{p:"",t:"28.2 in ten minutes",go:"drills.sprint"}:null},
 images:()=>({p:"",t:"An image in two poems",go:"images"}),upgrade:r=>({p:"",t:r[0]==="before"?"A sentence before":"The same sentence, upgraded",go:"play.upgrade"}),
 clinic:()=>({p:"",t:"A mended sentence",go:"quotes.clinic"}),use:()=>({p:"",t:"Now use it",go:"quotes"}),p16:()=>({p:"",t:"My own poem",go:"sixteen"}),p16x:()=>({p:"",t:"About my own poem",go:"sixteen"}),
 cards:r=>{const p=POEMS.find(x=>r[0].indexOf(x.id)===0&&!/[a-z]/.test(r[0][x.id.length]||"."));return p?{p:p.id,t:"The back of a postcard",go:"play.card"}:null}
};
const GT_POEM={whole:"The big idea",ao2:"The language, in a sentence",ao3:"Context, in a sentence",debate:"Which reading I believe",stretch:"Stretch answer"};
function gtAll(){const out=[],add=(x,v)=>x&&out.push(Object.assign({v:v.trim()},x));
  const go=(o,path)=>{for(const k of Object.keys(o)){const v=o[k];if(v&&typeof v==="object"&&!Array.isArray(v)){if(path.length<3)go(v,path.concat(k));continue}
    if(typeof v!=="string"||v.trim().length<8)continue;const f=(path[0]||k),r=path.slice(1).concat(path.length?k:[]);
    if(POEM(f)&&r.length){const pr=/^pair(.+)/.exec(r[0]);add({p:f,t:GT_POEM[r[0]]||(pr?"Comparison sentence":"Note"),go:"poem."+f},v)}
    else if(UN(f)&&r.length)add({p:"",t:`‘${UN(f).title}’: ${r[0]==="stretch"?"Stretch answer":"note"}`,go:"cold."+f},v);
    else if(GT_FROM[f])try{add(GT_FROM[f](r),v)}catch(e){}}};
  go(U.notes,[]);
  const plan=(P,id)=>{if(!P||typeof P!=="object")return;[["thesis","Thesis"],["essay","Answer"]].forEach(([k,t])=>{if(typeof P[k]==="string"&&P[k].trim().length>7)add({p:id,t:"Plan: "+t.toLowerCase(),go:"write"},P[k])})};
  plan(U.plan,planPoem(U.plan));if(PLAN_EACH&&U.notes.plans)Object.keys(U.notes.plans).forEach(id=>POEM(id)&&plan(U.notes.plans[id],id));
  return out}
const gtGroups=()=>{const A=gtAll();return POEMS.map(p=>({h:p.title,id:p.id,L:A.filter(x=>x.p===p.id)})).concat({h:"Not about one poem",id:"",L:A.filter(x=>!x.p)}).filter(g=>g.L.length)};
const gtT=x=>x.t+(x.b?`, with ‘${POEM(x.b).title}’`:"");
function gtHTML(){const G=gtGroups(),n=G.reduce((s,g)=>s+g.L.length,0);
  return `<section class="home-sec gt" id="gt"><h3 class="ghub-h">What you have written</h3>${n?`<p class="ghub-d">${n} piece${n===1?"":"s"} of writing from all over this guide, sorted by poem. Reading them again is good revision: can you make one of them more exact?</p>
   ${G.map((g,i)=>`<details class="gt-g"${G.length<3||g.id===S.lastPoem?" open":""}><summary>${g.id?emb(g.id):`<span class="gt-e" aria-hidden="true">✳</span>`}<b>${esc(g.h)}</b><span class="note">${g.L.length}</span></summary><ul>${g.L.map(x=>`<li><p class="gt-l">${esc(gtT(x))}</p><p class="gt-v">${esc(x.v)}</p><button type="button" class="btn sm" data-go="${x.go}" aria-label="Open: ${esc(gtT(x))}">Open</button></li>`).join("")}</ul></details>`).join("")}`
   :`<p class="ghub-d">When you type a sentence anywhere in this guide, it is gathered here under its poem.</p>`}</section>`}
const gtText=()=>{const G=gtGroups();return G.length?["","WHAT I HAVE WRITTEN"].concat(G.flatMap(g=>["",g.h.toUpperCase()].concat(g.L.map(x=>`${gtT(x)}: ${x.v}`)))).join("\n"):""};
{const _b=VIEWS.book;VIEWS.book=(a,b)=>{const h=_b(a,b),i=h.indexOf('<section class="home-sec');return i<0?h+gtHTML():h.slice(0,i)+gtHTML()+h.slice(i)}}
