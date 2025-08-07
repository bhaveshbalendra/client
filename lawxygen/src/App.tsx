import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AboutPage from "./pages/AboutPage";
import AuthPage from "./pages/AuthPage";
import BlogPage from "./pages/BlogPage";
import BlogPost from "./pages/BlogPost";

import CheckoutPage from "./pages/CheckoutPage";
import ContactPage from "./pages/ContactPage";
import Dashboard from "./pages/Dashboard";
import FAQPage from "./pages/FAQPage";
import FindLawyer from "./pages/FindLawyer";
import FindProfessional from "./pages/FindProfessional";
import FreelancerProfile from "./pages/FreelancerProfile";
import Index from "./pages/Index";
import JobPosting from "./pages/JobPosting";
import LegalPage from "./pages/LegalPage";
import MessagingPage from "./pages/MessagingPage";
import NotFound from "./pages/NotFound";
import PrivacyPage from "./pages/PrivacyPage";
import ServiceCategoryPage from "./pages/ServiceCategoryPage";
import ServiceListPage from "./pages/ServiceListPage";
import ServicePage from "./pages/ServicePage";
import TermsPage from "./pages/TermsPage";

// Service Pages
import CompanyRegistration from "./pages/services/CompanyRegistration";
import FinancialCompliance from "./pages/services/FinancialCompliance";
import GSTRegistration from "./pages/services/GSTRegistration";
import HRPayrollCompliance from "./pages/services/HRPayrollCompliance";
import LLPRegistration from "./pages/services/LLPRegistration";
import OPCRegistration from "./pages/services/OPCRegistration";
import PrivateLimitedCompany from "./pages/services/PrivateLimitedCompany";
import TrademarkRegistration from "./pages/services/TrademarkRegistration";

// Additional service pages
import IPRServices from "./pages/services/IPRServices";
import ImportExportCode from "./pages/services/ImportExportCode";
import LegalDocuments from "./pages/services/LegalDocuments";
import NidhiCompany from "./pages/services/NidhiCompany";
import PartnershipFirm from "./pages/services/PartnershipFirm";
import ProducerCompany from "./pages/services/ProducerCompany.tsx";
import Section8Company from "./pages/services/Section8Company";
import SoleProprietorship from "./pages/services/SoleProprietorship";
import StartupIndia from "./pages/services/StartupIndia";
import TaxFilingServices from "./pages/services/TaxFilingServices";

// New Missing Service Pages
import AccountingServices from "./pages/services/AccountingServices";
import AnnualCompliance from "./pages/services/AnnualCompliance";
import BusinessContracts from "./pages/services/BusinessContracts";
import CopyrightRegistration from "./pages/services/CopyrightRegistration";
import GSTFiling from "./pages/services/GSTFiling";
import LegalConsultation from "./pages/services/LegalConsultation";
import NDAgreement from "./pages/services/NDAgreement";
import PatentFiling from "./pages/services/PatentFiling";
import ROCCompliance from "./pages/services/ROCCompliance";
import TDSFiling from "./pages/services/TDSFiling";
import TrademarkSearch from "./pages/services/TrademarkSearch";

// Specialized Services
import BusinessAdvisory from "./pages/services/BusinessAdvisory";
import Fundraising from "./pages/services/Fundraising";
import LegalRetainer from "./pages/services/LegalRetainer";
import Litigation from "./pages/services/Litigation";
import NGORegistration from "./pages/services/NGORegistration";
import PitchDeck from "./pages/services/PitchDeck";
import Property from "./pages/services/Property";

// Documentation Services
import ChildCustody from "./pages/services/ChildCustody";
import Criminal from "./pages/services/Criminal";
import Divorce from "./pages/services/Divorce";
import FamilyDispute from "./pages/services/FamilyDispute";
import FoundersAgreement from "./pages/services/FoundersAgreement";
import HRPolicies from "./pages/services/HRPolicies";
import LegalNotice from "./pages/services/LegalNotice";
import MOU from "./pages/services/MOU";
import ServiceLevelAgreement from "./pages/services/ServiceLevelAgreement";
import ShareholdersAgreement from "./pages/services/ShareholdersAgreement";

// Find a Lawyer Services
import CyberCrime from "./pages/services/CyberCrime";
import LabourService from "./pages/services/LabourService";
import LandlordTenant from "./pages/services/LandlordTenant";
import MedicalNegligence from "./pages/services/MedicalNegligence";
import MotorAccident from "./pages/services/MotorAccident";
import MuslimLaw from "./pages/services/MuslimLaw";
import WillsTrusts from "./pages/services/WillsTrusts";

// Civil / Debt Matters Services
import ChequeBounce from "./pages/services/ChequeBounce";
import Civil from "./pages/services/Civil";
import ConsumerCourt from "./pages/services/ConsumerCourt";
import Documentation from "./pages/services/Documentation";
import Recovery from "./pages/services/Recovery";

// Corporate Law Services
import Arbitration from "./pages/services/Arbitration";
import BankingFinance from "./pages/services/BankingFinance";
import Corporate from "./pages/services/Corporate";
import CustomsExcise from "./pages/services/CustomsExcise";
import GST from "./pages/services/GST";
import Startup from "./pages/services/Startup";
import Tax from "./pages/services/Tax";
import TrademarkCopyright from "./pages/services/TrademarkCopyright";

// Others Category Services
import ArmedForcesTribunal from "./pages/services/ArmedForcesTribunal";
import Immigration from "./pages/services/Immigration";
import Insurance from "./pages/services/Insurance";
import InternationalLaw from "./pages/services/InternationalLaw";
import SupremeCourt from "./pages/services/SupremeCourt";

// Additional Intellectual Property Services
import DesignRegistration from "./pages/services/DesignRegistration";
import InternationalTrademark from "./pages/services/InternationalTrademark";
import TrademarkClassFinder from "./pages/services/TrademarkClassFinder";
import TrademarkObjection from "./pages/services/TrademarkObjection";

// Additional GST Services
import GstLoginPortal from "./pages/services/GstLoginPortal";
import HsnCodeFinder from "./pages/services/HsnCodeFinder";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route
              path="/freelancer-profile/:id"
              element={<FreelancerProfile />}
            />
            <Route path="/job-posting" element={<JobPosting />} />
            <Route path="/find-lawyer" element={<FindLawyer />} />
            <Route path="/find-professional" element={<FindProfessional />} />
            <Route path="/service/:id" element={<ServicePage />} />
            <Route
              path="/category/:category"
              element={<ServiceCategoryPage />}
            />
            <Route path="/services" element={<ServiceListPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/checkout/:id" element={<CheckoutPage />} />
            <Route path="/messaging" element={<MessagingPage />} />

            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/legal" element={<LegalPage />} />
            <Route path="/auth" element={<AuthPage />} />

            {/* Service Pages */}
            <Route
              path="/services/company-registration"
              element={<CompanyRegistration />}
            />
            <Route
              path="/services/hr-payroll-compliance"
              element={<HRPayrollCompliance />}
            />
            <Route
              path="/services/financial-compliance"
              element={<FinancialCompliance />}
            />
            <Route
              path="/services/trademark-registration"
              element={<TrademarkRegistration />}
            />
            <Route
              path="/services/private-limited-company"
              element={<PrivateLimitedCompany />}
            />
            <Route
              path="/services/llp-registration"
              element={<LLPRegistration />}
            />
            <Route
              path="/services/one-person-company"
              element={<OPCRegistration />}
            />
            <Route
              path="/services/gst-registration"
              element={<GSTRegistration />}
            />

            {/* Additional Service Pages */}
            <Route
              path="/services/sole-proprietorship"
              element={<SoleProprietorship />}
            />
            <Route path="/services/nidhi-company" element={<NidhiCompany />} />
            <Route
              path="/services/producer-company"
              element={<ProducerCompany />}
            />
            <Route
              path="/services/section-8-company"
              element={<Section8Company />}
            />
            <Route
              path="/services/partnership-firm"
              element={<PartnershipFirm />}
            />
            <Route path="/services/startup-india" element={<StartupIndia />} />
            <Route
              path="/services/startup-india-registration"
              element={<StartupIndia />}
            />
            <Route
              path="/services/tax-filing-services"
              element={<TaxFilingServices />}
            />
            <Route path="/services/ipr-services" element={<IPRServices />} />
            <Route
              path="/services/import-export-code"
              element={<ImportExportCode />}
            />
            <Route
              path="/services/legal-documents"
              element={<LegalDocuments />}
            />

            {/* New Missing Service Routes */}
            <Route
              path="/services/accounting-services"
              element={<AccountingServices />}
            />
            <Route path="/services/gst-filing" element={<GSTFiling />} />
            <Route path="/services/tds-filing" element={<TDSFiling />} />
            <Route
              path="/services/annual-compliance"
              element={<AnnualCompliance />}
            />
            <Route
              path="/services/roc-compliance"
              element={<ROCCompliance />}
            />
            <Route
              path="/services/copyright-registration"
              element={<CopyrightRegistration />}
            />
            <Route path="/services/patent-filing" element={<PatentFiling />} />
            <Route
              path="/services/legal-consultation"
              element={<LegalConsultation />}
            />
            <Route path="/services/nda-agreement" element={<NDAgreement />} />
            <Route
              path="/services/business-contracts"
              element={<BusinessContracts />}
            />
            <Route
              path="/services/trademark-search"
              element={<TrademarkSearch />}
            />

            {/* Specialized Services Routes */}
            <Route path="/services/fundraising" element={<Fundraising />} />
            <Route path="/services/pitch-deck" element={<PitchDeck />} />
            <Route
              path="/services/legal-retainer"
              element={<LegalRetainer />}
            />
            <Route path="/services/litigation" element={<Litigation />} />
            <Route path="/services/property" element={<Property />} />
            <Route
              path="/services/ngo-registration"
              element={<NGORegistration />}
            />
            <Route
              path="/services/business-advisory"
              element={<BusinessAdvisory />}
            />

            {/* Documentation Services Routes */}
            <Route
              path="/services/service-level-agreement"
              element={<ServiceLevelAgreement />}
            />
            <Route
              path="/services/shareholders-agreement"
              element={<ShareholdersAgreement />}
            />
            <Route
              path="/services/founders-agreement"
              element={<FoundersAgreement />}
            />
            <Route path="/services/mou" element={<MOU />} />
            <Route path="/services/hr-policies" element={<HRPolicies />} />
            <Route path="/services/legal-notice" element={<LegalNotice />} />
            <Route path="/services/divorce" element={<Divorce />} />
            <Route
              path="/services/family-dispute"
              element={<FamilyDispute />}
            />
            <Route path="/services/child-custody" element={<ChildCustody />} />
            <Route path="/services/criminal" element={<Criminal />} />

            {/* Find a Lawyer Services */}
            <Route path="/services/muslim-law" element={<MuslimLaw />} />
            <Route
              path="/services/medical-negligence"
              element={<MedicalNegligence />}
            />
            <Route
              path="/services/motor-accident"
              element={<MotorAccident />}
            />
            <Route
              path="/services/landlord-tenant"
              element={<LandlordTenant />}
            />
            <Route path="/services/cyber-crime" element={<CyberCrime />} />
            <Route path="/services/wills-trusts" element={<WillsTrusts />} />
            <Route
              path="/services/labour-service"
              element={<LabourService />}
            />

            {/* Civil / Debt Matters Services */}
            <Route path="/services/documentation" element={<Documentation />} />
            <Route
              path="/services/consumer-court"
              element={<ConsumerCourt />}
            />
            <Route path="/services/civil" element={<Civil />} />
            <Route path="/services/cheque-bounce" element={<ChequeBounce />} />
            <Route path="/services/recovery" element={<Recovery />} />

            {/* Corporate Law Services */}
            <Route path="/services/arbitration" element={<Arbitration />} />
            <Route
              path="/services/trademark-copyright"
              element={<TrademarkCopyright />}
            />
            <Route
              path="/services/customs-excise"
              element={<CustomsExcise />}
            />
            <Route path="/services/startup" element={<Startup />} />
            <Route
              path="/services/banking-finance"
              element={<BankingFinance />}
            />
            <Route path="/services/gst" element={<GST />} />
            <Route path="/services/corporate" element={<Corporate />} />
            <Route path="/services/tax" element={<Tax />} />

            {/* Others Category Services */}
            <Route
              path="/services/armed-forces-tribunal"
              element={<ArmedForcesTribunal />}
            />
            <Route path="/services/supreme-court" element={<SupremeCourt />} />
            <Route path="/services/insurance" element={<Insurance />} />
            <Route path="/services/immigration" element={<Immigration />} />
            <Route
              path="/services/international-law"
              element={<InternationalLaw />}
            />

            {/* Additional Intellectual Property Services */}
            <Route
              path="/services/trademark-objection"
              element={<TrademarkObjection />}
            />
            <Route
              path="/services/design-registration"
              element={<DesignRegistration />}
            />
            <Route
              path="/services/international-trademark"
              element={<InternationalTrademark />}
            />
            <Route
              path="/services/trademark-class-finder"
              element={<TrademarkClassFinder />}
            />

            {/* Additional GST Services */}
            <Route
              path="/services/gst-login-portal"
              element={<GstLoginPortal />}
            />
            <Route
              path="/services/hsn-code-finder"
              element={<HsnCodeFinder />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
