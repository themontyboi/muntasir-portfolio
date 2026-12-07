# Greeneyed V3 release review

## V3.6 | Scroll-driven exhibition | 7 December 2026

**Local review candidate on `codex/greeneyed-v3`.** This section supersedes the older design recommendations below. No approval for a production release is implied.

### Reference and interpretation

The supplied recording was sampled at one-second intervals in both requested ranges. At **00:55-01:00**, the project narratives move through a reading position on the left, with a stable media area to the right. The prior narrative remains briefly visible as the next takes focus. At **01:04-01:09**, testimonials yield to a diagram: successive nodes light up around a stationary circle as the numbered text advances. V3.6 borrows these relationships, not the artwork, testimonial content or branding.

### Implementation

- **Selected Work:** Seven linked stories beside a bounded sticky media rail. The first preview can rotate every 5.5 seconds; after the visitor explores the sequence, the nearest story to the reading line controls the image, counter and active text. Scrolling backwards selects earlier stories. There is no wheel interception, synthetic scroll smoothing or timer moving the document. Quiet arrow controls work without dragging. Only the current and outgoing featured images are mounted in the animated rail.
- **Software Studio and games:** Five alternating image-and-caption spreads replace the grid and coloured frames. Every spread shows real product media without interaction. The game reel retains the three short muted previews and on-demand full recordings; the outline and caption divider were removed. Library, directory and case-file images have softer edges without enclosing the sections.
- **How I build:** A lightweight SVG dial, six native stage links and a changing centre readout sit beside six evidence-linked examples. The dial docks beside the text on desktop and above it on narrow screens. Scroll measurements are coalesced with animation frames; the process observer limits measurement to the visible section. Text and links do not depend on an animation completing.
- **Professional information:** The background, skills, education, experience and certificates are directly readable. Status scope is inline on detail pages. Mobile navigation uses a full-screen dialog with native focus containment; the resume and technical diagram viewer remain separate interactions. The homepage now declares its own canonical URL.
- **Motion and cost:** Existing eye, name and fixed ember layer remain. System reduced motion replaces the featured rail with ordinary static project stories; the process remains readable, without animated arc transitions. The global pause stops decorative motion, not native navigation. No animation library, extra backend or game runtime was added.

### Review files

The **Desktop / Portfolio V3.6 Review** folder holds the two timestamp contact sheets, baseline captures, final recordings and machine-readable results. The visual check found a real crossfade defect: the outgoing wider image remained visible around NEONCUT. The final build fades that layer fully after the incoming image loads; `visual-projects-final.jpg` shows the corrected result.

### V3.6 verification

| Check | Result |
| --- | --- |
| Five requested recordings | In the external review folder under `Walkthroughs/`: A selected work (including reverse), B engineering process, C continuous desktop, D mobile and E idle-to-scroll. The 390px and 1440px captures precede only a tablet-specific heading adjustment. |
| Scroll ownership | In the idle-to-scroll test, the idle sequence changed after approximately 5.7 seconds. Scrolling to NEONCUT then held the title, current image and counter beyond the next timer interval. Forward and reverse traversal covered all seven projects and six engineering stages. |
| Responsive | Tested at 320, 390, 430, 768, 1024, 1440 and 1920px. The 768px run found a 20px text overflow at the Tracepoint Studio heading. After a tablet typography fix, the page width matched the viewport and the 768px scroll and resume checks passed. |
| Browser regressions | 51 scenario results across the suite including the corrected tablet rerun. Navigation, menu Escape and focus restoration, resume handoff, reduced motion, manual pause, project links, Work Index filters and Back, gallery zoom and visible gameplay frame changes were exercised. |
| Routes, SEO and media | On the final local build, all 49 sitemap routes and 117 unique local asset references discovered in their HTML passed. This is not a check of every unreferenced file. All 44 indexed projects and the 26-app library remain. |
| Performance | Fresh Chromium homepage loads at network idle measured 254,828 bytes / 18 entries at 390px and 291,319 bytes / 29 at 1440px, including HTML. No initial MP4, WASM or Unity runtime request. These are localhost samples, not production Web Vitals. |
| Code checks | ESLint, standalone TypeScript and the final Next.js production build passed. No production action or staging. |

**Limits:** Mobile recordings use emulation rather than a physical device. VoiceOver, TalkBack, physical Safari and live Vercel performance were not tested. Source gameplay resolution is unchanged. Scroll timing and visual preference remain matters for owner review before release.

## V3.5 visual review | 7 December 2026

**Local visual candidate, not approved for release.** The V3 notes below are historical; the V3.5 preview supersedes the previous release recommendation. Nothing about this review changes the production site.

### What to review

- **First viewport:** The shorter introduction and retained eye share the screen with the first real project image. The seven-project sequence advances every 5.1 seconds while visible. Previous/next, swipe, arrow keys and pause are available; keyboard focus, pointer interaction, hidden tabs and reduced motion suspend rotation.
- **Software:** Two wide product captures and three smaller ones display the five original interfaces before hover. Hover adds perspective rather than revealing essential information. The single moving ribbon is reserved for the app library.
- **Games:** The old preview path intentionally showed stills until Play. V3.5 separates short, silent, viewport-triggered excerpts from full recordings. Loop sizes on disk: Abyss Bond 37,206 bytes, Fuze Frenzy 257,811 bytes and Survive Mamagaga 99,690 bytes. No original was overwritten, and no playable runtime was added.
- **Evidence and background:** The homepage now previews technical diagrams; the full case files retain their sanitised galleries, verification scope, limitations and zoom viewer. The Work Index keeps category URLs and project links, with visible project imagery. Longer professional background sections are expandable.
- **Motion:** The header pause control covers carousel advancement, ambience, gameplay loops and decorative animation. Reduced-motion visitors get stills and manual navigation. Ember layers use deterministic CSS fragments, not a new particle library.

### Implementation map

| Area | Main files |
| --- | --- |
| Visual programme, featured rotation and library ribbon | `src/components/studio/{StudioHome,FeaturedCarousel}.tsx`, `Exhibition.module.css` |
| Eye, hero, pause, embers | `src/components/sections/Hero.tsx`, `src/components/hero`, `src/components/layout/Header.tsx`, `src/components/studio/EmeraldParticles.tsx` |
| Games and preview media | `src/components/studio/GameExhibit.tsx`, `src/components/games/GameplayLoop.tsx`, `public/projects/*/*-loop.mp4` |
| Directory and profile | `src/components/studio/WorkList.tsx`, `WorkIndex.module.css`, `src/app/work/page.tsx`, `src/app/page.tsx` |

Review recordings, screenshots, network ledgers and check results are outside the repository in **Desktop / Portfolio V3.5 Review**. Local recordings and measured transfer sizes are not claims about production performance. Physical-device and assistive-technology testing remain open.

### Visual and technical results

All three reference recordings were available. The Ansh sequence establishes imagery before hover; the ember reference uses irregular bright fragments; the V3 walkthrough returns to text rows after its first image. V3.5 uses permanent product imagery, independent movement and stronger ember contrast without shipping the reference assets.

| Test | Observed in local Chromium |
| --- | --- |
| A: hands-off homepage | The 30-second desktop capture included six distinct project images, gaze shifts, blinks and a brief name animation. Carousel imagery started at y=553 on 1440x900 and y=636 on 390x844. |
| B: rotation | Three successive automatic changes produced four distinct decoded images without a material height change. Manual controls, keyboard navigation and focus pause passed. |
| C: product imagery | Five distinct interfaces visible without hover; desktop pointer interactions were recorded separately. |
| D: games | Frame comparisons verified changing rendered pixels in all three games at 1440 and 390 px without a click. Offscreen playback stopped. The Abyss Bond source is still low-resolution; it was not artificially enhanced. |
| E: mobile | The 390px recording covers navigation, scrolling, swipe, images and actual gameplay. The Work Index and app library had no horizontal overflow at 320, 390, 430, 768 and 1440 px. |
| F: motion control | Manual pause stopped the eye, embers, rotation and gameplay and survived reload. Reduced motion kept the still images, manual controls and project access. |
| G: transfer | Initial load: 408,086 bytes at 390px and 561,233 bytes at 1440px, no video. The 30-second idle phase added 115,164 / 214,625 bytes respectively as images rotated. Entering Games transferred 405,171 / 414,746 bytes including the clips and other requests. The full Fieldbook video was requested only after Play. |

ESLint, standalone TypeScript, the Next.js production build and whitespace checks passed. All 49 sitemap routes were preserved. The seven-width regression suite passed all 49 scenarios including six reruns after test timeouts. This covered the resume, catalogue filters, Back navigation, zoom viewer, status disclosures and contact navigation. No new dependencies or paid services. The index still contains 44 projects, including all 26 library apps.

Final desktop and mobile walkthroughs and ledgers: `after/2026-12-07T02-59-26.918Z/`. Baseline images and recordings: `before/`. The external review folder also contains `built-idle-and-motion.webm`, per-device game recordings and the initial and rerun regression logs. The current branch is still `codex/greeneyed-v3`; no files were staged or released.

Local implementation on `codex/greeneyed-v3`. No production push or deployment was performed.

## Design references

Samples from both supplied recordings informed the redesign. The portfolio recording uses a compact masthead, generous dark sections, a horizontal image sequence and small previews beside focused work. The particle recording uses widely spaced flecks at different brightnesses against black. V3 adopts the spatial hierarchy and cursor/image relationship, keeps the existing eye, and uses slower, lower-contrast emerald drift. Neither reference video nor any third-party branding is shipped.

## Review map

| Surface | Source | What to inspect |
| --- | --- | --- |
| Homepage | `src/components/studio/StudioHome.tsx`, `src/app/studio.css` | Selected work, V2 studio, games and university sections |
| Interactions | `WorkList.tsx`, `EmeraldParticles.tsx` under `src/components/studio` | Native links, bounded cursor previews, compact screen thumbnails, reduced motion |
| Work directory | `src/app/work/page.tsx`, `src/lib/work.ts` | Deep-linked disciplines across 44 projects |
| Case studies | `src/app/projects/[slug]/page.tsx`, `src/data/studio-v2.ts`, `src/data/university.ts` | Local release evidence, workflow recordings, academic findings and limits |
| Library | `src/app/apps`, `src/components/showcase` | Filters across all 26 prototypes; recordings only after activation |
| Games | `src/app/games`, `src/data/game-projects.ts` | Three visual showcases. Public browser game and Unity runtime files removed |
| University | `src/app/cybersecurity`, `public/projects/university` | Four new academic cases and three sanitised existing cases |

## Validation

Lint, standalone TypeScript validation and the Next.js production build passed. All 49 sitemap page URLs returned 200. The final local production build passed 35 route/viewport layout checks at 320, 390, 768, 1024 and 1440 pixels. Chromium interaction tests also covered 1920 pixels, motion preferences, desktop hover switching, menu Escape, modal focus containment and return, filtering, Back navigation and absence of Unity downloads. Historical product verification results are labelled separately from portfolio QA.

The review artifacts in the Desktop **Portfolio V3 Review** folder include a changed-file list, screenshots, the interaction results and a final production smoke report. No new dependency or external runtime service is required.

## Release gate

Review the screenshots, release labels, video presentation and group-contribution wording before approving the production commit and push. Physical-device Safari, assistive-technology testing and live Vercel performance were not validated. Current release status does not establish commercial deployment or real-customer validation of any V2 application.

## Final polish: 7 December 2026

This review concerns the local production build, not the current Vercel deployment. The earlier validation section records the previous milestone.

| Area | Files and result |
| --- | --- |
| Work index | `src/components/studio/WorkFilters.tsx`, `src/app/work/page.tsx`, `src/app/studio.css`: single-row, scrollable category links with a remaining-content fade; Tab, arrow, Home and End navigation. Selecting or restoring a category reveals it within the strip. |
| Games | `src/components/showcase/WorkflowPlayer.tsx` and its CSS module, `src/app/games/page.tsx`, game project data and case pages: actual gameplay posters lead to on-demand recordings for Abyss Bond, Fuze Frenzy and Survive Mamagaga. Close returns to the poster; no playable runtime. Media lives under each game's directory in `public/projects`. |
| Academic evidence | `src/components/projects/ProjectGallery.tsx`, `GalleryViewer.tsx` and its CSS module: modal inspection, zoom, reset, pan, Escape and return focus. Thirteen reviewed diagrams have vector originals in `public/projects/university`; other evidence retains its existing image. |
| Identity and maturity | `src/components/layout/Header.tsx`, `src/components/sections/About.tsx`, `src/components/ui/ProjectStatus.tsx` and the project/app detail pages. Name first, studio second. Release badges expand in place to explain the scope without replacing project-specific caveats. The hero and particle system are unchanged in this polish pass. |

### Recruiter review

| Role | Shortest useful path | What the evidence establishes |
| --- | --- | --- |
| Software engineering | Selected Work > NEONCUT or Live Sticky Wall | Local video processing and recovery, or real-time feedback with a mobile participant interface. Separate workflow evidence from deployment claims. |
| Applied AI | Featured project > Desk AI Tutor > validation and limitations | An experimental local AI system with documented architecture and reported project checks. Not evidence of learning gains in a classroom. |
| Junior cybersecurity / SOC | Case files > Network Forensics; Studio > Tracepoint or Postmark | Academic evidence correlation and controlled detection evaluations. Keep false positives, dataset scope and limits visible; these are not customer SOC outcomes. |
| IT / technical support | About > work experience, skills or education; open the resume | The employment and troubleshooting context is easier to find. Dedicated service-desk outcomes remain less evidenced than software projects. Add a real anonymised support example only if one is available. |

### Verification

- ESLint, standalone TypeScript and the Next.js production build passed. All 49 sitemap pages returned HTTP 200; all 154 public image and video URLs checked returned 200 with nonzero content length. Both retired Unity paths and the retired Pigment Press runtime returned 404.
- Eight routes at 320, 390, 430, 768, 1024, 1440 and 1920 px passed 56 layout checks. No horizontal page overflow, missing image alt attributes or duplicate/missing H1 on those routes. Decorative images may intentionally have empty alt text.
- The final Chromium interaction matrix passed 118/118 checks in nine viewport/motion configurations with no recorded page errors or HTTP errors. It covered menu and contact navigation, filter selection and Back, hover preview switching and dismissal, catalogue search, status disclosures, resume keyboard containment/return, the Network Forensics viewer, game playback and the absence of Unity requests. Contact verification checked link destinations, not email delivery or third-party account availability.
- A separate Network Forensics test opened the actual SVG at 1280, 390 and 320 px. Keyboard and mouse panning worked; touch-emulated panning also passed at 390 px. Reset cleared pan and zoom. Both Escape and Close returned focus to the opener.
- All three games played on the collection at 390 px and their own case pages at 1440 px (six playback checks). No MP4 was requested before activation. Each decoded frames, began muted and stopped on dismissal. The original quality is visible: Abyss Bond is 400x226 and the Mamagaga clip is a low-frame-rate review capture. Playback checks sampled the start of each recording, not the entire duration.
- Initial homepage loads in fresh local Chromium contexts transferred approximately 230-359 kB including HTML (19-36 requests). No initial video or Unity request. These are unthrottled localhost observations, not field performance metrics.
- Active/inactive Work Index text sampled at approximately 11.4:1 and 10.4:1 against the dark surface. These samples are not a site-wide contrast certification.
- No dependency, backend, analytics service or paid service was added for the polish. Test scripts, captures and detailed local results are outside the repository in the Desktop **Portfolio V3 Review / final-polish** folder.

### Release decision

No staging, commit, merge, push or deployment was requested for this pass. Review locally before approving release. Browser automation is not physical-device testing, screen-reader testing or a production performance measurement. The portfolio's project verification figures remain distinct from this website QA.

The working branch is `codex/greeneyed-v3`. The staged list was empty; `git diff --check` passed. The prospective file review found no environment files, temporary logs or build outputs among the changes, and the text scan found no matches for the checked credential and private-path patterns. This is not a guarantee about all possible secrets or every video frame. A per-file inventory and the final interaction run (`2026-12-07T02-26-43.398Z/results.json`) are in the external review folder.

Proposed commit: `feat: release Greeneyed portfolio V3 with accessible project evidence and recorded gameplay`
