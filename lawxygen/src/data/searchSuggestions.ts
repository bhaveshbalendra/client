export interface SearchSuggestion {
  id: string;
  title: string;
  category: "service" | "lawyer" | "popular";
  url: string;
  description?: string;
}

export const searchSuggestions: SearchSuggestion[] = [
  // Popular Searches
  {
    id: "trademark",
    title: "Trademark Registration",
    category: "popular",
    url: "/services/trademark-registration",
    description: "Register your brand and protect your intellectual property",
  },
  {
    id: "incorporation",
    title: "Company Incorporation",
    category: "popular",
    url: "/services/private-limited-company",
    description: "Start your business with proper legal structure",
  },
  {
    id: "gst",
    title: "GST Registration",
    category: "popular",
    url: "/services/gst-registration",
    description: "Get your business GST compliant",
  },
  {
    id: "divorce",
    title: "Divorce Lawyer",
    category: "popular",
    url: "/services/divorce",
    description: "Expert legal help for divorce proceedings",
  },

  // Business Setup
  {
    id: "private-limited-company",
    title: "Private Limited Company",
    category: "service",
    url: "/services/private-limited-company",
    description: "Register a Private Limited Company",
  },
  {
    id: "llp-registration",
    title: "Limited Liability Partnership",
    category: "service",
    url: "/services/llp-registration",
    description: "Register a Limited Liability Partnership",
  },
  {
    id: "opc-registration",
    title: "One Person Company",
    category: "service",
    url: "/services/one-person-company",
    description: "Form a One Person Company",
  },
  {
    id: "sole-proprietorship",
    title: "Sole Proprietorship",
    category: "service",
    url: "/services/sole-proprietorship",
    description: "Start a Sole Proprietorship business",
  },
  {
    id: "nidhi-company",
    title: "Nidhi Company",
    category: "service",
    url: "/services/nidhi-company",
    description: "Register a Nidhi Company",
  },
  {
    id: "producer-company",
    title: "Producer Company",
    category: "service",
    url: "/services/producer-company",
    description: "Form a Producer Company",
  },
  {
    id: "partnership-firm",
    title: "Partnership Firm",
    category: "service",
    url: "/services/partnership-firm",
    description: "Register a Partnership Firm",
  },
  {
    id: "startup-india-registration",
    title: "Startup India Registration",
    category: "service",
    url: "/services/startup-india",
    description: "Register under Startup India program",
  },

  // Tax & Compliance
  {
    id: "gst-registration",
    title: "GST Registration",
    category: "service",
    url: "/services/gst-registration",
    description: "Register for Goods & Services Tax",
  },
  {
    id: "gst-filing",
    title: "GST Filing",
    category: "service",
    url: "/services/gst-filing",
    description: "Regular GST return filing",
  },
  {
    id: "gst-login-portal",
    title: "GST Login Portal",
    category: "service",
    url: "/services/gst-login-portal",
    description: "Access the GST portal",
  },
  {
    id: "hsn-code-finder",
    title: "HSN Code Finder",
    category: "service",
    url: "/services/hsn-code-finder",
    description: "Find the right HSN code",
  },
  {
    id: "tds-filing",
    title: "TDS Filing",
    category: "service",
    url: "/services/tds-filing",
    description: "File TDS returns accurately",
  },
  {
    id: "annual-compliance",
    title: "Annual Compliance",
    category: "service",
    url: "/services/annual-compliance",
    description: "Complete annual filing requirements",
  },
  {
    id: "roc-compliance",
    title: "ROC Compliance",
    category: "service",
    url: "/services/roc-compliance",
    description: "Comply with Registrar of Companies rules",
  },
  {
    id: "accounting-services",
    title: "Accounting Services",
    category: "service",
    url: "/services/accounting-services",
    description: "Professional accounting & bookkeeping",
  },

  // Intellectual Property
  {
    id: "trademark-registration",
    title: "Trademark Registration",
    category: "service",
    url: "/services/trademark-registration",
    description: "Register your brand's trademark",
  },
  {
    id: "trademark-search",
    title: "Trademark Search",
    category: "service",
    url: "/services/trademark-search",
    description: "Check if your trademark is available",
  },
  {
    id: "trademark-objection",
    title: "Trademark Objection",
    category: "service",
    url: "/services/trademark-objection",
    description: "Handle trademark examination reports",
  },
  {
    id: "copyright-registration",
    title: "Copyright Registration",
    category: "service",
    url: "/services/copyright-registration",
    description: "Protect your creative works",
  },
  {
    id: "patent-filing",
    title: "Patent Filing",
    category: "service",
    url: "/services/patent-filing",
    description: "Patent your innovations & inventions",
  },
  {
    id: "design-registration",
    title: "Design Registration",
    category: "service",
    url: "/services/design-registration",
    description: "Protect your product designs",
  },
  {
    id: "international-trademark",
    title: "International Trademark",
    category: "service",
    url: "/services/international-trademark",
    description: "Global trademark protection",
  },
  {
    id: "trademark-class-finder",
    title: "Trademark Class Finder",
    category: "service",
    url: "/services/trademark-class-finder",
    description: "Find the right trademark class",
  },

  // Documentation
  {
    id: "business-contracts",
    title: "Business Contracts",
    category: "service",
    url: "/services/business-contracts",
    description: "Essential business legal documents",
  },
  {
    id: "nda-agreement",
    title: "NDA Agreement",
    category: "service",
    url: "/services/nda-agreement",
    description: "Non-Disclosure Agreement drafting",
  },
  {
    id: "service-level-agreement",
    title: "Service Level Agreement",
    category: "service",
    url: "/services/service-level-agreement",
    description: "SLA drafting and review",
  },
  {
    id: "shareholders-agreement",
    title: "Shareholders Agreement",
    category: "service",
    url: "/services/shareholders-agreement",
    description: "Structure your company ownership",
  },
  {
    id: "founders-agreement",
    title: "Founders Agreement",
    category: "service",
    url: "/services/founders-agreement",
    description: "Define co-founder relationships",
  },
  {
    id: "mou",
    title: "Memorandum of Understanding",
    category: "service",
    url: "/services/mou",
    description: "Document partnership intentions",
  },
  {
    id: "hr-policies",
    title: "HR Policies",
    category: "service",
    url: "/services/hr-policies",
    description: "Develop compliant HR documents",
  },
  {
    id: "legal-notice",
    title: "Legal Notice",
    category: "service",
    url: "/services/legal-notice",
    description: "Issue or respond to legal notices",
  },

  // Specialized Services
  {
    id: "legal-consultation",
    title: "Legal Consultation",
    category: "service",
    url: "/services/legal-consultation",
    description: "Expert legal advice & guidance",
  },
  {
    id: "fundraising-support",
    title: "Fundraising Support",
    category: "service",
    url: "/services/fundraising",
    description: "Legal assistance for funding rounds",
  },
  {
    id: "business-pitch-deck",
    title: "Business Pitch Deck",
    category: "service",
    url: "/services/pitch-deck",
    description: "Create a compelling investor pitch",
  },
  {
    id: "legal-retainer-plans",
    title: "Legal Retainer Plans",
    category: "service",
    url: "/services/legal-retainer",
    description: "Ongoing legal support package",
  },
  {
    id: "litigation-support",
    title: "Litigation Support",
    category: "service",
    url: "/services/litigation",
    description: "Representation in legal disputes",
  },

  // Property & Real Estate
  {
    id: "property-law-services",
    title: "Property Law Services",
    category: "service",
    url: "/services/property",
    description: "Property law services",
  },
  {
    id: "ngo-registration",
    title: "NGO Registration",
    category: "service",
    url: "/services/ngo-registration",
    description: "Register a non-profit organization",
  },
  {
    id: "business-advisory",
    title: "Business Advisory",
    category: "service",
    url: "/services/business-advisory",
    description: "Strategic business guidance",
  },

  // Personal / Family
  {
    id: "divorce",
    title: "Divorce",
    category: "service",
    url: "/services/divorce",
    description: "Divorce legal services",
  },
  {
    id: "family-dispute",
    title: "Family Dispute",
    category: "service",
    url: "/services/family-dispute",
    description: "Family dispute resolution",
  },
  {
    id: "child-custody",
    title: "Child Custody",
    category: "service",
    url: "/services/child-custody",
    description: "Child custody legal services",
  },
  {
    id: "muslim-law",
    title: "Muslim Law",
    category: "service",
    url: "/services/muslim-law",
    description: "Muslim personal law services",
  },
  {
    id: "medical-negligence",
    title: "Medical Negligence",
    category: "service",
    url: "/services/medical-negligence",
    description: "Medical negligence cases",
  },
  {
    id: "motor-accident",
    title: "Motor Accident",
    category: "service",
    url: "/services/motor-accident",
    description: "Motor accident claims",
  },

  // Criminal / Property
  {
    id: "criminal",
    title: "Criminal",
    category: "service",
    url: "/services/criminal",
    description: "Criminal law services",
  },
  {
    id: "property",
    title: "Property",
    category: "service",
    url: "/services/property",
    description: "Property law services",
  },
  {
    id: "landlord-tenant",
    title: "Landlord / Tenant",
    category: "service",
    url: "/services/landlord-tenant",
    description: "Landlord and tenant disputes",
  },
  {
    id: "cyber-crime",
    title: "Cyber Crime",
    category: "service",
    url: "/services/cyber-crime",
    description: "Cyber crime legal services",
  },
  {
    id: "wills-trusts",
    title: "Wills / Trusts",
    category: "service",
    url: "/services/wills-trusts",
    description: "Wills and trusts legal services",
  },
  {
    id: "labour-service",
    title: "Labour & Service",
    category: "service",
    url: "/services/labour-service",
    description: "Labour and service law",
  },
  {
    id: "civil",
    title: "Civil / Debt Matters",
    category: "service",
    url: "/services/civil",
    description: "Civil and debt matters",
  },
  {
    id: "documentation",
    title: "Documentation",
    category: "service",
    url: "/services/documentation",
    description: "Legal documentation services",
  },
  {
    id: "consumer-court",
    title: "Consumer Court",
    category: "service",
    url: "/services/consumer-court",
    description: "Consumer court cases",
  },
  {
    id: "cheque-bounce",
    title: "Cheque Bounce",
    category: "service",
    url: "/services/cheque-bounce",
    description: "Cheque bounce cases",
  },
  {
    id: "recovery",
    title: "Recovery",
    category: "service",
    url: "/services/recovery",
    description: "Debt recovery services",
  },

  // Corporate Law
  {
    id: "arbitration",
    title: "Arbitration",
    category: "service",
    url: "/services/arbitration",
    description: "Arbitration and dispute resolution",
  },
  {
    id: "trademark-copyright",
    title: "Trademark & Copyright",
    category: "service",
    url: "/services/trademark-copyright",
    description: "Trademark and copyright services",
  },
  {
    id: "customs-excise",
    title: "Customs & Central Excise",
    category: "service",
    url: "/services/customs-excise",
    description: "Customs and central excise services",
  },
  {
    id: "startup",
    title: "Startup",
    category: "service",
    url: "/services/startup",
    description: "Startup legal services",
  },
  {
    id: "banking-finance",
    title: "Banking / Finance",
    category: "service",
    url: "/services/banking-finance",
    description: "Banking and finance law",
  },
  {
    id: "gst",
    title: "GST",
    category: "service",
    url: "/services/gst",
    description: "GST law and compliance",
  },
  {
    id: "corporate",
    title: "Corporate",
    category: "service",
    url: "/services/corporate",
    description: "Corporate law services",
  },
  {
    id: "tax",
    title: "Tax",
    category: "service",
    url: "/services/tax",
    description: "Tax law and compliance",
  },
  {
    id: "armed-forces-tribunal",
    title: "Armed Forces Tribunal",
    category: "service",
    url: "/services/armed-forces-tribunal",
    description: "Armed forces tribunal cases",
  },
  {
    id: "supreme-court",
    title: "Supreme Court",
    category: "service",
    url: "/services/supreme-court",
    description: "Supreme Court cases",
  },
  {
    id: "insurance",
    title: "Insurance",
    category: "service",
    url: "/services/insurance",
    description: "Insurance law and claims",
  },
  {
    id: "immigration",
    title: "Immigration",
    category: "service",
    url: "/services/immigration",
    description: "Immigration law and services",
  },
  {
    id: "international-law",
    title: "International Law",
    category: "service",
    url: "/services/international-law",
    description: "International law services",
  },
];

export const getFilteredSuggestions = (
  searchTerm: string
): SearchSuggestion[] => {
  if (!searchTerm.trim()) return [];

  const term = searchTerm.toLowerCase();

  return searchSuggestions
    .filter(
      (suggestion) =>
        suggestion.title.toLowerCase().includes(term) ||
        suggestion.description?.toLowerCase().includes(term) ||
        suggestion.category.toLowerCase().includes(term)
    )
    .slice(0, 8); // Limit to 8 suggestions
};

export const getPopularSuggestions = (): SearchSuggestion[] => {
  return searchSuggestions.filter(
    (suggestion) => suggestion.category === "popular"
  );
};
