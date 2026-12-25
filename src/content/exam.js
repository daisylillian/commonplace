/* ---------- exam facts (department figures in KOs, not AQA rules) ---------- */
const EXAM = {
  B:{name:"Section B", marks:30, aos:"AO1 12 · AO2 12 · AO3 6", mins:42, split:[["Plan",4],["Write",35],["Check",3]],
     stem:"Compare how poets present … in ‘[named poem]’ and in one other poem from ‘Love and relationships’.",
     real:{q:"Compare how poets present powerful feelings about love in ‘Neutral Tones’ and in one other poem from ‘Love and relationships’.", src:"AQA, June 2024, Paper 2"}},
  C1:{name:"27.1", marks:24, aos:"AO1 12 · AO2 12", mins:35, stem:"In ‘[title]’, how does the poet present [the speaker’s feelings about …]?"},
  C2:{name:"27.2", marks:8, aos:"AO2 only", mins:10, stem:"In both poems the speakers describe [a shared idea]. What are the similarities and/or differences between the methods the poets use to present these feelings?"},
  check:[
    "Have I answered the question on the paper, every part of it, with its exact focus?",
    "In Section B, have I compared, and given the second poem real analysis, not a quick mention?",
    "Have I made an argument, and supported it with short, exact references?",
    "Have I explained how the poets’ choices shape the meaning, not just named the methods?",
    "In 27.2, have I compared methods in both poems, and kept it short?",
    "Have I left time for every question? Section A, the modern text, is on the same paper and needs about 45 minutes."],
  C:{mins:45, split:[["Plan",7],["27.1 write",26],["Check",2],["Read poem B",3],["27.2",7]]},
  numbering:"Since June 2025, when a third anthology cluster joined the paper, the unseen questions have been numbered 28.1 and 28.2. This guide keeps the older numbers, 27.1 and 27.2: the tasks and marks are the same."
};

/* ---------- AO guide ---------- */
const AOS = [
  {k:"AO1", w:"12 in Section B · 12 in 27.1", h:"Argue", x:"A focused interpretation that answers the exact question, supported by relevant references. A short phrase or an accurate paraphrase can work."},
  {k:"AO2", w:"12 · 12 · all 8 of 27.2", h:"Analyse", x:"How choices of language, form, structure and voice create meaning. Use terminology when it explains; naming a method without its effect earns little."},
  {k:"AO3", w:"6 in Section B only", h:"Connect", x:"Ideas, perspectives and contexts that change the reading. Biography and detached facts add little. Never in Section C."},
  {k:"AO4", w:"none in poetry", h:"Not scored here", x:"No separate spelling and grammar marks in Sections B and C. Clear writing still helps your argument land."}
];

/* ---------- plain-English level ladders (paraphrased; NOT official AQA wording) ---------- */
const LADDER_NOTE = "These ladders are plain-English paraphrases of the AQA 8702 mark scheme, not official wording. Six question levels are not nine GCSE grades: your grade comes from all your marks across both papers.";
const LADDER_B = [
  {lv:6, b:"26–30", u:"21–24", word:"Convincing", q:"A convincing overall argument; precise evidence; insightful exploration of methods and meanings.", cmp:"Convincing exploration of the relationships between both poems, context and task."},
  {lv:5, b:"21–25", u:"17–20", word:"Thoughtful", q:"A thoughtful interpretation; well-chosen evidence woven in; detailed examination of effects.", cmp:"Thoughtful, developed comparison."},
  {lv:4, b:"16–20", u:"13–16", word:"Clear", q:"Clear, consistent explanation; effective evidence; methods linked to meanings.", cmp:"Clear comparison; relevant references."},
  {lv:3, b:"11–15", u:"9–12", word:"Explained", q:"Organised, relevant points; supporting references; some explanation of effects.", cmp:"Some explained comparison."},
  {lv:2, b:"6–10", u:"5–8", word:"Supported", q:"Supported relevant comments; identifies choices, with limited explanation.", cmp:"Supported, relevant comparisons."},
  {lv:1, b:"1–5", u:"1–4", word:"Simple", q:"Simple observations and details; mainly description or retelling.", cmp:"Simple connections; simple comments on context."}
];
const LADDER_C = [
  {lv:4, m:"7–8", q:"Insightful comparison analysing how methods create meanings."},
  {lv:3, m:"5–6", q:"Thoughtful comparison clearly explaining methods’ effects."},
  {lv:2, m:"3–4", q:"Clear links with comments comparing effects."},
  {lv:1, m:"1–2", q:"Simple connections or comments; identifies methods."}
];

/* ---------- Section B past questions (AQA wording as transcribed from the papers) ---------- */
const PASTQ_B = [
  {y:2017, series:"June 2017", q:"Compare how poets present growing up in ‘Mother, any distance’ and in one other poem from ‘Love and relationships’.", poem:"mad"},
  {y:2018, series:"June 2018", q:"Compare how poets present romantic love in ‘Singh Song!’ and in one other poem from ‘Love and relationships’.", poem:"ss"},
  {y:2019, series:"June 2019", q:"Compare how poets present romantic feelings in ‘Winter Swans’ and in one other poem from ‘Love and relationships’.", poem:"ws"},
  {y:2020, series:"2020 paper (summer exams cancelled)", q:"Compare how poets present family relationships in ‘Walking Away’ and in one other poem from ‘Love and relationships’.", poem:"wa"},
  {y:2021, series:"2021 paper (summer exams cancelled; set as 8702/1P)", q:"Compare how poets present strong feelings in romantic relationships in ‘The Farmer’s Bride’ and in one other poem from ‘Love and relationships’.", poem:"fb"},
  {y:2022, series:"June 2022 (set as 8702/1P)", q:"Compare how poets present ideas about the power of love in ‘Sonnet 29’ and in one other poem from ‘Love and relationships’.", poem:"s29"},
  {y:2023, series:"June 2023", q:"Compare how poets present relationships between parents and children in ‘Before You Were Mine’ and in one other poem from ‘Love and relationships’.", poem:"bywm"},
  {y:2024, series:"June 2024", q:"Compare how poets present powerful feelings about love in ‘Neutral Tones’ and in one other poem from ‘Love and relationships’.", poem:"nt"},
  {y:2025, series:"June 2025", q:"Compare how poets present feelings about growing up in ‘Follower’ and in one other poem from ‘Love and relationships’.", poem:"fol"},
  {y:2026, series:"May 2026 (reported; exact wording not verified)", q:"Reported focus: family relationships, with ‘Climbing My Grandfather’ as the printed poem. The exact AQA wording has not been confirmed.", poem:"cmg", note:"unverified"},
  {y:0, series:"AQA specimen (not a live exam)", q:"Compare how poets present attitudes towards a parent in ‘Follower’ and in one other poem from ‘Love and relationships’.", poem:"fol", note:"specimen"}
];
const PASTQ_NOTE = "Past questions show the shape of the task. They do not predict which poem or theme comes next: any of the 15 can be named.";

/* ---------- Section C past questions (24-mark wording as transcribed; 8-mark questions summarised) ---------- */
const PASTQ_C = [
  {y:2017, series:"June 2017", q:"In ‘Autumn’, how does the poet present the effects of the season of autumn?", poems:["Autumn (Alan Bold)","Today (Billy Collins)"], focus2:"speakers’ attitudes towards the seasons"},
  {y:2018, series:"June 2018", q:"In ‘On Aging’ how does the poet present the speaker’s attitudes to growing old?", poems:["On Aging (Maya Angelou)","Jessie Emily Schofield (Judy Williams)"], focus2:"attitudes to the effects of growing old"},
  {y:2019, series:"June 2019", q:"In ‘The Richest Poor Man in the Valley’, how does the poet present ideas about living a happy and contented life?", poems:["The Richest Poor Man in the Valley (Lindsay Macrae)","Nobody (Michael Laskey)"], focus2:"how to live your life"},
  {y:2020, series:"2020 paper (summer exams cancelled)", q:"In ‘I Am Offering this Poem’, how does the poet present the speaker’s feelings about love?", poems:["I Am Offering this Poem (Jimmy Santiago Baca)","The sun has burst the sky (Jenny Joseph)"], focus2:"the speakers’ feelings about love"},
  {y:2021, series:"2021 paper (set as Section B, Q07)", q:"In ‘A London Thoroughfare. 2 A.M.’ how does the poet present the speaker’s feelings about the city at night?", poems:["A London Thoroughfare. 2 A.M. (Amy Lowell)","November Night, Edinburgh (Norman MacCaig)"], focus2:"attitudes towards the city at night"},
  {y:2022, series:"June 2022 (set as Section B, Q07)", q:"In ‘Shoulders’, how does the poet present ideas about the importance of protecting and taking care of each other?", poems:["Shoulders (Naomi Shihab Nye)","Choices (Tess Gallagher)"], focus2:"protecting and taking care of things around us"},
  {y:2023, series:"June 2023", q:"In ‘Scaffolding’, how does the poet present the speaker’s feelings about their relationship?", poems:["Scaffolding (Seamus Heaney)","Yours (Daniel Hoffman)"], focus2:"feelings about the strength of romantic relationships"},
  {y:2024, series:"June 2024", q:"In ‘The washing never gets done’, how does the poet present ideas about daily life and connecting with the natural world?", poems:["The washing never gets done (Jaan Kaplinski)","A Day in Autumn (R. S. Thomas)"], focus2:"daily life and connecting with the natural world"},
  {y:2025, series:"June 2025 (labelled 28.1 / 28.2)", q:"In ‘Table’, how does the poet present feelings about home and family?", poems:["Table (Robert Hull)","Like a Beacon (Grace Nichols)"], focus2:"the speakers’ feelings about home and family"},
  {y:2026, series:"May 2026 (provisional)", q:"Reported poems: ‘Promise’ (Barbara Crooker) and ‘Dreams’ (Langston Hughes), on hopes for the future. Exact wording not verified.", poems:["Promise (Barbara Crooker)","Dreams (Langston Hughes)"], focus2:"hopes and dreams", note:"unverified"}
];
const PASTQ_C_NOTE = "The 24-mark wording is as printed on the papers. The 8-mark questions are summarised here: the real question is two sentences long and names both poems’ speakers.";

/* ---------- hypothetical Section B questions (teacher-written practice, NOT AQA papers or predictions) ---------- */
const HYPO_NOTE = "Teacher-written practice questions in the AQA format. They are not past papers and they do not predict anything.";
const HYPO_B = [
  {id:"Q02", poem:"wwtp", q:"Compare how poets present feelings about secrecy in relationships in ‘When We Two Parted’ and in one other poem from ‘Love and relationships’.", partners:["porph","lfy","fb"]},
  {id:"Q06", poem:"lp", q:"Compare how poets present attempts to persuade another person in romantic relationships in ‘Love’s Philosophy’ and in one other poem from ‘Love and relationships’.", partners:["s29","ss","porph"]},
  {id:"Q07", poem:"porph", q:"Compare how poets present power and control in romantic relationships in ‘Porphyria’s Lover’ and in one other poem from ‘Love and relationships’.", partners:["fb","ss","nt"]},
  {id:"Q10", poem:"lfy", q:"Compare how poets present connections between people who are physically apart in ‘Letters from Yorkshire’ and in one other poem from ‘Love and relationships’.", partners:["s29","mad","wwtp"]},
  {id:"Q13", poem:"er", q:"Compare how poets present memories of parents and family life in ‘Eden Rock’ and in one other poem from ‘Love and relationships’.", partners:["bywm","fol","cmg"]},
  {id:"Q16", poem:"s29", q:"Compare how poets present longing for an absent loved one in ‘Sonnet 29’ and in one other poem from ‘Love and relationships’.", partners:["lp","lfy","wwtp"]},
  {id:"Q20", poem:"nt", q:"Compare how poets present the lasting influence of unhappy memories of love in ‘Neutral Tones’ and in one other poem from ‘Love and relationships’.", partners:["wwtp","ws","fb"]},
  {id:"Q22", poem:"fb", q:"Compare how poets present the difficulties of understanding another person in a relationship in ‘The Farmer’s Bride’ and in one other poem from ‘Love and relationships’.", partners:["porph","ws","lfy"]},
  {id:"Q26", poem:"wa", q:"Compare how poets present the difficulty of allowing loved ones to become independent in ‘Walking Away’ and in one other poem from ‘Love and relationships’.", partners:["mad","fol","bywm"]},
  {id:"Q29", poem:"fol", q:"Compare how poets present changes in responsibility within families in ‘Follower’ and in one other poem from ‘Love and relationships’.", partners:["wa","mad","bywm"]},
  {id:"Q34", poem:"bywm", q:"Compare how poets present how children imagine their parents’ lives in ‘Before You Were Mine’ and in one other poem from ‘Love and relationships’.", partners:["er","fol","wa"]},
  {id:"Q37", poem:"ws", q:"Compare how poets present tension and reconciliation in romantic relationships in ‘Winter Swans’ and in one other poem from ‘Love and relationships’.", partners:["nt","s29","lp"]},
  {id:"Q40", poem:"ss", q:"Compare how poets present how romantic love challenges other people’s expectations in ‘Singh Song!’ and in one other poem from ‘Love and relationships’.", partners:["lp","fb","s29"]},
  {id:"Q44", poem:"cmg", q:"Compare how poets present discovering more about someone through a close relationship in ‘Climbing My Grandfather’ and in one other poem from ‘Love and relationships’.", partners:["bywm","porph","ws"]},
  {id:"Q31", poem:"mad", q:"Compare how poets present the balance between independence and family support in ‘Mother, any distance’ and in one other poem from ‘Love and relationships’.", partners:["wa","fol","bywm"]}
];

/* ---------- grade routes (named GRADE_ROUTES: ROUTES in compare.js holds the less obvious poem pairs) ---------- */
const GRADE_ROUTES = [
  {from:"3", to:"4", title:"From explained to clear", moves:[
    "Open with a one-sentence answer to the exact question, naming both poems, before you start explaining anything.",
    "Replace ‘this shows he is sad’ with the precise feeling plus the word that shows it: ‘regret’, ‘longing’, ‘pride’, ‘resentment’.",
    "After every quotation, write ‘This suggests …’ and finish the thought. A quotation without a follow-up is only half a point.",
    "Give the second poem the same space as the first: two quotations, each explained.",
    "Join the poems with a connective in every paragraph: ‘Similarly’, ‘In contrast’, ‘Whereas’.",
    "Use a short quotation (1–5 words) and zoom in on one word in it.",
    "Finish with two sentences that say what the two poems add up to, not a repeat of your introduction."],
   before:"In Follower the dad is strong. In Mother, any distance the mother is helping. Both are about families.",
   after:"Both poems show a parent and child working side by side, but in ‘Follower’ the child is dependent (‘I stumbled in his hob-nailed wake’), whereas in ‘Mother, any distance’ the child is trying to need the parent less."},
  {from:"4", to:"5", title:"From clear to thoughtful", moves:[
    "Make your opening an argument, not a summary: ‘Both poets present growing up as … but …’.",
    "Say what a method does to the idea, not only what it is: ‘The simile makes the father look powerful, which makes the reversal more painful’.",
    "Link each paragraph back to the question’s key word (growing up, power, memory) so the answer stays on target.",
    "Explain how the poem changes: compare an early image with a later one, or the opening with the ending.",
    "Use one hedged alternative reading per poem: ‘This could be affection or irritation’.",
    "Choose context that changes a reading, and tie it to a line. Drop any fact you cannot link to a quotation.",
    "Make the comparison say something precise: not ‘one is sad and one is happy’ but ‘one looks back, the other forward’."],
   before:"The simile ‘like a full sail’ is used to show the father is strong. In Mother, any distance there is a metaphor ‘Anchor. Kite.’ Both use imagery.",
   after:"The sail simile makes the father’s body drive the whole team, so the later ‘stumbling’ is a bigger fall. ‘Anchor. Kite.’ squeezes two roles into two words. Both poets use imagery to show the parent’s power, but Heaney then takes it away, while Armitage keeps it as a pull the speaker must resist."},
  {from:"6", to:"7", title:"Stretch: from thoughtful to convincing", moves:[
    "Build the whole answer on one big idea that both poems test, such as ‘growing up as a changing distance’.",
    "Use the ending to reread the opening. Show how the last line changes what the first image meant.",
    "Let the poems disagree: pose a question where each poem answers differently, and weigh the answers.",
    "Complicate your own claim with a detail that does not quite fit, then explain what it adds.",
    "Zoom out from a word to the form and structure, and say how the pattern makes the same point.",
    "Treat the speaker as a construction: ask what they leave out or cannot see.",
    "Keep the argument moving. Each paragraph should add to the idea, not repeat it with a new quotation."],
   before:"‘will not go away’ shows the father is still there. In Mother, any distance, ‘fall or fly’ shows the speaker is unsure.",
   after:"‘will not go away’ is the poem’s last and most open phrase: irritation and love both fit it, which is why the reversal feels earned rather than simple. ‘fall or fly’ is open in a different way: Armitage withholds the outcome, so his poem ends on possibility and Heaney’s on a burden that cannot be put down."}
];

/* ---------- examiner feedback, rewritten as pupil advice ---------- */
const FEEDBACK = [
  {x:"You pick a second poem because it is the one you know best.", fix:"Pick the poem that fits the exact words of the question. Ask: can I explain the focus in both poems, with two references each?", d:1},
  {x:"You write about one poem and add the other as an afterthought.", fix:"Plan evidence for both poems before you write, and give the second poem real analysis, not a quick mention.", d:1},
  {x:"You retell what happens in the poem.", fix:"Start each paragraph with a point about the question, then use a quotation to prove it. Never walk through the poem in order.", d:1},
  {x:"You assume something the poem does not say, such as that the mother in ‘Before You Were Mine’ has died.", fix:"Work out who speaks, to whom and when before you write. Use ‘may’ for anything the words do not settle.", d:1},
  {x:"You name a technique and stop.", fix:"Use the chain: quotation, method, meaning, link to the question. If the method does not explain anything, leave the label out.", d:1},
  {x:"You say the poems are ‘both about love’ or ‘both use nature’.", fix:"Say what each poem does with the idea. ‘Both use nature’ becomes ‘nature proves the argument in one and reflects decay in the other’.", d:2},
  {x:"Your quotations are long and you copy them out.", fix:"Use short quotations and explain the key word. You do not need to reproduce long passages perfectly.", d:1},
  {x:"The poet’s life takes over your paragraph.", fix:"Use biography only if it changes how you read a line, and tie it to a quotation. Otherwise leave it out.", d:2},
  {x:"You stay on a single word for so long that the poem’s wider meaning disappears.", fix:"Zoom in on the word, then zoom out: what does it do for the whole poem?", d:2},
  {x:"Your comparison is ‘one is positive and the other negative’.", fix:"Look for a more exact difference: looking back or forward, repair or loss, who speaks and who is silent.", d:2},
  {x:"You ignore the ending of the poem.", fix:"Ask what the last lines make you rethink about the opening. Endings often change the meaning of what came before.", d:2},
  {x:"Your answer is a list of separate points with no argument.", fix:"Write one comparative judgement in your plan, then make every paragraph develop it.", d:2},
  {x:"You treat the speaker as the poet, so ‘Hardy is bitter’ appears everywhere.", fix:"Write ‘the speaker seems bitter’. The voice is a construction, and sometimes the poem lets us see more than the speaker does.", d:2},
  {x:"You say every alternative reading with ‘perhaps’ but never test it against the text.", fix:"A second reading needs its own evidence. Name the detail that supports it and say which reading seems stronger.", d:3},
  {x:"Your context is memorised and bolted on.", fix:"Use a context point only where it opens up a particular line. If you can lift it out without damage, it is not working.", d:3},
  {x:"You write a long, careful first poem and rush the second.", fix:"Plan the time. Give both poems about equal space, and practise the full answer within the time.", d:2}
];

/* ---------- full Section B model answers (teacher-written; labelled as models, not AQA exemplars) ---------- */
const MODELS_NOTE = "These are teacher-written models, not AQA exemplars. Grade labels describe the quality of writing, not a guaranteed mark. Tags: [AO1] interpretation and evidence · [AO2] language, form and structure · [AO3] ideas and context · [CMP] comparison.";
const MODELS_B = [
 {g:"3", q:"Compare how poets present feelings about growing up in ‘Follower’ and in one other poem from ‘Love and relationships’. (June 2025)", poem:"fol", w:"mad",
  text:`In ‘Follower’ Heaney shows the speaker growing up by following his dad. At the start the speaker thinks his dad is amazing. He says “His shoulders globed like a full sail strung” which is a simile. This shows that his dad is big and strong like a sail on a ship. [AO2] The speaker looks up to his dad and wants to be like him, because he says “I wanted to grow up and plough”. [AO1]

Later the speaker says “I was a nuisance, tripping, falling”. This shows that when he was a child he got in the way and was clumsy. It makes him sound a bit embarrassed. [AO1] Then the poem changes with “But today”. Now it is the father “stumbling / Behind me”. This shows the roles have changed, because the dad is older and the son is the one in front. [AO1] Heaney grew up on a farm so he knew all about ploughing. [AO3]

In ‘Mother, any distance’ the poet also writes about growing up. The speaker is moving into a new house and their mum comes to help measure it. He says “Anchor. Kite.” which are two metaphors. An anchor keeps a boat in one place and a kite flies up high, so the mum is keeping him safe but he wants to fly away. [AO2] At the end the speaker says “to fall or fly”. This shows he is nervous about leaving home because he does not know if it will go well. [AO1]

Both poems are about growing up and both are about a parent and a child. [CMP] Both poets use metaphors and similes to show how they feel. [CMP] A difference is that in ‘Follower’ the speaker is looking back at when he was a child, but in ‘Mother, any distance’ the speaker is grown up and is leaving home now. [CMP] Another difference is that in ‘Follower’ the father ends up behind the speaker, but in ‘Mother, any distance’ the mum is still helping him. [CMP]

To conclude, both Heaney and Armitage show that growing up changes the relationship between a parent and child. In ‘Follower’ the dad goes from strong to stumbling. In ‘Mother, any distance’ the child is trying to be independent but still needs a mum. Both poems show that growing up can be hard and can make you feel both proud and scared. [AO1]`,
  lift:"To reach a 5: say what each choice suggests rather than only what it shows, link every paragraph to ‘feelings’ about growing up, and compare in the body of the answer, not only in one paragraph."},
 {g:"5", q:"Compare how poets present feelings about growing up in ‘Follower’ and in one other poem from ‘Love and relationships’. (June 2025)", poem:"fol", w:"mad",
  text:`Both Heaney and Armitage present growing up as a change in who depends on whom, but they feel differently about it: Heaney’s speaker looks back with admiration and a little guilt, whereas Armitage’s looks forward with nervous excitement. [AO1][CMP]

In ‘Follower’ growing up begins as imitation. The father is described as a huge, powerful figure: “His shoulders globed like a full sail strung”. The simile makes his body something that drives the whole team, and “globed” suggests he is rounded and strong. [AO2] The child wants to copy him (“I wanted to grow up and plough”), which suggests that to the boy, growing up simply means becoming his father. [AO1] However, “All I ever did was follow / In his broad shadow round the farm” suggests he was always behind and overshadowed; a shadow can protect, but it can also hide you. [AO2] The poem turns at “But today”, and “It is my father who keeps stumbling / Behind me, and will not go away” reverses the roles. The speaker is now the one with responsibility. “will not go away” is ambiguous: it may be irritation, or it may be the father’s influence refusing to fade. [AO1] Heaney grew up on a farm in County Derry, and words like “headrig” and “sock” show a skilled world of manual work that the speaker did not inherit. [AO3]

In ‘Mother, any distance’ growing up is also about distance, but it is chosen. The speaker measures a new home with his mother: “any distance greater than a single span / requires a second pair of hands”. This shows he still needs her while becoming independent. [AO1] “Anchor. Kite.” packs both feelings into two words: she is the safe weight and he is the thing that rises. The full stops separate them, as if the two roles cannot sit together. [AO2] The tape is “unreeling / years between us”, and the line break stretches the sentence across the gap as the distance stretches. [AO2]

Both poets use a shared physical task (ploughing, measuring) to show a parent and child working together. [CMP] In ‘Follower’, though, the child is always behind the parent, whereas in ‘Mother, any distance’ the speaker is the one moving away, “reporting metres, centimetres back to base”. [CMP] The endings differ too. Heaney ends with the parent behind the child, a settled reversal, but Armitage ends with “to fall or fly”, which leaves the outcome open. [CMP]

Overall, Heaney presents growing up as a reversal that brings loss and guilt, while Armitage presents it as a risk that is exciting and frightening at once. [AO1][CMP]`,
  lift:"To reach a 7: build the answer on one idea about growing up (such as changing distance), let the ending of each poem reread its opening, and weigh two readings of a key phrase against the evidence."},
 {g:"7", q:"Compare how poets present feelings about growing up in ‘Follower’ and in one other poem from ‘Love and relationships’. (June 2025)", poem:"fol", w:"mad",
  text:`Heaney and Armitage both present growing up as a shifting of distance between parent and child, but Heaney traces that distance closing and reversing, whereas Armitage holds it open between two possible futures. [AO1][CMP]

‘Follower’ begins in awe. The father’s shoulders are “globed like a full sail strung”, and the sail simile turns a human body into a force that moves the whole team, so that the child’s admiration is also a sense of scale. [AO2] The poem then spends two stanzas on his “expert” skill, and “An expert.” stands as a minor sentence that pauses the description to give the judgement its full weight. [AO2] Against this, the child is small and clumsy: “I stumbled in his hob-nailed wake”. The word “wake” makes the father a ship ploughing ahead, which extends the sail image and keeps the speaker behind. [AO2] Even his ambition is imitation: “I wanted to grow up and plough”. Yet “All I ever did was follow / In his broad shadow” is not quite pure admiration; “All I ever” may carry a hint of frustration at being second. [AO1] The turn at “But today” reverses the pattern, and “It is my father who keeps stumbling / Behind me” repeats the verb the child used of himself. The echo suggests an uncomfortable symmetry: the son has become what he once was, and the father is now the follower. [AO2] “will not go away” holds two readings. One is quiet irritation at a dependence. The other is love or memory that persists. The regular quatrains, which survive the reversal, support the second reading a little, as if the family pattern continues even when the roles change. [AO1][AO2] The poem’s world of horse-ploughing, with its “headrig” and “sock”, belongs to a way of working that sons did not always inherit, so the speaker’s growth may also be a drift away from his father’s life. [AO3]

‘Mother, any distance’ presents growing up as a measurement. “any distance greater than a single span / requires a second pair of hands” sounds like a rule, but it is also an admission that independence still needs help. [AO1] The domestic task grows into an emotional one, as “the acres of the walls, the prairies of the floors” make an ordinary room huge, and the exaggeration suggests the scale of the speaker’s feelings. [AO2] The tape “unreeling / years between us” shows time as a length that is paid out, and “Anchor. Kite.” holds the mother as steadying and restraining, the speaker as rising and unsupported. [AO2] The poem’s fifteen lines, grouped 4/4/7, may be a sonnet pushed past its limit, and the short last line, “to fall or fly”, can be read as the speaker reaching beyond the frame, though the poem never says he succeeds. [AO2]

The poems therefore differ most in time. [CMP] Heaney’s speaker looks back from a position of reversal and can see what his childhood hero has become, so his feeling is touched by guilt and tenderness. Armitage’s speaker is inside the change and cannot see its end, so his feeling is anxiety balanced against hope. [CMP] Both poets use a joint task to put parent and child in the same space, but Heaney’s task is finished and Armitage’s tape is still being reeled out. [CMP]

Heaney presents growing up as the point where admiration becomes responsibility; Armitage presents it as the point where support becomes something to leave. [AO1][CMP]`,
  lift:"To reach a 9: make the comparison the engine of every paragraph, treat the form and speaker as decisions the poet makes, and let a complicating detail change your thesis rather than simply decorate it."},
 {g:"9", q:"Compare how poets present feelings about growing up in ‘Follower’ and in one other poem from ‘Love and relationships’. (June 2025)", poem:"fol", w:"mad",
  text:`Both poems suggest that growing up does not end a parent’s hold; it renegotiates the distance. Heaney lets that distance collapse into reversal and then asks whether the reversal is a release or a burden, whereas Armitage keeps the distance as a live tension that is never resolved. [AO1][CMP]

In ‘Follower’ the opening makes growth look like proximity. The father’s “shoulders globed like a full sail strung / Between the shafts and the furrow”, and the sentence strings the man between the tools of his work, so that his body seems to be what holds the labour together. [AO2] The child’s wish, “to grow up and plough”, is then not ambition but mimicry, and Heaney lets the verbs betray it: the speaker wants to “close one eye, stiffen my arm”, copying the outward gesture before he has the skill. [AO1][AO2] The steady four-beat lines suggest a work-pace the child cannot match. [AO2] What is striking is that the speaker’s self-image is harsher than the father’s treatment: the father “rode me on his back”, yet the adult voice insists “I was a nuisance, tripping, falling, / Yapping always”. The harshness may be the son’s own, and the final stanza may be its repayment. [AO1] “But today / It is my father who keeps stumbling” returns the earlier “stumbled” with the roles swapped; the poem’s symmetry is exact, but its feeling is not. “Behind me, and will not go away” is the pivot of the whole poem. It can be heard as the exasperation of a grown child, or as the persistence of a father’s example that the speaker cannot, and perhaps does not want to, shake off. The unbroken quatrain form suggests the second: a pattern that survives the reversal rather than breaking under it. [AO1][AO2] Heaney’s world of “headrig” and “sock” was one his education carried him out of, which gives the reversal an extra edge: he followed his father, then left the plough for the pen, and the father follows him still. [AO3]

‘Mother, any distance’ begins from the same condition, dependence, but declines to resolve it. “any distance greater than a single span / requires a second pair of hands” reads as a law of physics and as an admission about love. [AO1] The inflated “acres” and “prairies” recast a household chore as the exploration of new territory. [AO2] Then the tape runs out: “unreeling / years between us”, where the line break holds back the object until the reader has felt the length. “Anchor. Kite.” compresses the whole relationship into two isolated nouns, and the full stops refuse to join them, so that safety and freedom are set side by side but never reconciled. [AO2] The form is a fifteen-line poem grouped 4/4/7, which may be a sonnet pushed past its limit, and the last short line, “to fall or fly”, may be the speaker’s reach beyond it, though the poem never confirms that he gets there. [AO2]

The two poems therefore ask different questions of the same situation. [CMP] Heaney asks what the child owes the parent who once led him; Armitage asks whether the child can leave a parent who still holds the other end of the tape. [CMP] Heaney’s speaker seems to know his answer and carries it as guilt and tenderness; Armitage’s does not, and the poem ends before it can. [CMP] [CMP] Yet both poems keep the parent present at the end: Heaney’s father “will not go away” and Armitage’s mother’s “fingertips still pinch / the last one-hundredth of an inch”. [CMP]

Perhaps the final difference is the most telling: Heaney’s poem ends on a reversal that has already happened, and Armitage’s on a departure that has not, and in both, growing up feels like the discovery that love and distance are made of the same material. [AO1][CMP]`,
  lift:"This is the ceiling for a model of this length: it keeps one idea alive from the first line to the last, compares at the level of ideas as well as images, and treats form, speaker and ending as choices that carry meaning."}
];

/* ---------- higher-band moves ---------- */
const STRETCH = [
  {t:"Argue, don’t describe", how:"Open with a claim that could be disagreed with, then spend the answer testing it. ‘Both poems present love as … but …’."},
  {t:"Let the ending reread the opening", how:"Choose an early image and show how the last lines change its meaning. ‘Behind me’ in the last stanza of ‘Follower’ answers ‘wake’ and ‘shadow’."},
  {t:"Comparing ideas, not images", how:"Don’t compare ‘a simile with a simile’. Compare what each poet is arguing, then use the method as evidence."},
  {t:"Hold two readings and weigh them", how:"Offer a second reading with its own evidence, then say which seems stronger and why. ‘will not go away’: irritation or persistence?"},
  {t:"Treat the speaker as a made voice", how:"Ask what the speaker cannot or will not see. In ‘Porphyria’s Lover’ the poem lets us see more than he does."},
  {t:"Zoom out from the word", how:"After a close reading of one word, say what it does to the whole poem’s shape or argument."},
  {t:"Make form carry meaning", how:"Don’t say ‘it is a sonnet’. Say what the form promises and what the poem does to it. ‘Mother, any distance’ runs a line past fourteen."},
  {t:"Use context as a lens, not a footnote", how:"Choose one idea or convention that changes how a line reads, name it once, and tie it to a quotation."},
  {t:"Find the detail that complicates you", how:"Look for the line that doesn’t fit your claim, and work it in. It often shows the poem is subtler than your thesis."},
  {t:"Say why the difference matters", how:"After a contrast, add one sentence on what it shows about the poets’ attitudes, not only about their techniques."}
];
