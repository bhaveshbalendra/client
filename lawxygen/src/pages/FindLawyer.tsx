import LeadCaptureForm from "@/components/forms/LeadCaptureForm";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ProfessionalCard from "@/components/ui/ProfessionalCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { professionals } from "@/mock/mockData";
import {
  Check,
  ChevronDown,
  Clock,
  FileText,
  Filter,
  MapPin,
  MessageSquare,
  Search,
  Shield,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

// Filter lawyers from professionals (those with legal specialties)
const legalSpecialties = [
  "Corporate Law",
  "Litigation",
  "Family Law",
  "Criminal Law",
  "Intellectual Property",
  "Real Estate Law",
  "Tax Law",
  "Immigration Law",
];

const lawyers = professionals.filter((pro) =>
  pro.specialties.some((specialty) => legalSpecialties.includes(specialty))
);

const FindLawyer = () => {
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("all");

  const filteredLawyers =
    selectedSpecialty === "all"
      ? lawyers
      : lawyers.filter((lawyer) =>
          lawyer.specialties.includes(selectedSpecialty)
        );

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-700 to-teal-600 text-white">
          <div className="container-custom pt-24 pb-16">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-3xl font-bold md:text-4xl">
                Find Your Perfect Lawyer
              </h1>
              <p className="mt-4 text-lg text-white/90">
                Connect with experienced legal professionals specialized in
                various fields of law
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
                  How We Can Help You Find the Right Lawyer
                </h2>
                <p className="text-gray-600 mb-6">
                  Our platform connects you with qualified legal professionals
                  across various specialties. Whether you need corporate law
                  advice, family law support, or criminal defense, we'll help
                  you find the perfect lawyer for your specific needs.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <div className="bg-gray-100 text-gray-800 rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h3 className="font-medium text-black">
                        Tell Us Your Legal Needs
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Describe your legal issue and we'll match you with the
                        right specialist.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-gray-100 text-gray-800 rounded-full w-8 h-8 flex items-center justify-center mr-4 flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h3 className="font-medium text-black">
                        Get Matched with Qualified Lawyers
                      </h3>
                      <p className="text-gray-600 text-sm">
                        We'll connect you with experienced lawyers in your area.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Why Choose Us Section */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-black mb-4">
                    Why Choose Our Lawyer Matching Service?
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="mt-1 bg-violet-100 p-2 rounded-full text-violet-600 mr-4">
                        <Shield className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-black">
                          Verified Lawyers
                        </h4>
                        <p className="text-gray-600 text-sm">
                          All lawyers on our platform are verified and licensed
                          professionals.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="mt-1 bg-violet-100 p-2 rounded-full text-violet-600 mr-4">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-black">
                          Quick Response
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Get responses from lawyers within 24 hours of your
                          inquiry.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="mt-1 bg-violet-100 p-2 rounded-full text-violet-600 mr-4">
                        <Check className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-black">
                          Specialized Expertise
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Find lawyers with specific expertise in your legal
                          area.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="mt-1 bg-violet-100 p-2 rounded-full text-violet-600 mr-4">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-black">
                          Client Reviews
                        </h4>
                        <p className="text-gray-600 text-sm">
                          Read reviews and ratings from previous clients.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legal Specialties */}
                <div>
                  <h3 className="text-xl font-bold text-black mb-4">
                    Legal Specialties We Cover
                  </h3>
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {legalSpecialties.map((specialty, index) => (
                        <div key={index} className="flex items-center">
                          <div className="text-violet-600 mr-2">
                            <FileText className="w-4 h-4" />
                          </div>
                          <span className="text-gray-700 text-sm">
                            {specialty}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-4">
                      Our network includes lawyers specializing in all major
                      areas of law. If you don't see your specific legal need
                      listed, contact us and we'll help you find the right
                      specialist.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side - Form */}
              <div>
                <LeadCaptureForm
                  defaultService="find-lawyer"
                  title="Find Your Perfect Lawyer"
                  subtitle="Tell us about your legal needs and we'll connect you with qualified lawyers in your area."
                />
              </div>
            </div>
          </div>
        </section>

        {/* Available Lawyers Section */}
        <section className="py-12 bg-gray-50">
          <div className="container-custom">
            <h2 className="text-2xl font-bold text-black mb-8 text-center">
              Browse Available Lawyers
            </h2>

            <Tabs
              defaultValue="all"
              className="w-full"
              onValueChange={(value) => setSelectedSpecialty(value)}
            >
              <TabsList className="mb-8 flex flex-wrap h-auto">
                <TabsTrigger value="all">All Specialties</TabsTrigger>
                <TabsTrigger value="Corporate Law">Corporate Law</TabsTrigger>
                <TabsTrigger value="Litigation">Litigation</TabsTrigger>
                <TabsTrigger value="Family Law">Family Law</TabsTrigger>
                <TabsTrigger value="Criminal Law">Criminal Law</TabsTrigger>
                <TabsTrigger value="Intellectual Property">
                  Intellectual Property
                </TabsTrigger>
                <TabsTrigger value="Real Estate Law">
                  Real Estate Law
                </TabsTrigger>
                <TabsTrigger value="Tax Law">Tax Law</TabsTrigger>
                <TabsTrigger value="Immigration Law">
                  Immigration Law
                </TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredLawyers.slice(0, 8).map((lawyer) => (
                <ProfessionalCard
                  key={lawyer.id}
                  id={lawyer.id}
                  name={lawyer.name}
                  title={lawyer.title}
                  rating={lawyer.rating}
                  reviews={lawyer.reviews}
                  hourlyRate={lawyer.hourlyRate}
                  avatar={lawyer.avatar}
                  specialties={lawyer.specialties}
                  isTopRated={lawyer.isTopRated}
                />
              ))}
            </div>

            {filteredLawyers.length > 8 && (
              <div className="text-center mt-8">
                <Button variant="outline">View All Lawyers</Button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FindLawyer;
