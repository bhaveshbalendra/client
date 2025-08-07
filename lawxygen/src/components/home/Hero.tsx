import SearchBar from "@/components/search/SearchBar";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  const scrollToLeadCapture = () => {
    const leadCaptureSection = document.querySelector(
      '[data-section="lead-capture"]'
    );
    if (leadCaptureSection) {
      const event = new CustomEvent("showLeadForm");
      window.dispatchEvent(event);
      setTimeout(() => {
        leadCaptureSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  };

  return (
    <div className="bg-gradient-to-b from-white to-apple-gray-50 text-black pb-16">
      <div className="container-custom pt-28 md:pt-32 pb-16 md:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl text-black">
            Find Expert Legal Professionals
            <span className="block mt-3 text-apple-gray-600">
              For Your Specific Needs
            </span>
          </h1>

          <p className="mt-8 text-xl text-apple-gray-600 max-w-3xl mx-auto leading-relaxed">
            Connect with top-rated legal professionals and services. From
            contract review to full legal representation, find the perfect match
            for your requirements.
          </p>

          {/* Centered SearchBar component */}
          <div className="mt-12 max-w-2xl mx-auto">
            <SearchBar />
            <div className="flex flex-wrap mt-5 gap-4 text-sm text-apple-gray-500 justify-center">
              <span>
                Start typing above to discover legal services and professionals.
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-14 justify-center">
            <Button
              onClick={scrollToLeadCapture}
              size="lg"
              className="bg-apple-blue hover:bg-apple-darkblue text-white font-medium text-lg px-8 py-6 rounded-full shadow-sm hover:shadow-md transition-all duration-300"
            >
              Get a Free Consultation
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-apple-gray-300 hover:bg-apple-gray-50 text-apple-gray-800 font-medium text-lg px-8 py-6 rounded-full"
            >
              <Link to="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
