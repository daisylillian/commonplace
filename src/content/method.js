/* The Method: one six-step routine for an unseen poem AND for a poem from the anthology. */
const METHOD = [
  {n:1, t:"First reading", s:"Surface",
   q:"Underline the question’s focus. Look at the title and the shape on the page. Read the whole poem once, pen down, before you annotate anything.",
   ask:"What is the poem about?", frame:"The poem is about … .",
   stretch:"What does the title make you expect, and does the poem keep that promise?",
   anth:"‘Follower’. Focus (growing up): underline it. The title names a role, not a person. One read: a son remembers following his father at the plough, and the last stanza turns it round.",
   unseen:"‘The Voice’ (Thomas Hardy). The title is a thing, not a person. One read: a man hears a dead woman’s voice calling him, and he cannot be sure it is her."},
  {n:2, t:"What seems to happen", s:"Surface",
   q:"Who speaks, to whom? Where, when? Say the situation in one plain sentence, and separate what is remembered, present and imagined.",
   ask:"What is the situation?", frame:"The speaker is talking to … about … .",
   stretch:"Is the speaker telling us everything? What is left out?",
   anth:"An adult speaker looks back at a childhood scene (‘My father worked with a horse-plough’), then moves to ‘today’. Nobody is addressed; we overhear a memory.",
   unseen:"A man speaks, and he addresses the woman he has lost (‘Woman much missed’). It is present tense, but it is about the past, and by the end he is walking on alone."},
  {n:3, t:"What’s surprising", s:"Depth",
   q:"Look for an odd word, a contrast, a change of tone or time. Mark the turn. Ask what does not fit your first reading.",
   ask:"What doesn’t fit the first reading?", frame:"At line … the tone changes from … to … .",
   stretch:"Which later line changes how the opening reads?",
   anth:"The first five stanzas admire the father (‘An expert.’). Then ‘But today’ flips it: ‘It is my father who keeps stumbling / Behind me’. The admiring poem ends on something heavier.",
   unseen:"The voice she calls with is lovely, then he doubts it: ‘Or is it only the breeze’. The final stanza drops into short, wavering lines. The certainty has gone."},
  {n:4, t:"A possible idea", s:"Depth",
   q:"Turn the surprise into an interpretation that answers the question. Use a hedge: ‘seems’, ‘may’, ‘suggests’.",
   ask:"What might the poem really be about?", frame:"The poem seems to suggest … .",
   stretch:"Write a second, competing reading. Which has more evidence?",
   anth:"One reading: growing up means that roles reverse, and the child who wanted to be like his father ends up carrying responsibility for him. Love here is admiration that becomes duty.",
   unseen:"One reading: grief keeps the dead alive in the memory, but only as an echo. He wants to believe she is calling, and he cannot make himself believe it."},
  {n:5, t:"Test it: patterns", s:"Depth",
   q:"Check repetition, contrasts, images, shifts, and the opening against the ending. Revise the idea if the patterns disagree with it.",
   ask:"Do the patterns support the idea?", frame:"The idea holds because … repeats / changes … .",
   stretch:"Find the pattern that complicates your idea.",
   anth:"Pattern: the father is ahead (‘I stumbled in his hob-nailed wake’) and the son behind. In the last stanza the word ‘Behind’ stays and the people swap. That supports ‘roles reverse’. Complication: ‘will not go away’ could be irritation or lasting love.",
   unseen:"Pattern: ‘call to me, call to me’ in line 1, ‘And the woman calling’ in the last line. The poem begins and ends on the call, but it starts with certainty and ends with her fading. That supports the idea."},
  {n:6, t:"Select, then name", s:"Method",
   q:"Pick three or four pieces of evidence you can explain: opening, turn, ending. Explode them. Name a method only now, and only if it explains the meaning.",
   ask:"Why this word, here?", frame:"The word ‘…’ suggests … , which shows … .",
   stretch:"Which single word carries the most weight, and why?",
   anth:"Opening: ‘His shoulders globed like a full sail strung’ (the simile makes him huge and powerful). Turn: ‘But today’. Ending: ‘will not go away’. Then name: a sail simile, a sharp turn, an open ending.",
   unseen:"Opening: ‘call to me, call to me’ (repetition makes the calling insistent, and a little desperate). Turn: ‘Or is it only the breeze’. Ending: ‘And the woman calling’. Name: repetition, a question, a changing line length."}
];
const METHOD_RULE = "Meaning first. A method matters only when it explains meaning.";

/* ---------- hedging bank ---------- */
const HEDGES = [
 {h:"Opening an interpretation", items:["The poem seems to suggest …","Perhaps the speaker …","This could imply that …","One way to read this is …","The poet may be inviting us to see …"]},
 {h:"Offering a second reading", items:["Alternatively, …","An alternative reading is that …","However, it could also suggest …","This is complicated by …","Another possibility is …"]},
 {h:"Tracking the turn", items:["At first … ; later, however, …","The poem shifts when …","By the final stanza, …","The ending revises the opening because …","What looked like … now reads as …"]},
 {h:"Method to meaning", items:["The word ‘…’ suggests …","Placing ‘…’ at the end of the line emphasises …","The repetition of ‘…’ makes … harder to ignore.","By choosing … rather than …, the poet …","The image of … presents … as …"]},
 {h:"Being precise about the voice", items:["The speaker seems …","The speaker’s attitude to … is …","We hear only the speaker’s version of …","The speaker may not be entirely reliable when …","The poem lets us see something the speaker does not."]},
 {h:"Comparing (27.2 and Section B)", items:["Both poets use … ; however, …","Whereas … , …","Similarly, …","In contrast, …","The same method has a different effect: …","Both poems suggest …, but they differ over …"]},
 {h:"Qualifying a claim", items:["This is only partly true, because …","To some extent, …","Although …, the poem also …","It would be too simple to say …","On one hand … ; on the other, …"]}
];

/* ---------- pitfalls (examiners’ reports and department KOs) ---------- */
const PITFALLS = [
 {x:"Feature-spotting: naming techniques without explaining them.", fix:"Choose 3–4 methods that explain the meaning. Method → meaning → question.", from:"Examiners 2023, 2024"},
 {x:"Retelling the poem line by line.", fix:"Start with an overall idea, then select. Analyse details; don’t paraphrase in order.", from:"Examiners 2024"},
 {x:"Bolting on context.", fix:"Section C has no marks for context. In Section B, use context only where it changes the reading.", from:"KO · Examiners 2024"},
 {x:"Swapping the poem for the poet’s life.", fix:"Say what the poem presents. Use biography only if it sharpens a reading you can already support from the words.", from:"Examiners 2024"},
 {x:"Ignoring the ending.", fix:"Ask what the ending makes you reconsider. Opening → turn → ending.", from:"KO"},
 {x:"‘The poet is lonely.’", fix:"Say ‘the speaker seems…’: the voice is constructed.", from:"Unseen KO"},
 {x:"‘This makes the reader feel sad.’", fix:"Name the tone, meaning or emphasis the choice creates.", from:"Unseen KO"},
 {x:"‘The enjambment makes it flow.’", fix:"Say what the line break emphasises, if it matters.", from:"Unseen KO"},
 {x:"Spending too long on 27.2.", fix:"It is worth 8 marks. One or two developed comparisons of methods, both poems in each.", from:"Examiners 2023, 2024"},
 {x:"Two mini-essays with no comparison.", fix:"Keep the question’s idea in every paragraph and use a connective to join the poems.", from:"Examiners 2023"},
 {x:"Choosing the comparison poem you remember best.", fix:"Choose the poem that fits the exact question. Test it against the four route tests.", from:"Examiners 2025"},
 {x:"Inventing a fact the poem does not give (a death, an illness, a gender).", fix:"Stay with what the words establish and use ‘may’ for the rest.", from:"Examiners 2023"},
 {x:"Assuming the mother in ‘Before You Were Mine’ has died.", fix:"Focus on who she was before motherhood.", from:"Examiners 2023"},
 {x:"One word discussed at length while the poem’s wider meaning is lost.", fix:"Zoom in on the word, then zoom out: what does it do for the whole poem?", from:"Examiners 2025"}
];
