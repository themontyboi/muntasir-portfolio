import type { Project } from "@/types/portfolio";

type ExhibitGame = Project & {
  recording: NonNullable<Project["recording"]>;
  preview: { src: string; alt: string; discipline: string };
};

export const gameProjects: ExhibitGame[] = [
  {
    slug:"tidemark",
    title:"Tidemark",
    category:"Unity cooperative adventure",
    description:"Two lighthouse keepers restore a harbour crossing by operating locks, opening paths for one another and guiding a boat home.",
    longDescription:"I built the sequence around switching responsibilities. Turning a wheel raises one platform and lowers the other. In Bell Bridges, a partner can repair the route or let the second player risk the jump. On the water, the pair trade steering and signalling duties.",
    technologies:["Unity","C#","Local co-op","Dynamic split screen"],
    status:"Playable Windows prototype",
    image:"/personal/tide-still.jpg",
    previewAlt:"The lighthouse over the harbour in Tidemark",
    imageFallback:"Tidemark gameplay",
    preview:{src:"/personal/tide-loop.mp4", alt:"The beacon lights up at the end of the crossing",discipline:"Co-op adventure"},
    recording:{src:"/personal/tide.mp4",poster:"/personal/tide-still.jpg",caption:"A recorded playthrough of the connected harbour prototype."},
    githubUrl:null, liveUrl:null, featured:true, comingSoon:false,
    developmentNote:"The camera switches between shared and split views. Recovery can restore one player without resetting both. Automated route checks do not replace two-person playtesting.",
  },
  {
    title: "Abyss Bond",
    slug: "abyss-bond",
    category: "Unity Gameplay Prototype",
    description: "A third-person Unity test arena for movement, camera tracking, combat interactions and companion behaviour.",
    longDescription: "Abyss Bond brings the player controller, camera and companion into a single test arena. Keeping the environment simple makes changes to movement and framing easier to see during combat experiments.",
    technologies: ["Unity 6", "C#", "URP", "New Input System"],
    status: "Personal gameplay prototype",
    image: "/projects/abyss-bond/gameplay-poster.webp",
    previewAlt: "Third-person gameplay capture from the Abyss Bond test arena",
    imageFallback: "Abyss Bond gameplay capture",
    preview: {
      src: "/projects/abyss-bond/gameplay-loop.mp4",
      alt: "A third-person character turns and moves alongside a companion in the test arena.",
      discipline: "Character systems",
    },
    recording: {
      src: "/projects/abyss-bond/gameplay.mp4",
      poster: "/projects/abyss-bond/gameplay-poster.webp",
      caption: "Third-person movement and combat tests in the Unity prototype.",
    },
    githubUrl: null,
    liveUrl: null,
    featured: true,
    comingSoon: false,
  },
  {
    title: "Fuze Frenzy",
    slug: "fuze-frenzy",
    category: "Roblox Co-op Game Prototype",
    description: "A timed co-op obstacle course where two players pass a ticking core while navigating separate lanes and coordinating machinery.",
    longDescription: "Fuze Frenzy ties its platforming to timed throws and catches. The Ballast House review builds pair the core relay with coordinated machinery, marked receiving positions and environmental obstacles. The Harbour Works update adds an industrial setting and clearer dispatch feedback. A separate spring-bumper variant tests physical knockback without resetting the fuse or changing who holds the core.",
    technologies: ["Roblox Studio", "Luau", "Co-op Gameplay", "Touch Controls"],
    status: "In development / Local Studio prototype",
    image: "/projects/fuze-frenzy/harbour-dispatch.jpg",
    previewAlt: "Fuze Frenzy Harbour Works dispatch station with both contestants on separate platforms",
    imageFallback: "Harbour Works playtest",
    preview: {
      src: "/personal/fuze-loop.mp4",
      alt: "A runner tackles an obstacle course while the partner carries the core.",
      discipline: "Co-op platforming",
    },
    recording: {
      src: "/personal/fuze.mp4",
      poster: "/personal/fuze-still.jpg",
      caption: "A gameplay demonstration across relay courses. Earlier Harbour Works captures follow.",
    },
    githubUrl: null,
    liveUrl: null,
    featured: true,
    comingSoon: false,
    developmentNote: "I integrated 56 revised layouts into a 73-record atlas. The Studio build constructed 60 campaign courses, but scripted demos only completed 15 distinct courses. Multiplayer timing and physical-device playtesting remain open.",
    detailsGallery: [
      { src: "/projects/fuze-frenzy/harbour-dispatch.jpg", title: "Harbour Works dispatch", alt: "A player waits at a latched dispatch console while Relay occupies the opposite lane", caption: "Harbour Works joins the dispatch control, receiving positions and fuse readout in one gameplay view." },
      { src: "/projects/fuze-frenzy/harbour-sweeper.jpg", title: "Sweeper machinery", alt: "Fuze Frenzy Harbour Works sweeper machinery and marked obstacle lanes", caption: "The Harbour Works pass gives the moving hazards and safe lanes more distinct silhouettes." },
      { src: "/projects/fuze-frenzy/spring-bumper.jpg", title: "Spring bumper playtest", alt: "A contestant recoils next to a purple spring bumper in Signal Yard", caption: "A separate review build tests collision-triggered rebound and preservation of the active fuse." },
    ],
  },
  {
    title: "Survive Mamagaga",
    slug: "survive-mamagaga",
    category: "Unity Boss Combat Prototype",
    description: "A boss-combat prototype exploring readable attack cues, character abilities and overlapping effects in a shared combat lab.",
    longDescription: "The P4.6.2 Stage 1 pass improved projectile release and impact feedback, made Echo Army ownership easier to see and gave World Slow a compact indicator beside the boss. The existing Ability Hub let the same gameplay scenarios be compared before and after changes using matched game-camera captures.",
    technologies: ["Unity 6", "C#", "Photon Fusion", "Combat VFX", "Gameplay Testing"],
    status: "Blackout / Playable prototype",
    image: "/projects/survive-mamagaga/world-slow.png",
    previewAlt: "Mamagaga faces the player with the orange World Slow cue visible at its shoulder",
    imageFallback: "Stage 1 combat lab",
    preview: {
      src: "/personal/mama-loop.mp4",
      alt: "Four characters confront the boss in a night market.",
      discipline: "Boss combat",
    },
    recording: {
      src: "/personal/chase.mp4",
      poster: "/personal/mama.jpg",
      caption: "Blackout gameplay. The project notes include separate character lab demonstrations.",
    },
    githubUrl: null,
    liveUrl: null,
    featured: true,
    comingSoon: false,
    developmentNote: "For Blackout I isolated Larry’s movement, Joe’s artillery, Yola’s support abilities and Pike’s mobility in separate character labs. Multiplayer checks ran in four processes on one computer. Independent physical devices, latency behaviour and human playtesting remain open.",
    detailsGallery: [
      { src: "/projects/survive-mamagaga/world-slow.png", title: "World Slow", alt: "The boss displays an orange shoulder indicator while facing the player in the combat lab", caption: "World Slow uses a shoulder-level cue so the floor remains available for attack telegraphs." },
      { src: "/projects/survive-mamagaga/projectile-comparison.jpg", title: "Projectile readability", alt: "Before-and-after gameplay frames comparing Larry's projectile release, travel and impact", caption: "Matched lab frames compare the clearer projectile and hit feedback with the earlier build." },
      { src: "/projects/survive-mamagaga/echo-comparison.jpg", title: "Echo Army ownership", alt: "Before-and-after gameplay frames showing different selected Echo body indicators", caption: "The revised overhead marker identifies the currently controlled Echo during a body change." },
    ],
  },
];

export const exhibitGames = ["tidemark", "fuze-frenzy", "survive-mamagaga", "abyss-bond"].map(
  slug => gameProjects.find(game => game.slug === slug)!,
);
