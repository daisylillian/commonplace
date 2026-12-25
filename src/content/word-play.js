/* ================= READING CLOSELY: FOUR EXERCISES =================
   WORD_ONE  #play.word   one word of a line has been taken out: which of the three is the poet's, and what does it do? [poem, line, the words, the poet's word, [two others], what it does]
   TURN_ALSO #play.turn   other places where a reader could say that the poem turns: [line, why]. The first choice is each poem's own `turn`
   ENDS      #play.ends   how many lines to show from the start and from the end, and what has changed between them
   SHADES    #play.shades four words from weakest to strongest, then which one fits a line (`a` counts from 0) */
const WORD_ONE=[
 ["wwtp",3,"Half broken-hearted","Half",["Both","Quite"],"‘Both’ would make them equal. ‘Half’ is careful: it may hint that only one of the two hearts was breaking."],
 ["wwtp",18,"A knell to mine ear;","knell",["bell","sting"],"A knell is the bell rung when somebody has died. ‘Bell’ would keep the sound and lose the funeral."],
 ["lp",13,"And the sunlight clasps the earth,","clasps",["warms","lights"],"‘Warms’ is what sunlight really does. ‘Clasps’ gives it arms, which is what the speaker needs if nature is going to argue for him."],
 ["lp",6,"All things by a law divine","law",["wish","plan"],"A wish can be refused. A ‘law’ has to be obeyed, so saying no to him starts to sound like breaking a rule."],
 ["porph",2,"The sullen wind was soon awake,","sullen",["bitter","noisy"],"‘Sullen’ is a word for a sulking person. Used of the wind, it may make us wonder whose mood this really is."],
 ["porph",40,"Three times her little throat around,","little",["slender","graceful"],"‘Slender’ would admire her. ‘Little’ makes her small and easy to hurt, and he says it almost fondly, which is more disturbing."],
 ["s29",4,"Except the straggling green which hides the wood.","straggling",["spreading","shining"],"‘Spreading’ sounds healthy. ‘Straggling’ sounds untidy and out of hand: she admits that her thoughts have grown over the real man."],
 ["s29",11,"Drop heavily down, – burst, shattered, everywhere!","shattered",["scattered","loosened"],"Leaves can be ‘scattered’ gently. ‘Shattered’ takes force and is a strange word for leaves, so we feel how much she wants the daydream gone."],
 ["nt",3,"And a few leaves lay on the starving sod;","starving",["frozen","empty"],"Ground can’t feel hunger, so the word may make us think of the two people standing on it, who aren’t getting what they need either."],
 ["nt",9,"The smile on your mouth was the deadest thing","deadest",["coldest","saddest"],"We often call a smile cold. ‘Deadest’ is stranger, because dead things don’t come in degrees, and it prepares for a smile only just alive enough to die."],
 ["lfy",3,"indoors to write to me, his knuckles singing","singing",["stinging","aching"],"Cold hands sting as they warm up, and we half hear ‘stinging’. ‘Singing’ keeps the feeling and makes it glad."],
 ["lfy",13,"pouring air and light into an envelope. So that","pouring",["putting","folding"],"Paper gets folded. ‘Pouring’ makes his letters generous and alive, as if the whole outdoors could run into an envelope."],
 ["fb",1,"Three Summers since I chose a maid,","chose",["met","loved"],"It takes two people to meet. ‘Chose’ needs only one: he picked, and he never says that she was asked."],
 ["fb",18,"We caught her, fetched her home at last","fetched",["brought","walked"],"You fetch a thing you have left behind, or an animal that has strayed. ‘Brought’ would be kinder, and he doesn’t notice the difference."],
 ["wa",5,"Wrenched from its orbit, go drifting away","Wrenched",["Slipped","Freed"],"‘Slipped’ would be an accident and ‘Freed’ a gift. ‘Wrenched’ is violent, and it hurts what is pulled away and what it is pulled away from."],
 ["wa",17,"Gnaws at my mind still. Perhaps it is roughly","Gnaws",["Tugs","Nags"],"A tug can be gentle and can stop. ‘Gnaws’ has teeth in it: after eighteen years the memory is still wearing him away."],
 ["er",1,"They are waiting for me somewhere beyond Eden Rock:","waiting",["looking","calling"],"‘Looking’ would mean that they had lost him. ‘Waiting’ is patient and sure: they know that he will come, and nobody is in a hurry."],
 ["er",13,"The sky whitens as if lit by three suns.","whitens",["brightens","clears"],"‘Brightens’ could happen on any good afternoon. ‘Whitens’ drains the colour, so the picnic begins to look like a vision."],
 ["fol",2,"His shoulders globed like a full sail strung","globed",["curved","swelled"],"To a small boy, his father’s back can look as big as the world. ‘Curved’ would give us the shape and miss the size."],
 ["fol",14,"Fell sometimes on the polished sod;","polished",["muddy","broken"],"‘Muddy’ would blame the field. ‘Polished’ praises the ploughing: the earth is so well turned that it shines, even as the boy falls on it."],
 ["mad",9,"I space-walk through the empty bedrooms, climb","space-walk",["wander","hurry"],"He could ‘wander’ without anybody. An astronaut on a space-walk is still joined to the ship by a line, as he is joined to his mother by the tape."],
 ["mad",12,"two floors below your fingertips still pinch","pinch",["hold","touch"],"‘Hold’ would be firm. A ‘pinch’ is the smallest grip there is, so she is only just holding on, and it might hurt."],
 ["bywm",4,"each other, or your knees, and shriek at the pavement.","shriek",["smile","laugh"],"‘Laugh’ would be polite. ‘Shriek’ is loud and doesn’t care who hears: this is a girl, and nobody’s mother yet."],
 ["bywm",13,"and now your ghost clatters toward me over George Square","clatters",["floats","drifts"],"Ghosts are supposed to float. This one is wearing high heels, and ‘clatters’ makes her noisy, solid and very much alive."],
 ["ws",5,"gulping for breath at our feet","gulping",["gasping","aching"],"‘Gasping’ is close. ‘Gulping’ adds water: the ground has swallowed more than it can take, which may be how the couple feel."],
 ["ws",10,"they halved themselves in the dark water,","halved",["dipped","hid"],"‘Dipped’ would describe the movement. ‘Halved’ turns each swan into half of something, just as we are thinking about a couple."],
 ["ss",46,"vee cum down whispering stairs","whispering",["creaking","narrow"],"Stairs creak. ‘Whispering’ makes them keep the couple’s secret, so even the building is on their side."],
 ["ss",34,"on di squeak ov di girls dat are pinching my sweeties –","squeak",["sound","voices"],"‘Sound’ would tell us nothing. ‘Squeak’ is small, comic and affectionate, so even shoplifting becomes part of the fun."],
 ["cmg",10,"like warm ice. On his arm I discover","warm",["clear","thin"],"Clear ice is only smooth. ‘Warm ice’ cannot exist, and that is the point: the mountain is grand and cold, and the man is not."],
 ["cmg",27,"the slow pulse of his good heart.","good",["old","tired"],"‘Old’ would state a fact. In line 8 ‘good’ was a climber’s word for a firm hold. By the last line it is about the man himself."]
];
const TURN_ALSO={
 wwtp:[[25,"The secret comes out: they met where nobody could see, so nobody can comfort the speaker now."],[29,"The speaker imagines meeting again, and asks what there would be to say."]],
 lp:[[9,"‘See’ starts the argument again, with new evidence."],[15,"The evidence stops. He asks what any of it is worth."]],
 porph:[[6,"Porphyria comes in, and the cottage has warmth, light and somebody who does things."],[31,"He looks up at her eyes and decides what she feels."],[41,"The murder. The voice hardly changes, which is the shock."]],
 s29:[[12,"‘Because’: the orders stop and she gives her reason, which is joy."]],
 nt:[[5,"The poem moves from the pond to ‘Your eyes’: from the place to the person."]],
 lfy:[[6,"‘he’ becomes ‘You’. The speaker stops telling us about him and talks to him."],[9,"Here is the question that the poem has been leading to."]],
 fb:[[20,"The chase is over and the key is turned. The story becomes everyday life, which is no happier."],[44,"‘Oh! my God!’: his sentences break up and his control goes with them."]],
 wa:[[6,"‘I can see’ is in the present tense. The memory stops being eighteen years old."],[11,"He stops describing the day and starts to ask what it means."]],
 er:[[18,"His parents speak, and ‘Crossing’ starts to mean more than a stream."],[20,"The last line leaves the scene and tells us what he thinks, or nearly."]],
 fol:[[13,"The poem looks down from the father to the boy who stumbles behind him."],[17,"‘I wanted’: the poem moves from what he saw to what he hoped to be."]],
 mad:[[9,"He sets off on his own: ‘I space-walk’."],[13,"‘I reach’: the measuring is over and he is looking up."]],
 bywm:[[11,"Her own ‘yell’ enters the story, and the fun has an ending."],[12,"‘I remember’: she stops imagining and uses a memory of her own."]],
 ws:[[13,"Somebody speaks at last: ‘They mate for life’."],[17,"‘I noticed our hands’: the couple are joined before they know it."]],
 ss:[[10,"He goes back down to the shop, and the complaints begin."],[51,"The couple take turns to speak, and the poem ends as a duet."]],
 cmg:[[13,"The first rest. The climber stops and thinks about the danger."],[18,"The climber reaches the face, and starts to look at a person as well as a mountain."]]
};
const ENDS={
 wwtp:[2,2,"The same words come back, so nothing has healed. ‘we two’ has become ‘I’."],
 lp:[2,2,"It opens with calm facts about water and ends on one small word, ‘me’. Everything between was leading there."],
 porph:[2,2,"It begins with a noisy storm and ends in silence. The man who was miserable now sounds sure of himself, or almost."],
 s29:[1,1,"The last line takes back the first. The speaker no longer needs to think about him, because he is near, or because she imagines that he is."],
 nt:[2,2,"The pond, the sun and the leaves have stayed. ‘We’ has gone."],
 lfy:[1,2,"It moves from potatoes to souls, and from ‘his’ to ‘our’."],
 fb:[2,2,"He starts by counting the years and doing the choosing. He ends by repeating himself, with nothing decided."],
 wa:[2,2,"It opens on one afternoon that could be found in a diary. It closes on something that might be true for any parent."],
 er:[1,2,"The first line is about where they are. The last is about what it is like, and he never says what ‘it’ is."],
 fol:[2,2,"The father begins in front, huge and at work. He ends behind his son, stumbling."],
 mad:[2,2,"It begins by calling to his mother and ends with him alone under the sky. ‘or’ leaves the result open."],
 bywm:[2,2,"‘laugh’ is there at both ends. The daughter keeps her mother in the present tense, where she is still laughing."],
 ws:[2,2,"The storm has worn itself out by line 1. By the last line the couple’s hands have settled, and nobody has said sorry."],
 ss:[2,2,"It starts in a shop where everything has a price and ends with something that hasn’t."],
 cmg:[1,2,"The first line is about the climber and his risk. The last is about his grandfather, and it is calm."]
};
const SHADES=[
 {t:"Loving somebody",w:[["fond","likes them warmly"],["loving","cares deeply, and shows it"],["devoted","puts them first, for years"],["obsessed","can think of nothing else"]],p:"wa",q:"And love is proved in the letting go.",l:20,a:2,why:"He has thought about this for eighteen years, so ‘fond’ is too small. But he lets his son go, and somebody ‘obsessed’ could not."},
 {t:"Keeping hold of somebody",w:[["protective","wants to keep them safe"],["possessive","wants them for himself or herself"],["controlling","decides what they do"],["tyrannical","rules them cruelly, like a dictator"]],p:"porph",q:"That moment she was mine, mine, fair,",l:36,a:1,why:"‘mine’ is a word for things we own, so ‘possessive’ fits this line best. Five lines later you would need a stronger word."},
 {t:"Sadness",w:[["wistful","a little sad about something out of reach"],["sad","unhappy"],["mournful","full of sorrow, as if at a funeral"],["devastated","completely broken by it"]],p:"bywm",q:"I wanted the bold girl winking in Portobello,",l:18,a:0,why:"She is missing somebody she never met: her mother as a girl. It is a gentle longing, with a smile in it."},
 {t:"Anger",w:[["irritated","slightly annoyed"],["resentful","quietly angry about being treated unfairly"],["bitter","still angry and hurt, long afterwards"],["furious","violently angry"]],p:"wwtp",q:"Thy vows are all broken, / And light is thy fame;",l:13,a:2,why:"The voice stays low, so ‘furious’ is too hot. It is old hurt that has gone sour. ‘resentful’ is close, and you could defend it."},
 {t:"Distance between two people",w:[["reserved","keeps feelings private"],["distant","close by, but not really there"],["cold","shows no warmth at all"],["hostile","behaves like an enemy"]],p:"ws",q:"as we skirted the lake, silent and apart,",l:6,a:1,why:"They are still walking together, which ‘hostile’ people would not do. The poem never tells us about a quarrel, only a gap."},
 {t:"Looking up to somebody",w:[["respectful","polite about their worth"],["admiring","thinks they are very good"],["awed","amazed, and feels small beside them"],["worshipping","treats them as a god"]],p:"fol",q:"His shoulders globed like a full sail strung",l:2,a:2,why:"The comparisons are huge, a globe and a sail, and the boy is small. ‘worshipping’ goes too far, because he praises real skill."},
 {t:"Fear",w:[["uneasy","feels that something is not right"],["nervous","worried about what will happen"],["afraid","knows there is danger"],["terrified","so frightened that nothing else matters"]],p:"fb",q:"We chased her, flying like a hare",l:15,a:3,why:"A hunted hare runs for its life. The farmer tells it as a chase, but the comparison tells us how it felt to her."},
 {t:"Trying to persuade",w:[["asking","leaves the other person free to say no"],["coaxing","persuades gently, with charm"],["urging","presses hard"],["demanding","will not take no for an answer"]],p:"lp",q:"what are all these kissings worth, / If thou kiss not me?",l:15,a:1,why:"The speaker uses moonbeams and mountains as charm, and ends on a question. If you hear more pressure in it, ‘urging’ can be argued for."},
 {t:"Losing hope",w:[["doubtful","not quite sure"],["disappointed","it was not as good as hoped"],["disillusioned","no longer believes in something once trusted"],["despairing","sees no hope at all"]],p:"nt",q:"Since then, keen lessons that love deceives,",l:13,a:2,why:"‘lessons’ suggests that the speaker has been let down more than once, and no longer trusts love. To be ‘disillusioned’ you must have believed in it first."},
 {t:"Happiness",w:[["content","calm and satisfied"],["cheerful","bright and good-humoured"],["joyful","full of happiness"],["ecstatic","so happy that you can hardly bear it"]],p:"cmg",q:"the slow pulse of his good heart.",l:27,a:0,why:"The climbing is over and the speaker lies still. The happiness is real, but everything in the line is slow and quiet."},
 {t:"How sure you sound in an essay",w:[["might hint","one possibility among several"],["suggests","a fair reading, with evidence"],["shows","the words make it clear"],["proves","nobody could disagree"]],p:"er",q:"I had not thought that it would be like this.",l:20,a:0,why:"The poem never says what ‘it’ is, so a careful writer stays careful. ‘suggests’ would do too, if you give your evidence. Save ‘shows’ for things that are plainly there, and leave ‘proves’ to science."}
];
