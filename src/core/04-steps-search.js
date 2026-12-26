/* =====================================================================
   STEP BY STEP
   A calmer route through Paper 2 poetry for pupils working towards a 4.
   Pupils pick one anthology poem (or one unseen pair) and take it through
   five short steps, one job each: Meet it, Feel it, Three lines, Write,
   Compare. Each page: read, a quick check, one sentence, three ticks; the
   extras are folded away. Progress is per poem, in U.sbs.ck[key][step];
   sentences in U.sbs.p[key]. The earlier shape (U.sbs.chk, U.sbs.read,
   U.sbs.write) is left untouched, so old saved work still reads.
   Quotations come from the poem records, or are whole lines of the text.
   ===================================================================== */

/* ---------- step 1 · the fifteen in plain English (start → end feeling) ---------- */
const SB_PLAIN={
 wwtp:{say:"A man remembers saying goodbye to a woman he loved in secret. Now people gossip about her, and the pain comes back.",a:"heartbroken",b:"still grieving"},
 lp:{say:"A man tries to persuade a woman to kiss him. He says everything in nature joins together, so they should too.",a:"playful",b:"pushing harder"},
 porph:{say:"A woman visits a man on a stormy night. He kills her so that she will be his for ever, and he thinks he has done nothing wrong.",a:"calm",b:"disturbingly calm"},
 s29:{say:"A woman thinks about the man she loves all the time. In the end she decides she would rather have him with her than only think about him.",a:"longing",b:"confident"},
 nt:{say:"A man remembers the day a relationship died, by a pond in winter. He learned a bitter lesson: love can lie.",a:"cold",b:"bitter"},
 lfy:{say:"Two people live far apart and lead very different lives. Their letters keep them close.",a:"thoughtful",b:"connected"},
 fb:{say:"A farmer tells the story of his young wife. She is frightened of him and runs away, and he wants her more and more.",a:"frustrated",b:"desperate"},
 wa:{say:"A father remembers watching his young son walk away from him towards school. He learns that letting a child go is part of love.",a:"pained",b:"accepting"},
 er:{say:"A man pictures his parents, young again, having a picnic by a stream. They call him to cross over and join them. It could be a memory, a dream or something more.",a:"calm",b:"strange and uncertain"},
 fol:{say:"A man remembers following his father, a skilled farmer, as a small boy. Now the father is old, and he is the one who follows.",a:"admiring",b:"uneasy"},
 mad:{say:"A young man measures his first home with his mother’s help. The tape measure between them is like their bond, as he gets ready to live on his own.",a:"affectionate",b:"nervous but hopeful"},
 bywm:{say:"A daughter imagines her mother as a young, carefree woman, before the daughter was born. She sees what her mother gave up to become a mum.",a:"admiring",b:"loving but possessive"},
 ws:{say:"A couple walk by a lake after an argument, not speaking. Seeing two swans together helps them make up.",a:"tense",b:"close again"},
 ss:{say:"A young shopkeeper leaves the shop to spend time with his new wife. Their love is fun, a little rebellious and worth more than money.",a:"playful",b:"tender"},
 cmg:{say:"A grandchild describes climbing their grandfather as if he were a mountain. At the top, they find his heart.",a:"curious",b:"full of love"}
};
const SB_FOUR=[["Who is speaking?","The speaker is …"],["Who to, and what is happening?","The speaker is talking to … about … ."],["How does it end?","By the end, the speaker feels … ."],["Which poem goes with it?","It pairs well with … because both … ."]];
const SB_HEADS={I:"Wanting someone, and being close to them.",D:"Being apart, losing someone, or a love ending.",P:"Who is in control in a relationship, and who is free.",F:"Parents, children and grandparents, and who we become.",M:"Remembering the past, and how people change."};
const SB_WHY=[
 ["wwtp","Sorrow at the goodbye","Trapped in grief","At line 25 we learn the love was secret, so he can never grieve in public. The grief has nowhere to go."],
 ["fol","The boy follows his father","The father follows him","‘But today’: the father has grown old, and the roles have swapped."],
 ["s29","Thinking about him","Wanting him there","She decides that her thoughts of him get in the way of the real man."],
 ["ws","Silent and apart","Hands joined","The swans show the couple how to stay together through rough weather."],
 ["wa","A painful memory","Acceptance","Thinking about it for years, he sees that letting go is a sign of love."],
 ["nt","One cold meeting","A rule about all love","Later heartbreak makes him see the pond as proof that ‘love deceives’."]
];

/* ---------- step 3 · one line per poem: the line itself (q, l), what it means, a key word, and the word the gap takes out.
   tools/check.mjs checks each line against the poem, and that both words are in it ---------- */
const SB_Q={
 wwtp:{q:"In silence I grieve,",l:26,mean:"They met in secret, so now he has to grieve alone, without telling anyone.",w:"grieve",d:"feel deep sadness, as when someone dies",gap:"grieve"},
 lp:{q:"what are all these kissings worth, / If thou kiss not me?",l:"15–16",mean:"His last words: everything in nature kisses, so what is it all worth if you won’t kiss me?",w:"kiss not me",d:"old word order for ‘do not kiss me’",gap:"kiss"},
 porph:{q:"That moment she was mine, mine, fair,",l:36,mean:"He repeats ‘mine’: he believes he owns her.",w:"mine",d:"belonging to me",gap:"mine"},
 s29:{q:"I think of thee! – my thoughts do twine and bud",l:1,mean:"She thinks about him all the time.",w:"thee",d:"an old word for ‘you’",gap:"think"},
 nt:{q:"Since then, keen lessons that love deceives,",l:13,mean:"He has learned that love lies and lets people down.",w:"deceives",d:"lies to; tricks",gap:"deceives"},
 lfy:{q:"our souls tap out messages across the icy miles.",l:15,mean:"By the end, ‘me’ and ‘you’ have become ‘our’: the letters join them.",w:"souls",d:"the deep, inner part of a person",gap:"souls"},
 fb:{q:"I’ve hardly heard her speak at all.",l:29,mean:"The bride almost never speaks: we only hear the farmer’s side.",w:"hardly",d:"almost not at all",gap:"speak"},
 wa:{q:"And love is proved in the letting go.",l:20,mean:"Loving your child means letting them leave.",w:"letting go",d:"allowing someone to leave; no longer holding on",gap:"letting"},
 er:{q:"They beckon to me from the other bank.",l:17,mean:"His parents wait across the stream, on the other side.",w:"bank",d:"the land along the side of a river or stream",gap:"bank"},
 fol:{q:"But today / It is my father who keeps stumbling",l:"22–23",mean:"These two words flip the poem: now the father follows the son.",w:"But",d:"a word that warns you something is about to change",gap:"today"},
 mad:{q:"Anchor. Kite.",l:8,mean:"His mother is the anchor that keeps him safe. He is the kite that wants to fly.",w:"Anchor",d:"a heavy weight that stops a ship drifting away",gap:"Kite"},
 bywm:{q:"Before you were mine",l:9,mean:"The daughter imagines her mother before she was born, when the mother’s life was her own.",w:"mine",d:"belonging to me",gap:"Before"},
 ws:{q:"like a pair of wings settling after flight.",l:20,mean:"At the end, the couple’s joined hands are like a pair of wings: together again.",w:"pair",d:"two things that belong together",gap:"wings"},
 ss:{q:"Is priceless baby –",l:58,mean:"His love is worth more than anything in the shop.",w:"priceless",d:"so valuable that no price is enough",gap:"priceless"},
 cmg:{q:"the slow pulse of his good heart.",l:27,mean:"The climb ends at his heart: what the grandchild finds is his love and kindness.",w:"heart",d:"also means kindness and love",gap:"heart"}
};

const SB_FEEL=[
 ["happy",[["joyful","full of happiness"],["content","calm and satisfied"],["elated","extremely happy and excited"]]],
 ["sad",[["mournful","full of grief"],["regretful","wishing something had not happened"],["wistful","sadly longing for something in the past"]]],
 ["angry",[["bitter","still hurt and angry, for a long time"],["resentful","angry about being treated unfairly"],["accusing","blaming someone"]]],
 ["worried",[["uneasy","feeling that something is wrong"],["anxious","very worried"],["uncertain","not sure"]]],
 ["loving",[["tender","gentle and caring"],["devoted","loving with complete loyalty"],["admiring","looking up to someone"]]],
 ["lonely",[["isolated","cut off from other people"],["abandoned","left alone by someone"],["yearning","wanting someone or something very much"]]]
];
/* ---------- plain English, stanza by stanza, for the poems that have it ---------- */
const SB_READ={
 wwtp:{n:"‘When We Two Parted’",by:"Lord Byron",
  stz:["When they said goodbye, they were silent and crying. Her face and her kiss were cold. He felt that the goodbye warned him about the sadness he feels now.",
   "That morning, cold dew fell on his forehead, like a warning. Now she has broken her promises, and people gossip about her. When he hears her name, he shares her shame.",
   "When people say her name, it sounds like a funeral bell to him. They don’t know how well he knew her. He will regret her for a long, long time.",
   "They met in secret, so now he grieves in secret. She could forget him, but he cannot forget her. If they met again in years to come, he would greet her with silence and tears."],
  what:{o:["A man remembers a secret love that ended, and he is still hurt.","A man is about to get married and feels nervous.","A man is at the funeral of a woman he loved."],a:0,why:"He looks back at a goodbye, and the pain has not gone away.",hint:"Look at the ‘knell’ in stanza 3: it is a comparison. Her name sounds like a funeral bell, but nobody has died."},
  fa:{o:["grieving","joyful","bored","relieved"],a:0,why:"‘In silence and tears’ and ‘Half broken-hearted’: he is grieving from the first lines.",hint:"Read stanza 1 again: ‘silence and tears’, ‘broken-hearted’."},
  fb:{o:["still grieving","happy again","forgiving","excited"],a:0,why:"The last line is ‘With silence and tears’: nothing has changed.",hint:"Read the last line. Does it sound happier than the start?"},
  turn:{o:["Line 13: ‘Thy vows are all broken,’","Line 1: ‘When we two parted’","Line 9: ‘The dew of the morning’"],a:0,why:"Sorrow turns to blame: ‘all’ her promises are broken.",hint:"Look for the first line where he blames her."},
  three:[
   {r:"Opening",l:2,q:"In silence and tears,",ask:"What does the word ‘silence’ suggest?",st:["The word ‘silence’ suggests ___ because ___."],m:"The word ‘silence’ suggests that they could not say how they felt, because the love was a secret."},
   {r:"The change",l:13,q:"Thy vows are all broken,",ask:"How does his feeling change here?",st:["Here, the speaker starts to feel ___ because ___."],m:"Here, the speaker starts to feel angry, because the word ‘all’ suggests she broke every promise she made."},
   {r:"Ending",l:32,q:"With silence and tears.",ask:"Why does the ending repeat line 2?",st:["The ending repeats ___, which shows ___."],m:"The ending repeats line 2, which shows that years have passed but his grief has not changed."}],
  open:"Line 25, ‘In secret we met’, explains all the silence. The love was secret, so the ‘silence’ of line 2 was not only grief: it was hiding."},
 voice:{n:"‘The Voice’",by:"Thomas Hardy",
  stz:["The speaker says that the woman he loved, who has died, is calling to him. She seems to be the woman she was at the start, when they were happy, not the woman she later became.",
   "He asks to see her as she was when she waited for him near the town, even wearing her old sky-blue dress.",
   "Then he doubts it. Perhaps it is only the tired wind blowing across the wet meadow, and she has faded away for ever.",
   "He stumbles forward. Leaves are falling, and a thin, cold wind blows through the thorn bush from the north. But he still hears the woman calling."],
  what:{o:["A man thinks he hears the voice of a woman he loved, who has died.","A man is walking into town to meet his girlfriend.","A woman is calling her husband home for dinner."],a:0,why:"He longs to hear and see her, but she is gone.",hint:"Look at stanza 3: is the voice really there?"},
  fa:{o:["longing","angry","bored","proud"],a:0,why:"‘Woman much missed’: he longs for her from the first line.",hint:"Read the first three words again."},
  fb:{o:["lost, but still listening","happy and calm","relieved","angry with her"],a:0,why:"He is ‘faltering’, yet the last line is ‘the woman calling’.",hint:"Read the last stanza. Is he steady? Has the voice stopped?"},
  turn:{o:["Line 9: ‘Or is it only the breeze in its listlessness’","Line 1: ‘Woman much missed, how you call to me, call to me,’","Line 8: ‘Even to the original air-blue gown!’"],a:0,why:"Hope becomes doubt: ‘only’ shrinks the voice to the wind.",hint:"Look for the line where he starts to doubt."},
  three:[
   {r:"Opening",l:1,q:"how you call to me, call to me,",ask:"Why repeat ‘call to me’?",st:["The repeated ‘___’ suggests ___ because ___."],m:"The repeated ‘call to me’ sounds like an echo, which suggests that he keeps hearing her voice, or wants to."},
   {r:"The change",l:9,q:"Or is it only the breeze in its listlessness",ask:"What does the word ‘only’ suggest?",st:["The word ‘only’ suggests ___ because ___."],m:"The word ‘only’ suggests that his hope is shrinking, because the voice might just be the wind."},
   {r:"Ending",l:16,q:"And the woman calling.",ask:"How does the poem end?",st:["The poem ends with ___, which shows ___."],m:"The poem ends with the woman still ‘calling’, which shows that he cannot let her go."}],
  open:"Line 3, ‘When you had changed from the one who was all to me’, shows that they had grown apart before she died. So his longing is also regret."},
 birthday:{n:"‘A Birthday’",by:"Christina Rossetti",
  stz:["The speaker says her heart is like a singing bird, an apple tree heavy with fruit, and a shell in a calm sea. Her heart is happier than all of these, because the person she loves has come to her.",
   "She gives orders: build a platform of silk and soft feathers, hang it with fur and purple, and decorate it with doves, fruit, peacocks, gold and silver. This is the ‘birthday’ of her life, because her love has come."],
  what:{o:["A woman celebrates because the person she loves has come to her.","A woman is planning her own birthday party.","A woman is sad because her love has left her."],a:0,why:"Her joy comes from love: ‘my love is come to me’.",hint:"Read the last line of each stanza. Why is she so happy?"},
  fa:{o:["joyful","nervous","lonely","bitter"],a:0,why:"A ‘singing bird’ and a tree full of fruit: she is joyful from the start.",hint:"What do a singing bird and a tree full of fruit suggest?"},
  fb:{o:["celebrating","doubtful","sad","bored"],a:0,why:"She orders a grand celebration: her joy becomes public.",hint:"Read stanza 2: what does she ask people to build?"},
  turn:{o:["Line 9: ‘Raise me a dais of silk and down;’","Line 1: ‘My heart is like a singing bird’","Line 7: ‘My heart is gladder than all these’"],a:0,why:"She stops comparing and starts giving orders.",hint:"Look for the first line where she tells someone to do something."},
  three:[
   {r:"Opening",l:1,q:"My heart is like a singing bird",ask:"What does the simile suggest?",st:["The simile ‘___’ suggests ___ because ___."],m:"The simile ‘like a singing bird’ suggests that her heart is so happy it wants to sing."},
   {r:"The change",l:9,q:"Raise me a dais of silk and down;",ask:"What changes here?",st:["Here, the speaker starts to ___, which suggests ___."],m:"Here, the speaker starts to give orders, which suggests that her joy is so big it must be celebrated in public."},
   {r:"Ending",l:16,q:"Is come, my love is come to me.",ask:"Why does the poem end like this?",st:["The ending repeats ___, which shows ___."],m:"The ending repeats the last words of stanza 1, which shows that she is certain: her love has really come."}],
  open:"Line 15, ‘the birthday of my life’, shows that the title is a metaphor: love makes her feel as if her life has just begun."}
};

const SB_VERBS=[["presents","shows someone or something in a certain way","Byron presents the speaker as heartbroken."],["suggests","hints at a meaning","The word ‘knell’ suggests death."],["shows","makes something clear","The last line shows that nothing has changed."],["implies","suggests without saying it directly","‘Colder thy kiss’ implies that her love has gone."],["emphasises","makes something stand out","The repetition emphasises how much he misses her."],["contrasts","shows a difference","Sheers contrasts the storm with the calm swans."]];
const SB_SHAPE=[
 {n:"Section B",m:EXAM.B.mins,b:[["Plan",4,"Underline the focus. Choose poem B. Pick two or three lines from each poem."],["Poem A",12,"Two paragraphs, four jobs each."],["Poem B",12,"Two paragraphs. Start with ‘Similarly,’ or ‘In contrast,’."],["Both",11,"One paragraph: one way they are similar, one way they differ."],["Check",3,"Focus words? Both poems? ‘Because’?"]]},
 {n:"28.1",m:EXAM.C1.mins,b:[["Plan",7,"Read it three times: what happens, how it feels, three lines."],["Opening",9,"Your first sentence answers the question. Then the opening lines."],["The change",9,"Where the feeling changes, and why."],["Ending",8,"How it ends, and what that shows."],["Check",2,"Question? Evidence? Explained?"]]},
 {n:"28.2",m:EXAM.C2.mins,b:[["Read B",3,"Read the 28.2 question first. What is poem B’s attitude?"],["Compare",7,"One or two comparisons. Both poems in each, one method each."]]}
];
const SB_STUCK=[
 ["I don’t understand the unseen poem.","Title + speaker + one feeling. Then write about the parts you do understand."],
 ["I can’t remember a quotation.","Describe the moment: ‘At the end of the poem, the father stumbles behind his son.’ Then explain it."],
 ["I can’t name the technique.","Write ‘the word…’, ‘the image of…’ or ‘the ending…’. Then say what it suggests."],
 ["I’ve lost the question.","Write: ‘The poet presents [the focus] as…’ and carry on."],
 ["I can’t choose a poem for Section B.","Choose the one where you know two or three lines that fit the focus, not just your favourite."],
 ["I’m running out of time on 28.2.","One comparison is enough to start: both poems, one method each, one comparison word."]
];
const SB_CMP={
 nt:"Both Byron and Hardy present a break-up that still hurts years later, but Byron’s speaker is still grieving in ‘silence’, whereas Hardy’s has decided that ‘love deceives’.",
 ws:"Both poems begin in silence, but while Byron’s speaker stays trapped in it, the couple in ‘Winter Swans’ end with their hands joined like ‘a pair of wings’.",
 lp:"Where Shelley’s speaker wants a kiss that has not happened yet, Byron’s remembers a kiss that went cold: ‘Colder thy kiss’."
};
const SB_CONN=["Both","Similarly,","whereas","In contrast,","However,"];

/* ---------- the five steps: the same five jobs for any poem ---------- */
/* h: the job on an anthology poem; hu: the job on an unseen pair. short / shortU: "In short", three lines each. */
const SB_PAGES=[
 {id:"meet",n:1,t:"Meet it",h:"Say what happens",hu:"Read it once",ao:["AO1"],goal:"You can say what the poem is about in one sentence.",
  short:["Read the plain-English version first.","Then read the poem once, without stopping.","Say what happens in one sentence."],
  shortU:["You have never seen this poem. That is fine.","Read it once, all the way through, without stopping.","Then say what happens in one sentence."],
  chk:["I have read the whole poem once, without stopping.","I can say who is speaking.","I can say what happens in one sentence."],chk5:"I can say what the poem might really be about."},
 {id:"feel",n:2,t:"Feel it",h:"Track the feeling",hu:"Track the feeling",ao:["AO1","AO2"],goal:"You can say how the speaker feels at the start and at the end, and where it changes.",
  short:["Poems move. A feeling at the start becomes something else.","Find the start feeling and the end feeling.","Then find the line where it turns."],
  shortU:["Read it again. This time, listen for the feeling.","Find the start feeling and the end feeling.","Then find the line where it turns."],
  chk:["I can say how the speaker feels at the start.","I can say how the speaker feels at the end.","I can point to the line where the feeling changes."],chk5:"I can explain why the feeling changes, not just that it does."},
 {id:"lines",n:3,t:"Three lines",h:"Keep three lines",hu:"Pick three lines",ao:["AO1","AO2"],goal:"You know three short lines, and what one word in them suggests.",
  short:["You don’t need lots of quotations.","Three short lines, known well, are enough.","Then explain one word."],
  shortU:["In the exam, the poem is in front of you.","Pick three short lines: near the start, the change and the end.","Then explain one word."],
  chk:["I can say one line from memory.","I can say what it means in plain English.","I can explain one word with ‘suggests’."],chk5:"I can explain why that word, and not another."},
 {id:"write",n:4,t:"Write",h:"Write one paragraph",hu:"Write for 28.1",ao:["AO1","AO2"],goal:"You can write one paragraph that does four jobs.",
  short:["A good paragraph does four jobs.","Point, evidence, explain, link.","Your sentences from Steps 2 and 3 are already half of it."],
  shortU:["28.1 asks about one unseen poem, for 24 marks.","Each paragraph does four jobs: point, evidence, explain, link.","Your sentences from Steps 2 and 3 are already half of it."],
  chk:["I can write a point that answers the question.","I can explain a quotation with ‘which suggests’ or ‘because’.","I can link to another part of the poem."],chk5:"I can add a sentence that says why it matters."},
 {id:"pair",n:5,t:"Compare",h:"Compare two poems",hu:"Compare for 28.2",ao:["AO1","AO2","AO3"],goal:"You can write one sentence about both poems, with a comparison word.",
  short:["Section B: this poem, and one more from memory.","Choose a partner that fits the question.","Write about both, with ‘whereas’ or ‘similarly’."],
  shortU:["28.2 compares the two unseen poems, for 8 marks.","Talk about methods: what each poet does.","One or two good comparisons are enough."],
  chk:["I can name a partner poem and say why it fits.","I can write one sentence about both poems.","I can use a comparison word: ‘whereas’, ‘similarly’ or ‘however’."],chk5:"I can compare the poets’ methods, not just the stories."}
];
const SB_IDS=SB_PAGES.map(P=>P.id);
const SB_OLD={poems:"meet",quotes:"lines",read:"feel",exam:"pair"};
const SB_AOT={AO1:"AO1: answer the question and use evidence",AO2:"AO2: explain the poet’s choices",AO3:"AO3: context that changes the reading (Section B only)"};
const SB_JOBS=[
 {k:"p",n:"Point",d:"Answer the question in one sentence.",st:["The poet presents ___ as ___."]},
 {k:"e",n:"Evidence",d:"A short quotation, or describe the moment.",st:["This is clear when the speaker says ‘___’."]},
 {k:"x",n:"Explain",d:"What one word suggests, and why.",st:["The word ‘___’ suggests ___ because ___."]},
 {k:"l",n:"Link",d:"Link to another part of the poem.",st:["Later in the poem, ___, which shows ___."]}
];
const SB_DEVJOB={k:"d",n:"Develop",d:"Towards a 5: say why it matters.",st:["This matters because ___."]};

/* ---------- teacher notes ---------- */
const SB_TN={
 meet:"Read the plain-English sentence aloud, then the poem, then let pupils try the check on their own. Accept a spoken sentence first; the written one can follow. For quick retrieval, give a title and ask for who speaks and what happens.",
 feel:"The feeling line is a picture of the poem’s tone, one point per stanza. Ask pupils to read the turn line aloud in two voices, before and after. ‘At the start…, but by the end…’ is the sentence most pupils need for a 4.",
 lines:"Three lines per poem is enough for a 4. Drill recognition first (the gap check), then recall (cover and say). Accept ‘describe the moment’ in class so pupils have practised it before the exam.",
 write:"The boxes keep what pupils wrote in Steps 2 and 3, so the paragraph builds itself. Let pupils say each sentence before they write it. ‘Join it up’ shows the paragraph whole: good for a visualiser.",
 pair:"Practise choosing the partner before writing anything: which poem fits the focus, and which lines? One sentence with ‘whereas’ is a good exit ticket. On the unseen route, set 28.2 as a ten-minute task to protect 28.1 time."
};
const SB_DIAG=[
 ["Retells the poem line by line","Ask for the poem in one sentence: who, what, how it ends","Step 1: Meet it","meet"],
 ["Uses ‘sad’ and ‘happy’ for everything","Ask for one sharper word per paragraph","Step 2: sharper feeling words","feel"],
 ["Ignores the ending","Ask how the poem ends, and how that differs from the start","Step 2: Feel it","feel"],
 ["Knows the poems, not the lines","Allow ‘describe the moment’: does the answer improve?","Step 3: Three lines","lines"],
 ["Explains the whole line, not one word","Ask which single word does the work","Step 3: the word that does the work","lines"],
 ["Lists techniques without explaining them","Ask ‘which suggests…?’ after every technique","Step 4: the because check","write"],
 ["Strong aloud, weak on paper","Scribe the spoken answer into the four boxes, then join it up","Step 4: Write","write"],
 ["Writes about one poem only in Section B","Ask for one sentence with ‘whereas’","Step 5: Compare","pair"],
 ["Brings context into Section C","Remove the context sentence: is anything lost?","Unseen route, Step 4","write"]
];
const SB_EAL=[
 "Every step opens with a plain-English version. Read it aloud first, then the poem.",
 "Dotted words in the poem carry meanings. ‘Add to my words’ saves a word to My commonplace book, with a box for the meaning in the pupil’s home language.",
 "Hear it reads any box aloud in a British English voice. The speed is in Reading tools.",
 "Sentence starters (purple) give the grammar of analysis: ‘The word … suggests … because …’. Let pupils say the sentence before they write it.",
 "Pre-teach the old words before reading Byron, Shelley or Browning: thee, thy, thou, thine, o’er.",
 "Let pupils plan or talk in their home language, then write in English. Ideas come first; precise vocabulary follows."
];
const SB_SEND=[
 "One job per page. The page has the same four parts every time: read, check, your sentence, ticks.",
 "Extras are folded away, so the page stays short. Open them one at a time, or not at all.",
 "Every check has three options, and a wrong answer can be tried again with a hint.",
 "Reading tools: Clear reading (a plainer font, larger text), text size, colour overlays, a reading ruler and calmer motion. Settings stay on this device.",
 "Three ticks per step make progress small and visible, poem by poem.",
 "The four jobs can be done aloud, scribed, or typed before they are handwritten."
];
const SB_SESS=[["1","Steps 1 and 2","One poem: plain English, read it once, then the feeling line."],["2","Step 3","Three lines from the same poem: the gap check, then cover and say."],["3","Step 4","Build the paragraph from the Step 2 and 3 sentences; join it up."],["4","Step 5","Choose a partner; one sentence with ‘whereas’."],["5","Unseen, Steps 1 to 3","A new pair: read once, track the feeling, pick three lines."],["6","Unseen, Steps 4 and 5","A 28.1 paragraph, then a ten-minute 28.2."]];

/* ---------- state and helpers ---------- */
V.sb={open:{},mc:{},ord:{},det:{},join:{},ww:{},plain:true,pw:{}};
V.sbFrom=null;
const SB_TL={m:"Must know",u:"Useful",x:"Stretch"},SB_D={m:1,u:2,x:3};
const sbIsU=k=>/^s\d\d$/.test(k||"");
const sbSets=()=>UNSEEN_SETS.filter(s=>UN(s.a)&&visible(UN(s.a)));
function sbKey(){const k=U.sbs.poem;return (k&&(POEM(k)||(sbIsU(k)&&UNSEEN_SETS.some(s=>s.id===k))))?k:"wwtp"}
function sbSet(k){return UNSEEN_SETS.find(s=>s.id===k)}
function sbName(k){if(sbIsU(k)){const s=sbSet(k),A=UN(s.a);return "‘"+A.title+"’"+(s.b&&UN(s.b)?" + ‘"+UN(s.b).title+"’":"")}return "‘"+POEM(k).title+"’"}
function sbChk(k){const all=U.sbs.ck||(U.sbs.ck={});k=k||sbKey();return all[k]||(all[k]={})}
function sbDone(id,k){const c=(((U.sbs.ck||{})[k||sbKey()])||{})[id]||[];return c.slice(0,3).filter(Boolean).length}
function sbKept(k){return SB_IDS.filter(id=>sbDone(id,k)===3).length}
function sbNextStep(k){const P=SB_PAGES.find(P=>sbDone(P.id,k)<3);return P?P.id:"meet"}
const sbTier=t=>`<span class="sbt" data-t="${t}"><i aria-hidden="true"></i>${SB_TL[t]}</span>`;
const hearBtn=(t,l)=>`<button type="button" class="sbhear" data-act="say" data-t="${esc(t)}" aria-label="${esc(l||"Hear it read aloud")}">${IC.hear}<span>Hear it</span></button>`;
const sbStems=st=>`<p class="sbstem"><span class="mono">Start with</span>${st.map(esc).join(' <span class="sbor">or</span> ')}</p>`;
function sbModel(id,text,lab){const o=!!V.sb.open[id];return `<div class="sbmw"><button type="button" class="btn sm" data-act="sbShow" data-id="${id}" data-lab="${esc(lab||"Show the model")}" aria-expanded="${o}" aria-controls="${id}">${o?"Hide":esc(lab||"Show the model")}</button><div class="sbmodel" id="${id}"${o?"":" hidden"}><p>${esc(text)}</p></div></div>`}
function sbMC(key,ask,opts,ans,why,hint){
  if(!V.sb.ord[key])V.sb.ord[key]=shuffle(opts.map((_,i)=>i));
  const pick=V.sb.mc[key],done=pick!==undefined,ok=pick===ans,fid2="fb-"+key.replace(/[^\w-]/g,"-");
  return `<div class="sbmc"><p class="sbask">${esc(ask)}</p><div class="sbopts" role="group" aria-label="${esc(ask)}">${V.sb.ord[key].map(j=>`<button type="button" class="opt${done&&ok&&j===ans?" right":""}${done&&!ok&&j===pick?" wrong":""}" data-act="sbPick" data-k="${esc(key)}" data-j="${j}"${done&&ok?" disabled":""}>${esc(opts[j])}</button>`).join("")}</div>${done?`<p class="sbfb ${ok?"ok":"bad"}" id="${fid2}" tabindex="-1"><b>${ok?"Yes.":"Not quite."}</b> ${esc(ok?why:(hint||"Look again, then try another answer."))}</p>`:""}</div>`;
}
function refocus(sel){requestAnimationFrame(()=>{const el=$(sel);if(el&&!el.disabled)el.focus({preventScroll:true})})}
function rr(sel){rerender();if(sel)refocus(sel)}
function stzOf(p,line){const t=textOf(p);let n=0;for(let i=0;i<t.stanzas.length;i++){n+=t.stanzas[i].length;if(line<=n)return i}return 0}
const sbLine=(p,l)=>allLines(p)[(+l||1)-1]||"";
const sbSur=p=>{const n=String(p.poet||"").replace(/^(Lord|Sir)\s+/,"").split(" ");return n[n.length-1]};
/* two other poems, chosen without randomness so the options stay put between visits */
const sbOthers=(id,f)=>{const i=POEMS.findIndex(p=>p.id===id),out=[];for(let s=5;out.length<2&&s<20;s+=3){const q=POEMS[(i+s)%15];if(q.id!==id&&!out.includes(q)&&(!f||f(q)))out.push(q)}return out};
const sbUOthers=(id,f)=>{const L=UNSEEN.filter(u=>u.id!==id&&visible(u)&&(!f||f(u)));const i=UNSEEN.findIndex(u=>u.id===id);return [L[(i+3)%L.length],L[(i+7)%L.length]].filter((x,j,a)=>x&&a.indexOf(x)===j)};
/* a folded extra: tier t (m/u/x), remembers whether it is open */
function sbFold(t,id,h,body,open){const o=V.sb.det[id]!==undefined?V.sb.det[id]:!!open;return `<details class="sbfold" data-t="${t}"${t!=="m"?` data-d="${SB_D[t]}"`:""} data-sbd="${id}"${o?" open":""}><summary><i class="sbdot" data-t="${t}" aria-hidden="true"></i><span>${h}</span>${t!=="m"?`<span class="sbft">${SB_TL[t]}</span>`:""}</summary><div class="sbfb2">${body}</div></details>`}
document.addEventListener("toggle",e=>{const d=e.target;if(d&&d.matches&&d.matches("details[data-sbd]"))V.sb.det[d.dataset.sbd]=d.open},true);
/* the poem, with line numbers, dotted words and (for anthology poems) plain English under each line */
function sbPoem(p,opt){opt=opt||{};const t=textOf(p);if(!t)return"";const para=(p.text&&p.text.gloss)||[];const pl=V.sb.plain&&para.length;let n=0;
  const st=t.stanzas.map(lines=>`<div class="stz">${lines.map(l=>{n++;return `<div class="ln${(opt.hit||[]).includes(n)?" hit":""}"><span class="no${n%5===0?" five":""}" aria-hidden="true">${n}</span><span class="tx">${wordsHTML(l,t.glossary||{},true)}${pl&&para[n-1]?`<span class="sbpl">${esc(para[n-1])}</span>`:""}</span></div>`}).join("")}</div>`).join("");
  return `<div class="pcard sbpc"><div class="sbpt"><p class="h3">‘${esc(p.title)}’</p><p class="muted">${esc(p.poet)}</p></div><div class="row sbptools">${para.length?`<button type="button" class="tog" data-act="sbPlain" aria-pressed="${V.sb.plain}">Plain English under each line</button>`:""}<button type="button" class="tog" data-act="sbHearPoem" data-id="${p.id}">${IC.hear} Hear the poem</button></div><div class="defbar" id="def-${p.id}" aria-live="polite"><span class="note">Tap a dotted word for its meaning.</span></div><div class="poem" id="poem-${p.id}">${st}</div></div>`}

/* ---------- the feeling line: one point per stanza, from the poem's tone record ---------- */
function sbToneSVG(p){const T=p.tone||[];if(T.length<2)return"";const L=allLines(p).length,W=320,H=120,x=at=>14+(W-28)*((at-1)/Math.max(1,L-1)),y=v=>60-v*22;
  const pts=T.map(t=>[x(t.at),y(t.v)]);const d=pts.map((q,i)=>(i?"L":"M")+q[0].toFixed(1)+" "+q[1].toFixed(1)).join(" ");
  const tl=p.turn&&p.turn.l?x(p.turn.l):null;
  return `<figure class="sbtone"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="How the feeling moves: ${esc(T.map(t=>t.w).join(", then "))}"><line class="base" x1="8" x2="${W-8}" y1="60" y2="60"/>${tl!=null?`<line class="turn" x1="${tl.toFixed(1)}" x2="${tl.toFixed(1)}" y1="6" y2="${H-6}"/><text class="tt" x="${(tl+4).toFixed(1)}" y="14">the turn</text>`:""}<path class="ln" d="${d}" pathLength="1"/>${pts.map((q,i)=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="3.6" style="--i:${i}"/>`).join("")}</svg>
   <figcaption><span class="mono">Warmer above the line, darker below</span><ol>${T.map(t=>`<li><span class="mono">l. ${t.at}</span>${esc(t.w)}</li>`).join("")}</ol></figcaption></figure>`}

/* ---------- STEP PAGES: each returns {read, check, build, more[]} ---------- */
const SBA={},SBU={};
SBA.meet=p=>{const X=SB_PLAIN[p.id],W=p.whole||{},o=sbOthers(p.id);
  return {read:`<p class="sbsay">${esc(X.say)}</p><div class="row">${hearBtn(X.say)}</div><p class="sbwho"><span class="mono">Who is speaking</span>${esc(firstSentence(W.voice||""))}</p>${sbFold("m","meet-poem-"+p.id,"Now read the poem once, without stopping",sbPoem(p))}`,
   check:sbMC("meet."+p.id,"Without looking back: which sentence is about ‘"+p.title+"’?",[W,...o.map(q=>q.whole||{})].map(w=>firstSentence(w.happens||"")),0,"That is ‘"+p.title+"’. By the end, the speaker is "+X.b+".","That sentence belongs to another poem. Read the plain English again: who is in it?"),
   build:{st:["This poem is about ___.","The speaker is ___."],ph:"This poem is about …",model:W.happens||X.say},
   more:[sbFold("u","meet-four","Four questions for any poem",`<ol class="sbfour">${SB_FOUR.map((f,i)=>`<li><span class="n">${i+1}</span><b>${f[0]}</b><span class="frame">${esc(f[1])}</span></li>`).join("")}</ol>`),
    sbFold("u","meet-ideas","Its big ideas",`<ul class="sbheads">${p.heads.map(k=>{const h=HEAD(k);return `<li><span class="hd on" data-k="${k}">${k}</span><div><h3>${esc(h.name)} <i>${esc(h.sub)}</i></h3><p>${esc(SB_HEADS[k])}</p></div></li>`}).join("")}</ul>`),
    W.idea?sbFold("x","meet-idea","What it might really be about",`<p>${esc(W.idea)}</p>${sbStems(["The poem might really be about ___."])}`):""]}};
SBA.feel=p=>{const X=SB_PLAIN[p.id],W=p.whole||{},o=sbOthers(p.id,q=>SB_PLAIN[q.id].b!==X.b),tl=p.turn||{},L=allLines(p),tline=sbLine(p,tl.l);
  const lineOpts=[tl.l,1,L.length].filter((v,i,a)=>v&&a.indexOf(v)===i);
  const why=SB_WHY.find(w=>w[0]===p.id);
  return {read:`<p class="sbarrow"><span class="mono">Start</span><b>${esc(X.a)}</b><i aria-hidden="true">→</i><span class="mono">End</span><b>${esc(X.b)}</b></p>${sbToneSVG(p)}
     ${tline?`<div class="sbturn"><p class="lab">The turn · line ${tl.l}</p><blockquote>‘${esc(tline.replace(/[,;:]$/,""))}’</blockquote><p>${esc(tl.why||"")}</p>${hearBtn(tline+". "+(tl.why||""))}</div>`:""}`,
   check:sbMC("feel."+p.id,"By the end, the speaker feels…",[X.b,...o.map(q=>SB_PLAIN[q.id].b)],0,(W.tone?"The feeling moves: "+W.tone:"Yes: "+X.b+"."),"Read the last stanza again. Does it sound like the start?"),
   build:{st:["At the start, the speaker feels ___, but by the end ___."],ph:"At the start, the speaker feels …",model:"At the start, the speaker feels "+X.a+", but by the end "+X.b+". "+(tl.why||"")},
   more:[lineOpts.length>2?sbFold("u","feel-where","Where does it change?",sbMC("turn."+p.id,"Which line is the turn?",lineOpts.map(l=>"Line "+l+": ‘"+sbLine(p,l)+"’"),0,tl.why||"That is where the feeling turns.","Look for a word like ‘but’, ‘yet’ or ‘now’, or a change of time.")):"",
    sbFold("u","feel-words","Sharper feeling words",`<div class="sbfeel">${SB_FEEL.map(([w,list])=>`<div class="sbfr"><span class="ev">${w}</span><ul>${list.map(([x,d])=>`<li><b>${x}</b><span class="def">${esc(d)}</span><button type="button" class="sbadd" data-act="addWord" data-w="${x}" data-m="${esc(d)}" aria-label="Add ${x} to my words">+ My words</button></li>`).join("")}</ul></div>`).join("")}</div>`),
    sbFold("x","feel-why","Why does it change?",`${sbStems(["At the start ___, but by the end ___, because ___."])}${ta(`sbs.p.${p.id}.why`,"At the start … but by the end … because …",2,"Why it changes")}${sbModel("sbm-why-"+p.id,why?why[3]:(tl.why||W.tone||""),"Show one reading")}`)]}};
SBA.lines=p=>{const Q=SB_Q[p.id],key=[Q.q,Q.l],rest=p.anchors.filter(a=>!a[0].split(" / ").some(x=>Q.q.includes(x))&&!a[0].includes(Q.q)&&!Q.q.includes(a[0]));const three=[key,...rest.slice(0,2)];
  const exOf=q=>(p.explode||[]).find(e=>e.q===q||e.q.includes(q)||q.includes(e.q));
  const mean=(a,i)=>i===0?Q.mean:((exOf(a[0])||{}).m||(p.text.gloss||[])[(+a[1]||1)-1]||"");
  const ex=exOf(key[0]);const gapped=esc(key[0]).replace(esc(Q.gap),'<span class="sbgap" aria-label="missing word">______</span>');
  const gaps=[Q.gap,...sbOthers(p.id,q=>SB_Q[q.id].gap.toLowerCase()!==Q.gap.toLowerCase()).map(q=>SB_Q[q.id].gap)];
  return {read:`<ol class="sb3l">${three.map((a,i)=>`<li${i===0?' class="key"':""}><blockquote>‘${esc(a[0])}’</blockquote><p class="src">line ${esc(a[1])}${i===0?' · <span class="sbkey">learn this one first</span>':""}</p><p>${cover(esc(mean(a,i)),"Say what it means, then tap")}</p><div class="row">${hearBtn(a[0]+". "+mean(a,i))}${keepBtn(p.id,a[0],a[1])}</div></li>`).join("")}</ol>
     <p class="sbkw"><b>${esc(Q.w)}</b> <span class="def">${esc(Q.d)}</span> <button type="button" class="sbadd" data-act="addWord" data-w="${esc(Q.w)}" data-m="${esc(Q.d)}">+ My words</button></p>`,
   check:`<p class="sbask">Cover the cards. Which word fills the gap?</p><p class="qq sbgq">‘${gapped}’</p>`+sbMC("gap."+p.id,"Which word is missing?",gaps,0,Q.mean,"Say the line aloud with each word. Which one sounds right?"),
   build:{st:["The word ‘___’ suggests ___ because ___."],ph:"The word ‘…’ suggests …",model:ex?(ex.i||ex.m):Q.mean,lab:"Show one reading"},
   more:[sbFold("m","lines-forget","If you forget a line",`<div class="sbswap"><p class="no"><span class="mono">Instead of</span>${esc(sbSur(p))} says ‘__________’.</p><p class="yes"><span class="mono">Write</span>At the start of the poem, … / At the end of the poem, …</p></div><p class="note">Describing the moment still counts as evidence. Then explain it.</p>`),
    rest.length>2?sbFold("u","lines-more","More lines, when these feel easy",`<ul class="sbml2">${rest.slice(2).map(a=>`<li><span class="sbml">‘${esc(a[0])}’</span> <span class="mono muted">l. ${esc(a[1])}</span> ${keepBtn(p.id,a[0],a[1])}</li>`).join("")}</ul>`):"",
    ex&&ex.w&&key[0].includes(ex.w)?sbFold("x","lines-word","The word that does the work",sbWW(p.id,key[0],ex.w,ex.i||ex.m)):""]}};
SBA.write=p=>{const M=(p.model&&p.model.paras&&p.model.paras[0])||null,ex=(p.explode||[])[0];
  return {q:`How does ${sbSur(p)} present the speaker’s feelings in ‘${p.title}’?`,qn:"Practice question in the AQA style. In Section B, this is your paragraph on the printed poem.",
   check:ex?sbMC("bec."+p.id,"Which sentence explains the line?",[`${sbSur(p)} uses ${(ex.methods||[])[0]||"language"} in ‘${ex.q}’.`,ex.i||ex.m],1,"It says what the words do, not just what they are called.","That one names the method but doesn’t say what it shows. Try the other."):"",
   more:[M&&M.s?sbFold("u","write-model","A grade 4 model (a Section B paragraph)",`<ol class="sbms">${M.s.map(s=>`<li><span>${esc(s[0])}</span><span class="mono">${esc(s[1])}</span></li>`).join("")}</ol>`):"",
    sbFold("u","write-verbs","Verbs that explain",`<ul class="sbverbs">${SB_VERBS.map(v=>`<li><b>${v[0]}</b><span class="def">${esc(v[1])}</span></li>`).join("")}</ul>`)]}};
SBA.pair=p=>{const ps=(p.pairs||[]).filter(x=>POEM(x.w));const w=V.sb.pw[p.id]&&ps.some(x=>x.w===V.sb.pw[p.id])?V.sb.pw[p.id]:(ps[0]||{}).w;const X=ps.find(x=>x.w===w)||{},B=POEM(w);
  const not=sbOthers(p.id,q=>!ps.some(x=>x.w===q.id));
  return {read:`<div class="sbpairs2" role="group" aria-label="Choose a partner">${ps.map(x=>`<button type="button" class="sbpp" data-act="sbPw" data-p="${p.id}" data-v="${x.w}" aria-pressed="${x.w===w}">${emb(x.w,"sbpe")}<span>‘${esc(POEM(x.w).title)}’</span></button>`).join("")}</div>
     ${B?`<dl class="sbbd"><div><dt>Both</dt><dd>${esc(X.sim||X.idea||"")}</dd></div><div><dt>Difference</dt><dd>${esc(X.diff||"")}</dd></div></dl>`:""}`,
   check:ps[0]?sbMC("pw."+p.id,`Which poem pairs well with ‘${p.title}’ for ${ps[0].idea||"this idea"}?`,[POEM(ps[0].w).title,...not.map(q=>q.title)],0,ps[0].sim||"",`Think about what ‘${p.title}’ is about. Which other poem shares it?`):"",
   build:{st:[X.frame?X.frame.replace(/…/g,"___"):"Both poems show ___, but ___ whereas ___."],ph:X.frame||"Both poems …",path:`sbs.p.${p.id}.cmp.${w}`,model:X.diff||"",conn:true},
   more:[p.model&&p.model.q?sbFold("m","pair-q","The Section B question",`<div class="qbox"><span class="mono">Practice question</span>${esc(p.model.q)}</div><p class="note">The printed poem first, then your partner from memory. AO3 context counts here, when it helps your point.</p>`):"",
    sbFold("u","pair-shape","The shape of your answer",sbShape(0)),
    sbFold("u","pair-stuck","If you get stuck",`<ul class="sbstuck">${SB_STUCK.map(s=>`<li><p class="no">${esc(s[0])}</p><p class="yes">${esc(s[1])}</p></li>`).join("")}</ul>`)]}};

/* unseen: A is the 28.1 poem, B the second poem for 28.2 */
SBU.meet=(S0,A)=>{const f=A.first||[],s2=(f[1]||{}).ans||"",R=SB_READ[A.id],o=sbUOthers(A.id,u=>u.first&&u.first[1]);
  return {read:`<p class="sbdo">Read it once, all the way through. Don’t stop at words you don’t know.</p>${sbPoem(A)}${R?sbFold("u","meet-plain-"+A.id,"Plain English, stanza by stanza",`<ol class="sbstz">${R.stz.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`):""}`,
   check:sbMC("umeet."+A.id,"What seems to happen?",[s2,...o.map(u=>u.first[1].ans)],0,"That is the situation. You can now write about the rest.","That one is about another poem. Look at the title and the first lines again."),
   build:{st:["This poem is about ___.","The speaker is ___."],ph:"This poem is about …",model:s2},
   more:[sbFold("m","u-stuck","Stuck? Start here",`<ol class="sbtiles c3">${[["Title","What does it make you expect?"],["Speaker","Who is talking, and to whom?"],["One feeling","One word for how they feel."]].map((h,i)=>`<li><span class="n">${i+1}</span><b>${h[0]}</b><span>${h[1]}</span></li>`).join("")}</ol><p class="note">Then write about the parts you do understand.</p>`),
    f[0]?sbFold("u","u-first","Look at the title and the shape",`<p>${esc(f[0].ans)}</p>`):""]}};
SBU.feel=(S0,A)=>{const f=A.first||[],s3=(f[2]||{}).ans||"",s4=(f[3]||{}).ans||"",o=sbUOthers(A.id,u=>u.first&&u.first[3]);
  return {read:`<p class="sbdo">Read it again. This time, notice how the speaker feels, and where the feeling changes. Look for ‘but’, ‘yet’, ‘now’ or ‘today’.</p>${sbFold("m","feel-poem-"+A.id,"The poem again",sbPoem(A),true)}`,
   check:s4?sbMC("ufeel."+A.id,"What might the poem really be about?",[s4,...o.map(u=>u.first[3].ans)],0,"That is one reading. Others are possible, if the poem supports them.","That reading fits another poem. What changes in this one?"):"",
   build:{st:["At the start, the speaker feels ___, but by the end ___."],ph:"At the start, the speaker feels …",model:s3},
   more:[sbFold("u","feel-words","Sharper feeling words",`<div class="sbfeel">${SB_FEEL.map(([w,list])=>`<div class="sbfr"><span class="ev">${w}</span><ul>${list.map(([x,d])=>`<li><b>${x}</b><span class="def">${esc(d)}</span></li>`).join("")}</ul></div>`).join("")}</div>`)]}};
SBU.lines=(S0,A)=>{const E=(A.explode||[]).slice(0,3);if(!E.length)return {read:"",check:"",build:null,more:[]};
  return {read:`<ol class="sb3l">${E.map((e,i)=>`<li${i===0?' class="key"':""}><blockquote>‘${esc(e.q)}’</blockquote><p>${cover(esc(e.m||""),"Say what it means, then tap")}</p><div class="row">${hearBtn(e.q+". "+(e.m||""))}</div></li>`).join("")}</ol>`,
   check:E.length>1?sbMC("ulines."+A.id,"Which line means this? “"+E[E.length-1].m+"”",E.map(e=>"‘"+e.q+"’").reverse(),0,E[E.length-1].a||"Yes.","Read the meaning again, then find the line with the same picture."):"",
   build:{st:["The word ‘___’ suggests ___ because ___."],ph:"The word ‘…’ suggests …",model:E[0].i||E[0].m,lab:"Show one reading"},
   more:[sbFold("u","u-ldone","Where to look",`<p>Pick one line near the start, one at the change and one at the end. Short is fine: two or three words are enough.</p>`)]}};
SBU.write=(S0,A)=>{const m4=(A.model1||[]).find(x=>x.g==="4");
  return {q:A.q1||"",qn:"28.1 · 24 marks · about 30 minutes. No marks for context in Section C.",check:"",
   more:[(A.plan||[]).length?sbFold("u","u-plan","A plan for this poem",`<ol class="sbhab">${A.plan.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`):"",
    m4?sbFold("u","u-m4","A grade 4 model",`<p>${esc(m4.t)}</p>`):"",
    (A.pits||[]).length?sbFold("x","u-pits","Traps in this poem",`<ul class="sbtl">${A.pits.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`):"",
    sbFold("u","u-shape","The shape of your answer",sbShape(1))]}};
SBU.pair=(S0,A,B)=>{if(!B)return {read:`<p class="note">This poem does not have a partner yet, so there is no 28.2 here. Try another pair from the start page.</p>`,check:"",build:null,more:[]};
  const G=(S0.grid||[]).filter(r=>r&&r[0]);const g=G[0];
  return {read:`<div class="qbox"><span class="mono">28.2 · 8 marks · about 15 minutes</span>${esc(S0.q2||"")}</div>${sbFold("m","pair-b-"+B.id,"Read the second poem: ‘"+B.title+"’",sbPoem(B))}`,
   check:g&&G.length>2?sbMC("upair."+S0.id,`In ‘${A.title}’: ${g[1]}. In ‘${B.title}’: ${g[2]}. Which method is this?`,G.slice(0,3).map(r=>r[0]),0,"Both poems use it, in different ways. That is a comparison.","Read both halves again. What are both poets doing?"):"",
   build:{st:["Both poets use ___, but ___ whereas ___."],ph:"Both poets use …",path:`sbs.p.${S0.id}.cmp`,model:S0.model2||"",conn:true,lab:"Show the model answer"},
   more:[G.length?sbFold("u","u-grid","Methods side by side",`<div class="scrollx"><table class="t"><thead><tr><th>Method</th><th>‘${esc(A.title)}’</th><th>‘${esc(B.title)}’</th></tr></thead><tbody>${G.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}</tbody></table></div>`):"",
    sbFold("u","u-shape2","The shape of your answer",sbShape(2))]}};

function sbShape(i){const s=SB_SHAPE[i];return `<div class="sbshape"><div><h3>${s.n} <span class="mono muted">${s.m} minutes</span></h3><div class="timebar">${s.b.map(([l,m])=>`<span style="flex:${m}" title="${l}: ${m} minutes">${l} ${m}</span>`).join("")}</div><ol>${s.b.map(([l,m,d])=>`<li><b>${l}</b> · ${esc(d)}</li>`).join("")}</ol></div></div><p class="note">Minutes are department figures, not AQA rules.</p>`}
function sbWW(pid,line,w,why){const pk=V.sb.ww[pid];const words=line.split(/(\s+)/);
  return `<p class="sbask">Tap the word that does the most work.</p><p class="sbwl">${words.map(tok=>{const clean=tok.replace(/[^A-Za-z’'-]/g,"");if(!clean)return esc(tok);const right=clean===w;return `<button type="button" class="sbw${right&&pk===w?" right":pk===clean&&!right?" wrong":""}" data-act="sbWW" data-p="${pid}" data-w="${esc(clean)}"${pk===w?" disabled":""}>${esc(tok)}</button>`}).join("")}</p>
   ${pk?`<p class="sbfb ${pk===w?"ok":"bad"}" id="fb-ww-${pid}" tabindex="-1">${pk===w?`<b>One good choice: ‘${esc(w)}’.</b> ${esc(why)}`:`<b>‘${esc(pk)}’ matters too,</b> but one word does more work. Try another.`}</p>`:""}${sbStems(["The word ‘___’ suggests ___ because ___."])}`}

/* ---------- the four-job builder, which joins into a paragraph ---------- */
function sbJobs(k,p,unseen){const base=`sbs.p.${k}.w`,prev=x=>getPath(`sbs.p.${k}.${x}`)||"";
  const seed={p:prev("feel"),e:unseen?"":(p&&SB_Q[p.id]?`This is clear when the speaker says ‘${SB_Q[p.id].q}’.`:""),x:prev("lines")};
  const seedLab={p:"Use my Step 2 sentence",e:"Use my Step 3 line",x:"Use my Step 3 sentence"};
  const jobs=SB_JOBS.concat([SB_DEVJOB]);
  const rows=jobs.map((J,i)=>`<li class="sbjob2" data-j="${J.k}"${J.k==="d"?' data-d="3"':""}><div class="sbjl"><span class="sbjn">${J.k==="d"?"+":i+1}</span><b>${J.n}</b><span class="sbjd">${esc(J.d)}</span></div><div class="sbjb">${sbStems(J.st)}${ta(`${base}.${J.k}`,J.st[0].replace(/___/g,"…"),2,J.n)}${seed[J.k]?`<button type="button" class="btn sm" data-act="sbSeed" data-f="${fid(base+"."+J.k)}" data-v="${esc(seed[J.k])}">${seedLab[J.k]}</button>`:""}</div></li>`).join("");
  const W=getPath(base)||{},txt=jobs.map(J=>(W[J.k]||"").trim()).filter(Boolean).join(" ");
  const open=V.sb.join[k];
  return `<ol class="sbjobs2">${rows}</ol><div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="sbJoin" data-k="${k}" aria-expanded="${!!open}">${open?"Hide the paragraph":"Join it up"}</button></div>
   ${open?`<div class="sbpara" id="sb-para" tabindex="-1">${txt?`<p class="mono">Your paragraph</p><p class="sbparat">${esc(txt)}</p><div class="row">${hearBtn(txt,"Hear your paragraph")}<button type="button" class="btn sm" data-act="sbCopy" data-k="${k}">Copy</button></div>`:`<p class="note">Write in the boxes first. Then join them up.</p>`}</div>`:""}`}

/* ---------- page frame ---------- */
function sbStrip(k,cur){const u=sbIsU(k),S0=u?sbSet(k):null,id=u?S0.a:k;
  const pick=`<div class="sbpick">${POEMS.map(q=>`<button type="button" data-go="steps.${cur}.${q.id}" aria-pressed="${q.id===k}" title="${esc(q.title)}">${emb(q.id,"sbpe")}<span>${esc(q.title)}</span>${sbKept(q.id)?`<i class="sbpk" aria-label="${sbKept(q.id)} of 5 steps kept">${sbKept(q.id)}</i>`:""}</button>`).join("")}</div><p class="lab" style="margin-top:12px">Unseen pairs</p><div class="sbpick u">${sbSets().map((s,i)=>`<button type="button" data-go="steps.${cur}.${s.id}" aria-pressed="${s.id===k}"><span class="sbun">${i+1}</span><span>${esc(UN(s.a).title)}${s.b&&UN(s.b)?" + "+esc(UN(s.b).title):""}</span></button>`).join("")}</div>`;
  return `<nav class="sbbar" aria-label="Your poem and your steps"><div class="sbwhich">${u?`<span class="sbun big" aria-hidden="true">U</span>`:emb(id,"sbpe big")}<div><span class="sbon">${u?"Unseen pair":"Working on"}</span><b>${esc(sbName(k))}</b></div></div>
   <ol class="sbdots">${SB_PAGES.map(P=>{const d=sbDone(P.id,k);return `<li><button type="button" data-go="steps.${P.id}" aria-current="${P.id===cur?"step":"false"}" class="${d===3?"done":d?"part":""}" title="Step ${P.n}: ${esc(P.t)}${d===3?" (kept)":""}"><span class="n">${d===3?"✓":P.n}</span><span class="t">${P.t}</span></button></li>`}).join("")}</ol>
   ${sbFold("m","pick","Change poem",pick)}</nav>`}
function sbHead(P,u){const sh=u?P.shortU:P.short;return `<header class="sbhead"><div class="sbnum" aria-hidden="true">${P.n}</div><div><p class="sbkick"><span>Step ${P.n} of 5</span>${P.ao.filter(a=>!(u&&a==="AO3")).map(a=>`<button type="button" class="sbao" data-go="ao" title="${esc(SB_AOT[a])}">${a}</button>`).join("")}</p><h1 id="sbh1" tabindex="-1">${u?P.hu:P.h}</h1></div></header>
  <div class="sbshort"><p class="sbsl">${sh.map(s=>`<span>${esc(s)}</span>`).join("")}</p>${hearBtn(sh.join(" "))}</div>`}
function sbFoot(P,k,u){const C=sbChk(k),c=C[P.id]||[],all=P.chk.every((_,i)=>c[i]),i=SB_PAGES.indexOf(P),next=SB_PAGES[i+1];
  const tick=(j,s)=>`<button type="button" class="sbtick" data-act="sbChk" data-k="${P.id}:${j}" aria-pressed="${!!c[j]}"><i aria-hidden="true"></i><span>${esc(s)}</span></button>`;
  const src=u?UN(sbSet(k).a):POEM(k);const a=src&&src.anchors&&src.anchors[i%src.anchors.length];const kq=a?[a[0],"line "+a[1]]:(src&&src.explode&&src.explode[i%src.explode.length]?[src.explode[i%src.explode.length].q,""]:null);
  const nextKey=!next&&!u?(POEMS[(POEMS.findIndex(q=>q.id===k)+1)%15].id):null;
  return `<section class="sbcheck" id="pn-check" aria-labelledby="h-check"><h2 id="h-check">Can you do this?</h2><ul>${P.chk.map((s,j)=>`<li>${tick(j,s)}</li>`).join("")}</ul>
   <div class="sbchk5" data-d="3">${sbTier("x")}${tick(3,P.chk5)}</div>
   ${all?`<div class="sbkept"><p><span class="kept-mark sbk">Kept.</span> Step ${P.n} on ${esc(sbName(k))} is in your book.</p>${kq?`<p class="sbkq">‘${esc(kq[0])}’<span class="mono">${esc(kq[1])}</span></p>`:""}</div>`:`<p class="note" style="margin-top:12px">Tick each one when you can do it without help.</p>`}</section>
  <nav class="sbnext" aria-label="Next step">${next?`<button type="button" class="btn pri big" data-go="steps.${next.id}">Next: Step ${next.n}, ${esc(next.t)} →</button>`:nextKey?`<button type="button" class="btn pri big" data-go="steps.meet.${nextKey}">Next poem: ‘${esc(POEM(nextKey).title)}’ →</button>`:`<button type="button" class="btn pri big" data-go="steps">Choose another pair →</button>`}${i>0?`<button type="button" class="btn" data-go="steps.${SB_PAGES[i-1].id}">Back to Step ${i}</button>`:`<button type="button" class="btn" data-go="steps">All poems</button>`}</nav>
  <details class="sbtn"><summary><span class="mono">For teachers</span>Teaching this step</summary><p>${esc(SB_TN[P.id])}</p><button type="button" class="btn sm" data-go="steps.teachers">All teacher notes →</button></details>`}
function sbPage(id){const P=SB_PAGES.find(x=>x.id===id),k=sbKey(),u=sbIsU(k);
  let X,p=null;if(u){const S0=sbSet(k),A=UN(S0.a),B=S0.b?UN(S0.b):null;X=SBU[id](S0,A,B&&visible(B)?B:null)}else{p=POEM(k);X=SBA[id](p)}
  const B=X.build;const path=B?(B.path||`sbs.p.${k}.${id}`):"";
  const build=id==="write"?`<section class="sbcard sbbuild" aria-labelledby="h-build"><h2 id="h-build"><span class="sbcn" aria-hidden="true">✎</span>Build your paragraph</h2>${X.q?`<div class="qbox"><span class="mono">${esc(X.qn||"")}</span>${esc(X.q)}</div>`:""}${sbJobs(k,p,u)}</section>`
   :B?`<section class="sbcard sbbuild" aria-labelledby="h-build"><h2 id="h-build"><span class="sbcn" aria-hidden="true">✎</span>Your sentence</h2>${sbStems(B.st)}${B.conn?`<div class="row" style="gap:5px">${SB_CONN.map(c=>`<button type="button" class="chip" data-act="sbIns" data-f="${fid(path)}" data-v="${esc(c)}">${esc(c)}</button>`).join("")}</div>`:""}${ta(path,B.ph,3,"Your sentence")}<div class="row">${B.model?sbModel("sbm-"+id+"-"+k,B.model,B.lab||"Show an example"):""}</div><p class="note sbsaved">Saved as you type. You will need it in step 4.</p></section>`:"";
  const more=(X.more||[]).filter(Boolean);
  const hidden=more.filter(h=>/data-d="(\d)"/.test(h)&&+h.match(/data-d="(\d)"/)[1]>S.show).length;
  return sbStrip(k,id)+sbHead(P,u)+
   `<div class="sbjob-grid">${X.read?`<section class="sbcard sbread" aria-labelledby="h-read"><h2 id="h-read"><span class="sbcn" aria-hidden="true">☞</span>${id==="write"?"The question":"Read"}</h2>${X.read}</section>`:""}
    <div class="sbside">${X.check?`<section class="sbcard sbquick" aria-labelledby="h-quick"><h2 id="h-quick"><span class="sbcn" aria-hidden="true">?</span>Quick check</h2>${X.check}</section>`:""}${id!=="write"?build:""}</div></div>
   ${id==="write"?build:""}
   ${more.length?`<section class="sbmore2" aria-labelledby="h-more"><h2 id="h-more">More on this step</h2>${more.join("")}${hidden?`<p class="note">${hidden} more ${hidden===1?"appears":"appear"} when Show is set higher. <button type="button" class="btn sm" data-act="setShow" data-v="3">Show + Stretch</button></p>`:""}</section>`:""}`+
   sbFoot(P,k,u)}

/* ---------- start ---------- */
function sbStart(){const k=sbKey(),nx=sbNextStep(k);
  const card=(id,title,sub,art,key)=>{const n=sbKept(key);return `<li><button type="button" class="sbpc2${key===k?" cur":""}${n===5?" all":""}" data-go="steps.${sbNextStep(key)}.${key}">${art}<span class="sbpct"><b>${title}</b><span>${sub}</span></span><span class="sbmini" aria-label="${n} of 5 steps kept">${SB_IDS.map(s=>`<i class="${sbDone(s,key)===3?"on":sbDone(s,key)?"half":""}"></i>`).join("")}</span></button></li>`};
  return `<header class="sbhero"><div><h1 class="sbtitle" id="sbh1" tabindex="-1">Step <i>by</i> step</h1>
     <p class="sbsl sbthree"><span>Pick a poem.</span><span>Take it through five short steps, one job each.</span><span>Tick three boxes to keep a step, then move on.</span></p>${hearBtn("Pick a poem. Take it through five short steps, one job each. Tick three boxes to keep a step, then move on.")}
     <div class="row" style="margin-top:16px"><button type="button" class="btn pri big" data-go="steps.${nx}.${k}">${sbKept(k)||sbDone(nx,k)?"Carry on with":"Start with"} ${esc(sbName(k))} →</button></div></div>
    <div class="sbart">${sbArt(k)}</div></header>
   <ol class="sbfive">${SB_PAGES.map(P=>`<li><span class="n">${P.n}</span><b>${P.t}</b><span>${P.h}</span></li>`).join("")}</ol>
   <section class="sbsec plain" id="pn-anth"><header class="sbsh"><h2>The fifteen poems</h2><p class="sbsub">Section B. The dots show which steps you have kept.</p></header>
    <ol class="sbgrid15">${POEMS.map(p=>card(p.id,esc(p.title),esc(p.poet),emb(p.id,"sbpe"),p.id)).join("")}</ol></section>
   <section class="sbsec plain" id="pn-uns"><header class="sbsh"><h2>Unseen pairs</h2><p class="sbsub">Section C: read a poem you have never seen (28.1), then compare it with a second (28.2).</p></header>
    <ol class="sbgrid15 u">${sbSets().map((s,i)=>card(s.id,esc(UN(s.a).title)+(s.b&&UN(s.b)?" + "+esc(UN(s.b).title):""),(n=>(n?"Pair "+n:"Sample pair"))(s.id.replace(/^s0?/,"").replace(/^0$/,""))+(UN(s.a).difficulty?" · "+esc(UN(s.a).difficulty.toLowerCase()):""),`<span class="sbuo">${emb(s.a,"sbpe")}${s.b?emb(s.b,"sbpe"):""}</span>`,s.id)).join("")}</ol></section>
   ${sbFold("u","start-help","Make it easier to read",`<div class="row"><button type="button" class="tog" data-act="sbSet" data-k="clear" aria-pressed="${S.clear}">Clear reading</button><button type="button" class="tog" data-act="sbSet" data-k="size" data-v="${S.size==="l"?"m":"l"}" aria-pressed="${S.size==="l"||S.size==="xl"}">Bigger text</button><button type="button" class="tog" data-act="sbSet" data-k="ruler" aria-pressed="${S.ruler}">Reading ruler</button><button type="button" class="tog" data-act="sbSet" data-k="calm" aria-pressed="${S.calm}">Calmer motion</button></div><p class="lab" id="sb-ov">Colour overlay</p><span class="ov-sw" role="group" aria-labelledby="sb-ov">${Object.keys(OVC).map(c=>`<button type="button" data-act="sbSet" data-k="ov" data-v="${c}" aria-pressed="${S.ov===c}" aria-label="${c} overlay" title="${c}" style="--sw:${OVC[c]}"></button>`).join("")}</span>`)}
   ${sbFold("u","start-ao","What the examiner wants",`<ul class="sbaol">${Object.keys(SB_AOT).map(a=>`<li><span class="sbao">${a}</span><span>${esc(SB_AOT[a].replace(/^AO\d: /,""))}</span></li>`).join("")}</ul><p class="note">Section C has no marks for context: AO3 is for Section B only.</p>`)}
   <section class="sbbox sbtcta"><div><h2>Teacher notes</h2><p>A note for each step, a quick diagnosis table, adaptations, access arrangements and a six-session plan.</p></div><button type="button" class="btn" data-go="steps.teachers">Teacher notes →</button></section>`}
/* title art: the title page's two threads, climbing; one drawing in each loop, and a loop fills once its step is kept */
function sbArt(k){
  const dx=80,dy=-39,K=i=>[18+i*dx,224+i*dy],q=(i,s)=>{const [x,y]=K(i),[u,v]=K(i+1);return `${(x+u)/2+s*28} ${(y+v)/2+s*56} ${u} ${v}`},N=SB_PAGES.length;
  const thread=s=>"M"+K(0).join(" ")+SB_PAGES.map((_,i)=>"Q"+q(i,i%2?-s:s)).join("");
  const eye=i=>`<path class="eye" d="M${K(i).join(" ")}Q${q(i,1)}Q${(K(i)[0]+K(i+1)[0])/2-28} ${(K(i)[1]+K(i+1)[1])/2-56} ${K(i).join(" ")}Z"/>`;
  const steps=SB_PAGES.map((P,i)=>{const x=(K(i)[0]+K(i+1)[0])/2,y=(K(i)[1]+K(i+1)[1])/2,s=spot("sb"+(i+1));
    return `<g style="--i:${i}">${s.replace("<svg ",`<svg x="${x-27}" y="${y-20}" width="54" height="40.5" `)}<text class="nm" x="${x+1}" y="${y+50}">${P.n}</text><text class="lb" x="${x+16}" y="${y+49}">${esc(P.t)}</text></g>`}).join("");
  return `<svg viewBox="0 0 440 282" aria-hidden="true" focusable="false">${SB_PAGES.map((P,i)=>sbDone(P.id,k)===3?eye(i):"").join("")}<path class="th r" pathLength="1" d="${thread(1)}"/><path class="th b" pathLength="1" d="${thread(-1)}"/>${steps}</svg>`;
}
function sbPlainSec(id,h,sub,body){return `<section class="sbsec plain" id="pn-${id}" aria-labelledby="h-${id}"><header class="sbsh"><h2 id="h-${id}">${h}</h2>${sub?`<p class="sbsub">${sub}</p>`:""}</header>${body}</section>`}

/* ---------- teacher notes ---------- */
function sbTeachers(){
  const xt=m=>{const v=m*1.25;const w=Math.floor(v),f=v-w;return w+(f>=.7?"¾":f>=.45?"½":f>=.2?"¼":"")};
  return `<header class="head"><h2 class="h2" id="sbh1" tabindex="-1">Teaching with Step by step</h2><p class="lede">A calmer route through Paper 2 poetry for pupils working towards a 4, and for pupils with SEND or EAL at any target. Pupils choose one poem, or one unseen pair, and take it through the same five steps. Every step links into the full pages.</p></header>
  ${sbPlainSec("t-who","Who it is for, and how it works","",`<ul class="sbtl"><li><b>Working towards a 4.</b> Must know is the whole route: five steps per poem, each with three ticks. Start with the poems you are teaching now.</li><li><b>SEND or EAL, any target.</b> The same steps with more support: plain English first, Hear it, word meanings, sentence starters, and extras folded away so the page stays short.</li><li><b>Working towards a 5.</b> Switch Show to + Stretch. Each step adds a Stretch extra and a fourth tick, and the paragraph gains a Develop box.</li><li><b>Sentences carry forward.</b> What a pupil writes in Steps 2 and 3 can be dropped into the Step 4 paragraph, which they can join up, hear and copy.</li></ul>`)}
  ${sbPlainSec("t-steps","Each step","",`<div class="scrollx"><table class="t"><thead><tr><th>Step</th><th>Pupils</th><th>Teaching note</th><th></th></tr></thead><tbody>${SB_PAGES.map(P=>`<tr><td class="mono">${P.n} · ${P.t}</td><td>${esc(P.goal)}</td><td>${esc(SB_TN[P.id])}</td><td><button type="button" class="btn sm" data-go="steps.${P.id}">Open</button></td></tr>`).join("")}</tbody></table></div>`)}
  ${sbPlainSec("t-diag","Diagnose","A symptom, a quick check in class, and where to send the pupil.",`<div class="scrollx"><table class="t"><thead><tr><th>You notice</th><th>Quick check</th><th>Go to</th></tr></thead><tbody>${SB_DIAG.map(d=>`<tr><td><b>${esc(d[0])}</b></td><td>${esc(d[1])}</td><td><button type="button" class="chip" data-go="steps.${d[3]}">${esc(d[2])}</button></td></tr>`).join("")}</tbody></table></div>`)}
  <div class="grid2" style="align-items:start">
   ${sbPlainSec("t-eal","EAL","",`<ul class="sbtl">${SB_EAL.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`)}
   ${sbPlainSec("t-send","SEND","",`<ul class="sbtl">${SB_SEND.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`)}
  </div>
  ${sbPlainSec("t-access","Access arrangements and timings","",`<ul class="sbtl"><li>Check each pupil’s approved arrangements with your SENCo, and practise in the same conditions: a reader or computer reader, a scribe or word processor, rest breaks, extra time.</li><li>With 25% extra time, Section B’s ${EXAM.B.mins} minutes become about ${xt(EXAM.B.mins)}, and Section C’s ${EXAM.C.mins} become about ${xt(EXAM.C.mins)}. Work each pupil’s timings out with them.</li><li>Hear it is a practice tool. Whether a reader may be used in the exam is set by the current JCQ regulations.</li></ul>`)}
  ${sbPlainSec("t-sess","Six short sessions","About 25 minutes each, or the second half of a lesson.",`<ol class="sbsess">${SB_SESS.map(s=>`<li><span class="n">${s[0]}</span><b>${s[1]}</b><span>${esc(s[2])}</span></li>`).join("")}</ol>`)}
  ${typeof teachMoves==="function"?sbPlainSec("t-moves","Lesson moves for the whole guide","Practical moves that work with any page in a real lesson, in the order you would use them.",teachMoves()):""}
  ${typeof TNOTE!=="undefined"?sbPlainSec("t-poems","A note for each poem","The usual muddle, a question that sorts it out, and a way to complicate it.",`<div class="tn-all">${POEMS.map(p=>`<details><summary>${esc(p.title)}</summary>${tnote(p)}</details>`).join("")}</div>`):""}
  <nav class="sbnav" aria-label="Back"><button type="button" data-go="steps"><span class="mono">Back</span>The start</button><button type="button" data-go="sheets"><span class="mono">On paper</span>Sheets to print</button><button type="button" class="nx" data-go="classroom.lesson"><span class="mono">On the board</span>A whole lesson</button></nav>`;
}

/* ---------- view ---------- */
VIEWS.steps=(a,b)=>{let id=SB_OLD[a]||a;
  if(b&&(POEM(b)||(sbIsU(b)&&sbSet(b)))&&U.sbs.poem!==b){U.sbs.poem=b;saveSoon()}
  if(!SB_IDS.includes(id)&&id!=="teachers")id="";
  if(SB_IDS.includes(id)&&U.sbs.last!==id){U.sbs.last=id;saveSoon()}
  return `<div class="sbv${id&&id!=="teachers"?" sbstep":""}">${id===""?sbStart():id==="teachers"?sbTeachers():sbPage(id)}</div>`};

/* ---------- events ---------- */
ACT.say=b=>speak(b.dataset.t);
ACT.sbShow=b=>{const id=b.dataset.id;V.sb.open[id]=!V.sb.open[id];const el=document.getElementById(id);if(el)el.hidden=!V.sb.open[id];b.setAttribute("aria-expanded",String(!!V.sb.open[id]));b.textContent=V.sb.open[id]?"Hide":b.dataset.lab};
ACT.sbPick=b=>{const k=b.dataset.k;V.sb.mc[k]=+b.dataset.j;rr("#fb-"+k.replace(/[^\w-]/g,"-"))};
ACT.sbChk=b=>{const [id,j]=b.dataset.k.split(":");const C=sbChk(),a=C[id]||(C[id]=[false,false,false,false]);for(let i=0;i<4;i++)a[i]=!!a[i];const was=sbDone(id);a[+j]=!a[+j];save();if(was<3&&sbDone(id)===3)toast(sbKept(sbKey())===5?"All five steps kept for "+sbName(sbKey()):"Step kept in your book");rr(`[data-act="sbChk"][data-k="${id}:${j}"]`)};
ACT.sbWW=b=>{const p=b.dataset.p;V.sb.ww[p]=b.dataset.w;rr("#fb-ww-"+p)};
ACT.sbPlain=()=>{V.sb.plain=!V.sb.plain;rr('[data-act="sbPlain"]')};
ACT.sbHearPoem=b=>{const t=textOf(ANY(b.dataset.id));if(t)speak(t.stanzas.map(s=>s.join("\n")).join("\n\n"))};
ACT.sbPw=b=>{V.sb.pw[b.dataset.p]=b.dataset.v;rr(`[data-act="sbPw"][data-v="${b.dataset.v}"]`)};
ACT.sbSeed=b=>{const t=document.getElementById(b.dataset.f);if(!t)return;const v=b.dataset.v;if(t.value.includes(v))return;t.value=(t.value.trim()?t.value.trim()+" ":"")+v;setPath(t.dataset.store,t.value);t.focus()};
ACT.sbJoin=b=>{const k=b.dataset.k;V.sb.join[k]=!V.sb.join[k];rr(V.sb.join[k]?"#sb-para":'[data-act="sbJoin"]')};
ACT.sbCopy=b=>{const W=getPath(`sbs.p.${b.dataset.k}.w`)||{};copyText(["p","e","x","l","d"].map(j=>(W[j]||"").trim()).filter(Boolean).join(" "))};
ACT.sbIns=b=>{const t=document.getElementById(b.dataset.f);if(!t)return;t.value=(t.value?t.value.replace(/\s*$/," "):"")+b.dataset.v+" ";setPath(t.dataset.store,t.value);t.focus()};
ACT.sbSet=b=>{const k=b.dataset.k;if(k==="size")S.size=b.dataset.v;else if(k==="ov")S.ov=b.dataset.v;else S[k]=!S[k];applySettings();setStick();rr(`[data-act="sbSet"][data-k="${k}"]${k==="ov"?`[data-v="${b.dataset.v}"]`:""}`)};
ACT.sbBack=()=>{if(V.sbFrom)go(V.sbFrom)};
ACT.sbPillX=()=>{V.sbFrom=null;$("#sbpill").hidden=true};

/* ---------- search ---------- */
let INDEX=[];
function buildIndex(){
  /* every page a pupil might ask for, with the words they are likely to type */
  const pages=[["home","Title page",""],["drills.few","The poems to know best","Which poems to learn by heart so that every printed poem has a partner"],["drills.sprint","28.2 in ten minutes","Unseen comparison: two methods, two comparisons, timed"],["play.heart","By heart","Learn a quotation: a line loses its words a few at a time, then write it from memory"],["play.stage","Who is speaking to whom?","Voice, speaker and listener: who is addressed in each poem; pronouns, you, thee"],["play.beat","Tap the beat","Rhythm and metre: tap the stressed syllables, hear them, say what they do"],["sixteen","Your own poem","Number sixteen: write and draw one, borrowing a move from a poet; print it"],["play.margins","Arguments in the margins","Two readers disagree about every poem: alternative readings, Winifred Page, R., take a side"],["poems","Poems: all fifteen","The anthology, Love and Relationships"],["pairs","Pairs: which poems to compare","Compare, comparison, second poem"],["themes","The poems by theme","Which poems suit which question"],["face","Facing pages: two poems side by side","Compare lines, comparison"],["reply","Write back","Answer a poem as the person it speaks to: letter, creative"],["play.upgrade","Spot the upgrade","Improve a sentence, analysis"],["images","Images the poems share","Imagery, symbols: water, birds, cold, hands, light, trees"],["play.slips","Sorting the slips","Today’s puzzle, daily game"],["quotes","Quotations to learn","Quotes and key lines from every poem"],["quotes.weigh","Weigh the evidence","Which line argues against the claim?"],["quotes.clinic","Interpretation clinic","Rewrite a sentence that says too much"],["recall","Games to learn the poems","Test yourself, revise, recall"],["play","Scrapbook","Blackout poems, ransom notes and other small games"],["write","Plan and write a comparison","Essay planner for Section B"],["ko","Knowledge organisers","One page to print for each poem"],["timeline","When the poems were written","Timeline: dates, poets’ lives and events for context"],["ao","AO guide and levels","Mark scheme in plain words: what AO1, AO2 and AO3 reward"],["exam","The exam: Paper 2","Times, marks and what you have to do"],["planner","Exam plan","Revision planner: a timetable for the weeks you have"],["pastq","Past questions","Every Section B and Section C question so far"],["drills","Practise for Section B","Five-minute plan, which partner, first sentences, build a paragraph, context, mark it yourself"],["ready","The patchwork","A partner and two quotations ready for each of the fifteen poems"],["examday","The day itself","The evening before the exam, timings, extra time, if your mind goes blank"],["models","Model answers","Whole essays at different grades"],["routes","Grade routes","How to move up from grade 4 to 9"],["feedback","Examiners say","What helped, and what did not"],["method","The Method","Six steps for any poem you have not seen before"],["unseen","Unseen poems to practise","Section C, in pairs"],["cold","Read a poem cold","A first meeting, with no notes"],["u271","28.1: one unseen poem","24 marks"],["u272","28.2: compare two unseen poems","8 marks"],["toolkit","Methods toolkit","Terms and what they do: techniques, devices"],["play.word","The poet’s word","Choose the missing word, and say why: word choice, vocabulary"],["play.shades","Four shades","Words by strength: tone words, vocabulary, fond, devoted, bitter"],["play.turn","Where does it turn?","The turn, the volta, a change in tone"],["play.ends.all","First and last lines of all fifteen","Openings, endings, structure"],["words","Words to know","Hard words, meanings, glossary, your own language"],["hedging","Hedging bank","Ways to say perhaps"],["pitfalls","Pitfalls and how to fix them","The mistakes that cost marks"],["mock","Unseen mock exam","45 minutes, both questions"],["umodels","Unseen model answers","Grades 3, 5, 7 and 9"],["book","My commonplace book","Lines, words and notes you have kept"],["resources","Resources: videos and links","Watch, listen, read and practise"],["classroom","Classroom","Boards for lessons"],["classroom.lesson","A whole lesson","Fifty minutes, step by step, for any poem or pair: lesson plan"],["sheets","Sheets to print","Worksheets: gaps, notes in the margin, strips, cards, bingo"],["help","How to use this guide",""]].filter(([v])=>VIEWS[v.split(".")[0]]||v==="help");
  pages.forEach(([v,t,s])=>INDEX.push({k:"Page",t,s,go:v}));
  INDEX.push({k:"Page",t:"Step by step",s:"A calmer route: one job at a time, with plain English and sentence starters",go:"steps"});
  SB_PAGES.forEach(P=>INDEX.push({k:"Page",t:"Step by step · "+P.n+" "+P.h,s:P.goal,go:"steps."+P.id}));
  INDEX.push({k:"Page",t:"Step by step · teacher notes",s:"Diagnose, EAL, SEND, access arrangements, six sessions",go:"steps.teachers"});
  POEMS.forEach(p=>INDEX.push({k:"Poem",t:p.title,s:p.poet+" · "+p.idea,go:"poem."+p.id}));
  HEADS.forEach(h=>INDEX.push({k:"Theme",t:h.name+" "+h.sub,s:"Strongest in "+POEMS.filter(p=>p.mx[h.k]===2).map(p=>p.title).join(", "),go:"themes",th:h.k}));
  INDEX.push({k:"Game",t:"Review today",s:"Lines you have met before, back for another look",go:"recall",g:"queue"});
  MAKES().forEach(m=>INDEX.push({k:"Page",t:m.t,s:m.d,go:m.go}));
  GHUB().forEach(([,,L])=>L.forEach(g=>INDEX.push({k:"Game",t:g.t,s:g.d,go:g.go||"recall",g:g.k})));
  POEMS.forEach(p=>Object.entries((p.text&&p.text.glossary)||p.glossary||{}).forEach(([w,m])=>INDEX.push({k:"Word",t:w,s:(Array.isArray(m)?m[0]:m)+" · "+p.title,go:"poem."+p.id})));
  POEMS.forEach(p=>["must","useful","stretch"].forEach(l=>(((p.page||{}).context||{})[l]||[]).forEach(c=>INDEX.push({k:"Context",t:c.t,s:p.title+" · "+c.x,go:"poem."+p.id+".context"}))));
  PASTQ_B.forEach(q=>INDEX.push({k:"Past question",t:q.q,s:q.series,go:"pastq"}));
  quoteBank().forEach(x=>INDEX.push({k:"Quotation",t:x.q,s:POEM(x.p).title+", line "+x.l,go:"poem."+x.p+(x.m?".moments":"")}));
  POEMS.forEach(p=>allLines(p).forEach((l,i)=>INDEX.push({k:"Line",t:l,s:p.title+", line "+(i+1),go:"poem."+p.id})));
  TOOLKIT.forEach(t=>INDEX.push({k:"Method",t:t.t,s:t.d,go:"toolkit"}));
  UNSEEN.forEach(u=>INDEX.push({k:"Unseen",t:u.title,s:u.poet,go:visible(u)?"cold."+u.id:"unseen"}));
  PITFALLS.forEach(p=>INDEX.push({k:"Pitfall",t:p.x,s:p.fix,go:"pitfalls"}));
}
ACT.openSearch=()=>{const d=$("#sdlg");d.innerHTML=`<div class="dlg-top"><h2>Search</h2><button type="button" class="x" data-act="closeS">Close</button></div><input class="inp" id="s-in" data-in="search" aria-label="Search" placeholder="A poem, a theme, a game, a line…" autocomplete="off" style="margin-top:12px"><div class="sres" id="s-res" role="list"></div>`;try{d.showModal()}catch(e){d.setAttribute("open","")}setTimeout(()=>{const i=$("#s-in");i&&i.focus()},20)};
ACT.closeS=()=>$("#sdlg").close();
IN.search=t=>{const q=t.value.trim().toLowerCase();const r=$("#s-res");if(!q){r.innerHTML="";return}
  /* the title beats the small print, and a page, poem or theme beats a single line */
  const words=q.split(/\s+/),plain=s=>s.toLowerCase().replace(/[’']/g,"'").replace(/[‘“”]/g,""),q2=plain(q),w2=words.map(plain),ord=["Page","Poem","Theme","Game","Method","Unseen","Word","Context","Quotation","Past question","Pitfall","Line"];
  const small={Word:1,Context:1.5,Quotation:1.5,"Past question":2,Pitfall:2,Line:2};
  const score=x=>{const t=plain(x.t).replace(/^the /,"");return ((t===q2?0:t.startsWith(q2)?1:w2.every(w=>t.includes(w))?2:3)+(small[x.k]||0))*20+ord.indexOf(x.k)};
  const res=INDEX.filter(x=>{const h=plain(x.t+" "+x.s);return w2.every(w=>h.includes(w))}).map((x,i)=>[score(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,30).map(z=>z[2]);
  r.innerHTML=res.map(x=>`<button type="button" ${x.g?`data-act="sGame" data-g="${x.g}"`:x.th?`data-act="sTheme" data-v="${x.th}"`:`data-go="${x.go}"`} role="listitem"><span class="k">${x.k}</span><span><span class="t">${esc(x.t)}</span><span class="s">${esc(x.s)}</span></span></button>`).join("")||`<p class="note" style="padding:10px 0">Nothing for “${esc(t.value.trim())}”. Try one word from it, or check the spelling.</p>`};
ACT.sGame=b=>{$("#sdlg").close();ACT.startGame(b)};
ACT.sTheme=b=>{$("#sdlg").close();V.themeHead=b.dataset.v;if(ROUTE.v==="themes")rerender();else go("themes")};

/* ---------- boot ---------- */
