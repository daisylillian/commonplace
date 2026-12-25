/* ================= THROUGH THE YEAR =================
   A small seasonal charm hangs from the foot of the masthead on certain days, with one thing to tap. Advent (1 to 24
   December): a string of crayon lights, one more lit each day; the newest opens that day's door, a line from the fifteen
   to name (Which poem?) and keep. Then every light stays lit until Twelfth Night, and the star opens Christmas (New Year
   on 31 Dec and 1 Jan). Other days (YEAR_DAYS, src/content/year.js) hang the poem's own emblem. Nothing appears on
   arrival. Found days and doors are kept in U.notes.yr (an array of ids), already covered by saved work. */
const YR_ORDER=["halloween","advent","christmas","newyear","valentine","mothering","worldpoetry","exams","fathers","results","poetryday","birthdays"];
/* Easter Sunday (the anonymous Gregorian method), for Mothering Sunday, three weeks before it */
function yrEaster(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451);
 return new Date(y,Math.floor((h+l-7*m+114)/31)-1,((h+l-7*m+114)%31)+1)}
function yrToday(){const t=new Date(),y=t.getFullYear(),m=t.getMonth()+1,d=t.getDate(),n=m*100+d,day=new Date(y,m-1,d);
 const bd=Object.keys(BIRTHDAYS).find(id=>BIRTHDAYS[id][0]===n);
 if(bd&&m!==12)return {k:"birthday",p:bd};
 if(m===12&&d<=24)return {k:"advent",door:d};
 if(n===1231||n===101)return {k:"newyear"};
 if(n>=1225||n<=106)return {k:"christmas"};
 if(n>=1024&&n<=1031)return {k:"halloween"};
 if(n>=207&&n<=214)return {k:"valentine"};
 const week=s=>{const g=(s-day)/864e5;return g>=0&&g<=6};
 const ms=yrEaster(y);ms.setDate(ms.getDate()-21);if(week(ms))return {k:"mothering"};
 if(n>=319&&n<=323)return {k:"worldpoetry"};
 const oct=new Date(y,9,1);oct.setDate(1+((11-oct.getDay())%7));if(+oct===+day)return {k:"poetryday"};
 if(n>=818&&n<=828)return {k:"results"};
 const fd=new Date(y,5,1);fd.setDate(1+((7-fd.getDay())%7)+14);if(week(fd))return {k:"fathers"};
 if(n>=508&&n<=612)return {k:"exams"};
 return null}
function yrGot(){const a=U.notes&&U.notes.yr;return new Set(Array.isArray(a)?a.filter(x=>typeof x==="string"):[])}
function yrKeep(id){const f=yrGot();if(f.has(id))return false;f.add(id);U.notes.yr=[...f];save();return true}
const yrDoors=f=>[...f].filter(x=>/^a\d+$/.test(x)).length;
const yrBdays=f=>[...f].filter(x=>/^b-/.test(x)).length;
const yrDays=f=>YR_ORDER.filter(k=>k==="advent"?yrDoors(f)>0:k==="birthdays"?yrBdays(f)>0:f.has(k)).length;
/* the 24 doors: a fixed walk through the fifteen (4 steps at a time, so neighbours differ), first a middle anchor, then a last line */
function yrDoorLine(n){const i=((n-1)*4)%15,p=POEMS[i];if(!p)return null;const A=p.anchors||[];const a=n<=15?A[2]||A[0]:A[A.length-1];return a?{p,q:a[0]}:null}

/* ---------- the charm ---------- */
const YR_STAR='<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="M20 3L24.5 15H37L27 22.5L31 35L20 27.5L9 35L13 22.5L3 15H15.5Z"/></svg>';
const YR_BOW='<svg viewBox="0 0 40 30" aria-hidden="true" focusable="false"><path class="r" d="M20 9C14 2 4 1 3 7C2 13 12 14 20 11C28 14 38 13 37 7C36 1 26 2 20 9Z"/><path class="r" d="M18 11L11 28L16 25L18 29L20 12ZM22 11L29 28L24 25L22 29L20 12Z"/><circle class="k" cx="20" cy="10" r="3"/></svg>';
const YR_COL=["var(--rose)","var(--cornflower)","var(--mark)","var(--ok)"];
/* each bulb's place in the twinkle: scattered so neighbours never glow in step */
const YR_J=[3,19,7,17,11,20,9,2,21,14,1,12,6,16,10,5,23,15,4,22,13,0,8,18];
function yrTrim(){const old=document.getElementById("yr");if(old)old.remove();const T=yrToday();document.documentElement.classList.toggle("yr-xmas",!!T&&["advent","christmas","hogmanay","newyear"].includes(T.k));if(!T)return;const bar=document.querySelector(".bar");if(!bar)return;let h="";
 if(T.k==="advent"||T.k==="christmas"||T.k==="newyear"){const lit=T.k==="advent"?T.door:24;let w="M0 3";for(let i=0;i<24;i++)w+="Q"+(i*100+50)+" 24 "+(i*100+100)+" 3";
  h='<svg class="yr-wire" viewBox="0 0 2400 26" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="'+w+'" vector-effect="non-scaling-stroke"/></svg>';
  for(let i=1;i<=24;i++){const x=(4+(i-.5)*(92/24)).toFixed(2),st='left:'+x+'%;--i:'+i+';--j:'+YR_J[i-1]+';--c:'+YR_COL[i%4],cls="yr-b"+(i<=lit?" lit":"");
   h+=(T.k==="advent"&&i===lit)?'<button type="button" class="'+cls+' today" data-act="yrDoor" data-n="'+i+'" style="'+st+'" aria-label="A light for '+i+' December. Open today’s door"><i></i></button>':'<span class="'+cls+'" style="'+st+'" aria-hidden="true"><i></i></span>'}
  for(const k of [6,12,18]){h+='<span class="yr-orn" style="left:'+(4+k*(92/24)).toFixed(2)+'%" aria-hidden="true">'+YR_STAR+'</span>'}
  h+='<span class="yr-bow" aria-hidden="true">'+YR_BOW+'</span>';
  h+=T.k==="advent"?'<span class="yr-star" aria-hidden="true">'+YR_STAR+'</span>':'<button type="button" class="yr-star yr-tap" data-act="yrDay" data-k="'+T.k+'" aria-label="A paper star. '+(T.k==="newyear"?"Happy New Year":"Happy Christmas")+'">'+YR_STAR+'</button>'}
 else if(T.k==="birthday"){const p=POEM(T.p);h='<button type="button" class="yr-hang yr-tap" data-act="yrBday" data-p="'+p.id+'" aria-label="A charm hanging from the page: '+esc(p.poet)+' was born on this day"><i class="yr-str" aria-hidden="true"></i><span class="yr-emb">'+emb(p.id)+'</span></button>'}
 else{const D=YEAR_DAYS[T.k];if(!D||!POEM(D.p))return;h='<button type="button" class="yr-hang yr-tap" data-act="yrDay" data-k="'+T.k+'" aria-label="'+esc(D.name)+': a charm hanging from the page, the emblem of ‘'+esc(POEM(D.p).title)+'’"><i class="yr-str" aria-hidden="true"></i><span class="yr-emb">'+emb(D.p)+'</span></button>'}
 const d=document.createElement("div");d.id="yr";d.className="yr yr-"+T.k;d.innerHTML=h;bar.appendChild(d)}

/* ---------- the card (the flyleaf card's look, its own words) ---------- */
function yrCard(kick,title,body,acts){let c=$("#fly-card");if(!c){c=document.createElement("div");c.id="fly-card";c.className="fly-card";c.setAttribute("role","status");document.body.append(c)}
 c.innerHTML='<span class="d-tape" aria-hidden="true"></span><p class="fly-k">'+kick+'</p><h3>'+esc(title)+'</h3>'+body+'<div class="row">'+acts+'<button type="button" class="btn sm" data-act="flyClose">Close</button></div>';
 c.hidden=false;c.classList.remove("in");void c.offsetWidth;c.classList.add("in");clearTimeout(flyCard.t);
 const arm=()=>{clearTimeout(flyCard.t);flyCard.t=setTimeout(()=>{if(c.matches(":hover")||c.contains(document.activeElement))arm();else c.hidden=true},16000)};arm()}
const yrLines=q=>esc(q).replace(/ \/ /g,"<br>");
function yrRing(b){if(b&&!dQuiet()){b.classList.remove("rung");void b.offsetWidth;b.classList.add("rung")}}
ACT.yrDay=b=>{const k=b.dataset.k,D=YEAR_DAYS[k],P=D&&POEM(D.p);if(!P)return;yrRing(b.closest(".yr")?b:null);const isNew=yrKeep(k);
 yrCard(esc(D.name)+" · "+(isNew?yrDays(yrGot())+" of "+YR_ORDER.length+" days found":"found before"),D.title,'<blockquote>'+yrLines(D.q)+'</blockquote><p class="fly-src">‘'+esc(P.title)+'’, '+esc(P.poet)+'</p><p>'+esc(D.n)+'</p>',
  '<button type="button" class="btn sm" data-go="poem.'+P.id+'">Open the poem</button>')};
const yrEm=s=>esc(s).replace(/\*([^*]+)\*/g,"<em>$1</em>");
ACT.yrBday=b=>{const p=POEM(b.dataset.p),B=p&&BIRTHDAYS[p.id],A=p&&(p.anchors||[])[0];if(!B||!A)return;yrRing(b.closest(".yr")?b:null);yrKeep("b-"+p.id);
 yrCard("Born on this day in "+B[1],p.poet,'<blockquote>'+yrLines(A[0])+'</blockquote><p class="fly-src">‘'+esc(p.title)+'’, line '+A[1]+'</p><p>'+yrEm(B[2])+'</p>','<button type="button" class="btn sm" data-go="poem.'+p.id+'">Open the poem</button>')};
ACT.yrDoor=b=>{const T=yrToday(),max=T&&T.k==="advent"?T.door:24;const n=Math.max(1,Math.min(+b.dataset.n||1,max));const L=yrDoorLine(n);if(!L)return;yrRing(b.closest(".yr")?b:null);yrKeep("a"+n);if(n===23)yrKeep("b-bywm");
 yrCard("Advent · door "+n+" of 24","Which poem?",'<blockquote>'+yrLines(L.q)+'</blockquote><details class="yr-which"><summary>Name it, then check</summary><p class="fly-src">‘'+esc(L.p.title)+'’, '+esc(L.p.poet)+'</p></details><p>Then say what one word in it does.</p>'+(n===23?"<p>"+yrEm("Carol Ann Duffy was born on this day in 1955. "+BIRTHDAYS.bywm[2])+"</p>":""),
  '<button type="button" class="btn sm" data-go="poem.'+L.p.id+'">Open the poem</button>'+(n>1?'<button type="button" class="btn sm" data-act="yrDoor" data-n="'+(n-1)+'">← Door '+(n-1)+'</button>':"")+(n<max?'<button type="button" class="btn sm" data-act="yrDoor" data-n="'+(n+1)+'">Door '+(n+1)+' →</button>':""))};

/* ---------- Through the year, on the flyleaf ---------- */
{const _f=flyleafView;flyleafView=function(){const f=yrGot(),n=yrDoors(f);
 const row=(ok,t,r,i)=>'<li class="'+(ok?"got":"")+'"><span class="fly-n">'+i+'</span><div><p class="fly-t">'+(ok?"✓ "+t:"?")+'</p><p class="fly-r">'+r+'</p></div></li>';
 return _f()+'<section class="home-sec yr-list"><p class="kick">Through the year</p><p class="note">On certain days something hangs from the top of the page. Come back then and tap it. '+yrDays(f)+' of '+YR_ORDER.length+' days found.</p><ol class="fly-list">'+
  YR_ORDER.map((k,i)=>k==="advent"?row(n>0,"Advent: "+n+" of 24 doors opened","1 to 24 December: a light for each day, and a line to name",i+1):k==="birthdays"?row(yrBdays(f)>0,"Poets’ birthdays: "+yrBdays(f)+" of "+Object.keys(BIRTHDAYS).length,"Come back on a poet’s birthday. The dates are for you to find",i+1):row(f.has(k),esc(YEAR_DAYS[k].name)+": "+esc(YEAR_DAYS[k].title),f.has(k)?"‘"+esc(POEM(YEAR_DAYS[k].p).title)+"’":"Come back "+esc(YEAR_DAYS[k].when),i+1)).join("")+'</ol></section>'}}
yrTrim();
