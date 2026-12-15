/* =====================================================================
   LAB WEBSITE CONTENT: this is the only file you need to edit.
   =====================================================================

   HOW TO EDIT (on github.com: open this file, click the pencil icon):
   - Change only the text that is inside the "quote marks".
   - Keep the commas at the end of lines, and keep the { } and [ ] brackets.
   - To ADD a person or data set: copy one whole { ... }, block (including
     the comma after the closing brace) and paste it right below.
   - To REMOVE one: delete its whole { ... }, block.
   - To leave something blank, use empty quotes: ""
   - If the page goes blank after an edit, a comma or quote mark is missing.
     The page will show a message pointing to this file.

   PHOTOS:
   - Upload headshots into the  images/people/  folder.
   - Then type the file name in that person's  photo: ""  line,
     for example  photo: "emelly.jpg".  Square photos look best.
   - Leave photo: "" empty to show a gray placeholder.
   ===================================================================== */

const LAB = {

  /* ---------- Main page ---------- */
  name: "Marine Ecology Technology Hub",
  logo: "logo.svg",          // upload your logo to the images/ folder, then type its file name here, e.g. "logo.png"
  topLine: "UCLA Department of Geography · PI Kyle Cavanaugh",
  tagline: "Coastal ecology and remote sensing in the UCLA Department of Geography and the Institute of the Environment & Sustainability.",
  address: "Department of Geography, University of California, Los Angeles · Los Angeles, CA 90095",
  contactEmail: "EMAIL@ucla.edu",        // where the "Contact the lab" button sends email
  // Google Form for lab members to add or update their info (headshot, website, Scholar, affiliation).
  // Paste the form's "Send" link between the quotes. Leave "" to hide the link.
  memberFormUrl: "https://docs.google.com/forms/d/1YCp_5QPwlJmHfp3mOTCEeTPiDfESMMASYrXjhB0X_dQ/viewform",

  /* ---------- 1. Research (about 100 words) ---------- */
  research: "We study how coastal ecosystems respond to a changing ocean and climate, from giant kelp forests and mangroves to sandy beaches and dunes. We combine satellite, aerial and drone imagery with field surveys and long-term records to track how these ecosystems grow, decline and recover across entire coastlines and over decades. We share our maps, data and tools openly to support the conservation, restoration and management of nearshore environments.",

  // What we highlight: shown as a short list under the research text. Add, remove or reorder freely.
  researchFocus: [
    { title: "Kelp mapping", text: "We produce detailed kelp canopy maps from satellite, UAV and drone imagery, covering everything from single reefs to entire coastlines." },
    { title: "Coastal ecology & morphology", text: "We survey beaches and dunes and map the beach wet/dry line to track how shorelines change over time." },
    { title: "Remote sensing of nearshore change", text: "We use a variety of remote sensing tools to measure environmental change in nearshore environments." },
  ],
  researchTopics: ["Giant kelp", "Mangroves", "Beaches & dunes", "Satellite remote sensing", "Drones (UAV)", "Climate change"],

  /* ---------- How we work (the section with the ROV photo) ---------- */
  tools: [
    {
      name: "Drones",
      text: "Drones give us centimeter-scale views of kelp canopy and coastal habitats. Most of the photos on this page were taken by our drones.",
    },
    {
      name: "Satellites",
      text: "Decades of Landsat and other satellite imagery let us follow kelp forests and mangroves across whole coastlines and through time.",
    },
    {
      name: "Underwater ROVs",
      text: "Remotely operated vehicles take us below the surface, where drones and satellites can't see.",
    },
  ],

  /* ---------- 2. Current lab members ---------- */
  members: [
    {
      name: "Kyle Cavanaugh",
      role: "Principal Investigator · Professor of Geography",
      photo: "kyle-cavanaugh.jpg",
      bio: "Kyle Cavanaugh is a professor at the UCLA Institute of the Environment and Sustainability and the UCLA Geography Department. He studies the drivers and consequences of changes in coastal foundation species such as giant kelp forests and mangroves. Cavanaugh is especially interested in what controls large-scale changes in the distribution and abundance of these species. Much of his research utilizes remote sensing (e.g. satellite, aerial and UAV imagery) to document ecological change over large space and time scales. Cavanaugh was a postdoctoral researcher at the Smithsonian Environmental Research Center, examining how coastal ecosystems respond to climate variability and direct human impacts. He likes to observe coastal ecosystems from a variety of perspectives: under the sea, waist deep in a mangrove swamp or via a satellite orbiting 700 km above the earth.",
      email: "",
      scholar: "",
      openalex: "A5034804681",   // OpenAlex author ID: used to list this person's first-author papers automatically
    },
    {
      name: "Billie A. Beckley",
      role: "Postdoctoral Researcher",
      photo: "billie.jpg",
      bio: "",
      email: "",
      scholar: "https://scholar.google.com/citations?user=DdXZDboAAAAJ&hl=en",
      openalex: "A5009852997",   // OpenAlex author ID: used to list this person's first-author papers automatically
    },
    {
      name: "Emelly M. Ortiz-Villa",
      role: "PhD Student",
      photo: "emelly.jpg",
      bio: "",
      email: "",
      scholar: "",
      openalex: "A5119341036",   // OpenAlex author ID: used to list this person's first-author papers automatically
    },
    {
      name: "Lori Berberian",
      role: "PhD Student",
      photo: "lori.jpg",
      bio: "Lori studies how changes in ocean water quality and clarity affect kelp forests. BA Geology, Occidental College; MS Earth Science, UC Santa Barbara.",
      email: "",
      scholar: "https://scholar.google.com/citations?user=DTJRZF8AAAAJ&hl=en",
      website: "https://loriazniveberberian.github.io/",
      openalex: "A5010826756",   // OpenAlex author ID: used to list this person's first-author papers automatically
    },
    {
      name: "Maximilian (Max) Callahan",
      role: "Master's Student",
      photo: "",
      bio: "",
      email: "",
      scholar: "",
      openalex: "A5147260458",   // OpenAlex author ID: used to list this person's first-author papers automatically
    },
    {
      name: "Kyle Dorman",
      role: "Lab Consultant",
      photo: "",
      bio: "",
      email: "",
      scholar: "",
      github: "https://github.com/kyle-dorman",   // optional: GitHub profile link
      openalex: "",
    },
  ],

  /* ---------- 3. Former lab members (oldest first) ---------- */
  formerMembers: [
    {
      name: "Katherine (Kate) Cavanaugh",
      role: "Former PhD Student, then Postdoctoral Researcher",
      photo: "kate.jpg",
      nowAt: "",
      scholar: "https://scholar.google.com/citations?user=Luu6YqYAAAAJ&hl=en",
      openalex: "A5110813274",   // recent alum: her new first-author papers still appear in Recent publications. Delete this line to stop.
    },
    {
      name: "Kyle Emery",
      role: "Former Postdoctoral Researcher",
      photo: "kyle-emery.jpg",
      nowAt: "",
      scholar: "https://scholar.google.com/citations?user=w-Bs5WQAAAAJ&hl=en",
    },
    {
      name: "Henry Houskeeper",
      role: "Former Postdoctoral Researcher",
      photo: "henry.jpg",
      nowAt: "",
      scholar: "https://scholar.google.com/citations?user=gFGL2hwAAAAJ&hl=en",
    },
    {
      name: "Tom Bell",
      role: "Former Postdoctoral Researcher (2016–2018)",
      photo: "tom.jpg",
      nowAt: "Associate Professor, School for Marine Science and Technology, UMass Dartmouth",
      bio: "Uses satellite remote sensing to study kelp forests and coastal ecosystems.",
      website: "https://www.tomwbell.net/",
      scholar: "https://scholar.google.com/citations?user=pGPS-JkAAAAJ&hl=en",
    },
    {
      name: "Ariadne Reynolds",
      role: "Former Lab Member",
      photo: "",
      nowAt: "Marine ecology researcher in sustainable seafood & aquaculture policy and science communication",
      scholar: "",
    },
  ],

  /* ---------- Publications ---------- */
  // Recent publications: papers from the last 2 years (this year and last year), newest first.
  // Papers listed here move down to "Selected publications" by themselves once they are older than that.
  // New first-author papers by current members (and alumni with an openalex ID) are added automatically.
  recentPublications: [
    {
      authors: "Cavanaugh, K.C., Cavanaugh, K.C., Berberian, L.A., Ortiz-Villa, E.M., Callahan, M.C., Leung, M.",
      year: "2026",
      title: "High-resolution Planet Dove data identify local drivers of kelp canopy persistence",
      journal: "Communications Earth & Environment 7: 137",
      link: "https://doi.org/10.1038/s43247-025-03134-y",
    },
    {
      authors: "Ortiz-Villa, E.M., Rassweiler, A., Caselle, J.E., Cavanaugh, K.C., Arafeh-Dalmau, N., Bell, T.W., Cavanaugh, K.C.",
      year: "2025",
      title: "Marine protected areas enhance climate resilience to severe marine heatwaves for kelp forests",
      journal: "Journal of Applied Ecology 62(9): 2439–2453",
      link: "https://doi.org/10.1111/1365-2664.70112",
    },
    {
      authors: "Cavanaugh, K.C., Bell, T.W., Aerni, K.E., Byrnes, J.E.K., McCammon, S., Smith, M.M.",
      year: "2025",
      title: "New technologies for monitoring coastal ecosystem dynamics",
      journal: "Annual Review of Marine Science 17",
      link: "https://doi.org/10.1146/annurev-marine-040523-020221",
    },
    {
      authors: "Emery, K.A., Dugan, J.E., Miller, R.J., Hubbard, D.M., Madden, J.R., Cavanaugh, K.C.",
      year: "2025",
      title: "Deciphering spatial scales of connectivity in a subsidy-dependent coastal ecosystem",
      journal: "Communications Biology 8: 949",
      link: "https://doi.org/10.1038/s42003-025-08354-8",
    },
  ],

  // Selected publications: key papers, shown under Recent publications, in this order.
  featuredPublications: [
    {
      authors: "Houskeeper, H.F., Hooker, S.B., Cavanaugh, K.C.",
      year: "2022",
      title: "Spectrally simplified approach for leveraging legacy geostationary oceanic observations",
      journal: "Applied Optics 61(27): 7966–7977",
      link: "https://doi.org/10.1364/AO.465491",
    },
    {
      authors: "Bell, T.W., Okin, G.S., Cavanaugh, K.C., Hochberg, E.J.",
      year: "2020",
      title: "Impact of water characteristics on the discrimination of benthic cover in and around coral reefs from imaging spectrometer data",
      journal: "Remote Sensing of Environment 239: 111631",
      link: "https://doi.org/10.1016/j.rse.2019.111631",
    },
    {
      authors: "Cavanaugh, K.C., Reed, D.C., Bell, T.W., Castorani, M.C.N., Beas-Luna, R.",
      year: "2019",
      title: "Spatial variability in the resistance and resilience of giant kelp in southern and Baja California to a multiyear heatwave",
      journal: "Frontiers in Marine Science 6: 413",
      link: "https://doi.org/10.3389/fmars.2019.00413",
    },
    {
      authors: "Cavanaugh, K.C., Osland, M.J., Bardou, R., Hinojosa-Arango, G., López-Vivas, J.M., Parker, J.D., Rovai, A.S.",
      year: "2018",
      title: "Sensitivity of mangrove range limits to climate variability",
      journal: "Global Ecology and Biogeography 27(8)",
      link: "https://doi.org/10.1111/geb.12751",
    },
    {
      authors: "Cavanaugh, K.C., Kellner, J.R., Forde, A.J., Gruner, D.S., Parker, J.D., Rodriguez, W., Feller, I.C.",
      year: "2014",
      title: "Poleward expansion of mangroves is a threshold response to decreased frequency of extreme cold events",
      journal: "PNAS 111(2): 723–727",
      link: "https://doi.org/10.1073/pnas.1315800111",
    },
    {
      authors: "Cavanaugh, K.C., Kendall, B.E., Siegel, D.A., Reed, D.C., Alberto, F., Assis, J.",
      year: "2013",
      title: "Synchrony in dynamics of giant kelp forests is driven by both local recruitment and regional environmental controls",
      journal: "Ecology 94(2)",
      link: "https://doi.org/10.1890/12-0268.1",
    },
  ],

  // Automatic additions to Recent publications, from OpenAlex (a free scholarly database):
  // first-author papers by anyone in members or formerMembers who has an openalex ID.
  autoPublications: {
    years: 2,             // "recent" = this year and last year; rolls forward automatically each January
    max: 6,               // at most this many automatic additions
  },

  /* ---------- Funding & partners ---------- */
  partnersText: "Thank you to everyone who helps make this work possible.",
  // Upload logo files to images/partners/ and add one block per logo.
  partners: [
    /* {
      name: "Example Foundation",
      logo: "example.png",
      link: "https://example.org",
    }, */
  ],

  /* ---------- 4. Data sets ---------- */
  dataSets: [
    {
      name: "Kelpwatch",
      description: "An interactive map of floating kelp canopy along the West Coast of North America, built from decades of Landsat satellite imagery. Kelpwatch also hosts our high-resolution (3 m) Planet satellite kelp canopy data for California. Explore change through time and download the data.",
      link: "https://kelpwatch.org",
      buttonText: "Visit kelpwatch.org",
      image: "kelp-canopy-turquoise.jpg",   // optional: a file in the images/ folder
    },
    /* Copy the block above to add another data set */
  ],

  /* ---------- 5. Join us ---------- */
  joinText: "We welcome inquiries from prospective graduate students, postdocs, undergraduates and collaborators. If our work interests you, reach out to any of us at UCLA. We are happy to talk about research, open positions and opportunities in the lab.",

};
