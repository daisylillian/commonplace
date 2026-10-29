/* ---------- Resources: the pupils' shelf of videos, websites, podcasts and practice ----------
   Empty for now: the teacher fills it. Each shelf lists items; an empty shelf shows a "coming soon" line.
   An item:  {t:"Title", src:"Who made it", d:"One or two sentences on why it helps.",
              yt:"v:VIDEO_ID" (one YouTube video) or yt:"l:PLAYLIST_ID" (a playlist), or url:"https://…" (any other link),
              poem:"fol" (optional: the poem it is about, by id), d2:true (optional: show from Useful), d3:true (optional: Stretch only)}
   Example, on the Watch shelf:
     {t:"‘Follower’ explained", src:"A channel name", d:"A ten-minute walk through the poem.", yt:"v:abc123XYZ", poem:"fol"} */
const PUPIL_RES = [
 {id:"watch", lab:"Watch", h:"Videos", d:"Short explainers and readings of the poems. Each opens on YouTube in a new tab.", soon:"videos", items:[]},
 {id:"read", lab:"Read", h:"Websites and guides", d:"Revision pages and guides that are worth your time.", soon:"websites", items:[]},
 {id:"listen", lab:"Listen", h:"Podcasts and readings", d:"Poems read aloud, and people talking about them: good for the bus or a walk.", soon:"podcasts and readings", items:[]},
 {id:"practise", lab:"Practise", h:"Quizzes and papers", d:"Places to test yourself and find past papers.", soon:"quizzes and past papers", items:[]}
];
