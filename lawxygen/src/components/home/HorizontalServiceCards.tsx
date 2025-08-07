import {
  Award,
  BarChart,
  Briefcase,
  Building,
  Calculator,
  Calendar,
  Car,
  Clock,
  Copyright,
  Crown,
  DollarSign,
  FileCheck,
  FileSignature,
  FileText,
  Gavel,
  Globe,
  GraduationCap,
  Handshake,
  Heart,
  Home,
  Landmark as LandmarkIcon,
  PenTool,
  PieChart,
  Scale,
  Search,
  Shield,
  Users,
} from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

interface ServiceItem {
  id: string;
  title: string;
  price: string;
  to: string;
}

interface ServiceCategory {
  title: string;
  icon: React.ComponentType<any>;
  services: ServiceItem[];
}

const serviceCategories: ServiceCategory[] = [
  // Services Dropdown Categories
  {
    title: "Business Setup",
    icon: Building,
    services: [
      {
        id: "private-limited-company",
        title: "Private Limited Company",
        price: "Starting from ₹999/-",
        to: "/services/private-limited-company",
      },
      {
        id: "llp-registration",
        title: "Limited Liability Partnership",
        price: "Starting from ₹999/-",
        to: "/services/llp-registration",
      },
      {
        id: "one-person-company",
        title: "One Person Company",
        price: "Starting from ₹999/-",
        to: "/services/one-person-company",
      },
      {
        id: "sole-proprietorship",
        title: "Sole Proprietorship",
        price: "Starting from ₹999/-",
        to: "/services/sole-proprietorship",
      },
      {
        id: "nidhi-company",
        title: "Nidhi Company",
        price: "Starting from ₹999/-",
        to: "/services/nidhi-company",
      },
      {
        id: "producer-company",
        title: "Producer Company",
        price: "Starting from ₹999/-",
        to: "/services/producer-company",
      },
      {
        id: "partnership-firm",
        title: "Partnership Firm",
        price: "Starting from ₹999/-",
        to: "/services/partnership-firm",
      },
      {
        id: "startup-india-registration",
        title: "Startup India Registration",
        price: "Starting from ₹999/-",
        to: "/services/startup-india-registration",
      },
    ],
  },
  {
    title: "Tax & Compliance",
    icon: Calculator,
    services: [
      {
        id: "gst-registration",
        title: "GST Registration",
        price: "Starting from ₹999/-",
        to: "/services/gst-registration",
      },
      {
        id: "gst-filing",
        title: "GST Filing",
        price: "Starting from ₹999/-",
        to: "/services/gst-filing",
      },
      {
        id: "gst-login-portal",
        title: "GST Login Portal",
        price: "Starting from ₹999/-",
        to: "/services/gst-login-portal",
      },
      {
        id: "hsn-code-finder",
        title: "HSN Code Finder",
        price: "Starting from ₹999/-",
        to: "/services/hsn-code-finder",
      },
      {
        id: "tds-filing",
        title: "TDS Filing",
        price: "Starting from ₹999/-",
        to: "/services/tds-filing",
      },
      {
        id: "annual-compliance",
        title: "Annual Compliance",
        price: "Starting from ₹999/-",
        to: "/services/annual-compliance",
      },
      {
        id: "roc-compliance",
        title: "ROC Compliance",
        price: "Starting from ₹999/-",
        to: "/services/roc-compliance",
      },
      {
        id: "accounting-services",
        title: "Accounting Services",
        price: "Starting from ₹999/-",
        to: "/services/accounting-services",
      },
    ],
  },
  {
    title: "Intellectual Property",
    icon: Copyright,
    services: [
      {
        id: "trademark-registration",
        title: "Trademark Registration",
        price: "Starting from ₹999/-",
        to: "/services/trademark-registration",
      },
      {
        id: "trademark-search",
        title: "Trademark Search",
        price: "Starting from ₹999/-",
        to: "/services/trademark-search",
      },
      {
        id: "trademark-objection",
        title: "Respond to TM Objection",
        price: "Starting from ₹999/-",
        to: "/services/trademark-objection",
      },
      {
        id: "copyright-registration",
        title: "Copyright Registration",
        price: "Starting from ₹999/-",
        to: "/services/copyright-registration",
      },
      {
        id: "patent-filing",
        title: "Patent Filing",
        price: "Starting from ₹999/-",
        to: "/services/patent-filing",
      },
      {
        id: "design-registration",
        title: "Design Registration",
        price: "Starting from ₹999/-",
        to: "/services/design-registration",
      },
      {
        id: "international-trademark",
        title: "International Trademark",
        price: "Starting from ₹999/-",
        to: "/services/international-trademark",
      },
      {
        id: "trademark-class-finder",
        title: "Trademark Class Finder",
        price: "Starting from ₹999/-",
        to: "/services/trademark-class-finder",
      },
    ],
  },
  {
    title: "Documentation",
    icon: FileText,
    services: [
      {
        id: "business-contracts",
        title: "Business Contracts",
        price: "Starting from ₹999/-",
        to: "/services/business-contracts",
      },
      {
        id: "nda-agreement",
        title: "NDA Agreement",
        price: "Starting from ₹999/-",
        to: "/services/nda-agreement",
      },
      {
        id: "service-level-agreement",
        title: "Service Level Agreement",
        price: "Starting from ₹999/-",
        to: "/services/service-level-agreement",
      },
      {
        id: "shareholders-agreement",
        title: "Shareholders Agreement",
        price: "Starting from ₹999/-",
        to: "/services/shareholders-agreement",
      },
      {
        id: "founders-agreement",
        title: "Founders Agreement",
        price: "Starting from ₹999/-",
        to: "/services/founders-agreement",
      },
      {
        id: "mou",
        title: "Memorandum of Understanding",
        price: "Starting from ₹999/-",
        to: "/services/mou",
      },
      {
        id: "hr-policies",
        title: "HR Policies",
        price: "Starting from ₹999/-",
        to: "/services/hr-policies",
      },
      {
        id: "legal-notice",
        title: "Legal Notice",
        price: "Starting from ₹999/-",
        to: "/services/legal-notice",
      },
    ],
  },
  {
    title: "Specialized Services",
    icon: Scale,
    services: [
      {
        id: "legal-consultation",
        title: "Legal Consultation",
        price: "Starting from ₹999/-",
        to: "/services/legal-consultation",
      },
      {
        id: "fundraising",
        title: "Fundraising Support",
        price: "Starting from ₹999/-",
        to: "/services/fundraising",
      },
      {
        id: "pitch-deck",
        title: "Business Pitch Deck",
        price: "Starting from ₹999/-",
        to: "/services/pitch-deck",
      },
      {
        id: "legal-retainer",
        title: "Legal Retainer Plans",
        price: "Starting from ₹999/-",
        to: "/services/legal-retainer",
      },
      {
        id: "litigation",
        title: "Litigation Support",
        price: "Starting from ₹999/-",
        to: "/services/litigation",
      },
      {
        id: "property",
        title: "Property & Real Estate",
        price: "Starting from ₹999/-",
        to: "/services/property",
      },
      {
        id: "ngo-registration",
        title: "NGO Registration",
        price: "Starting from ₹999/-",
        to: "/services/ngo-registration",
      },
      {
        id: "business-advisory",
        title: "Business Advisory",
        price: "Starting from ₹999/-",
        to: "/services/business-advisory",
      },
    ],
  },

  // Find a Lawyer Dropdown Categories
  {
    title: "Personal / Family",
    icon: Heart,
    services: [
      {
        id: "divorce",
        title: "Divorce",
        price: "Starting from ₹999/-",
        to: "/services/divorce",
      },
      {
        id: "family-dispute",
        title: "Family Dispute",
        price: "Starting from ₹999/-",
        to: "/services/family-dispute",
      },
      {
        id: "child-custody",
        title: "Child Custody",
        price: "Starting from ₹999/-",
        to: "/services/child-custody",
      },
      {
        id: "muslim-law",
        title: "Muslim Law",
        price: "Starting from ₹999/-",
        to: "/services/muslim-law",
      },
      {
        id: "medical-negligence",
        title: "Medical Negligence",
        price: "Starting from ₹999/-",
        to: "/services/medical-negligence",
      },
      {
        id: "motor-accident",
        title: "Motor Accident",
        price: "Starting from ₹999/-",
        to: "/services/motor-accident",
      },
    ],
  },
  {
    title: "Criminal / Property",
    icon: Gavel,
    services: [
      {
        id: "criminal",
        title: "Criminal",
        price: "Starting from ₹999/-",
        to: "/services/criminal",
      },
      {
        id: "property",
        title: "Property",
        price: "Starting from ₹999/-",
        to: "/services/property",
      },
      {
        id: "landlord-tenant",
        title: "Landlord / Tenant",
        price: "Starting from ₹999/-",
        to: "/services/landlord-tenant",
      },
      {
        id: "cyber-crime",
        title: "Cyber Crime",
        price: "Starting from ₹999/-",
        to: "/services/cyber-crime",
      },
      {
        id: "wills-trusts",
        title: "Wills / Trusts",
        price: "Starting from ₹999/-",
        to: "/services/wills-trusts",
      },
      {
        id: "labour-service",
        title: "Labour & Service",
        price: "Starting from ₹999/-",
        to: "/services/labour-service",
      },
    ],
  },
  {
    title: "Civil / Debt Matters",
    icon: Scale,
    services: [
      {
        id: "documentation",
        title: "Documentation",
        price: "Starting from ₹999/-",
        to: "/services/documentation",
      },
      {
        id: "consumer-court",
        title: "Consumer Court",
        price: "Starting from ₹999/-",
        to: "/services/consumer-court",
      },
      {
        id: "civil",
        title: "Civil",
        price: "Starting from ₹999/-",
        to: "/services/civil",
      },
      {
        id: "cheque-bounce",
        title: "Cheque Bounce",
        price: "Starting from ₹999/-",
        to: "/services/cheque-bounce",
      },
      {
        id: "recovery",
        title: "Recovery",
        price: "Starting from ₹999/-",
        to: "/services/recovery",
      },
    ],
  },
  {
    title: "Corporate Law",
    icon: Briefcase,
    services: [
      {
        id: "arbitration",
        title: "Arbitration",
        price: "Starting from ₹999/-",
        to: "/services/arbitration",
      },
      {
        id: "trademark-copyright",
        title: "Trademark & Copyright",
        price: "Starting from ₹999/-",
        to: "/services/trademark-copyright",
      },
      {
        id: "customs-excise",
        title: "Customs & Central Excise",
        price: "Starting from ₹999/-",
        to: "/services/customs-excise",
      },
      {
        id: "startup",
        title: "Startup",
        price: "Starting from ₹999/-",
        to: "/services/startup",
      },
      {
        id: "banking-finance",
        title: "Banking / Finance",
        price: "Starting from ₹999/-",
        to: "/services/banking-finance",
      },
      {
        id: "gst",
        title: "GST",
        price: "Starting from ₹999/-",
        to: "/services/gst",
      },
      {
        id: "corporate",
        title: "Corporate",
        price: "Starting from ₹999/-",
        to: "/services/corporate",
      },
      {
        id: "tax",
        title: "Tax",
        price: "Starting from ₹999/-",
        to: "/services/tax",
      },
    ],
  },
  {
    title: "Others",
    icon: Crown,
    services: [
      {
        id: "armed-forces-tribunal",
        title: "Armed Forces Tribunal",
        price: "Starting from ₹999/-",
        to: "/services/armed-forces-tribunal",
      },
      {
        id: "supreme-court",
        title: "Supreme Court",
        price: "Starting from ₹999/-",
        to: "/services/supreme-court",
      },
      {
        id: "insurance",
        title: "Insurance",
        price: "Starting from ₹999/-",
        to: "/services/insurance",
      },
      {
        id: "immigration",
        title: "Immigration",
        price: "Starting from ₹999/-",
        to: "/services/immigration",
      },
      {
        id: "international-law",
        title: "International Law",
        price: "Starting from ₹999/-",
        to: "/services/international-law",
      },
    ],
  },
  {
    title: "Talk to a Lawyer",
    icon: Users,
    services: [
      {
        id: "talk-to-lawyer",
        title: "Talk to a Lawyer",
        price: "Starting from ₹399/-",
        to: "/find-lawyer",
      },
    ],
  },
];

const HorizontalServiceCards = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 md:text-5xl lg:text-6xl font-roboto leading-tight">
            Our Legal Services
          </h2>
          <p className="mt-6 text-xl text-gray-600 max-w-4xl mx-auto font-roboto leading-relaxed">
            Comprehensive legal solutions for businesses and individuals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {serviceCategories.map((category) => (
            <div
              key={category.title}
              className="bg-white border border-gray-200 rounded-lg p-6"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-100">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 font-roboto">
                  {category.title}
                </h3>
              </div>

              {/* Services List */}
              <div className="space-y-4">
                {category.services.map((service) => (
                  <Link
                    key={service.id}
                    to={service.to}
                    className="block group hover:bg-gray-50 p-3 rounded-lg transition-all duration-200 hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="text-base font-semibold text-gray-900 group-hover:text-primary transition-colors font-roboto leading-tight">
                          {service.title}
                        </h4>
                        <p className="text-sm text-primary font-bold font-roboto mt-1">
                          {service.price}
                        </p>
                      </div>
                      <svg
                        className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/search-results"
            className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold text-lg rounded-xl hover:bg-primary/90 transition-all duration-200 hover:shadow-lg font-roboto"
          >
            View All Services
            <svg
              className="w-5 h-5 ml-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HorizontalServiceCards;
