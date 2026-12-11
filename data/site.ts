export interface NavigationItem { label: string; dropdown: boolean }
export interface FooterGroup { label: string; title: string; links: readonly { label: string; href?: string }[] }
export interface HeroStat { value: string; title: string; description: string; icon: string }
export interface Metric { value: string; label: string }
export interface Feature { key: string; title: string; description: string; subtitle: string; image: string; alt: string }
export interface TaxForm { number: string; label: string }
export interface WorkflowStep { title: string; description: string; image: string; icon: string }
export interface Logo { src: string; alt: string }
export interface Resource { id: string; title: string; description: string; image: string; alt: string; label: string; tones: readonly string[] }
export interface Review { quote: string; initials: string; name: string; role: string; stars: string }
export type ReviewPage = readonly Review[];

export const navigation: readonly NavigationItem[] = [
  {
    "label": "Products",
    "dropdown": true
  },
  {
    "label": "Solutions",
    "dropdown": true
  },
  {
    "label": "Pricing",
    "dropdown": false
  },
  {
    "label": "Company",
    "dropdown": false
  }
];

export const footerGroups: readonly FooterGroup[] = [
  {
    "label": "Quick links",
    "title": "Quick Links",
    "links": [
      {
        "label": "How It Works",
        "href": "#workflow"
      },
      {
        "label": "Compatibility",
        "href": "#compatibility"
      },
      {
        "label": "Security",
        "href": "#security"
      },
      {
        "label": "FAQs"
      },
      {
        "label": "Book a Demo",
        "href": "#demo"
      }
    ]
  },
  {
    "label": "Legal",
    "title": "Legal",
    "links": [
      {
        "label": "Privacy Policy"
      },
      {
        "label": "Terms & Conditions"
      },
      {
        "label": "Security",
        "href": "#security"
      }
    ]
  }
];

export const heroStats: readonly HeroStat[] = [
  {
    "value": "500+",
    "title": "CPA & Accounting Firms Served",
    "description": "Solo practitioners to Top 100 firms",
    "icon": "/assets/icons/ui.svg#icon-people"
  },
  {
    "value": "70%",
    "title": "Reduction in document processing time",
    "description": "Measured across 500+ CPA firm deployments",
    "icon": "/assets/icons/ui.svg?v=20261201-7#icon-clock"
  },
  {
    "value": "SOC 2",
    "title": "Type II certified",
    "description": "End-to-end encrypted",
    "icon": "/assets/icons/ui.svg#icon-shield"
  },
  {
    "value": "99.8%",
    "title": "OCR Extraction Accuracy",
    "description": "Across all common tax document types",
    "icon": "/assets/icons/ui.svg?v=20261201-7#icon-scan"
  }
];

export const alternateHeroStats: readonly HeroStat[] = [
  {
    "value": "90%",
    "title": "Lorem ipsum dolor sit amet",
    "description": "Lorem ipsum dolor sit amet, consectetur",
    "icon": "/assets/icons/ui.svg#icon-doc"
  },
  {
    "value": "95%",
    "title": "Lorem ipsum dolor sit amet",
    "description": "Lorem ipsum dolor sit amet, consectetur",
    "icon": "/assets/icons/ui.svg#icon-folder"
  },
  {
    "value": "98%",
    "title": "Lorem ipsum dolor sit amet",
    "description": "Lorem ipsum dolor sit amet, consectetur",
    "icon": "/assets/icons/ui.svg#icon-scan"
  },
  {
    "value": "99%",
    "title": "Lorem ipsum dolor sit amet",
    "description": "Lorem ipsum dolor sit amet, consectetur",
    "icon": "/assets/icons/ui.svg#icon-checklist"
  }
];

export const metrics: readonly Metric[] = [
  {
    "value": "80%",
    "label": "Less time spent on document processing"
  },
  {
    "value": "99.8%",
    "label": "OCR extraction accuracy"
  },
  {
    "value": "500+",
    "label": "CPA and accounting professionals served"
  },
  {
    "value": "100K+",
    "label": "Total tax document processed"
  }
];

export const features: readonly Feature[] = [
  {
    "key": "intelligence",
    "title": "AI Document Intelligence",
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
    "subtitle": "Confidence scores and field validation",
    "image": "/assets/images/ai_document.png",
    "alt": "SmartPrep sign-off screen with earlier signatures and pre-signing checks"
  },
  {
    "key": "preparation",
    "title": "AI Tax Preparation",
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
    "subtitle": "From source documents to a draft return",
    "image": "/assets/images/tax_prep.png",
    "alt": "SmartPrep year-over-year comparison of key tax return lines"
  },
  {
    "key": "research",
    "title": "AI Tax Research Assistant",
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
    "subtitle": "Look up workflow information during review",
    "image": "/assets/images/tax_research.png",
    "alt": "SmartPrep review workspace with a tax summary, issues, and source documents"
  },
  {
    "key": "validation",
    "title": "Data Validation & Review",
    "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut",
    "subtitle": "Resolve differences and record the review",
    "image": "/assets/images/data_validation.png",
    "alt": "SmartPrep audit view showing the review timeline and decisions on a return"
  }
];

export const taxForms: readonly TaxForm[] = [
  {
    "number": "1040",
    "label": "Individual"
  },
  {
    "number": "1065",
    "label": "Partnership"
  },
  {
    "number": "1120",
    "label": "C-Corporation"
  },
  {
    "number": "1120-S",
    "label": "S-Corporation"
  },
  {
    "number": "990",
    "label": "Tax-Exempt"
  },
  {
    "number": "709",
    "label": "Gift Tax"
  },
  {
    "number": "1041",
    "label": "Estate & Trust"
  }
];

export const workflowSteps: readonly WorkflowStep[] = [
  {
    "title": "Step 1: Smart Prep",
    "description": "The agent takes the input, performs calculations and generates the return.",
    "image": "/assets/images/workflow_icon.png",
    "icon": "/assets/icons/ui.svg#icon-zap"
  },
  {
    "title": "Step 2: Intelligent Review",
    "description": "CPAs examine return line items, flagged differences, source documents, and year-over-year comparisons.",
    "image": "/assets/images/review_icon.png",
    "icon": "/assets/icons/ui.svg?v=20261201-20#icon-checklist"
  },
  {
    "title": "Step 3: Professional Control",
    "description": "Reviewers can ask questions, override values, add notes, and stage changes before sign-off.",
    "image": "/assets/images/professional_control.png",
    "icon": "/assets/icons/ui.svg#icon-people"
  },
  {
    "title": "Step 4: Compliance and Audit Trail",
    "description": "Complete compliance checks, record review actions, and sign off with a clear history of activity.",
    "image": "/assets/images/compliance_audit_icon.png",
    "icon": "/assets/icons/ui.svg#icon-shield"
  }
];

export const partnerLogos: readonly Logo[] = [
  {
    "src": "/assets/images/sage-partner.png",
    "alt": "Sage Partner"
  },
  {
    "src": "/assets/images/quickbooks-self-employed.png",
    "alt": "Intuit QuickBooks Self-Employed"
  },
  {
    "src": "/assets/images/iso-9001-2015.png",
    "alt": "ISO 9001:2015"
  },
  {
    "src": "/assets/images/iso-27001.png",
    "alt": "ISO 27001"
  }
];

export const taxStackLogos: readonly Logo[] = [
  {
    "src": "/assets/images/Logos/quickbooks.png",
    "alt": "QuickBooks"
  },
  {
    "src": "/assets/images/Logos/xero.png",
    "alt": "Xero"
  },
  {
    "src": "/assets/images/Logos/drake-software.png",
    "alt": "Drake Software"
  },
  {
    "src": "/assets/images/Logos/intuit-lacerte-tax.png",
    "alt": "Intuit Lacerte Tax"
  },
  {
    "src": "/assets/images/Logos/intuit-proconnect.png",
    "alt": "Intuit ProConnect"
  },
  {
    "src": "/assets/images/Logos/cch-axcess.png",
    "alt": "CCH Axcess"
  },
  {
    "src": "/assets/images/Logos/ultratax-cs.png",
    "alt": "UltraTax CS"
  },
  {
    "src": "/assets/images/Logos/api-integration.png",
    "alt": "API integration"
  }
];

export const resources: readonly Resource[] = [
  {
    "id": "product-interface-media",
    "title": "Product Interface",
    "description": "Intuitive workspace designed for review efficiency.",
    "image": "/assets/images/product_interface.png",
    "alt": "Tax Velocity product dashboard",
    "label": "Product interface preview",
    "tones": [
      "blue",
      "teal",
      "violet"
    ]
  },
  {
    "id": "sample-output-media",
    "title": "Sample Outputs",
    "description": "Examine the quality and accuracy of AI-prepared returns.",
    "image": "/assets/images/sample_outputs.png",
    "alt": "Sample prepared tax document",
    "label": "Sample tax return preview",
    "tones": [
      "teal",
      "violet",
      "blue"
    ]
  },
  {
    "id": "review-process-media",
    "title": "Review Process",
    "description": "See how sign-offs and audit trails are captured.",
    "image": "/assets/images/review_process.png",
    "alt": "Tax Velocity review history screen",
    "label": "Review process preview",
    "tones": [
      "violet",
      "blue",
      "teal"
    ]
  }
];

export const reviews: readonly ReviewPage[] = [
  [
    {
      "quote": "“We cut our document processing time by 75% and now handle 30% more returns with the same staff. Our preparers actually get home for dinner during peak March.”",
      "initials": "SC",
      "name": "Sarah Chen, CPA",
      "role": "Managing Partner • Chen & Associates, Austin, TX",
      "stars": "★★★★★"
    },
    {
      "quote": "“The other solutions choked on complex K-1s and 80-page brokerage statements. Tax Velocity nails them on the first try and flags discrepancies before we file.”",
      "initials": "MR",
      "name": "Michael Rodriguez, EA",
      "role": "Senior Tax Director • Rodriguez Advisory Group",
      "stars": "★★★★★"
    }
  ],
  [
    {
      "quote": "“Seeing the source document next to a flagged value makes it easier to pick up a return that someone else prepared.”",
      "initials": "PS",
      "name": "Priya Shah",
      "role": "Sample review · Tax Manager",
      "stars": "★★★★★"
    },
    {
      "quote": "“I can see what’s ready for review and what still needs a decision without going through a long email thread.”",
      "initials": "DH",
      "name": "Daniel Hart",
      "role": "Sample review · Senior Tax Associate",
      "stars": "★★★★★"
    }
  ],
  [
    {
      "quote": "“Having the source, the reviewer’s notes, and the sign-off in one place makes it easier to understand what changed.”",
      "initials": "MO",
      "name": "Maya Ortiz",
      "role": "Sample review · Review Lead",
      "stars": "★★★★★"
    },
    {
      "quote": "“I start with the flagged fields, then go to the supporting documents for anything that needs a closer look.”",
      "initials": "EB",
      "name": "Evan Brooks",
      "role": "Sample review · Tax Preparer",
      "stars": "★★★★★"
    }
  ],
  [
    {
      "quote": "“When a return moves between team members, I can see which documents came in and which questions are still open.”",
      "initials": "LB",
      "name": "Leah Bennett",
      "role": "Sample review · Tax Operations Lead",
      "stars": "★★★★★"
    },
    {
      "quote": "“The review history gives me a clear record of who signed off and what they checked before the return moved forward.”",
      "initials": "JP",
      "name": "Jordan Park",
      "role": "Sample review · Client Services Manager",
      "stars": "★★★★★"
    }
  ]
];

export const pilotChecklist: readonly string[] = [
  "An initial discussion about your firm’s tax preparation workflow",
  "An assessment of supported software and return types",
  "A demonstration of relevant product capabilities",
  "Agreed evaluation scope and review criteria",
  "Guidance on implementation and next steps"
];
