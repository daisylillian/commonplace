const BIG_QUESTION = "How do poets show that love can connect people while also creating distance, change, dependence or control?";

const ERAS = [
  {k:"1816–19", name:"Romantic feeling", ids:["wwtp","lp"], note:"emotion and nature as truth"},
  {k:"1836–50", name:"Victorian voices", ids:["porph","s29"], note:"dramatic monologue · love sonnet"},
  {k:"1898–1912", name:"Love gone wrong", ids:["nt","fb"], note:"disillusion · a wife’s confinement"},
  {k:"1962–66", name:"Family change", ids:["wa","fol"], note:"parents and children"},
  {k:"1988–2002", name:"Identity and family", ids:["lfy","er","mad","bywm","cmg"], note:""},
  {k:"2005–07", name:"Hybridity and distance", ids:["ws","ss"], note:""}
];

/* ---------- strong pairs: obvious, well-supported partners ---------- */
const PAIRS = [
  {a:"wwtp", b:"nt", idea:"failed love and memory", diff:"unresolved grief ↔ bitter lesson"},
  {a:"lp", b:"s29", idea:"desire and nature", diff:"persuasion outward ↔ self-correction inward"},
  {a:"porph", b:"fb", idea:"possession and silencing", diff:"lethal control ↔ social and marital confinement"},
  {a:"wa", b:"mad", idea:"parent–child separation", diff:"the parent releases ↔ the child tests freedom"},
  {a:"er", b:"cmg", idea:"love for older relatives", diff:"idealised reunion ↔ embodied discovery"},
  {a:"nt", b:"ws", idea:"strained love and nature", diff:"permanent decay ↔ recovered balance"},
  {a:"fol", b:"wa", idea:"changing roles between parent and child", diff:"the child overtakes the father ↔ the father lets the son go"},
  {a:"bywm", b:"er", idea:"seeing parents as young", diff:"a daughter imagines her mother’s freedom ↔ a son sees his young parents across a stream"},
  {a:"lfy", b:"s29", idea:"closeness across distance", diff:"letters and news bridge the gap ↔ presence beats imagining"},
  {a:"lp", b:"ss", idea:"desire and wooing, with humour", diff:"an argument for love ↔ a lived, comic marriage"}
];

/* ---------- less obvious routes: surprising but defensible partners ---------- */
const ROUTES = [
  {a:"wwtp", b:"ws", idea:"silence and distance", diff:"permanent ↔ repairable"},
  {a:"lp", b:"ws", idea:"nature", diff:"persuasive proof ↔ reflective catalyst"},
  {a:"porph", b:"mad", idea:"possession and autonomy", diff:"possession ↔ autonomy"},
  {a:"lfy", b:"ss", idea:"language creates connection and identity", diff:"letters ↔ voice"},
  {a:"er", b:"bywm", idea:"remembering parents", diff:"idealised parent memory ↔ reconstructed parent past"},
  {a:"bywm", b:"ss", idea:"family expectations reshape identity", diff:"a mother’s lost freedom ↔ a couple’s chosen freedom"}
];

const BY_METHOD = [
  {m:"Silence, denied voice", items:[["wwtp","secrecy"],["porph","dead Porphyria"],["fb","voiceless bride"],["ws","silence repaired"]]},
  {m:"Direct address", items:[["wwtp","absent ex"],["lp","pressured beloved"],["s29","desired lover"],["mad","mother"],["bywm","mother"]]},
  {m:"Nature doing work", items:[["lp","argument"],["s29","desire"],["nt","decay"],["wa","separation"],["ws","repair"],["cmg","body as landscape"]]},
  {m:"Formal pairing", items:[["lp","paired stanzas"],["ws","final couplet"],["ss","closing dialogue"]]},
  {m:"Role reversal", items:[["porph","agency shift"],["fol","ageing and dependence"],["bywm","child claims mother"]]},
  {m:"Boundary, crossing", items:[["wa","leaving"],["er","stream"],["mad","breaking point"],["cmg","ascent"]]}
];

const CLUSTER_STRETCH = [
  "When does love require relinquishing control?",
  "Can distance strengthen a relationship?",
  "Who gets to speak for a relationship?",
  "Does memory preserve people or rewrite them?",
  "When does intimacy become possession?",
  "Which endings reverse the poem’s opening?",
  "Is it the speaker or the poem that understands the relationship better?",
  "Does the poet want us to agree with the speaker?"
];

const ROUTE_TEST = [
  "The exact question focus fits both poems.",
  "Each gives you 2–3 secure references.",
  "The ideas overlap without being identical.",
  "Methods or outcomes give a meaningful difference."
];
const REJECT = [
  "‘both use nature’",
  "‘both are about love’",
  "a pair chosen only because you memorised it",
  "a comparison built on one shared device"
];

/* ---------- comparative language, grouped by purpose ---------- */
const COMPARE_FRAMES = [
  {h:"Showing similarity", items:["Both poets present … as …","Similarly, … also …","Just as … , so …","In the same way, … suggests …","A shared concern in both poems is …","Both poems suggest …, although …"]},
  {h:"Showing difference", items:["Whereas … , …","In contrast, …","Unlike …, …","However, … takes a different view: …","Where … presents …, … presents …","The difference lies in …"]},
  {h:"Same method, different effect", items:["Both poets use …, but in … it creates …, whereas in … it suggests …","The same image works differently: in … it …, in … it …","Both use repetition, yet … stresses … while … stresses …"]},
  {h:"Different method, same idea", items:["Different methods lead to a similar idea: … uses …, while … uses …","Although … relies on …, and … on …, both suggest …","Both reach the same point by different routes: …"]},
  {h:"Moving between poems", items:["Turning to …, we see …","This idea is developed differently in …","Moving from … to …, the tone shifts from … to …","This contrasts with the ending of …, which …"]},
  {h:"Weighing and judging", items:["Perhaps the more striking difference is …","On balance, … seems more … than …","Although both …, … is more …, because …","This distinction matters because it shows that …","What the comparison reveals is …"]},
  {h:"Concluding a comparison", items:["Overall, … presents … whereas … presents …","Taken together, the poems suggest that …","Both poets ultimately show that …, but …","The final effect of each poem is to leave us with …"]}
];

/* ---------- Do Now (retrieval starters) ---------- */
const DONOW = [
  {q:"Who is the speaker of ‘When We Two Parted’ talking to?", a:"A former lover, absent (‘thee’)."},
  {q:"What does ‘knell’ mean?", a:"A funeral bell."},
  {q:"Which poem ends ‘to fall or fly’?", a:"‘Mother, any distance’."},
  {q:"What turns the roles around in ‘Follower’?", a:"‘But today’: the father now stumbles behind the son."},
  {q:"Which two poems are told by a speaker who kills or confines the person they love?", a:"‘Porphyria’s Lover’ (kills) and ‘The Farmer’s Bride’ (confines)."},
  {q:"What do the swans do that the couple in ‘Winter Swans’ cannot at first?", a:"Move in unison (‘tipping in unison’); the couple’s hands later move together."},
  {q:"Name the five themes this guide uses.", a:"Intimacy and desire, Distance and loss, Power and autonomy, Family and identity, Memory and change."},
  {q:"What do you check first when choosing a second poem?", a:"That it fits the exact focus of the question, with 2–3 secure references."}
];
