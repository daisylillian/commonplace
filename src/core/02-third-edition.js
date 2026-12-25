/* =====================================================================
   THIRD EDITION · EVERY LINE EXPLODES
   Each poem with text is divided into explosion units that cover every
   line. A unit has: q (the words), ln (line numbers), ann (a short margin
   annotation) and lens (five model notes: m meaning, i imagery, f feeling,
   a writer's aims, l link). The ten key moments of 'When We Two Parted'
   are units already; the records below fill the gaps between them.
   ===================================================================== */
const WWTP_ANN={w1:"returns, changed, in line 32",w2:"a violent verb: cut apart",w3:"cold → Colder: warmth drains",w4:"her cold becomes his",w5:"THE TURN: sorrow → blame",w6:"metaphor: a funeral bell",w7:"‘They’ against ‘I’",w8:"doubled ‘Long, long’ slows it",w9:"the secret named: ‘we’ → ‘I’",w10:"rhyme ties ‘grieve’ to ‘deceive’"};
const WWTP_LINES=[
 {id:"x1",q:"When we two parted",l:"1",ln:[1],heads:["D","M"],ann:"‘we two’: the only shared pronoun",
  lens:{m:"The title phrase: a farewell that has already happened. ‘we two’ insists on the couple as a pair at the very moment it splits.",
        i:"Two people stepping apart, still visible as a pair.",
        f:"Quiet and retrospective: the poem begins after the event, looking back.",
        a:"Byron starts with ‘we’, the only time the lovers are one unit; by line 26 the pronoun is ‘I’. The opening measures what will be lost.",
        l:"‘parted’ looks ahead to line 29, ‘If I should meet thee’: parting and an imagined meeting frame the poem."}},
 {id:"x3",q:"Half broken-hearted",l:"3",ln:[3],heads:["D"],ann:"‘Half’ here, ‘all’ in line 13",
  lens:{m:"Their hearts are ‘half’ broken: the parting hurts, but not yet completely.",
        i:"A heart cracked down the middle, or two hearts with only one of them broken.",
        f:"Wounded but restrained; ‘Half’ holds something back.",
        a:"‘Half’ is ambiguous: is each heart half broken, or only one of the two? The rest of the poem points to the second reading: he grieves, she forgets.",
        l:"‘broken’ returns in line 13, ‘Thy vows are all broken’: from ‘Half’ to ‘all’, the damage completes itself."}},
 {id:"x7",q:"Truly that hour foretold / Sorrow to this.",l:"7–8",ln:[7,8],heads:["M"],ann:"hindsight: memory read as omen",
  lens:{m:"Looking back, he believes that moment predicted the sorrow he feels now.",
        i:"A sign at the scene of parting, read later like a prophecy.",
        f:"Fatalistic and heavy: the sorrow seems to have been inevitable.",
        a:"Hindsight shapes the memory: he reads the past through present pain. ‘Truly’ sounds like insistence, as if he needs it to have been fated.",
        l:"‘foretold’ is echoed by ‘the warning’ (11). The short line 8 lands its weight on ‘this’, the present grief."}},
 {id:"x9",q:"The dew of the morning",l:"9",ln:[9],heads:["M"],ann:"the dawn of an ending",
  lens:{m:"Morning dew: the scene is set at dawn, on or after the day they parted.",
        i:"Cold drops on grass at first light: fresh, but chilly.",
        f:"Calm on the surface; the next line turns it cold.",
        a:"Morning usually suggests a new start; Byron makes it the start of an ending. Nature carries the feeling, a Romantic habit.",
        l:"It leads into ‘Sunk chill on my brow’ (10): the cold moves from her face (5) to his."}},
 {id:"x11",q:"It felt like the warning / Of what I feel now.",l:"11–12",ln:[11,12],heads:["M"],ann:"‘felt’ → ‘feel’: past into present",
  lens:{m:"The chill felt like a warning of the pain he feels now.",
        i:"A shiver on the skin that becomes, in memory, a premonition.",
        f:"Uneasy; the present-tense ‘feel now’ makes the grief immediate.",
        a:"The tense shifts from ‘felt’ to ‘feel’, so the past pushes into the present. This is where the poem arrives in ‘now’.",
        l:"It repeats the idea of ‘foretold’ (7). The time line in The turn rises into the present here."}},
 {id:"x15",q:"I hear thy name spoken, / And share in its shame.",l:"15–16",ln:[15,16],heads:["P","D"],ann:"sibilance: whispered gossip",
  lens:{m:"People talk about her; when he hears her name, he feels the shame too.",
        i:"Overheard gossip; a name passed from mouth to mouth.",
        f:"Humiliated and implicated; ‘share’ is intimate even in disgrace.",
        a:"‘share’ secretly binds him to her: the public does not know he has any claim on the shame. The sibilance of ‘spoken… share… shame’ sounds like whispering.",
        l:"It brings in the public world of stanza 3; ‘name’ returns at once in line 17, ‘They name thee before me’."}},
 {id:"x17",q:"They name thee before me,",l:"17",ln:[17],heads:["P"],ann:"‘They’: society enters",
  lens:{m:"People say her name in front of him, not knowing what she was to him.",
        i:"A room full of talk; one man standing in it, silent.",
        f:"Tense and exposed: he has to keep his face still.",
        a:"‘They’ is a new pronoun: society enters the poem. The beloved is reduced to a ‘name’ that other people own.",
        l:"It leads straight to ‘A knell to mine ear’ (18) and ‘They know not I knew thee’ (21)."}},
 {id:"x19",q:"A shudder comes o’er me— / Why wert thou so dear?",l:"19–20",ln:[19,20],heads:["I","D"],ann:"the cold field ends in a shudder",
  lens:{m:"He shivers when he hears her name, and asks why he loved her so much.",
        i:"A visible shiver; a man asking a question of no one.",
        f:"Anguished and bewildered; the dash breaks off into a question he cannot answer.",
        a:"The rhetorical question holds love and regret together: he cannot stop loving her, and wishes he could. The dash and question mark break the controlled rhythm.",
        l:"‘shudder’ completes the semantic field of cold: ‘cold’ (5), ‘Colder’ (6), ‘chill’ (10)."}},
 {id:"x24",q:"Too deeply to tell.",l:"24",ln:[24],heads:["D"],ann:"a poem about not telling",
  lens:{m:"His regret is too deep to put into words.",
        i:"Something sunk so deep it cannot be brought back up.",
        f:"Restrained and final; the line closes the stanza on silence.",
        a:"A paradox: a poem that says it cannot say. Telling us he cannot tell is itself a kind of secret-keeping.",
        l:"It belongs with all the silence: ‘In silence and tears’ (2), ‘In silence I grieve’ (26)."}},
 {id:"x29",q:"If I should meet thee / After long years,",l:"29–30",ln:[29,30],heads:["M"],ann:"conditional: an imagined future",
  lens:{m:"He imagines meeting her again, many years from now.",
        i:"Two older people meeting by chance.",
        f:"Hesitant and hypothetical: ‘If I should’ is tentative.",
        a:"The conditional moves the poem into an imagined future, but the future only repeats the past. ‘After long years’ echoes ‘To sever for years’ (4).",
        l:"It answers ‘When we two parted’ (1): the parting becomes an imagined meeting, and nothing has changed."}},
 {id:"x31",q:"How should I greet thee?— / With silence and tears.",l:"31–32",ln:[31,32],heads:["D","M"],ann:"answers itself with line 2",
  lens:{m:"He asks how he would greet her, and answers himself: without words, crying.",
        i:"A reunion with no words, only tears.",
        f:"Resigned and circular; the question finds the answer it started with.",
        a:"Question and answer close the poem like a trap: the answer is the poem’s own second line, so the cycle is complete.",
        l:"‘With silence and tears’ almost repeats line 2; the change from ‘In’ to ‘With’ makes silence something he now carries."}}
];

/* ---------- unseen: lens notes for every line ---------- */
const U_LENS={
 voice:{
  moments:[
   {ln:[1],ann:"echo: is she really calling?",lens:{m:"She seems to be calling to him; the repetition makes the call insistent.",i:"A voice from somewhere he cannot see, repeating itself.",f:"Longing, almost hypnotic: the lilting rhythm pulls him in.",a:"Hardy uses a falling, dactylic rhythm (‘call to me, call to me’) that sounds like an echo, hinting the voice may be only memory.",l:"The poem ends on ‘the woman calling’ (16): the call never stops, even as everything else falters."}},
   {ln:[5],ann:"a question, then a plea",lens:{m:"He asks whether it is really her, then begs to see her.",i:"A man turning towards a sound, straining to see.",f:"Hopeful and desperate at once.",a:"The question shows doubt; the imperative ‘Let me’ shows need. Hearing is not enough: he wants proof.",l:"This doubt grows into ‘Or is it only the breeze’ (9)."}},
   {ln:[8],ann:"vivid detail; ‘air’ foreshadows",lens:{m:"He remembers her down to the exact sky-blue dress she wore.",i:"A blue dress, vivid against a grey scene.",f:"Joyful, almost triumphant: the exclamation lifts the line.",a:"‘original’ suggests the first, true version of her; ‘air-blue’ links her to the air she will dissolve into (11).",l:"The brightest moment in the poem, just before the doubt of line 9."}},
   {ln:[9],ann:"THE TURN: hope → doubt",lens:{m:"Perhaps the voice is only the wind.",i:"A tired breeze moving over the fields.",f:"Deflated: ‘only’ shrinks his hope.",a:"The turn: certainty becomes doubt. ‘listlessness’ gives the breeze the speaker’s own lack of energy.",l:"It undoes ‘Can it be you that I hear?’ (5)."}},
   {ln:[11],ann:"an invented word: she dissolves",lens:{m:"She has faded for ever into pale nothingness.",i:"A figure thinning into mist.",f:"Desolate and final.",a:"Hardy’s invented word ‘wistlessness’ (not knowing, not noticing) dissolves her mind as well as her body; the alliteration of ‘wan wistlessness’ breathes out.",l:"‘ever’ answers the hopeful present of stanza 1: she is not coming back."}},
   {ln:[13],ann:"the form falters with him",lens:{m:"This is how he is: stumbling on.",i:"An old man stumbling forward along a path.",f:"Broken and exhausted.",a:"The stanza shortens and the rhythm breaks: the form falters with him. ‘Thus I;’ has no verb, as if he cannot finish the sentence.",l:"The lilting rhythm of line 1 has broken down by here."}},
   {ln:[16],ann:"no ending: she keeps calling",lens:{m:"Yet he still hears the woman calling.",i:"A voice that goes on after everything else stops.",f:"Haunting and unresolved.",a:"There is no main verb: the participle ‘calling’ keeps the call going for ever, so the poem refuses to close.",l:"It returns to line 1’s ‘call to me’: the poem ends where it began, but fainter."}}
  ],
  more:[
   {q:"Saying that now you are not as you were / When you had changed from the one who was all to me,",l:"2–3",ln:[2,3],ann:"she had changed: love had faded",note:"The twisting clauses admit that the love had faded before her death.",lens:{m:"Her voice seems to say she is no longer the woman she later became, the one who had changed from being everything to him.",i:"Two versions of one woman: the beloved of the beginning, and the changed wife.",f:"Tangled and regretful; the syntax twists like his memory.",a:"The complicated clauses admit that the love had faded before she died, so the poem’s longing is also guilt.",l:"It sets up ‘as at first’ (4) and ‘as I knew you then’ (7): he wants the early version back."}},
   {q:"But as at first, when our day was fair.",l:"4",ln:[4],ann:"‘was fair’: the past tense hurts",note:"A whole courtship compressed into one fair day, already in the past tense.",lens:{m:"She is as she was at the beginning, when their time together was happy.",i:"A bright, fair day early in a relationship.",f:"Nostalgic and tender, but ‘was’ puts it in the past.",a:"‘our day was fair’ compresses a whole courtship into one sunny day; the past tense closes it off.",l:"It contrasts with the wintry ‘Leaves around me falling’ (14): a fair day against a bleak present."}},
   {q:"Standing as when I drew near to the town / Where you would wait for me: yes, as I knew you then,",l:"6–7",ln:[6,7],ann:"‘yes’: he convinces himself",note:"The ‘yes’ is the speaker persuading himself.",lens:{m:"He pictures her waiting for him near the town, as she used to.",i:"A woman at the edge of a town, watching the road for him.",f:"Warm and eager; ‘yes’ sounds as if he has found her.",a:"‘would wait for me’ shows a habit of devotion, and the ‘yes’ is the speaker convincing himself.",l:"‘as I knew you then’ echoes ‘as at first’ (4): memory keeps choosing the early years."}},
   {q:"Travelling across the wet mead to me here,",l:"10",ln:[10],ann:"the call becomes weather",note:"The voice that called ‘to me’ is now only wind coming ‘to me’.",lens:{m:"The breeze moves across the wet meadow towards him.",i:"Wind passing over damp grass to where he stands.",f:"Bleak and lonely: ‘to me here’ isolates him.",a:"The voice that ‘call[ed] to me’ is now only wind coming ‘to me’: the same direction, emptied of a person.",l:"‘wet mead’ belongs with the wintry landscape of the final stanza."}},
   {q:"Heard no more again far or near?",l:"12",ln:[12],ann:"the stanza ends on a question",note:"He cannot quite accept the answer he fears.",lens:{m:"He asks whether her voice will never be heard again, anywhere.",i:"Silence stretching out in every direction.",f:"Desolate and questioning.",a:"The stanza ends on a question: he cannot quite accept the answer he fears.",l:"The last line contradicts it: ‘And the woman calling’ (16)."}},
   {q:"Leaves around me falling, / Wind oozing thin through the thorn from norward,",l:"14–15",ln:[14,15],ann:"autumn: ageing and loss",note:"Falling leaves, a sickly wind and a thorn: the landscape ages with him.",lens:{m:"Leaves fall around him and a thin wind blows through a thorn bush from the north.",i:"An autumn scene: falling leaves, a bare thorn, a cold north wind.",f:"Bleak, ageing, uncomfortable.",a:"Falling leaves suggest ageing and death; ‘oozing’ makes the wind sound sickly and slow; ‘thorn’ hints at pain.",l:"The bleak present contrasts with ‘when our day was fair’ (4)."}}
  ]},
 birthday:{
  moments:[
   {ln:[1],ann:"simile + anaphora begin",lens:{m:"Her heart feels like a bird singing: full of joy.",i:"A small bird singing on a branch.",f:"Joyful and light.",a:"The simile opens an anaphora, ‘My heart is like’, that she repeats three times: joy keeps looking for a big enough comparison.",l:"The repeated simile builds to ‘gladder than all these’ (7)."}},
   {ln:[7],ann:"comparative: no simile is enough",lens:{m:"Her heart is happier than any of these things.",i:"All three images gathered up and outdone.",f:"Exultant.",a:"The comparative ‘gladder’ admits the similes are not enough: her joy is bigger than language.",l:"It sets up the plain reason in line 8."}},
   {ln:[9],ann:"THE TURN: similes → commands",lens:{m:"She orders a raised platform made of silk and feathers.",i:"A soft, luxurious stage.",f:"Commanding and celebratory.",a:"The turn: similes become imperatives. Her private joy now demands public ceremony.",l:"It opens a stanza of commands: ‘Hang’ (10), ‘Carve’ (11), ‘Work’ (13)."}},
   {ln:[15,16],ann:"the title explained: rebirth",lens:{m:"Her life feels as if it is beginning now, because her love has come.",i:"A birthday: a new start.",f:"Certain and triumphant.",a:"The metaphor explains the title: love is a rebirth. The refrain repeats line 8, so the poem lands on certainty.",l:"‘my love is come to me’ closes both stanzas."}}
  ],
  more:[
   {q:"Whose nest is in a watered shoot;",l:"2",ln:[2],ann:"growth and safety",note:"Her joy is nurtured, not fragile.",lens:{m:"The bird’s nest is in a young, well-watered plant.",i:"A nest in a fresh green stem.",f:"Safe and growing.",a:"The detail adds security and new life: her joy is nurtured, not fragile.",l:"It begins the nature images that stanza 2 replaces with luxury."}},
   {q:"My heart is like an apple-tree / Whose boughs are bent with thickset fruit;",l:"3–4",ln:[3,4],ann:"abundance: boughs bent",note:"A weight of happiness almost too much to hold.",lens:{m:"Her heart is like an apple tree so full of fruit that its branches bend.",i:"Heavy branches weighed down with apples.",f:"Abundant and fulfilled.",a:"‘bent’ suggests a weight of happiness almost too much to hold; fruit suggests fulfilment, perhaps fertility.",l:"The second step in the list of similes."}},
   {q:"My heart is like a rainbow shell / That paddles in a halcyon sea;",l:"5–6",ln:[5,6],ann:"‘halcyon’: calm joy",note:"From earth to sea: the joy spreads everywhere.",lens:{m:"Her heart is like a colourful shell floating on a calm sea.",i:"A shimmering shell bobbing on still water.",f:"Peaceful and serene.",a:"‘halcyon’ means calm and happy; the images move from earth to sea, as if her joy spreads everywhere.",l:"The third simile: bird, tree, shell, then ‘gladder than all these’."}},
   {q:"Because my love is come to me.",l:"8",ln:[8],ann:"the plain reason; a refrain",note:"After three elaborate similes, a plain reason.",lens:{m:"She is happy because the person she loves has come to her.",i:"Someone arriving at last.",f:"Certain, simple, calm.",a:"After the elaborate similes the reason is plain and short; ‘is come’ is an old form that sounds like an event completed.",l:"It returns at the end of stanza 2 as a refrain (16)."}},
   {q:"Hang it with vair and purple dyes;",l:"10",ln:[10],ann:"royal purple: love as coronation",note:"Love makes her feel like a queen.",lens:{m:"Decorate it with costly fur and purple cloth.",i:"Rich hangings in royal colours.",f:"Lavish and regal.",a:"Purple was the colour of royalty; vair is a medieval fur. Love makes her feel like a queen.",l:"It continues the imperatives begun in line 9."}},
   {q:"Carve it in doves and pomegranates, / And peacocks with a hundred eyes;",l:"11–12",ln:[11,12],ann:"symbols: love, life, beauty",note:"The symbols pile up as the similes did.",lens:{m:"Carve doves, pomegranates and peacocks into it.",i:"Ornate carvings of birds and fruit.",f:"Rich, symbolic, exotic.",a:"Doves suggest love and peace, pomegranates rich life, peacocks beauty and pride. The symbols pile up as the similes did.",l:"Birds return from line 1, now carved rather than singing."}},
   {q:"Work it in gold and silver grapes, / In leaves and silver fleurs-de-lys;",l:"13–14",ln:[13,14],ann:"nature turned to gold",note:"Living nature in stanza 1; crafted nature in stanza 2.",lens:{m:"Decorate it with gold and silver grapes, leaves and lilies.",i:"Glinting metallic embroidery.",f:"Opulent and festive.",a:"Natural things (grapes, leaves, lilies) are now made of precious metal: nature turned into art and ceremony.",l:"Compare the living ‘apple-tree’ (3): stanza 1 grows, stanza 2 is crafted."}}
  ]}
};
(function(){Object.keys(U_LENS).forEach(id=>{const u=UNSEEN.find(x=>x.id===id),X=U_LENS[id];if(!u)return;
  u.moments.forEach((m,i)=>Object.assign(m,X.moments[i]||{}));
  X.more.forEach(m=>u.moments.push(m));
  u.moments.sort((a,b)=>a.ln[0]-b.ln[0]);
  u.moments.forEach((m,i)=>{m.id="m"+m.ln[0]})})})();

/* ---------- the other fourteen: model explosions for every anchor ----------
   One record per anchor, in the order of the poem's `anchors` list.
   k is the key word that Recall hides. Link notes may use context (Section B). */
const ANCH_X={
 lp:[
  {k:"mingle",ann:"nature as argument",m:"The poem’s first image: fountains flow into rivers and mix together.",i:"Streams running into one another and joining.",f:"Gentle, persuasive, natural.",a:"Shelley starts with something harmless and inevitable, so his argument sounds like a law of nature; ‘mingle’ is soft but sensual.",l:"It begins a list of joinings that builds towards the kiss; compare the joined ‘pair of wings’ in ‘Winter Swans’."},
  {k:"divine",ann:"desire raised to duty",m:"Everything in the world joins with something else, by a holy law.",i:"Nature arranged by God into pairs.",f:"Confident, even pushy.",a:"Calling it ‘divine’ raises desire into duty: if God made the law, how can she refuse? It is clever rhetoric, not proof.",l:"The rhetorical question that follows turns the law into pressure. The Romantics often treated nature as a moral authority."},
  {k:"kiss",ann:"the question no one answers",m:"His final point: what is all nature’s kissing worth if you will not kiss me?",i:"Moonbeams kissing the sea, and one person left unkissed.",f:"Frustrated and insistent.",a:"The poem ends on a question with no answer: the beloved never speaks. The inverted ‘kiss not me’ puts the stress on refusal.",l:"Compare ‘Porphyria’s Lover’: another male voice that never lets the woman reply."}
 ],
 porph:[
  {k:"worshipped",ann:"he becomes the idol",m:"He realises that Porphyria adores him.",i:"Her looking up at him as if at a god.",f:"Triumphant and vain.",a:"The verb makes him the idol and her the worshipper: his pride decides who holds power in the room.",l:"Moments later he kills her to keep that worship still; compare ‘Love’s Philosophy’, where desire is also a claim."},
  {k:"mine",ann:"repetition: ownership, not love",m:"He claims she belongs entirely to him.",i:"Hands closing round something and holding on.",f:"Possessive and chilling.",a:"The repetition shows ownership, not love. Browning lets the speaker condemn himself in his own words, which is what a dramatic monologue does.",l:"Victorian law gave husbands great power over wives. Compare the farmer’s ‘her hair, her hair!’."},
  {k:"God",ann:"silence as verdict, or as dread",m:"He notes that God has not punished him.",i:"A silent sky over a still room.",f:"Unsettling and self-satisfied; perhaps uneasy.",a:"The last line can be read two ways: proof, to him, that he did nothing wrong, or a nervous wait for judgement that has not yet come.",l:"The last of many silences: Porphyria has been silenced too."}
 ],
 s29:[
  {k:"think",ann:"a woman’s voice in a man’s form",m:"She declares that she thinks of him constantly.",i:"A mind full of one person.",f:"Passionate and breathless.",a:"The exclamation opens the sonnet in the middle of feeling. The love sonnet was traditionally a man’s form; here a woman speaks it.",l:"The turn changes thinking into wanting him present: by the end she is ‘too near thee’ to think of him."},
  {k:"vines",ann:"extended metaphor: thoughts smother",m:"Her thoughts grow round him like wild vines round a tree.",i:"Vines climbing over a tree trunk until it is hidden.",f:"Intense, a little smothering.",a:"The extended metaphor admits that her thoughts may hide the real man, as leaves hide a tree.",l:"Compare ‘Climbing My Grandfather’: intimacy as getting close to a body."},
  {k:"instead",ann:"the idea has replaced the man",m:"Her thoughts have taken his place: she has the idea of him instead of him.",i:"Leaves where a trunk should be.",f:"Frustrated and self-critical.",a:"Seeing the problem prompts the commands that follow, such as ‘Renew thy presence’: she chooses the real man over imagined love.",l:"It leads to the ending, where being near him makes thinking unnecessary."}
 ],
 nt:[
  {k:"starving",ann:"pathetic fallacy: a barren love",m:"The grass is dying, as if starving.",i:"Patchy, frozen, grey ground.",f:"Bleak and barren.",a:"Hardy projects the dying relationship onto the landscape; ‘starving’ suggests a love with nothing left to feed it.",l:"It rejects the lush Romantic nature of ‘Love’s Philosophy’."},
  {k:"deadest",ann:"superlative: a smile like a corpse",m:"Her smile was the most lifeless thing there.",i:"A smile with no warmth in it.",f:"Cold and bitter.",a:"The superlative turns a sign of affection into something corpse-like: even her smile proves the love has died.",l:"Compare Byron’s ‘Colder thy kiss’: a loving gesture drained of life."},
  {k:"deceives",ann:"one meeting becomes a rule",m:"He has learned that love lies.",i:"A mask slipping.",f:"Disillusioned and bitter.",a:"One meeting becomes a general rule about all love; the abstract statement shows how deep the damage goes.",l:"The final stanza returns to the pond, so the memory frames every later love."}
 ],
 lfy:[
  {k:"romance",ann:"refuses the easy label",m:"The speaker insists this is not romance, only how things are.",i:"A plain statement on a page.",f:"Matter-of-fact, perhaps a little defensive.",a:"Dooley refuses the easy label, so the poem stays open: we never learn exactly who ‘he’ is.",l:"It leaves the closeness of ‘our souls’ to speak for itself."},
  {k:"real",ann:"rhetorical question: two lives",m:"She asks whether his outdoor life is more real than her life of screens and news.",i:"Hands in soil against fingers on a keyboard.",f:"Questioning, a little envious.",a:"The rhetorical question contrasts two lives and doubts her own: the distance is in their lifestyles as well as the miles.",l:"He answers, in effect, with letters that send her ‘word of that other world’."},
  {k:"souls",ann:"‘he’ and ‘me’ become ‘our’",m:"At night their souls send messages to each other across the distance.",i:"Two houses far apart, linked by invisible signals.",f:"Tender and connected.",a:"The pronouns move from ‘he’ and ‘me’ to ‘our’: the distance is overcome. ‘tap out messages’ recalls Morse code, or a keyboard.",l:"Compare the mother and son joined by a tape in ‘Mother, any distance’."}
 ],
 fb:[
  {k:"chased",ann:"the language of hunting",m:"The farmer and others hunted her down when she ran away.",i:"Men running across fields after a frightened woman.",f:"Disturbing, though told casually.",a:"‘We’ makes the whole community complicit; the language of hunting makes her prey.",l:"She is compared to a hare elsewhere; compare Porphyria, also controlled by a man."},
  {k:"speak",ann:"her silence, his monologue",m:"The bride barely speaks at all.",i:"A silent woman moving about the house.",f:"Sad and isolated.",a:"The monologue gives only the farmer’s voice; her silence shows she has no say in her own marriage.",l:"Women had few rights within marriage at the time, which sharpens her powerlessness."},
  {k:"hair",ann:"repetition: desire loses control",m:"He thinks, with longing, about her hair.",i:"Her loose hair, close by and out of reach.",f:"Desperate, frustrated desire.",a:"The broken, repeated ending loses control: his desire threatens to overwhelm his restraint.",l:"Compare ‘mine, mine’ in ‘Porphyria’s Lover’, where hair is used to kill."}
 ],
 wa:[
  {k:"Wrenched",ann:"a violent verb for a small walk",m:"His son moved away from him like a satellite torn out of its orbit.",i:"A small moon pulled away into space.",f:"Painful and sudden.",a:"‘Wrenched’ is violent: to the parent, the separation felt forced and wrong, though the boy was only walking off to join friends.",l:"Later images soften it: a ‘winged seed’ drifting from its stem."},
  {k:"selfhood",ann:"a memory becomes a truth",m:"A person becomes themselves by walking away.",i:"A child stepping off on his own.",f:"Reflective and accepting.",a:"The penultimate line turns a private memory into a general truth: independence is necessary.",l:"Compare the son testing his freedom in ‘Mother, any distance’."},
  {k:"letting",ann:"paradox: love proved by release",m:"Love is shown by letting a child go.",i:"Hands opening.",f:"Tender and bittersweet.",a:"The final paradox, that love is proved by release, resolves the pain of ‘Wrenched’.",l:"Contrast the possessive speakers who cannot let go: ‘mine, mine’ in ‘Porphyria’s Lover’."}
 ],
 er:[
  {k:"three",ann:"a place is set for him",m:"He sees the picnic exactly as he remembers it, down to the three plates.",i:"Three plates on a cloth by a stream.",f:"Calm, familiar, precise.",a:"Ordinary objects make the vision feel real; ‘three’ includes him: a place has been set.",l:"Compare the photograph-like detail of ‘Before You Were Mine’."},
  {k:"bank",ann:"the stream as a boundary",m:"His parents wait on the far side of the stream.",i:"A stream, and two people beckoning from the far bank.",f:"Inviting and uncanny.",a:"The stream works as a boundary, perhaps between life and death: crossing it may mean dying and joining them.",l:"The ending leaves the crossing unresolved."},
  {k:"this",ann:"an isolated last line",m:"He had not expected it to be like this.",i:"A pause at the water’s edge.",f:"Wondering and uncertain.",a:"The isolated final line breaks the regular stanzas; ‘this’ is never explained, so the poem keeps its mystery.",l:"Compare the open ending of ‘Mother, any distance’: ‘to fall or fly’."}
 ],
 fol:[
  {k:"expert",ann:"two words, as sure as his work",m:"The father was an expert ploughman.",i:"A man steering a horse-drawn plough in a perfect line.",f:"Admiring and proud.",a:"The two-word sentence is as clipped and certain as the father’s work; the full stop states it as fact.",l:"It contrasts with the child’s stumbling later in the poem."},
  {k:"grow",ann:"hero-worship and inheritance",m:"As a boy, he wanted to grow up and plough like his father.",i:"A child copying his father’s movements.",f:"Hopeful and admiring.",a:"The longing shows hero-worship and inheritance, yet he only follows ‘in his broad shadow’.",l:"Compare ‘Climbing My Grandfather’: a child measuring himself against an older man."},
  {k:"today",ann:"THE TURN: roles reversed",m:"Now things are the other way round.",i:"An old man stumbling behind his son.",f:"Uneasy, a little guilty.",a:"‘But’ turns the whole poem: the father now follows the son, and ‘will not go away’ is ambiguous: a burden, or a lasting influence.",l:"At this turn the title changes meaning."}
 ],
 mad:[
  {k:"unreeling",ann:"enjambment stretches like the tape",m:"The tape measure unrolls, and the years of his life unroll with it.",i:"A metal tape pulling out across a room.",f:"Steady, a little anxious.",a:"The enjambment stretches the phrase across the line break as the tape stretches across the house: the distance grows.",l:"The tape becomes the bond in ‘Anchor. Kite.’"},
  {k:"Kite",ann:"caesura: two roles held apart",m:"She is the anchor holding the tape; he is the kite flying away.",i:"A kite straining on its string, held from below.",f:"Affectionate but tense.",a:"Two one-word sentences, split by the full stops, set the roles side by side: security and freedom, connection and restraint.",l:"Compare ‘Walking Away’: the parent as orbit, the child as satellite."},
  {k:"fly",ann:"alliteration: an open ending",m:"He might fall or fly as he moves towards independence.",i:"A young man at an open hatch, reaching for the sky.",f:"Exhilarating and frightening.",a:"The alliteration balances two outcomes; the open ending refuses to promise success.",l:"The poem ends in the attic, high up: the climb towards independence is complete, its outcome not."}
 ],
 bywm:[
  {k:"ten",ann:"time measured from her own birth",m:"The daughter imagines her mother ten years before she was born.",i:"A photograph of young women laughing on a street corner.",f:"Fond and playful.",a:"Measuring time from her own birth shows the daughter’s self-centredness: her mother’s life is dated from the daughter.",l:"It prepares for the refrain, ‘Before you were mine’."},
  {k:"movie",ann:"a coinage: Hollywood dreams",m:"The young mother dreamed of a glamorous future, like a film.",i:"Bright cinema images of the future.",f:"Hopeful and glamorous.",a:"The coined phrase compresses her dreams into Hollywood glamour, reinforced by ‘Marilyn’; those tomorrows never arrived.",l:"It contrasts with her later life as a mother."},
  {k:"mine",ann:"refrain: loving and possessive",m:"Before the daughter was born and claimed her.",i:"A photograph from before the family.",f:"Loving, yet possessive.",a:"The repeated title phrase makes ‘mine’ both affectionate and possessive: the daughter admits she changed her mother’s life.",l:"Compare the possessive ‘mine, mine’ of ‘Porphyria’s Lover’: very different, but just as much a claim."}
 ],
 ws:[
  {k:"apart",ann:"distance placed at the line’s end",m:"The couple walk round the lake without talking, apart.",i:"Two figures with a gap between them.",f:"Tense and strained.",a:"Placed at the end of the stanza, ‘apart’ isolates them; the soaked, ‘gulping’ earth mirrors their mood.",l:"Compare Byron’s ‘In silence and tears’: this silence turns out to be temporary."},
  {k:"righting",ann:"simile: relationships recover",m:"The swans rise back up like boats steadying in a storm.",i:"Boats tipping over and correcting themselves.",f:"Reassuring.",a:"The simile suggests a relationship can recover from difficulty; the alliteration of ‘righting in rough’ rolls like the movement.",l:"It offers a model for the couple’s reconciliation."},
  {k:"wings",ann:"couplet: the pair joined on the page",m:"Their joined hands look like a pair of wings folded together.",i:"Two hands folded, one over the other.",f:"Calm, tender, hopeful.",a:"The final simile links the couple to the swans that ‘mate for life’; ending on a couplet brings the pair together in the form itself.",l:"The tercets resolve into a couplet: the poem’s shape reunites them."}
 ],
 ss:[
  {k:"share",ann:"phonetic voice; repetition",m:"The newlyweds share everything: food, home, time.",i:"Two people eating together upstairs, away from the shop.",f:"Joyful and intimate.",a:"The phonetic spelling celebrates his British Punjabi voice; the repeated ‘vee share’ stresses partnership.",l:"The shop below is neglected: love beats business."},
  {k:"bride",ann:"a hybrid, rebellious bride",m:"He talks proudly about his new wife.",i:"A young woman who breaks every expectation.",f:"Admiring and amused.",a:"Her ‘red crew cut’ and ‘Tartan sari’ mix punk, Scottish and Punjabi: her identity, like his voice, is hybrid, and he loves her for it.",l:"It cuts against family expectations of a dutiful, traditional wife."},
  {k:"priceless",ann:"the shopkeeper refuses a price",m:"When she asks what the moon costs, he says it is priceless.",i:"The couple on the shop roof, under the moon.",f:"Romantic and tender.",a:"The shopkeeper’s language of prices ends by refusing a price: love has no commercial value.",l:"The closing dialogue gives her a voice too: an equal exchange, unlike ‘Porphyria’s Lover’."}
 ],
 cmg:[
  {k:"rope",ann:"climbing free: total trust",m:"The speaker climbs freely, without safety equipment.",i:"A climber on a rock face, unroped.",f:"Confident and trusting.",a:"Climbing ‘free’ shows total trust in the grandfather: he is safe to climb.",l:"It begins the mountain metaphor that runs through the whole poem."},
  {k:"summit",ann:"a child’s sense of scale",m:"The child reaches the top: the grandfather’s head.",i:"A climber on a peak, looking out.",f:"Triumphant and awed.",a:"The grandfather is enormous to a child; the extended metaphor captures that scale and sense of achievement.",l:"Compare the child looking up to his expert father in ‘Follower’."},
  {k:"heart",ann:"the climb ends at kindness",m:"Lying on top of him, the child feels his grandfather’s heartbeat.",i:"A small body resting on a large chest.",f:"Calm, loving, reassured.",a:"The climb ends not with a view but with ‘his good heart’: the real discovery is his kindness. ‘good’ judges character, not only health.",l:"The single continuous stanza ends here, like one unbroken climb."}
 ]
};

/* ---------- models for prompts that had none ---------- */
const STRETCH_M={
 wwtp:"Pain, mostly: the repeated ‘silence and tears’ keeps the grief exactly as it was. But you could argue that refusing to change is also loyalty: a love preserved in the only form it is allowed.",
 lp:"Nature looks like proof but works as pressure. The images are chosen, not neutral, and each stanza ends on a question the beloved cannot answer on the page: the ‘law divine’ is the speaker’s law. The poem’s charm and its insistence are the same technique.",
 porph:"At first Porphyria acts: she enters, makes the fire, places his arm round her. After ‘mine, mine’ the verbs belong to him, and in death he arranges her body. Because the monologue is his, he controls the story too: we have to read against him to recover her.",
 s29:"Because imagined love has become a substitute for the man: her ‘wild vines’ hide the tree. The sonnet’s turn chooses presence over thought, which also asserts a woman’s desire for a real relationship rather than an idealised one.",
 nt:"Both. Later heartbreak lets him see the pond as the moment love died, which clarifies; but it also turns one grey morning into a law that ‘love deceives’, which distorts. The return to the pond suggests memory has fixed the scene rather than freed him from it.",
 lfy:"Distance makes communication deliberate. The letters carry ‘air and light’ from one life to the other, so each person gains a world they do not live in: the differences become something to share rather than a gap.",
 fb:"Yes. His plain, reasonable voice records the chase, the locked door and his rising desire, so we judge what he cannot see. By the end the broken lines and ‘her hair, her hair!’ show how little control he has, even as he controls her.",
 wa:"Because the parent lets the child go for the child’s sake and still feels the loss. The pain shows how much he cares; the release shows that his care is not possession. ‘love is proved in the letting go’ turns the wound into a proof.",
 er:"The poem supports all three: precise remembered details, a strange light and stillness, and parents beckoning from ‘the other bank’. Keeping all three open is the point: the isolated last line refuses to choose.",
 fol:"The last stanza. For most of the poem the son is the follower; ‘But today’ makes the father the one who follows. The title now describes both of them, and ‘will not go away’ leaves it open whether the father is a burden or a lasting presence.",
 mad:"Both. An anchor keeps a ship safe, but it also stops it moving. The mother’s hold lets the son take risks, yet he must go beyond it to ‘fly’: the poem values the bond and the leaving equally.",
 bywm:"Both, and the daughter knows it. She adores the glamorous girl her mother was, yet admits her own ‘loud, possessive yell’ ended that life. ‘mine’ is a claim made with love and a little guilt.",
 ws:"It prompts it. The swans offer a model (‘They mate for life’), but the couple’s hands move ‘somehow’, without either deciding. Nature gives them a picture of partnership; they arrive at it themselves.",
 ss:"Both lovers speak in turn under the moon, and her question is answered with ‘priceless’. After the shop’s transactions, an exchange with no price lets both voices share the ending.",
 cmg:"Because the climb is about discovering who he is. The summit is impressive, but the poem comes to rest on ‘his good heart’: physical exploration leads to moral recognition. The child finds kindness, not just height."
};
const READ_M="Reading B has more textual pressure behind it: the beloved never speaks, and ‘light is thy fame’ repeats society’s judgement of her. But Reading A explains the form: the cyclical ending and the motif of silence show a grief with nowhere to go. The strongest answers hold both: the speaker is wounded and unfair at once, and the poem lets us see both.";
const METH_M={
 voice:["Title: ‘The Voice’, so someone is heard but perhaps not seen. Four quatrains; the last is shorter and broken. Focus: the speaker’s feelings about the woman he has lost.",
     "The speaker is talking to the dead woman he loved, about hearing her voice calling him back to when they were first happy.",
     "Line 9 turns certainty into doubt: ‘Or is it only the breeze’. The last stanza breaks down in shape and rhythm, yet its last line still hears ‘the woman calling’.",
     "The poem seems to suggest that grief makes the speaker hear what he longs for, and that the longing outlasts his doubt.",
     "Calling frames the poem (1, 16); a clear memory (8) dissolves (11); the rhythm lilts, then falters (1 → 13). The patterns support the idea: hope fades, longing does not.",
     "Opening ‘call to me, call to me’ (1) · turn ‘Or is it only the breeze’ (9) · ending ‘And the woman calling’ (16). Only now, name the methods: repetition, a turn into a question, a broken final stanza."],
 birthday:["Title: ‘A Birthday’, a celebration, though not obviously of love. Two octaves ending in the same line. Focus: the speaker’s feelings about love.",
     "The speaker is telling us, and perhaps the world, how happy she is because the person she loves has come to her.",
     "Line 9 turns from comparing (‘My heart is like’) to commanding (‘Raise me a dais’). Line 15 reveals that the title is a metaphor.",
     "The poem seems to suggest that love feels like being born again: too large for comparisons, it has to be celebrated.",
     "The anaphora builds (1, 3, 5) and is then outdone (7); nature in stanza 1 becomes luxury in stanza 2; the refrain lands twice (8, 16). The patterns support the idea.",
     "Opening ‘like a singing bird’ (1) · turn ‘Raise me a dais’ (9) · ending ‘the birthday of my life’ (15). Methods: simile and anaphora, imperatives, refrain, metaphor."]
};
const DRILL_M={
 nt:"Both poets use cold, lifeless images for a love that has ended, but they put the cold in different places. Byron puts it in the lovers’ bodies, ‘Pale grew thy cheek and cold, / Colder thy kiss’, so the comparative makes the kiss itself the proof that love has gone; Hardy puts it in the landscape, the ‘starving sod’, so the whole world seems drained. Their structures differ too: Byron’s cyclical ending traps the speaker in ‘silence and tears’, whereas Hardy’s return to the pond fixes the memory as a lesson that ‘love deceives’.",
 ws:"Both poems begin in silence, but the poets use structure to send it in opposite directions. Byron’s ‘In silence and tears’ returns almost unchanged in the last line, so the cyclical form keeps the speaker trapped, whereas Sheers moves from ‘silent and apart’ to hands folded ‘like a pair of wings’: the tercets resolve into a final couplet, so the shape of the poem brings the pair together. Byron’s silence is a prison; Sheers’ is a pause.",
 lp:"Both poets build their poems around the kiss, but in opposite tenses. Shelley’s rhetorical questions push towards a kiss that has not happened yet, ‘kiss not me’, using personified nature as persuasion; Byron remembers a kiss already cold, ‘Colder thy kiss’, using the comparative to show affection draining away. One poem argues for a future; the other mourns a past."
};

/* ---------- patterns: words to trace through a poem (Method step 5) ---------- */
const PATTERNS={
 wwtp:[
  {k:"sil",name:"Silence",c:"th-d",w:["silence","secret","tell","know","knew"],note:"Silence frames the poem (2, 26, 32), and ‘secret’ (25) explains it: the silence was hiding as well as grief."},
  {k:"cold",name:"Cold",c:"th-p",w:["pale","cold","colder","chill","dew","shudder"],note:"The cold travels: from her cheek and kiss (5–6) to his brow (10) to his whole body (19). Her withdrawal becomes his suffering."},
  {k:"death",name:"Death and grief",c:"th-i",w:["sever","broken-hearted","broken","sorrow","knell","rue","grieve","tears"],note:"Words from funerals and wounds turn a break-up into a bereavement that cannot be mourned in public."},
  {k:"pro",name:"We, I, They",c:"th-m",w:["we","i","my","me","mine","they"],note:"‘we’ appears only twice: at the parting (1) and the secret (25). Everywhere else it is ‘I’, set against ‘They’."}
 ],
 voice:[
  {k:"call",name:"Calling",c:"th-d",w:["call","saying","hear","heard","calling","breeze"],note:"The call frames the poem (1, 16). In between it is doubted and reduced to ‘only the breeze’ (9)."},
  {k:"then",name:"Then and now",c:"th-m",w:["now","then","first","original","were","was","knew"],note:"The speaker keeps choosing ‘then’: ‘as at first’, ‘as I knew you then’, ‘the original air-blue gown’."},
  {k:"fade",name:"Fading",c:"th-p",w:["listlessness","dissolved","wan","wistlessness","faltering","falling","thin","oozing"],note:"From stanza 3 the vocabulary thins and slows: the woman dissolves, and so does the speaker’s rhythm."}
 ],
 birthday:[
  {k:"heart",name:"My heart is like",c:"th-i",w:["heart","like","gladder"],note:"Anaphora: three similes, then ‘gladder than all these’. Each comparison is outdone by the next."},
  {k:"nat",name:"Nature",c:"th-f",w:["bird","nest","shoot","apple-tree","boughs","fruit","shell","sea","leaves","grapes","doves","pomegranates","peacocks"],note:"Stanza 1’s living nature returns in stanza 2 as carving and embroidery: joy made into art."},
  {k:"lux",name:"Luxury",c:"th-m",w:["dais","silk","down","vair","purple","dyes","gold","silver","fleurs-de-lys"],note:"Royal colours and costly materials: love as a coronation."},
  {k:"come",name:"Love has come",c:"th-d",w:["love","come","birthday","because"],note:"‘Because’ gives each stanza its reason, and the refrain lands twice (8, 16)."}
 ]
};
/* echoes: lines that answer each other, drawn as threads on the silhouette */
const ECHOES={
 wwtp:[[2,32,"silence and tears"],[3,13,"broken"],[4,30,"years"],[1,29,"parting / meeting"],[25,26,"met / grieve"]],
 voice:[[1,16,"call / calling"],[4,7,"at first / then"],[9,5,"hear / breeze"]],
 birthday:[[8,16,"refrain"],[1,11,"birds"],[3,13,"fruit"]]
};
/* who speaks to whom */
const VOICE_D={
 wwtp:{I:["I","the speaker, years later"],you:["thee","the absent lover"],they:["They","society, gossiping"],a:"addresses her; she never answers",b:"‘They name thee before me’",c:"‘They know not I knew thee’"},
 voice:{I:["I","the grieving speaker"],you:["you","the woman, now dead"],they:["breeze","or is it only the wind?"],a:"asks to see her",b:"‘call to me, call to me’",c:"‘Or is it only the breeze’"},
 birthday:{I:["My heart","the joyful speaker"],you:["my love","who has come to her"],they:["you, the reader","asked to build the dais"],a:"celebrates their arrival",b:"‘my love is come to me’",c:"‘Raise me a dais’"}
};
/* line of the day: drawn from the fifteen anthology poems only (lotdPool, in src/features/almanac.js) */

/* ---------- emblems: one two-line drawing per poem ----------
   Drawn as two crayon lines, rose and cornflower, after the two-line love
   drawings on the reference board. viewBox 0 0 120 90. Class r = rose,
   b = cornflower, f = filled rose dot. Decorative: always aria-hidden. */
const EMB={
 wwtp:`<path class="b" d="M50 6C36 7 28 15 28 26C28 31 22 36 20 39C19 41.4 21.6 42 24 42C22.6 45 25 46 24 48.4C22.8 51 26 52 25 55.4C25 60.6 32 60.4 37 59C42 62 42 72 37 85M50 6C57 12 56 30 52 44C49 56 51 68 54 85"/><path class="r" d="M70 6C84 7 92 15 92 26C92 31 98 36 100 39C101 41.4 98.4 42 96 42C97.4 45 95 46 96 48.4C97.2 51 94 52 95 55.4C95 60.6 88 60.4 83 59C78 62 78 72 83 85M70 6C63 12 64 30 68 44C71 56 69 68 66 85"/><path class="b" d="M26 32c2 2 4 2 6 .4"/><path class="r" d="M94 32c-2 2-4 2-6 .4M92.6 37.6c-2.4 4-3 6.4-.2 7.4 3-1 2.4-3.4.2-7.4Z"/>`,
 lp:`<path class="b" d="M10 12C18 40 44 46 56 58C63 65 61 76 60 86"/><path class="r" d="M110 12C102 40 76 46 64 58C57 65 59 76 60 86"/><path class="b" d="M10 12C6 5 1 5 0 9M10 12C14 5 19 5 20 9M10 12V4"/><path class="r" d="M110 12C106 5 101 5 100 9M110 12C114 5 119 5 120 9M110 12V4"/><path class="r" d="M53 70c4-3 10-3 14 0"/>`,
 porph:`<path class="r" d="M10 30C28 26 40 22 48 34C56 46 42 58 36 48C30 38 50 28 60 38C68 48 56 60 50 50C44 40 64 32 72 42C80 52 70 62 66 54C62 46 88 40 112 74"/><path class="b" d="M82 8l-5 11M95 6l-5 11M108 9l-5 11"/>`,
 s29:`<path class="b" d="M60 88V34M60 36C52 26 42 26 34 16M60 40C68 30 78 30 88 20M60 30V10"/>`+`<path class="r" d="M48 86C70 82 72 74 56 70C40 66 44 58 62 56C80 54 78 46 60 44C44 42 48 34 64 32C76 30 74 22 62 20"/><path class="r" d="M70 76c5-4 9-3 10 1-4 3-8 3-10-1ZM44 62c-5-3-9-1-9 3 4 2 8 1 9-3ZM70 50c5-4 9-3 10 1-4 3-8 3-10-1Z"/>`,
 nt:`<path class="b" d="M16 66C16 52 104 52 104 66C104 80 16 80 16 66Z"/><path class="b" d="M30 66c10-3 20 3 30 0s20 3 30 0"/><circle class="r" cx="60" cy="22" r="9"/><path class="r" d="M26 48c6-6 12-6 15 0-6 4-11 4-15 0ZM84 46c6-6 12-6 15 0-6 4-11 4-15 0ZM58 84c6-5 11-5 14 0-6 3-10 3-14 0Z"/>`,
 lfy:`<path class="b" d="M10 40H54V70H10ZM10 40L32 57L54 40"/><path class="r" d="M58 52C70 44 76 62 86 52S98 40 104 46" stroke-dasharray="1 5"/><path class="b" d="M94 50H114V74H94ZM104 50V74M94 62H114"/><path class="r" d="M70 18l5 4 5-4M84 12l4 3 4-3M76 28l4 3 4-3"/>`,
 fb:`<path class="r" d="M24 62C24 48 44 42 62 46C72 48 78 46 84 40L88 20C90 16 94 18 92 24L90 38M86 40L98 22C101 18 104 21 100 26L92 40C98 42 100 48 96 52C92 56 84 56 78 58C70 64 58 68 44 68C34 68 26 66 24 62ZM24 62C18 62 16 58 20 56M46 68L36 80M74 60L86 78"/><circle class="f" cx="91" cy="46" r="1.6"/><path class="b" d="M4 84H116M14 84V70M34 84V70M94 84V70M110 84V70"/>`,
 wa:`<path class="b" d="M18 50C18 32 46 26 60 30C78 34 82 48 70 58C58 68 26 66 18 50Z" stroke-dasharray="3 5"/><circle class="b" cx="44" cy="47" r="7"/><circle class="b" cx="84" cy="38" r="3.4"/><path class="b" d="M88 36C96 30 102 26 110 22" stroke-dasharray="1 4"/><path class="r" d="M84 70c0-3 3-5 5-3 2 2 0 5-3 5ZM89 67C96 58 104 60 112 52C108 64 98 70 89 67Z"/>`,
 er:`<path class="b" d="M4 60C28 52 48 68 74 60S104 54 116 59M4 70C26 63 46 78 72 70S102 65 116 69"/><path class="b" d="M10 77H23C23 87 10 87 10 77ZM23 79c4.6-.4 4.6 5 0 4.6M36 78H49C49 88 36 88 36 78ZM49 80c4.6-.4 4.6 5 0 4.6M62 77H75C75 87 62 87 62 77ZM75 79c4.6-.4 4.6 5 0 4.6"/><circle class="r" cx="79" cy="12" r="4.6"/><path class="r" d="M72 21C76 18 83 18 86 21L87 39H73ZM76 39V54M84 39V54M72 22L62 15L58 9"/><circle class="r" cx="101" cy="15" r="4.2"/><path class="r" d="M93 12.6H109M96 12C97 7 105 7 106 12M97 22C100 20 103 20 105 22L111 45H91ZM98 45V54M105 45V54M97 24L90 32"/>`,
 fol:`<path class="b" d="M4 86C40 78 80 78 116 82M4 77C40 70 72 70 94 72"/><circle class="b" cx="66" cy="12" r="5.6"/><path class="b" d="M62 19C46 21 40 38 49 51L42 73M49 51C56 52 62 56 64 71M70 19C78 24 75 40 65 53M68 26C76 32 84 36 91 38"/><path class="b" d="M86 34L93 40C96 54 100 62 113 66C107 72 100 74 94 73C95 66 91 58 88 50"/><circle class="r" cx="20" cy="45" r="4"/><path class="r" d="M22 50C17 54 16 60 18 65L11 74M18 65L27 72M22 52L33 48M20 55L10 52"/>`,
 mad:`<path class="b" d="M8 60H32V84H8ZM20 72m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path class="b" d="M32 66C54 64 66 48 80 25" stroke-dasharray="4 3"/><path class="r" d="M92 4L110 20L98 46L78 26ZM92 4L98 46M78 26L110 20"/><path class="r" d="M98 46C92 54 106 58 100 66S96 76 104 84M97 53l-7-3v7ZM97 53l7-3v7ZM102 64l-7-3v7ZM102 64l7-3v7ZM99 76l-7-3v7ZM99 76l7-3v7Z"/>`,
 bywm:`<path class="b" d="M12 8H108V82H12ZM26 8V82M94 8V82M16 15H22V21H16ZM16 28H22V34H16ZM16 41H22V47H16ZM16 54H22V60H16ZM16 67H22V73H16ZM98 15H104V21H98ZM98 28H104V34H98ZM98 41H104V47H98ZM98 54H104V60H98ZM98 67H104V73H98Z"/><path class="r" d="M56 20C56 14 65 13 66 20C66 26 57 26 56 20ZM57 17C52 17 51 23 53 26M65 17C70 17 71 22 69 25M56 30C59 28.4 63 28.4 66 30L65 41C74 45 84 54 87 62C77 56 72 65 64 59C58 65 50 56 38 61C41 52 49 45 57 41ZM56 31L46 38L42 32M66 31L77 27L80 20M56 61L51 74M66 61L72 73"/><path class="f" d="M55 50h1M64 48h1M72 54h1M49 56h1M61 55h1"/>`,
 ws:`<path class="b" d="M42 70C24 62 20 42 32 30C40 22 54 22 58 33M58 33l-3 4"/><path class="b" d="M42 70C32 79 16 77 10 68C20 71 32 70 42 70"/><path class="r" d="M78 70C96 62 100 42 88 30C80 22 66 22 62 33M62 33l3 4"/><path class="r" d="M78 70C88 79 104 77 110 68C100 71 88 70 78 70"/><path class="b" d="M6 84C28 80 44 86 60 82S94 80 114 84"/>`,
 ss:`<path class="r" d="M95 2C85 5 82 17 89 24C93 28 100 28 105 25C98 26 91 21 91 14C91 9 93 5 95 2Z"/><path class="b" d="M14 86V44H106V86M14 44L22 34H98L106 44M22 34C22 40 30 40 30 34C30 40 38 40 38 34C38 40 46 40 46 34C46 40 54 40 54 34C54 40 62 40 62 34C62 40 70 40 70 34C70 40 78 40 78 34C78 40 86 40 86 34C86 40 94 40 94 34C94 40 98 40 98 34M30 86V58H54V86M66 54H96V72H66Z"/>`,
 cmg:`<path class="b" d="M4 86C14 66 30 60 42 56C47 54 47 50 46 46C38 32 48 16 60 16S82 32 74 46C73 50 73 54 78 56C92 60 106 68 116 86"/><path class="b" d="M45 36C47 27 53 33 57 26C62 33 67 26 75 36M52 40c2-1.8 4-1.8 6 0M63 40c2-1.8 4-1.8 6 0M54 48C58 51.4 62 51.4 66 48"/><path class="r" d="M60 66c-3-4-9-2-8 3 1 4 8 9 8 9s7-5 8-9c1-5-5-7-8-3Z"/><circle class="r" cx="28" cy="48" r="3.4"/><path class="r" d="M27 52C24 56 24 60 26 64M27 54L36 52M26 64L19 69M26 64L32 67M25 57L18 57"/>`,
 voice:`<path class="b" d="M44 86C46 66 50 50 52 40C46 38 46 26 54 24C62 22 66 32 60 40C64 52 70 68 74 86Z" stroke-dasharray="3 4"/><path class="r" d="M82 30c6 6 6 16 0 22M90 24c10 10 10 24 0 34M98 18c14 14 14 32 0 46"/><path class="r" d="M18 20c4 0 6 3 6 6M10 30c4-2 8 0 9 3"/>`,
 birthday:`<path class="b" d="M6 70C34 64 70 66 114 56"/><path class="b" d="M36 66C30 54 34 40 48 38C54 30 64 30 66 38L74 36L68 42C72 52 62 64 46 64"/><circle class="f" cx="60" cy="38" r="1.6"/><path class="b" d="M38 50C28 48 20 54 16 60"/><path class="r" d="M76 22l4-5M84 26l6-3M70 18l1-6"/><circle class="r" cx="92" cy="72" r="6"/><circle class="r" cx="104" cy="70" r="5.4"/><path class="r" d="M92 66c0-3 1-5 3-6M104 64.6c0-3 1-4 3-5"/>`
};
/* the wash under each drawing: the side of the crayon, laid a little off the line. wr rose, wb cornflower, wy gilt */
const EMB_WASH={
 wwtp:`<path class="wb" d="M52 10C38 10 31 18 31 28C31 33 25 38 23 42C28 44 25 50 28 57C34 63 41 58 43 66C44 74 42 80 41 87H56C52 68 53 54 56 42C60 28 59 14 52 10Z"/><path class="wr" d="M73 10C87 10 95 18 95 28C95 33 101 38 103 42C98 44 101 50 98 57C92 63 86 58 84 66C83 74 85 80 86 87H69C73 68 72 54 70 42C66 28 66 14 73 10Z"/>`,
 lp:`<path class="wb" d="M2 6C16 2 24 8 28 18C34 32 52 38 58 52L54 58C40 46 14 40 2 6Z"/><path class="wr" d="M118 6C104 2 98 8 94 18C88 32 70 38 64 52L68 58C82 46 108 40 118 6Z"/><path class="wb" d="M50 72C56 66 68 66 74 72L70 88H54Z"/>`,
 porph:`<path class="wy" d="M8 34C28 24 46 22 56 34C74 28 90 40 114 72L104 78C86 60 72 66 60 60C40 66 30 50 8 34Z"/>`,
 s29:`<path class="wy" d="M54 6H66V90H54Z"/><path class="wr" d="M40 60C52 48 78 50 84 62C82 82 60 92 44 86C38 78 36 68 40 60ZM46 24C58 16 76 20 78 32C72 46 52 48 44 40C42 34 42 28 46 24Z"/>`,
 nt:`<path class="wb" d="M18 68C18 54 106 54 106 68C106 82 18 82 18 68Z"/><circle class="wr" cx="63" cy="24" r="10"/>`,
 lfy:`<path class="wb" d="M13 43H57V73H13Z"/><path class="wy" d="M97 53H117V77H97Z"/>`,
 fb:`<path class="wr" d="M26 64C26 50 46 44 64 48C74 50 82 48 88 42L93 22L98 40C102 46 100 54 92 57C74 62 62 70 44 71C34 70 28 68 26 64Z"/><path class="wy" d="M4 78H116V88H4Z"/>`,
 wa:`<path class="wb" d="M20 52C20 34 48 28 62 32C80 36 84 50 72 60C60 70 28 68 20 52Z"/><path class="wr" d="M91 70C98 61 106 63 114 55C110 67 100 73 91 70Z"/><circle class="wy" cx="46" cy="49" r="7"/>`,
 er:`<path class="wb" d="M4 60C28 52 48 68 74 60S104 54 116 59V70C102 66 90 65 72 71S26 64 4 71ZM12 79H25C25 89 12 89 12 79ZM38 80H51C51 90 38 90 38 80ZM64 79H77C77 89 64 89 64 79Z"/><path class="wr" d="M99 24C102 22 105 22 107 24L113 47H93Z"/><path class="wy" d="M74 23C78 20 85 20 88 23L89 41H75Z"/>`,
 fol:`<path class="wb" d="M64 21C48 23 42 40 51 53C58 55 64 56 67 55C77 42 80 26 72 21Z"/><path class="wy" d="M4 80C40 72 80 72 116 76V90H4Z"/><path class="wr" d="M23 51C18 55 17 61 20 66L26 64C27 59 27 55 26 51Z"/>`,
 mad:`<path class="wb" d="M11 63H35V87H11Z"/><path class="wr" d="M95 7L113 23L101 49L81 29Z"/>`,
 bywm:`<path class="wb" d="M14 10H28V84H14ZM96 10H110V84H96Z"/><path class="wr" d="M58 32C61 30 65 30 68 32L67 43C76 47 86 56 89 64C79 58 74 67 66 61C60 67 52 58 40 63C43 54 51 47 59 43Z"/>`,
 ws:`<path class="wb" d="M44 72C28 64 22 46 34 34C42 26 54 26 60 36C50 34 46 42 48 52C50 60 48 68 44 72ZM44 72C34 81 18 79 12 70C22 73 34 72 44 72Z"/><path class="wr" d="M80 72C98 64 102 46 90 34C82 26 70 26 64 36C74 34 78 42 76 52C74 60 76 68 80 72ZM80 72C90 81 106 79 112 70C102 73 90 72 80 72Z"/>`,
 ss:`<path class="wb" d="M16 48H108V88H16Z"/><path class="wy" d="M97 4C87 7 84 19 91 26C95 30 102 30 107 27C100 28 93 23 93 16C93 11 95 7 97 4Z"/><path class="wr" d="M24 35H98L106 45H16Z"/>`,
 cmg:`<path class="wb" d="M6 88C16 68 32 62 44 58C49 56 49 52 48 48C40 34 50 18 62 18S84 34 76 48C75 52 75 56 80 58C94 62 108 70 118 88Z"/><path class="wr" d="M62 68c-3-4-9-2-8 3 1 4 8 9 8 9s7-5 8-9c1-5-5-7-8-3Z"/>`,
 voice:`<path class="wb" d="M47 87C49 67 53 52 55 42C49 40 49 28 57 26C65 24 69 34 63 42C67 54 73 70 77 87Z"/>`,
 birthday:`<path class="wb" d="M38 68C32 56 36 42 50 40C56 32 66 32 68 40L76 38L70 44C74 54 64 66 48 66Z"/><circle class="wr" cx="94" cy="74" r="6.4"/><circle class="wr" cx="106" cy="72" r="5.8"/>`
};
const emb=(id,cls)=>EMB[id]?`<svg class="emb${cls?" "+cls:""}" viewBox="0 0 120 90" aria-hidden="true" focusable="false"><g class="em-w">${EMB_WASH[id]||""}</g><g filter="url(#cp-crayon)">${EMB[id]}</g></svg>`:"";
V.pat=V.pat||{};

/* ---------- explosion units: every line belongs to one ---------- */
function spanOf(ln){if(!ln||!ln.length)return[];for(let i=1;i<ln.length;i++)if(ln[i]-ln[i-1]>1)return[ln[0]];const a=[];for(let n=ln[0];n<=ln[ln.length-1];n++)a.push(n);return a}
const UNITS={};
function unitsOf(pid){
  if(UNITS[pid])return UNITS[pid];
  const p=ANY(pid);let list=[];
  if(POEM(pid))list=p.page.moments.map(m=>({id:m.id,q:m.q,l:m.l,ln:m.ln,lens:m.lens,ann:m.ann,must:m.must,k:m.k,methods:m.methods,rv:m.rv,arg:m.arg,into:m.into,st:m.st})).concat(pid==="wwtp"?WWTP_LINES.map(x=>Object.assign({},x)):[]);
  else if(UN(pid))list=(p.moments||[]).filter(m=>m.ln).map(m=>({id:m.id,q:m.q,l:m.l,ln:m.ln,lens:m.lens,ann:m.ann,note:m.note,methods:m.methods,rv:m.rv,arg:m.arg,into:m.into,st:m.st,k:m.k}));
  else if(p&&ANCH_X[pid])list=p.anchors.map((a,i)=>{const x=ANCH_X[pid][i]||{};return {id:"a"+i,q:a[0],l:a[1],ln:[],lens:{m:x.m,i:x.i,f:x.f,a:x.a,l:x.l},ann:x.ann,k:x.k,anchor:true}});
  list.forEach(u=>{u.span=spanOf(u.ln)});
  if(list.length&&list[0].span.length)list.sort((a,b)=>a.span[0]-b.span[0]);
  return UNITS[pid]=list;
}
const unitById=(pid,id)=>unitsOf(pid).find(u=>u.id===id);
function unitFor(pid,n){const L=unitsOf(pid).filter(u=>u.span.includes(n));if(!L.length)return null;return L.sort((a,b)=>a.span.length-b.span.length)[0]}
const turnsOf=p=>p.page&&p.page.turn?p.page.turn.turns:(p.turn&&p.turn.line?[{line:p.turn.line,label:p.turn.label}]:[]);

/* ---------- Recall: hidden words and covered answers ---------- */
const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const gapBtn=w=>`<button type="button" class="gap" data-act="gapRev" aria-label="Hidden word: tap to reveal">${esc(w)}</button>`;
function gapText(q,k){
  if(!S.recall||!k)return esc(q);
  const re=new RegExp("(^|[^A-Za-z’'])("+escRe(k)+")(?=[^A-Za-z’']|$)","i");const m=q.match(re);
  if(!m)return esc(q);const at=m.index+m[1].length;
  return esc(q.slice(0,at))+gapBtn(m[2])+esc(q.slice(at+m[2].length));
}
const gapQ=(q,k)=>gapText(q,k).replace(/ \/ /g,"<br>");
const cover=(html,label)=>S.recall?`<span class="cover-w"><button type="button" class="cover" data-act="coverRev">${esc(label||"Tap to reveal")}</button><span class="cover-x" hidden>${html}</span></span>`:html;
ACT.gapRev=b=>{b.classList.toggle("shown");b.setAttribute("aria-label",b.classList.contains("shown")?"Revealed word":"Hidden word: tap to reveal")};
ACT.coverRev=b=>{const x=b.nextElementSibling;if(x){x.hidden=false;x.classList.add("rev")}b.remove()};
ACT.setRecall=()=>{S.recall=!S.recall;applySettings();rerender();toast(S.recall?"Recall is on: key words hidden":"Recall is off")};
function recallGaps(p,opt){const g={};if(!S.recall||opt.cold||UN(p.id))return g;
  const L=allLines(p);unitsOf(p.id).forEach(u=>{if(!u.k)return;const n=u.span.find(n=>new RegExp("(^|[^A-Za-z’'])"+escRe(u.k)+"($|[^A-Za-z’'])","i").test(L[n-1]||""));if(n&&!g[n])g[n]=u.k});return g}

/* ---------- poem text ---------- */
/* a gloss key matches its word whatever the case (‘Coty’, ‘Connie’) */
const glKey=(gl,k)=>gl[k]?k:(Object.keys(gl).find(x=>x.toLowerCase().replace(/'/g,"’")===k)||"");
function wordsHTML(line,gl,on,pset,gapW){
  let gapped=false;
  return line.split(/([A-Za-z’'\-]+)/).map(tok=>{
    if(!tok||!/^[A-Za-z’'\-]+$/.test(tok))return esc(tok);
    const k=tok.toLowerCase().replace(/'/g,"’");
    if(gapW&&!gapped&&k===gapW.toLowerCase()){gapped=true;return gapBtn(tok)}
    const gk=on?glKey(gl,k):"";
    let h=gk?`<button type="button" class="vw" data-act="word" data-w="${esc(gk)}" aria-expanded="false">${esc(tok)}</button>`:esc(tok);
    if(pset&&pset.has(k))h=`<mark class="ptw">${h}</mark>`;
    return h}).join("");
}
function stressHTML(s){return esc(s).replace(/\[([^\]]+)\]/g,"<b>$1</b>")}
const lineHasPat=(line,pset)=>!!pset&&line.split(/[^A-Za-z’'\-]+/).some(w=>pset.has(w.toLowerCase().replace(/'/g,"’")));
const patOf=p=>{const st=ptState(p.id);if(!st.pat||!PATTERNS[p.id])return null;const k=V.pat[p.id]||PATTERNS[p.id][0].k;return PATTERNS[p.id].find(x=>x.k===k)||PATTERNS[p.id][0]};
function poemHTML(p,opt){
  opt=opt||{};const t=textOf(p);if(!t)return"";
  const st=ptState(p.id);const gl=t.glossary||{};const hit=V.hit[p.id]||[];
  const turnAt={};turnsOf(p).forEach(x=>turnAt[x.line]=x.label);
  const fs=V.focus[p.id]||0;let n=0;
  const pat=patOf(p),pset=pat?new Set(pat.w):null;
  const annOn=st.ann&&(!opt.cold||opt.study||(opt.unlock||0)>=6);
  const annAt={};if(annOn)unitsOf(p.id).forEach(u=>{if(u.ann&&u.span.length&&!annAt[u.span[0]])annAt[u.span[0]]=u.ann});
  const gapAt=recallGaps(p,opt);
  const cls=["poem",st.gloss&&t.gloss&&!opt.cold?"gl":"",st.rhyme?"rh":"",st.tense&&t.tense?"tn":"",st.stress&&t.stress?"st":"",annOn?"an":"",pat?"pt-on":""].join(" ");
  return `<div class="${cls}" id="poem-${p.id}"${pat?` style="--pc:var(--${pat.c})"`:""}>`+t.stanzas.map((lines,si)=>`<div class="stz" data-s="${si}"${st.focus&&si!==fs?" hidden":""}><span class="stn" aria-hidden="true">${["i","ii","iii","iv","v","vi","vii","viii"][si]||si+1}</span>`+lines.map((ln,li)=>{n++;
    const kept=isKept(p.id,ln);const r=t.rhyme&&t.rhyme.length===lines.length?t.rhyme[li]:"";const te=t.tense?t.tense[n-1]:"";
    return `<div class="ln${kept?" kept":""}${hit.includes(n)?" hit":""}${turnAt[n]?" turnl":""}${pset&&lineHasPat(ln,pset)?" pl":""}" id="L-${p.id}-${n}" data-n="${n}"${turnAt[n]?` data-turn="${esc(turnAt[n])}"`:""}>
      <span class="no${n%5===0?" five":""}" aria-hidden="true">${n}</span>
      <span class="tx">${wordsHTML(ln,gl,st.words&&!opt.cold,pset,gapAt[n])}</span>${t.stress?`<span class="sx" aria-hidden="true">${stressHTML(t.stress[n-1]||ln)}</span>`:""}
      <span class="rh" aria-hidden="true">${r}</span><span class="tn" data-t="${te}" aria-hidden="true">${{P:"past",N:"now",F:"next"}[te]?te:""}</span>
      <button type="button" class="exl" data-act="explode" data-p="${p.id}" data-l="${n}" aria-label="Explode line ${n}" title="Explode this line">${IC.burst}</button>
      <button type="button" class="keep" data-act="keep" data-p="${p.id}" data-q="${esc(ln)}" data-l="${n}" aria-pressed="${kept}" aria-label="Keep line ${n}" title="Keep this line">${kept?IC.kept:IC.keep}</button>
      ${t.gloss?`<span class="gl">${esc(t.gloss[n-1]||"")}</span>`:""}${annAt[n]?`<span class="an" aria-label="Note"><i>${esc(annAt[n])}</i></span>`:""}${st.marg&&!opt.cold?mgAt(p,n):""}
    </div>`}).join("")+`</div>`).join("")+`</div>`;
}
function poemCard(p,opt){
  opt=opt||{};const t=textOf(p);
  if(!t)return `<div class="pend"><b>Text to come</b>The poem’s text has not been added yet. Everything else on this page works from the notes.</div>`;
  if(p.rights==="pending")return `<div class="pend"><b>Permission pending</b>This poem’s text will appear here once permission to reproduce it is confirmed. The notes and tools below still work.</div>`;
  const st=ptState(p.id);const un=opt.unlock||0;
  const tg=(k,l,d,title)=>`<button type="button" class="tog" data-act="pt" data-p="${p.id}" data-k="${k}" aria-pressed="${!!st[k]}"${d?` data-d="${d}"`:""} title="${esc(title)}">${l}</button>`;
  const hear=`<button type="button" class="tog" data-act="hear" data-k="poem" data-p="${p.id}" title="Read the poem aloud">${IC.hear} Hear it</button>`;
  const canPat=!!PATTERNS[p.id]&&(!opt.cold||opt.study||un>=5),canAnn=unitsOf(p.id).some(u=>u.ann)&&(!opt.cold||opt.study||un>=6);
  const tools=opt.cold?tg("focus","One stanza",0,"Show one stanza at a time")+(canAnn?tg("ann","Notes",0,"Short notes beside the key lines"):"")+(canPat?tg("pat","Patterns",0,"Trace a pattern of words through the poem"):"")+hear:
   (t.gloss?tg("gloss","Plain English",0,"A plain-English version beside each line"):"")+tg("words","Words",0,"Dotted words have short definitions")+(canAnn?tg("ann","Notes",0,"Short notes beside the key lines"):"")+(MARGINS[p.id]?tg("marg","Margins",0,"Two earlier readers disagree in the margins. Whose side are you on?"):"")+(canPat?tg("pat","Patterns",2,"Trace a pattern of words through the poem"):"")+(t.rhyme?tg("rhyme","Rhyme",2,"Rhyme letters in the margin"):"")+(t.tense?tg("tense","Time",2,"Past, now or imagined future, line by line"):"")+(t.stress?tg("stress","Stresses",3,"One natural reading of the stressed syllables"):"")+tg("focus","One stanza",0,"Show one stanza at a time")+hear;
  const nst=t.stanzas.length,fs=V.focus[p.id]||0;const pat=patOf(p);
  const pats=pat&&(canPat)?`<div class="patrow" role="group" aria-label="Choose a pattern">${PATTERNS[p.id].map(x=>`<button type="button" class="chip pchip" data-act="pickPat" data-p="${p.id}" data-v="${x.k}" aria-pressed="${x.k===pat.k}" style="--pc:var(--${x.c})"><i aria-hidden="true"></i>${esc(x.name)}</button>`).join("")}</div><p class="patnote" style="--pc:var(--${pat.c})">${esc(pat.note)}</p>`:"";
  return `<div class="pcard${EMB[p.id]&&!opt.cold?" has-emb":""}">${EMB[p.id]&&!opt.cold?`<span class="pc-emb">${emb(p.id)}</span>`:""}
    <div class="ptools" role="group" aria-label="Poem tools">${tools}</div>${pats}
    <div class="defbar" id="def-${p.id}" aria-live="polite">${opt.cold?`<span class="note">Tap ${IC.burst} beside a line to explode it.</span>`:`<span class="note">Tap a dotted word for its meaning. ${IC.burst} explodes a line; ☞ keeps it.</span>`}</div>
    ${poemHTML(p,opt)}
    ${st.focus?`<div class="focusnav"><button type="button" class="btn sm" data-act="focusStep" data-p="${p.id}" data-d="-1" ${fs===0?"disabled":""}>Previous stanza</button><span class="mono">Stanza ${fs+1} of ${nst}</span><button type="button" class="btn sm" data-act="focusStep" data-p="${p.id}" data-d="1" ${fs>=nst-1?"disabled":""}>Next stanza</button></div>`:""}
    ${st.tense&&t.tense&&!opt.cold?`<p class="note" style="margin-top:8px">Time markers: P past · N now · F imagined future. Turning lines are labelled.</p>`:""}
    ${st.stress&&t.stress&&!opt.cold?`<p class="note" style="margin-top:8px">Stresses show one natural reading, not the only one: mostly two beats a line.</p>`:""}
    ${t.source&&!opt.cold?`<p class="psrc">${esc(t.source)}</p>`:""}
  </div>`;
}
ACT.pickPat=b=>{V.pat[b.dataset.p]=b.dataset.v;rerender()};

/* ---------- the silhouette: the poem's shape on the page ---------- */
function silSVG(p,o){
  o=o||{};const L=allLines(p);if(!L.length)return"";const t=textOf(p);
  const W=340,x0=30,room=W-x0-96,max=Math.max(...L.map(l=>l.length));
  const pat=patOf(p),pset=pat?new Set(pat.w):null;const turns=turnsOf(p).map(x=>x.line);const hit=V.hit[p.id]||[];
  let y=10,n=0;const Y={},X={};let bars="",nums="";
  t.stanzas.forEach((s,si)=>{s.forEach(l=>{n++;Y[n]=y;X[n]=x0+room*(l.length/max);
    const c=hit.includes(n)?"hi":turns.includes(n)?"tu":(pset&&lineHasPat(l,pset)?"pa":"");
    bars+=`<rect class="bar ${c}" x="${x0}" y="${y}" width="${(X[n]-x0).toFixed(1)}" height="5" rx="1.2" data-act="silLine" data-p="${p.id}" data-n="${n}"><title>${n}: ${esc(l)}</title></rect>`;
    if(n%5===0||n===1)nums+=`<text class="sn" x="${x0-6}" y="${y+5}" text-anchor="end">${n}</text>`;
    y+=9});y+=9});
  const H=y+4,xm=Math.max(...Object.values(X));
  const echoes=(ECHOES[p.id]||[]).map(([a,b,lab],i)=>{const ya=Y[a]+2.5,yb=Y[b]+2.5,xa=X[a]+5,xb=X[b]+5,dx=xm+18+i*9+Math.abs(b-a)*1.1;
    return `<path class="echo" d="M${xa.toFixed(1)} ${ya}C${dx.toFixed(1)} ${ya} ${dx.toFixed(1)} ${yb} ${xb.toFixed(1)} ${yb}"/><circle class="ed" cx="${xa.toFixed(1)}" cy="${ya}" r="1.8"/><circle class="ed" cx="${xb.toFixed(1)}" cy="${yb}" r="1.8"/><text class="el" x="${(dx-2).toFixed(1)}" y="${((ya+yb)/2+3).toFixed(1)}">${esc(lab)}</text>`}).join("");
  const tmark=turns.map(l=>Y[l]!==undefined?`<text class="tm" x="${x0-17}" y="${Y[l]+5.5}" text-anchor="end">☞</text>`:"").join("");
  return `<figure class="sil" style="margin:0${pat?`;--pc:var(--${pat.c})`:""}"><svg viewBox="0 0 ${W+40} ${H}" role="img" aria-label="The shape of the poem: each bar is a line, drawn to its length. Threads join lines that echo each other.${(ECHOES[p.id]||[]).map(e=>" Line "+e[0]+" echoes line "+e[1]+": "+e[2]+".").join("")}">${nums}${tmark}${bars}${echoes}</svg>
    <figcaption><span><i class="k tu"></i>turn</span><span><i class="k ec"></i>echo</span>${pat?`<span><i class="k pa"></i>${esc(pat.name.toLowerCase())}</span>`:""}<span class="note">Tap a bar to find the line.</span></figcaption></figure>`;
}
ACT.silLine=b=>{const id=b.dataset.p,n=+b.dataset.n;V.hit[id]=[n];const st=ptState(id);if(st.focus){V.focus[id]=stzOf(ANY(id),n)}rerender();const el=document.getElementById(`L-${id}-${n}`);if(el)el.scrollIntoView({block:"center",behavior:S.calm?"auto":"smooth"})};

/* ---------- who speaks to whom ---------- */
function voiceSVG(pid){
  const D=VOICE_D[pid];if(!D)return"";
  const ring=(x,y,r)=>`<path d="M${x-r} ${y}C${x-r} ${y-r*1.05} ${x+r*1.1} ${y-r} ${x+r} ${y+2}C${x+r*.95} ${y+r} ${x-r*.9} ${y+r*1.05} ${x-r+2} ${y-3}"/>`;
  const lab=(x,y,r,[a,b])=>`<text class="vh" x="${x}" y="${y+8}" text-anchor="middle">${esc(a)}</text><text class="vs" x="${x}" y="${y+r+18}" text-anchor="middle">${esc(b)}</text>`;
  return `<figure class="voice" style="margin:0"><svg viewBox="0 0 600 214" role="img" aria-label="Who speaks to whom: ${esc(D.I[0])}, ${esc(D.I[1])}, speaks to ${esc(D.you[0])}, ${esc(D.you[1])}. Also present: ${esc(D.they[0])}, ${esc(D.they[1])}.">
    <g filter="url(#cp-crayon)"><g class="vn b">${ring(110,112,36)}</g><g class="vn r">${ring(490,112,36)}</g><g class="vn t">${ring(300,40,28)}</g>
    <path class="va" d="M150 132C236 182 364 182 450 132"/><path class="va" d="M440 126l11 6-12 5"/>
    <path class="va d" d="M330 50C380 62 420 78 458 92"/><path class="va d" d="M270 50C220 62 180 78 142 92"/></g>
    ${lab(110,112,36,D.I)}${lab(490,112,36,D.you)}${lab(300,40,28,D.they)}
    <text class="vl" x="300" y="200" text-anchor="middle">${esc(D.a)}</text><text class="vl" x="392" y="58">${esc(D.b)}</text><text class="vl" x="208" y="58" text-anchor="end">${esc(D.c)}</text></svg></figure>`;
}
/* ---------- reading downwards: the Method as depth ---------- */
function depthSVG(){
  const P=[[122,44],[232,56],[348,98],[462,122],[576,146],[692,176]];
  const path="M"+P.map(([x,y])=>x+" "+y).join(" L");
  const st=(m,x,y,lx,ly,an)=>`<g class="st" data-act="jumpStep" data-n="${m.n}" role="button" tabindex="0" aria-label="Step ${m.n}: ${esc(m.t)}"><circle cx="${x}" cy="${y}" r="17"/><text class="sn" x="${x}" y="${y+6}" text-anchor="middle">${m.n}</text><text class="sl" x="${lx}" y="${ly}" text-anchor="${an}">${esc(m.t)}</text></g>`;
  /* on a phone the same six steps go straight down, with the names beside them at a size you can read */
  const T=[[28,30],[42,78],[62,140],[82,188],[102,236],[122,290]];
  const tall=`<svg class="dt" viewBox="0 0 340 322" role="group" aria-label="The Method read downwards, step by step"><rect class="dz" x="0" y="108" width="340" height="214"/><rect class="dz2" x="0" y="262" width="340" height="60"/><path class="wv" d="M0 108C28 102 44 114 72 108S118 102 144 108 190 114 216 108 262 102 288 108 322 113 340 108"/>
    <text class="zl" x="334" y="16" text-anchor="end">Surface</text><text class="zl" x="334" y="132" text-anchor="end">Depth</text><text class="zl" x="334" y="314" text-anchor="end">Method</text><path class="pl" d="M${T.map(p=>p.join(" ")).join(" L")}"/>${METHOD.map((m,i)=>st(m,T[i][0],T[i][1],T[i][0]+27,T[i][1]+7,"start")).join("")}</svg>`;
  return `<figure class="depth" style="margin:0">${tall}<svg class="dw" viewBox="0 0 780 214" role="group" aria-label="The Method read downwards: steps 1 and 2 at the surface, steps 3 to 5 in depth, step 6, naming methods, at the bottom.">
    <rect class="dz" x="0" y="66" width="780" height="148"/><rect class="dz2" x="0" y="160" width="780" height="54"/>
    <path class="wv" d="M0 66C40 60 70 72 110 66S180 60 220 66 290 72 330 66 400 60 440 66 510 72 550 66 620 60 660 66 730 72 780 66"/>
    <text class="zl" x="8" y="20">Surface</text><text class="zl" x="8" y="92">Depth</text><text class="zl" x="8" y="204">Method</text>
    <path class="pl" d="${path}"/>
    ${METHOD.map((m,i)=>{const [x,y]=P[i];return st(m,x,y,x,y<90?y-24:y+32,"middle")}).join("")}
  </svg><figcaption class="note">Read downwards. Name a method only when you reach the bottom: meaning first.</figcaption></figure>`;
}
ACT.jumpStep=b=>{if($("#main .msl")){ACT.mStep({dataset:{v:b.dataset.n},closest:()=>null});return}const el=document.getElementById("ms-"+b.dataset.n);if(el){el.scrollIntoView({behavior:S.calm?"auto":"smooth",block:"center"});el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1400)}};

/* ---------- two threads: the shape of a comparison ---------- */
function threadsSVG(){
  const wav=(x1,x2,y,ph,a)=>{let d="";for(let x=x1;x<=x2;x+=6){d+=(d?" L":"M")+x+" "+(y+Math.sin(((x-x1)/200)*Math.PI*2+ph)*a).toFixed(1)}return d};
  const s=S.show;
  return `<figure class="thr" style="margin:0"><svg viewBox="0 0 640 180" role="img" class="thr-s" aria-label="Two ways to shape a comparison. Linked blocks: poem A, then poem B, then both together. Integrated: both poems braided through every paragraph.">
   <g class="row${s===3?" dim":""}"><text class="tl" x="24" y="18">Linked blocks</text>
    <g filter="url(#cp-crayon)"><path class="r" d="M24 46C90 42 160 50 230 46"/><path class="b" d="M280 46C340 42 400 50 456 46"/><path class="r" d="${wav(486,616,46,0,7)}"/><path class="b" d="${wav(486,616,46,Math.PI,7)}"/></g>
    <circle class="kn" cx="255" cy="46" r="4"/><circle class="kn" cx="471" cy="46" r="4"/>
    <text class="lb" x="127" y="72" text-anchor="middle">Poem A</text><text class="lb" x="255" y="72" text-anchor="middle">Similarly,</text><text class="lb" x="368" y="72" text-anchor="middle">Poem B</text><text class="lb" x="551" y="72" text-anchor="middle">Both together</text></g>
   <g class="row${s===1?" dim":""}"><text class="tl" x="24" y="110">Integrated</text>
    <g filter="url(#cp-crayon)"><path class="r" d="${wav(24,616,140,0,10)}"/><path class="b" d="${wav(24,616,140,Math.PI,10)}"/></g>
    ${[1,2,3].map(i=>`<text class="lb" x="${(24+(i-.5)*197).toFixed(0)}" y="172" text-anchor="middle">Idea ${i}: both poems</text>`).join("")}</g>
  </svg><figcaption class="note">${s===1?"Linked blocks are fine for a 4: there is no compulsory alternating formula.":s===2?"The same argument either way; integrated keeps both poems in every move.":"Integrated: let each paragraph be one comparative idea, both poems inside it."}</figcaption></figure>`;
}
/* ---------- the fifteen on two threads: the title page's way into any poem ----------
   Three lines of five. The rose and cornflower threads run through each line and open into an eye around every emblem.
   The threads are one stretched SVG per line (viewBox 500 x 100, strokes kept even); the emblems are ordinary buttons over it.
   A poem marked as studied has its eye coloured in. */
function threadRow(k,ps){
  const wav=s=>{let d="";for(let x=0;x<=500;x+=10){const j=Math.sin(x*.043+k*2+s)*2.2;d+=(d?" L":"M")+x+" "+(46+s*Math.sin(x/100*Math.PI)*40+j).toFixed(1)}return d};
  const eye=i=>{let u="",l="";for(let t=0;t<=10;t++){const x=i*100+t*10,y=Math.sin(t/10*Math.PI)*40;u+=(t?" L":"M")+x+" "+(46-y).toFixed(1);l=" L"+x+" "+(46+y).toFixed(1)+l}return `<path class="eye" d="${u}${l}Z"/>`};
  return `<svg class="f15-th" viewBox="0 0 500 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">${ps.map((p,i)=>U.studied[p.id]?eye(i):"").join("")}<path class="r" pathLength="1" d="${wav(1)}"/><path class="b" pathLength="1" d="${wav(-1)}"/></svg>`}
function fifteenHTML(){
  return `<nav class="f15" aria-label="The fifteen poems"><p class="f15-h">The fifteen poems</p>${[0,1,2].map(k=>{const ps=POEMS.slice(k*5,k*5+5);
    return `<div class="f15-r" style="--k:${k}">${threadRow(k,ps)}${ps.map(p=>`<button type="button" class="f15-p" data-go="poem.${p.id}" title="${esc(p.title)}, ${esc(p.poet)}" aria-label="${esc(p.title)}, ${esc(p.poet)}${U.studied[p.id]?", studied":""}">${emb(p.id)}<span>${esc(p.short||p.title)}</span></button>`).join("")}</div>`}).join("")}</nav>`}

/* ---------- same and different: a pair drawn as two circles ---------- */
function vennHTML(A,B,shared,left,right){
  return `<div class="venn" role="group" aria-label="${esc(A.title)} and ${esc(B.title)} compared"><svg viewBox="0 0 600 250" aria-hidden="true"><g filter="url(#cp-crayon)"><ellipse class="b" cx="222" cy="125" rx="196" ry="114"/><ellipse class="r" cx="378" cy="125" rx="196" ry="114"/></g></svg>
   <div class="vt vl">${emb(A.id,"v-emb")}<b>${esc(A.title)}</b><span>${esc(left)}</span>${vq(A)}</div><div class="vt vm"><span class="mono">Both</span><span>${esc(shared)}</span></div><div class="vt vr">${emb(B.id,"v-emb")}<b>${esc(B.title)}</b><span>${esc(right)}</span>${vq(B)}</div></div>`;
}
/* one line to use from each poem, shown where the circles are drawn large */
function vq(p){const a=(p.anchors||[])[0];return a?`<i class="v-q">“${esc(a[0])}”</i>`:""}
function pairVenn(a,b){const A=POEM(a),B=POEM(b);const info=pairInfo(a,b)||routeInfo(a,b);
  if(info){let [l,r]=info.diff.split(/\s*↔\s*/);if(info.a!==a)[l,r]=[r,l];return vennHTML(A,B,info.idea,l||A.idea,r||B.idea)}
  const sh=A.heads.filter(k=>B.heads.includes(k)).map(k=>HEAD(k).name.toLowerCase());return vennHTML(A,B,sh.length?sh.join(" and "):"love and relationships",A.idea,B.idea)}

/* ---------- explode ---------- */
function exLevel(){return V.exLvl||({1:"guided",2:"icons"}[S.show]||"alone")}
let exRO=null;
function openUnit(pid,id){
  const p=ANY(pid),u=unitById(pid,id);if(!u||!p)return;
  const seq=unitsOf(pid),i=seq.indexOf(u);const un=!!UN(pid);const coldish=ROUTE.v==="cold"||!!V.cold[pid];
  const hide=coldish&&(V.hideTitle||!!V.cold[pid]);
  const lab=u.l?((/[–,-]/.test(u.l)?"Lines ":"Line ")+u.l):"";
  openExplode({key:pid+"."+u.id,q:u.q,lines:lab,where:hide?"Unseen poem":"‘"+p.title+"’ · "+p.poet,lens:u.lens,p:pid,para:u.para||"",note:u.note,unseen:un||coldish,
    nav:{pid,i,n:seq.length,prev:seq[i-1]?seq[i-1].id:"",next:seq[i+1]?seq[i+1].id:""},ln:u.span,u});
}
/* a reader's pencil on the quotation: the word to look at is ringed, with a note in the margin. The pencil helps less as the
   help fades: Guided gives the note, Icons only asks about the word, Alone leaves the page clean. */
function exRing(o,lvl){const q=esc(o.q),k=o.u&&o.u.k?esc(o.u.k):"",br=s=>s.replace(/ \/ /g,"<br>");const i=k&&lvl!=="alone"?q.indexOf(k):-1;
  if(i<0||k.includes(" / "))return br(q);
  return br(q.slice(0,i))+`<span class="ex-ring">${k}<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M12 9C34 -1 82 0 95 15C104 30 70 39 42 38C14 37 -2 28 4 16C9 7 30 3 58 4"/></svg></span>`+br(q.slice(i+k.length))}
function exPencil(o,lvl){const u=o.u;if(!u||!u.k||lvl==="alone")return "";
  return `<p class="ex-pencil">${lvl==="guided"&&u.ann&&!u.ann.startsWith((u.methods||[])[0]||" ")?esc(u.ann):`why ‘${esc(u.k)}’, and not another word?`}</p>`}
function openExplode(o){
  const lvl=exLevel(),key=o.key,d=$("#dlg");
  const lensBox=([k,name,q,st])=>{const model=o.lens&&o.lens[k];const qq=(k==="l"&&o.unseen)?"How does it connect to the rest of the poem? (No context in Section C.)":q;
    return `<div class="lens" data-l="${k}"><div class="lens-top"><span class="lico" title="${name}">${IC[k]}</span><span class="lname">${name}</span>${o.unseen?"":`<span class="lao">${({m:["AO1","AO2"],i:["AO2"],f:["AO1","AO2"],a:["AO2","AO1"],l:["AO1","AO3"]}[k]||[]).map(x=>`<span class="ao-t">${x}</span>`).join("")}</span>`}</div>
      <p class="lq">${esc(qq)}</p><p class="lst">${esc(st)}</p>${ta("ex."+key+"."+k,"Your note",2,name)}
      ${model?`<button type="button" class="showm" data-act="showModel" data-lab="Compare with a model note" aria-expanded="false">Compare with a model note</button><p class="lmodel" hidden>${esc(model)}</p>`:""}</div>`};
  const N=o.nav;const nav=N&&N.n>1?`<span class="ex-nav" role="group" aria-label="Move through the poem"><button type="button" class="btn sm" data-act="exStep" data-p="${N.pid}" data-u="${N.prev}"${N.prev?"":" disabled"} aria-label="Previous quotation">←</button><span class="mono">${N.i+1} / ${N.n}</span><button type="button" class="btn sm" data-act="exStep" data-p="${N.pid}" data-u="${N.next}"${N.next?"":" disabled"} aria-label="Next quotation">→</button></span>`:"";
  const sayQ=o.q.replace(/ \/ /g,", ");
  d.innerHTML=`<div class="dlg-top"><div><p class="kick">Explode the quotation</p><h2>Five ways in</h2><p class="note">${esc(o.where||"")}</p></div>
    <div class="row">${nav}<span class="seg" role="group" aria-label="How much help">${segBtns("exLvl",lvl,[["guided","Guided"],["icons","Icons"],["alone","Alone"]])}</span><button type="button" class="x" data-act="closeDlg">Close</button></div></div>
   <div class="explode" data-lvl="${lvl}"><svg class="threads" aria-hidden="true"></svg>
     <div class="ex-q"><blockquote>${exRing(o,lvl)}</blockquote>${exPencil(o,lvl)}<span class="mono">${esc(o.lines||"")}</span>${hearBtn(sayQ,"Hear the quotation")}</div>
     ${LENS.map(lensBox).join("")}
     <div class="solo" style="grid-area:s">${ta("ex."+key+".solo","Explode it your own way: meaning, imagery, feeling, aims, link.",6,"Your explosion")}
       ${o.lens?`<button type="button" class="showm" data-act="showModel" data-lab="Show the five model notes" style="--lc:var(--navy)">Show the five model notes</button><div class="lmodel" style="--lc:var(--navy)" hidden>${LENS.map(([k,n])=>o.lens[k]?`<p><b>${n}.</b> ${esc(o.lens[k])}</p>`:"").join("")}</div>`:""}</div>
   </div>
   <div class="ex-foot">
     <div class="row">${o.lens?`<button type="button" class="btn sm pri" data-act="allLens" aria-pressed="false">Show all five model notes</button>`:""}${o.p?keepBtn(o.p,o.q,(o.lines||"").replace(/^Lines? /,"")):""}${o.ln&&o.ln.length&&document.getElementById(`L-${o.p}-${o.ln[0]}`)?`<button type="button" class="btn sm" data-act="exShow" data-p="${o.p}" data-ln="${o.ln.join(",")}">Show on the poem</button>`:""}</div>
     <p class="note">Use the lenses that help; never force all five. Then let them dissolve into an argument.${N&&N.n>1?" Arrow keys move through the poem.":""}</p>
     ${o.note?`<details class="more"><summary>One reader’s note</summary><p>${esc(o.note)}</p></details>`:""}
     ${o.para?`<details class="more" data-d="2"><summary>From explosion to paragraph</summary><p>${esc(o.para)}</p></details>`:""}
   </div>${exBeyond(o)}`;
  if(!d.open){try{d.showModal()}catch(e){d.setAttribute("open","")}}
  d.scrollTop=0;
  requestAnimationFrame(drawThreads);
  try{if(exRO)exRO.disconnect();exRO=new ResizeObserver(()=>drawThreads());exRO.observe($("#dlg .explode"))}catch(e){}
}
/* ---------- beyond the lenses: what the quotation is FOR (as Hereafter's explosions go past the method) ----------
   It helps prove (arg) · the lines it sets up or pays off (read from the Link lens) · the method named ·
   Into writing (into) · at Stretch, two rival readings (rv), one word to zoom on (k) and a question to argue (st). */
function exChain(pid,u){
  const t=(u.lens&&u.lens.l)||"",seen=new Set(),out=[];
  for(const m of t.matchAll(/\((?:l{1,2}\.\s*|lines?\s*)?(\d+)(?:\s*[–-]\s*\d+)?\)|\blines?\s+(\d+)/g)){const n=+(m[1]||m[2]);const v=unitFor(pid,n);
    if(v&&v.id!==u.id&&!seen.has(v.id)&&!(u.span||[]).includes(n)){seen.add(v.id);out.push(v)}}
  const at=(u.span||[])[0]||0;return {before:out.filter(v=>v.span[0]<at),after:out.filter(v=>v.span[0]>at)}}
const aoTag=k=>`<span class="lvl">${k}</span>`;
const exTerm=m=>{const k=String(m).toLowerCase();return TERMS.find(t=>t.t.toLowerCase()===k)||TERMS.find(t=>k.indexOf(t.t.toLowerCase())===0&&t.t.length>3)};
function exBeyond(o){
  const u=o.u;if(!u||!(u.arg||u.into||u.rv||u.st||(u.methods||[]).length))return "";
  const pid=o.p,un=!!UN(pid),P=POEM(pid),C=exChain(pid,u);
  const lk=v=>`<button type="button" class="xb-lk" data-act="exStep" data-p="${pid}" data-u="${v.id}"><span class="mono">${v.l?((/[–,-]/.test(v.l)?"Lines ":"Line ")+esc(v.l)):""}</span>‘${esc(v.q.replace(/ \/ /g," / ").slice(0,70))}${v.q.length>70?"…":""}’</button>`;
  const chain=C.before.length||C.after.length?`<div class="xb-chain">${C.before.length?`<div><p class="mono">Earlier · it is set up</p>${C.before.map(lk).join("")}</div>`:""}<div class="xb-here"><p class="mono">Here${o.lines?" · "+esc(o.lines):""}</p><p>‘${esc(u.q.replace(/ \/ /g," / ").slice(0,80))}${u.q.length>80?"…":""}’</p></div>${C.after.length?`<div><p class="mono">Later · it pays off</p>${C.after.map(lk).join("")}</div>`:""}</div>`:"";
  const terms=(u.methods||[]).map(m=>({m,t:exTerm(m)}));
  const named=terms.length?`<div class="xb-box" data-d="2"><p class="lab">Name the method ${aoTag("AO2")}</p><ul class="xb-terms">${terms.map(({m,t})=>`<li><b>${esc(m)}</b>${t?` ${esc(t.d)}`:""}</li>`).join("")}</ul><p class="note">Name it only to explain what it does here.</p></div>`:"";
  const pr=!un&&P&&P.page.pairs[0],PB=pr&&POEM(pr.id);
  const pair=PB?`<div class="xb-box" data-d="2"><p class="lab">Set it beside a partner</p><p><button type="button" class="xb-poem" data-go="poem.${PB.id}">${emb(PB.id,"sm")}‘${esc(PB.title)}’</button> ${esc(pr.sim)}</p>${pr.frame?`<p class="frame">${esc(pr.frame)}</p>`:""}</div>`:"";
  const st=(u.rv||u.st)?`<details class="xb-st" data-d="3"${S.show===3?" open":""}><summary><span class="lvl">Stretch</span> Two readings, and a question to argue</summary>
    ${u.rv?`<div class="xb-rv"><div><p class="mono">Reading A</p><p>${esc(u.rv.a)}</p></div><div><p class="mono">Reading B</p><p>${esc(u.rv.b)}</p></div></div><p class="note">Which has more evidence? The best answers choose one and still say what the other notices.</p>`:""}
    ${u.k?`<p class="xb-zoom"><span class="mono">Zoom</span> Write one sentence on the single word ‘${esc(u.k)}’. What would the line lose without it?</p>`:""}
    ${u.st?`<p class="xb-q"><span class="mono">Argue it</span>${esc(u.st)}</p>`:""}</details>`:"";
  return `<section class="xb" aria-label="Beyond the lenses"><p class="kick">Beyond the lenses · use it</p>
    ${u.arg?`<div class="xb-box xb-arg"><p class="lab">It helps prove ${aoTag("AO1")}</p><p class="xb-claim">${esc(u.arg)}</p></div>`:""}
    ${chain}${named}${pair}
    ${u.into?`<div class="xb-box"><button type="button" class="xb-rev" data-act="showModel" data-lab="Into writing: compare with a model" aria-expanded="false"><span class="mono">Into writing</span>Turn your notes into two or three sentences first. Then tap to compare with a model.</button><div class="xb-into" hidden><p class="lab">A model, not the answer</p><p>${esc(u.into)}</p></div></div>`:""}
    ${st}
    <p class="note">Never leave a quotation alone: say what it proves, then connect it to a moment before or after${un?"":", or to its partner poem"}.</p></section>`}
function drawThreads(){
  const ex=$("#dlg .explode");if(!ex)return;const sv=$(".threads",ex);if(!sv)return;
  const cols=getComputedStyle(ex).gridTemplateColumns.split(" ").filter(Boolean).length;
  if(cols<3||ex.dataset.lvl==="alone"){sv.innerHTML="";return}
  const R0=ex.getBoundingClientRect(),q=$(".ex-q",ex).getBoundingClientRect();
  sv.setAttribute("viewBox",`0 0 ${R0.width.toFixed(0)} ${R0.height.toFixed(0)}`);
  const qx=q.left-R0.left,qy=q.top-R0.top;let out="";
  $$(".lens",ex).forEach((L,i)=>{const r=L.getBoundingClientRect();if(!r.width)return;const k=L.dataset.l;
    const lx=r.left-R0.left,ly=r.top-R0.top;let x,y,sx,sy;
    if(k==="l"){x=lx+r.width/2;y=ly;sx=qx+q.width/2;sy=qy+q.height}
    else{const left=lx+r.width/2<qx+q.width/2;x=left?lx+r.width:lx;y=ly+Math.min(r.height/2,46);sx=left?qx:qx+q.width;sy=qy+q.height*(y<qy+q.height/2?.3:.7)}
    const mx=(x+sx)/2,my=(y+sy)/2+30;
    out+=`<path d="M${sx.toFixed(1)} ${sy.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}" pathLength="1" style="stroke:var(--l-${k});animation-delay:${i*.08}s"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" style="fill:var(--l-${k})"/><circle cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="2.4" style="fill:var(--l-${k})"/>`});
  /* draw in once; later redraws (a model note opening, a level change) just move the threads */
  sv.classList.toggle("still",sv.dataset.drawn==="1");sv.innerHTML=out;sv.dataset.drawn="1";
}
ACT.exLvl=b=>{V.exLvl=b.dataset.v;const ex=$("#dlg .explode");ex.dataset.lvl=V.exLvl;$$('#dlg [data-act="exLvl"]').forEach(x=>x.setAttribute("aria-pressed",String(x===b)));requestAnimationFrame(drawThreads)};
ACT.showModel=b=>{const m=b.nextElementSibling;m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));b.textContent=m.hidden?(b.dataset.lab||"Compare with a model note"):"Hide";requestAnimationFrame(drawThreads)};
ACT.allLens=b=>{const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));b.textContent=on?"Hide the model notes":"Show all five model notes";
  $$("#dlg .lens .lmodel").forEach(m=>{m.hidden=!on;const s=m.previousElementSibling;if(s){s.textContent=on?"Hide":(s.dataset.lab||"Compare with a model note");s.setAttribute("aria-expanded",String(on))}});requestAnimationFrame(drawThreads)};
ACT.exStep=b=>{if(b.dataset.u)openUnit(b.dataset.p,b.dataset.u)};
ACT.exShow=b=>{$("#dlg").close();const id=b.dataset.p;V.hit[id]=b.dataset.ln.split(",").map(Number);const st=ptState(id);if(st.focus)V.focus[id]=stzOf(ANY(id),V.hit[id][0]);rerender();const el=document.getElementById(`L-${id}-${V.hit[id][0]}`);if(el)el.scrollIntoView({block:"center",behavior:S.calm?"auto":"smooth"})};
document.addEventListener("keydown",e=>{const d=$("#dlg");if(!d||!d.open||/input|textarea|select/i.test(document.activeElement.tagName))return;
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const bs=$$('#dlg [data-act="exStep"]');const t=e.key==="ArrowRight"?bs[1]:bs[0];if(t&&!t.disabled){e.preventDefault();ACT.exStep(t)}}});
const W9PARA="Byron presents secrecy as both the foundation of romantic intimacy and the cause of enduring emotional isolation. The parallel constructions ‘In secret we met’ and ‘In silence I grieve’ establish a direct relationship between the lovers’ concealed encounters and the speaker’s later suffering. The movement from the collective ‘we’ to the singular ‘I’ symbolises the destruction of their shared identity, while the contrast between the past-tense ‘met’ and the present-tense ‘grieve’ shows that the relationship has ended without emotional resolution. The concealment that once defined their intimacy now restricts the speaker’s ability to voice his loss.";
ACT.explode=b=>{
  const pid=b.dataset.p;const id=b.dataset.m||b.dataset.u;
  if(id&&unitById(pid,id)){openUnit(pid,id);return}
  if(b.dataset.a!==undefined&&unitById(pid,"a"+b.dataset.a)){openUnit(pid,"a"+b.dataset.a);return}
  const l=+b.dataset.l;if(l){const u=unitFor(pid,l);if(u){openUnit(pid,u.id);return}}
  const p=ANY(pid),st=p&&((p.text&&p.text.stanzas)||p.stanzas),ln=l&&Array.isArray(st)?st.flat()[l-1]:"";
  openExplode({key:pid+".L"+(b.dataset.l||"x"),q:b.dataset.q||ln||"",lines:b.dataset.l?"Line "+b.dataset.l:"",where:p?"‘"+p.title+"’":"",unseen:!!UN(pid)});
};

ACT.stepsBtn=stepsGo;

/* ---------- MCQ ---------- */
function mcqHTML(list,prefix){
  return `<div class="mcq">`+list.map((c,i)=>`<div class="mq" data-i="${i}"><p class="q">${i+1}. ${esc(c.q)}</p><div class="opts" role="group" aria-label="Answers">${c.order.map(j=>`<button type="button" class="opt" data-act="mcq" data-x="${prefix}" data-i="${i}" data-j="${j}">${esc(c.o[j])}</button>`).join("")}</div><p class="fb" aria-live="polite"></p></div>`).join("")+`</div>`;
}
const MCQ={};
ACT.mcq=b=>{const set=MCQ[b.dataset.x];const c=set[+b.dataset.i];const j=+b.dataset.j;const box=b.closest(".mq");
  $$(".opt",box).forEach(o=>{o.disabled=true;const jj=+o.dataset.j;if(jj===c.a)o.classList.add("right");else if(o===b)o.classList.add("wrong")});
  $(".fb",box).textContent=(j===c.a?"Yes. ":"Not quite. ")+(c.why||"");if(c.id)mark(c.id,j===c.a)};

