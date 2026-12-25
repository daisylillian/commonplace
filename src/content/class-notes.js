/* For teachers, one per poem (Classroom, and the teacher notes in Step by step): the usual muddle, a question that sorts it
   out, and a complication for when the class is comfortable. Teaching advice, not AQA guidance. */
const TNOTE={
 wwtp:{muddle:"Pupils write that the lover has died, because of ‘knell’ and ‘Pale grew thy cheek and cold’.",ask:"Which words tell you that this person is alive and being talked about?",push:"‘Thy vows are all broken’: vows to whom? The poem never says, and that is worth a sentence."},
 lp:{muddle:"Pupils call it a sweet love poem and stop there.",ask:"Has the other person said yes? How do you know?",push:"Is the argument any good? Find the place where Shelley’s nature has to be bent to make the point."},
 porph:{muddle:"Pupils mix up the speaker with Browning, or explain everything with “he is mad”.",ask:"What does the speaker want us to believe, and which word makes you doubt it?",push:"From line 6 to line 20, almost every action is Porphyria’s. Why might Browning give her so much to do?"},
 s29:{muddle:"Pupils think that she is happy with her thoughts of him.",ask:"What is wrong with the vines?",push:"The turn comes at line 5, sooner than in many sonnets. What does the hurry suggest?"},
 nt:{muddle:"Pupils say that nothing happens, so there is nothing to write.",ask:"What has the speaker learned since that day, and is he right?",push:"The pond comes back at the end. What has been added to it, and what has been left out?"},
 lfy:{muddle:"Pupils decide that the two are a couple, or father and daughter, and write it as fact.",ask:"Which words show closeness without telling us what kind?",push:"The speaker asks whether his life is ‘more real’. Does the poem agree?"},
 fb:{muddle:"Pupils treat the farmer as a simple villain, or as simply lonely.",ask:"Find one line where you feel sorry for him. What does it cost her?",push:"Her only words in the poem come from her eyes. Who is telling us what they say?"},
 wa:{muddle:"Pupils miss that the speaker is looking back over eighteen years.",ask:"Which words belong to then, and which to now?",push:"The last line, ‘love is proved in the letting go’, sounds certain. Does the rest of the poem make it sound easy?"},
 er:{muddle:"Pupils state that the parents are dead as if the poem said so.",ask:"What makes this picnic slightly strange? Start with the ages.",push:"‘I had not thought that it would be like this.’ What is ‘this’? Defend two answers."},
 fol:{muddle:"Pupils read the last lines as cruel, or as only sad.",ask:"Who is following whom at the start, and at the end?",push:"Could the father at the end be a memory and not an old man? What changes if he is?"},
 mad:{muddle:"Pupils retell the measuring and forget the relationship.",ask:"What is being measured, apart from the house?",push:"The poem ends ‘to fall or fly’ and will not choose. Should an essay?"},
 bywm:{muddle:"Pupils lose track of time and think the speaker was there.",ask:"Put four moments in order: the pavement, the birth, the red shoes, now.",push:"Is ‘mine’ loving, jealous or guilty? Find a word that supports each."},
 ws:{muddle:"Pupils write only about the swans as a symbol of love.",ask:"What are the couple like before the swans arrive? Which words say so?",push:"The hands move ‘somehow’. Is this a decision or an accident, and does it matter?"},
 ss:{muddle:"Pupils call the spelling “bad English”, or say that the poem laughs at the speaker.",ask:"Who is laughing here, and at whom?",push:"The shop counts prices all day. What happens to that language at night?"},
 cmg:{muddle:"Pupils list the body parts in order and never say why it is a climb.",ask:"Why might the speaker choose climbing to describe an old man?",push:"The climber says ‘without a rope or net’. Is the trust in the climber or in the mountain?"}
};
/* Class words (#class, Classroom): thirty-two words from the fifteen poems, five bits each. The order is fixed for good:
   changing it would break words already written on a board. */
const CLASS_WORDS="knell dew river ocean storm cloak vines shadow pond ash lapwings envelope snow hare magpie violets satellite orbit seed terrier thermos stream plough furrow anchor kite ladder scent swans icebergs lemons summit".split(" ");
