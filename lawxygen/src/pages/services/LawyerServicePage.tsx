import LeadCaptureForm from "@/components/forms/LeadCaptureForm";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import {
  AlertTriangle,
  Award,
  Baby,
  Banknote,
  BookOpen,
  Briefcase,
  Building,
  Building2,
  Building as BuildingIcon,
  Calculator,
  Calculator as CalculatorIcon,
  Car,
  Car as CarIcon,
  Check,
  Clock,
  CreditCard,
  Crown,
  Crown as CrownIcon,
  DollarSign,
  FileText,
  FileText as FileTextIcon,
  Gavel,
  Gavel as GavelIcon,
  Globe,
  Globe2,
  Globe as GlobeIcon,
  Heart,
  Home,
  Palette,
  Plane,
  Plane as PlaneIcon,
  PlaneTakeoff,
  Receipt,
  Rocket,
  Scale,
  Scale as ScaleIcon,
  ScrollText,
  Shield,
  ShieldCheck,
  Shield as ShieldIcon,
  Shield as ShieldIcon2,
  Ship,
  ShoppingCart,
  Stethoscope,
  TrendingUp,
  Users,
  Users2,
  Zap,
} from "lucide-react";
import React from "react";

interface LawyerServicePageProps {
  serviceData: {
    title: string;
    subtitle: string;
    heroGradient: string;
    mainTitle: string;
    description: string;
    steps: Array<{
      number: number;
      title: string;
      description: string;
    }>;
    whyChooseUs: {
      title: string;
      features: Array<{
        icon: React.ComponentType<unknown>;
        title: string;
        description: string;
        bgColor: string;
        textColor: string;
      }>;
    };
    services: {
      title: string;
      items: Array<{
        name: string;
        color: string;
      }>;
      description: string;
    };
    formData: {
      defaultService: string;
      title: string;
      subtitle: string;
    };
  };
}

const LawyerServicePage: React.FC<LawyerServicePageProps> = ({
  serviceData,
}) => {
  const getIconComponent = (iconName: string) => {
    const icons: { [key: string]: React.ComponentType<unknown> } = {
      AlertTriangle,
      Award,
      Baby,
      Banknote,
      BookOpen,
      Briefcase,
      Building,
      Building2,
      BuildingIcon,
      Calculator,
      CalculatorIcon,
      Car,
      CarIcon,
      Check,
      Clock,
      CreditCard,
      Crown,
      CrownIcon,
      DollarSign,
      FileText,
      FileTextIcon,
      Gavel,
      GavelIcon,
      Globe,
      Globe2,
      GlobeIcon,
      Heart,
      Home,
      Palette,
      Plane,
      PlaneIcon,
      PlaneTakeoff,
      Receipt,
      Rocket,
      Scale,
      ScaleIcon,
      ScrollText,
      Shield,
      ShieldCheck,
      ShieldIcon,
      ShieldIcon2,
      Ship,
      ShoppingCart,
      Stethoscope,
      TrendingUp,
      Users,
      Users2,
      Zap,
    };
    return icons[iconName] || FileText;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section
          className={`${serviceData.heroGradient} text-white pt-24 pb-16`}
        >
          <div className="container-custom py-16">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl font-bold md:text-4xl">
                {serviceData.title}
              </h1>
              <p className="mt-4 text-lg text-white/90">
                {serviceData.subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Main Content with Details and Form */}
        <section className="py-12 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Side - Details */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                  {serviceData.mainTitle}
                </h2>
                <p className="text-gray-600 mb-6">{serviceData.description}</p>

                <div className="space-y-4 mb-8">
                  {serviceData.steps.map((step, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-gray-100 text-gray-800 rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                        {step.number}
                      </div>
                      <div>
                        <h3 className="font-medium text-black">{step.title}</h3>
                        <p className="text-gray-600 text-sm">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Why Choose Us Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-black mb-4">
                    {serviceData.whyChooseUs.title}
                  </h3>
                  <div className="space-y-4">
                    {serviceData.whyChooseUs.features.map((feature, index) => {
                      const IconComponent = getIconComponent(feature.icon.name);
                      return (
                        <div key={index} className="flex items-start">
                          <div
                            className={`mt-1 ${feature.bgColor} p-2 rounded-full ${feature.textColor} mr-4`}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-black">
                              {feature.title}
                            </h4>
                            <p className="text-gray-600 text-sm">
                              {feature.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Services List */}
                <div>
                  <h3 className="text-xl font-bold text-black mb-4">
                    {serviceData.services.title}
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {serviceData.services.items.map((item, index) => (
                        <div key={index} className="flex items-center">
                          <div className={`${item.color} mr-2`}>
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="text-gray-700 text-sm">
                            {item.name}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-4">
                      {serviceData.services.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side - Form */}
              <div>
                <LeadCaptureForm
                  defaultService={serviceData.formData.defaultService}
                  title={serviceData.formData.title}
                  subtitle={serviceData.formData.subtitle}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LawyerServicePage;
