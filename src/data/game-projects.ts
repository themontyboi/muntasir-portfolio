import type { Project } from "@/types/portfolio";

type ExhibitGame = Project & {
  recording: NonNullable<Project["recording"]>;
  preview: { src: string; alt: string; discipline: string };
};

export const gameProjects: ExhibitGame[] = [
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
      src: "/projects/fuze-frenzy/harbour-works-loop.mp4",
      alt: "Two contestants occupy opposite harbour lanes while a sweeper crosses their route.",
      discipline: "Co-op platforming",
    },
    recording: {
      src: "/projects/fuze-frenzy/harbour-works.mp4",
      poster: "/projects/fuze-frenzy/harbour-works-poster.webp",
      caption: "A local Harbour Works playtest from the contestant's lane.",
    },
    githubUrl: null,
    liveUrl: null,
    featured: true,
    comingSoon: false,
    developmentNote: "Playtest evidence comes from local Studio review builds. Physical-phone performance and the Lift 6B stall case remain open.",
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
    status: "In development / Stage 1 combat prototype",
    image: "/projects/survive-mamagaga/world-slow.png",
    previewAlt: "Mamagaga faces the player with the orange World Slow cue visible at its shoulder",
    imageFallback: "Stage 1 combat lab",
    preview: {
      src: "/projects/survive-mamagaga/stage-1-combat-loop.mp4",
      alt: "A bright orange attack ring expands between combatants in the boss arena.",
      discipline: "Boss combat",
    },
    recording: {
      src: "/projects/survive-mamagaga/stage-1-combat.mp4",
      poster: "/projects/survive-mamagaga/stage-1-combat-poster.webp",
      caption: "Stage 1 combat review: overlapping boss cues in the Ability Hub.",
    },
    githubUrl: null,
    liveUrl: null,
    featured: true,
    comingSoon: false,
    developmentNote: "The Stage 1 handoff records local verification of all 16 abilities and four fresh Fusion host runs. Independent four-client rendering and human playtest feedback remain open.",
    detailsGallery: [
      { src: "/projects/survive-mamagaga/world-slow.png", title: "World Slow", alt: "The boss displays an orange shoulder indicator while facing the player in the combat lab", caption: "World Slow uses a shoulder-level cue so the floor remains available for attack telegraphs." },
      { src: "/projects/survive-mamagaga/projectile-comparison.jpg", title: "Projectile readability", alt: "Before-and-after gameplay frames comparing Larry's projectile release, travel and impact", caption: "Matched lab frames compare the clearer projectile and hit feedback with the earlier build." },
      { src: "/projects/survive-mamagaga/echo-comparison.jpg", title: "Echo Army ownership", alt: "Before-and-after gameplay frames showing different selected Echo body indicators", caption: "The revised overhead marker identifies the currently controlled Echo during a body change." },
    ],
  },
];

// Lead with Harbour Works; the smaller Abyss Bond capture suits the secondary panel.
export const exhibitGames = ["fuze-frenzy", "survive-mamagaga", "abyss-bond"].map(
  slug => gameProjects.find(game => game.slug === slug)!,
);
