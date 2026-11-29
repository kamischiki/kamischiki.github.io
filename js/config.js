const SITE_CONFIG = {

  name:     "Hanna Kamyshanska",
  initials: "H.K.",
  tagline:  "Artist & data scientist. Complex → simple → hand-drawn.",
  location: "Frankfurt",


  about: `
  <br>
    I paint in oil and charcoal — landscapes, portraits, still life — and work as a data scientist. 
    Both are about looking past what you expect to see and finding what's actually there.
    <br><br>
I built Proyav when I couldn't find the drawing tool I wanted: one that helps you see your own work with fresh eyes.
<br><br>And I built Arkusch because my plant collection kept growing and I needed a way to keep track of it.
<br><br>
During my PhD in computational neuroscience and years in industry I kept noticing: the best explanations are never in the official guides — they're scribbled in the margins, hidden in analogies, mapped from unexpected connections. And so my sketch notes were born — translating "boring" ideas from tech, business, and design into something you can understand in a glance.
<br><br>
Based in Frankfurt.
  `,
 
  tags: [],

  links: {
    medium:   "https://medium.com/@MarginsExplained",
    youtube:   "https://www.youtube.com/@MarginsExplained",
    youtube_ua: "https://www.youtube.com/@napolyah_sketches",
    instagram: "https://www.instagram.com/hannakamyshanska/", // Add your Instagram link here
  },

  heroImages: [
    { src: "images/paintings/frogs.jpg",  caption: "The Imposter — oil on canvas" },
    { src: "images/drawings/besy.jpeg",  caption: "Besy — charcoal on paper" },
    { src: "images/paintings/pond.jpeg",  caption: "Reflection of Stillness — oil on canvas" },
  ],

  paintings: [
    { src: "images/paintings/frogs.jpg", title: "The Imposter", medium: "Oil on canvas" },
    { src: "images/paintings/phlox.jpg", title: "Phlox (Homage to Kramskoi)", medium: "Oil on canvas" },
    { src: "images/paintings/pond.jpeg", title: "Reflection of Stillness", medium: "Oil on canvas" },
    { src: "images/paintings/apple_blossom.jpg", title: "Apple Blossom", medium: "Oil on canvas" },
        { src: "images/paintings/bumblebee.jpg", title: "Bumblebee", medium: "Oil on canvas" },
    { src: "images/paintings/cyclamen.jpeg", title: "Cyclamen", medium: "Oil on canvas" },
    { src: "images/paintings/Wetlands1.jpeg", title: "Heart of the Swamp", medium: "Oil on canvas" },
    { src: "images/paintings/Wetlands2.jpg", title: "The Flooded Grove", medium: "Oil on canvas" },
    { src: "images/paintings/winter.jpeg", title: "Winter forest", medium: "Oil on canvas" },
    { src: "images/paintings/deep_forest.jpeg", title: "Deep Forest", medium: "Acrylic on canvas" },
    { src: "images/paintings/silent_waters.jpeg", title: "Silent Waters, Drifting Skies", medium: "Oil on canvas" },
    { src: "images/paintings/above.jpeg", title: "From Above", medium: "Oil on canvas" },
    { src: "images/paintings/below.jpeg", title: "From Below", medium: "Oil on canvas" },
    { src: "images/paintings/storm.png", title: "Storm", medium: "Acrylic on canvas" },
    { src: "images/paintings/still.jpeg", title: "Still", medium: "Acrylic on canvas" },
        { src: "images/paintings/nasturtium.jpeg", title: "Nasturtium", medium: "Oil on canvas" },
    { src: "images/paintings/resilience.jpeg", title: "Resilience", medium: "Oil on canvas" },
        { src: "images/paintings/perspective.jpeg", title: "The Perspective", medium: "Oil on canvas" },
    { src: "images/paintings/crashout.jpeg", title: "Crashout", medium: "Oil on canvas" },
  ],

drawings: [
    {src: "images/drawings/ola.png",title: "Ola", medium: "Graphite on paper",},
    {src: "images/drawings/besy.jpeg",title: "Besy", medium: "Charcoal on paper",},
    {src: "images/drawings/liliya.jpeg",title: "Liliya", medium: "Charcoal on paper",},
  // bulk entries via map
  ...["akt_study_1.jpg"].map((src, i) => ({
    src: `images/drawings/${src}`,
    title: `Drawing ${i + 1}`,
    medium: "Charcoal on paper",
  })),

  // one-off with its own title and medium
  {
    src: "images/drawings/portrait_study.png",
    title: "Portrait Study",
    medium: "Charcoal on paper",
  },
],
// ----------------- SKETCHNOTES -------------------------
   sketchNotes: [
           {
      title:     "Technical Debt",
      topic:     "Tech",
      desc:      "They are in the walls...",
      thumbnail: "images/sketchnotes/tech_debt.png",        // drop your image here
      youtube:   "https://youtu.be/nP2n61zexs4?si=BRvENFNudyoL9M6-",
      youtubeUa: "https://youtu.be/DCGh4TKvwdM?si=-o2xBCbYr0UEjsj4",
      medium:    "https://medium.com/code-like-a-girl/technical-debt-9c4092051bec",
    },    
    {
      title:     "Agile Babel Fish",
      topic:     "Methods",
      desc:      "The fears behind agile methodologies",
      thumbnail: "images/sketchnotes/agile-babelfish.jpeg",        // drop your image here
      youtube:   "https://youtu.be/RCCrWs2AJAM?si=EtKpIw-ExkBBn8eJ",
      youtubeUa: "",
      medium:    "https://medium.com/code-like-a-girl/what-nobody-tells-phds-about-agile-68c17c2c74d3",
    },
        {
      title:     "Definition of Done",
      topic:     "Tech",
      desc:      "A Million-Dollar Problem",
      thumbnail: "images/sketchnotes/DoD.png",        // drop your image here
      youtube:   "https://youtu.be/ixuZ-Vet3Rw?si=Mpotp42lYiFyxaeL",
      youtubeUa: "https://youtu.be/zB5cwpzrmx8?si=yyRle0MdBi6lAdG3",
      medium:    "https://medium.com/design-bootcamp/defining-good-enough-is-a-million-dollar-problem-2a2bc24c25b5",
    },
        {
      title:     "Disruptive innovation",
      topic:     "Business",
      desc:      "Why established companies keep missing the next big thing.",
      thumbnail: "images/sketchnotes/disruptive_tech.jpeg",  // drop your image here
      youtube:   "https://youtu.be/DFUmg-OsmCU?si=oxZ7ieZerdnspNzU",
      youtubeUa: "https://youtu.be/Mz0eeeo2wtg?si=2t9GEounvFp1S3ds", 
      medium:    "https://medium.com/design-bootcamp/the-thing-that-isnt-a-threat-c07fbadac8eb",
    },
        {
      title:     "Why Scrum works",
      topic:     "Methods",
      desc:      "The Athlets approach to agile project management.",
      thumbnail: "images/sketchnotes/scrum.jpeg",  // drop your image here
      youtube:   "https://youtu.be/yfQ46hTQ_u0?si=eYWKj-IVDXWvIBuP",
      youtubeUa: "https://youtu.be/hUjY055TPk4?si=-fuZkOjOvSIlIs0L",  
      medium:    "https://medium.com/@MarginsExplained/why-scrum-works-842e5f9d4aba",
    },
    {
      title:     "How Machine Learning works",
      topic:     "Tech",
      desc:      "",
      thumbnail: "images/sketchnotes/ml.jpeg",  // drop your image here
      youtube:   "https://youtu.be/7Ga-PpEnVeg?si=cwDjsonTZdVv8ZcH",
      youtubeUa: "https://youtu.be/7RO07QAHC7w?si=ovaV2GpPDbZAHXr9",   
      medium:    "https://medium.com/@MarginsExplained/how-we-teach-machines-to-think-748d39981226",
    },
    {
      title:     "Why Your To-Do List Has Zombies (and How to Kill Them)",
      topic:     "Thinking",
      desc:      "",
      thumbnail: "images/sketchnotes/zombie_tasks.png",     
      youtube:   "https://youtu.be/W5Gk_X1OWbE?si=nA1iTjKYyd-e-HLl",
      youtubeUa: "https://youtu.be/0CWujjJWUx4?si=JW2KdJZt5JGUXCyd",
      medium:    "https://medium.com/no-time/why-your-todo-tasks-wont-die-and-how-to-kill-them-cd818ce0aa10",
    },
    {
      title:     "5 Whys",
      topic:     "Thinking",
      desc:      "A simple tool for getting to the root of a problem.",
      thumbnail: "images/sketchnotes/5why.jpeg",        // drop your image here
      youtube:   "https://youtu.be/18zzv5mtoB0?si=RZdEV0Y5UDlbH3E_",
      youtubeUa: "https://youtu.be/LH-c3aUKgIU?si=Xm6ZSdxRJ03mVYR3",
      medium:    "",
    },
        {
      title:     "Design Sprint",
      topic:     "Methods",
      desc:      "How to get from problem to tested prototype in 5 days.",
      thumbnail: "images/sketchnotes/design_sprint.jpeg",        // drop your image here
      youtube:   "https://youtu.be/6p7WWpJLc3M?si=mgoywbXBc8oMvD9h",
      youtubeUa: "https://youtu.be/1_guS7BtScY?si=onHhSQkMmJ0G-Cdj",
      medium:    "https://medium.com/design-bootcamp/major-tom-to-ground-control-stop-wasting-months-on-bad-ideas-a6f587907266",
    },
            {
      title:     "Jobs to Be Done",
      topic:     "Business",
      desc:     "Why people really buy things.",
      thumbnail: "images/sketchnotes/JTBD.jpeg",        // drop your image here
      youtube:   "https://youtu.be/tuCOjql6cqM?si=x3r58LMOobTqOQkf",
      youtubeUa: "https://youtu.be/EJNpGujHBVE?si=Nc9y0Q8cfHWL4nDT",
      medium:    "",
    },
  ],
  
// ----------------- APPS -------------------------
  // One entry per app; each becomes its own section on the page.
  // Anchors: #proyav, #arkusch (from `id`); the nav "Apps" dropdown is built from this list too.
  // `logo` is optional. Leave `screens` empty to hide the screenshot row,
  // leave `appstore` empty to hide the download button.
  apps: [
    {
      id: "proyav",
      name: "Proyav",
      logo: "images/proyav/logo.png",
      subtitle: "proh-yav · Прояв · revelation, manifestation, display, development",
      tagline: "A drawing aid built by an artist, for artists.",
      appstore: "https://apps.apple.com/de/app/proyav-artist-drawing-aid/id6761647351",
      buttonLabel: "Download for iPhone &amp; iPad",
      desc: `Your brain is a liar. It fills in what it expects to see — not what's actually there. That's why your teacher's eye catches what yours misses.

PROYAV gives you that second eye. Mid-session, on your own, whenever you need it. Point your camera at your reference or your artwork and see it differently.`,
      features: [
        { heading: "SEE",     text: "Flip horizontal, vertical, rotate. Your brain can't lie about a reversed image." },
        { heading: "MEASURE", text: "Overlay the golden ratio spiral, Loomis head, or figure canon directly onto your work." },
        { heading: "FEEL",    text: "Blur your drawing to see values. Push contrast or switch to grayscale to reveal structure." },
        { heading: "TRAIN",   text: "A daily prompt. A dot for every day you showed up. 500 prompts across 14 topics." },
        { heading: "OFFLINE BY DESIGN",   text: "No cloud. No accounts. No subscription. Your drawings stay on your phone. " }
      ],
      screens: [
        "images/proyav/Slice%201.png",
        "images/proyav/Slice%202.png",
        "images/proyav/Slice%203.png",
        "images/proyav/Slice%204.png",
        "images/proyav/Slice%205.png",
      ],
    },

    {
      id: "arkusch",
      name: "Arkusch",
      logo: "images/arkusch/logo.webp",
      subtitle: "ar-koosh · Аркуш · sheet of paper, leaf, page",
      tagline: "Index for plant collectors",
      appstore: "https://apps.apple.com/de/app/arkusch/id6786742492",
      buttonLabel: "Download for iPhone, iPad &amp; Mac",
      desc: `A flexible plant catalogue for the details serious collectors care about: lineage, locations, history, purchase records, video notes, and more.

Arkusch keeps your collection searchable and organized across iPhone, iPad, and Mac.`,
      features: [
        { heading: "CATALOGUE", text: "Give every plant a searchable record with photos, cultivar, video notes, and custom fields for lineage, soil pH, costs, or anything else." },
        { heading: "LOCATIONS", text: "Group plants by room, bed, or area. PRO adds GPS pins and nearby-plant notes for outdoor collections." },
        { heading: "PLANT HISTORY", text: "Log repotting, treatments, growth, purchases, and sales; set custom reminders with your own instructions." },
        { heading: "CSV & BACKUPS", text: "Import your existing spreadsheet and export your collection and media whenever you need a backup or want to move." },
        { heading: "SYNC & PRIVACY", text: "Optionally sync across iPhone, iPad, and Mac with iCloud. Your collection is stored on your device; no account is needed." },
      ],
      links: [
        { href: "https://arkusch.kamischiki.de/", label: "Explore the Arkusch website" },
      ],
      screens: [
        "images/arkusch/Slice%201.webp",
        "images/arkusch/Slice%202.webp",
        "images/arkusch/Slice%204.webp",
        "images/arkusch/Slice%205.webp",
        "images/arkusch/Slice%206.webp",
      ],
    },
  ],

  profilePhoto: "bio_foto_tall.jpg",

  formspreeEndpoint: "",

};