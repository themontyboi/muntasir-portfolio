import type { Work } from "@/lib/work";

export const personalWork: Work[] = [
  {
    slug: "on-the-wrist",
    title: "On the Wrist",
    category: "Wearable applications",
    description:
      "A circular portfolio, a gesture-driven companion and watch faces for my Galaxy Watch5.",
    status: "Personal device prototypes",
    group: "Software",
    image: "/personal/watch.jpg",
    video: "/personal/watch.mp4",
    technologies: ["Wear OS", "Android", "Blender", "Unity"],
    gallery: [
      {
        src: "/personal/portfolio-still.jpg",
        alt: "Watch portfolio with a digital contact card and skills shortcut",
        caption:
          "The most useful actions sit within a thumb’s reach on the round screen.",
      },
      {
        src: "/personal/signal-still.jpg",
        alt: "Signal waving on the Watch5",
        caption:
          "Signal uses five gestures across three outfits, from a wave to a music pose.",
      },
    ],
    details: [
      "The web portfolio has room for case studies. On a watch, I prioritised sharing a card, browsing selected projects and finding a matching skill.",
      "I animated Signal in Blender, reviewed the motions in Unity and mapped short touch gestures to the wearable companion. Switching outfits keeps the same gesture vocabulary.",
      "For the dials, I separated the active expression from a quieter ambient state so the time stays readable.",
    ],
    limitations:
      "The portfolio and companion were installed on my Galaxy Watch5. The film uses a rendered watch. Physical testing of every face, battery use and shortcuts is still incomplete.",
  },
  {
    slug: "fuze-designer",
    title: "Fuze Frenzy Level Designer",
    category: "Windows development tool",
    description:
      "A desktop editor for testing the geometry and timing of cooperative obstacle courses before a Roblox Studio playtest.",
    status: "Local development tool",
    group: "Software",
    image: "/personal/designer.png",
    technologies: ["3D editing", "Python", "Level design", "Simulation"],
    gallery: [
      {
        src: "/personal/designer.png",
        alt: "3D obstacle editor with a trampoline selected, asset browser and transform controls",
        caption: "The same layout can be edited in plan, split or 3D view.",
      },
    ],
    details: [
      "The difficult part of a relay course isn’t just whether one player can land a jump. Both players need a safe window to transfer the core.",
      "I added presets for moving machinery, controls for speed and phase, and overlays for the space a moving obstacle sweeps through. I can check the route from either player’s perspective.",
      "An automated check loaded 68 existing layouts. The example relay was also tested with an assisted partner in the editor.",
    ],
    limitations:
      "The editor simplifies collisions. Its preview does not establish multiplayer reliability under Roblox physics or network latency.",
  },
  {
    slug: "study-trail",
    title: "Study Trail",
    category: "Offline learning",
    description:
      "A study application for the web and Android with interactive lessons, practice and recoverable progress.",
    status: "Web and Android prototype",
    group: "Software",
    image: "/personal/trail.png",
    video: "/personal/trail.mp4",
    technologies: ["Android", "Offline storage", "Responsive web"],
    gallery: [],
    details: [
      "I organised the course around the next useful action: resume a lesson, try a question or work through an experiment. A glossary and bookmarks keep related material close.",
      "I revised 330 diagrams and tested navigation across 301 lessons and 903 questions. Offline access and progress recovery were separate checks.",
      "Across five fresh Chrome sessions under matching simulated network conditions, the initial transfer dropped from 2.40 MB to 403 KB and loading time went from 2.09 to 0.68 seconds.",
    ],
    limitations:
      "The Android build was checked on an Android 13 emulator, not a physical phone. The timings describe the controlled web test.",
  },
  {
    slug: "storydesk",
    title: "Storydesk",
    category: "Desktop storyboard editor",
    description:
      "A shot editor for planning game sequences and checking the timing before building them in Unity.",
    status: "Local creative tool",
    group: "Software",
    image: "/personal/storydesk.jpg",
    video: "/personal/storydesk.mp4",
    technologies: ["Storyboards", "Timeline editing", "Animation"],
    gallery: [],
    details: [
      "I wanted a change in shot length to be easy to judge in context. Storyboard navigation, timeline trimming and presentation mode share one sequence.",
      "In the recording I shorten the fourth shot of a six-shot Tidemark board from four seconds to three, then replay the sequence.",
    ],
    limitations:
      "This demonstration uses a disposable project profile. It shows previsualisation, not a completed game cinematic.",
  },
  {
    slug: "neobond",
    title: "Neobond",
    category: "Mobile event discovery",
    description:
      "A campus events prototype connecting student discovery and booking with an organiser’s attendance view.",
    status: "Rebuilt prototype",
    group: "Software",
    image: "/personal/neobond.jpg",
    video: "/personal/neobond.mp4",
    technologies: ["Mobile web", "Android", "Local data"],
    gallery: [],
    details: [
      "I rebuilt the experience from my original 2023 screen designs. Students can filter events, save a shortlist and RSVP. Organisers can change an event and review bookings.",
      "I checked the booking flow in Chromium, Firefox and WebKit, then reopened the same receipt after restarting the app on an emulated Pixel 5.",
    ],
    limitations:
      "Profiles are fictional, activity is local and payments are simulated.",
  },
  {
    slug: "paradoxical-academy",
    title: "Paradoxical Academy",
    category: "Interactive programming",
    description:
      "A programming study environment combining runnable examples, short exercises and six learning games.",
    status: "Personal learning project",
    group: "Software",
    image: "/personal/academy.jpg",
    video: "/personal/academy.mp4",
    technologies: ["Interactive coding", "Grading tests", "Learning games"],
    gallery: [],
    details: [
      "The editor keeps a draft when the learner leaves a lesson. Feedback explains the failing step so the next attempt can start from the same code.",
      "I used games to turn ideas such as binary search and SQL filtering into small decisions. Checks covered 110 lessons, ten projects and 510 grading variants.",
    ],
    limitations:
      "These checks cover software behaviour. They do not measure educational outcomes.",
  },
  {
    slug: "shadow-it-tracker",
    title: "Shadow IT Tracker",
    category: "Security dashboard",
    description:
      "A local demonstration of reviewing software exposure through a filterable asset inventory.",
    status: "Synthetic demonstration",
    group: "Software",
    image: "/personal/shadow.jpg",
    video: "/personal/shadow.mp4",
    technologies: ["Asset inventory", "Risk review", "Filtering"],
    gallery: [],
    details: [
      "I organised the dashboard around the path from an exposure summary to a smaller set of records for review.",
      "The demonstration uses filters to narrow a sample inventory while keeping the wider exposure picture visible.",
    ],
    limitations:
      "The recording contains synthetic inventory only. No live service or organisation is connected.",
  },
];
