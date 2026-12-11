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

interface Capability extends Feature {
  imageSize?: readonly [width: number, height: number];
}

export const capabilities: readonly Capability[] = [
  { key: "ocr", title: "AI-Powered OCR & Extraction:", description: "Extract relevant tax information from source documents.", subtitle: "Confidence scores and field validation", image: "/assets/images/capability-ocr-preview.png", alt: "Form 1040 year-over-year comparison of wages, interest, and business income", imageSize: [570, 388] },
  { key: "document-management", title: "Document Management:", description: "Keep supporting tax documents organized and accessible throughout the preparation and review process.", subtitle: "Organize and access source documents", image: "", alt: "" },
  { key: "flagged-differences", title: "Flagged Differences:", description: "Identify variances with supporting documents, notes, and comparison views that help investigate what changed.", subtitle: "Review variances alongside supporting information", image: "/assets/images/tax_research.png", alt: "Smart Review highlights a refund difference and items that need attention" },
  { key: "override", title: "Override & Stage:", description: "Adjust prepared values, add reviewer notes, and stage changes to save. This is your accuracy check.", subtitle: "Control prepared values and review decisions", image: "", alt: "" },
  { key: "year-over-year", title: "Year-over-year comparison:", description: "Compare current-year figures with prior-year information and identify unexpected changes that need attention.", subtitle: "Review changes across tax years", image: "/assets/images/tax_prep.png", alt: "Smart Review compares key return lines across tax years" },
  { key: "missing-document-check", title: "Missing Document Check:", description: "Compare document requirements against the previous year, identify missing items, and mark documents as not required.", subtitle: "Check document requirements", image: "", alt: "" },
  { key: "source-document-access", title: "Source Document Access:", description: "View original source documents alongside the tax return to verify information without switching between files.", subtitle: "Verify figures against source documents", image: "", alt: "" },
  { key: "workpapers", title: "Workpapers:", description: "Access supporting forms and calculations that provide the details needed for return review.", subtitle: "Review supporting forms and calculations", image: "", alt: "" },
  { key: "ask-tax-pro", title: "Ask Tax Pro:", description: "Get answers to tax-related questions directly within the return workflow.", subtitle: "Ask questions during return review", image: "", alt: "" },
  { key: "compliance-checks", title: "Compliance Checks:", description: "Run checks before completion and record CPA due diligence for a documented review process.", subtitle: "Document your compliance review", image: "", alt: "" },
  { key: "audit-trail", title: "Audit Trail:", description: "Maintain a record of changes, overrides, notes, saves, and other actions throughout the return workflow.", subtitle: "Trace actions across preparation and review", image: "/assets/images/data_validation.png", alt: "Smart Review audit timeline shows decisions on a tax return" }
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
  { short: "Doc Intelligence & Extraction", title: "Document Intelligence & Extraction", subtitle: "Turn Tax Documents into Structured, Actionable Information.", description: "Extract, reconcile, and analyze tax information across source documents and prior-year records while keeping sensitive client data protected.", checks: ["Multi-format OCR for PDFs and scans", "Automatic field classification (W-2, 1099, K-1)", "Confidence scoring on every value", "Handwriting recognition", "Bulk upload with auto-sorting", "Duplicate document detection"], labels: ["Wages (Box 1)", "Federal Withholding", "Taxpayer SSN"], values: ["$84,250.00", "$12,410.00", "***-**-4421"] },
  { short: "Intelligent Research Engine", title: "Intelligent Research Engine", subtitle: "Find cited tax information during review.", description: "Look up tax research and trace answers back to the supporting material.", checks: ["Cited answers", "Source references", "Research audit trail"], labels: ["Question", "Source", "Review"], values: ["Tax treatment", "Supporting citation", "Ready to verify"] },
  { short: "Proactive Risk Detection", title: "Proactive Risk Detection", subtitle: "See which items need closer attention.", description: "Find variances and missing information while reviewing prepared returns.", checks: ["Prior-year variances", "Missing documents", "Reviewer follow-up"], labels: ["Variance", "Source documents", "Review"], values: ["Flagged", "Check requested", "Pending"] },
  { short: "Workflow Automation", title: "Workflow Automation", subtitle: "Connect preparation and review.", description: "Move from document intake to structured data and reviewer sign-off in one workflow.", checks: ["Document intake", "Automated preparation", "Reviewer queue"], labels: ["Intake", "Preparation", "Sign-off"], values: ["Received", "Draft prepared", "Pending"] },
  { short: "Performance Analytics", title: "Performance Analytics", subtitle: "See the progress of your review workload.", description: "Track processing and review status across your document workflows.", checks: ["Processing progress", "Reviewer status", "Workload overview"], labels: ["Documents", "Preparation", "Review"], values: ["Collected", "In progress", "Queued"] },
  { short: "Security & Compliance", title: "Security & Compliance", subtitle: "Keep a traceable record of document and review activity.", description: "Protect client information and record review decisions before final sign-off.", checks: ["Protected client data", "Compliance checks", "Immutable audit trails"], labels: ["Access", "Compliance", "Audit"], values: ["Protected", "Check required", "Recorded"] }
];

export const faq = [
  ["Will Tax Velocity work with our existing tax software and systems?", "Tax Velocity supports direct integrations and document workflows. Compatibility depends on the systems your firm currently uses. Contact our team to discuss your existing technology environment and integration requirements."],
  ["Do we need to change our existing tax preparation process to use Tax Velocity?", "The evaluation starts with your current preparation and review workflow so your firm can assess where Tax Velocity fits."],
  ["Can we rely on AI-generated tax research for client work?", "The research tools provide citations for review. Check the cited sources and apply professional judgment before relying on an answer for client work."],
  ["How do we know the information extracted from tax documents is accurate?", "Confidence scores, field checks, and flagged differences help reviewers verify extracted figures against the original documents."],
  ["Is our client data used to train AI models?", "Tax Velocity does not use client data to train AI models."],
  ["How long does it take to implement Tax Velocity?", "The evaluation covers your software, return types, and workflow requirements. The team can discuss implementation and next steps with you."],
  ["Can we try Tax Velocity before committing?", "Use the free trial link to contact the team about trying Tax Velocity with your firm."],
  ["What happens after we book a demo?", "The team discusses your current workflow, shows the relevant product capabilities, and reviews evaluation options."]
] as const;
