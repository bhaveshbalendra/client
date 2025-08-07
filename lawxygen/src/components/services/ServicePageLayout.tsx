import LeadCaptureForm from "@/components/forms/LeadCaptureForm";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ServicePageHero from "@/components/services/ServicePageHero";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

interface Step {
  title: string;
  description: string;
}

interface PricingTier {
  title: string;
  price: string;
  description: string;
  features: string[];
  popular?: boolean;
  buttonText?: string;
  buttonLink?: string;
}

interface FAQ {
  question: string;
  answer: string;
}

interface ServicePageLayoutProps {
  serviceId: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage?: string;
  steps: Step[];
  pricingTiers?: PricingTier[];
  faqs: FAQ[];
  relatedServices?: {
    title: string;
    link: string;
  }[];
  children?: React.ReactNode;
}

const ServicePageLayout: React.FC<ServicePageLayoutProps> = ({
  serviceId,
  title,
  subtitle,
  description,
  heroImage,
  steps,
  pricingTiers,
  faqs,
  relatedServices,
  children,
}) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <ServicePageHero
          title={title}
          subtitle={subtitle}
          imageUrl={heroImage}
          serviceId={serviceId}
        />

        {/* Top Lead Capture Form */}
        <section id="consultation" className="py-12 bg-white">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                  How We Can Help You
                </h2>
                <p className="text-gray-600 mb-6">{description}</p>
                <div className="space-y-4">
                  {steps.slice(0, 2).map((step, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-gray-100 text-gray-800 rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                        {index + 1}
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
              </div>

              <LeadCaptureForm
                defaultService={serviceId}
                title="Talk to Us Today"
                subtitle="Get expert advice tailored to your specific needs. Our team will contact you within 24 hours."
              />
            </div>
          </div>
        </section>

        {/* Process Steps */}
        <section id="process" className="py-12 bg-gray-50">
          <div className="container-custom">
            <h2 className="text-2xl md:text-3xl font-bold text-black mb-8 text-center">
              Our Simple Process
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
                >
                  <div className="bg-black text-white rounded-full w-10 h-10 flex items-center justify-center mb-4">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Custom Content Section */}
        {children}

        {/* Related Services */}
        {relatedServices && relatedServices.length > 0 && (
          <section className="py-12 bg-white">
            <div className="container-custom">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-8 text-center">
                Related Services
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedServices.map((service, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <h3 className="text-lg font-medium text-black mb-2">
                      {service.title}
                    </h3>
                    <Button
                      asChild
                      variant="ghost"
                      className="text-gray-700 p-0 hover:bg-transparent hover:text-black"
                    >
                      <Link to={service.link} className="flex items-center">
                        Learn more
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ServicePageLayout;
