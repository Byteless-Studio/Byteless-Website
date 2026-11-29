import type { ServiceId } from './services'

export interface GalleryItem {
  src: string
  label: string
  description?: string
}

export interface Feature {
  title: string
  description: string
  images?: string[]
  /** Tall slides keep their shape instead of sitting in a 16:10 frame. */
  portrait?: boolean
}

export interface Credit {
  text: string
  /** A licence that must be linked, shown after the text. */
  license?: { name: string; href: string }
}

export interface Project {
  id: string
  name: string
  tagline: string
  /** Honest origin: our own product, our own team, or a named business. */
  builtFor: string
  /** The buyer this kind of system helps, written to them. */
  forWho: string
  /** What setting one up for a new business involves, in order. */
  forYou: string[]
  /** Not AI work: kept off the work page. */
  alsoBuilt?: boolean
  industry: string
  year: string
  services: ServiceId[]
  logo?: string
  logoBg?: string
  heroImage?: string
  /** Portrait (phone) screenshots read better letterboxed than cropped. */
  portrait?: boolean
  tags: string[]
  description: string
  challenge: string
  approach: string
  outcomes: string[]
  features?: Feature[]
  /** A demo video in the header: 16:9 on desktop, the optional tall cut on phones. */
  video?: { src: string; poster: string; mobileSrc?: string; mobilePoster?: string; label: string }
  /** A checklist of what the system delivers, with one picture beside it. */
  highlights?: { title: string; items: string[]; note?: string; image: GalleryItem }
  credits?: { title: string; groups: { heading: string; items: Credit[] }[] }
  gallery?: GalleryItem[]
  images: string[]
  technologies?: string[]
  websiteUrl?: string
  sampleUrl?: string // a live example of the output
  downloadUrl?: string
}

export const projects: Project[] = [
  {
    id: 'turk-editor',
    name: 'Turk Editor',
    tagline: 'An AI agent that turns a script and a voiceover into a finished video cut from real footage.',
    builtFor: 'Our product',
    forWho: 'For teams whose skilled people lose days to production work that follows a pattern.',
    forYou: [
      'We watch how the work is done by hand and write down the decisions a person makes.',
      'We give an AI agent the tools for the mechanical steps and the rules for the judgement calls.',
      'A person reviews the output at set checkpoints, so quality stays in your hands.',
    ],
    industry: 'Video production',
    year: '2026',
    services: ['implementation'],
    tags: ['AI agent', 'Video editing', 'Automation'],
    description:
      'Turk Editor takes a recorded voiceover and a script and produces a full edit: sourced clips, graphics, music and sound effects, rendered and ready to open in Premiere or Resolve.',
    challenge:
      'Editing a long video from a voiceover takes days. Most of that time goes on mechanical work: finding footage for every line, cutting to the pacing, laying music under the voice.',
    approach:
      'We split the job in two. Scripts handle every mechanical step, from transcription to rendering. An AI agent makes the editorial decisions a human editor would, working from written rules about pacing, sourcing and style.',
    outcomes: [
      'A full rough cut produced from a voiceover without manual clip hunting',
      'Editorial rules written down once and applied to every video',
      'A multi-track export, so a human editor can still change anything',
    ],
    technologies: ['Python', 'ffmpeg', 'Whisper', 'Remotion'],
    features: [
      {
        title: 'You give it a script and a voiceover.',
        description: 'It transcribes the recording and checks it against the script, and lists any problems before editing starts. Every cut is then timed to the words.',
        images: ['/project_snaps/turk/step-1.webp'],
        portrait: true,
      },
      {
        title: 'It finds a real picture for every line.',
        description: 'Archive images and stock footage, matched to what each line says. Nothing in the frame is generated.',
        images: ['/project_snaps/turk/step-2.webp'],
        portrait: true,
      },
      {
        title: 'It builds the graphics.',
        description: 'Maps, timelines and animated graphics, built for the story.',
        images: ['/project_snaps/turk/step-3.webp'],
        portrait: true,
      },
      {
        title: 'It mixes music and sound effects under the voice.',
        description: 'Music and sound effects from a licensed library, laid under the narration and mixed around it.',
        images: ['/project_snaps/turk/step-4.webp'],
        portrait: true,
      },
      {
        title: 'You give notes. It changes only that.',
        description: 'Notes work the way they do with an editor: "music lower" or "hide those subtitles" changes that and nothing else. It also checks its own cut before you see it.',
        images: ['/project_snaps/turk/step-5.webp'],
        portrait: true,
      },
      {
        title: 'Then it hands you a real Premiere timeline.',
        description: 'Every cut, image and sound arrives as a clip you can move, so an editor can take it from there.',
        images: ['/project_snaps/turk/step-6.webp'],
        portrait: true,
      },
      {
        title: 'Ready for every feed.',
        description: 'The same edit comes out in 16:9, 9:16 and 4:5, with subtitles.',
        images: ['/project_snaps/turk/step-7.webp'],
        portrait: true,
      },
    ],
    video: {
      src: '/media/turk-editor-16x9.mp4',
      poster: '/project_snaps/turk/poster-16x9.webp',
      mobileSrc: '/media/turk-editor-4x5.mp4',
      mobilePoster: '/project_snaps/turk/poster-4x5.webp',
      label: 'The Mechanical Turk, a short video edited by Turk Editor',
    },
    highlights: {
      title: 'What you get back',
      items: [
        'Every cut timed to the words',
        'Real archive images and stock footage matched to each line',
        'Maps, timelines and animated graphics',
        'Music and sound effects mixed under the voice',
        'Subtitles, and every shape: widescreen, vertical and feed',
        'A Premiere timeline an editor can pick up',
        'It checks its own cut before you see it',
        'It takes notes and changes only what was asked',
      ],
      note: 'Where it fits today: first drafts, trying a few versions of an idea before you commit to one, and YouTube and social videos made from your own script. A few people are already using it.',
      image: {
        src: '/project_snaps/turk/premiere-timeline.webp',
        label: 'The timeline it hands over, opened in Premiere Pro',
        description: 'Every cut, image and sound is a clip you can move.',
      },
    },
    credits: {
      title: 'Credits for the video',
      groups: [
        {
          heading: 'Images (public domain unless noted)',
          items: [
            { text: 'Joseph Friedrich von Racknitz, title page and plates from "Ueber den Schachspieler des Herrn von Kempelen und dessen Nachbildung" (1789), via Wikimedia Commons (black-and-white scan uploaded by Nhthanhtruc103, CC0)' },
            { text: 'Plates drawn by Wolfgang von Kempelen, engraved by P. G. Pintz, from Karl Gottlieb von Windisch, "Briefe über den Schachspieler des Hrn. von Kempelen" (1783); scan: Bayerische Staatsbibliothek, via the Internet Archive' },
            { text: 'A reconstruction of the Turk; photo: Marcin Wichary,', license: { name: 'CC BY 2.0', href: 'https://creativecommons.org/licenses/by/2.0/' } },
            { text: 'Jacques-Louis David, "The Emperor Napoleon in His Study at the Tuileries" (1812), National Gallery of Art, Washington' },
            { text: 'Bernardo Bellotto, Schönbrunn Palace from the forecourt (1758-61), Kunsthistorisches Museum Wien' },
            { text: 'British School, portrait of Charles Babbage, National Trust' },
            { text: 'Edgar Allan Poe, daguerreotype (1848), U.S. National Archives (NARA 528345)' },
            { text: 'Southern Literary Messenger, vol. 2 no. 5, April 1836, p. 318 (Poe\'s "Maelzel\'s Chess-Player"); scan via the Internet Archive' },
            { text: 'The Chinese Museum, Ninth and Chestnut Streets, Philadelphia, period engraving, via Wikimedia Commons' },
            { text: 'Map: Natural Earth (public domain)' },
          ],
        },
        {
          heading: 'Footage (Envato Elements)',
          items: [
            { text: '"Stage Curtains Open Revealing Empty Theater Interior" by KULTFILMA' },
            { text: '"Moving Red Curtains Evoking Theater or Stage", "Chess Piece Placed on a Chessboard Close Up" and "Ember Glow: Mesmerizing Fire Close-Up" by BlackBoxGuild' },
            { text: '"Rotating Gears Inside an Antique Watch Mechanism" by KinoMaster' },
            { text: '"Single Candle Flame Burning Brightly in the Dark" by Vovidzha' },
          ],
        },
        {
          heading: 'Music',
          items: [
            { text: '"Detective Suspense" by raspberrymusic (Envato Elements)' },
          ],
        },
        {
          heading: 'Sound effects (Envato Elements)',
          items: [
            { text: 'applehillstudios, Cinematic-Sound-Design, Ghetty, GameChestAudio, Intro-Boom, MountainAudio, prosoundfx, sonic-boom, sounddogs, Sound-Ideas, urbazon, VadiSoundLibrary, WistanSound' },
          ],
        },
        {
          heading: 'Font',
          items: [
            { text: 'Inter and JetBrains Mono (SIL Open Font License)' },
          ],
        },
      ],
    },
    images: [],
  },
  {
    id: 'n8n-workflows',
    name: 'Sales follow-up automation',
    tagline: 'Every booking prepared and every sales call followed up, with nobody typing.',
    builtFor: 'Our own sales process',
    forWho: 'For teams that run sales calls and lose the hour after each one to admin.',
    forYou: [
      'We map what your team does by hand after a booking and after a call.',
      'We rebuild those steps as workflows on the calendar, CRM and call recorder you already use.',
      'Drafts wait for your review before anything is sent, until you trust it to run alone.',
    ],
    industry: 'Sales operations',
    year: '2025',
    services: ['implementation', 'consulting'],
    logo: '/project_logos/n8n/n8n-color-white.png',
    logoBg: 'bg-cream',
    tags: ['Workflow automation', 'n8n', 'LLM classification'],
    description:
      'A set of n8n workflows that turn calendar bookings and meeting transcripts into CRM records, prepared documents and ready-to-send follow-ups.',
    challenge:
      'Every new sales call meant creating a CRM record, a shared folder and a personalised deck by hand, then writing the follow-up from memory. Small tasks, but they ate the hour after every meeting.',
    approach:
      'We mapped the post-booking and post-meeting steps, then automated them: a Cal.com booking creates the Airtable record, provisions the Drive folder and generates the deck from a master template; a Fathom transcript is classified by a model as a sales meeting or not, and if so a follow-up draft is written for review.',
    outcomes: [
      'Zero manual work between a booking and a prepared first call',
      'Follow-up drafts waiting in the inbox before the meeting notes are closed',
      'A model used only where judgement is needed, deterministic steps everywhere else',
    ],
    technologies: ['n8n', 'Cal.com', 'Airtable', 'Google Drive', 'Fathom', 'OpenAI API'],
    gallery: [
      {
        src: '/project_snaps/n8n/Screenshot 2025-12-29 145223.png',
        label: 'Booking to CRM record and deck',
        description:
          'Triggered by a Cal.com booking: creates the Airtable client record, provisions a Google Drive folder, and produces a personalised presentation by copying a master deck and injecting the booking details.',
      },
      {
        src: '/project_snaps/n8n/Screenshot 2025-12-29 145257.png',
        label: 'Transcript to follow-up draft',
        description:
          'Receives a Fathom transcript by webhook, asks a model whether it qualifies as a sales meeting, and generates a follow-up email draft ready to review and send.',
      },
    ],
    images: [],
  },
  {
    id: 'talden',
    name: 'Talden',
    tagline: 'Recordings of gatherings turned into pages people can read, search and share.',
    builtFor: 'Talden',
    forWho: 'For organisations with hours of recordings that nobody will ever listen to again.',
    forYou: [
      'We look at what you record today and what people need to get out of it afterwards.',
      'We build the pipeline that transcribes each recording and structures it into a page.',
      'Your team reviews each page before it is published.',
    ],
    industry: 'Communities and events',
    year: '2026',
    services: ['implementation', 'infrastructure'],
    heroImage: '/project_snaps/talden/home.png',
    tags: ['Transcription', 'Summarisation', 'Publishing'],
    description:
      'Talden takes a recording of a book club, study circle or meetup and publishes a page with a summary, takeaways, discussion threads and the references people mentioned.',
    challenge:
      'The best ideas at a gathering are gone the moment it ends. Recordings exist, but nobody sits through two hours of audio to find the ten minutes that mattered.',
    approach:
      'We built a pipeline that compresses and splits each recording, transcribes it, and has a language model structure the transcript into a readable page. The host reviews the page, then publishes it to the group site.',
    outcomes: [
      'A long recording becomes a page with a summary, takeaways and timestamps',
      'Books and sources mentioned in the room are captured as references',
      'The host approves every page before it goes public',
    ],
    technologies: ['Cloudflare Workers', 'Cloudflare Workflows', 'R2', 'Whisper', 'React'],
    websiteUrl: 'https://talden.app',
    sampleUrl: 'https://persian.talden.app/courses/test-space-for-friday-tafseers/peter-beck-rocket-lab-democratizing-space-and-aiming-big',
    gallery: [
      {
        src: '/project_snaps/talden/record.png',
        label: 'One tap to record',
        description: 'The host puts a phone in the middle of the room and taps once. An existing recording can be uploaded instead.',
      },
      {
        src: '/project_snaps/talden/how-it-works.png',
        label: 'From recording to page',
        description: 'Record, transcribe, distill, publish. The host reviews the draft before it goes live.',
      },
      {
        src: '/project_snaps/talden/sample-talk.png',
        label: 'The published page',
        description: 'Peter Beck of Rocket Lab at a 2014 Auckland meetup, as a page on a live Talden site. The recording is CC BY, from the Edmund Hillary Fellowship.',
      },
      {
        src: '/project_snaps/talden/sample-discussion.png',
        label: 'Discussion threads',
        description: 'Each thread lists the points made, with the time it came up in the recording.',
      },
    ],
    images: ['/project_snaps/talden/home.png'],
  },
  {
    id: 'bound-ai',
    name: 'Bound AI',
    tagline: 'An accountability app where AI checks the photo that proves you did the task.',
    builtFor: 'Our product',
    forWho: 'For products that need to check a photo automatically, not by hand.',
    forYou: [
      'We define what counts as proof for your case and where the model is allowed to be lenient.',
      'We build the photo check, including the measures that stop old or faked photos.',
      'We ship it inside your app, on iOS and Android.',
    ],
    industry: 'Consumer app',
    year: '2026',
    services: ['implementation', 'infrastructure'],
    portrait: true,
    tags: ['AI vision', 'Mobile', 'iOS and Android'],
    description:
      'Bound AI lets people stake in-app Credits on a task and a deadline, then prove they did it with a photo that an AI vision model checks.',
    challenge:
      'An accountability app only works if proof is checked, and checking by hand does not scale. The check also has to resist cheating with old photos.',
    approach:
      'We built a mobile app with a vision model that judges each proof photo against the task. Every task comes with a random hand gesture that must appear in the photo, which shows the photo is live.',
    outcomes: [
      'Proof photos judged by AI in seconds, with no human reviewer',
      'A random gesture check that defeats reused photos',
      'Live on the App Store, built from one codebase for iOS and Android',
    ],
    technologies: ['React Native', 'Expo', 'Cloudflare Workers', 'Vision model'],
    images: [
      '/project_snaps/bound/main_page.png',
      '/project_snaps/bound/creation_page_1.png',
      '/project_snaps/bound/submitting_page.png',
      '/project_snaps/bound/creation_page_2.png',
      '/project_snaps/bound/submitting_page_fail.png',
    ],
  },
  {
    id: 'aea',
    name: 'AEA',
    tagline: 'A desktop assistant that watches how you work and tells you, with evidence, how to focus better.',
    builtFor: 'Our product',
    forWho: 'For businesses sitting on activity data that nobody has time to interpret.',
    forYou: [
      'We look at the data you already collect and the questions people keep asking of it.',
      'We build an assistant that answers those questions from your records and shows its evidence.',
      'It runs inside your existing product or as its own tool, wherever your team will use it.',
    ],
    industry: 'Productivity software',
    year: '2026',
    services: ['implementation'],
    logo: '/project_logos/aea/AEA_logo_transparent.png',
    logoBg: 'bg-cream',
    tags: ['RAG analytics', 'Desktop app', 'Activity tracking'],
    description:
      "AEA runs structured focus sessions on a user's PC, monitors app, browser and presence activity throughout, and at the end explains what happened and what to change, grounded in that user's own history.",
    challenge:
      'Focus tools either block everything or only nag. None of them could answer the question people actually have: why did my attention drop this afternoon, and what did my good days have in common?',
    approach:
      "We built an Electron application with a Python monitoring layer for apps, browser domains and webcam presence, a policy engine for lenient and strict sessions, and a retrieval-augmented analytics assistant that answers questions over the user's own session history rather than generic advice.",
    outcomes: [
      'Session reports that name specific distraction patterns and deep-work streaks',
      'Per-session policies, from gentle nudges to hard blocking',
      "An assistant that answers why-questions from the user's real data",
    ],
    technologies: ['Python', 'Node.js', 'React', 'TypeScript', 'MongoDB', 'Electron'],
    downloadUrl: 'https://aea-downloads.pages.dev/',
    features: [
      {
        title: 'Onboarding and setup',
        description: 'A short onboarding flow gets a user into their first session in under a minute.',
        images: ['/project_snaps/AEA/Screenshot 2026-03-12 160427.png', '/project_snaps/AEA/Screenshot 2026-03-11 230014.png'],
      },
      {
        title: 'Session policies',
        description: 'Allowed apps, blocked sites, time limits and enforcement level, set per session type.',
        images: ['/project_snaps/AEA/Screenshot 2026-03-11 230059.png', '/project_snaps/AEA/Screenshot 2026-03-11 230028.png'],
      },
      {
        title: 'App and web blocking',
        description:
          'Lenient mode notifies the moment a blocked app or site appears. Strict mode blocks it outright for the session.',
        images: ['/project_snaps/AEA/Screenshot 2026-03-19 231337.png'],
      },
      {
        title: 'AI analytics and insights',
        description:
          'Full session history broken down by focus time, app usage and distraction events, with a retrieval-grounded assistant that explains the patterns.',
        images: [
          '/project_snaps/AEA/Screenshot 2026-03-11 231055.png',
          '/project_snaps/AEA/Screenshot 2026-03-11 231107.png',
          '/project_snaps/AEA/Screenshot 2026-03-19 170722.png',
        ],
      },
    ],
    images: [
      '/project_snaps/AEA/Screenshot 2026-03-12 160427.png',
      '/project_snaps/AEA/Screenshot 2026-03-11 230059.png',
      '/project_snaps/AEA/Screenshot 2026-03-11 231055.png',
      '/project_snaps/AEA/Screenshot 2026-03-11 231107.png',
    ],
  },
  {
    id: 'yaas',
    name: 'YAAS',
    tagline: 'One analytics system for an e-commerce operation spread across six tools.',
    builtFor: 'Our product',
    forWho: 'For owners whose numbers live in several tools that never agree.',
    forYou: [
      'We list the tools your numbers live in and the questions you ask every week.',
      'We bring the data into one private database, with a mapping you approve before anything is written.',
      'You ask questions in plain language and get answers from your own figures.',
    ],
    industry: 'E-commerce',
    year: '2026',
    services: ['implementation', 'consulting'],
    logo: '/project_logos/yaas/yaas-transparent.png',
    logoBg: 'bg-cream',
    heroImage: '/project_snaps/yaas/analytics1.png',
    tags: ['AI querying', 'Data mapping', 'Analytics', 'Inventory'],
    description:
      "YAAS pulls sales, cost, customer and inventory data from every platform an e-commerce business uses into one private database, then lets the owner ask questions about it in plain language.",
    challenge:
      "E-commerce operators run sales channels, cost tools, customer systems and inventory software that never agree with each other. A weekly review means exporting spreadsheets from each, reconciling by hand, and still not trusting the number.",
    approach:
      "We built an ingestion layer that accepts exports from any platform, uses a model to propose a mapping into the owner's own schema, and lets a human approve it before anything is written. On top of that sit live dashboards, inventory alerts, and a retrieval-grounded query engine that answers questions only from the owner's data.",
    outcomes: [
      'One source of truth replacing manual reconciliation across platforms',
      'New data sources onboarded by upload and review, no engineering ticket needed',
      "Plain-language questions answered from the owner's own numbers, with no SQL",
    ],
    technologies: ['React', 'TanStack', 'TypeScript', 'MongoDB', 'Grok / Ollama', 'Tailwind CSS'],
    websiteUrl: 'https://yaas.byteless.io/',
    features: [
      {
        title: 'Multi-platform data upload',
        description:
          'Sales, customer, cost and product exports from any tool are accepted as-is and consolidated into one system without manual re-entry.',
        images: [
          '/project_snaps/yaas/platformDataUpload1.png',
          '/project_snaps/yaas/dataUpload1.png',
          '/project_snaps/yaas/dataUpload2.png',
          '/project_snaps/yaas/dataUpload3.png',
          '/project_snaps/yaas/productUpload1.png',
          '/project_snaps/yaas/productUpload2.png',
        ],
      },
      {
        title: 'AI-assisted schema mapping',
        description:
          "Each upload is analysed and mapped to the owner's private schema. The owner reviews and adjusts the mapping before anything is committed.",
        images: [
          '/project_snaps/yaas/dataAnalyzer1.png',
          '/project_snaps/yaas/dataAnalyzer2.png',
          '/project_snaps/yaas/productFileAnalyzer.png',
        ],
      },
      {
        title: 'Inventory with alerts',
        description:
          'Live stock levels and status tracking across the catalogue, with alerts raised before a shortage becomes a lost sale.',
        images: [
          '/project_snaps/yaas/productsDisplay1.png',
          '/project_snaps/yaas/productsDisplay2.png',
          '/project_snaps/yaas/productAnalytics1.png',
          '/project_snaps/yaas/productAnalytics2.png',
        ],
      },
      {
        title: 'Business analytics',
        description:
          'Revenue, trends, product performance and customer behaviour in dashboards built around the decisions the owner makes weekly.',
        images: ['/project_snaps/yaas/analytics1.png', '/project_snaps/yaas/analytics2.png'],
      },
      {
        title: 'Plain-language querying',
        description:
          "Questions about the business answered from the owner's own data by a retrieval-grounded query engine. No SQL, no hallucinated figures.",
        images: [
          '/project_snaps/yaas/queryAnalytics1.png',
          '/project_snaps/yaas/queryAnalytics2.png',
          '/project_snaps/yaas/queryAnalytics3.png',
        ],
      },
      {
        title: 'Secure onboarding',
        description:
          'Registration and sign-in built with robust authentication so business data is protected from the first session.',
        images: ['/project_snaps/yaas/login1.png', '/project_snaps/yaas/login2.png', '/project_snaps/yaas/registring.png'],
      },
    ],
    images: [
      '/project_snaps/yaas/hero.png',
      '/project_snaps/yaas/platformDataUpload1.png',
      '/project_snaps/yaas/productsDisplay1.png',
      '/project_snaps/yaas/analytics1.png',
      '/project_snaps/yaas/queryAnalytics1.png',
    ],
  },
  {
    id: 'deeds',
    name: 'Deeds',
    tagline: 'Social accountability: goals your friends hold you to.',
    builtFor: 'Our product',
    forWho: 'For founders who need a mobile product live without paying for two native apps.',
    forYou: [
      'We agree the smallest version worth launching.',
      'We build it as an installable web app from one codebase.',
      'We host and run it for you after launch.',
    ],
    alsoBuilt: true,
    industry: 'Consumer app',
    year: '2025',
    services: ['implementation', 'infrastructure'],
    portrait: true,
    logo: '/project_logos/deeds/deeds-logo-with-text and ball.png',
    logoBg: 'bg-cream',
    tags: ['PWA', 'Mobile', 'Notifications', 'AWS'],
    description:
      'Deeds turns a goal into a commitment: set a task, a deadline and a point value, nominate a friend to verify it, and once they accept there is no cancelling.',
    challenge:
      'To-do apps are easy to ignore because nobody is watching. The product needed a verifier loop, real-time notifications and installability on any phone without the cost of two native app store builds.',
    approach:
      'We shipped Deeds as a progressive web app on AWS with Google sign-in, push notifications, friend search and a deed lifecycle enforced server-side so a locked deed can only complete or fail.',
    outcomes: [
      'Installable on iOS and Android from one codebase',
      'Verifier loop and point system enforced in the backend, not the UI',
      'Infrastructure run by Byteless on AWS with Docker',
    ],
    technologies: ['AWS', 'Python', 'Angular', 'TypeScript', 'MongoDB', 'Docker'],
    websiteUrl: 'https://deeds.you',
    features: [
      {
        title: 'Install anywhere',
        description: 'A progressive web app added to the home screen on any device, no app store required.',
        images: [
          '/project_snaps/deeds/install-deeds-snap-1.png',
          '/project_snaps/deeds/install-deeds-snap-2.png',
          '/project_snaps/deeds/install-deeds-snap-3.png',
        ],
      },
      {
        title: 'Dashboard',
        description: 'Active deeds, pending verifications, wins and failures in one view.',
        images: ['/project_snaps/deeds/main-page-deeds-snap.png'],
      },
      {
        title: 'Deed flow',
        description: 'Task, deadline, points, verifier. Once approved the deed is live and can only complete or fail.',
        images: [
          '/project_snaps/deeds/deeds-snap-1-deed-flow.png',
          '/project_snaps/deeds/deeds-snap-2-deed-flow.png',
          '/project_snaps/deeds/deeds-snap-3-deed-flow.png',
        ],
      },
      {
        title: 'Friends and notifications',
        description: 'Friend search, verification requests and deadline reminders delivered as push notifications.',
        images: [
          '/project_snaps/deeds/social-deeds-snap-9.png',
          '/project_snaps/deeds/notification-deeds-snap-1.png',
          '/project_snaps/deeds/notification-deeds-snap-2.png',
        ],
      },
    ],
    images: [
      '/project_snaps/deeds/main-page-deeds-snap.png',
      '/project_snaps/deeds/deeds-snap-1-deed-flow.png',
      '/project_snaps/deeds/social-deeds-snap-9.png',
    ],
  },
  {
    id: 'alamra',
    name: 'Alamra Importers',
    tagline: 'A traditional embroidery business brought online.',
    builtFor: 'Alamra Importers',
    forWho: 'For established businesses that need a fast, good-looking website with almost no running cost.',
    forYou: [
      'We agree the pages and the catalogue structure with you.',
      'We design and build the site and put it on a global network.',
      'We host it and make changes when you need them.',
    ],
    alsoBuilt: true,
    industry: 'Manufacturing and retail',
    year: '2026',
    services: ['implementation', 'infrastructure'],
    logo: '/project_logos/alamra_project_logos/logo-gold-512.webp',
    logoBg: 'bg-cream',
    tags: ['Web', 'Catalogue', 'Cloudflare'],
    description:
      'The public website for a provider of ceremonial insignia, bullion crests and military craftsmanship, built as a fast, elegant catalogue.',
    challenge:
      'A traditional craft business needed a web presence that looked as considered as the work, loaded instantly, and cost almost nothing to run.',
    approach:
      'We designed and built a static-first React site on Cloudflare, with a product catalogue structured for future e-commerce and hosting managed by Byteless.',
    outcomes: [
      'A professional catalogue live on a global edge network',
      'Near-zero hosting cost and no servers to maintain',
      'Structure ready for ordering when the business wants it',
    ],
    technologies: ['React', 'TypeScript', 'TanStack Router', 'Cloudflare Pages'],
    websiteUrl: 'https://alamraimporters.com/',
    images: ['/project_snaps/Alamra/Screenshot 2026-03-21 152905.png'],
  },
]

export const projectById = (id: string) => projects.find((p) => p.id === id)
