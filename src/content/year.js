/* Through the year (src/features/year.js): the days a small charm hangs from the masthead, and the poem each one opens.
   q is an exact fragment of the poem p (" / " for a line break); n is the note. Checked by tools/check.mjs. */
const YEAR_DAYS={
 halloween:{name:"Halloween",when:"in late October",p:"porph",title:"A Gothic night",
  q:"In one long yellow string I wound / Three times her little throat around, / And strangled her.",
  n:"Browning’s speaker tells a murder in the same calm, even rhyme as the rest of his story. One reading: the horror is not only the act but how reasonable he sounds afterwards: ‘I am quite sure she felt no pain.’"},
 christmas:{name:"Christmas",when:"after Christmas Eve",p:"lfy",title:"Air and light in an envelope",
  q:"pouring air and light into an envelope. So that / at night, watching the same news in different houses, / our souls tap out messages across the icy miles.",
  n:"The season of cards and letters. Dooley’s two people live far apart, yet a letter carries ‘air and light’ from one life to the other. One reading: distance does not end the relationship; it changes how love is sent."},
 newyear:{name:"New Year",when:"on New Year’s Eve",p:"wa",title:"The letting go",
  q:"How selfhood begins with a walking away, / And love is proved in the letting go.",
  n:"An ending for the end of the year. The father remembers his son walking off to school ‘eighteen years ago’, and only now finds the words for it. ‘Proved’ may suggest a test: letting go is the hardest evidence of love."},
 valentine:{name:"Valentine’s Day",when:"in early February",p:"lp",title:"An argument for a kiss",
  q:"what are all these kissings worth, / If thou kiss not me?",
  n:"Shelley’s speaker builds a whole argument from nature, where everything comes in pairs, and saves the real request for the last line. One reading: it is less a love letter than a clever piece of persuasion, and it ends on a question, not an answer."},
 mothering:{name:"Mothering Sunday",when:"in the week before Mothering Sunday",p:"mad",title:"A second pair of hands",
  q:"Mother, any distance greater than a single span / requires a second pair of hands.",
  n:"Armitage measures his new house with his mother holding the other end of the tape. One reading: the tape is the bond between them, and the further he reaches, the more it is stretched ‘to breaking point’."},
 fathers:{name:"Father’s Day",when:"in the week before Father’s Day",p:"fol",title:"Who follows whom",
  q:"But today / It is my father who keeps stumbling / Behind me, and will not go away.",
  n:"Heaney spends the poem following his father across the farm, and the last lines turn the roles round. One reading: ‘will not go away’ is both loving and weary: the father as someone to care for, and a memory the son cannot shake."}
};
