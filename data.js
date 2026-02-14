/* ═══════════════════════════════════════════════
   BREAKING BAD DATA — Characters, Episodes, Science, Quiz
   ═══════════════════════════════════════════════ */

const CHARACTERS = {
    "walter-white": {
        name: "Walter White", alias: "Heisenberg", img: "images/walter white.jpg",
        element: "W", number: 74, status: "Deceased",
        role: "Chemistry Teacher turned Drug Kingpin",
        desc: "A brilliant but underachieving high school chemistry teacher diagnosed with terminal lung cancer. Walter turns to manufacturing methamphetamine to secure his family's financial future, but his transformation into 'Heisenberg' reveals a long-suppressed desire for power and recognition.",
        moments: ["Diagnosed with cancer", "First cook with Jesse", "Fulminated mercury vs Tuco", "Lets Jane die", "Poisons Brock", "Kills Gus Fring", "Empire business speech", "Ozymandias confession", "Dies in the lab"]
    },
    "jesse-pinkman": {
        name: "Jesse Pinkman", alias: "Cap'n Cook", img: "images/jessie pinkman.jpg",
        element: "Je", number: 11, status: "Alive",
        role: "Meth Cook — Walt's Partner",
        desc: "Jesse Bruce Pinkman is a small-time methamphetamine manufacturer and dealer, and a former student of Walter White. Despite his street persona and slang-heavy speech, Jesse possesses a deep moral conscience that torments him throughout the series. His journey from directionless burnout to tortured soul to eventual freedom is the emotional backbone of Breaking Bad. Jesse's relationships — with Jane, Andrea, Brock, and even Walt — reveal a fundamentally good person trapped in an increasingly horrific world.",
        moments: ["First cook with Mr. White", "Yeah science!", "Peekaboo — saves the child", "Jane's death devastates him", "Gale's murder haunts him", "Discovers Walt poisoned Brock", "Enslaved by Todd & Jack's gang", "Strangles Todd", "Escapes to Alaska in El Camino"]
    },
    "heisenberg": {
        name: "Heisenberg", alias: "Say My Name", img: "images/heisenberg.jpg",
        element: "He", number: 2, status: "The Legend",
        role: "Walter White's Alter Ego",
        desc: "Heisenberg is the feared drug lord persona Walter White adopts. With the iconic pork pie hat and dark glasses, Heisenberg represents Walt's transformation from a meek teacher into a ruthless empire builder. The name is borrowed from Werner Heisenberg, the physicist known for the uncertainty principle.",
        moments: ["First uses the name with Tuco", "The pork pie hat", "Say my name scene", "I am the danger", "I am the one who knocks"]
    },
    "gus": {
        name: "Gustavo Fring", alias: "The Chicken Man", img: "images/gus.jpg",
        element: "Ga", number: 31, status: "Deceased",
        role: "Restaurateur and Drug Lord",
        desc: "The polite, methodical owner of Los Pollos Hermanos fast-food chain, secretly one of the biggest methamphetamine distributors in the Southwest. Gus is a master of hiding in plain sight, maintaining a respectable public image while running a drug empire with cold precision.",
        moments: ["Box Cutter scene", "Poisons the cartel", "Face Off explosion", "Walk out of the room", "Hermanos backstory"]
    },
    "hank": {
        name: "Hank Schrader", alias: "ASAC Schrader", img: "images/hank.jpg",
        element: "Hf", number: 72, status: "Deceased",
        role: "DEA Agent — Walt's Brother-in-Law",
        desc: "A boisterous, dedicated DEA agent who unknowingly hunts his own brother-in-law. Hank's dogged pursuit of Heisenberg becomes personal when he discovers the truth. Despite his tough exterior, Hank struggles with PTSD from his encounters with the cartel.",
        moments: ["Tuco shootout", "Discovers minerals", "Shoots at the Cousins", "Finds Leaves of Grass", "My name is ASAC Schrader", "To'hajiilee"]
    },
    "saul": {
        name: "Saul Goodman", alias: "Better Call Saul!", img: "images/saul.jpg",
        element: "S", number: 16, status: "Alive (Incarcerated)",
        role: "Criminal Lawyer",
        desc: "Born Jimmy McGill, Saul Goodman is a flamboyant criminal lawyer who serves as Walt and Jesse's legal counsel, fixer, and money launderer. His strip-mall office and tacky TV commercials hide a sharp legal mind willing to bend every rule.",
        moments: ["First appearance", "You need a criminal lawyer", "Introduces Mike", "Disappearer call", "Gene Takavic timeline"]
    },
    "mike": {
        name: "Mike Ehrmantraut", alias: "The Cleaner", img: "images/mike.jpg",
        element: "Mo", number: 42, status: "Deceased",
        role: "Fixer, Hitman, Former Cop",
        desc: "A former Philadelphia police officer who becomes Gus Fring's head of security and most trusted operative. Mike is a meticulous, no-nonsense professional who values loyalty and precision. He serves as a surrogate grandfather figure to his granddaughter Kaylee.",
        moments: ["Half Measures speech", "Single-handedly takes out cartel soldiers", "Just let me die in peace", "Killed by Walt at the river"]
    },
    "skyler": {
        name: "Skyler White", alias: "Mrs. White", img: "images/skyler white.webp",
        element: "Sr", number: 38, status: "Alive",
        role: "Walt's Wife — Bookkeeper",
        desc: "Walt's wife who gradually discovers and becomes complicit in his drug empire. Initially a supportive spouse, Skyler transforms from victim to reluctant participant, eventually laundering money through a car wash while trying to protect her children.",
        moments: ["I.F.T.", "Happy Birthday Mr. President", "Car wash money laundering", "Pool scene", "Knife fight with Walt"]
    },
    "tuco": {
        name: "Tuco Salamanca", alias: "Tight! Tight!", img: "images/tuco.jpg",
        element: "Ti", number: 22, status: "Deceased",
        role: "Cartel Distributor — Violent Psychopath",
        desc: "An extremely volatile and unpredictable Mexican drug distributor. Tuco's violent temper and erratic behavior make him one of the most dangerous characters in the series. He is a high-ranking member of the Salamanca family cartel.",
        moments: ["Beats No-Doze to death", "Fulminated mercury explosion", "Kidnaps Walt and Jesse", "Shootout with Hank"]
    },
    "hector": {
        name: "Hector Salamanca", alias: "Tio / Ding Ding", img: "images/hector salamomca.jpg",
        element: "Es", number: 99, status: "Deceased",
        role: "Cartel Boss (Retired) — Wheelchair-bound",
        desc: "The patriarch of the Salamanca crime family, left paralyzed and mute after a stroke. Communicates only through a bell on his wheelchair. Despite his disability, Hector's hatred for Gus Fring burns so intensely that he becomes the instrument of Gus's destruction.",
        moments: ["Bell communication", "Refuses to talk to DEA", "History with Gus and Max", "Face Off bombing"]
    },
    "jane": {
        name: "Jane Margolis", alias: "Jesse's Love", img: "images/jane.jpg",
        element: "I", number: 53, status: "Deceased",
        role: "Artist, Recovering Addict, Jesse's Girlfriend",
        desc: "Jesse's neighbor and girlfriend, a talented tattoo artist and recovering heroin addict. Jane's relationship with Jesse leads her back into addiction. Her death — watched and allowed by Walter White — becomes one of the series' most pivotal and morally devastating moments.",
        moments: ["Meets Jesse", "Relapses into heroin", "Blackmails Walt", "Walt watches her die", "Her death causes Wayfarer 515"]
    },
    "todd": {
        name: "Todd Alquist", alias: "Meth Damon / Ricky Hitler", img: "images/todd.jpg",
        element: "Th", number: 90, status: "Deceased",
        role: "Jack Welker's Nephew — Aspiring Cook",
        desc: "A seemingly polite and eager-to-please young man who hides a chilling lack of empathy. Todd works for Vamonos Pest and later becomes Walt's protégé. His calm demeanor while committing horrific acts makes him one of the show's most unsettling characters.",
        moments: ["Shoots Drew Sharp", "Cooks with Walt", "Captures Jesse", "Kills Andrea", "Killed by Jesse in finale"]
    },
    "marie": {
        name: "Marie Schrader", alias: "The Purple One", img: "images/marie.jpg",
        element: "Mg", number: 12, status: "Alive",
        role: "Hank's Wife — Radiologic Technologist",
        desc: "Skyler's sister and Hank's devoted wife. Marie is known for her love of the color purple and her compulsive shoplifting habit. Despite her quirks, she proves to be fiercely loyal to Hank during his recovery and relentless in her pursuit of justice.",
        moments: ["Shoplifting habit", "Cares for Hank after shooting", "Discovers Walt's secret", "Confronts Skyler"]
    },
    "flynn": {
        name: "Walter White Jr.", alias: "Flynn", img: "images/flynn.jpg",
        element: "F", number: 9, status: "Alive",
        role: "Walt and Skyler's Son",
        desc: "Walt and Skyler's teenage son who has cerebral palsy. Initially idolizing his father, Flynn's world is shattered when he learns the truth about Heisenberg. His rejection of Walt in the final episodes represents the ultimate failure of Walt's stated mission to protect his family.",
        moments: ["Breakfast scenes", "Creates SaveWalterWhite.com", "Learns the truth", "Tells Walt to die", "Receives Walt's money"]
    }
};

const EPISODES = {
    1: {
        title: "Season 1", year: "2008", episodes: [
            { ep: 1, title: "Pilot", rating: 9.0, desc: "Walter White, a high school chemistry teacher, discovers he has terminal lung cancer and teams up with former student Jesse Pinkman to manufacture crystal meth." },
            { ep: 2, title: "Cat's in the Bag...", rating: 8.2, desc: "Walt and Jesse must deal with the aftermath of their disastrous first drug deal, including two bodies and a lot of cleanup." },
            { ep: 3, title: "...And the Bag's in the River", rating: 8.4, desc: "Walt faces an impossible moral choice about what to do with their captive, Krazy-8, while Jesse tries to dispose of evidence." },
            { ep: 4, title: "Cancer Man", rating: 8.1, desc: "Walt reveals his cancer diagnosis to his family. Jesse tries to sell meth on his own turf but runs into trouble." },
            { ep: 5, title: "Gray Matter", rating: 8.2, desc: "Walt turns down financial help from his wealthy former business partners, Elliott and Gretchen, and recommits to cooking meth." },
            { ep: 6, title: "Crazy Handful of Nothin'", rating: 9.2, desc: "Walt adopts the Heisenberg persona for the first time and uses fulminated mercury to confront Tuco Salamanca." },
            { ep: 7, title: "A No-Rough-Stuff-Type Deal", rating: 8.6, desc: "Walt and Jesse ramp up production by stealing methylamine. Walt begins to enjoy his double life." }
        ]
    },
    2: {
        title: "Season 2", year: "2009", episodes: [
            { ep: 1, title: "Seven Thirty-Seven", rating: 8.5, desc: "Walt and Jesse face the terrifying reality of working for Tuco. Walt calculates exactly how much money he needs." },
            { ep: 2, title: "Grilled", rating: 9.1, desc: "Tuco kidnaps Walt and Jesse to his desert hideout with Hector Salamanca. Hank tracks them down." },
            { ep: 3, title: "Bit by a Dead Bee", rating: 8.2, desc: "Walt and Jesse create alibis for their disappearance. Walt feigns a fugue state." },
            { ep: 4, title: "Down", rating: 7.8, desc: "Jesse is kicked out of his house and hits rock bottom. Walt's lies begin to strain his marriage." },
            { ep: 5, title: "Breakage", rating: 8.0, desc: "Jesse starts his own distribution network. Hank suffers from PTSD after the Tuco incident." },
            { ep: 6, title: "Peekaboo", rating: 8.6, desc: "Jesse confronts meth addicts who stole his product and discovers their neglected child." },
            { ep: 7, title: "Negro y Azul", rating: 8.3, desc: "The Cartel takes notice of Heisenberg. A narcocorrido ballad tells the tale of the new drug lord." },
            { ep: 8, title: "Better Call Saul", rating: 8.9, desc: "Walt and Jesse hire criminal lawyer Saul Goodman after Badger is arrested by the DEA." },
            { ep: 9, title: "4 Days Out", rating: 9.0, desc: "Believing his cancer is about to kill him, Walt convinces Jesse to cook non-stop in the desert for four days." },
            { ep: 10, title: "Over", rating: 8.1, desc: "Walt's cancer goes into remission. He struggles with his identity without the urgency of dying." },
            { ep: 11, title: "Mandala", rating: 8.8, desc: "Jesse meets Jane Margolis. Saul introduces Walt to Gus Fring at Los Pollos Hermanos." },
            { ep: 12, title: "Phoenix", rating: 9.2, desc: "Jane and Jesse spiral into heroin addiction. Walt watches Jane choke to death and does nothing." },
            { ep: 13, title: "ABQ", rating: 8.9, desc: "Jane's death devastates Jesse. Her grief-stricken father, an air traffic controller, causes a mid-air collision." }
        ]
    },
    3: {
        title: "Season 3", year: "2010", episodes: [
            { ep: 1, title: "No Más", rating: 8.5, desc: "The Cousins arrive from Mexico seeking revenge. Walt and Skyler separate." },
            { ep: 2, title: "Caballo Sin Nombre", rating: 8.6, desc: "Walt refuses to accept the divorce. The Cousins infiltrate Walt's home." },
            { ep: 3, title: "I.F.T.", rating: 8.2, desc: "Skyler retaliates against Walt in a shocking way. Gus offers Walt $3 million for three months of cooking." },
            { ep: 4, title: "Green Light", rating: 8.0, desc: "Walt's obsession with Skyler's affair spirals. Jesse tries to cook Walt's formula alone." },
            { ep: 5, title: "Más", rating: 8.3, desc: "Gus's backstory with the cartel is revealed. Walt accepts the superlab offer." },
            { ep: 6, title: "Sunset", rating: 8.9, desc: "Walt and Jesse's RV must be destroyed. Hank closes in on the Heisenberg case." },
            { ep: 7, title: "One Minute", rating: 9.5, desc: "Hank brutally assaults Jesse. The Cousins ambush Hank in a parking lot in one of the series' most intense scenes." },
            { ep: 8, title: "I See You", rating: 8.7, desc: "Hank fights for his life in the hospital after the Cousins' attack. Jesse cooks alone in the superlab." },
            { ep: 9, title: "Kafkaesque", rating: 8.3, desc: "Jesse realizes Gus is making much more than their cut. Hank begins his difficult recovery." },
            { ep: 10, title: "Fly", rating: 7.6, desc: "A bottle episode. Walt becomes obsessed with a fly contaminating the superlab." },
            { ep: 11, title: "Abiquiu", rating: 8.2, desc: "Jesse begins stealing meth from the lab. Walt grows suspicious of Gus's intentions." },
            { ep: 12, title: "Half Measures", rating: 9.5, desc: "Jesse plans to kill the dealers who murdered Combo. Walt intervenes with devastating consequences — 'Run.'." },
            { ep: 13, title: "Full Measure", rating: 9.6, desc: "Walt orders Jesse to kill Gale Boetticher to make themselves indispensable to Gus." }
        ]
    },
    4: {
        title: "Season 4", year: "2011", episodes: [
            { ep: 1, title: "Box Cutter", rating: 9.2, desc: "Gus sends a terrifying message by slitting Victor's throat with a box cutter in front of Walt and Jesse." },
            { ep: 2, title: "Thirty-Eight Snub", rating: 8.1, desc: "Walt buys an illegal handgun. Jesse throws endless parties to avoid dealing with his guilt." },
            { ep: 3, title: "Open House", rating: 7.7, desc: "Marie's kleptomania resurfaces. Hank discovers evidence at Gale's apartment." },
            { ep: 4, title: "Bullet Points", rating: 8.4, desc: "Hank shows Walt Gale's lab notes with a dedication to 'W.W.' — Walt deflects suspicion." },
            { ep: 5, title: "Shotgun", rating: 8.5, desc: "Gus begins manipulating Jesse, taking him on dangerous missions to turn him against Walt." },
            { ep: 6, title: "Cornered", rating: 8.3, desc: "Walt tells Skyler: 'I am the danger. I am the one who knocks.' A defining Heisenberg moment." },
            { ep: 7, title: "Problem Dog", rating: 8.5, desc: "Jesse attends NA meetings haunted by his killing of Gale. Walt plans to poison Gus." },
            { ep: 8, title: "Hermanos", rating: 9.0, desc: "Gus's origin story — the cartel murders his partner Max, creating his lifelong vendetta." },
            { ep: 9, title: "Bug", rating: 8.6, desc: "Walt plants a bug on Jesse's car. Their alliance fractures as Jesse sides with Gus." },
            { ep: 10, title: "Salud", rating: 9.5, desc: "Gus, Mike, and Jesse travel to Mexico where Gus poisons the entire cartel leadership." },
            { ep: 11, title: "Crawl Space", rating: 9.7, desc: "Walt discovers Skyler gave his money to Ted. His maniacal laughter in the crawl space is iconic." },
            { ep: 12, title: "End Times", rating: 9.3, desc: "Brock is poisoned. Jesse suspects Walt. Walt convinces Jesse that Gus is to blame." },
            { ep: 13, title: "Face Off", rating: 9.9, desc: "Walt uses Hector Salamanca to kill Gus Fring with a pipe bomb. 'I won.'" }
        ]
    },
    5: {
        title: "Season 5", year: "2012–2013", episodes: [
            { ep: 1, title: "Live Free or Die", rating: 8.8, desc: "Walt, Jesse, and Mike use a giant magnet to destroy evidence on Gus's laptop at the police station." },
            { ep: 2, title: "Madrigal", rating: 8.5, desc: "The German conglomerate Madrigal Electromotive is implicated. Mike reluctantly joins Walt and Jesse." },
            { ep: 3, title: "Hazard Pay", rating: 8.5, desc: "The new operation uses Vamonos Pest houses as mobile meth labs. Walt manipulates Jesse's breakup." },
            { ep: 4, title: "Fifty-One", rating: 8.5, desc: "Walt turns 51. Skyler walks into the pool in desperation, revealing the depth of her fear." },
            { ep: 5, title: "Dead Freight", rating: 9.6, desc: "The crew performs an audacious train heist for methylamine. Todd shoots a child witness." },
            { ep: 6, title: "Buyout", rating: 8.8, desc: "Mike and Jesse want out. Walt refuses — 'I'm in the empire business.' The awkward dinner scene." },
            { ep: 7, title: "Say My Name", rating: 9.2, desc: "Walt kills Mike in a moment of rage. 'Say my name.' 'Heisenberg.' 'You're goddamn right.'" },
            { ep: 8, title: "Gliding Over All", rating: 9.3, desc: "Walt builds a massive drug empire. A prison massacre eliminates witnesses. Hank finds the book." },
            { ep: 9, title: "Blood Money", rating: 9.5, desc: "Hank confronts Walt in the garage. 'Tread lightly.' The final battle begins." },
            { ep: 10, title: "Buried", rating: 9.1, desc: "Walt buries his money in the desert. Skyler refuses to help Hank. 'His name is ASAC Schrader.'" },
            { ep: 11, title: "Confessions", rating: 9.5, desc: "Walt creates a fake confession video implicating Hank. Jesse realizes Walt poisoned Brock." },
            { ep: 12, title: "Rabid Dog", rating: 8.8, desc: "Jesse tries to burn down the White house. Hank convinces Jesse to help bring Walt down." },
            { ep: 13, title: "To'hajiilee", rating: 9.7, desc: "Hank arrests Walt in the desert. Jack's gang arrives. A firefight erupts." },
            { ep: 14, title: "Ozymandias", rating: 10.0, desc: "The highest-rated TV episode in history. Hank dies. Walt kidnaps Holly. The family shatters completely." },
            { ep: 15, title: "Granite State", rating: 9.5, desc: "Walt hides in New Hampshire. Jesse is enslaved by Todd. Walt nearly gives up." },
            { ep: 16, title: "Felina", rating: 9.9, desc: "Walt returns to rescue Jesse and tie up loose ends. He admits the truth to Skyler. He dies in the lab." }
        ]
    }
};

const SCIENCE_DATA = [
    {
        title: "Methamphetamine Synthesis",
        formula: "C₁₀H₁₅N",
        icon: "🔬",
        desc: "Walt's signature blue meth uses a reductive amination process starting with phenylacetone (P2P). This method, while harder than pseudoephedrine reduction, produces a racemic mixture. Walt's genius was achieving 99.1% purity — an almost impossibly high yield that gave the product its distinctive blue color.",
        accuracy: "Mostly Accurate — The P2P method is a real synthesis route. However, pure meth is actually colorless; the blue tint was a creative choice by Vince Gilligan."
    },
    {
        title: "Fulminated Mercury",
        formula: "Hg(CNO)₂",
        icon: "💥",
        desc: "Walt uses fulminated mercury crystals disguised as meth to create an explosion in Tuco's office. He throws a crystal at the ground, causing a massive detonation that shatters windows and injures Tuco's men.",
        accuracy: "Partially Accurate — Fulminated mercury IS a real primary explosive used in blasting caps. However, the amount Walt used would NOT create that large an explosion, and throwing it might not detonate it reliably."
    },
    {
        title: "Ricin Poison",
        formula: "C₃₀H₄₆N₂O₉ (Ricin A-chain)",
        icon: "☠️",
        desc: "Walt produces ricin from castor beans — a deadly toxin that inhibits protein synthesis in cells. The ricin plot spans almost the entire series: first intended for Tuco, later for Gus, Lydia, and it plays a role in Brock's poisoning misdirection.",
        accuracy: "Accurate — Ricin can indeed be extracted from castor beans. It IS one of the most toxic biological substances. The symptoms and lethality depicted are largely correct."
    },
    {
        title: "Hydrofluoric Acid (HF)",
        formula: "HF",
        icon: "🧪",
        desc: "Walt instructs Jesse to dissolve Emilio's body using hydrofluoric acid in a specific plastic container. Jesse ignores the plastic instruction and uses his bathtub instead — the acid eats through the tub, the floor, and deposits the remains into the room below.",
        accuracy: "Exaggerated — HF does dissolve organic tissue and is extremely dangerous, but it would NOT dissolve a bathtub or floor that quickly. MythBusters confirmed it wouldn't eat through a bathtub."
    },
    {
        title: "Thermite (Iron Oxide + Aluminium)",
        formula: "Fe₂O₃ + 2Al → 2Fe + Al₂O₃",
        icon: "🔥",
        desc: "Walt creates thermite using iron oxide from an Etch A Sketch toy and aluminum powder to cut through a high-security lock at a chemical warehouse to steal methylamine.",
        accuracy: "Accurate — Thermite reactions are real and produce temperatures over 2,500°C. The Etch A Sketch iron oxide source is creative but plausible."
    },
    {
        title: "Lily of the Valley Poisoning",
        formula: "Convallatoxin (C₂₉H₄₂O₁₀)",
        icon: "🌿",
        desc: "Walt poisons Brock Cantillo with Lily of the Valley berries, mimicking ricin symptoms to manipulate Jesse into helping him kill Gus Fring. The plant is shown in Walt's backyard in the final shot of Season 4.",
        accuracy: "Accurate — Lily of the Valley IS toxic and can cause symptoms similar to what Brock experienced. The cardiac glycosides it contains can be fatal, especially to children."
    },
    {
        title: "Mercury Fulminate vs Crystal Meth",
        formula: "Visual Deception",
        icon: "💎",
        desc: "Walt exploits the visual similarity between fulminated mercury crystals and crystal meth to deceive Tuco. This scene demonstrates Walt's use of chemistry as a weapon and his willingness to risk his life.",
        accuracy: "Creative Liberty — While both are crystalline, an experienced drug dealer would likely notice the difference in appearance and weight."
    },
    {
        title: "Phosphine Gas",
        formula: "PH₃",
        icon: "⚗️",
        desc: "In the pilot, Walt kills Emilio and incapacitates Krazy-8 by creating phosphine gas in the RV lab. He combines red phosphorus with heat during the cook, releasing the deadly gas while protecting himself with a basic respirator.",
        accuracy: "Accurate — Phosphine gas IS a byproduct of certain chemical processes involving red phosphorus. It is extremely toxic and can be lethal in enclosed spaces."
    }
];

const QUIZ_QUESTIONS = [
    { q: "What is Walter White's street name?", options: ["The Cook", "Heisenberg", "The Professor", "Blue Sky"], answer: 1 },
    { q: "What is the name of Gus Fring's restaurant chain?", options: ["Pollos Locos", "Los Pollos Hermanos", "El Pollo Grande", "Chicken Brothers"], answer: 1 },
    { q: "What element does Walt use to explode Tuco's office?", options: ["Thermite", "Phosphine gas", "Fulminated mercury", "Nitroglycerin"], answer: 2 },
    { q: "What is the purity level of Walt's blue meth?", options: ["95.0%", "96.2%", "99.1%", "100%"], answer: 2 },
    { q: "What book does Hank find in Walt's bathroom?", options: ["Chemistry 101", "The Art of War", "Leaves of Grass", "On the Road"], answer: 2 },
    { q: "What acid does Jesse use in the bathtub scene?", options: ["Sulfuric acid", "Hydrochloric acid", "Hydrofluoric acid", "Nitric acid"], answer: 2 },
    { q: "What is Saul Goodman's real name?", options: ["Jimmy McGill", "James Morgan", "Slippin' Jimmy", "Gene Takavic"], answer: 0 },
    { q: "What is the name of the Season 5B premiere episode?", options: ["Ozymandias", "Blood Money", "Felina", "Granite State"], answer: 1 },
    { q: "Who kills Gus Fring?", options: ["Walt directly", "Hector Salamanca's bomb", "Jesse Pinkman", "Mike Ehrmantraut"], answer: 1 },
    { q: "What poison does Walt extract from castor beans?", options: ["Cyanide", "Arsenic", "Ricin", "Anthrax"], answer: 2 },
    { q: "What does Walt use to destroy Gus's laptop?", options: ["Thermite", "A giant magnet", "An EMP", "He hacks it"], answer: 1 },
    { q: "What is the highest-rated Breaking Bad episode on IMDB?", options: ["Felina", "Face Off", "Ozymandias", "Full Measure"], answer: 2 },
    { q: "What is Jesse Pinkman's catchphrase?", options: ["Yo, science!", "Yeah Mr. White! Yeah science!", "Science, bitch!", "Chemistry rules!"], answer: 1 },
    { q: "How does Hank die?", options: ["Poisoned", "Shot by Jack Welker", "Car bomb", "Overdose"], answer: 1 },
    { q: "What vehicle do Walt and Jesse originally cook in?", options: ["A van", "A Winnebago RV", "A school bus", "A trailer"], answer: 1 },
    { q: "What color is Marie Schrader obsessed with?", options: ["Blue", "Green", "Purple", "Yellow"], answer: 2 },
    { q: "What is the name of the episode where Walt says 'I am the one who knocks'?", options: ["Cornered", "Box Cutter", "Face Off", "Crawl Space"], answer: 0 },
    { q: "What plant does Walt use to poison Brock?", options: ["Nightshade", "Oleander", "Lily of the Valley", "Foxglove"], answer: 2 },
    { q: "How many episodes are in the entire series?", options: ["52", "58", "62", "64"], answer: 2 },
    { q: "What is the name of the final episode?", options: ["Ozymandias", "Granite State", "Face Off", "Felina"], answer: 3 }
];

const CHATBOT_KNOWLEDGE = {
    greetings: ["Yo! Welcome to the Breaking Bad universe. What do you want to know?", "Say my name... just kidding. Ask me anything about Breaking Bad!", "I am the one who answers. What's your question?"],
    walter: "Walter Hartwell White is a high-school chemistry teacher diagnosed with Stage III lung cancer. He turns to manufacturing methamphetamine with former student Jesse Pinkman to secure his family's future. He adopts the alias 'Heisenberg' and builds a drug empire in Albuquerque, New Mexico.",
    jesse: "Jesse Bruce Pinkman is a small-time meth dealer and former student of Walter White. Despite his rough exterior and slang-heavy speech, Jesse has a strong moral compass. He's Walt's partner throughout the series and arguably the character who suffers the most.",
    gus: "Gustavo 'Gus' Fring is the main antagonist of Seasons 3-4. He runs Los Pollos Hermanos as a front for his meth distribution empire. Originally from Chile, Gus is cold, calculating, and patient — the perfect foil to Walt's impulsiveness.",
    hank: "Henry 'Hank' Schrader is Walt's brother-in-law and a DEA agent obsessed with catching Heisenberg. He's one of the most dedicated law enforcement officers on TV, and his discovery of Walt's secret is one of the show's most pivotal moments.",
    saul: "Saul Goodman (born Jimmy McGill) is a criminal lawyer known for his flashy ads and flexible ethics. He's the connective tissue of the criminal underworld in Albuquerque, and his story is expanded in the prequel series 'Better Call Saul.'",
    skyler: "Skyler White is Walt's wife who slowly discovers his criminal activities. She becomes complicit by laundering money through the A1A Car Wash. Her character arc explores what happens to a family caught in the orbit of a drug kingpin.",
    mike: "Mike Ehrmantraut is a former Philadelphia cop turned Gus Fring's fixer. He's methodical, loyal, and deadly. His 'half measures' speech to Walt is one of the most memorable monologues in the series.",
    ending: "In the final episode 'Felina', Walt returns to Albuquerque. He rigs an M60 machine gun in his car trunk to kill Jack's gang, frees Jesse, admits to Skyler that he did it all for himself ('I liked it. I was good at it.'), and dies in the meth lab as police arrive.",
    bluesky: "Blue Sky is the street name for Walt's signature blue methamphetamine. It achieves 99.1% purity using a P2P (phenylacetone) synthesis method instead of pseudoephedrine. The blue color became the product's trademark across the Southwest and eventually internationally.",
    lospollos: "Los Pollos Hermanos ('The Chicken Brothers') is a fast-food chain founded by Gus Fring and his partner Max Arciniega. It serves as the front for Gus's meth distribution network. The restaurant is featured prominently throughout Seasons 2-4.",
    ricin: "Ricin is a deadly poison Walt extracts from castor beans. It appears throughout the series: first intended for Tuco, then Gus, and finally used by Walt to kill Lydia Rodarte-Quayle in the series finale by putting it in her Stevia.",
    betterCallSaul: "Better Call Saul is the prequel/sequel series following Jimmy McGill's transformation into Saul Goodman. It ran for 6 seasons (2015-2022) and is widely considered one of the greatest TV shows ever made, alongside Breaking Bad.",
    elCamino: "El Camino: A Breaking Bad Movie (2019) follows Jesse Pinkman's escape after the events of the series finale. Jesse must evade police, deal with old enemies, and find a way to start a new life in Alaska.",
    default: "I'm not sure about that specific topic, but I know a LOT about Breaking Bad! Try asking about characters (Walter, Jesse, Gus, Hank, Saul, Skyler, Mike), the ending, Blue Sky meth, Los Pollos Hermanos, ricin, Better Call Saul, or El Camino."
};
