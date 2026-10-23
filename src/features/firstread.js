/* ================= FIRST READING AND CONTENT NOTES =================
   First reading (S.first, under Reading tools): a poem you have not studied yet opens as a cold read, with title,
   poet and notes hidden, so the first meeting with every anthology poem is an unseen one. "Show the full page"
   or Mark as studied lifts it.
   Content notes: a quiet note above the few poems that deal with violence, control or the death of a parent, so nobody meets
   them unprepared. It never hides the poem. Switched off under Reading tools (S.cn); a note once read on a poem
   can be folded away for this visit. */
const CN={
  porph:"The speaker kills the woman he loves, and describes it calmly.",
  fb:"A young wife is chased, caught and locked in by her husband; the ending hints at sexual threat.",
  er:"The speaker imagines his dead parents waiting for him: a poem about death and grief."
};
V.cnOff=V.cnOff||{};
const cnNote=id=>S.cn&&CN[id]&&!V.cnOff[id]?`<p class="cnote" role="note"><span class="mono">Content note</span> ${esc(CN[id])} <button type="button" class="btn sm" data-act="cnFold" data-p="${id}">Fold this note away</button></p>`:"";
{const poemView=VIEWS.poem;VIEWS.poem=(a,b)=>{const pid=POEM(a)?a:S.lastPoem;if(S.first&&POEM(pid)&&!U.studied[pid]&&V.cold[pid]===undefined)V.cold[pid]=true;const html=poemView(a,b);const id=S.lastPoem;return cnNote(id)+html}}
ACT.cnFold=b=>{V.cnOff[b.dataset.p]=true;rerender()};
