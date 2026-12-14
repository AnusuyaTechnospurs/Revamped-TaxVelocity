import type { Feature, HeroStat, Metric } from "./site";

export const demoEmail = "mailto:sales@taxvelocity.ai?subject=Tax%20Velocity%20demo";
export const trialEmail = "mailto:sales@taxvelocity.ai?subject=Tax%20Velocity%20free%20trial";

export const revisedStats: readonly HeroStat[] = [
  { title: "AI Preparation", description: "Solo practitioners to Top 100 firms", value: "", icon: "/assets/icons/ui.svg#icon-people" },
  { title: "Tax-Ready Files", description: "Measured across 500+", value: "", icon: "/assets/icons/ui.svg#icon-clock" },
  { title: "Smart Review with Audit Trail", description: "End-to-end encrypted", value: "", icon: "/assets/icons/ui.svg#icon-shield" },
  { title: "OCR & Data Extraction", description: "Across all common tax document types", value: "", icon: "/assets/icons/ui.svg#icon-scan" }
];

export const rotatingStats: readonly HeroStat[] = [
  { title: "Document Intake", description: "Secure collection from any source", value: "", icon: "/assets/icons/ui.svg#icon-doc" },
  { title: "Structured Data", description: "Mapped to tax software fields", value: "", icon: "/assets/icons/ui.svg#icon-folder" },
  { title: "Year-over-Year Review", description: "Flag unexpected changes", value: "", icon: "/assets/icons/ui.svg#icon-checklist" },
  { title: "Source-Level Verification", description: "Check figures against original documents", value: "", icon: "/assets/icons/ui.svg#icon-scan" }
];

export const revisedMetrics: readonly Metric[] = [
  { value: "70%", label: "Reduction in document processing time" },
  { value: "99.8%", label: "OCR extraction accuracy" },
  { value: "SOC 2", label: "Type II certified" },
  { value: "500+", label: "CPA & accounting firms served" }
];

export interface Capability extends Feature {
  imageSize: readonly [width: number, height: number];
  poster: string;
  durationMs: number;
}

export const capabilities: readonly Capability[] = [
  { key: "ocr", title: "AI-Powered OCR & Extraction:", description: "Extract relevant tax information from source documents.", subtitle: "Confidence scores and field validation", image: "/assets/images/capability-ocr.gif", alt: "AI-Powered OCR & Extraction preview", imageSize: [508, 508], poster: "/assets/images/capability-ocr-still.png", durationMs: 5100 },
  { key: "document-management", title: "Document Management:", description: "Keep supporting tax documents organized and accessible throughout the preparation and review process.", subtitle: "Organize and access source documents", image: "/assets/images/capability-document-management.gif", alt: "Document Management preview", imageSize: [508, 507], poster: "/assets/images/capability-document-management-still.png", durationMs: 5400 },
  { key: "flagged-differences", title: "Flagged Differences:", description: "Identify variances with supporting documents, notes, and comparison views that help investigate what changed.", subtitle: "Review variances alongside supporting information", image: "/assets/images/capability-flagged-differences.gif", alt: "Flagged Differences preview", imageSize: [508, 506], poster: "/assets/images/capability-flagged-differences-still.png", durationMs: 5400 },
  { key: "override", title: "Override & Stage:", description: "Adjust prepared values, add reviewer notes, and stage changes to save. This is your accuracy check.", subtitle: "Control prepared values and review decisions", image: "/assets/images/capability-override.gif", alt: "Override & Stage preview", imageSize: [508, 508], poster: "/assets/images/capability-override-still.png", durationMs: 6600 },
  { key: "year-over-year", title: "Year-over-year comparison:", description: "Compare current-year figures with prior-year information and identify unexpected changes that need attention.", subtitle: "Review changes across tax years", image: "/assets/images/capability-year-over-year.gif", alt: "Year-over-year comparison preview", imageSize: [508, 504], poster: "/assets/images/capability-year-over-year-still.png", durationMs: 4200 },
  { key: "missing-document-check", title: "Missing Document Check:", description: "Compare document requirements against the previous year, identify missing items, and mark documents as not required.", subtitle: "Check document requirements", image: "/assets/images/capability-missing-document-check.gif", alt: "Missing Document Check preview", imageSize: [508, 508], poster: "/assets/images/capability-missing-document-check-still.png", durationMs: 5400 },
  { key: "source-document-access", title: "Source Document Access:", description: "View original source documents alongside the tax return to verify information without switching between files.", subtitle: "Verify figures against source documents", image: "/assets/images/capability-source-document-access.gif", alt: "Source Document Access preview", imageSize: [508, 508], poster: "/assets/images/capability-source-document-access-still.png", durationMs: 5100 },
  { key: "workpapers", title: "Workpapers:", description: "Access supporting forms and calculations that provide the details needed for return review.", subtitle: "Review supporting forms and calculations", image: "/assets/images/capability-workpapers.gif", alt: "Workpapers preview", imageSize: [508, 507], poster: "/assets/images/capability-workpapers-still.png", durationMs: 5100 },
  { key: "ask-tax-pro", title: "Ask Tax Pro:", description: "Get answers to tax-related questions directly within the return workflow.", subtitle: "Ask questions during return review", image: "/assets/images/capability-ask-tax-pro.gif", alt: "Ask Tax Pro preview", imageSize: [508, 507], poster: "/assets/images/capability-ask-tax-pro-still.png", durationMs: 5100 },
  { key: "compliance-checks", title: "Compliance Checks:", description: "Run checks before completion and record CPA due diligence for a documented review process.", subtitle: "Document your compliance review", image: "/assets/images/capability-compliance-checks.gif", alt: "Compliance Checks preview", imageSize: [506, 501], poster: "/assets/images/capability-compliance-checks-still.png", durationMs: 5400 },
  { key: "audit-trail", title: "Audit Trail:", description: "Maintain a record of changes, overrides, notes, saves, and other actions throughout the return workflow.", subtitle: "Trace actions across preparation and review", image: "/assets/images/capability-audit-trail.gif", alt: "Audit Trail preview", imageSize: [508, 508], poster: "/assets/images/capability-audit-trail-still.png", durationMs: 5400 }
];

export const capabilityPageSize = 4;

export const painPoints = [
  { problem: "Staffing Shortage & Burnout", issue: "Your best people spend 40% of their week on research that could be automated. Staff churn is accelerating and replacing senior staff costs $80K+.", solution: "AI Workflow", response: "Let your experts handle 2.5x the client load. AI handles first-draft research and preparation, so your team focuses on high-value advisory services." },
  { problem: "Complex Research Takes Too Long", issue: "An S-Corp election analysis can take 4 hours. Multi-state nexus questions derail your whole day. Research backlog extends client delivery timelines.", solution: "Instant, Cited Tax Research", response: "Get cited, defensible answers in under 60 seconds. IRC sections, Rev. Rulings, PLRs, and CCAs with full audit trail. Even covers complex cases." },
  { problem: "Compliance Risk & Audit Exposure", issue: "Missing a nexus trigger, an R&D credit eligibility check, or a penalty abatement opportunity costs clients thousands and puts the relationship at risk.", solution: "Proactive Risk Detection", response: "Every answer cites the source. We never train on client data. Built for preparers and reviewers with a malpractice-aware accuracy standard from day one." },
  { problem: "Repetitive Manual Entry", issue: "Entering the same tax information across files adds time to document preparation.", solution: "Intelligent Data Extraction", response: "Use OCR to capture relevant information from tax documents and reduce repetitive data entry." },
  { problem: "Supporting Documents Are Hard to Find", issue: "Reviewers lose time switching between files when a prepared value needs verification.", solution: "Source-Level Verification", response: "Access original source documents alongside prepared figures and keep review notes in one place." },
  { problem: "Slow Team Handoffs", issue: "When a return changes hands, reviewers need to know what was checked and which items remain open.", solution: "Connected Review Workflows", response: "Keep flagged differences, review notes, and sign-off history together before finalizing the return." }
];

export const workflowCards = [
  { title: "Document Intake & Upload", icon: "/assets/images/workflow-document-intake.png", description: "Secure document collection from any source", checks: ["Client portal uploads", "Bulk drag-and-drop", "Email-to-intake forwarding"] },
  { title: "OCR & Extraction", icon: "/assets/images/workflow-ocr-extraction.png", description: "AI reads and extracts every data field", checks: ["80+ form types recognized", "Hand-written numbers supported", "Multi-page PDF stitching"] },
  { title: "Validate & Flag", icon: "/assets/images/workflow-validate-flag.png", description: "Cross-check and anomaly detection", checks: ["Schema-level field checks", "Prior-year variance flags", "Confidence scoring"] },
  { title: "Structure & Map", icon: "/assets/images/workflow-structure-map.png", description: "Data mapped to tax software fields", checks: ["Map fields to tax-software schema", "Custom firm-level rules", "Reviewer queue"] },
  { title: "Export and Deliver", icon: "/assets/images/workflow-export-deliver.png", description: "Tax-ready files pushed to your software", checks: ["Direct push to Lacerte/ProConnect", "CSV/JSON/Excel", "Immutable audit log per file"] }
];

export const trustCards = [
  { title: "Purpose-Built for Tax Documents", description: "Designed to understand tax documents and the information that matters to accurate tax preparation." },
  { title: "Your Data Stays Yours", description: "Client data is never used to train AI models, keeping sensitive tax information protected." },
  { title: "SOC 2 Type II Certified", description: "Security practices designed to meet rigorous standards for protecting client information." },
  { title: "Designed with CPA Expertise", description: "Built with input from CPAs and tax professionals who understand the realities of tax preparation and review." },
  { title: "99%+ Accuracy", description: "Built to deliver high levels of accuracy in tax document processing and preparation." },
  { title: "Immutable Audit Trails", description: "Maintain a permanent, traceable record of document activity to support transparency and accountability." }
];

export const benefits = [
  { title: "Reduce Manual Preparation Effort", description: "Use OCR-powered data extraction to capture relevant information from tax documents and reduce repetitive data entry." },
  { title: "Automate Tax Calculations", description: "Let Smart Prep perform tax calculations and generate prepared returns, giving preparers more time to focus on review." },
  { title: "Identify Variances and Missing Information", description: "Compare current- and prior-year figures, flag unexpected changes, and identify missing documents for closer attention." },
  { title: "Simplify Source-Level Verification", description: "Access original source documents alongside prepared return figures to verify information without switching between files." },
  { title: "Make Reviews More Focused", description: "Review flagged differences, supporting calculations, workpapers, and notes in one place to investigate items that need attention." },
  { title: "Maintain CPA Control and Accountability", description: "Override prepared values, document review decisions, run compliance checks, and maintain an audit trail before final sign-off." }
];

export const modules = [
  {
    short: "Doc Intelligence & Extraction",
    title: "Document Intelligence & Extraction",
    subtitle: "Turn Tax Documents into Structured, Actionable Information.",
    description: "Extract, reconcile, and analyze tax information across source documents and prior-year records while keeping sensitive client data protected.",
    checks: [
      "Multi-format OCR for PDFs and scans",
      "Automatic field classification (W-2, 1099, K-1)",
      "Confidence scoring on every value",
      "Handwriting recognition",
      "Bulk upload with auto-sorting",
      "Duplicate document detection"
    ],
    artwork: {
      src: "/assets/images/module-document-intelligence.png",
      alt: "Example extracted W-2 data with field confidence indicators",
      width: 595,
      height: 672,
      leftInset: 0
    }
  },
  {
    short: "Intelligent Research Engine",
    title: "Intelligent Tax Research Engine",
    subtitle: "Turn Complex Tax Research into Clear, Source-Backed Answers.",
    description: "Get answers to tax questions through plain-English queries, with cited sources, confidence scoring, and visibility into conflicting guidance.",
    checks: [
      "Research across the IRC, Treasury Regulations, Revenue Rulings, PLRs, CCAs, and Tax Court decisions",
      "Updates within 24 hours of new IRS guidance releases",
      "Automatic conflict detection for ambiguities and circuit splits",
      "Confidence scoring and transparent uncertainty indicators",
      "Complete research audit trails, including sources, model version, and timestamps"
    ],
    artwork: {
      src: "/assets/images/module-tax-research.png",
      alt: "Example research answer with citations, confidence scoring, and a conflicting-guidance alert",
      width: 740,
      height: 674,
      leftInset: 113
    }
  },
  {
    short: "Proactive Risk Detection",
    title: "Proactive Risk Detection Engine",
    subtitle: "Identify Tax Risks and Opportunities Across Your Client Portfolio.",
    description: "Continuously monitor client entities to identify compliance exposure, potential credits, filing risks, and opportunities that need attention.",
    checks: [
      "Continuous monitoring across client entities",
      "Economic nexus detection across all 50 states",
      "Identification of R&D, §45L, §179D, and ERC cleanup opportunities",
      "IRS notice pattern matching",
      "Priority-ranked risk dashboard based on severity, deadlines, and estimated financial impact"
    ],
    artwork: {
      src: "/assets/images/module-risk-detection.png",
      alt: "Risk dashboard with nexus monitoring, ranked clients, alerts, and deadlines",
      width: 740,
      height: 674,
      leftInset: 113
    }
  },
  {
    short: "Workflow Automation",
    title: "Workflow Automation & Document Drafting",
    subtitle: "Automate Routine Tax Documentation and Client Deliverables.",
    description: "Reduce repetitive drafting and administrative work with automated tax communications, planning documents, and delivery workflows.",
    checks: [
      "Client memos with inline citations and plain-language explanations",
      "IRS notice response generation for CP2000, 6530, and audit IDR responses",
      "Engagement letters populated using intake data",
      "Tax planning summaries with scenario comparisons and dollar-impact estimates",
      "Integrated e-signature collection",
      "Automatic firm branding across deliverables"
    ],
    artwork: {
      src: "/assets/images/module-workflow-drafting.png",
      alt: "Document workflow progressing from generation to review to delivery, with a drafted memo and signed letter",
      width: 594,
      height: 672,
      leftInset: 0
    }
  },
  {
    short: "Performance Analytics",
    title: "Performance Analytics & Practice Intelligence",
    subtitle: "Make Better Decisions with Clearer Insights into Firm Performance.",
    description: "Turn operational and client-level data into actionable insights for resource planning, profitability analysis, and practice growth.",
    checks: [
      "Staff utilization and realization tracking",
      "Per-client profitability and time-to-completion benchmarks",
      "Research activity and query analytics",
      "Busy-season capacity planning and workload distribution",
      "Client retention risk scoring",
      "Exportable partner reports and firm KPI dashboards"
    ],
    artwork: {
      src: "/assets/images/module-practice-analytics.png",
      alt: "Firm KPI dashboard showing utilization, realization, profit, workload, and retention",
      width: 594,
      height: 672,
      leftInset: 0
    }
  },
  {
    short: "Security & Compliance",
    title: "Enterprise Security & Compliance Infrastructure",
    subtitle: "Protect Client Data with Enterprise-Grade Security and Accountability.",
    description: "Safeguard sensitive tax information with certified security practices, controlled access, encryption, and comprehensive audit records.",
    checks: [
      "SOC 2 Type II certification",
      "AES-256 encryption at rest and TLS 1.3 in transit",
      "Per-firm key management",
      "Role-based access with client- and action-level permissions",
      "SAML SSO and directory synchronization with Azure AD and Okta on Enterprise plans",
      "Searchable, exportable audit logs",
      "Contractual commitment that client data is never used to train AI models"
    ],
    artwork: {
      src: "/assets/images/module-security-compliance.png",
      alt: "Security overview with encryption and SSO badges, access controls, and recent audit events",
      width: 744,
      height: 674,
      leftInset: 149
    }
  }
] as const;

export const faq: readonly (readonly [question: string, answer: string])[] = [
  ["Will Tax Velocity work with our existing tax software and systems?", "Tax Velocity supports direct integrations and document workflows. Compatibility depends on the systems your firm currently uses. Contact our team to discuss your existing technology environment and integration requirements."],
  ["Do we need to change our existing tax preparation process to use Tax Velocity?", "Tax Velocity is designed to support tax operations through its connected modules for document processing, research, risk detection, and workflow automation. The implementation approach can be discussed based on your firm's existing processes."],
  ["Can we rely on AI-generated tax research for client work?", "Tax Velocity provides cited, source-linked research results, confidence scoring, and visibility into conflicting guidance. Tax professionals can review the underlying sources and apply their judgment before relying on research in client matters."],
  ["How do we know the information extracted from tax documents is accurate?", "Tax Velocity reports 99%+ extraction accuracy on common tax documents, including K-1, W-2, 1099, 1065, and 1120-S. Extracted information can be checked against source documents as part of your firm's review process."],
  ["Is our client data used to train AI models?", "No. Tax Velocity provides a contractual commitment that client data is never used to train AI models. The platform also uses encryption and access controls to protect sensitive information."],
  ["How long does it take to implement Tax Velocity?", "The stated full setup time is under 30 minutes. Your firm's implementation requirements may vary depending on integrations, access configuration, and the modules being deployed."],
  ["Can we try Tax Velocity before committing?", "Yes. Tax Velocity offers a 14-day free trial, allowing firms to explore the platform before making a commitment."]
];
