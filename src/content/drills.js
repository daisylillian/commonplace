/* =====================================================================
   PRACTICE FOR SECTION B (#drills, #ready, #examday). The code is in src/features/drills.js.
   DRILL_PARTNER  one poem and one focus; three partners, marked 2 (a strong choice), 1 (it can work, with care) or 0 (hard to make work).
   DRILL_THESIS   three first sentences for one question, strongest first; each with what it does or lacks.
   DRILL_CONTEXT  a sentence of context from an essay: ok true (it changes a reading) or false (it is only added on, or is wrong), and why.
   EXAM_DAY       the page for the evening before and the day itself. Timings are advice.
   Every quotation is checked against the poems named beside it.
   ===================================================================== */
const DRILL_PARTNER=[
  {p:"fol",f:"growing up",o:[
    ["mad",2,"Both show a child growing away from a parent. In Heaney’s poem the two have changed places by the end, while Armitage’s ending is still open (‘to fall or fly’), so there is a real difference to argue about."],
    ["cmg",1,"There is a grandchild and a climb, but the poem is about getting to know somebody. You would have to stretch it to reach growing up."],
    ["s29",0,"This is love between adults. Nothing in it is about growing up."]]},
  {p:"fol",f:"admiration for a family member",o:[
    ["cmg",2,"Both speakers look up at an older man through his body and his work. Heaney’s admiration is complicated by age, while Waterhouse’s ends at ‘the slow pulse of his good heart’."],
    ["wa",1,"There is plenty of love here, but it is the father who is looking at the child. It is about worry more than admiration."],
    ["nt",0,"A cold memory of a love that failed. Nobody is admired in it."]]},
  {p:"nt",f:"the end of love",o:[
    ["wwtp",2,"Each speaker goes back to one painful moment. Byron’s is left with ‘silence and tears’, and Hardy’s with a lesson ‘that love deceives’."],
    ["ws",1,"The couple are close to an ending, and then their hands meet. It is a good contrast, as long as you say that love does not end here."],
    ["er",0,"Love in this poem seems to last even beyond death, which is nearly the opposite of the question."]]},
  {p:"nt",f:"the natural world",o:[
    ["ws",2,"A pond and a lake, both in winter, both standing for what the couple cannot say. Only one of them has any life on it."],
    ["lp",1,"Nature is in nearly every line, but the speaker is using it to win an argument. That could be your contrast, if you say so clearly."],
    ["porph",0,"The storm matters at the start, but the door is soon shut on it. You would run out of things to say."]]},
  {p:"fb",f:"power in relationships",o:[
    ["porph",2,"Two men tell us about a woman who does not get to answer. What each man does with his power is very different."],
    ["ss",1,"There is some playful bossing about, but both of them enjoy it. It works only as a contrast."],
    ["nt",0,"The speaker is hurt by the relationship, but neither person controls the other."]]},
  {p:"fb",f:"what people cannot say to each other",o:[
    ["wwtp",1,"Byron’s speaker cannot tell anyone (‘In silence I grieve’), but the secret is kept from other people more than from the person who was loved. It can work if you say so."],
    ["ws",2,"Both couples live with a silence. Sheers’s pair are ‘silent and apart’ until their hands meet, while nothing in Mew’s poem brings the farmer and his wife together."],
    ["cmg",0,"The grandfather never speaks, but nothing is being held back. The quiet in this poem is comfortable."]]},
  {p:"wa",f:"letting a child go",o:[
    ["mad",2,"The same parting from two sides: a father who has to let go, and a grown child who is doing the leaving."],
    ["fol",1,"A father and son change places, but nobody is let go. The father ‘will not go away’, which could make a contrast."],
    ["lfy",0,"The two people live far apart, but they are still writing to each other. Nobody is being let go."]]},
  {p:"wa",f:"memory",o:[
    ["er",2,"Both bring back a parent and a child in exact detail. Day-Lewis’s memory ‘Gnaws’ at him, while Causley’s calls him over."],
    ["bywm",1,"The daughter pictures a time before she was born, so she is imagining more than remembering. Say that, and it can work well."],
    ["lp",0,"It is all argument, in the present tense. Nobody looks back at anything."]]},
  {p:"s29",f:"longing for someone who is not there",o:[
    ["lfy",2,"Both speakers are apart from a man they care about. Dooley’s trusts letters to reach him, while Barrett Browning’s is tired of having only her thoughts."],
    ["lp",1,"He longs for a kiss, but the person seems near enough to be argued with. What is missing is a yes."],
    ["ss",0,"This couple are together, upstairs and under the moon. Nobody is missing."]]},
  {p:"s29",f:"images of nature",o:[
    ["lp",2,"Both use nature to talk about wanting someone. Shelley’s speaker says nature proves he is right, while Barrett Browning’s vines get in the way."],
    ["nt",1,"Nature carries the feeling in both, but Hardy’s is dying. You would be arguing for a contrast all the way through."],
    ["ss",0,"Most of it happens in a shop. The moon comes in at the end, and that is nearly all the nature there is."]]},
  {p:"ss",f:"romantic love",o:[
    ["lp",2,"Two speakers who use charm. One is still asking for a kiss, and the other is showing off a marriage."],
    ["ws",1,"There is romance, but it comes at the very end. Most of the poem is about the trouble before it."],
    ["cmg",0,"There is a great deal of love in it, but it is love for a grandfather. The question says romantic."]]},
  {p:"ss",f:"what other people think of a relationship",o:[
    ["wwtp",2,"Outsiders talk in both. Byron’s speaker hears ‘They name thee before me’ and has to hide what he feels, while Nagra’s hears the complaints and does not care."],
    ["fb",1,"The villagers and the women have something to say about the marriage, but only in a few lines. Use it for one paragraph, not for the whole essay."],
    ["s29",0,"The speaker and the man she loves are the only two people in the poem."]]},
  {p:"cmg",f:"love for an older relative",o:[
    ["er",2,"Both poems bring a speaker closer to the family who came before: one climbs, and the other is called across a stream."],
    ["wa",1,"The same kind of love pointed the other way: here it is the older person who loves the younger one."],
    ["ws",0,"The two people here are a couple. No older relative appears."]]},
  {p:"porph",f:"control over another person",o:[
    ["fb",2,"One man ends a life to keep a moment, and the other ‘turned the key’. In both, we only hear his side."],
    ["bywm",1,"The daughter had a ‘loud, possessive yell’, but she can laugh at herself. It is a contrast, not a match."],
    ["lfy",0,"Two equals who like hearing about each other’s lives. Nobody is in charge."]]},
  {p:"wwtp",f:"secrecy",o:[
    ["porph",2,"Both couples meet where nobody can see them. Byron’s speaker is left keeping the secret, and Browning’s tells us his as if nothing were wrong."],
    ["nt",1,"It is a private memory, but it is not a secret one. Love ended between two people, and one of them cannot forget it."],
    ["cmg",0,"The speaker finds things out about his grandfather, but nobody has hidden them."]]},
  {p:"mad",f:"leaving home",o:[
    ["wa",2,"In both, somebody walks away from a parent. Day-Lewis stays behind and watches; Armitage’s speaker is already reaching for the hatch."],
    ["fol",1,"The child grows up, but the poem stays on the farm. You could argue that this son cannot leave his father behind."],
    ["bywm",0,"The daughter looks back to a time before she was born. Nobody leaves home."]]},
  {p:"ws",f:"tension between two people",o:[
    ["nt",2,"Two couples are beside winter water, with something wrong between them. Sheers lets them mend it, and Hardy does not."],
    ["s29",1,"There is tension, but it is between the speaker’s thoughts and the real man. The couple have not fallen out."],
    ["er",0,"Everything here is calm, even the crossing. There is no quarrel to write about."]]}
];

const DRILL_THESIS=[
  {a:"wwtp",b:"nt",f:"the end of love",s:[
    ["Both speakers are stuck in the moment when love ended, but Byron’s is still grieving in secret, whereas Hardy’s has turned the hurt into a rule about all love.","One idea that is true of both (they are stuck), then an exact difference. Every paragraph now has something to prove."],
    ["Both poets present the end of love as painful, but in ‘When We Two Parted’ it is sad and in ‘Neutral Tones’ it is bitter.","It compares, and sad against bitter is a good start. It does not yet say why they are different."],
    ["In this essay I will compare ‘When We Two Parted’ and ‘Neutral Tones’, which are both about the end of love.","It tells us an essay is coming and repeats the question. There is nothing here that anyone could disagree with."]]},
  {a:"fb",b:"porph",f:"power in relationships",s:[
    ["Mew and Browning both let a man tell the story, so his need for control shows before he admits to it, but Browning’s speaker ends content, whereas Mew’s ends still wanting what he cannot have.","It says how the poets show power (through who is speaking) as well as what happens, and the two endings give it somewhere to go."],
    ["Both men have power over a woman: one of them kills her and the other locks her up.","It is true, clear and on the question, but it is only what happens. What do the poets want us to think of it?"],
    ["Mew and Browning use many techniques to present power, such as similes, repetition and enjambment.","A list of methods could open an essay on any two poems. Name a method when you can say what it does."]]},
  {a:"wa",b:"mad",f:"letting go",s:[
    ["Day-Lewis writes as the parent who has to let go and Armitage as the child who has to leave, but both suggest that the bond survives being stretched.","The difference comes first (parent against child) and then a shared idea that is worth arguing for."],
    ["Both poems show that it is hard to let go when a child grows up, because the parent and the child love each other.","It is clear and it stays on the question, but it is all similarity. There is no difference yet."],
    ["Letting go is something that everybody has to do at some point in their life, and it can be very hard.","This is about life and not about the poems. You could cross it out and lose nothing."]]},
  {a:"nt",b:"ws",f:"the natural world",s:[
    ["Hardy and Sheers both let a winter landscape carry the feelings a couple cannot say, but Hardy’s pond holds his couple still, whereas Sheers’s swans show his how to move.","It says what nature is for in each poem. ‘Still’ and ‘move’ give you a contrast to follow all the way to the endings."],
    ["Both poets use winter settings to reflect how the couples feel, and both relationships are in trouble.","A good shared point with a method in it. It needs a ‘but’."],
    ["Hardy was a Victorian writer who often wrote about nature, whereas Sheers is a modern poet.","The question is about the poems, and this is about the poets. Save context for the line it helps you to explain."]]},
  {a:"fol",b:"cmg",f:"admiration for a family member",s:[
    ["Both speakers look up to an older man because of what his body can do, but time changes what Heaney’s speaker feels, while Waterhouse’s climb ends closer than it began.","It explains where the admiration comes from, and then how it changes. That is an essay plan in one sentence."],
    ["Both speakers admire an older relative, and both poets use imagery to show this.","It answers the question. ‘Use imagery’ is a gap: which images, and what do they make him look like?"],
    ["‘Follower’ is about a farmer ploughing a field and ‘Climbing My Grandfather’ is about climbing a grandfather as if he were a mountain.","It retells both poems, and the examiner has read them. It has not mentioned admiration yet."]]},
  {a:"er",b:"bywm",f:"memories of parents",s:[
    ["Both poets bring a young parent back in sharp detail, but Causley’s speaker is invited into the picture, whereas Duffy’s knows that her own arrival ended it.","It is exact about both poems, and the difference is about how each speaker feels, which is what the question wants."],
    ["Both poems show happy pictures of parents when they were young, although one is calmer than the other.","‘Calmer’ is a real difference. Say which poem, and what makes the other one less calm."],
    ["I think that memories of parents are presented very effectively by both poets.","Praise is not an argument. Say what the memories are like, and what they do to the speaker."]]},
  {a:"lfy",b:"s29",f:"distance",s:[
    ["Both speakers are apart from a man they care about, but Dooley’s trusts words to cross the distance, whereas Barrett Browning’s is tired of her own thoughts and wants him there.","The word ‘but’ is doing real work: one poem trusts words, and the other wants more than words."],
    ["Both speakers are apart from a man they care about, and they think about him a lot.","Accurate, and true of both. Now find where the two of them would disagree."],
    ["The poets present distance in many different ways throughout their poems.","‘Many different ways’ is where the actual ways should go."]]},
  {a:"ss",b:"lp",f:"romantic love",s:[
    ["Both speakers use charm to talk about desire, but Shelley’s is still trying to win a kiss, whereas Nagra’s is showing off a marriage that other people complain about.","Charm is something you can prove from both poems, and the two situations explain why the charm sounds so different."],
    ["Both poems present romantic love in a light, playful way, using repetition.","Good: it notices the tone and names a method. Next, say what is different about the two kinds of playing."],
    ["Shelley and Nagra wrote at very different times, so their poems are very different.","A date is not a reason. Say what the difference is first, and then see whether the date explains it."]]}
];

const DRILL_CONTEXT=[
  {p:"porph",ok:false,s:"Browning was a Victorian poet, and he married Elizabeth Barrett in 1846.",y:"A fact about his life, ten years after the poem first appeared. No word of the poem changes because of it.",x:"To make it work, use what Victorian readers expected of a woman visiting a man alone, and take it to a line."},
  {p:"porph",ok:true,s:"Many Victorian readers would have been shocked by a woman visiting a man alone at night, so ‘soiled gloves’ may hint at the reputation she is risking.",y:"It says who would have thought it, takes it to two words, and uses ‘may’. The context changes how we read the gloves."},
  {p:"wwtp",ok:false,s:"Byron was a famous Romantic poet who had many love affairs.",y:"This is gossip. It does not explain anything the speaker says.",x:"To make it work, ask why this speaker cannot tell anyone, and quote the line that shows it."},
  {p:"wwtp",ok:true,s:"If the poem is about a hidden affair, ‘In secret we met’ also explains why the speaker has to grieve in silence: nobody is allowed to know what the speaker has lost.",y:"‘If’ is honest, because the poem names nobody. The context then explains the silence in the poem."},
  {p:"fol",ok:false,s:"Heaney grew up on a farm in County Derry.",y:"It is true, but it stops there. What does it change?",x:"To make it work, carry on: he left farming for writing, so what does that do to ‘All I ever did was follow’?"},
  {p:"fol",ok:true,s:"Heaney was a farmer’s son who became a writer, so ‘All I ever did was follow’ may carry some guilt about leaving his father’s work to others.",y:"One fact, one line and a feeling. ‘May’ shows that it is a reading."},
  {p:"fb",ok:false,s:"In those days women had no rights.",y:"Which days, and which rights? It is too big to be accurate, and it could be written about any old poem.",x:"To make it work, be exact: the poem appeared in 1912, while marriage and divorce were being argued about."},
  {p:"fb",ok:true,s:"The poem appeared in 1912, when marriage and divorce were being argued about in public, so ‘I chose a maid’ can be read as a question about marriage itself and not only about one farmer.",y:"The date is there for a reason. It makes three small words matter more."},
  {p:"nt",ok:false,s:"Hardy wrote this poem about his unhappy marriage to Emma Gifford.",y:"The poem is dated 1867, and he met Emma Gifford in 1870. Check a fact before you build on it.",x:"To make it work, leave Emma out. The gap between 1867 and 1898, when it was published, suits a poem about a memory that will not fade."},
  {p:"ss",ok:true,s:"The customers’ grumbles about ‘di worst Indian shop’ bring in the stereotypes that some British Asian shopkeepers have faced, and the speaker answers them by being too happy to care.",y:"It uses the world outside the poem to explain a joke inside it."},
  {p:"lp",ok:true,s:"Shelley had been expelled from Oxford over a pamphlet on atheism, so it is rather cheeky for his speaker to claim that ‘a law divine’ is on the side of kissing.",y:"The fact makes us hear the tone of the phrase differently."},
  {p:"s29",ok:false,s:"Elizabeth Barrett Browning had a spaniel called Flush, who was stolen and held to ransom.",y:"It is a very good story, and it is no help at all with the sonnet.",x:"To make it work, use the courtship: she and Robert Browning wrote hundreds of letters before they married."},
  {p:"s29",ok:true,s:"The couple wrote hundreds of letters before they married, which may explain the impatience of ‘I will not have my thoughts instead of thee’: words were most of what she had.",y:"The letters explain the feeling in the line, and ‘may’ keeps it a reading."},
  {p:"lfy",ok:true,s:"Dooley moved from Yorkshire to London herself, so ‘Is your life more real because you dig and sow?’ could be a question she has asked about her own choice.",y:"It turns a question to him into a question to herself. That is a new reading of the line."},
  {p:"mad",ok:false,s:"Armitage was a probation officer before he became a full-time poet.",y:"It is true, but there is nothing in the poem that it helps with.",x:"To make it work, think about anybody leaving home for the first time, and what an empty house feels like."},
  {p:"bywm",ok:true,s:"Calling her mother ‘Marilyn’ borrows the glamour of 1950s Hollywood, which shows how big those ‘movie tomorrows’ looked from a street in Glasgow.",y:"The film star is there to explain the size of the hope, and not as a fact about the 1950s."},
  {p:"ws",ok:false,s:"Skirrid Hill was published in 2005 and won an award.",y:"A date and a prize. Neither one is in the poem.",x:"To make it work, say what the collection cares about: several of its poems deal with separation, which suits ‘silent and apart’."}
];

const EXAM_DAY=[
  {k:"eve",t:"The evening before",n:"Our advice: about forty minutes, then stop.",l:[
    "Go through your quotations for the poems you would choose as partners. The printed poem will be in front of you; the other one will not.",
    "Say one sentence aloud about each of the fifteen: who is speaking, and what they want.",
    "Read one short poem you have never seen, and find where it changes. That is all the practice the unseen needs tonight.",
    "Pack two black pens, and check the time and the room.",
    "Close the book. Sleep will do more for you than one more model answer."]},
  {k:"morn",t:"On the morning",n:"Our advice: ten minutes is enough.",l:[
    "Look at three poems, not fifteen. Choose the ones you would like to write about.",
    "Say your quotations out loud, or write them on scrap paper.",
    "Remind yourself of the order: the modern text, the anthology, then the unseen poems."]},
  {k:"room",t:"In the room",n:"Paper 2 lasts 2 hours 15 minutes. These timings are advice.",time:true,l:[
    "You can answer the sections in any order. If you do, write down the time each one has to end.",
    "Section B: underline the focus in the question, choose your partner, and write its quotations on your plan before you forget them.",
    "Section C: read the first unseen poem twice before you write a word.",
    "28.2 is worth 8 marks and is only about methods. Two or three clear comparisons will do it."]},
  {k:"blank",t:"If your mind goes blank",n:"It passes. Give it something small to do.",l:[
    "Go to the printed poem. Its quotations are all there, so begin with it.",
    "Write down any three words you can remember from the partner poem. One short word, used well, is a quotation.",
    "Cannot remember a line? Describe the moment instead. A clear reference to what happens still counts as evidence.",
    "Write one sentence that begins ‘Both speakers want …’ and see where it goes."]},
  {k:"last",t:"The last five minutes",n:"Read what you wrote as if somebody else had written it.",l:[
    "Does every paragraph use a word from the question?",
    "Have both poems had proper attention?",
    "Is there a ‘but’ or a ‘whereas’ that says something exact?",
    "Is there a ‘this shows’ you can swap for ‘this suggests’ and finish properly?"]}
];
