import {
  Award,
  CheckCircle,
  FileSignature,
  MessageCircle,
  SearchCheck,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";

const steps = [
  {
    icon: SearchCheck,
    title: "Find the Perfect Match",
    description:
      "Browse through our vast directory of legal professionals and services to find the perfect match for your specific needs.",
    color: "bg-teal-100 text-teal-600",
  },
  {
    icon: FileSignature,
    title: "Define Your Requirements",
    description:
      "Clearly communicate your legal requirements, budget, and timeline to ensure you get exactly what you need.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    icon: MessageCircle,
    title: "Collaborate Seamlessly",
    description:
      "Use our integrated messaging system to communicate, share files, and work efficiently with your legal professional.",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    icon: Award,
    title: "Get Quality Results",
    description:
      "Receive high-quality legal services from verified professionals, backed by our satisfaction guarantee.",
    color: "bg-blue-100 text-blue-600",
  },
];

const stats = [
  {
    icon: Users,
    number: "100+",
    label: "Happy Clients",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: CheckCircle,
    number: "100+",
    label: "Cases Solved",
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    icon: Star,
    number: "4.9/5",
    label: "Client Rating",
    color: "text-yellow-600",
    bgColor: "bg-yellow-100",
  },
  {
    icon: TrendingUp,
    number: "95%",
    label: "Success Rate",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
];

const HowItWorks = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl font-roboto">
            How Lawxygen Works
          </h2>
          <p className="mt-4 text-lg text-gray-600 font-roboto">
            Simplifying the process of finding and working with legal
            professionals
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 bg-slate-50 rounded-lg shadow-sm hover:shadow-md transition-all"
            >
              <div
                className={`flex items-center justify-center w-16 h-16 rounded-full ${step.color}`}
              >
                <step.icon className="w-8 h-8" />
              </div>

              <h3 className="mt-4 mb-2 text-xl font-medium text-gray-900 font-roboto">
                {step.title}
              </h3>
              <p className="text-gray-600 font-roboto">{step.description}</p>

              <div className="mt-3 text-2xl font-bold text-teal-600">
                {index + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Reveal Section - Statistics */}
        <div className="mt-16 p-8 bg-gradient-to-r from-primary/5 to-primary/10 rounded-2xl shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 font-roboto mb-4">
              Trusted by Thousands
            </h3>
            <p className="text-lg text-gray-600 font-roboto">
              Our platform has helped countless individuals and businesses find
              the perfect legal solutions
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${stat.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div
                  className={`text-3xl font-bold ${stat.color} mb-2 font-roboto`}
                >
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 font-roboto">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 bg-primary/20 rounded-full border-2 border-white flex items-center justify-center"
                  >
                    <span className="text-xs font-bold text-primary">✓</span>
                  </div>
                ))}
              </div>
              <span className="text-sm font-medium text-gray-700 font-roboto">
                Verified & Trusted Platform
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
