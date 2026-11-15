/* ---------- Resources: the pupils' shelf of videos, websites, podcasts and practice ----------
   Empty for now: the teacher fills it. Each shelf lists items; an empty shelf shows a "coming soon" line.
   An item:  {t:"Title", src:"Who made it", d:"One or two sentences on why it helps.",
              yt:"v:VIDEO_ID" (one YouTube video) or yt:"l:PLAYLIST_ID" (a playlist), or url:"https://…" (any other link),
              poem:"fol" (optional: the poem it is about, by id), d2:true (optional: show from Useful), d3:true (optional: Stretch only)}
   Each shelf also has "here": the parts of this book that do the same job, {t, d, go:"route"}. They show under the teacher's items, headed "In this book".
   Example, on the Watch shelf:
     {t:"‘Follower’ explained", src:"A channel name", d:"A ten-minute walk through the poem.", yt:"v:abc123XYZ", poem:"fol"} */
const PUPIL_RES = [
 {id:"watch", lab:"Watch", h:"Videos", d:"Short explainers and readings of the poems. Each opens on YouTube in a new tab.", soon:"videos", items:[],
  here:[{t:"The timeline", d:"All fifteen poems on one line, from Byron in 1816 to Nagra in 2007.", go:"timeline"},
        {t:"Themes", d:"The five themes, each with the poems that answer it best and the pairs that work.", go:"themes"},
        {t:"Pairs, drawn", d:"Name the exam poem and get a shortlist of partners, the first drawn as two overlapping circles: shared in the middle, different at the sides.", go:"pairs"}]},
 {id:"read", lab:"Read", h:"Websites and guides", d:"Revision pages and guides that are worth your time.", soon:"websites", items:[],
  here:[{t:"Knowledge organisers", d:"One page per poem, with Test me to hide the answers. They print on A4.", go:"ko"},
        {t:"Model answers", d:"Whole Section B answers with each assessment objective highlighted, and what would lift each one.", go:"models"},
        {t:"What examiners say", d:"What goes wrong most often, and what the best answers do instead.", go:"feedback"},
        {t:"Grade routes", d:"The next step from grade 3 to 4, 4 to 5 and 6 to 7.", go:"routes"}]},
 {id:"listen", lab:"Listen", h:"Podcasts and readings", d:"Poems read aloud, and people talking about them: good for the bus or a walk.", soon:"podcasts and readings", items:[],
  here:[{t:"Hear ‘The Farmer’s Bride’", d:"Every poem page has Hear it. Start with this one: it is spoken by the farmer himself, so listen for how he talks about her.", go:"poem.fb"},
        {t:"Hear ‘Eden Rock’", d:"A quieter one to listen to: notice where the last line stands on its own.", go:"poem.er"},
        {t:"Step by step", d:"One poem, five short steps, and Hear it on every box: revise with your eyes shut.", go:"steps"}]},
 {id:"practise", lab:"Practise", h:"Quizzes and papers", d:"Places to test yourself and find past papers.", soon:"quizzes and past papers", items:[],
  here:[{t:"Games", d:"Quick recall: Which poem?, Finish the line, Fill the gap, Stanza order.", go:"recall"},
        {t:"Past questions", d:"Every Section B and C question since 2017, each with a plan to fill in.", go:"pastq"},
        {t:"The unseen mock", d:"Section C against the clock, with any of the unseen pairs.", go:"mock"},
        {t:"The revision planner", d:"Tell it your exam date; it spaces out all fifteen poems and the unseen practice.", go:"planner"},
        {t:"The Play shelf", d:"Blackout poems, the red thread, Guess the grade and more.", go:"play"}]}
];
