/* Index entries for the main pages. A commonplace book is found by its headings: “Of Love”, “Of Memory; see also Loss”.
   Keyed by the page's name (the same key as PHRASES). of = the entry; see = [route, link words] for the pages next to it.
   The plain heading underneath still says what the page is for, so nobody has to understand the joke. */
const INDEX_HEADS={
  "Fifteen poems":{of:"Of love",see:[["themes","Themes"],["timeline","Dates"]]},
  "Pairs":{of:"Of likeness, and unlikeness",see:[["play.weave","Weaving"],["write","Writing"]]},
  "Themes":{of:"Of headings",see:[["poems","Poems"],["pairs","Pairs"]]},
  "Words to know":{of:"Of hard words",see:[["play.word","The poet’s word"],["play.shades","Four shades"]]},
  "Practise":{of:"Of readiness",see:[["ready","The patchwork"],["pastq","Past questions"]]},
  "The patchwork":{of:"Of needle and thread",see:[["pairs","Pairs"],["quotes","Quotations"]]},
  "The day itself":{of:"Of keeping calm",see:[["exam","Exam room"],["ready","The patchwork"]]},
  "Facing pages":{of:"Of answers",see:[["pairs","Pairs"],["images","Images"]]},
  "Images":{of:"Of likenesses",see:[["themes","Themes"],["play.slips","Sorting the slips"]]},
  "Quotes":{of:"Of words worth keeping",see:[["recall","Memory"],["book","My notebook"]]},
  "Games":{of:"Of memory",see:[["quotes","Quotations"],["play","Scrapbook"]]},
  "Unseen":{of:"Of strangers",see:[["method","The Method"],["cold","Reading cold"]]},
  "Read cold":{of:"Of first meetings",see:[["method","The Method"],["toolkit","Toolkit"]]},
  "The Method":{of:"Of reading",see:[["cold","Reading cold"],["toolkit","Toolkit"]]},
  "Write":{of:"Of argument",see:[["pairs","Pairs"],["models","Models"]]},
  "Exam room":{of:"Of marks",see:[["ao","The AOs"],["pastq","Past questions"]]},
  "AO guide":{of:"Of what is rewarded",see:[["exam","Exam room"],["models","Models"]]},
  "Past questions":{of:"Of questions",see:[["write","Writing"],["pairs","Pairs"]]},
  "Model answers":{of:"Of good examples",see:[["routes","Grade routes"],["write","Writing"]]},
  "Grade routes":{of:"Of improvement",see:[["models","Models"],["feedback","Examiners"]]},
  "Examiners say":{of:"Of good advice",see:[["pitfalls","Pitfalls"],["routes","Grade routes"]]},
  "Knowledge organisers":{of:"Of brevity",see:[["poems","Poems"],["recall","Memory"]]},
  "My commonplace book":{of:"Of my own",see:[["quotes","Quotations"],["play","Scrapbook"]]},
  "Scrapbook":{of:"Of play",see:[["recall","Games"],["book","My notebook"]]},
  "Toolkit":{of:"Of methods",see:[["hedging","Hedging"],["method","The Method"]]},
  "Hedging bank":{of:"Of perhaps",see:[["toolkit","Toolkit"],["umodels","Models"]]},
  "Pitfalls":{of:"Of mistakes",see:[["feedback","Examiners"],["mock","Mock"]]},
  "The timeline":{of:"Of time",see:[["poems","Poems"],["themes","Themes"]]}
};
/* The book's previous owner: made up, and said to be. She pencilled the riddles on the flyleaf, and her letter to the next
   reader comes to light a piece at a time as secrets are found. at = how many secrets bring the piece out. */
const OWNER={
  name:"Winifred Page",
  plate:["This book belonged to","Winifred Page","If found, please return it. If you are enjoying it, keep it."],
  letter:[
    {at:1,t:"Dear next reader, you found one. I hoped somebody would. I hid the others in places I liked."},
    {at:4,t:"I used to underline everything, which is the same as underlining nothing. Now I choose one line and stay with it."},
    {at:9,t:"I changed my mind about nearly every poem in here. I crossed nothing out. It is worth seeing where you started."},
    {at:15,t:"If a poem annoys you, write down which word did it. That is usually the best sentence on the page."},
    {at:22,t:"My advice about learning quotations: learn the short ones, and say them to the cat."},
    {at:31,t:"You have the whole set. The book is yours now. Write your name under mine, and leave something for the next one. W. P."}
  ],
  note:"Winifred Page is made up. The advice is real."
};
