/* Teachers page only. Practical strategies, drawn from the department briefs on inclusion, progression and examiner feedback.
   These are teaching applications, not AQA requirements and not proven interventions. */
const TEACH = [
 {k:"starters", h:"Lesson starters", note:"Five minutes, no prep, every lesson.", items:[
  {t:"Do Now retrieval", how:"Three questions on the board from the last lesson, last week and last term. Pupils answer without notes. Mark in pairs, then correct in a different colour."},
  {t:"One-sentence poem", how:"Pupils say what the poem is about in one plain sentence (‘The speaker …’). Compare two or three, and agree the best before any technique is named."},
  {t:"Which quotation fits?", how:"Show a question and two possible quotations. Pupils choose one and justify it in one sentence. Trains selection, the skill examiners keep asking for."},
  {t:"Same poems, new prompt", how:"Give a familiar pair and a new question. Pupils say which evidence must change, and why."},
  {t:"Choose a partner", how:"Give a named poem and a focus. In two minutes pupils pick a partner poem, give one reason and one difference."}
 ]},
 {k:"retrieval", h:"Retrieval and revision", note:"Retrieve before reopening the poem; correct errors; come back after a gap.", items:[
  {t:"Card for each poem", how:"One card per poem: speaker and situation, central idea, beginning–turn–ending, three flexible quotations, partners with a reason and a difference. Pupils rebuild it from memory, then check."},
  {t:"Spaced return", how:"Revisit each poem after a day, a week and a month. Keep it short: situation, turning point, one quotation."},
  {t:"Withhold the second poem", how:"Practise with the named poem printed and the second poem unseen, as in the exam. Pupils recall the situation, turn and two references without reopening the text."},
  {t:"Quotation triage", how:"List ten quotations. Pupils mark which they could use for ‘power’, ‘memory’, ‘family’. Most quotations serve two or three questions."},
  {t:"Blank quotation", how:"Give a quotation with the key word missing. Pupils supply the word and explain what it does."}
 ]},
 {k:"modelling", h:"Modelling and think-aloud", note:"Show the decision, not only the finished answer.", items:[
  {t:"Think aloud while choosing evidence", how:"‘This detail is interesting, but it does not answer this question. I will choose this other one because …’ Ask pupils to explain your choice before they write."},
  {t:"Repair an inference", how:"Show a paragraph that assumes something the words do not say (a death, an illness, a gender). Pupils find the assumption and rewrite with ‘may’."},
  {t:"Zoom in, zoom out", how:"Model a close reading of one word, then add one sentence on what it does for the whole poem."},
  {t:"Improve a paragraph live", how:"Take a 3-level paragraph and raise it one step in front of the class, saying what you are changing and why. Pupils then try the same move on a different pair."},
  {t:"The Method on a new poem", how:"Run the six steps aloud on a poem the class has not seen. Pause after each step and ask pupils to predict your next move."}
 ]},
 {k:"way-in", h:"Way in: making access easy without lowering the challenge", note:"Keep the question ambitious; find out which demand is getting in the way. Assess understanding with the poem in front of the pupil before assuming a memory problem.", items:[
  {t:"Match support to barrier", how:"Slow decoding: read aloud alongside visible text. Archaic words: teach a few in context. Confusing syntax: trace subject, verb and referent, then return to the original. Confused speaker or time: label who speaks and map remembered, present and imagined moments."},
  {t:"Plain-English first", how:"Use the paraphrase on the poem page to get the situation straight, then go back to the original for analysis. A paraphrase opens access but can lose rhythm and ambiguity."},
  {t:"Two-column grid", how:"For comparison overload: poem A in one column, poem B in the other, one row per idea. Say the link aloud, then write it."},
  {t:"Oral rehearsal", how:"If speech is stronger than writing: say the paragraph, record or scribe one sentence, then write it. Focus feedback on one sentence at a time."},
  {t:"Predictable routine", how:"Same steps each lesson: recall, read, check meaning, one move, write. Keep text uncluttered and give a manageable first action."},
  {t:"Scaffold, then fade", how:"Complete worked example → partly completed explanation → prompts → independent response. Keep access arrangements that are still needed, and fade only teaching scaffolds that are no longer needed."},
  {t:"Retain the original poem", how:"Use paraphrase to open access, not to replace the poem. The words, rhythm and line breaks are what pupils analyse."}
 ]},
 {k:"send", h:"Supporting pupils with SEND", note:"SEND needs differ widely. Follow the pupil’s profile and talk to the SENDCo; a timed poem response cannot diagnose a need.", items:[
  {t:"Small steps with examples", how:"Give examples and non-examples (‘this is a feature list; this explains meaning’). Guided practice before independent practice."},
  {t:"Frames that support but do not do the thinking", how:"A sentence starter may help at first. Check the pupil can select evidence and explain it themselves, then reduce the frame."},
  {t:"Reduce load, keep demand", how:"Cut reading volume, organisation or transcription barriers while keeping the inference and evaluation demanding. A diagnosis is not a ceiling."},
  {t:"Check access arrangements", how:"Classroom scaffolds do not automatically become exam entitlement. Check approved arrangements (for example a reader) with the SENDCo and exams officer, and practise them in normal working."}
 ]},
 {k:"eal", h:"Supporting pupils with EAL", note:"EAL is not SEND. Separate the interpretation from the English used to express it.", items:[
  {t:"Use the home language for ideas", how:"Allow annotation or discussion in the home language first, then build the English response."},
  {t:"Unpack the hard bits", how:"Explain contractions, archaic pronouns (‘thee’, ‘thy’), idiom and cultural references. Do not assume shared family structures, religious knowledge or ideas about romance."},
  {t:"Teach the language of analysis", how:"Give sentence stems as meaning-making tools: ‘The speaker recalls …’, ‘Both suggest … whereas …’. Use the Hedges and Compare frames pages."},
  {t:"Treat voice as a choice", how:"Accent, dialect and represented voice (‘Singh Song!’, ‘The Farmer’s Bride’) are language choices, not weakness. Pupils can bring sophisticated literary knowledge from another language."},
  {t:"Assess the modes separately", how:"Speaking, reading and writing can differ widely. Conversational fluency can hide difficulty with literary English."}
 ]},
 {k:"lower", h:"Supporting pupils who find the paper hard", note:"The goal is a secure, supported interpretation across both poems before terminology.", items:[
  {t:"Fix the situation first", how:"Speaker, relationship, literal meaning, time order. If a pupil cannot say what happens in plain words, no technique will help."},
  {t:"One poem pair, done well", how:"For a practice paragraph, start with one pair and one idea. Build the paragraph in four parts: point, quotation, what it suggests, link to the other poem."},
  {t:"Choose between two quotations", how:"Offer two references. Pupils choose the better fit and explain why. This builds selection rather than recall."},
  {t:"Make ‘what this suggests’ routine", how:"After every quotation, the sentence stem ‘This suggests …’. Check the stem is finished with an idea, not a repeat."},
  {t:"Rehearse the second poem", how:"Short, repeated retrieval of the second poem’s situation, turning point and evidence, so it can be used without reopening the text."},
  {t:"Build up the writing", how:"Rehearse orally, then one paragraph, then two, then a timed answer. Increase independence at each step."}
 ]},
 {k:"stretch", h:"Stretch", note:"Higher-band thinking: more argument, not more terms.", items:[
  {t:"Test a claim against a detail that complicates it", how:"Ask pupils to find the line that does not quite fit and decide whether to change the claim or explain the exception."},
  {t:"Speaker certainty versus reader doubt", how:"Where the speaker is sure, ask what the poem lets us question. ‘Porphyria’s Lover’ and ‘The Farmer’s Bride’ work well."},
  {t:"Same image, different meaning", how:"Pair two similar images (for example the swans and the hare) and explain why they lead to different ideas."},
  {t:"Refine the thesis as you go", how:"Rewrite the opening sentence after the second paragraph, then again at the end. The final version should be sharper."},
  {t:"Only credible readings", how:"A second reading helps only if it is evidenced. Repeated ‘perhaps’ does not make it exploratory."}
 ]},
 {k:"feedback", h:"Marking and feedback", note:"One bottleneck, one next step.", items:[
  {t:"Mark the whole response, then pick one fix", how:"Replace ‘more analysis’ with an action: ‘explain how the ending changes the opening image’. Pupils revise, then try the same move independently on another task."},
  {t:"Compare conditions", how:"Set the same kind of task with both texts available, with one poem withheld, and under full exam conditions. The gaps show whether the barrier is understanding, recall or writing."},
  {t:"Record the skill, not just the mark", how:"Note the level and the specific skill. Do not label a single paragraph with an invented GCSE grade; the grade comes from all the marks across both papers."},
  {t:"Common examiner themes", how:"Choosing a poem that fits the exact focus, selecting rather than retelling, keeping biography in its place, and saying what a method does for the whole poem."}
 ]},
 {k:"timing", h:"Planning a lesson sequence", note:"A suggested shape, not an AQA requirement.", items:[
  {t:"Poem in three passes", how:"Pass 1: situation. Pass 2: development (what changes, how the ending relates to the opening). Pass 3: construction (the details that make the reading convincing)."},
  {t:"Section C is the same routine", how:"The Method works for an anthology poem and an unseen poem. Use the same six steps in both so pupils practise one routine."},
  {t:"Protect the 24 marks", how:"Practise giving most time to the 24-mark answer and keeping the 8-mark comparison short. Examiners have reported pupils spending too long on the shorter task."}
 ]}
];

const TEACH_RES = [
 {h:"Printable ideas", items:[
  {t:"Poem card", d:"One A5 card per poem: speaker, situation, idea, beginning–turn–ending, three quotations, two partners. Pupils fill the blank version from memory, then check."},
  {t:"Quotation strips", d:"Cut a poem’s key quotations into strips. Pupils sort them by theme and by beginning, turn and ending."},
  {t:"Pair grid", d:"A two-column grid: idea, poem A evidence, poem B evidence, difference. One row per idea."},
  {t:"Method bookmark", d:"The six steps of the Method on a bookmark, with one frame per step."},
  {t:"Hedge ladder", d:"A strip of hedges, from ‘clearly’ to ‘perhaps’, for pupils to circle and use."},
  {t:"Plan template", d:"A four-box plan: the question’s focus, a comparative judgement, two or three supporting ideas, the ending."}
 ]},
 {h:"Offline activities", items:[
  {t:"Human timeline", d:"Pupils stand in a line for the beginning, turn and ending of a poem and say the speaker’s feeling at each point."},
  {t:"Tone graph", d:"Each pupil plots the poem’s tone from darkest to warmest and defends one peak or dip."},
  {t:"Partner market", d:"Pairs have two minutes to sell a partner poem for a given question, then the class votes on the best fit."},
  {t:"Question swap", d:"Pupils write a question in the AQA format for a poem and swap with a partner, who plans an answer."},
  {t:"Silent debate", d:"Two quotations on opposite sides of a sheet: pupils write ideas on each side, without talking, and then agree which reading has more evidence."},
  {t:"Read aloud, three ways", d:"Read a stanza as the speaker would say it, then flatly, then as someone arguing. Discuss what changes."}
 ]},
 {h:"AQA public pages (find by name)", note:"Search AQA’s website for these by name. Links are not given here, so that nothing goes out of date.", items:[
  {t:"AQA GCSE English Literature (8702): past papers and mark schemes finder", d:"Question papers, mark schemes and examiners’ reports for Paper 2. Public papers are available for most series; the most recent can be centre-only at first."},
  {t:"AQA GCSE English Literature specification (8702)", d:"Assessment objectives, paper structure and the list of poems in ‘Love and relationships’."},
  {t:"AQA ‘Past and present’ poetry anthology", d:"The official anthology text of the 15 poems, for exams from 2017."},
  {t:"AQA ‘Building skills and confidence with unseen poetry’", d:"AQA’s teaching resource for unseen poems, with sample poems and questions."},
  {t:"AQA examiners’ reports for Paper 2 (2023–2025)", d:"What examiners said about Section B and Section C. Useful for pupil feedback tasks."},
  {t:"AQA Paper 2 specimen materials", d:"The specimen question and mark scheme for Section B and Section C."}
 ]},
 {h:"Using this site", items:[
  {t:"Teachers page", d:"Use these strategies alongside the poem pages. The Do Now, Method and Compare pages are the most useful for starters."},
  {t:"Pupils’ resources", d:"The Resources page (in the Menu and in Settings) is the pupils’ shelf of videos, websites, podcasts and practice."},
  {t:"Unseen practice", d:"The unseen set pairs can be used as timed practice: first reading, 24-mark plan, then the 8-mark comparison."}
 ]}
];
