export type NavigationItem = {
  label: string;
  soon?: boolean;
} & ({ href: string; path?: never } | { path: string; href?: never });

export type NavigationGroup = {
  heading: { label: string; href?: string };
  items: readonly NavigationItem[];
};

export const comingSoonPath = "/coming-soon";
const pricing = { label: "Pricing", path: "/pricing" } as const;
const pricingCalculator = { path: "/pricing/roi-time-savings-calculator" } as const;

export const navigation: readonly (NavigationItem | { label: string; href?: string; groups: readonly NavigationGroup[] })[] = [
  {
    label: "Solutions",
    href: "/solutions",
    groups: [
      {
        heading: { label: "By Return Type" },
        items: [
          { label: "Individuals (1040)", href: "/solutions#compatibility" },
          { label: "Partnerships (1065)", path: "/solutions/by-return-type/partnerships-1065", soon: true },
          { label: "C Corporations (1120)", path: "/solutions/by-return-type/c-corporations-1120", soon: true },
          { label: "S Corporations (1120-S)", path: "/solutions/by-return-type/s-corporations-1120-s", soon: true },
          { label: "Trusts & Estates (1041)", path: "/solutions/by-return-type/trusts-and-estates-1041", soon: true },
          { label: "Nonprofits (990)", path: "/solutions/by-return-type/nonprofits-990", soon: true },
        ],
      },
      {
        heading: { label: "By Document" },
        items: [
          { label: "K-1 Processing", path: "/solutions/by-document/k-1-processing", soon: true },
          { label: "1099 Processing", path: "/solutions/by-document/1099-processing", soon: true },
        ],
      },
      {
        heading: { label: "How It Works", href: "/solutions" },
        items: [
          { label: "Clear Prep", path: "/solutions/how-it-works/clear-prep" },
          { label: "Smart Review", path: "/solutions/how-it-works/smart-review" },
          { label: "Smart Velocity", path: "/solutions/how-it-works/smart-velocity" },
          { label: "End to End", href: "/solutions#workflow" },
        ],
      },
    ],
  },
  {
    label: "Integrations",
    groups: [
      {
        heading: { label: "Tax Software", href: "/#integrations" },
        items: [
          { label: "Drake", path: "/integrations/tax-software/drake" },
          { label: "Lacerte", path: "/integrations/tax-software/lacerte" },
          { label: "ProConnect", path: "/integrations/tax-software/proconnect" },
          { label: "CCH Axcess", path: "/integrations/tax-software/cch-axcess" },
          { label: "UltraTax CS", path: "/integrations/tax-software/ultratax-cs" },
        ],
      },
      {
        heading: { label: "Integrations" },
        items: [{ label: "Document Storage", path: "/integrations/document-storage" }],
      },
      {
        heading: { label: "Integrations" },
        items: [{ label: "API & Developers", path: "/integrations/api-and-developers" }],
      },
    ],
  },
  pricing,
  {
    label: "Resources",
    groups: [
      {
        heading: { label: "Resources", href: "/#resources" },
        items: [
          { label: "Blog", path: "/resources/blog" },
          { label: "Newsroom", path: "/resources/newsroom" },
          { label: "Webinar", path: "/resources/webinar" },
          { label: "Security and Privacy", href: "/#security" },
          { label: "Case Study", path: "/resources/case-study" },
          { label: "FAQ", href: "/solutions#faq" },
        ],
      },
    ],
  },
  {
    label: "Company",
    groups: [
      {
        heading: { label: "Company" },
        items: [
          { label: "About Us", path: "/company/about-us" },
          { label: "Locations", path: "/company/locations" },
          { label: "Contact Us", href: "mailto:sales@taxvelocity.ai" },
        ],
      },
    ],
  },
];

export const comingSoonSources = navigation.flatMap(item =>
  "groups" in item ? item.groups.flatMap(group => group.items) : [item]
).flatMap(item => item.path ? [item.path] : []).concat(pricingCalculator.path);
