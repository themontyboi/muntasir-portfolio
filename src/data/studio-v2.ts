export interface StudioV2App {
  slug: string;
  title: string;
  category: string;
  description: string;
  status: "Client Trial Ready" | "Verified Local Release";
  image: string;
  technologies: string[];
  gallery: { src: string; alt: string; caption: string }[];
  details: string[];
  limitations: string;
  video?: string;
}

function media(slug: string, screens: [string, string][]) {
  const root = `/studio-v2/${slug}`;
  const gallery = screens.map(([file, caption]) => ({
    src: `${root}/${file}.webp`, alt: caption, caption,
  }));
  return { slug, image: gallery[0].src, gallery, video: `${root}/workflow.mp4` };
}

// Release scope: APPS_STUDIO/STUDIO_MANAGEMENT/V2/DELIVERY.md, 7 December 2026.
export const studioV2: StudioV2App[] = [
  {
    ...media("fieldbook", [
      ["screen", "A failed exit check assigned to the facilities team, with the resolution recorded for reinspection."],
      ["workflow-still", "The North Quay training report ties the finding to its inspection and checklist version."],
    ]),
    title: "Fieldbook",
    category: "Site inspections",
    description: "An offline inspection notebook for facilities teams, from the first checklist response to the reinspection that closes a finding.",
    status: "Client Trial Ready",
    technologies: ["JavaScript", "Service workers", "PDF-LIB"],
    details: [
      "Inspectors work against a snapshot of the published checklist. Later edits to a template do not rewrite a completed inspection.",
      "A service worker keeps the inspection available offline after setup. The browser generates a PDF with evidence and local sign-off; a failed check links to an assignee, resolution and reinspection.",
      "The release check reopened a completed report offline and restored it in a clean browser profile. The exported PDF retained the photos, action and sign-off.",
    ],
    limitations: "Supervised trial for one operator on a dedicated browser profile with explicit backups. Physical capture, GPS permissions, lighting and print legibility still need onsite validation. Local sign-off does not verify identity.",
  },
  {
    ...media("meridian", [
      ["screen", "A Microsoft advisory selected in the remediation queue beside a geographic reference map."],
      ["workflow-still", "The public catalogue ordered by newest additions, before an advisory is selected."],
    ]),
    title: "Meridian",
    category: "Advisory review",
    description: "A local desk for reviewing public CISA advisories and replaying authorised event records in their original chronology.",
    status: "Client Trial Ready",
    technologies: ["JavaScript", "Python", "JSON", "CISA KEV"],
    details: [
      "The catalogue records its source version and retrieval time. The 7 December 2026 release run inspected 1,814 entries in the cached 2026.12.04 CISA Known Exploited Vulnerabilities catalogue. This is a snapshot, not a live count.",
      "Analysts can filter advisories for remediation or import an authorised JSON event export. Replay uses the supplied timestamps and geography; it leaves unknown locations unknown.",
      "The reference map does not plot attacks from advisory records. Observations and training simulations have separate views. The release check also imported an event file exported by Tracepoint.",
    ],
    limitations: "Supervised, single-operator trial for public advisory review and authorised event imports. No private telemetry feed, inferred IP geolocation or production threat-intelligence service.",
  },
  {
    ...media("tracepoint", [
      ["screen", "The case review from a synthetic sign-in exercise, showing the analyst note and evidence coverage."],
      ["workflow-still", "A search of local analysis history finds the saved training case."],
    ]),
    title: "Tracepoint",
    category: "Security investigation",
    description: "A case workspace where an analyst can correlate events from several log sources and document why a finding should, or should not, be escalated.",
    status: "Verified Local Release",
    technologies: ["JavaScript", "IndexedDB", "JSON", "NDJSON"],
    details: [
      "Normalised events retain references to their source records. An analyst can reconstruct a timeline, review the linked evidence, record a decision and export a reduced event file for Meridian.",
      "Case edits are transactional in the local IndexedDB store. The public recording is an excerpt from a synthetic case review and history search; the intake pane is excluded.",
      "At an escalation score of 40, 12 designed scenarios included five expected escalations and seven negatives. Four were correctly escalated, one was missed and two negatives were escalated: 66.7% precision and 80% recall on these fixtures.",
    ],
    limitations: "Operational customer validation remains outstanding. The designed scenarios do not measure detection performance on customer logs. Local case storage is not a shared or independently audited chain of custody.",
  },
  {
    ...media("postmark", [
      ["workflow-still", "The empty message inspector offers local EML intake without opening message links."],
      ["screen", "Attachment inventory and reported sender authentication for a fictional tabletop exercise email."],
    ]),
    title: "Postmark",
    category: "Email investigation",
    description: "An analyst's workspace for inspecting an email file, weighing sender and link evidence, and preparing a redacted handoff.",
    status: "Verified Local Release",
    technologies: ["JavaScript", "PostalMime", "MIME"],
    details: [
      "The local parser renders HTML as inert text and inventories attachments. The review distinguishes authentication claims supplied by the message from independently verified sender identity.",
      "On 100 held-out original messages, the V2 review rule flagged 17 of 23 phishing examples and none of 77 benign ones. The separate language screener flagged all 23 but also 10 of the 77 benign messages.",
      "On 517 messages from held-out template families, the same review rule flagged only 84 of 268 phishing examples, with no false positives among 249 benign messages. The language screener flagged 239 of 268 and falsely flagged 42 of 249.",
    ],
    limitations: "Controlled test sets, not organisational inboxes. Neither the rules nor the language screener have been qualified for unattended blocking. This release is not a production email-security gateway.",
  },
  {
    ...media("fitting-room", [
      ["screen", "Two garment previews compared side by side on the same generated studio portrait."],
      ["workflow-still", "The garment mask editor with erase and restore brushes over a teal sample tee."],
    ]),
    title: "Fitting Room",
    category: "Garment visualisation",
    description: "A local fitting preview for editing a garment mask, placing it on a portrait and comparing a saved look with the current one.",
    status: "Verified Local Release",
    technologies: ["JavaScript", "MediaPipe", "Canvas", "WebAssembly"],
    details: [
      "Shoulder and hip landmarks guide garment placement. A foreground mask keeps features such as the face and forearms in front of the garment where segmentation permits.",
      "Users can refine the mask, adjust placement manually, compare before and after, and deliberately save, restore or delete local looks.",
      "The release checks exercised mask editing, camera denial and release, local restore and image export. The walkthrough uses generated still imagery, not footage from a customer camera.",
    ],
    limitations: "Physical-camera performance and real-world fitting quality remain unverified. Low light, motion and occlusion can impair placement. The preview does not measure size, fabric drape or professional clothing fit.",
  },
];
