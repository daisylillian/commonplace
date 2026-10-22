/* =====================================================================
   STEP BY STEP
   A calmer route through Paper 2 poetry for pupils working towards a 4,
   and for pupils with SEND or EAL. Five steps. Every section is tagged
   Must know (m), Useful (u) or Stretch (x) and follows Show in the bar,
   so there is no separate aim setting. Plain-English versions are written
   for this route; quotations come from the poem records above.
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
const SB_PAIRS=[
 {a:"wwtp",b:"nt",both:"A love that ended, and still hurts years later.",diff:"Byron is still grieving in silence. Hardy has turned bitter: he decides that love lies."},
 {a:"lp",b:"s29",both:"Desire, told through nature.",diff:"Shelley tries to persuade someone else. Barrett Browning corrects her own thoughts and asks for the real man instead."},
 {a:"porph",b:"fb",both:"A man who wants to own a woman. We never hear her side.",diff:"Porphyria is killed. The farmer’s bride is trapped in her marriage."},
 {a:"wa",b:"mad",both:"A parent and child moving apart.",diff:"In ‘Walking Away’ the parent lets go. In ‘Mother, any distance’ the child tests how far he can go."},
 {a:"er",b:"cmg",both:"Love for an older family member.",diff:"Causley pictures his parents as perfect, like a dream. Waterhouse gets to know his grandfather by touch."},
 {a:"nt",b:"ws",both:"A couple in trouble, out in nature.",diff:"Hardy’s love dies and stays dead. Sheers’ couple come back together."}
];
const SB_WHY=[
 ["wwtp","Sorrow at the goodbye","Trapped in grief","At line 25 we learn the love was secret, so he can never grieve in public. The grief has nowhere to go."],
 ["fol","The boy follows his father","The father follows him","‘But today’: the father has grown old, and the roles have swapped."],
 ["s29","Thinking about him","Wanting him there","She decides that her thoughts of him get in the way of the real man."],
 ["ws","Silent and apart","Hands joined","The swans show the couple how to stay together through rough weather."],
 ["wa","A painful memory","Acceptance","Thinking about it for years, he sees that letting go is a sign of love."],
 ["nt","One cold meeting","A rule about all love","Later heartbreak makes him see the pond as proof that ‘love deceives’."]
];

/* ---------- step 2 · one line per poem (i = anchor index in the poem record) ---------- */
const SB_Q={
 wwtp:{i:2,mean:"They met in secret, so now he has to grieve alone, without telling anyone.",w:"grieve",d:"feel deep sadness, as when someone dies",gap:"grieve"},
 lp:{i:2,mean:"His last words: everything in nature kisses, so what is it all worth if you won’t kiss me?",w:"kiss not me",d:"old word order for ‘do not kiss me’",gap:"kiss"},
 porph:{i:1,mean:"He repeats ‘mine’: he believes he owns her.",w:"mine",d:"belonging to me",gap:"mine"},
 s29:{i:0,mean:"She thinks about him all the time.",w:"thee",d:"an old word for ‘you’",gap:"think"},
 nt:{i:2,mean:"He has learned that love lies and lets people down.",w:"deceives",d:"lies to; tricks",gap:"deceives"},
 lfy:{i:2,mean:"By the end, ‘me’ and ‘you’ have become ‘our’: the letters join them.",w:"souls",d:"the deep, inner part of a person",gap:"souls"},
 fb:{i:1,mean:"The bride almost never speaks: we only hear the farmer’s side.",w:"hardly",d:"almost not at all",gap:"speak"},
 wa:{i:2,mean:"Loving your child means letting them leave.",w:"letting go",d:"allowing someone to leave; no longer holding on",gap:"letting"},
 er:{i:1,mean:"His parents wait across the stream, on the other side.",w:"bank",d:"the land along the side of a river or stream",gap:"bank"},
 fol:{i:2,mean:"These two words flip the poem: now the father follows the son.",w:"But",d:"a word that warns you something is about to change",gap:"today"},
 mad:{i:1,mean:"His mother is the anchor that keeps him safe. He is the kite that wants to fly.",w:"anchor",d:"a heavy weight that stops a ship drifting away",gap:"Kite"},
 bywm:{i:2,mean:"The daughter imagines her mother before she was born, when the mother’s life was her own.",w:"mine",d:"belonging to me",gap:"Before"},
 ws:{i:2,mean:"At the end, the couple’s joined hands are like a pair of wings: together again.",w:"pair",d:"two things that belong together",gap:"wings"},
 ss:{i:2,mean:"His love is worth more than anything in the shop.",w:"priceless",d:"so valuable that no price is enough",gap:"priceless"},
 cmg:{i:2,mean:"The climb ends at his heart: what the grandchild finds is his love and kindness.",w:"heart",d:"also means kindness and love",gap:"heart"}
};
const SB_HOW5=[["Say it","Read it aloud three times. Use Hear it."],["Mean it","Say it in plain English."],["See it","Picture it. What do you see?"],["Place it","Which poem? The start, the middle or the end?"],["Use it","Write one sentence about it."]];
const SB_WW=[
 {p:"wwtp",q:"Pale grew thy cheek and cold, / Colder thy kiss;",w:"Colder",why:"‘Colder’ is stronger than ‘cold’: the kiss, which should show love, is the coldest thing of all. She seems almost lifeless."},
 {p:"wwtp",q:"Thy vows are all broken,",w:"all",why:"‘all’ leaves no exceptions: he blames her for breaking every promise, so his sorrow turns into accusation."},
 {p:"wwtp",q:"A knell in mine ear;",w:"knell",why:"A ‘knell’ is a funeral bell, so hearing her name feels like a death he is not allowed to mourn."},
 {p:"mad",q:"Anchor. Kite.",w:"Kite",why:"A kite flies high but is still tied to the ground: he wants freedom, but the bond with his mother still holds."},
 {p:"fol",q:"But today",w:"today",why:"‘today’ moves the poem from memory to now: the old admiration meets a new problem."}
];

/* ---------- step 3 · read it three times ---------- */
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
const SB_FEEL=[
 ["happy",[["joyful","full of happiness"],["content","calm and satisfied"],["elated","extremely happy and excited"]]],
 ["sad",[["mournful","full of grief"],["regretful","wishing something had not happened"],["wistful","sadly longing for something in the past"]]],
 ["angry",[["bitter","still hurt and angry, for a long time"],["resentful","angry about being treated unfairly"],["accusing","blaming someone"]]],
 ["worried",[["uneasy","feeling that something is wrong"],["anxious","very worried"],["uncertain","not sure"]]],
 ["loving",[["tender","gentle and caring"],["devoted","loving with complete loyalty"],["admiring","looking up to someone"]]],
 ["lonely",[["isolated","cut off from other people"],["abandoned","left alone by someone"],["yearning","wanting someone or something very much"]]]
];

/* ---------- step 4 · write ---------- */
const SB_JOBS=[
 {k:"p",n:"Point",ao:"AO1",d:"Answer the question in one sentence.",st:["The poet presents ___ as ___.","At the start of the poem, ___."]},
 {k:"e",n:"Evidence",ao:"AO1",d:"Give a short quotation, or describe the moment.",st:["This is clear when the speaker says ‘___’.","For example, in the last stanza, ___."]},
 {k:"x",n:"Explain",ao:"AO2",d:"Say what one word or image suggests, and why.",st:["The word ‘___’ suggests ___ because ___.","The image of ___ makes the speaker seem ___."]},
 {k:"l",n:"Link",ao:"AO1",d:"Link to another part of the poem. In Section B, link to the other poem.",st:["Later in the poem, ___.","This links to the ending, where ___."]}
];
const SB_DEVJOB={k:"d",n:"Develop",ao:"AO2",d:"Towards a 5: say why it matters.",st:["This matters because ___.","This is important at the end because ___."]};
const SB_PARA=[
 {id:"wwtp",n:"When We Two Parted",q:"How does Byron present the speaker’s feelings about the end of the relationship?",
  s:["Byron presents the speaker as still grieving, years after the relationship ended.","He says, ‘In silence I grieve’.","The word ‘silence’ suggests that he cannot tell anyone how he feels, because the relationship was a secret.","This links to the last line, ‘With silence and tears’, which shows that his grief has not moved on."],
  dev:"This matters because a secret love cannot be mourned in public, so his grief has nowhere to go."},
 {id:"voice",n:"The Voice",q:"In ‘The Voice’, how does the poet present the speaker’s feelings about the woman he has lost?",
  s:["Hardy presents the speaker as longing to hear the woman again.","He repeats, ‘how you call to me, call to me’.","The repetition sounds like an echo, which suggests that her voice is fading but he still wants to hear it.","Later, he wonders if it is ‘only the breeze’, so his hope starts to turn into doubt."],
  dev:"This matters because the poem never tells us whether the voice is real, so we share his uncertainty."},
 {id:"birthday",n:"A Birthday",q:"In ‘A Birthday’, how does the poet present the speaker’s happiness?",
  s:["Rossetti presents the speaker’s happiness as too big to describe.","She says her heart is ‘gladder than all these’.","The word ‘gladder’ suggests that none of her lovely comparisons is enough, because her joy is greater than all of them.","This links to the second stanza, where she gives orders for a grand celebration, so her joy becomes public."],
  dev:"This matters because the title becomes a metaphor: love makes her feel as if her life has just begun."}
];
const SB_ROUNDS=[["See it","Read the model aloud. Notice the job each sentence does.",[0,0,0,0]],["Finish it","Three jobs are done. You write the last one.",[0,0,0,1]],["Build it","You have the point and the evidence. Explain it, then link it.",[0,0,1,1]],["Own it","Only the question is left. Write all four jobs yourself.",[1,1,1,1]]];
const SB_BEC=[
 {good:"Byron calls her name ‘A knell’, which suggests that hearing it feels like a funeral, because their love has died.",bad:"Byron uses the word ‘knell’, which is a metaphor.",why:"It says what ‘knell’ suggests, and why. Naming the metaphor is not enough."},
 {good:"The ending repeats line 2, which shows that years have passed but the speaker’s grief has not changed.",bad:"The poem has a cyclical structure because the ending repeats the start.",why:"Both notice the repetition, but only one says what it shows."},
 {good:"The simile ‘like a singing bird’ suggests that her joy is natural and full of life.",bad:"Rossetti uses lots of similes to show that she is happy.",why:"It picks one simile and explains it."}
];
const SB_LADDERS=[
 {n:"Grief",r:[["Everyday","He is sad because they broke up."],["More precise","He is still mourning the relationship, years later."],["Analytical","Byron presents the speaker’s grief as trapped, because a secret love cannot be mourned in public."]]},
 {n:"Joy",r:[["Everyday","She is really happy."],["More precise","She is overjoyed that her love has come to her."],["Analytical","Rossetti presents love as a rebirth: it is ‘the birthday of my life’."]]}
];
const SB_VERBS=[["presents","shows someone or something in a certain way","Byron presents the speaker as heartbroken."],["suggests","hints at a meaning","The word ‘knell’ suggests death."],["shows","makes something clear","The last line shows that nothing has changed."],["implies","suggests without saying it directly","‘Colder thy kiss’ implies that her love has gone."],["emphasises","makes something stand out","The repetition emphasises how much he misses her."],["contrasts","shows a difference","Sheers contrasts the storm with the calm swans."]];
const SB_DEVICES=["repetition","simile","cyclical structure","metaphor"];

/* ---------- step 5 · the exam ---------- */
const SB_DECODE={
 B:{n:"Section B",src:"AQA, June 2024",parts:[["Compare","Compare","Write about how the two poems are similar and different."],["how poets present","Writer’s choices","Explain what the poets do: words, images, shape. (AO2)"],["powerful feelings about love","Focus","This is the focus. Use these words in every paragraph."],["in ‘Neutral Tones’","The printed poem","This poem is printed on the paper. Start with it."],["and in one other poem from ‘Love and relationships’.","Your choice","Choose a poem that fits the focus and that you know well. You write about it from memory."]]},
 C1:{n:"27.1",src:"practice question",parts:[["In ‘The Voice’,","One poem","You have not seen it before. Read it calmly, more than once."],["how does the poet present","Writer’s choices","Explain the poet’s choices: words, images, changes."],["the speaker’s feelings","Focus","How does the speaker feel? Does the feeling change?"],["about the woman he has lost?","About what","Keep every paragraph about this. No context: Section C has no marks for it."]]},
 C2:{n:"27.2",src:"practice question",parts:[["In both ‘The Voice’ and ‘A Birthday’","Both poems","Write about both poems in every paragraph."],["the speakers describe strong feelings about love.","Given to you","The question gives you the idea. Don’t explain it again."],["What are the similarities and/or differences","Compare","Similar, different, or both: all of these are fine."],["between the methods the poets use","Methods only","Talk about the poets’ choices: words, images, shape. (AO2 only)"],["to present these feelings?","Effect","Say what each method shows about the feelings."]]}
};
const SB_SHAPE=[
 {n:"Section B",m:EXAM.B.mins,b:[["Plan",4,"Underline the focus. Choose poem B. Pick two or three lines from each poem."],["Poem A",12,"Two paragraphs, four jobs each."],["Poem B",12,"Two paragraphs. Start with ‘Similarly,’ or ‘In contrast,’."],["Both",11,"One paragraph: one way they are similar, one way they differ."],["Check",3,"Focus words? Both poems? ‘Because’?"]]},
 {n:"27.1",m:EXAM.C1.mins,b:[["Plan",7,"Read it three times (Step 3)."],["Opening",9,"Your first sentence answers the question. Then the opening lines."],["The change",9,"Where the feeling changes, and why."],["Ending",8,"How it ends, and what that shows."],["Check",2,"Question? Evidence? Explained?"]]},
 {n:"27.2",m:EXAM.C2.mins,b:[["Read B",3,"Read the 27.2 question first. What is poem B’s attitude?"],["Compare",7,"One or two comparisons. Both poems in each, one method each."]]}
];
const SB_STUCK=[
 ["I don’t understand the unseen poem.","Title + speaker + one feeling. Then write about the parts you do understand."],
 ["I can’t remember a quotation.","Describe the moment: ‘At the end of the poem, the father stumbles behind his son.’ Then explain it."],
 ["I can’t name the technique.","Write ‘the word…’, ‘the image of…’ or ‘the ending…’. Then say what it suggests."],
 ["I’ve lost the question.","Write: ‘The poet presents [the focus] as…’ and carry on."],
 ["I can’t choose a poem for Section B.","Choose the one where you know two or three lines that fit the focus, not just your favourite."],
 ["I’m running out of time on 27.2.","One comparison is enough to start: both poems, one method each, one comparison word."]
];
const SB_HABITS=["Answer the exact question in your first sentence.","Use short quotations: two or three words are enough.","Explain with ‘which suggests…’ or ‘because…’.","Write about the start and the end of the poem.","In Section B, write about both poems, and use a comparison word.","In Section C, leave context out.","Say ‘the speaker’, not ‘the poet’, when you mean the voice in the poem."];
const SB_CMP={
 nt:"Both Byron and Hardy present a break-up that still hurts years later, but Byron’s speaker is still grieving in ‘silence’, whereas Hardy’s has decided that ‘love deceives’.",
 ws:"Both poems begin in silence, but while Byron’s speaker stays trapped in it, the couple in ‘Winter Swans’ end with their hands joined like ‘a pair of wings’.",
 lp:"Where Shelley’s speaker wants a kiss that has not happened yet, Byron’s remembers a kiss that went cold: ‘Colder thy kiss’."
};
const SB_CONN=["Both","Similarly,","whereas","In contrast,","However,"];

/* ---------- the five steps ---------- */
const SB_PAGES=[
 {id:"poems",n:1,t:"Poems",h:"Know the fifteen poems",ao:["AO1"],goal:"You can say what each poem is about in one sentence, and how it ends.",
  short:["There are fifteen poems.","For each one, know who speaks, what happens and how it ends.","That is enough to start."],
  chk:["I can say what each poem is about in one sentence.","I can say how the speaker feels at the start and at the end.","I can name a good partner for three poems."],chk5:"I can explain why a poem changes, not just how.",
  keep:["‘I think of thee!’","Sonnet 29, line 1","Barrett Browning’s first line, and now yours: fifteen poems you can think of without the book."]},
 {id:"quotes",n:2,t:"Quotes",h:"Learn a few lines well",ao:["AO1","AO2"],goal:"You know one short line from every poem, and what it means.",
  short:["Learn a few lines well, not lots of lines badly.","Two or three words are enough.","If you forget a line, describe the moment instead."],
  chk:["I can say one line from each poem from memory.","I can explain each line in plain English.","If I forget a line, I can describe the moment instead."],chk5:"I can explain one word in a line, not just the whole line.",
  keep:["‘Anchor. Kite.’","Mother, any distance, line 8","Armitage needs two words for a whole relationship. Your fifteen lines will work as hard."]},
 {id:"read",n:3,t:"Read",h:"Read a poem calmly",ao:["AO1","AO2"],goal:"You can read a poem you have never seen, and say what is happening.",
  short:["In Section C, you read poems you have never seen.","Read each one three times.","First what happens, then how it feels, then three lines."],
  chk:["I can say who is speaking and what is happening.","I can say how the speaker feels at the start and at the end.","I can pick three lines: the opening, the change and the ending."],chk5:"I can find the line that changes how I read the opening.",
  keep:["‘righting in rough weather’","Winter Swans, line 12","Sheers’ swans right themselves in rough weather. You kept your balance on a poem you had never seen."]},
 {id:"write",n:4,t:"Write",h:"Write a paragraph",ao:["AO1","AO2"],goal:"You can write a clear paragraph that does four jobs.",
  short:["A good paragraph does four jobs.","Make a point. Give evidence. Explain it.","Then link it to another part of the poem."],
  chk:["I can write a paragraph that does all four jobs.","I can explain a quotation with ‘which suggests’ or ‘because’.","I can link to another part of the poem."],chk5:"I can add a sentence that says why it matters.",
  keep:["‘An expert.’","Follower, line 5","Heaney’s father keeps the furrow straight. Four jobs, in order, in every paragraph."]},
 {id:"exam",n:5,t:"Exam",h:"Answer the questions",ao:["AO1","AO2","AO3"],goal:"You know what each question wants, and what to do minute by minute.",
  short:["Paper 2 has three poetry questions.","Section B compares two anthology poems.","Section C has two unseen questions: 27.1 and 27.2."],
  chk:["I can find the focus words in a question.","I know the order and the timings for Sections B and C.","I know what to do if I get stuck."],chk5:"I can write about both poems in the same paragraph.",
  keep:["‘to fall or fly’","Mother, any distance, line 15","Armitage leaves his ending open. Yours needn’t be: you know what each question wants."]}
];
const SB_IDS=SB_PAGES.map(P=>P.id);
const SB_AOT={AO1:"AO1: answer the question and use evidence",AO2:"AO2: explain the poet’s choices",AO3:"AO3: context that changes the reading (Section B only)"};

/* ---------- teacher notes ---------- */
const SB_TN={
 poems:"Use ‘Which poem is it?’ as a starter: three options keep the reading load low. Read the plain-English sentences aloud first, then let pupils use Hear it on their own. For quick retrieval, give a title and ask for who speaks, what happens and how it ends.",
 quotes:"Fifteen short lines, one per poem, is enough for a 4. Drill recognition first (Which poem?), then recall (Fill the gap). Quiz answers feed the Recall queue. Accept ‘describe the moment’ answers in class so pupils have practised it before the exam.",
 read:"Model Pass 1 aloud under the visualiser: think aloud rather than explain. One stanza at a time with plain English is the default; turn plain English off for a second reading to check understanding. The Pass 3 frames can be done orally first.",
 write:"Start each pupil at the round they can manage, from See it (read and notice) to Own it (all four jobs). Oral rehearsal before writing helps EAL pupils and pupils with weaker working memory. The because test works well on mini-whiteboards.",
 exam:"Practise reading the question on its own, without writing the essay. Set 27.2 as a ten-minute task to protect 27.1 time. For pupils with extra time, work out their timings with them (see Teacher notes)."
};
const SB_DIAG=[
 ["Retells the poem line by line","Ask for the poem in one sentence: who, what, how it ends","Step 3: Pass 1","read.three"],
 ["Can’t get started on an unseen poem","Title + speaker + one feeling, said aloud","Step 3: Stuck? Start here","read.stuck"],
 ["Lists techniques without explaining them","Ask ‘which suggests…?’ after every technique","Step 4: the because test","write.because"],
 ["Knows the poems, not the lines","Allow ‘describe the moment’: does the answer improve?","Step 2: one line for each poem","quotes.lines"],
 ["Uses ‘sad’ and ‘happy’ for everything","Ask for one sharper word per paragraph","Step 3: feeling words","read.feel"],
 ["Writes about one poem only in Section B","Ask for one sentence with ‘whereas’","Step 5: compare in one sentence","exam.compare"],
 ["Brings context into Section C","Remove the context sentence: is anything lost?","Step 5: read the question","exam.decode"],
 ["Spends too long on 27.2","Time a ten-minute 27.2 on its own","Step 5: the shape of your answer","exam.shape"],
 ["Ignores the ending","Ask how the poem ends, and how that differs from the start","Step 1: the fifteen, start → end","poems.fifteen"],
 ["Strong aloud, weak on paper","Scribe the spoken answer, then compare","Step 4: build a paragraph, round 1","write.build"],
 ["Explains the whole line, not one word","Ask which single word does the work","Step 2: the word that does the work","quotes.word"]
];
const SB_EAL=[
 "Pink words carry meanings. Tap a dotted word in a poem; ‘Add to my words’ saves it to My commonplace book, with a box for the meaning in the pupil’s home language.",
 "Plain English sits under every stanza in ‘Read it three times’. Turn it off for a second reading to check understanding.",
 "Hear it reads any box aloud in a British English voice. The speed is in Reading tools.",
 "Sentence starters (purple) give the grammar of analysis: ‘The word … suggests … because …’. Let pupils say the sentence before they write it.",
 "Pre-teach the old words before reading Byron: thee, thy, thou, wert, o’er.",
 "Let pupils plan or talk in their home language, then write in English. Ideas come first; precise vocabulary follows.",
 "Feeling words move from everyday to precise. Ask for one swap per paragraph."
];
const SB_SEND=[
 "One stanza at a time cuts the reading load. On a wide screen, the poem and the task sit side by side.",
 "Every choice has three or four options, and a wrong answer can be tried again with a hint.",
 "Reading tools: Clear reading (a plainer font, larger text), text size, colour overlays, a reading ruler and calmer motion. Settings stay on this device.",
 "Every step has the same shape: In short, sections, Check yourself. Predictable pages help autistic pupils and pupils with weaker working memory.",
 "Three ticks per step make progress small and visible.",
 "The four jobs can be done aloud, scribed, or typed before they are handwritten."
];
const SB_SESS=[["1","Step 1","The fifteen in plain English; ‘Which poem is it?’ twice."],["2","Step 2","One line each for the first eight poems; the quiz on ‘Which poem?’."],["3","Steps 2 and 3","The other seven lines; ‘Read it three times’ on ‘When We Two Parted’."],["4","Steps 3 and 4","‘Read it three times’ on ‘The Voice’; build a paragraph, rounds 1 and 2."],["5","Step 4","Rounds 3 and 4; the because test on mini-whiteboards."],["6","Step 5","Read the question; the shape of your answer; a ten-minute 27.2."]];

/* ---------- helpers ---------- */
V.sb={open:{},mc:{},ord:{},g1:null,qz:null,rp:"wwtp",pass:1,stz:0,one:true,plain:true,hit:[],focus:"wwtp",round:1,dec:"B",decOpen:{},ww:{}};
V.sbFrom=null;
const SB_TL={m:"Must know",u:"Useful",x:"Stretch"},SB_D={m:1,u:2,x:3};
function sbChk(){return U.sbs.chk||(U.sbs.chk={})}
function sbDone(id){return (sbChk()[id]||[]).slice(0,3).filter(Boolean).length}
const sbTier=t=>`<span class="sbt" data-t="${t}"><i aria-hidden="true"></i>${SB_TL[t]}</span>`;
const hearBtn=(t,l)=>`<button type="button" class="sbhear" data-act="say" data-t="${esc(t)}" aria-label="${esc(l||"Hear it read aloud")}">${IC.hear}<span>Hear it</span></button>`;
const sbStems=st=>`<p class="sbstem"><span class="mono">Start with</span>${st.map(esc).join(' <span class="sbor">or</span> ')}</p>`;
function sbModel(id,text,lab){const o=!!V.sb.open[id];return `<div class="sbmw"><button type="button" class="btn sm" data-act="sbShow" data-id="${id}" data-lab="${esc(lab||"Show the model")}" aria-expanded="${o}" aria-controls="${id}">${o?"Hide":esc(lab||"Show the model")}</button><div class="sbmodel" id="${id}"${o?"":" hidden"}><p>${esc(text)}</p></div></div>`}
function sbMC(key,ask,opts,ans,why,hint){
  if(!V.sb.ord[key])V.sb.ord[key]=shuffle(opts.map((_,i)=>i));
  const pick=V.sb.mc[key],done=pick!==undefined,ok=pick===ans,fid2="fb-"+key.replace(/[^\w-]/g,"-");
  return `<div class="sbmc"><p class="sbask">${esc(ask)}</p><div class="sbopts" role="group" aria-label="${esc(ask)}">${V.sb.ord[key].map(j=>`<button type="button" class="opt${done&&ok&&j===ans?" right":""}${done&&!ok&&j===pick?" wrong":""}" data-act="sbPick" data-k="${esc(key)}" data-j="${j}"${done&&ok?" disabled":""}>${esc(opts[j])}</button>`).join("")}</div>${done?`<p class="sbfb ${ok?"ok":"bad"}" id="${fid2}" tabindex="-1"><b>${ok?"Yes.":"Not quite."}</b> ${esc(ok?why:(hint||"Look again, then try another answer."))}</p>`:""}</div>`;
}
function sbSec(t,id,h,sub,body){return `<section class="sbsec" data-t="${t}"${t!=="m"?` data-d="${SB_D[t]}"`:""} id="pn-${id}" aria-labelledby="h-${id}"><header class="sbsh">${sbTier(t)}<h2 id="h-${id}">${h}</h2>${sub?`<p class="sbsub">${sub}</p>`:""}</header>${body}</section>`}
function sbPlainSec(id,h,sub,body){return `<section class="sbsec plain" id="pn-${id}" aria-labelledby="h-${id}"><header class="sbsh"><h2 id="h-${id}">${h}</h2>${sub?`<p class="sbsub">${sub}</p>`:""}</header>${body}</section>`}
function refocus(sel){requestAnimationFrame(()=>{const el=$(sel);if(el&&!el.disabled)el.focus({preventScroll:true})})}
function rr(sel){rerender();if(sel)refocus(sel)}
function stzOf(p,line){const t=textOf(p);let n=0;for(let i=0;i<t.stanzas.length;i++){n+=t.stanzas[i].length;if(line<=n)return i}return 0}

/* ---------- title-page art: five highlighter steps on a ruled page ---------- */
function sbArt(){
  const L=[];for(let y=30;y<=210;y+=20)L.push(`<line class="r" x1="0" x2="300" y1="${y}" y2="${y}"/>`);
  const pt=i=>[56+i*44,190-i*40];
  const steps=SB_PAGES.map((P,i)=>{const [x,y]=pt(i);const done=sbDone(P.id)===3;return `<g style="--i:${i}"><rect class="sw${done?" on":""}" x="${x}" y="${y-14}" width="70" height="16"/><text class="nm" x="${x+3}" y="${y-1}">${P.n}</text><text class="lb" x="${x+20}" y="${y-3}">${P.t}</text><circle class="knot" cx="${x-7}" cy="${y-5}" r="3.2"/></g>`}).join("");
  const rope="M24 226 L"+SB_PAGES.map((_,i)=>{const [x,y]=pt(i);return (x-7)+" "+(y-5)}).join(" L")+" L292 6";
  return `<svg viewBox="0 0 300 230" aria-hidden="true" focusable="false">${L.join("")}<line class="mg" x1="30" x2="30" y1="0" y2="230"/><line class="mg" x1="33.5" x2="33.5" y1="0" y2="230"/><path class="rope" d="${rope}"/>${steps}</svg>`;
}

/* ---------- start ---------- */
function sbStart(){
  const next=SB_PAGES.find(P=>sbDone(P.id)<3),last=U.sbs.last;
  const rows=SB_PAGES.map(P=>{const d=sbDone(P.id);return `<li class="sbstone${d===3?" done":d?" part":""}"><button type="button" data-go="steps.${P.id}"><span class="sbsn">${P.n}</span><span class="sbst"><b><span>${P.h}</span></b><span class="sbsg">${esc(P.goal)}</span></span><span class="sbss">${d===3?"Kept ✓":d?d+" of 3 ticked":"Not started"}</span></button></li>`}).join("");
  const short=["This is a calmer way through the poetry paper.","There are five steps. Do them in order.","Each step has a few things to learn, and one thing to do."];
  return `<header class="sbhero"><div><p class="kick">Commonplace · for pupils working towards a 4</p><h1 class="sbtitle" id="sbh1" tabindex="-1">Step <i>by</i> step</h1>
     <figure class="sbmotto"><blockquote>‘I decide to do it free, without a rope or net.’</blockquote><figcaption>Andrew Waterhouse, ‘Climbing My Grandfather’, line 1</figcaption></figure>
     <p class="sbwink">Waterhouse climbs without a rope. Here you get one: five steps, one hold at a time.</p></div>
    <div class="sbart">${sbArt()}</div></header>
   <div class="sbshort"><p class="lab">In short</p><p class="sbsl">${short.map(s=>`<span>${s}</span>`).join("")}</p>${hearBtn(short.join(" "))}</div>
   <section class="sbsec plain" id="pn-path"><header class="sbsh"><h2>Your five steps</h2><p class="sbsub">Tick the boxes at the end of each step. A finished step is kept, like a line in your book.</p></header>
    <ol class="sbpath">${rows}</ol>
    <div class="row" style="margin-top:16px">${next?`<button type="button" class="btn pri big" data-go="steps.${next.id}">${sbDone(next.id)||next.n>1?"Carry on: ":"Start with "}Step ${next.n}: ${next.t} →</button>`:`<button type="button" class="btn pri big" data-go="steps.exam">All five kept. Practise the exam →</button>`}${last&&SB_IDS.includes(last)&&(!next||last!==next.id)?`<button type="button" class="btn" data-go="steps.${last}">Back to where you were</button>`:""}</div></section>
   <div class="sbgrid">
    <section class="sbbox"><p class="kick">How the layers work</p><h2>What to learn first</h2>
     <ul class="sblegend"><li>${sbTier("m")}<span>The core. Everyone learns this first.</span></li><li>${sbTier("u")}<span>Learn this next, when the core feels easy.</span></li><li>${sbTier("x")}<span>Extra, for pupils working towards a 5.</span></li><li><span class="sblc frame">Purple</span><span>Sentence starters, to help you write.</span></li><li><span class="sblc def">Pink</span><span>What a word means. Tap a dotted word to see it.</span></li><li><span class="sblc kept-mark">Yellow</span><span>Lines you keep, and steps you finish.</span></li></ul>
     <p class="lab" style="margin-top:4px">Show</p><span class="seg" role="group" aria-label="How much to show">${showBtns()}</span></section>
    <section class="sbbox"><p class="kick">Reading help</p><h2>Make it easier to read</h2>
     <div class="row"><button type="button" class="tog" data-act="sbSet" data-k="clear" aria-pressed="${S.clear}">Clear reading</button><button type="button" class="tog" data-act="sbSet" data-k="size" data-v="${S.size==="l"?"m":"l"}" aria-pressed="${S.size==="l"||S.size==="xl"}">Bigger text</button><button type="button" class="tog" data-act="sbSet" data-k="ruler" aria-pressed="${S.ruler}">Reading ruler</button><button type="button" class="tog" data-act="sbSet" data-k="calm" aria-pressed="${S.calm}">Calmer motion</button></div>
     <p class="lab" id="sb-ov">Colour overlay</p><span class="ov-sw" role="group" aria-labelledby="sb-ov">${Object.keys(OVC).map(k=>`<button type="button" data-act="sbSet" data-k="ov" data-v="${k}" aria-pressed="${S.ov===k}" aria-label="${k} overlay" title="${k}" style="--sw:${OVC[k]}"></button>`).join("")}</span>
     <p class="note">Every box has <b>Hear it</b>, which reads it aloud. More in Reading tools at the top.</p></section>
    <section class="sbbox"><p class="kick">What the examiner wants</p><h2>Three things</h2>
     <ul class="sbaol">${Object.keys(SB_AOT).map(k=>`<li><span class="sbao">${k}</span><span>${esc(SB_AOT[k].replace(/^AO\d: /,""))}</span></li>`).join("")}</ul>
     <p class="note">Section C has no marks for context: AO3 is for Section B only.</p><div><button type="button" class="btn sm" data-go="ao">The AO guide</button></div></section>
   </div>
   <section class="sbbox sbtcta"><div><p class="kick">For teachers</p><h2>Teacher notes</h2><p>A note for each step, a diagnostic table, EAL and SEND strategies, access arrangements and a six-session plan.</p></div><button type="button" class="btn" data-go="steps.teachers">Teacher notes →</button></section>`;
}

/* ---------- page frame ---------- */
function sbHead(P){return `<header class="sbhead"><div class="sbnum" aria-hidden="true">${P.n}</div><div><p class="sbkick"><span class="mono">Step ${P.n} of 5</span>${P.ao.map(a=>`<button type="button" class="sbao" data-go="ao" title="${esc(SB_AOT[a])}">${a}</button>`).join("")}</p><h1 id="sbh1" tabindex="-1">${P.h}</h1><p class="sbgoal"><span class="mono">By the end</span>${esc(P.goal)}</p></div></header>
  <div class="sbshort"><p class="lab">In short</p><p class="sbsl">${P.short.map(s=>`<span>${esc(s)}</span>`).join("")}</p>${hearBtn(P.short.join(" "))}</div>`}
function sbToc(secs){return `<nav class="sbtoc" aria-label="On this page"><span class="lab">On this page</span>${secs.map(s=>`<button type="button" class="chip" data-act="jump" data-k="${s[1]}"${s[0]!=="m"?` data-d="${SB_D[s[0]]}"`:""}><i class="sbdot" data-t="${s[0]}" aria-hidden="true"></i>${s[2]}</button>`).join("")}</nav>`}
function sbHiddenNote(secs){const h=secs.filter(s=>SB_D[s[0]]>S.show);if(!h.length)return"";const u=h.filter(s=>s[0]==="u").length,x=h.length-u;
  return `<div class="sbhidden"><p><span class="mono">More on this page</span>${[u?u+" Useful":"",x?x+" Stretch":""].filter(Boolean).join(" and ")} section${h.length===1?" is":"s are"} hidden. Show ${h.length===1?"it":"them"} when the core feels easy.</p><div class="row">${S.show<2?`<button type="button" class="btn sm" data-act="setShow" data-v="2">Show + Useful</button>`:""}<button type="button" class="btn sm" data-act="setShow" data-v="3">Show + Stretch</button></div></div>`}
function sbFoot(P){const c=sbChk()[P.id]||[],all=P.chk.every((_,i)=>c[i]),i=SB_PAGES.indexOf(P),prev=SB_PAGES[i-1],next=SB_PAGES[i+1];
  const tick=(k,s)=>`<button type="button" class="sbtick" data-act="sbChk" data-k="${P.id}:${k}" aria-pressed="${!!c[k]}"><i aria-hidden="true"></i><span>${esc(s)}</span></button>`;
  return `<section class="sbcheck" id="pn-check" aria-labelledby="h-check"><p class="lab">Check yourself</p><h2 id="h-check">Can you do this?</h2><ul>${P.chk.map((s,k)=>`<li>${tick(k,s)}</li>`).join("")}</ul>
   <div class="sbchk5" data-d="3">${sbTier("x")}${tick(3,P.chk5)}</div>
   ${all?`<div class="sbkept"><p><span class="kept-mark sbk">Kept.</span> Step ${P.n} is in your book.</p><p class="sbkq">${esc(P.keep[0])}<span class="mono">${esc(P.keep[1])}</span></p><p class="sbwink">${esc(P.keep[2])}</p></div>`:`<p class="note" style="margin-top:12px">Tick each one when you can do it without help.</p>`}</section>
  <details class="sbtn"><summary><span class="mono">For teachers</span>Teaching this step</summary><p>${esc(SB_TN[P.id])}</p><button type="button" class="btn sm" data-go="steps.teachers">All teacher notes →</button></details>
  <nav class="sbnav" aria-label="Previous and next step">${prev?`<button type="button" data-go="steps.${prev.id}"><span class="mono">Back</span>Step ${prev.n}: ${prev.t}</button>`:`<button type="button" data-go="steps"><span class="mono">Back</span>The start</button>`}${next?`<button type="button" class="nx" data-go="steps.${next.id}"><span class="mono">Next</span>Step ${next.n}: ${next.t}</button>`:`<button type="button" class="nx" data-go="steps"><span class="mono">Finished?</span>Back to the start</button>`}</nav>`}

const SBR={};
/* ---------- step 1 · poems ---------- */
function sbG1New(){const pool=shuffle(POEMS).slice(0,6);V.sb.g1={k:0,pick:null,score:0,res:[],qs:pool.map(p=>({id:p.id,opts:shuffle([p.id,...shuffle(POEMS.filter(x=>x.id!==p.id)).slice(0,2).map(x=>x.id)])}))}}
function sbDots(G){return `<div class="dots" aria-hidden="true">${G.qs.map((_,i)=>`<i class="${i<G.res.length?(G.res[i]?"ok":"no"):(i===G.k?"cur":"")}"></i>`).join("")}</div>`}
function sbG1(){if(!V.sb.g1)sbG1New();const G=V.sb.g1,n=G.qs.length;
  if(G.k>=n)return `<div class="qz sbqz">${sbDots(G)}<p class="ask">${G.score} of ${n}</p><p class="muted">${G.score===n?"Every one. Try again tomorrow: new poems each time.":"Play again: you get new poems each time."}</p><div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="sbG1" data-v="new">Play again</button></div></div>`;
  const Q=G.qs[G.k],p=POEM(Q.id),say=SB_PLAIN[Q.id].say;
  return `<div class="qz sbqz">${sbDots(G)}<p class="mono" style="margin-top:12px">Question ${G.k+1} of ${n}</p><p class="qq sbqq">${esc(say)}</p><div class="row">${hearBtn(say)}</div><p class="ask">Which poem is it?</p>
   <div class="sbopts">${Q.opts.map(id=>`<button type="button" class="opt${G.pick&&id===Q.id?" right":""}${G.pick&&id===G.pick&&id!==Q.id?" wrong":""}" data-act="sbG1" data-v="${id}"${G.pick?" disabled":""}>‘${esc(POEM(id).title)}’</button>`).join("")}</div>
   ${G.pick?`<p class="sbfb ${G.pick===Q.id?"ok":"bad"}" id="fb-g1" tabindex="-1"><b>${G.pick===Q.id?"Yes.":"Not this time."}</b> It is ‘${esc(p.title)}’ by ${esc(p.poet)}. The speaker ends up ${esc(SB_PLAIN[Q.id].b)}.</p><div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="sbG1" data-v="next">${G.k===n-1?"Finish":"Next"}</button></div>`:""}</div>`}
SBR.poems=()=>[
 ["m","four","Four questions for every poem","Ask these about any poem, every time. The purple words help you start.",
  `<ol class="sbfour">${SB_FOUR.map((f,i)=>`<li><span class="n">${i+1}</span><b>${f[0]}</b><span class="frame">${esc(f[1])}</span></li>`).join("")}</ol>`],
 ["m","fifteen","The fifteen, in plain English","One sentence each, and how the speaker feels at the start and at the end.",
  `<div class="sbfif">${POEMS.map(p=>{const X=SB_PLAIN[p.id];return `<article class="sbfc"><div class="row" style="justify-content:space-between;gap:6px"><span class="pn mono">P${p.n}</span><span class="row" style="gap:3px">${hds(p.heads)}</span></div><div class="c-t"><h3><button type="button" data-go="poem.${p.id}">‘${esc(p.title)}’</button></h3>${emb(p.id,"c-emb")}</div><p class="by">${esc(p.poet)}</p><p>${esc(X.say)}</p><p class="sbarrow"><span class="mono">Start</span><b>${esc(X.a)}</b><i aria-hidden="true">→</i><span class="mono">End</span><b>${esc(X.b)}</b></p><div>${hearBtn(p.title+". "+X.say+" At the start, "+X.a+". At the end, "+X.b+".")}</div></article>`}).join("")}</div>`],
 ["m","which","Which poem is it?","A game. Read the sentence, then choose the poem. Six questions.",`<div id="sb-g1">${sbG1()}</div>`],
 ["u","themes","Five big ideas","Exam questions are usually about one of these. The letters match the tags on each poem.",
  `<ul class="sbheads">${HEADS.map(h=>`<li><span class="hd on" data-k="${h.k}">${h.k}</span><div><h3>${h.name} <i>${h.sub}</i></h3><p>${esc(SB_HEADS[h.k])}</p><p class="row" style="gap:5px;margin-top:6px">${POEMS.filter(p=>p.mx[h.k]===2).map(p=>`<button type="button" class="chip" data-go="poem.${p.id}">P${p.n} ${esc(p.title)}</button>`).join("")}</p></div></li>`).join("")}</ul>`],
 ["u","pairs","Six pairs to know","In Section B, you compare two poems. These pairs work well together.",
  `<ul class="sbpairs">${SB_PAIRS.map(x=>{const A=POEM(x.a),B=POEM(x.b);return `<li><p class="sbpt2"><button type="button" data-go="poem.${A.id}">‘${esc(A.title)}’</button> <span aria-hidden="true">+</span><span class="sr">and</span> <button type="button" data-go="poem.${B.id}">‘${esc(B.title)}’</button></p><p><span class="mono">Both</span>${esc(x.both)}</p><p><span class="mono">Difference</span>${esc(x.diff)}</p></li>`}).join("")}</ul>${sbStems(["Both poems show ___, but ___ whereas ___."])}<div class="row"><button type="button" class="btn sm" data-go="pairs">Find a partner for any poem</button></div>`],
 ["x","change","Why does it change?","Answers near a 5 explain why the ending is different from the start, not just that it is.",
  `<ol class="sbwhy">${SB_WHY.map((w,i)=>`<li><p class="sbwt">‘${esc(POEM(w[0]).title)}’</p><div class="sbwr"><span>${esc(w[1])}</span><span class="sbrel" aria-hidden="true">→</span><span>${esc(w[2])}</span></div>${sbModel("sbm-why-"+i,w[3],"Why?")}</li>`).join("")}</ol>${sbStems(["At the start ___, but by the end ___, because ___."])}`]
];

/* ---------- step 2 · quotes ---------- */
function sbQzNew(mode){const pool=shuffle(POEMS).slice(0,6);V.sb.qz={mode,k:0,pick:null,score:0,res:[],qs:pool.map(p=>{const Q=SB_Q[p.id],a=p.anchors[Q.i][0];
  if(mode==="gap")return {id:p.id,show:a,ans:Q.gap,opts:shuffle([Q.gap,...shuffle(POEMS.filter(x=>x.id!==p.id).map(x=>SB_Q[x.id].gap)).slice(0,2)])};
  return {id:p.id,show:a,ans:p.id,opts:shuffle([p.id,...shuffle(POEMS.filter(x=>x.id!==p.id)).slice(0,2).map(x=>x.id)])}})}}
function sbQz(){if(!V.sb.qz)sbQzNew("which");const Z=V.sb.qz,n=Z.qs.length;
  const modes=`<div class="seg" role="group" aria-label="Kind of question">${[["which","Which poem?"],["gap","Fill the gap"]].map(([m,l])=>`<button type="button" data-act="sbQz" data-v="mode:${m}" aria-pressed="${Z.mode===m}">${l}</button>`).join("")}</div>`;
  if(Z.k>=n)return modes+`<div class="qz sbqz">${sbDots(Z)}<p class="ask">${Z.score} of ${n}</p><p class="muted">${Z.score===n?"Every one.":"The ones you missed come back in your Recall queue."}</p><div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="sbQz" data-v="mode:${Z.mode}">Six more</button>${Z.mode==="which"?`<button type="button" class="btn" data-act="sbQz" data-v="mode:gap">Try Fill the gap</button>`:""}</div></div>`;
  const Q=Z.qs[Z.k],p=POEM(Q.id),pk=Z.pick;
  const shown=Z.mode==="gap"?esc(Q.show).replace(esc(Q.ans),'<span class="sbgap" aria-label="missing word">______</span>'):esc(Q.show);
  const lab=v=>Z.mode==="gap"?esc(v):"‘"+esc(POEM(v).title)+"’";
  return modes+`<div class="qz sbqz">${sbDots(Z)}<p class="mono" style="margin-top:12px">Question ${Z.k+1} of ${n}${Z.mode==="gap"?" · ‘"+esc(p.title)+"’":""}</p><p class="qq">‘${shown}’</p><p class="ask">${Z.mode==="gap"?"Which word is missing?":"Which poem is it from?"}</p>
   <div class="sbopts">${Q.opts.map(v=>`<button type="button" class="opt${pk&&v===Q.ans?" right":""}${pk&&v===pk&&v!==Q.ans?" wrong":""}" data-act="sbQz" data-v="${esc(v)}"${pk?" disabled":""}>${lab(v)}</button>`).join("")}</div>
   ${pk?`<p class="sbfb ${pk===Q.ans?"ok":"bad"}" id="fb-qz" tabindex="-1"><b>${pk===Q.ans?"Yes.":"Not this time."}</b> ‘${esc(p.anchors[SB_Q[Q.id].i][0])}’ is from ‘${esc(p.title)}’. ${esc(SB_Q[Q.id].mean)}</p><div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="sbQz" data-v="next">${Z.k===n-1?"Finish":"Next"}</button></div>`:""}</div>`}
function sbWW(i){const W=SB_WW[i],pk=V.sb.ww[i];const words=W.q.split(/(\s+)/);
  return `<li class="sbww"><p class="sbwt">‘${esc(POEM(W.p).title)}’</p><p class="sbwl">${words.map(tok=>{const clean=tok.replace(/[^A-Za-z’']/g,"");if(!clean)return esc(tok);const on=pk===clean;const right=clean===W.w;return `<button type="button" class="sbw${right&&pk===W.w?" right":on&&!right?" wrong":""}" data-act="sbWW" data-i="${i}" data-w="${esc(clean)}"${pk===W.w?" disabled":""}>${esc(tok)}</button>`}).join("")}</p>
   ${pk?`<p class="sbfb ${pk===W.w?"ok":"bad"}" id="fb-ww-${i}" tabindex="-1">${pk===W.w?`<b>Yes: ‘${esc(W.w)}’.</b> ${esc(W.why)}`:`<b>‘${esc(pk)}’ matters too,</b> but one word does more work. Try another.`}</p>`:""}</li>`}
SBR.quotes=()=>[
 ["m","how","How to learn a line","Five small steps. Do them in order, one line at a time.",
  `<ol class="sbtiles">${SB_HOW5.map((h,i)=>`<li><span class="n">${i+1}</span><b>${h[0]}</b><span>${esc(h[1])}</span></li>`).join("")}</ol>`],
 ["m","lines","One line for each poem","Learn these first. Short is fine: two or three words are enough.",
  `<div class="sbqc">${POEMS.map(p=>{const Q=SB_Q[p.id],a=p.anchors[Q.i];return `<article class="sbq"><blockquote>‘${esc(a[0])}’</blockquote><p class="src">P${p.n} · ${esc(p.title)} · line ${esc(a[1])}</p><p>${esc(Q.mean)}</p><p class="sbkw"><b>${esc(Q.w)}</b> <span class="def">${esc(Q.d)}</span></p><div class="row">${hearBtn(a[0]+". "+Q.mean)}${keepBtn(p.id,a[0],a[1])}<button type="button" class="sbadd" data-act="addWord" data-w="${esc(Q.w)}" data-m="${esc(Q.d)}">+ My words</button></div></article>`}).join("")}</div>`],
 ["m","forget","If you forget a line","Don’t freeze. Describe the moment instead. It still counts as evidence.",
  `<div class="sbswap"><p class="no"><span class="mono">Instead of</span>Heaney says ‘__________’.</p><p class="yes"><span class="mono">Write</span>At the end of the poem, the father is the one who stumbles behind his son.</p></div><p class="note" style="margin-top:10px">Then explain what the moment shows, just as you would with a quotation.</p>${sbStems(["At the start of the poem, ___.","At the end of the poem, ___."])}`],
 ["m","test","Test yourself","Six quick questions. The ones you miss join your Recall queue.",`<div id="sb-qz">${sbQz()}</div>`],
 ["u","more","Two more for each poem","Learn these when the first fifteen feel easy.",
  `<div class="scrollx"><table class="t sbmore"><thead><tr><th>Poem</th><th>Line</th><th>Line</th></tr></thead><tbody>${POEMS.map(p=>{const others=p.anchors.filter((_,i)=>i!==SB_Q[p.id].i);return `<tr><td><button type="button" data-go="poem.${p.id}">‘${esc(p.title)}’</button></td>${others.map(a=>`<td><span class="sbml">‘${esc(a[0])}’</span> <span class="mono muted">l. ${esc(a[1])}</span></td>`).join("")}</tr>`}).join("")}</tbody></table></div><div class="row" style="margin-top:10px"><button type="button" class="btn sm" data-go="recall">More games in Recall</button><button type="button" class="btn sm" data-go="quotes">The quotation bank</button></div>`],
 ["x","word","The word that does the work","Towards a 5: explain one word, not the whole line. Tap the word that does the most work.",
  `<ol class="sbwws">${SB_WW.map((_,i)=>sbWW(i)).join("")}</ol>${sbStems(["The word ‘___’ suggests ___ because ___."])}`]
];

/* ---------- step 3 · read ---------- */
function sbReader(){
  const pid=V.sb.rp,p=ANY(pid),t=textOf(p),R=SB_READ[pid],ns=t.stanzas.length,k=Math.min(V.sb.stz,ns-1),one=V.sb.one;let n=0;
  const pick=`<div class="frow"><span class="lab">Poem</span><span class="seg" role="group" aria-label="Choose a poem">${Object.keys(SB_READ).map(id=>`<button type="button" data-act="sbRp" data-v="${id}" aria-pressed="${id===pid}">${SB_READ[id].n}</button>`).join("")}</span></div>`;
  const stz=t.stanzas.map((lines,si)=>{const rows=lines.map(l=>{n++;return `<div class="ln${V.sb.hit.includes(n)?" hit":""}"><span class="no${n%5===0?" five":""}" aria-hidden="true">${n}</span><span class="tx">${wordsHTML(l,t.glossary||{},true)}</span></div>`}).join("");
    return `<div class="stz"${one&&si!==k?" hidden":""}><p class="sbsz">Stanza ${si+1} of ${ns}</p>${rows}${V.sb.plain?`<p class="sbplain"><span class="mono">In plain English</span>${esc(R.stz[si])}</p>`:""}</div>`}).join("");
  const nav=one&&ns>1?`<div class="focusnav"><button type="button" class="btn sm" data-act="sbStz" data-d="-1"${k===0?" disabled":""}>Previous stanza</button><span class="mono">${k+1} of ${ns}</span><button type="button" class="btn sm" data-act="sbStz" data-d="1"${k>=ns-1?" disabled":""}>Next stanza</button></div>`:"";
  const card=`<div class="pcard sbpc${one?" one":""}"><div class="sbpt"><p class="h3">${esc(R.n)}</p><p class="muted">${esc(R.by)}</p></div>
    <div class="ptools" role="group" aria-label="Reading help"><button type="button" class="tog" data-act="sbOne" aria-pressed="${one}">One stanza at a time</button><button type="button" class="tog" data-act="sbPlain" aria-pressed="${V.sb.plain}">Plain English</button><button type="button" class="tog" data-act="sbHearStz">${IC.hear} Hear ${one?"this stanza":"the poem"}</button></div>
    <div class="defbar" id="def-${pid}" aria-live="polite"><span class="note">Tap a dotted word for its meaning.</span></div><div class="poem" id="poem-${pid}">${stz}</div>${nav}</div>`;
  const P=V.sb.pass;
  const tabs=`<div class="seg sbpass" role="group" aria-label="Which reading">${[[1,"1 · What happens?"],[2,"2 · Feelings"],[3,"3 · Three lines"]].map(([v,l])=>`<button type="button" data-act="sbPass" data-v="${v}" aria-pressed="${P===v}">${l}</button>`).join("")}</div>`;
  let body="";
  if(P===1)body=`<p class="sbdo"><b>Read the whole poem once.</b> Don’t stop at words you don’t know. Then answer one question.</p>${sbMC("rd."+pid+".what","What happens in this poem?",R.what.o,R.what.a,R.what.why,R.what.hint)}${sbStems(["This poem is about ___. The speaker is ___."])}${ta("sbs.read."+pid+".what","This poem is about …",2,"What happens, in your own words")}<div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="sbPass" data-v="2">Next: read it again →</button></div>`;
  else if(P===2)body=`<p class="sbdo"><b>Read it again.</b> This time, notice how the speaker feels, and where the feeling changes.</p>${sbMC("rd."+pid+".fa","At the start, the speaker feels…",R.fa.o,R.fa.a,R.fa.why,R.fa.hint)}${sbMC("rd."+pid+".fb","By the end, the speaker feels…",R.fb.o,R.fb.a,R.fb.why,R.fb.hint)}${sbMC("rd."+pid+".turn","Where does the feeling change?",R.turn.o,R.turn.a,R.turn.why,R.turn.hint)}${sbStems(["At the start, the speaker feels ___, but by the end ___."])}${ta("sbs.read."+pid+".feel","At the start, the speaker feels …",2,"How the feeling changes")}<div class="row" style="margin-top:12px"><button type="button" class="btn pri" data-act="sbPass" data-v="3">Next: pick three lines →</button></div>`;
  else body=`<p class="sbdo"><b>Read it a third time.</b> Pick three lines: the opening, the change and the ending. Explain one word in each.</p>`+R.three.map((x,i)=>`<div class="sbline"><p class="sbrole">${x.r} · line ${x.l}</p><blockquote>‘${esc(x.q)}’</blockquote><div class="row"><button type="button" class="btn sm" data-act="sbLine" data-l="${x.l}">Show on the poem</button>${hearBtn(x.q)}</div><p class="sbask">${esc(x.ask)}</p>${sbStems(x.st)}${ta(`sbs.read.${pid}.t${i}`,x.st[0].replace(/___\.$/,"…").replace(/___/g,"…"),2,x.r)}${sbModel(`sbm-rd-${pid}-${i}`,x.m)}</div>`).join("")+`<div class="row" style="margin-top:14px"><button type="button" class="btn pri" data-go="steps.write">Next: turn it into a paragraph (Step 4) →</button></div>`;
  return `${pick}<div class="pg sbpg"><div class="pcol">${card}</div><div class="sbpanel">${tabs}${body}</div></div>`;
}
SBR.read=()=>[
 ["m","stuck","Stuck? Start here","Before anything else, get the basics right. You don’t need to understand every word.",
  `<ol class="sbtiles c3">${[["Title","What does it make you expect?"],["Speaker","Who is talking, and to whom?"],["One feeling","One word for how they feel."]].map((h,i)=>`<li><span class="n">${i+1}</span><b>${h[0]}</b><span>${h[1]}</span></li>`).join("")}</ol>${sbStems(["This poem is about ___. The speaker feels ___ because ___."])}<p class="note">Then write about the parts you do understand. That is what good readers do.</p>`],
 ["m","three","Read it three times","One poem, three readings, one question each time. Try all three poems.",`<div id="sb-reader">${sbReader()}</div>`],
 ["u","feel","Feeling words","Sharper than ‘happy’ or ‘sad’. Add the ones you like to your word list.",
  `<div class="sbfeel">${SB_FEEL.map(([w,list])=>`<div class="sbfr"><span class="ev">${w}</span><ul>${list.map(([x,d])=>`<li><b>${x}</b><span class="def">${esc(d)}</span><button type="button" class="sbadd" data-act="addWord" data-w="${x}" data-m="${esc(d)}" aria-label="Add ${x} to my words">+ My words</button></li>`).join("")}</ul></div>`).join("")}</div><div class="row" style="margin-top:10px"><button type="button" class="btn sm" data-go="book">My word list</button><button type="button" class="btn sm" data-go="hedging">The hedging bank</button></div>`],
 ["u","whw","What? How? Why?","Three questions that work on any poem. They help you read; they are not an essay plan.",
  `<ol class="sbtiles c3">${[["What?","What is happening, or being explored?"],["How?","What does the poet do: words, images, shape?"],["Why?","What bigger idea is the poet exploring?"]].map((h,i)=>`<li><span class="n">${i+1}</span><b>${h[0]}</b><span>${h[1]}</span></li>`).join("")}</ol><p class="note" style="margin-top:10px">The full Method takes these further, in six steps.</p><div class="row"><button type="button" class="btn sm" data-go="method">The Method</button><button type="button" class="btn sm" data-go="cold">Read a poem cold</button></div>`],
 ["x","opening","The line that changes the opening","Towards a 5: find a later line that makes you read the start differently.",
  `<ul class="sbopen">${Object.keys(SB_READ).map(id=>`<li><p class="sbwt">${SB_READ[id].n}</p>${sbModel("sbm-open-"+id,SB_READ[id].open,"Show an answer")}</li>`).join("")}</ul>${sbStems(["At first ___ seems to mean ___, but line ___ shows ___."])}`]
];

/* ---------- step 4 · write ---------- */
function sbBuild(){const F=SB_PARA.find(x=>x.id===V.sb.focus)||SB_PARA[0],r=V.sb.round,R=SB_ROUNDS[r-1],mask=R[2];
  const fseg=`<div class="frow"><span class="lab">Poem</span><span class="seg" role="group" aria-label="Choose a poem">${SB_PARA.map(x=>`<button type="button" data-act="sbFocus" data-v="${x.id}" aria-pressed="${x.id===F.id}">‘${x.n}’</button>`).join("")}</span></div>`;
  const rseg=`<div class="frow"><span class="lab">Round</span><span class="seg" role="group" aria-label="Choose a round">${SB_ROUNDS.map((x,i)=>`<button type="button" data-act="sbRound" data-v="${i+1}" aria-pressed="${r===i+1}">${i+1} · ${x[0]}</button>`).join("")}</span></div>`;
  const row=(J,i,mine,text)=>`<div class="sbjob${mine?" mine":""}" data-j="${J.k}"${J.k==="d"?' data-d="3"':""}><div class="sbjl"><span class="sbjn">${J.k==="d"?"+":i+1}</span><b>${J.n}</b><span class="mono">${J.ao} · ${esc(J.d)}</span></div><div class="sbjb">${mine?`${sbStems(J.st)}${ta(`sbs.write.${F.id}.${J.k}`,J.st[0].replace(/___\.$/,"…").replace(/___/g,"…"),2,J.n)}${sbModel(`sbm-w-${F.id}-${J.k}`,text)}`:`<p class="sbjs">${esc(text)}</p>`}</div></div>`;
  return `<div class="filters">${fseg}${rseg}</div><p class="sbdo" style="margin-top:14px"><b>Round ${r}: ${R[0]}.</b> ${esc(R[1])}</p><div class="qbox" style="margin-top:8px"><span class="mono">Practice question</span>${esc(F.q)}</div>
   <div class="sbjobs">${SB_JOBS.map((J,i)=>row(J,i,mask[i],F.s[i])).join("")}${row(SB_DEVJOB,4,r>1,F.dev)}</div>
   <div class="row" style="margin-top:14px">${r===1?hearBtn(F.s.join(" "),"Hear the model paragraph"):""}${r<4?`<button type="button" class="btn pri" data-act="sbRound" data-v="${r+1}">Next round: ${SB_ROUNDS[r][0]} →</button>`:`<button type="button" class="btn" data-go="steps.exam">Next: the exam (Step 5) →</button>`}</div>`}
SBR.write=()=>[
 ["m","jobs","Four jobs","A good paragraph does four jobs, in this order. The purple words help you start each one.",
  `<ol class="sbjobl">${SB_JOBS.map((J,i)=>`<li data-j="${J.k}"><span class="sbjn">${i+1}</span><div><b>${J.n}</b> <span class="mono">${J.ao}</span><p>${esc(J.d)}</p>${sbStems(J.st)}</div></li>`).join("")}</ol>`],
 ["m","build","Build a paragraph","Four rounds. Start where you feel safe, then move on.",`<div id="sb-build">${sbBuild()}</div>`],
 ["m","because","The because test","A quotation on its own is not enough. Which sentence explains?",
  SB_BEC.map((b,i)=>sbMC("bec."+i,"Which sentence explains?",[b.bad,b.good],1,b.why,"That one names the method but doesn’t say what it shows. Try the other.")).join("")],
 ["u","words","Sharper words","Swap an everyday sentence for a more precise one. Climb one rung at a time.",
  `<div class="grid2">${SB_LADDERS.map(L=>`<div><h3 class="h3" style="font-size:1.3rem">${L.n}</h3><ol class="sbladder">${L.r.map((x,i)=>`<li style="--i:${i}"><span class="mono">${x[0]}</span><span>${esc(x[1])}</span></li>`).join("")}</ol></div>`).join("")}</div>
   <h3 class="h3" style="font-size:1.3rem;margin-top:22px">Verbs that explain</h3><ul class="sbverbs">${SB_VERBS.map(v=>`<li><b>${v[0]}</b><span class="def">${esc(v[1])}</span><span class="frame">${esc(v[2])}</span></li>`).join("")}</ul>`],
 ["u","devices","Name it, then say what it does","Naming a method earns little. Saying what it does earns marks.",
  SB_DEVICES.map(t=>{const T=TOOLKIT.find(x=>x.t===t);return T?sbMC("dev."+t,"‘"+T.t+"’: which sentence says what it does?",[T.weak,T.strong],1,T.does,"That one only names it. Which one says what it does?"):""}).join("")+`<div class="row" style="margin-top:10px"><button type="button" class="btn sm" data-go="toolkit">The methods toolkit</button></div>`],
 ["x","develop","Develop: why it matters","Towards a 5: add a fifth sentence. In Build a paragraph, rounds 2 to 4 now have a Develop box.",
  `${sbStems(SB_DEVJOB.st)}<ul class="sbopen">${SB_PARA.map(F=>`<li><p class="sbwt">‘${F.n}’</p><p class="muted">${esc(F.s[2])}</p>${sbModel("sbm-dev-"+F.id,F.dev,"Show the fifth sentence")}</li>`).join("")}</ul>`]
];

/* ---------- step 5 · exam ---------- */
function sbDecoder(){const k=V.sb.dec,D=SB_DECODE[k],open=V.sb.decOpen[k]||(V.sb.decOpen[k]=[]);const all=D.parts.every((_,i)=>open[i]);
  const seg=`<div class="frow"><span class="lab">Question</span><span class="seg" role="group" aria-label="Choose a question">${Object.keys(SB_DECODE).map(x=>`<button type="button" data-act="sbDec" data-v="${x}" aria-pressed="${x===k}">${SB_DECODE[x].n}</button>`).join("")}</span></div>`;
  const q=D.parts.map((p,i)=>`<button type="button" class="sbdq${open[i]?" on":""}" data-act="sbDecP" data-i="${i}" aria-pressed="${!!open[i]}">${open[i]?`<span class="mono">${esc(p[1])}</span>`:""}${esc(p[0])}</button>`).join(" ");
  const list=D.parts.map((p,i)=>open[i]?`<li><b>${esc(p[1])}</b><span>${esc(p[2])}</span></li>`:"").join("");
  return seg+`<div class="qbox sbdecq"><span class="mono">${D.n} · ${D.src}</span>${q}</div><div class="row" style="margin-top:10px"><button type="button" class="btn sm" data-act="sbDecAll">${all?"Hide all":"Show all"}</button>${hearBtn(D.parts.map(p=>p[0]).join(" "),"Hear the question")}</div>${list?`<ul class="sbdecl">${list}</ul>`:`<p class="note" style="margin-top:10px">Tap the first part of the question.</p>`}`}
SBR.exam=()=>[
 ["m","glance","Paper 2 poetry at a glance","Three questions. Know what each one wants.",
  `<div class="sbglance">${[["Section B",EXAM.B.marks,EXAM.B.mins,"Compare the printed poem with one other anthology poem, from memory.","Context counts here (AO3), but only when it helps your point."],["27.1",EXAM.C1.marks,"≈"+EXAM.C1.mins,"Write about one unseen poem.","No marks for context. Meaning first, then methods."],["27.2",EXAM.C2.marks,"≈"+EXAM.C2.mins,"Compare the methods in the two unseen poems.","Keep it short: one or two comparisons, both poems in each."]].map(g=>`<div><p class="kick">${g[0]}</p><p class="sbbig"><b>${g[1]}</b> marks · <b>${g[2]}</b> min</p><p>${g[3]}</p><p class="note">${g[4]}</p></div>`).join("")}</div><p class="note" style="margin-top:8px">Minutes are department figures, not AQA rules. ${esc(EXAM.numbering)}</p>`],
 ["m","decode","Read the question","Tap each part of the question to see what it is asking.",`<div id="sb-dec">${sbDecoder()}</div>`],
 ["m","shape","The shape of your answer","What to write, and for how long. Linked blocks are fine for a 4: there is no compulsory formula.",
  `<div class="sbshape">${SB_SHAPE.map(s=>`<div><h3>${s.n} <span class="mono muted">${s.m} minutes</span></h3><div class="timebar">${s.b.map(([l,m])=>`<span style="flex:${m}" title="${l}: ${m} minutes">${l} ${m}</span>`).join("")}</div><ol>${s.b.map(([l,m,d])=>`<li><b>${l}</b> · ${esc(d)}</li>`).join("")}</ol></div>`).join("")}</div>`],
 ["m","stuck","If you get stuck","Don’t stop writing. Try one of these.",
  `<ul class="sbstuck">${SB_STUCK.map(s=>`<li><p class="no">${esc(s[0])}</p><p class="yes">${esc(s[1])}</p></li>`).join("")}</ul>`],
 ["u","compare","Compare in one sentence","Section B and 27.2 both reward comparison. Practise one sentence at a time.",
  `<div class="sbcmp">${POEM("wwtp").page.pairs.filter(x=>POEM(x.id)).map(x=>{const B=POEM(x.id),f=fid("sbs.cmp."+x.id);return `<div class="sbbox"><p class="kick">‘When We Two Parted’ + ‘${esc(B.title)}’</p><p><span class="mono">Both</span> ${esc(x.sim)}</p>${sbStems([x.frame.replace(/…/g,"___")])}<div class="row" style="gap:5px">${SB_CONN.map(c=>`<button type="button" class="chip" data-act="sbIns" data-f="${f}" data-v="${esc(c)}">${esc(c)}</button>`).join("")}</div>${ta("sbs.cmp."+x.id,x.frame,3,"Your comparison sentence")}${sbModel("sbm-cmp-"+x.id,SB_CMP[x.id])}</div>`}).join("")}</div>`],
 ["u","habits","Habits that get a 4","Do these every time. They are what examiners look for first.",
  `<ol class="sbhab">${SB_HABITS.map(h=>`<li>${esc(h)}</li>`).join("")}</ol>`],
 ["x","integrated","From linked blocks to integrated","Towards a 5: both poems in the same paragraph. The same idea, two ways:",
  `${threadsSVG()}<div class="side"><div><span class="mono">Linked blocks</span><p>Byron’s grief stays in silence (A). Similarly, Hardy’s memory stays fixed (B). Both last, but one is still sad and one is bitter.</p></div><div><span class="mono">Integrated</span><p>Both speakers are held by a memory, but Byron’s ‘silence’ keeps the grief raw, whereas Hardy’s fixed pond turns it into a rule.</p></div></div>${sbStems(["Both poets present ___, but ___ whereas ___."])}<div class="row"><button type="button" class="btn sm" data-go="write">Plan a full answer in Write</button><button type="button" class="btn sm" data-go="u272">Try a 27.2</button></div>`]
];

/* ---------- teacher notes ---------- */
function sbTeachers(){
  const xt=m=>{const v=m*1.25;const w=Math.floor(v),f=v-w;return w+(f>=.7?"¾":f>=.45?"½":f>=.2?"¼":"")};
  return `<header class="head"><p class="kick">Step by step · for teachers</p><h2 class="h2" id="sbh1" tabindex="-1">Teaching with Step by step</h2><p class="lede">A calmer route through Paper 2 poetry for pupils working towards a 4, and for pupils with SEND or EAL at any target. It is not a separate, easier site: every step links into the full pages.</p></header>
  ${sbPlainSec("t-who","Who it is for, and how it works","",`<ul class="sbtl"><li><b>Working towards a 4.</b> The Must know layer is the whole route: five steps, each with three ticks.</li><li><b>SEND or EAL, any target.</b> The same content with more support: plain English, one stanza at a time, Hear it, word meanings and sentence starters.</li><li><b>Working towards a 5.</b> Switch Show to + Stretch. Each step adds a Stretch section and a fourth tick, and the paragraph builder gains a Develop box.</li><li><b>Show replaces aims.</b> Must know, + Useful and + Stretch set the help everywhere on the site, here included.</li></ul>`)}
  ${sbPlainSec("t-steps","Each step","",`<div class="scrollx"><table class="t"><thead><tr><th>Step</th><th>Pupils</th><th>Teaching note</th><th></th></tr></thead><tbody>${SB_PAGES.map(P=>`<tr><td class="mono">${P.n} · ${P.t}</td><td>${esc(P.goal)}</td><td>${esc(SB_TN[P.id])}</td><td><button type="button" class="btn sm" data-go="steps.${P.id}">Open</button></td></tr>`).join("")}</tbody></table></div>`)}
  ${sbPlainSec("t-diag","Diagnose","A symptom, a quick check in class, and where to send the pupil.",`<div class="scrollx"><table class="t"><thead><tr><th>You notice</th><th>Quick check</th><th>Go to</th></tr></thead><tbody>${SB_DIAG.map(d=>`<tr><td><b>${esc(d[0])}</b></td><td>${esc(d[1])}</td><td><button type="button" class="chip" data-go="steps.${d[3]}">${esc(d[2])}</button></td></tr>`).join("")}</tbody></table></div>`)}
  <div class="grid2" style="align-items:start">
   ${sbPlainSec("t-eal","EAL","",`<ul class="sbtl">${SB_EAL.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`)}
   ${sbPlainSec("t-send","SEND","",`<ul class="sbtl">${SB_SEND.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`)}
  </div>
  ${sbPlainSec("t-access","Access arrangements and timings","",`<ul class="sbtl"><li>Check each pupil’s approved arrangements with your SENCo, and practise in the same conditions: a reader or computer reader, a scribe or word processor, rest breaks, extra time.</li><li>With 25% extra time, Section B’s ${EXAM.B.mins} minutes become about ${xt(EXAM.B.mins)}, and Section C’s ${EXAM.C.mins} become about ${xt(EXAM.C.mins)}. Work each pupil’s timings out with them and add them to the pocket card.</li><li>Hear it is a practice tool. Whether a reader may be used in the exam is set by the current JCQ regulations.</li></ul>`)}
  ${sbPlainSec("t-sess","Six short sessions","About 25 minutes each, or the second half of a lesson.",`<ol class="sbsess">${SB_SESS.map(s=>`<li><span class="n">${s[0]}</span><b>${s[1]}</b><span>${esc(s[2])}</span></li>`).join("")}</ol>`)}
  <nav class="sbnav" aria-label="Back"><button type="button" data-go="steps"><span class="mono">Back</span>The start</button><button type="button" class="nx" data-go="classroom"><span class="mono">For the board</span>Classroom</button></nav>`;
}

/* ---------- view ---------- */
function sbPage(id){const P=SB_PAGES.find(x=>x.id===id),secs=SBR[id]();
  return sbHead(P)+sbToc(secs)+secs.map(s=>sbSec(...s)).join("")+sbHiddenNote(secs)+sbFoot(P)}
VIEWS.steps=(a)=>{const id=SB_IDS.includes(a)||a==="teachers"?a:"";if(SB_IDS.includes(id)&&U.sbs.last!==id){U.sbs.last=id;saveSoon()}
  return `<div class="sbv">${id===""?sbStart():id==="teachers"?sbTeachers():sbPage(id)}</div>`};

/* ---------- events ---------- */
ACT.say=b=>speak(b.dataset.t);
ACT.sbShow=b=>{const id=b.dataset.id;V.sb.open[id]=!V.sb.open[id];const el=document.getElementById(id);if(el)el.hidden=!V.sb.open[id];b.setAttribute("aria-expanded",String(!!V.sb.open[id]));b.textContent=V.sb.open[id]?"Hide":b.dataset.lab};
ACT.sbPick=b=>{const k=b.dataset.k;V.sb.mc[k]=+b.dataset.j;rr("#fb-"+k.replace(/[^\w-]/g,"-"))};
ACT.sbChk=b=>{const [id,k]=b.dataset.k.split(":");const c=sbChk(),a=c[id]||(c[id]=[]);const was=sbDone(id);a[+k]=!a[+k];save();if(was<3&&sbDone(id)===3)toast("Step kept in your book");rr(`[data-act="sbChk"][data-k="${id}:${k}"]`)};
ACT.sbG1=b=>{const v=b.dataset.v,G=V.sb.g1;if(v==="new"){sbG1New();rr('#sb-g1 [data-act="sbG1"]');return}if(v==="next"){G.k++;G.pick=null;rr(G.k>=G.qs.length?'#sb-g1 [data-v="new"]':'#sb-g1 .opt');return}if(G.pick)return;G.pick=v;const ok=v===G.qs[G.k].id;G.res[G.k]=ok;if(ok)G.score++;rr("#fb-g1")};
ACT.sbQz=b=>{const v=b.dataset.v,Z=V.sb.qz;if(v.startsWith("mode:")){sbQzNew(v.slice(5));rr('#sb-qz .opt');return}if(v==="next"){Z.k++;Z.pick=null;rr('#sb-qz .opt, #sb-qz .btn.pri');return}if(Z.pick)return;const Q=Z.qs[Z.k];Z.pick=v;const ok=v===Q.ans;Z.res[Z.k]=ok;if(ok)Z.score++;
  if(Q.id!=="wwtp"){const iid="wp."+Q.id+"."+SB_Q[Q.id].i;if(ITEMS[iid])mark(iid,ok)}rr("#fb-qz")};
ACT.sbWW=b=>{const i=+b.dataset.i;V.sb.ww[i]=b.dataset.w;rr("#fb-ww-"+i)};
ACT.sbRp=b=>{V.sb.rp=b.dataset.v;V.sb.stz=0;V.sb.hit=[];rr(`[data-act="sbRp"][data-v="${b.dataset.v}"]`)};
ACT.sbPass=b=>{V.sb.pass=+b.dataset.v;rerender();const t=$(`[data-act="sbPass"][data-v="${b.dataset.v}"]`);if(t){t.focus({preventScroll:true});const pn=$("#sb-reader .sbpanel");if(pn&&pn.getBoundingClientRect().top<0)pn.scrollIntoView({behavior:S.calm?"auto":"smooth"})}};
ACT.sbStz=b=>{const p=ANY(V.sb.rp),n=textOf(p).stanzas.length;V.sb.stz=Math.max(0,Math.min(n-1,V.sb.stz+(+b.dataset.d)));V.sb.hit=[];rr(`[data-act="sbStz"][data-d="${b.dataset.d}"]`)};
ACT.sbOne=()=>{V.sb.one=!V.sb.one;rr('[data-act="sbOne"]')};
ACT.sbPlain=()=>{V.sb.plain=!V.sb.plain;rr('[data-act="sbPlain"]')};
ACT.sbHearStz=()=>{const p=ANY(V.sb.rp),t=textOf(p);const st=V.sb.one?[t.stanzas[Math.min(V.sb.stz,t.stanzas.length-1)]]:t.stanzas;speak(st.map(s=>s.join("\n")).join("\n\n"))};
ACT.sbLine=b=>{const l=+b.dataset.l,p=ANY(V.sb.rp);V.sb.stz=stzOf(p,l);V.sb.hit=[l];rerender();const pc=$("#sb-reader .pcard");if(pc){const r=pc.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)pc.scrollIntoView({behavior:S.calm?"auto":"smooth",block:"start"})}};
ACT.sbFocus=b=>{V.sb.focus=b.dataset.v;rr(`[data-act="sbFocus"][data-v="${b.dataset.v}"]`)};
ACT.sbRound=b=>{V.sb.round=+b.dataset.v;rerender();const t=$(`#sb-build [data-act="sbRound"][data-v="${b.dataset.v}"]`);if(t)t.focus({preventScroll:true});const bx=$("#pn-build");if(bx&&bx.getBoundingClientRect().top<0)bx.scrollIntoView({behavior:S.calm?"auto":"smooth"})};
ACT.sbDec=b=>{V.sb.dec=b.dataset.v;rr(`[data-act="sbDec"][data-v="${b.dataset.v}"]`)};
ACT.sbDecP=b=>{const k=V.sb.dec,o=V.sb.decOpen[k]||(V.sb.decOpen[k]=[]);const i=+b.dataset.i;o[i]=!o[i];rr(`[data-act="sbDecP"][data-i="${i}"]`)};
ACT.sbDecAll=()=>{const k=V.sb.dec,D=SB_DECODE[k],o=V.sb.decOpen[k]||(V.sb.decOpen[k]=[]);const all=D.parts.every((_,i)=>o[i]);D.parts.forEach((_,i)=>o[i]=!all);rr('[data-act="sbDecAll"]')};
ACT.sbIns=b=>{const t=document.getElementById(b.dataset.f);if(!t)return;t.value=(t.value?t.value.replace(/\s*$/," "):"")+b.dataset.v+" ";setPath(t.dataset.store,t.value);t.focus()};
ACT.sbSet=b=>{const k=b.dataset.k;if(k==="size")S.size=b.dataset.v;else if(k==="ov")S.ov=b.dataset.v;else S[k]=!S[k];applySettings();setStick();rr(`[data-act="sbSet"][data-k="${k}"]${k==="ov"?`[data-v="${b.dataset.v}"]`:""}`)};
ACT.sbBack=()=>{if(V.sbFrom)go(V.sbFrom)};
ACT.sbPillX=()=>{V.sbFrom=null;$("#sbpill").hidden=true};

/* ---------- search ---------- */
let INDEX=[];
function buildIndex(){
  const pages=[["home","Title page"],["poems","Poems: all fifteen"],["pairs","Pairs: choose the comparator"],["themes","Themes and matrix"],["quotes","Quotation bank"],["recall","Games: recall the poems"],["write","Write: Section B planner"],["ao","AO guide and levels"],["method","The Method"],["unseen","Unseen bank"],["cold","Read cold"],["u271","27.1: one poem"],["u272","27.2: compare methods"],["toolkit","Methods toolkit"],["hedging","Hedging bank"],["pitfalls","Pitfalls"],["mock","Mock"],["book","My commonplace book"],["classroom","Classroom"],["credits","Credits"],["help","How to use"]];
  pages.forEach(([v,t])=>INDEX.push({k:"Page",t,s:"",go:v}));
  INDEX.push({k:"Page",t:"Step by step",s:"A calmer route for pupils working towards a 4, and for SEND and EAL",go:"steps"});
  SB_PAGES.forEach(P=>INDEX.push({k:"Page",t:"Step by step · "+P.n+" "+P.h,s:P.goal,go:"steps."+P.id}));
  INDEX.push({k:"Page",t:"Step by step · teacher notes",s:"Diagnose, EAL, SEND, access arrangements, six sessions",go:"steps.teachers"});
  POEMS.forEach(p=>INDEX.push({k:"Poem",t:p.title,s:p.poet+" · "+p.idea,go:"poem."+p.id}));
  quoteBank().forEach(x=>INDEX.push({k:"Quotation",t:x.q,s:POEM(x.p).title+", line "+x.l,go:"poem."+x.p+(x.m?".moments":"")}));
  POEMS.forEach(p=>allLines(p).forEach((l,i)=>INDEX.push({k:"Line",t:l,s:p.title+", line "+(i+1),go:"poem."+p.id})));
  TOOLKIT.forEach(t=>INDEX.push({k:"Method",t:t.t,s:t.d,go:"toolkit"}));
  UNSEEN.forEach(u=>INDEX.push({k:"Unseen",t:u.title,s:u.poet,go:visible(u)?"cold."+u.id:"unseen"}));
  PITFALLS.forEach(p=>INDEX.push({k:"Pitfall",t:p.x,s:p.fix,go:"pitfalls"}));
}
ACT.openSearch=()=>{const d=$("#sdlg");d.innerHTML=`<div class="dlg-top"><h2>Search</h2><button type="button" class="x" data-act="closeS">Close</button></div><input class="inp" id="s-in" data-in="search" placeholder="A poem, a line, a method…" autocomplete="off" style="margin-top:12px"><div class="sres" id="s-res" role="list"></div>`;try{d.showModal()}catch(e){d.setAttribute("open","")}setTimeout(()=>{const i=$("#s-in");i&&i.focus()},20)};
ACT.closeS=()=>$("#sdlg").close();
IN.search=t=>{const q=t.value.trim().toLowerCase();const r=$("#s-res");if(!q){r.innerHTML="";return}
  const words=q.split(/\s+/);const res=INDEX.filter(x=>{const h=(x.t+" "+x.s).toLowerCase();return words.every(w=>h.includes(w))}).slice(0,30);
  r.innerHTML=res.map(x=>`<button type="button" data-go="${x.go}" role="listitem"><span class="k">${x.k}</span><span><span class="t">${esc(x.t)}</span><span class="s">${esc(x.s)}</span></span></button>`).join("")||`<p class="note" style="padding:10px 0">No matches.</p>`};

/* ---------- boot ---------- */
