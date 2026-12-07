import type { ProjectEvidenceImage } from "@/types/portfolio";

export type UniversityCase = {
  slug: string;
  title: string;
  category: string;
  description: string;
  status: string;
  image: string;
  technologies: string[];
  gallery: Pick<ProjectEvidenceImage, "src" | "alt" | "caption">[];
  details: string[];
  limitations: string;
};

export const existingUniversityCases: UniversityCase[] = [
  {
    slug: "web-assessment",
    title: "Web Application Vulnerability Assessment Lab",
    category: "Group academic lab | AAHE CYB302",
    description: "Documented a finding in an authorised, isolated training environment and compared the observed behaviour before and after a stricter configuration.",
    status: "Completed academic project",
    image: "/projects/university/web-assessment/defensive-retest-result.png",
    technologies: [
      "DVWA",
      "VirtualBox",
      "Defensive retesting"
    ],
    gallery: [
      {
        src: "/projects/university/web-assessment/defensive-retest-result.png",
        alt: "Comparison of the baseline finding and reduced exposure after stricter settings in an authorised lab.",
        caption: "Defensive retest outcome without raw inputs, requests or addresses."
      }
    ],
    details: [
      "My documented contribution included explaining the methodology and tools and presenting the project conclusion.",
      "The team observed reduced exposure after the configuration change."
    ],
    limitations: "A lab retest of one condition, not a claim that the application is free of vulnerabilities. No testing of public systems."
  },
  {
    slug: "computer-forensics",
    title: "Computer Forensics Investigation",
    category: "Group academic lab | AAHE CYB301",
    description: "Examined a supplied disk image in Autopsy, checked image integrity, and correlated artifacts for an activity timeline.",
    status: "Completed academic project",
    image: "/projects/university/computer-forensics/disk-evidence-workflow.png",
    technologies: [
      "Autopsy",
      "E01 disk image",
      "MD5 verification",
      "Timeline analysis"
    ],
    gallery: [
      {
        src: "/projects/university/computer-forensics/disk-evidence-workflow.png",
        alt: "Disk forensics workflow from integrity verification to artefact and timeline review.",
        caption: "Anonymised summary of the group investigation and my documented contribution."
      }
    ],
    details: [
      "My documented contribution included acquisition and validation, evidence handling, and explaining the integrity checks.",
      "The team compared system and user artefacts to reconstruct a timeline rather than relying on one observation."
    ],
    limitations: "Supplied disk image only. No live memory or active network traffic was collected."
  },
  {
    slug: "streamfast",
    title: "StreamFast DevSecOps Monitoring Lab",
    category: "Individual academic lab | AAHE CYB204",
    description: "Deployed a fictional frontend to a local kind cluster and monitored workload metrics with Prometheus and Grafana.",
    status: "Completed academic project",
    image: "/projects/university/streamfast/deployment-monitoring-overview.png",
    technologies: [
      "Kubernetes",
      "kind",
      "Helm",
      "Prometheus",
      "Grafana"
    ],
    gallery: [
      {
        src: "/projects/university/streamfast/deployment-monitoring-overview.png",
        alt: "StreamFast deployment with three starting replicas, health probes, observability and HPA set to 3–8 at 80% CPU.",
        caption: "Measured lab state is separate from configured autoscaling bounds."
      },
      {
        src: "/projects/university/streamfast/target-health-summary.png",
        alt: "StreamFast monitoring coverage, observations and limits, including target health and unverified scale-out.",
        caption: "Recreated monitoring summary showing the observed target states and limits of the lab."
      }
    ],
    details: [
      "I configured three starting replicas, health probes, autoscaling policy, dashboards, and target monitoring.",
      "Three replicas were deployed. The autoscaler was configured for three to eight replicas at an 80% CPU target."
    ],
    limitations: "The configured HPA bounds and target were documented. A load-triggered replica increase was not demonstrated. Some control-plane targets were down."
  }
];

export const universityCases: UniversityCase[] = [
  {
    slug: "network-forensics",
    title: "Network Forensics Lab Portfolio",
    category: "Individual academic lab | AAHE CYB304",
    description: "Analysed supplied synthetic packet captures and logs, verified evidence integrity, and cross-checked network observations across Wireshark, Zeek, Suricata and Wazuh.",
    status: "Completed academic project",
    image: "/projects/university/network-forensics/protocol-distribution.png",
    technologies: [
      "Wireshark",
      "TShark",
      "Capinfos",
      "Zeek",
      "Suricata",
      "Wazuh",
      "SHA-256"
    ],
    gallery: [
      {
        src: "/projects/university/network-forensics/evidence-handling.png",
        alt: "Network-forensics workflow: verify ten manifest entries, record custody and correlate packets and logs.",
        caption: "How the synthetic evidence moved from integrity checks to interpretation."
      },
      {
        src: "/projects/university/network-forensics/protocol-distribution.png",
        alt: "Reported breakdown of 48 synthetic packets: 38 TCP, 6 UDP, 2 ARP, and 2 ICMP.",
        caption: "Protocol comparison for one supplied synthetic packet capture."
      },
      {
        src: "/projects/university/network-forensics/evidence-correlation.png",
        alt: "Packet, network log and alert sources provide different evidence and have different limitations.",
        caption: "Network evidence correlation, shown without raw packet contents or endpoints."
      }
    ],
    details: [
      "I verified the supplied evidence against the manifest, organised the custody and evidence records, and interpreted the traffic and log artefacts across four lab exercises.",
      "All 10 entries in the Week 1 manifest matched. I compared packet observations with logs and documented what the combined evidence could and could not establish."
    ],
    limitations: "Synthetic coursework evidence only. Encrypted content and attribution were not established. The submission discloses AI help with layout and write-up."
  },
  {
    slug: "codeqa",
    title: "CodeQA: Java Validation and Testing",
    category: "Individual academic coursework | RMIT",
    description: "Designed question-submission workflows and implemented and tested Java validation for a coursework Q&A application.",
    status: "Completed academic project",
    image: "/projects/university/codeqa/reported-test-results.png",
    technologies: [
      "Java",
      "JUnit 5",
      "UML",
      "Requirements analysis"
    ],
    gallery: [
      {
        src: "/projects/university/codeqa/submission-flow.png",
        alt: "Question submission branches after validation: store a valid post or return feedback for invalid input.",
        caption: "Designed question-submission workflow. The companion test figure covers validation."
      },
      {
        src: "/projects/university/codeqa/reported-test-results.png",
        alt: "Three submitted tests where acceptance or rejection matched the expected result.",
        caption: "Valid input and two boundary checks from the CodeQA test submission."
      }
    ],
    details: [
      "I documented the requirements and UML flows and wrote automated validation tests for question posts and comments.",
      "The submitted test table records expected and actual behaviour for valid and invalid posts. The test source uses JUnit Jupiter."
    ],
    limitations: "The tests shown are historical submission results; they were not rerun for the portfolio. The full platform design is separate from the implemented validation logic."
  },
  {
    slug: "trustworthy-systems",
    title: "Trustworthy Systems: Design and Assurance",
    category: "Individual academic design exercise | AAHE CYB306",
    description: "Mapped trust boundaries and sensitive data flows for a fictional campus marketplace, prioritised risks, and identified evidence needed to substantiate proposed controls.",
    status: "Completed academic project",
    image: "/projects/university/trustworthy-systems/marketplace-trust-boundaries.png",
    technologies: [
      "STRIDE",
      "Data-flow diagrams",
      "Risk prioritisation",
      "Assurance evidence"
    ],
    gallery: [
      {
        src: "/projects/university/trustworthy-systems/marketplace-trust-boundaries.png",
        alt: "Proposed marketplace boundary showing user access, service and data stores, identity provider, payment provider and moderation access.",
        caption: "Where trust changes as student data crosses the Campus Marketplace design."
      },
      {
        src: "/projects/university/trustworthy-systems/control-evidence-matrix.png",
        alt: "Design concerns, candidate controls and corresponding evidence to collect for payment, privileges and sessions.",
        caption: "An assurance case starts by identifying what would prove each control works."
      }
    ],
    details: [
      "I drew the data-flow model, reviewed trust assumptions, and paired mitigations with verification requirements and residual risks.",
      "The design review made acceptance criteria explicit for identity, payment state and administrative actions."
    ],
    limitations: "Proposed design and assurance criteria only. No deployed system, implemented controls or production assurance is claimed."
  },
  {
    slug: "azure-networking",
    title: "Azure VNet Connectivity and Storage Controls",
    category: "Individual academic labs | AAHE CYB206",
    description: "Configured a VNet-to-VNet gateway connection in Azure and investigated how account-level settings prevent anonymous storage access in a separate lab.",
    status: "Completed academic project",
    image: "/projects/university/azure-networking/vnet-gateway-topology.png",
    technologies: [
      "Azure Virtual Network",
      "VPN Gateway",
      "Azure Blob Storage",
      "Access control"
    ],
    gallery: [
      {
        src: "/projects/university/azure-networking/vnet-gateway-topology.png",
        alt: "Two Azure virtual networks with gateways displayed as connected; no workloads or traffic tests.",
        caption: "Azure reported connected gateways. No VM-to-VM traffic was tested."
      },
      {
        src: "/projects/university/azure-networking/storage-access-boundary.png",
        alt: "Azure storage account settings prevented anonymous access at container level in the supplied lab.",
        caption: "Account-level anonymous-access protection was confirmed in a separate storage lab."
      }
    ],
    details: [
      "I set up the VNet and gateway resources, reviewed the connection status, and checked the account-level anonymous-access restriction.",
      "Azure showed the two independently configured connection views as connected. In the storage lab the platform restricted anonymous access under the account setting."
    ],
    limitations: "No workload VMs were deployed in the gateway lab; traffic counters remained at zero. Connection status is not application reachability evidence."
  },
];
