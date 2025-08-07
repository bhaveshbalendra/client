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
  Search,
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

export const lawyerServiceData = {
  divorce: {
    title: "Divorce Legal Services",
    subtitle:
      "Professional legal guidance for divorce proceedings with compassion and expertise",
    heroGradient: "bg-gradient-to-r from-purple-700 to-pink-600",
    mainTitle: "How We Can Help You with Divorce Proceedings",
    description:
      "Our experienced family law attorneys provide comprehensive divorce services to help you navigate this challenging process with dignity and legal expertise. We handle all aspects of divorce including property division, child custody, and alimony arrangements.",
    steps: [
      {
        number: 1,
        title: "Initial Consultation",
        description:
          "We'll assess your situation and explain your legal options.",
      },
      {
        number: 2,
        title: "Legal Strategy Development",
        description:
          "Create a personalized legal strategy for your divorce case.",
      },
      {
        number: 3,
        title: "Representation & Negotiation",
        description:
          "Professional representation throughout the divorce process.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Divorce Legal Services?",
      features: [
        {
          icon: Heart,
          title: "Compassionate Approach",
          description:
            "We understand the emotional challenges and provide sensitive, caring legal support.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Scale,
          title: "Fair Settlement",
          description:
            "We work to ensure fair division of assets and equitable arrangements.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Gavel,
          title: "Expert Legal Knowledge",
          description:
            "Specialized expertise in family law and divorce proceedings.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling to minimize stress and expedite the process.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
      ],
    },
    services: {
      title: "Divorce Services We Provide",
      items: [
        { name: "Contested Divorce", color: "text-purple-600" },
        { name: "Uncontested Divorce", color: "text-purple-600" },
        { name: "Child Custody", color: "text-purple-600" },
        { name: "Property Division", color: "text-purple-600" },
        { name: "Alimony/Spousal Support", color: "text-purple-600" },
        { name: "Child Support", color: "text-purple-600" },
        { name: "Divorce Mediation", color: "text-purple-600" },
        { name: "Post-Divorce Modifications", color: "text-purple-600" },
      ],
      description:
        "Our comprehensive divorce services cover all aspects of the divorce process. We provide personalized legal guidance to protect your rights and interests throughout this challenging time.",
    },
    formData: {
      defaultService: "divorce",
      title: "Get Divorce Legal Help",
      subtitle:
        "Tell us about your divorce situation and we'll connect you with experienced family law attorneys.",
    },
  },

  familyDispute: {
    title: "Family Dispute Resolution",
    subtitle:
      "Expert legal guidance for resolving family conflicts with compassion and fairness",
    heroGradient: "bg-gradient-to-r from-orange-600 to-red-600",
    mainTitle: "How We Can Help You Resolve Family Disputes",
    description:
      "Our experienced family law attorneys specialize in resolving complex family disputes through mediation, negotiation, and legal representation. We help families find amicable solutions while protecting everyone's rights and interests.",
    steps: [
      {
        number: 1,
        title: "Initial Assessment",
        description:
          "We'll evaluate your family dispute and recommend the best approach.",
      },
      {
        number: 2,
        title: "Mediation & Negotiation",
        description:
          "Facilitate discussions to reach mutually acceptable solutions.",
      },
      {
        number: 3,
        title: "Legal Resolution",
        description:
          "Provide legal representation when court intervention is necessary.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Family Dispute Resolution Services?",
      features: [
        {
          icon: Heart,
          title: "Family-Focused Approach",
          description:
            "We prioritize family harmony while ensuring fair outcomes for all parties.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Users2,
          title: "Experienced Mediators",
          description:
            "Our mediators are trained to handle sensitive family conflicts effectively.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Gavel,
          title: "Legal Expertise",
          description:
            "Deep understanding of family law and dispute resolution procedures.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient processes to resolve disputes quickly and minimize family stress.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
      ],
    },
    services: {
      title: "Family Dispute Services We Provide",
      items: [
        { name: "Property Disputes", color: "text-orange-600" },
        { name: "Inheritance Conflicts", color: "text-orange-600" },
        { name: "Business Disputes", color: "text-orange-600" },
        { name: "Marital Disputes", color: "text-orange-600" },
        { name: "Elder Care Issues", color: "text-orange-600" },
        { name: "Guardianship Matters", color: "text-orange-600" },
        { name: "Family Mediation", color: "text-orange-600" },
        { name: "Arbitration Services", color: "text-orange-600" },
      ],
      description:
        "Our comprehensive family dispute resolution services cover all types of family conflicts. We provide both mediation and legal representation to help families find peaceful and fair solutions to their disputes.",
    },
    formData: {
      defaultService: "family-dispute",
      title: "Get Family Dispute Help",
      subtitle:
        "Tell us about your family dispute and we'll connect you with experienced family law attorneys.",
    },
  },

  childCustody: {
    title: "Child Custody Legal Services",
    subtitle:
      "Protecting your child's best interests with expert family law guidance",
    heroGradient: "bg-gradient-to-r from-green-600 to-teal-600",
    mainTitle: "How We Can Help You with Child Custody Matters",
    description:
      "Our experienced family law attorneys specialize in child custody cases, ensuring the best interests of your child are protected. We handle all aspects of custody arrangements including physical custody, legal custody, visitation rights, and child support matters.",
    steps: [
      {
        number: 1,
        title: "Case Evaluation",
        description:
          "We'll assess your custody situation and explain your legal options.",
      },
      {
        number: 2,
        title: "Custody Strategy",
        description:
          "Develop a comprehensive strategy focused on your child's best interests.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy in court to protect your parental rights.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Child Custody Legal Services?",
      features: [
        {
          icon: Baby,
          title: "Child-Focused Approach",
          description:
            "We prioritize your child's well-being and best interests in all decisions.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Scale,
          title: "Fair Custody Arrangements",
          description:
            "We work to ensure balanced and fair custody arrangements for all parties.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Gavel,
          title: "Expert Legal Knowledge",
          description:
            "Specialized expertise in family law and child custody proceedings.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling to minimize disruption to your child's life.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
      ],
    },
    services: {
      title: "Child Custody Services We Provide",
      items: [
        { name: "Physical Custody", color: "text-green-600" },
        { name: "Legal Custody", color: "text-green-600" },
        { name: "Joint Custody", color: "text-green-600" },
        { name: "Sole Custody", color: "text-green-600" },
        { name: "Visitation Rights", color: "text-green-600" },
        { name: "Custody Modifications", color: "text-green-600" },
        { name: "Relocation Cases", color: "text-green-600" },
        { name: "Guardianship Matters", color: "text-green-600" },
      ],
      description:
        "Our comprehensive child custody services cover all aspects of custody arrangements. We provide personalized legal guidance to protect your parental rights and ensure the best outcome for your child.",
    },
    formData: {
      defaultService: "child-custody",
      title: "Get Child Custody Legal Help",
      subtitle:
        "Tell us about your child custody situation and we'll connect you with experienced family law attorneys.",
    },
  },

  criminal: {
    title: "Criminal Defense Legal Services",
    subtitle:
      "Expert criminal defense attorneys protecting your rights and freedom",
    heroGradient: "bg-gradient-to-r from-red-700 to-orange-600",
    mainTitle: "How We Can Help You with Criminal Defense",
    description:
      "Our experienced criminal defense attorneys provide aggressive legal representation to protect your rights and freedom. We handle all types of criminal cases from minor offenses to serious felonies, ensuring you receive the best possible defense.",
    steps: [
      {
        number: 1,
        title: "Case Analysis",
        description:
          "We'll thoroughly analyze your case and identify defense strategies.",
      },
      {
        number: 2,
        title: "Evidence Review",
        description:
          "Examine all evidence and identify weaknesses in the prosecution's case.",
      },
      {
        number: 3,
        title: "Aggressive Defense",
        description:
          "Strong legal representation in court to protect your rights and freedom.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Criminal Defense Services?",
      features: [
        {
          icon: Shield,
          title: "Protect Your Rights",
          description:
            "We ensure your constitutional rights are protected throughout the legal process.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: AlertTriangle,
          title: "Aggressive Defense",
          description:
            "We fight aggressively to protect your freedom and minimize penalties.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Gavel,
          title: "Criminal Law Expertise",
          description:
            "Deep understanding of criminal law and defense strategies.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Clock,
          title: "24/7 Availability",
          description:
            "Available around the clock for emergency legal situations.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
      ],
    },
    services: {
      title: "Criminal Defense Services We Provide",
      items: [
        { name: "DUI/DWI Defense", color: "text-red-600" },
        { name: "Drug Offenses", color: "text-red-600" },
        { name: "Assault & Battery", color: "text-red-600" },
        { name: "Theft & Fraud", color: "text-red-600" },
        { name: "White Collar Crimes", color: "text-red-600" },
        { name: "Sexual Offenses", color: "text-red-600" },
        { name: "Domestic Violence", color: "text-red-600" },
        { name: "Appeals & Post-Conviction", color: "text-red-600" },
      ],
      description:
        "Our comprehensive criminal defense services cover all types of criminal charges. We provide aggressive legal representation to protect your rights, freedom, and future throughout the entire legal process.",
    },
    formData: {
      defaultService: "criminal",
      title: "Get Criminal Defense Help",
      subtitle:
        "Tell us about your criminal case and we'll connect you with experienced criminal defense attorneys.",
    },
  },

  property: {
    title: "Property Law Legal Services",
    subtitle:
      "Expert property law attorneys protecting your real estate interests",
    heroGradient: "bg-gradient-to-r from-blue-600 to-indigo-600",
    mainTitle: "How We Can Help You with Property Law Matters",
    description:
      "Our experienced property law attorneys specialize in real estate transactions, property disputes, landlord-tenant issues, and property development. We ensure your property rights are protected and transactions are legally sound.",
    steps: [
      {
        number: 1,
        title: "Property Assessment",
        description:
          "We'll evaluate your property situation and legal requirements.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your property law needs.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy to protect your property interests.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Property Law Services?",
      features: [
        {
          icon: Home,
          title: "Property Expertise",
          description:
            "Deep understanding of real estate law and property regulations.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Building,
          title: "Transaction Support",
          description:
            "Comprehensive legal support for all property transactions.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Gavel,
          title: "Dispute Resolution",
          description: "Expert handling of property disputes and conflicts.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Clock,
          title: "Timely Processing",
          description:
            "Efficient handling of property transactions and legal matters.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
      ],
    },
    services: {
      title: "Property Law Services We Provide",
      items: [
        { name: "Real Estate Transactions", color: "text-blue-600" },
        { name: "Property Disputes", color: "text-blue-600" },
        { name: "Landlord-Tenant Issues", color: "text-blue-600" },
        { name: "Property Development", color: "text-blue-600" },
        { name: "Title Verification", color: "text-blue-600" },
        { name: "Property Registration", color: "text-blue-600" },
        { name: "Easement & Rights", color: "text-blue-600" },
        { name: "Property Litigation", color: "text-blue-600" },
      ],
      description:
        "Our comprehensive property law services cover all aspects of real estate and property matters. We provide expert legal guidance to protect your property rights and ensure smooth transactions.",
    },
    formData: {
      defaultService: "property",
      title: "Get Property Law Help",
      subtitle:
        "Tell us about your property law needs and we'll connect you with experienced property law attorneys.",
    },
  },

  muslimLaw: {
    title: "Muslim Law Legal Services",
    subtitle:
      "Expert legal guidance for Muslim personal law and family matters",
    heroGradient: "bg-gradient-to-r from-emerald-600 to-teal-600",
    mainTitle: "How We Can Help You with Muslim Law Matters",
    description:
      "Our experienced Muslim law attorneys specialize in Islamic personal law, family matters, inheritance, marriage, divorce, and other Sharia-compliant legal services. We provide culturally sensitive legal guidance while ensuring your rights are protected.",
    steps: [
      {
        number: 1,
        title: "Legal Consultation",
        description:
          "We'll assess your Muslim law matter and explain your legal options under Islamic jurisprudence.",
      },
      {
        number: 2,
        title: "Sharia Compliance",
        description:
          "Ensure all legal proceedings comply with Islamic law and principles.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Professional representation in court for Muslim law matters.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Muslim Law Services?",
      features: [
        {
          icon: BookOpen,
          title: "Islamic Law Expertise",
          description:
            "Deep understanding of Sharia law and Islamic jurisprudence.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Heart,
          title: "Cultural Sensitivity",
          description:
            "Respectful approach to Islamic traditions and cultural values.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Gavel,
          title: "Legal Expertise",
          description:
            "Specialized knowledge of Muslim personal law and family matters.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling of Muslim law cases with cultural sensitivity.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
      ],
    },
    services: {
      title: "Muslim Law Services We Provide",
      items: [
        { name: "Muslim Marriage", color: "text-emerald-600" },
        { name: "Muslim Divorce", color: "text-emerald-600" },
        { name: "Inheritance (Miras)", color: "text-emerald-600" },
        { name: "Wakf Matters", color: "text-emerald-600" },
        { name: "Halal Business", color: "text-emerald-600" },
        { name: "Islamic Finance", color: "text-emerald-600" },
        { name: "Family Disputes", color: "text-emerald-600" },
        { name: "Religious Rights", color: "text-emerald-600" },
      ],
      description:
        "Our comprehensive Muslim law services cover all aspects of Islamic personal law. We provide culturally sensitive legal guidance while ensuring compliance with both Sharia law and Indian legal framework.",
    },
    formData: {
      defaultService: "muslim-law",
      title: "Get Muslim Law Help",
      subtitle:
        "Tell us about your Muslim law matter and we'll connect you with experienced Islamic law attorneys.",
    },
  },

  medicalNegligence: {
    title: "Medical Negligence Legal Services",
    subtitle:
      "Expert legal representation for medical malpractice and negligence cases",
    heroGradient: "bg-gradient-to-r from-red-600 to-pink-600",
    mainTitle: "How We Can Help You with Medical Negligence Cases",
    description:
      "Our experienced medical negligence attorneys specialize in medical malpractice cases, helping victims of medical errors, surgical mistakes, misdiagnosis, and other healthcare-related negligence. We fight for your rights and fair compensation.",
    steps: [
      {
        number: 1,
        title: "Case Evaluation",
        description:
          "We'll assess your medical negligence case and determine its legal merit.",
      },
      {
        number: 2,
        title: "Medical Evidence Review",
        description:
          "Thorough review of medical records and expert medical opinions.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy to secure fair compensation for medical negligence.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Medical Negligence Services?",
      features: [
        {
          icon: Stethoscope,
          title: "Medical Law Expertise",
          description:
            "Deep understanding of medical law and healthcare regulations.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Shield,
          title: "Patient Rights Protection",
          description:
            "We fight to protect your rights as a patient and secure fair compensation.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Gavel,
          title: "Medical Expert Network",
          description:
            "Access to medical experts for case evaluation and testimony.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling of medical negligence cases for faster compensation.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
      ],
    },
    services: {
      title: "Medical Negligence Services We Provide",
      items: [
        { name: "Surgical Errors", color: "text-red-600" },
        { name: "Misdiagnosis", color: "text-red-600" },
        { name: "Medication Errors", color: "text-red-600" },
        { name: "Birth Injuries", color: "text-red-600" },
        { name: "Hospital Negligence", color: "text-red-600" },
        { name: "Dental Malpractice", color: "text-red-600" },
        { name: "Nursing Home Abuse", color: "text-red-600" },
        { name: "Medical Device Defects", color: "text-red-600" },
      ],
      description:
        "Our comprehensive medical negligence services cover all types of medical malpractice cases. We provide expert legal representation to help victims of medical errors secure fair compensation and justice.",
    },
    formData: {
      defaultService: "medical-negligence",
      title: "Get Medical Negligence Help",
      subtitle:
        "Tell us about your medical negligence case and we'll connect you with experienced medical malpractice attorneys.",
    },
  },

  motorAccident: {
    title: "Motor Accident Legal Services",
    subtitle: "Expert legal representation for motor vehicle accident cases",
    heroGradient: "bg-gradient-to-r from-orange-600 to-yellow-600",
    mainTitle: "How We Can Help You with Motor Accident Cases",
    description:
      "Our experienced motor accident attorneys specialize in road accident cases, helping victims of motor vehicle accidents secure fair compensation for injuries, property damage, and other losses. We handle all types of road accident claims.",
    steps: [
      {
        number: 1,
        title: "Accident Assessment",
        description:
          "We'll evaluate your motor accident case and determine compensation eligibility.",
      },
      {
        number: 2,
        title: "Evidence Collection",
        description:
          "Gather all necessary evidence including police reports, medical records, and witness statements.",
      },
      {
        number: 3,
        title: "Compensation Claim",
        description:
          "Strong legal representation to secure maximum compensation for your accident.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Motor Accident Services?",
      features: [
        {
          icon: CarIcon,
          title: "Accident Law Expertise",
          description:
            "Deep understanding of motor vehicle accident laws and insurance claims.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Shield,
          title: "Victim Rights Protection",
          description:
            "We fight to protect your rights as an accident victim and secure fair compensation.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Gavel,
          title: "Insurance Expertise",
          description:
            "Expert handling of insurance claims and negotiations with insurance companies.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Clock,
          title: "Quick Settlement",
          description:
            "Efficient processing to secure faster compensation for accident victims.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
      ],
    },
    services: {
      title: "Motor Accident Services We Provide",
      items: [
        { name: "Car Accidents", color: "text-orange-600" },
        { name: "Motorcycle Accidents", color: "text-orange-600" },
        { name: "Truck Accidents", color: "text-orange-600" },
        { name: "Bus Accidents", color: "text-orange-600" },
        { name: "Pedestrian Accidents", color: "text-orange-600" },
        { name: "Hit and Run Cases", color: "text-orange-600" },
        { name: "Insurance Claims", color: "text-orange-600" },
        { name: "Personal Injury Claims", color: "text-orange-600" },
      ],
      description:
        "Our comprehensive motor accident services cover all types of road accidents. We provide expert legal representation to help accident victims secure fair compensation for injuries, damages, and other losses.",
    },
    formData: {
      defaultService: "motor-accident",
      title: "Get Motor Accident Help",
      subtitle:
        "Tell us about your motor accident case and we'll connect you with experienced accident attorneys.",
    },
  },

  landlordTenant: {
    title: "Landlord Tenant Legal Services",
    subtitle:
      "Expert legal guidance for rental property disputes and tenant rights",
    heroGradient: "bg-gradient-to-r from-indigo-600 to-purple-600",
    mainTitle: "How We Can Help You with Landlord Tenant Matters",
    description:
      "Our experienced landlord-tenant attorneys specialize in rental disputes, eviction cases, lease agreements, tenant rights, and property management legal issues. We protect both landlords and tenants in rental property matters.",
    steps: [
      {
        number: 1,
        title: "Case Assessment",
        description:
          "We'll evaluate your landlord-tenant dispute and explain your legal rights.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your rental property legal matter.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy to protect your rights in landlord-tenant disputes.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Landlord Tenant Services?",
      features: [
        {
          icon: Building2,
          title: "Rental Law Expertise",
          description:
            "Deep understanding of landlord-tenant laws and rental property regulations.",
          bgColor: "bg-indigo-100",
          textColor: "text-indigo-600",
        },
        {
          icon: Shield,
          title: "Rights Protection",
          description:
            "We protect the rights of both landlords and tenants in rental disputes.",
          bgColor: "bg-indigo-100",
          textColor: "text-indigo-600",
        },
        {
          icon: Gavel,
          title: "Dispute Resolution",
          description:
            "Expert handling of rental disputes and eviction proceedings.",
          bgColor: "bg-indigo-100",
          textColor: "text-indigo-600",
        },
        {
          icon: Clock,
          title: "Quick Resolution",
          description:
            "Efficient handling of rental disputes for faster resolution.",
          bgColor: "bg-indigo-100",
          textColor: "text-indigo-600",
        },
      ],
    },
    services: {
      title: "Landlord Tenant Services We Provide",
      items: [
        { name: "Eviction Cases", color: "text-indigo-600" },
        { name: "Lease Agreements", color: "text-indigo-600" },
        { name: "Rent Disputes", color: "text-indigo-600" },
        { name: "Security Deposit", color: "text-indigo-600" },
        { name: "Property Maintenance", color: "text-indigo-600" },
        { name: "Tenant Rights", color: "text-indigo-600" },
        { name: "Landlord Rights", color: "text-indigo-600" },
        { name: "Rental Registration", color: "text-indigo-600" },
      ],
      description:
        "Our comprehensive landlord-tenant services cover all aspects of rental property law. We provide expert legal guidance to protect the rights of both landlords and tenants in rental disputes.",
    },
    formData: {
      defaultService: "landlord-tenant",
      title: "Get Landlord Tenant Help",
      subtitle:
        "Tell us about your landlord-tenant dispute and we'll connect you with experienced rental law attorneys.",
    },
  },

  cyberCrime: {
    title: "Cyber Crime Legal Services",
    subtitle:
      "Expert legal representation for cyber crime and digital fraud cases",
    heroGradient: "bg-gradient-to-r from-gray-700 to-gray-900",
    mainTitle: "How We Can Help You with Cyber Crime Cases",
    description:
      "Our experienced cyber crime attorneys specialize in digital fraud, online harassment, data theft, cyber stalking, and other internet-related crimes. We help victims of cyber crimes and defend those accused of digital offenses.",
    steps: [
      {
        number: 1,
        title: "Digital Evidence Analysis",
        description:
          "We'll analyze digital evidence and assess your cyber crime case.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your cyber crime legal matter.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy in cyber crime cases and digital fraud matters.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Cyber Crime Services?",
      features: [
        {
          icon: Globe,
          title: "Digital Law Expertise",
          description:
            "Deep understanding of cyber laws and digital evidence handling.",
          bgColor: "bg-gray-100",
          textColor: "text-gray-600",
        },
        {
          icon: Shield,
          title: "Digital Rights Protection",
          description:
            "We protect your digital rights and help secure justice in cyber crime cases.",
          bgColor: "bg-gray-100",
          textColor: "text-gray-600",
        },
        {
          icon: Gavel,
          title: "Cyber Law Expertise",
          description:
            "Specialized knowledge of Information Technology Act and cyber regulations.",
          bgColor: "bg-gray-100",
          textColor: "text-gray-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling of cyber crime cases with digital evidence expertise.",
          bgColor: "bg-gray-100",
          textColor: "text-gray-600",
        },
      ],
    },
    services: {
      title: "Cyber Crime Services We Provide",
      items: [
        { name: "Online Fraud", color: "text-gray-600" },
        { name: "Cyber Stalking", color: "text-gray-600" },
        { name: "Data Theft", color: "text-gray-600" },
        { name: "Digital Harassment", color: "text-gray-600" },
        { name: "Online Defamation", color: "text-gray-600" },
        { name: "Digital Piracy", color: "text-gray-600" },
        { name: "Cyber Bullying", color: "text-gray-600" },
        { name: "Digital Evidence", color: "text-gray-600" },
      ],
      description:
        "Our comprehensive cyber crime services cover all types of digital offenses and online crimes. We provide expert legal representation for both victims and accused in cyber crime cases.",
    },
    formData: {
      defaultService: "cyber-crime",
      title: "Get Cyber Crime Help",
      subtitle:
        "Tell us about your cyber crime case and we'll connect you with experienced digital law attorneys.",
    },
  },

  willsTrusts: {
    title: "Wills & Trusts Legal Services",
    subtitle:
      "Expert legal guidance for estate planning and inheritance matters",
    heroGradient: "bg-gradient-to-r from-amber-600 to-yellow-600",
    mainTitle: "How We Can Help You with Wills & Trusts Matters",
    description:
      "Our experienced wills and trusts attorneys specialize in estate planning, will drafting, trust creation, inheritance matters, and probate proceedings. We help you protect your assets and ensure your wishes are carried out.",
    steps: [
      {
        number: 1,
        title: "Estate Planning",
        description:
          "We'll help you create a comprehensive estate plan tailored to your needs.",
      },
      {
        number: 2,
        title: "Document Preparation",
        description:
          "Draft legally sound wills, trusts, and other estate planning documents.",
      },
      {
        number: 3,
        title: "Legal Execution",
        description:
          "Ensure proper execution and registration of your estate planning documents.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Wills & Trusts Services?",
      features: [
        {
          icon: FileTextIcon,
          title: "Estate Planning Expertise",
          description:
            "Deep understanding of inheritance laws and estate planning strategies.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Shield,
          title: "Asset Protection",
          description:
            "We help protect your assets and ensure your wishes are legally binding.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Gavel,
          title: "Legal Compliance",
          description:
            "Ensure all estate planning documents comply with current laws and regulations.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Clock,
          title: "Timely Processing",
          description:
            "Efficient handling of estate planning and probate matters.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
      ],
    },
    services: {
      title: "Wills & Trusts Services We Provide",
      items: [
        { name: "Will Drafting", color: "text-amber-600" },
        { name: "Trust Creation", color: "text-amber-600" },
        { name: "Estate Planning", color: "text-amber-600" },
        { name: "Probate Proceedings", color: "text-amber-600" },
        { name: "Inheritance Disputes", color: "text-amber-600" },
        { name: "Power of Attorney", color: "text-amber-600" },
        { name: "Living Wills", color: "text-amber-600" },
        { name: "Estate Administration", color: "text-amber-600" },
      ],
      description:
        "Our comprehensive wills and trusts services cover all aspects of estate planning and inheritance matters. We provide expert legal guidance to protect your assets and ensure your legacy is preserved.",
    },
    formData: {
      defaultService: "wills-trusts",
      title: "Get Wills & Trusts Help",
      subtitle:
        "Tell us about your estate planning needs and we'll connect you with experienced wills and trusts attorneys.",
    },
  },

  labourService: {
    title: "Labour & Service Legal Services",
    subtitle: "Expert legal guidance for employment and labor law matters",
    heroGradient: "bg-gradient-to-r from-blue-600 to-cyan-600",
    mainTitle: "How We Can Help You with Labour & Service Matters",
    description:
      "Our experienced labor law attorneys specialize in employment disputes, workplace harassment, wrongful termination, wage disputes, and other employment-related legal matters. We protect workers' rights and help employers comply with labor laws.",
    steps: [
      {
        number: 1,
        title: "Case Assessment",
        description:
          "We'll evaluate your employment dispute and explain your legal rights.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your labor law matter.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy to protect your employment rights and interests.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Labour & Service Services?",
      features: [
        {
          icon: Users,
          title: "Employment Law Expertise",
          description:
            "Deep understanding of labor laws and employment regulations.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Shield,
          title: "Workers' Rights Protection",
          description:
            "We fight to protect workers' rights and ensure fair treatment in the workplace.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Gavel,
          title: "Employment Disputes",
          description:
            "Expert handling of workplace disputes and employment litigation.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Clock,
          title: "Quick Resolution",
          description:
            "Efficient handling of employment disputes for faster resolution.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
      ],
    },
    services: {
      title: "Labour & Service Services We Provide",
      items: [
        { name: "Wrongful Termination", color: "text-blue-600" },
        { name: "Wage Disputes", color: "text-blue-600" },
        { name: "Workplace Harassment", color: "text-blue-600" },
        { name: "Employment Contracts", color: "text-blue-600" },
        { name: "Workers' Compensation", color: "text-blue-600" },
        { name: "Labor Union Matters", color: "text-blue-600" },
        { name: "Employment Benefits", color: "text-blue-600" },
        { name: "Workplace Safety", color: "text-blue-600" },
      ],
      description:
        "Our comprehensive labor and service law services cover all aspects of employment and workplace matters. We provide expert legal guidance to protect workers' rights and help employers comply with labor laws.",
    },
    formData: {
      defaultService: "labour-service",
      title: "Get Labour & Service Help",
      subtitle:
        "Tell us about your employment dispute and we'll connect you with experienced labor law attorneys.",
    },
  },

  // Civil / Debt Matters Services
  documentation: {
    title: "Documentation Legal Services",
    subtitle: "Expert legal guidance for document preparation and verification",
    heroGradient: "bg-gradient-to-r from-slate-600 to-gray-600",
    mainTitle: "How We Can Help You with Documentation Matters",
    description:
      "Our experienced documentation attorneys specialize in legal document preparation, contract drafting, agreement verification, and legal paperwork. We ensure all your legal documents are properly drafted, verified, and legally binding.",
    steps: [
      {
        number: 1,
        title: "Document Review",
        description:
          "We'll review your documentation needs and legal requirements.",
      },
      {
        number: 2,
        title: "Document Preparation",
        description:
          "Draft legally sound documents tailored to your specific needs.",
      },
      {
        number: 3,
        title: "Legal Verification",
        description:
          "Ensure all documents are properly verified and legally binding.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Documentation Services?",
      features: [
        {
          icon: ScrollText,
          title: "Document Expertise",
          description:
            "Deep understanding of legal document requirements and drafting procedures.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Shield,
          title: "Legal Compliance",
          description:
            "We ensure all documents comply with current laws and regulations.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Gavel,
          title: "Legal Verification",
          description:
            "Expert verification and authentication of legal documents.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Clock,
          title: "Timely Processing",
          description:
            "Efficient document preparation and verification services.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
      ],
    },
    services: {
      title: "Documentation Services We Provide",
      items: [
        { name: "Contract Drafting", color: "text-slate-600" },
        { name: "Agreement Preparation", color: "text-slate-600" },
        { name: "Legal Notices", color: "text-slate-600" },
        { name: "Affidavit Preparation", color: "text-slate-600" },
        { name: "Document Verification", color: "text-slate-600" },
        { name: "Legal Paperwork", color: "text-slate-600" },
        { name: "Document Registration", color: "text-slate-600" },
        { name: "Legal Consultation", color: "text-slate-600" },
      ],
      description:
        "Our comprehensive documentation services cover all types of legal document preparation and verification. We provide expert legal guidance to ensure your documents are legally sound and properly executed.",
    },
    formData: {
      defaultService: "documentation",
      title: "Get Documentation Help",
      subtitle:
        "Tell us about your documentation needs and we'll connect you with experienced legal document attorneys.",
    },
  },

  consumerCourt: {
    title: "Consumer Court Legal Services",
    subtitle: "Expert legal representation for consumer rights and disputes",
    heroGradient: "bg-gradient-to-r from-violet-600 to-purple-600",
    mainTitle: "How We Can Help You with Consumer Court Matters",
    description:
      "Our experienced consumer law attorneys specialize in consumer rights protection, product liability cases, service disputes, and consumer court proceedings. We help consumers fight for their rights and secure fair compensation for defective products and poor services.",
    steps: [
      {
        number: 1,
        title: "Case Evaluation",
        description:
          "We'll assess your consumer dispute and determine legal merit.",
      },
      {
        number: 2,
        title: "Evidence Collection",
        description:
          "Gather all necessary evidence including receipts, contracts, and correspondence.",
      },
      {
        number: 3,
        title: "Consumer Court Filing",
        description:
          "File and represent your case in consumer court for fair compensation.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Consumer Court Services?",
      features: [
        {
          icon: ShoppingCart,
          title: "Consumer Law Expertise",
          description:
            "Deep understanding of consumer protection laws and consumer court procedures.",
          bgColor: "bg-violet-100",
          textColor: "text-violet-600",
        },
        {
          icon: Shield,
          title: "Consumer Rights Protection",
          description:
            "We fight to protect consumer rights and secure fair compensation.",
          bgColor: "bg-violet-100",
          textColor: "text-violet-600",
        },
        {
          icon: Gavel,
          title: "Consumer Court Experience",
          description:
            "Extensive experience in consumer court proceedings and dispute resolution.",
          bgColor: "bg-violet-100",
          textColor: "text-violet-600",
        },
        {
          icon: Clock,
          title: "Quick Resolution",
          description:
            "Efficient handling of consumer disputes for faster compensation.",
          bgColor: "bg-violet-100",
          textColor: "text-violet-600",
        },
      ],
    },
    services: {
      title: "Consumer Court Services We Provide",
      items: [
        { name: "Product Liability", color: "text-violet-600" },
        { name: "Service Disputes", color: "text-violet-600" },
        { name: "Defective Products", color: "text-violet-600" },
        { name: "False Advertising", color: "text-violet-600" },
        { name: "Warranty Claims", color: "text-violet-600" },
        { name: "Consumer Complaints", color: "text-violet-600" },
        { name: "Refund Claims", color: "text-violet-600" },
        { name: "Consumer Rights", color: "text-violet-600" },
      ],
      description:
        "Our comprehensive consumer court services cover all types of consumer disputes and rights violations. We provide expert legal representation to help consumers secure justice and fair compensation.",
    },
    formData: {
      defaultService: "consumer-court",
      title: "Get Consumer Court Help",
      subtitle:
        "Tell us about your consumer dispute and we'll connect you with experienced consumer law attorneys.",
    },
  },

  civil: {
    title: "Civil Law Legal Services",
    subtitle: "Expert legal representation for civil disputes and litigation",
    heroGradient: "bg-gradient-to-r from-teal-600 to-cyan-600",
    mainTitle: "How We Can Help You with Civil Law Matters",
    description:
      "Our experienced civil law attorneys specialize in civil disputes, contract disputes, property disputes, tort cases, and general civil litigation. We provide comprehensive legal representation for all types of civil legal matters.",
    steps: [
      {
        number: 1,
        title: "Case Assessment",
        description:
          "We'll evaluate your civil dispute and explain your legal options.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your civil law matter.",
      },
      {
        number: 3,
        title: "Civil Litigation",
        description: "Strong legal representation in civil court proceedings.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Civil Law Services?",
      features: [
        {
          icon: Scale,
          title: "Civil Law Expertise",
          description:
            "Deep understanding of civil law and civil court procedures.",
          bgColor: "bg-teal-100",
          textColor: "text-teal-600",
        },
        {
          icon: Shield,
          title: "Rights Protection",
          description:
            "We protect your legal rights and interests in civil disputes.",
          bgColor: "bg-teal-100",
          textColor: "text-teal-600",
        },
        {
          icon: Gavel,
          title: "Civil Litigation",
          description:
            "Expert handling of civil court proceedings and dispute resolution.",
          bgColor: "bg-teal-100",
          textColor: "text-teal-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling of civil disputes for faster resolution.",
          bgColor: "bg-teal-100",
          textColor: "text-teal-600",
        },
      ],
    },
    services: {
      title: "Civil Law Services We Provide",
      items: [
        { name: "Contract Disputes", color: "text-teal-600" },
        { name: "Property Disputes", color: "text-teal-600" },
        { name: "Tort Cases", color: "text-teal-600" },
        { name: "Civil Litigation", color: "text-teal-600" },
        { name: "Dispute Resolution", color: "text-teal-600" },
        { name: "Legal Consultation", color: "text-teal-600" },
        { name: "Civil Appeals", color: "text-teal-600" },
        { name: "Legal Representation", color: "text-teal-600" },
      ],
      description:
        "Our comprehensive civil law services cover all types of civil disputes and litigation. We provide expert legal representation to protect your rights and interests in civil legal matters.",
    },
    formData: {
      defaultService: "civil",
      title: "Get Civil Law Help",
      subtitle:
        "Tell us about your civil dispute and we'll connect you with experienced civil law attorneys.",
    },
  },

  chequeBounce: {
    title: "Cheque Bounce Legal Services",
    subtitle:
      "Expert legal representation for cheque bounce and banking disputes",
    heroGradient: "bg-gradient-to-r from-green-600 to-emerald-600",
    mainTitle: "How We Can Help You with Cheque Bounce Cases",
    description:
      "Our experienced banking law attorneys specialize in cheque bounce cases, banking disputes, and financial fraud matters. We help both issuers and recipients of bounced cheques navigate the legal complexities and protect their interests.",
    steps: [
      {
        number: 1,
        title: "Case Analysis",
        description:
          "We'll analyze your cheque bounce case and explain legal implications.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your cheque bounce matter.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy in cheque bounce proceedings and negotiations.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Cheque Bounce Services?",
      features: [
        {
          icon: CreditCard,
          title: "Banking Law Expertise",
          description:
            "Deep understanding of banking laws and cheque bounce regulations.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Shield,
          title: "Financial Rights Protection",
          description:
            "We protect your financial interests in cheque bounce disputes.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Gavel,
          title: "Banking Disputes",
          description:
            "Expert handling of banking disputes and financial fraud cases.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Clock,
          title: "Quick Resolution",
          description:
            "Efficient handling of cheque bounce cases for faster resolution.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
      ],
    },
    services: {
      title: "Cheque Bounce Services We Provide",
      items: [
        { name: "Cheque Bounce Cases", color: "text-green-600" },
        { name: "Banking Disputes", color: "text-green-600" },
        { name: "Financial Fraud", color: "text-green-600" },
        { name: "Banking Litigation", color: "text-green-600" },
        { name: "Payment Disputes", color: "text-green-600" },
        { name: "Banking Regulations", color: "text-green-600" },
        { name: "Financial Recovery", color: "text-green-600" },
        { name: "Banking Consultation", color: "text-green-600" },
      ],
      description:
        "Our comprehensive cheque bounce services cover all types of banking disputes and financial fraud cases. We provide expert legal representation to protect your financial interests and rights.",
    },
    formData: {
      defaultService: "cheque-bounce",
      title: "Get Cheque Bounce Help",
      subtitle:
        "Tell us about your cheque bounce case and we'll connect you with experienced banking law attorneys.",
    },
  },

  recovery: {
    title: "Recovery Legal Services",
    subtitle: "Expert legal assistance for debt recovery and financial claims",
    heroGradient: "bg-gradient-to-r from-amber-600 to-orange-600",
    mainTitle: "How We Can Help You with Recovery Matters",
    description:
      "Our experienced recovery attorneys specialize in debt recovery, loan recovery, financial claims, and asset recovery. We help creditors recover their dues and debtors negotiate fair settlement terms through legal channels.",
    steps: [
      {
        number: 1,
        title: "Recovery Assessment",
        description:
          "We'll evaluate your recovery case and determine the best legal approach.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your recovery matter.",
      },
      {
        number: 3,
        title: "Recovery Proceedings",
        description:
          "Strong legal representation in recovery proceedings and negotiations.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Recovery Services?",
      features: [
        {
          icon: DollarSign,
          title: "Recovery Law Expertise",
          description:
            "Deep understanding of debt recovery laws and financial regulations.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Shield,
          title: "Financial Rights Protection",
          description:
            "We protect your financial interests in recovery proceedings.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Gavel,
          title: "Recovery Proceedings",
          description:
            "Expert handling of debt recovery and financial claim proceedings.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Clock,
          title: "Timely Recovery",
          description:
            "Efficient handling of recovery cases for faster debt settlement.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
      ],
    },
    services: {
      title: "Recovery Services We Provide",
      items: [
        { name: "Debt Recovery", color: "text-amber-600" },
        { name: "Loan Recovery", color: "text-amber-600" },
        { name: "Financial Claims", color: "text-amber-600" },
        { name: "Asset Recovery", color: "text-amber-600" },
        { name: "Commercial Recovery", color: "text-amber-600" },
        { name: "Personal Recovery", color: "text-amber-600" },
        { name: "Settlement Negotiation", color: "text-amber-600" },
        { name: "Recovery Litigation", color: "text-amber-600" },
      ],
      description:
        "Our comprehensive recovery services cover all types of debt recovery and financial claims. We provide expert legal representation to help creditors recover their dues and debtors negotiate fair terms.",
    },
    formData: {
      defaultService: "recovery",
      title: "Get Recovery Help",
      subtitle:
        "Tell us about your recovery matter and we'll connect you with experienced recovery law attorneys.",
    },
  },

  // Corporate Law Services
  arbitration: {
    title: "Arbitration Legal Services",
    subtitle: "Expert legal guidance for alternative dispute resolution",
    heroGradient: "bg-gradient-to-r from-indigo-600 to-blue-600",
    mainTitle: "How We Can Help You with Arbitration Matters",
    description:
      "Our experienced arbitration attorneys specialize in alternative dispute resolution, commercial arbitration, international arbitration, and mediation services. We help parties resolve disputes efficiently and cost-effectively outside of traditional court proceedings.",
    steps: [
      {
        number: 1,
        title: "Dispute Assessment",
        description:
          "We'll evaluate your dispute and determine if arbitration is the best approach.",
      },
      {
        number: 2,
        title: "Arbitration Strategy",
        description:
          "Develop a comprehensive strategy for your arbitration proceeding.",
      },
      {
        number: 3,
        title: "Arbitration Representation",
        description:
          "Strong legal representation in arbitration proceedings and negotiations.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Arbitration Services?",
      features: [
        {
          icon: Zap,
          title: "ADR Expertise",
          description:
            "Deep understanding of alternative dispute resolution methods and procedures.",
          bgColor: "bg-indigo-100",
          textColor: "text-indigo-600",
        },
        {
          icon: Shield,
          title: "Cost-Effective Resolution",
          description:
            "We help resolve disputes efficiently and cost-effectively through arbitration.",
          bgColor: "bg-indigo-100",
          textColor: "text-indigo-600",
        },
        {
          icon: Gavel,
          title: "Arbitration Experience",
          description:
            "Extensive experience in commercial and international arbitration proceedings.",
          bgColor: "bg-indigo-100",
          textColor: "text-indigo-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Faster dispute resolution compared to traditional court proceedings.",
          bgColor: "bg-indigo-100",
          textColor: "text-indigo-600",
        },
      ],
    },
    services: {
      title: "Arbitration Services We Provide",
      items: [
        { name: "Commercial Arbitration", color: "text-indigo-600" },
        { name: "International Arbitration", color: "text-indigo-600" },
        { name: "Mediation Services", color: "text-indigo-600" },
        { name: "Dispute Resolution", color: "text-indigo-600" },
        { name: "Arbitration Agreements", color: "text-indigo-600" },
        { name: "Arbitration Awards", color: "text-indigo-600" },
        { name: "ADR Consultation", color: "text-indigo-600" },
        { name: "Arbitration Representation", color: "text-indigo-600" },
      ],
      description:
        "Our comprehensive arbitration services cover all types of alternative dispute resolution. We provide expert legal guidance to help parties resolve disputes efficiently and cost-effectively.",
    },
    formData: {
      defaultService: "arbitration",
      title: "Get Arbitration Help",
      subtitle:
        "Tell us about your arbitration matter and we'll connect you with experienced ADR attorneys.",
    },
  },

  trademarkCopyright: {
    title: "Trademark & Copyright Legal Services",
    subtitle: "Expert legal protection for intellectual property rights",
    heroGradient: "bg-gradient-to-r from-purple-600 to-pink-600",
    mainTitle: "How We Can Help You with Trademark & Copyright Matters",
    description:
      "Our experienced IP attorneys specialize in trademark registration, copyright protection, intellectual property disputes, and IP litigation. We help businesses and individuals protect their creative works and brand identity through comprehensive IP legal services.",
    steps: [
      {
        number: 1,
        title: "IP Assessment",
        description:
          "We'll evaluate your intellectual property and determine protection strategies.",
      },
      {
        number: 2,
        title: "Registration Process",
        description:
          "Guide you through trademark and copyright registration procedures.",
      },
      {
        number: 3,
        title: "IP Protection",
        description:
          "Strong legal representation to protect your intellectual property rights.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Trademark & Copyright Services?",
      features: [
        {
          icon: Palette,
          title: "IP Law Expertise",
          description:
            "Deep understanding of intellectual property laws and registration procedures.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Shield,
          title: "IP Rights Protection",
          description:
            "We protect your intellectual property rights and brand identity.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Gavel,
          title: "IP Litigation",
          description:
            "Expert handling of intellectual property disputes and infringement cases.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Clock,
          title: "Timely Registration",
          description:
            "Efficient trademark and copyright registration services.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
      ],
    },
    services: {
      title: "Trademark & Copyright Services We Provide",
      items: [
        { name: "Trademark Registration", color: "text-purple-600" },
        { name: "Copyright Registration", color: "text-purple-600" },
        { name: "IP Disputes", color: "text-purple-600" },
        { name: "Infringement Cases", color: "text-purple-600" },
        { name: "IP Litigation", color: "text-purple-600" },
        { name: "Brand Protection", color: "text-purple-600" },
        { name: "IP Consultation", color: "text-purple-600" },
        { name: "IP Strategy", color: "text-purple-600" },
      ],
      description:
        "Our comprehensive trademark and copyright services cover all aspects of intellectual property protection. We provide expert legal guidance to protect your creative works and brand identity.",
    },
    formData: {
      defaultService: "trademark-copyright",
      title: "Get Trademark & Copyright Help",
      subtitle:
        "Tell us about your IP matter and we'll connect you with experienced intellectual property attorneys.",
    },
  },

  customsExcise: {
    title: "Customs & Central Excise Legal Services",
    subtitle: "Expert legal guidance for customs and excise matters",
    heroGradient: "bg-gradient-to-r from-blue-600 to-cyan-600",
    mainTitle: "How We Can Help You with Customs & Excise Matters",
    description:
      "Our experienced customs law attorneys specialize in customs clearance, excise duty matters, import-export regulations, and customs litigation. We help businesses navigate complex customs and excise regulations to ensure compliance and minimize costs.",
    steps: [
      {
        number: 1,
        title: "Compliance Assessment",
        description:
          "We'll evaluate your customs and excise compliance requirements.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your customs and excise matters.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy in customs proceedings and compliance matters.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Customs & Excise Services?",
      features: [
        {
          icon: Ship,
          title: "Customs Law Expertise",
          description:
            "Deep understanding of customs laws and import-export regulations.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Shield,
          title: "Compliance Protection",
          description:
            "We ensure compliance with customs and excise regulations to avoid penalties.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Gavel,
          title: "Customs Litigation",
          description:
            "Expert handling of customs disputes and excise duty matters.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Clock,
          title: "Timely Clearance",
          description:
            "Efficient customs clearance and excise duty compliance services.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
      ],
    },
    services: {
      title: "Customs & Excise Services We Provide",
      items: [
        { name: "Customs Clearance", color: "text-blue-600" },
        { name: "Excise Duty Matters", color: "text-blue-600" },
        { name: "Import-Export Regulations", color: "text-blue-600" },
        { name: "Customs Litigation", color: "text-blue-600" },
        { name: "Compliance Advisory", color: "text-blue-600" },
        { name: "Duty Refund Claims", color: "text-blue-600" },
        { name: "Customs Valuation", color: "text-blue-600" },
        { name: "Trade Disputes", color: "text-blue-600" },
      ],
      description:
        "Our comprehensive customs and excise services cover all aspects of import-export regulations and excise duty matters. We provide expert legal guidance to ensure compliance and minimize costs.",
    },
    formData: {
      defaultService: "customs-excise",
      title: "Get Customs & Excise Help",
      subtitle:
        "Tell us about your customs matter and we'll connect you with experienced customs law attorneys.",
    },
  },

  startup: {
    title: "Startup Legal Services",
    subtitle: "Expert legal guidance for startup companies and entrepreneurs",
    heroGradient: "bg-gradient-to-r from-green-600 to-emerald-600",
    mainTitle: "How We Can Help You with Startup Legal Matters",
    description:
      "Our experienced startup attorneys specialize in company formation, funding agreements, intellectual property protection, employment law, and regulatory compliance for startups. We help entrepreneurs build legally sound foundations for their businesses.",
    steps: [
      {
        number: 1,
        title: "Startup Assessment",
        description:
          "We'll evaluate your startup's legal needs and compliance requirements.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive legal strategy for your startup's growth.",
      },
      {
        number: 3,
        title: "Legal Implementation",
        description:
          "Implement legally sound structures and agreements for your startup.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Startup Legal Services?",
      features: [
        {
          icon: Rocket,
          title: "Startup Expertise",
          description:
            "Deep understanding of startup legal requirements and growth challenges.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Shield,
          title: "Legal Foundation",
          description:
            "We help build strong legal foundations for startup success and growth.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Gavel,
          title: "Startup Compliance",
          description:
            "Expert guidance on startup regulations and compliance requirements.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Clock,
          title: "Growth Support",
          description:
            "Ongoing legal support as your startup grows and evolves.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
      ],
    },
    services: {
      title: "Startup Services We Provide",
      items: [
        { name: "Company Formation", color: "text-green-600" },
        { name: "Funding Agreements", color: "text-green-600" },
        { name: "IP Protection", color: "text-green-600" },
        { name: "Employment Law", color: "text-green-600" },
        { name: "Regulatory Compliance", color: "text-green-600" },
        { name: "Contract Drafting", color: "text-green-600" },
        { name: "Legal Consultation", color: "text-green-600" },
        { name: "Growth Strategy", color: "text-green-600" },
      ],
      description:
        "Our comprehensive startup legal services cover all aspects of startup formation and growth. We provide expert legal guidance to help entrepreneurs build successful and legally compliant businesses.",
    },
    formData: {
      defaultService: "startup",
      title: "Get Startup Legal Help",
      subtitle:
        "Tell us about your startup needs and we'll connect you with experienced startup attorneys.",
    },
  },

  bankingFinance: {
    title: "Banking & Finance Legal Services",
    subtitle: "Expert legal guidance for banking and financial matters",
    heroGradient: "bg-gradient-to-r from-gray-700 to-gray-900",
    mainTitle: "How We Can Help You with Banking & Finance Matters",
    description:
      "Our experienced banking and finance attorneys specialize in banking regulations, financial compliance, loan agreements, investment law, and financial litigation. We help financial institutions and businesses navigate complex banking and finance regulations.",
    steps: [
      {
        number: 1,
        title: "Financial Assessment",
        description:
          "We'll evaluate your banking and finance legal requirements.",
      },
      {
        number: 2,
        title: "Compliance Strategy",
        description:
          "Develop a comprehensive strategy for your banking and finance matters.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy in banking and finance proceedings.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Banking & Finance Services?",
      features: [
        {
          icon: Banknote,
          title: "Banking Law Expertise",
          description:
            "Deep understanding of banking laws and financial regulations.",
          bgColor: "bg-gray-100",
          textColor: "text-gray-600",
        },
        {
          icon: Shield,
          title: "Financial Compliance",
          description:
            "We ensure compliance with banking and financial regulations.",
          bgColor: "bg-gray-100",
          textColor: "text-gray-600",
        },
        {
          icon: Gavel,
          title: "Financial Litigation",
          description:
            "Expert handling of banking disputes and financial litigation.",
          bgColor: "bg-gray-100",
          textColor: "text-gray-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling of banking and finance legal matters.",
          bgColor: "bg-gray-100",
          textColor: "text-gray-600",
        },
      ],
    },
    services: {
      title: "Banking & Finance Services We Provide",
      items: [
        { name: "Banking Regulations", color: "text-gray-600" },
        { name: "Financial Compliance", color: "text-gray-600" },
        { name: "Loan Agreements", color: "text-gray-600" },
        { name: "Investment Law", color: "text-gray-600" },
        { name: "Financial Litigation", color: "text-gray-600" },
        { name: "Banking Disputes", color: "text-gray-600" },
        { name: "Financial Advisory", color: "text-gray-600" },
        { name: "Regulatory Compliance", color: "text-gray-600" },
      ],
      description:
        "Our comprehensive banking and finance services cover all aspects of banking law and financial regulations. We provide expert legal guidance to ensure compliance and protect financial interests.",
    },
    formData: {
      defaultService: "banking-finance",
      title: "Get Banking & Finance Help",
      subtitle:
        "Tell us about your banking matter and we'll connect you with experienced banking law attorneys.",
    },
  },

  gst: {
    title: "GST Legal Services",
    subtitle: "Expert legal guidance for GST compliance and disputes",
    heroGradient: "bg-gradient-to-r from-orange-600 to-red-600",
    mainTitle: "How We Can Help You with GST Matters",
    description:
      "Our experienced GST attorneys specialize in GST registration, compliance, filing, audits, and dispute resolution. We help businesses navigate complex GST regulations and ensure proper compliance with tax laws.",
    steps: [
      {
        number: 1,
        title: "GST Assessment",
        description:
          "We'll evaluate your GST compliance requirements and obligations.",
      },
      {
        number: 2,
        title: "Compliance Strategy",
        description:
          "Develop a comprehensive GST compliance strategy for your business.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy in GST proceedings and compliance matters.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our GST Services?",
      features: [
        {
          icon: Receipt,
          title: "GST Law Expertise",
          description: "Deep understanding of GST laws and tax regulations.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Shield,
          title: "Compliance Protection",
          description:
            "We ensure proper GST compliance to avoid penalties and disputes.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Gavel,
          title: "GST Disputes",
          description: "Expert handling of GST disputes and tax litigation.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Clock,
          title: "Timely Filing",
          description: "Efficient GST filing and compliance services.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
      ],
    },
    services: {
      title: "GST Services We Provide",
      items: [
        { name: "GST Registration", color: "text-orange-600" },
        { name: "GST Compliance", color: "text-orange-600" },
        { name: "GST Filing", color: "text-orange-600" },
        { name: "GST Audits", color: "text-orange-600" },
        { name: "GST Disputes", color: "text-orange-600" },
        { name: "Tax Litigation", color: "text-orange-600" },
        { name: "GST Advisory", color: "text-orange-600" },
        { name: "Compliance Support", color: "text-orange-600" },
      ],
      description:
        "Our comprehensive GST services cover all aspects of GST compliance and tax matters. We provide expert legal guidance to ensure proper compliance and resolve GST disputes.",
    },
    formData: {
      defaultService: "gst",
      title: "Get GST Help",
      subtitle:
        "Tell us about your GST matter and we'll connect you with experienced GST attorneys.",
    },
  },

  corporate: {
    title: "Corporate Law Legal Services",
    subtitle: "Expert legal guidance for corporate law matters",
    heroGradient: "bg-gradient-to-r from-slate-600 to-gray-600",
    mainTitle: "How We Can Help You with Corporate Law Matters",
    description:
      "Our experienced corporate attorneys specialize in corporate governance, mergers and acquisitions, corporate restructuring, compliance, and corporate litigation. We help businesses navigate complex corporate legal matters and ensure proper governance.",
    steps: [
      {
        number: 1,
        title: "Corporate Assessment",
        description:
          "We'll evaluate your corporate legal needs and governance requirements.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your corporate legal matters.",
      },
      {
        number: 3,
        title: "Legal Implementation",
        description:
          "Implement legally sound corporate structures and governance practices.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Corporate Law Services?",
      features: [
        {
          icon: BuildingIcon,
          title: "Corporate Law Expertise",
          description:
            "Deep understanding of corporate laws and governance requirements.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Shield,
          title: "Governance Protection",
          description:
            "We ensure proper corporate governance and compliance with regulations.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Gavel,
          title: "Corporate Litigation",
          description:
            "Expert handling of corporate disputes and governance matters.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Clock,
          title: "Timely Compliance",
          description:
            "Efficient corporate compliance and governance services.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
      ],
    },
    services: {
      title: "Corporate Law Services We Provide",
      items: [
        { name: "Corporate Governance", color: "text-slate-600" },
        { name: "Mergers & Acquisitions", color: "text-slate-600" },
        { name: "Corporate Restructuring", color: "text-slate-600" },
        { name: "Corporate Compliance", color: "text-slate-600" },
        { name: "Corporate Litigation", color: "text-slate-600" },
        { name: "Board Advisory", color: "text-slate-600" },
        { name: "Corporate Contracts", color: "text-slate-600" },
        { name: "Regulatory Compliance", color: "text-slate-600" },
      ],
      description:
        "Our comprehensive corporate law services cover all aspects of corporate governance and legal matters. We provide expert legal guidance to ensure proper corporate governance and compliance.",
    },
    formData: {
      defaultService: "corporate",
      title: "Get Corporate Law Help",
      subtitle:
        "Tell us about your corporate matter and we'll connect you with experienced corporate attorneys.",
    },
  },

  tax: {
    title: "Tax Law Legal Services",
    subtitle: "Expert legal guidance for tax matters and compliance",
    heroGradient: "bg-gradient-to-r from-red-600 to-pink-600",
    mainTitle: "How We Can Help You with Tax Law Matters",
    description:
      "Our experienced tax attorneys specialize in income tax, corporate tax, international tax, tax planning, and tax litigation. We help individuals and businesses navigate complex tax laws and ensure proper compliance while optimizing tax positions.",
    steps: [
      {
        number: 1,
        title: "Tax Assessment",
        description:
          "We'll evaluate your tax situation and compliance requirements.",
      },
      {
        number: 2,
        title: "Tax Strategy",
        description:
          "Develop a comprehensive tax strategy for your specific situation.",
      },
      {
        number: 3,
        title: "Tax Compliance",
        description:
          "Ensure proper tax compliance and representation in tax matters.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Tax Law Services?",
      features: [
        {
          icon: CalculatorIcon,
          title: "Tax Law Expertise",
          description:
            "Deep understanding of tax laws and compliance requirements.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Shield,
          title: "Tax Optimization",
          description:
            "We help optimize your tax position while ensuring compliance.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Gavel,
          title: "Tax Litigation",
          description:
            "Expert handling of tax disputes and litigation matters.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Clock,
          title: "Timely Compliance",
          description: "Efficient tax compliance and filing services.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
      ],
    },
    services: {
      title: "Tax Law Services We Provide",
      items: [
        { name: "Income Tax", color: "text-red-600" },
        { name: "Corporate Tax", color: "text-red-600" },
        { name: "International Tax", color: "text-red-600" },
        { name: "Tax Planning", color: "text-red-600" },
        { name: "Tax Litigation", color: "text-red-600" },
        { name: "Tax Compliance", color: "text-red-600" },
        { name: "Tax Advisory", color: "text-red-600" },
        { name: "Tax Appeals", color: "text-red-600" },
      ],
      description:
        "Our comprehensive tax law services cover all aspects of tax compliance and planning. We provide expert legal guidance to ensure proper tax compliance while optimizing your tax position.",
    },
    formData: {
      defaultService: "tax",
      title: "Get Tax Law Help",
      subtitle:
        "Tell us about your tax matter and we'll connect you with experienced tax attorneys.",
    },
  },

  // Others Category Services
  armedForcesTribunal: {
    title: "Armed Forces Tribunal Legal Services",
    subtitle: "Expert legal representation for military personnel and veterans",
    heroGradient: "bg-gradient-to-r from-navy-600 to-blue-800",
    mainTitle: "How We Can Help You with Armed Forces Tribunal Matters",
    description:
      "Our experienced military law attorneys specialize in Armed Forces Tribunal cases, military justice, veterans' rights, and military personnel legal matters. We help military personnel and veterans navigate complex military legal proceedings and protect their rights.",
    steps: [
      {
        number: 1,
        title: "Case Assessment",
        description:
          "We'll evaluate your military legal matter and tribunal requirements.",
      },
      {
        number: 2,
        title: "Tribunal Strategy",
        description:
          "Develop a comprehensive strategy for your Armed Forces Tribunal case.",
      },
      {
        number: 3,
        title: "Tribunal Representation",
        description:
          "Strong legal advocacy in Armed Forces Tribunal proceedings.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Armed Forces Tribunal Services?",
      features: [
        {
          icon: Shield,
          title: "Military Law Expertise",
          description:
            "Deep understanding of military laws and Armed Forces Tribunal procedures.",
          bgColor: "bg-navy-100",
          textColor: "text-navy-600",
        },
        {
          icon: Shield,
          title: "Veterans' Rights Protection",
          description:
            "We protect the rights of military personnel and veterans in tribunal cases.",
          bgColor: "bg-navy-100",
          textColor: "text-navy-600",
        },
        {
          icon: Gavel,
          title: "Tribunal Experience",
          description:
            "Extensive experience in Armed Forces Tribunal proceedings and military justice.",
          bgColor: "bg-navy-100",
          textColor: "text-navy-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling of military tribunal cases for faster resolution.",
          bgColor: "bg-navy-100",
          textColor: "text-navy-600",
        },
      ],
    },
    services: {
      title: "Armed Forces Tribunal Services We Provide",
      items: [
        { name: "Military Justice", color: "text-navy-600" },
        { name: "Veterans' Rights", color: "text-navy-600" },
        { name: "Military Personnel Cases", color: "text-navy-600" },
        { name: "Tribunal Appeals", color: "text-navy-600" },
        { name: "Military Benefits", color: "text-navy-600" },
        { name: "Disciplinary Matters", color: "text-navy-600" },
        { name: "Military Consultation", color: "text-navy-600" },
        { name: "Tribunal Representation", color: "text-navy-600" },
      ],
      description:
        "Our comprehensive Armed Forces Tribunal services cover all aspects of military law and tribunal proceedings. We provide expert legal representation to protect the rights of military personnel and veterans.",
    },
    formData: {
      defaultService: "armed-forces-tribunal",
      title: "Get Armed Forces Tribunal Help",
      subtitle:
        "Tell us about your military legal matter and we'll connect you with experienced military law attorneys.",
    },
  },

  supremeCourt: {
    title: "Supreme Court Legal Services",
    subtitle: "Expert legal representation for Supreme Court matters",
    heroGradient: "bg-gradient-to-r from-purple-700 to-indigo-700",
    mainTitle: "How We Can Help You with Supreme Court Matters",
    description:
      "Our experienced Supreme Court attorneys specialize in constitutional law, civil liberties, fundamental rights, and complex legal matters that reach the highest court. We provide expert legal representation for cases that require Supreme Court intervention.",
    steps: [
      {
        number: 1,
        title: "Case Evaluation",
        description:
          "We'll evaluate your case and determine if it qualifies for Supreme Court consideration.",
      },
      {
        number: 2,
        title: "Constitutional Strategy",
        description:
          "Develop a comprehensive strategy for your Supreme Court case.",
      },
      {
        number: 3,
        title: "Supreme Court Representation",
        description:
          "Strong legal advocacy in Supreme Court proceedings and constitutional matters.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Supreme Court Services?",
      features: [
        {
          icon: CrownIcon,
          title: "Constitutional Law Expertise",
          description:
            "Deep understanding of constitutional law and Supreme Court procedures.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Shield,
          title: "Fundamental Rights Protection",
          description:
            "We protect fundamental rights and civil liberties in Supreme Court cases.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Gavel,
          title: "Supreme Court Experience",
          description:
            "Extensive experience in Supreme Court proceedings and constitutional litigation.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling of Supreme Court cases for faster resolution.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
      ],
    },
    services: {
      title: "Supreme Court Services We Provide",
      items: [
        { name: "Constitutional Law", color: "text-purple-600" },
        { name: "Civil Liberties", color: "text-purple-600" },
        { name: "Fundamental Rights", color: "text-purple-600" },
        { name: "Constitutional Appeals", color: "text-purple-600" },
        { name: "Public Interest Litigation", color: "text-purple-600" },
        { name: "Constitutional Consultation", color: "text-purple-600" },
        { name: "Supreme Court Appeals", color: "text-purple-600" },
        { name: "Constitutional Representation", color: "text-purple-600" },
      ],
      description:
        "Our comprehensive Supreme Court services cover all aspects of constitutional law and fundamental rights. We provide expert legal representation for cases that require Supreme Court intervention.",
    },
    formData: {
      defaultService: "supreme-court",
      title: "Get Supreme Court Help",
      subtitle:
        "Tell us about your constitutional matter and we'll connect you with experienced Supreme Court attorneys.",
    },
  },

  insurance: {
    title: "Insurance Legal Services",
    subtitle: "Expert legal guidance for insurance matters and claims",
    heroGradient: "bg-gradient-to-r from-teal-600 to-cyan-600",
    mainTitle: "How We Can Help You with Insurance Matters",
    description:
      "Our experienced insurance law attorneys specialize in insurance claims, policy disputes, coverage issues, and insurance litigation. We help policyholders and businesses navigate complex insurance matters and secure fair settlements.",
    steps: [
      {
        number: 1,
        title: "Claim Assessment",
        description:
          "We'll evaluate your insurance claim and determine coverage eligibility.",
      },
      {
        number: 2,
        title: "Claim Strategy",
        description:
          "Develop a comprehensive strategy for your insurance claim or dispute.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy in insurance proceedings and negotiations.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Insurance Services?",
      features: [
        {
          icon: ShieldIcon2,
          title: "Insurance Law Expertise",
          description:
            "Deep understanding of insurance laws and policy regulations.",
          bgColor: "bg-teal-100",
          textColor: "text-teal-600",
        },
        {
          icon: Shield,
          title: "Claim Protection",
          description:
            "We protect your rights and ensure fair insurance claim settlements.",
          bgColor: "bg-teal-100",
          textColor: "text-teal-600",
        },
        {
          icon: Gavel,
          title: "Insurance Litigation",
          description:
            "Expert handling of insurance disputes and coverage litigation.",
          bgColor: "bg-teal-100",
          textColor: "text-teal-600",
        },
        {
          icon: Clock,
          title: "Timely Settlement",
          description:
            "Efficient handling of insurance claims for faster settlements.",
          bgColor: "bg-teal-100",
          textColor: "text-teal-600",
        },
      ],
    },
    services: {
      title: "Insurance Services We Provide",
      items: [
        { name: "Insurance Claims", color: "text-teal-600" },
        { name: "Policy Disputes", color: "text-teal-600" },
        { name: "Coverage Issues", color: "text-teal-600" },
        { name: "Insurance Litigation", color: "text-teal-600" },
        { name: "Claim Denials", color: "text-teal-600" },
        { name: "Policy Review", color: "text-teal-600" },
        { name: "Insurance Consultation", color: "text-teal-600" },
        { name: "Settlement Negotiation", color: "text-teal-600" },
      ],
      description:
        "Our comprehensive insurance services cover all types of insurance matters and claims. We provide expert legal guidance to help policyholders secure fair settlements and resolve insurance disputes.",
    },
    formData: {
      defaultService: "insurance",
      title: "Get Insurance Help",
      subtitle:
        "Tell us about your insurance matter and we'll connect you with experienced insurance law attorneys.",
    },
  },

  immigration: {
    title: "Immigration Legal Services",
    subtitle: "Expert legal guidance for immigration and visa matters",
    heroGradient: "bg-gradient-to-r from-blue-600 to-indigo-600",
    mainTitle: "How We Can Help You with Immigration Matters",
    description:
      "Our experienced immigration attorneys specialize in visa applications, citizenship matters, deportation defense, and immigration litigation. We help individuals and families navigate complex immigration laws and secure their legal status.",
    steps: [
      {
        number: 1,
        title: "Immigration Assessment",
        description:
          "We'll evaluate your immigration situation and legal options.",
      },
      {
        number: 2,
        title: "Legal Strategy",
        description:
          "Develop a comprehensive strategy for your immigration matter.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Strong legal advocacy in immigration proceedings and applications.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Immigration Services?",
      features: [
        {
          icon: PlaneIcon,
          title: "Immigration Law Expertise",
          description:
            "Deep understanding of immigration laws and visa regulations.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Shield,
          title: "Status Protection",
          description:
            "We protect your immigration status and help secure legal residency.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Gavel,
          title: "Immigration Litigation",
          description:
            "Expert handling of immigration disputes and deportation defense.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Clock,
          title: "Timely Processing",
          description:
            "Efficient handling of immigration applications and proceedings.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
      ],
    },
    services: {
      title: "Immigration Services We Provide",
      items: [
        { name: "Visa Applications", color: "text-blue-600" },
        { name: "Citizenship Matters", color: "text-blue-600" },
        { name: "Deportation Defense", color: "text-blue-600" },
        { name: "Immigration Litigation", color: "text-blue-600" },
        { name: "Work Permits", color: "text-blue-600" },
        { name: "Family Immigration", color: "text-blue-600" },
        { name: "Immigration Consultation", color: "text-blue-600" },
        { name: "Legal Status", color: "text-blue-600" },
      ],
      description:
        "Our comprehensive immigration services cover all aspects of immigration law and visa matters. We provide expert legal guidance to help individuals and families secure their legal status and navigate immigration laws.",
    },
    formData: {
      defaultService: "immigration",
      title: "Get Immigration Help",
      subtitle:
        "Tell us about your immigration matter and we'll connect you with experienced immigration attorneys.",
    },
  },

  internationalLaw: {
    title: "International Law Legal Services",
    subtitle: "Expert legal guidance for international law matters",
    heroGradient: "bg-gradient-to-r from-emerald-600 to-green-600",
    mainTitle: "How We Can Help You with International Law Matters",
    description:
      "Our experienced international law attorneys specialize in international trade, cross-border disputes, international arbitration, and global legal matters. We help businesses and individuals navigate complex international legal frameworks and resolve cross-border disputes.",
    steps: [
      {
        number: 1,
        title: "International Assessment",
        description:
          "We'll evaluate your international legal matter and jurisdictional requirements.",
      },
      {
        number: 2,
        title: "Global Strategy",
        description:
          "Develop a comprehensive strategy for your international legal matter.",
      },
      {
        number: 3,
        title: "International Representation",
        description:
          "Strong legal advocacy in international proceedings and cross-border matters.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our International Law Services?",
      features: [
        {
          icon: GlobeIcon,
          title: "International Law Expertise",
          description:
            "Deep understanding of international laws and cross-border legal frameworks.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Shield,
          title: "Global Rights Protection",
          description:
            "We protect your rights and interests in international legal matters.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Gavel,
          title: "International Arbitration",
          description:
            "Expert handling of international disputes and cross-border litigation.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Clock,
          title: "Timely Resolution",
          description:
            "Efficient handling of international legal matters for faster resolution.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
      ],
    },
    services: {
      title: "International Law Services We Provide",
      items: [
        { name: "International Trade", color: "text-emerald-600" },
        { name: "Cross-border Disputes", color: "text-emerald-600" },
        { name: "International Arbitration", color: "text-emerald-600" },
        { name: "Global Legal Matters", color: "text-emerald-600" },
        { name: "International Contracts", color: "text-emerald-600" },
        { name: "International Consultation", color: "text-emerald-600" },
        { name: "Global Compliance", color: "text-emerald-600" },
        { name: "International Representation", color: "text-emerald-600" },
      ],
      description:
        "Our comprehensive international law services cover all aspects of global legal matters. We provide expert legal guidance to help businesses and individuals navigate international legal frameworks.",
    },
    formData: {
      defaultService: "international-law",
      title: "Get International Law Help",
      subtitle:
        "Tell us about your international legal matter and we'll connect you with experienced international law attorneys.",
    },
  },

  // Tax & Compliance Services
  gstRegistration: {
    title: "GST Registration Legal Services",
    subtitle: "Expert legal guidance for GST registration and compliance",
    heroGradient: "bg-gradient-to-r from-orange-600 to-red-600",
    mainTitle: "How We Can Help You with GST Registration",
    description:
      "Our experienced GST attorneys specialize in GST registration, compliance, filing, and dispute resolution. We help businesses navigate complex GST regulations and ensure proper compliance with tax laws.",
    steps: [
      {
        number: 1,
        title: "GST Assessment",
        description:
          "We'll evaluate your GST registration requirements and compliance obligations.",
      },
      {
        number: 2,
        title: "Registration Process",
        description:
          "Guide you through the complete GST registration process and documentation.",
      },
      {
        number: 3,
        title: "Compliance Support",
        description:
          "Ongoing support for GST compliance and filing requirements.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our GST Registration Services?",
      features: [
        {
          icon: Receipt,
          title: "GST Law Expertise",
          description:
            "Deep understanding of GST laws and registration procedures.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Shield,
          title: "Compliance Protection",
          description:
            "We ensure proper GST compliance to avoid penalties and disputes.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Gavel,
          title: "Registration Expertise",
          description:
            "Expert guidance through the complete GST registration process.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
        {
          icon: Clock,
          title: "Timely Registration",
          description: "Efficient GST registration and compliance services.",
          bgColor: "bg-orange-100",
          textColor: "text-orange-600",
        },
      ],
    },
    services: {
      title: "GST Registration Services We Provide",
      items: [
        { name: "GST Registration", color: "text-orange-600" },
        { name: "GST Filing", color: "text-orange-600" },
        { name: "GST Login Portal", color: "text-orange-600" },
        { name: "HSN Code Finder", color: "text-orange-600" },
        { name: "TDS Filing", color: "text-orange-600" },
        { name: "Annual Compliance", color: "text-orange-600" },
        { name: "ROC Compliance", color: "text-orange-600" },
        { name: "Accounting Services", color: "text-orange-600" },
      ],
      description:
        "Our comprehensive GST registration services cover all aspects of GST compliance and tax matters. We provide expert legal guidance to ensure proper compliance and resolve GST disputes.",
    },
    formData: {
      defaultService: "gst-registration",
      title: "Get GST Registration Help",
      subtitle:
        "Tell us about your GST registration needs and we'll connect you with experienced GST attorneys.",
    },
  },

  // Intellectual Property Services
  trademarkSearch: {
    title: "Trademark Search Legal Services",
    subtitle: "Expert legal guidance for trademark search and registration",
    heroGradient: "bg-gradient-to-r from-purple-600 to-pink-600",
    mainTitle: "How We Can Help You with Trademark Search",
    description:
      "Our experienced IP attorneys specialize in trademark search, registration, and protection. We help businesses and individuals conduct comprehensive trademark searches and secure their brand identity through proper registration.",
    steps: [
      {
        number: 1,
        title: "Trademark Assessment",
        description:
          "We'll evaluate your trademark and conduct comprehensive searches.",
      },
      {
        number: 2,
        title: "Search Strategy",
        description:
          "Develop a comprehensive strategy for trademark search and registration.",
      },
      {
        number: 3,
        title: "Registration Process",
        description:
          "Guide you through the complete trademark registration process.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Trademark Search Services?",
      features: [
        {
          icon: Palette,
          title: "IP Law Expertise",
          description:
            "Deep understanding of trademark laws and search procedures.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Shield,
          title: "Brand Protection",
          description:
            "We protect your brand identity through comprehensive trademark searches.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Gavel,
          title: "Search Expertise",
          description:
            "Expert conduct of comprehensive trademark searches and analysis.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Clock,
          title: "Timely Registration",
          description: "Efficient trademark search and registration services.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
      ],
    },
    services: {
      title: "Trademark Search Services We Provide",
      items: [
        { name: "Trademark Search", color: "text-purple-600" },
        { name: "Trademark Registration", color: "text-purple-600" },
        { name: "Respond to TM Objection", color: "text-purple-600" },
        { name: "Copyright Registration", color: "text-purple-600" },
        { name: "Patent Filing", color: "text-purple-600" },
        { name: "Design Registration", color: "text-purple-600" },
        { name: "International Trademark", color: "text-purple-600" },
        { name: "Trademark Class Finder", color: "text-purple-600" },
      ],
      description:
        "Our comprehensive trademark search services cover all aspects of intellectual property protection. We provide expert legal guidance to protect your brand identity and creative works.",
    },
    formData: {
      defaultService: "trademark-search",
      title: "Get Trademark Search Help",
      subtitle:
        "Tell us about your trademark search needs and we'll connect you with experienced IP attorneys.",
    },
  },

  // Documentation Services
  businessContracts: {
    title: "Business Contracts Legal Services",
    subtitle: "Expert legal guidance for business contract drafting and review",
    heroGradient: "bg-gradient-to-r from-slate-600 to-gray-600",
    mainTitle: "How We Can Help You with Business Contracts",
    description:
      "Our experienced contract attorneys specialize in business contract drafting, review, and negotiation. We help businesses create legally sound contracts that protect their interests and ensure compliance with applicable laws.",
    steps: [
      {
        number: 1,
        title: "Contract Assessment",
        description:
          "We'll evaluate your contract needs and legal requirements.",
      },
      {
        number: 2,
        title: "Contract Drafting",
        description:
          "Draft legally sound contracts tailored to your specific business needs.",
      },
      {
        number: 3,
        title: "Contract Review",
        description:
          "Comprehensive review and negotiation of business contracts.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Business Contract Services?",
      features: [
        {
          icon: ScrollText,
          title: "Contract Law Expertise",
          description:
            "Deep understanding of contract laws and business regulations.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Shield,
          title: "Interest Protection",
          description:
            "We protect your business interests through legally sound contracts.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Gavel,
          title: "Contract Expertise",
          description:
            "Expert drafting and review of all types of business contracts.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
        {
          icon: Clock,
          title: "Timely Processing",
          description: "Efficient contract drafting and review services.",
          bgColor: "bg-slate-100",
          textColor: "text-slate-600",
        },
      ],
    },
    services: {
      title: "Business Contract Services We Provide",
      items: [
        { name: "Business Contracts", color: "text-slate-600" },
        { name: "NDA Agreement", color: "text-slate-600" },
        { name: "Service Level Agreement", color: "text-slate-600" },
        { name: "Shareholders Agreement", color: "text-slate-600" },
        { name: "Founders Agreement", color: "text-slate-600" },
        { name: "Memorandum of Understanding", color: "text-slate-600" },
        { name: "HR Policies", color: "text-slate-600" },
        { name: "Legal Notice", color: "text-slate-600" },
      ],
      description:
        "Our comprehensive business contract services cover all types of business agreements and legal documents. We provide expert legal guidance to ensure your contracts are legally sound and protect your interests.",
    },
    formData: {
      defaultService: "business-contracts",
      title: "Get Business Contract Help",
      subtitle:
        "Tell us about your contract needs and we'll connect you with experienced contract attorneys.",
    },
  },

  // Specialized Services
  legalConsultation: {
    title: "Legal Consultation Services",
    subtitle: "Expert legal advice and guidance for all legal matters",
    heroGradient: "bg-gradient-to-r from-blue-600 to-indigo-600",
    mainTitle: "How We Can Help You with Legal Consultation",
    description:
      "Our experienced attorneys provide comprehensive legal consultation services for all types of legal matters. We offer expert advice, legal strategy development, and ongoing support to help you navigate complex legal issues.",
    steps: [
      {
        number: 1,
        title: "Legal Assessment",
        description:
          "We'll evaluate your legal matter and provide expert advice.",
      },
      {
        number: 2,
        title: "Strategy Development",
        description:
          "Develop a comprehensive legal strategy for your specific situation.",
      },
      {
        number: 3,
        title: "Ongoing Support",
        description:
          "Provide ongoing legal consultation and support as needed.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Legal Consultation Services?",
      features: [
        {
          icon: BookOpen,
          title: "Legal Expertise",
          description:
            "Deep understanding of various legal areas and regulations.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Shield,
          title: "Rights Protection",
          description:
            "We protect your legal rights and interests through expert advice.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Gavel,
          title: "Strategic Guidance",
          description: "Expert legal strategy development and implementation.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Clock,
          title: "Timely Advice",
          description: "Efficient legal consultation and support services.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
      ],
    },
    services: {
      title: "Legal Consultation Services We Provide",
      items: [
        { name: "Legal Consultation", color: "text-blue-600" },
        { name: "Fundraising Support", color: "text-blue-600" },
        { name: "Business Pitch Deck", color: "text-blue-600" },
        { name: "Legal Retainer Plans", color: "text-blue-600" },
        { name: "Litigation Support", color: "text-blue-600" },
        { name: "Property & Real Estate", color: "text-blue-600" },
        { name: "NGO Registration", color: "text-blue-600" },
        { name: "Business Advisory", color: "text-blue-600" },
      ],
      description:
        "Our comprehensive legal consultation services cover all aspects of legal advice and guidance. We provide expert legal support to help you navigate complex legal matters and protect your interests.",
    },
    formData: {
      defaultService: "legal-consultation",
      title: "Get Legal Consultation Help",
      subtitle:
        "Tell us about your legal matter and we'll connect you with experienced attorneys for expert consultation.",
    },
  },

  // Additional Intellectual Property Services
  trademarkObjection: {
    title: "Trademark Objection Response Services",
    subtitle:
      "Expert legal assistance for responding to trademark examination reports",
    heroGradient: "bg-gradient-to-r from-red-600 to-pink-600",
    mainTitle: "How We Can Help You with Trademark Objection Responses",
    description:
      "Our experienced IP attorneys specialize in responding to trademark objections and examination reports. We help you overcome trademark office objections and secure your trademark registration through expert legal representation.",
    steps: [
      {
        number: 1,
        title: "Objection Analysis",
        description:
          "We'll analyze the trademark objection and determine the best response strategy.",
      },
      {
        number: 2,
        title: "Response Preparation",
        description:
          "Prepare a comprehensive response addressing all objections raised by the trademark office.",
      },
      {
        number: 3,
        title: "Legal Representation",
        description:
          "Submit the response and represent your case before the trademark office.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Trademark Objection Services?",
      features: [
        {
          icon: AlertTriangle,
          title: "Objection Expertise",
          description:
            "Deep understanding of trademark objections and examination procedures.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Shield,
          title: "Rights Protection",
          description:
            "We protect your trademark rights and help overcome office objections.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Gavel,
          title: "Legal Representation",
          description:
            "Expert legal representation in trademark objection proceedings.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
        {
          icon: Clock,
          title: "Timely Response",
          description:
            "Efficient response preparation to meet trademark office deadlines.",
          bgColor: "bg-red-100",
          textColor: "text-red-600",
        },
      ],
    },
    services: {
      title: "Trademark Objection Services We Provide",
      items: [
        { name: "Objection Analysis", color: "text-red-600" },
        { name: "Response Preparation", color: "text-red-600" },
        { name: "Legal Representation", color: "text-red-600" },
        { name: "Evidence Collection", color: "text-red-600" },
        { name: "Hearing Support", color: "text-red-600" },
        { name: "Appeal Filing", color: "text-red-600" },
        { name: "Objection Consultation", color: "text-red-600" },
        { name: "Registration Support", color: "text-red-600" },
      ],
      description:
        "Our comprehensive trademark objection services help you overcome trademark office objections and secure your trademark registration. We provide expert legal representation throughout the objection process.",
    },
    formData: {
      defaultService: "trademark-objection",
      title: "Get Trademark Objection Help",
      subtitle:
        "Tell us about your trademark objection and we'll help you respond effectively.",
    },
  },

  designRegistration: {
    title: "Design Registration Legal Services",
    subtitle:
      "Expert legal guidance for industrial design registration and protection",
    heroGradient: "bg-gradient-to-r from-purple-600 to-indigo-600",
    mainTitle: "How We Can Help You with Design Registration",
    description:
      "Our experienced design law attorneys specialize in industrial design registration, design protection, and design infringement matters. We help businesses and designers protect their creative designs through comprehensive legal services.",
    steps: [
      {
        number: 1,
        title: "Design Assessment",
        description:
          "We'll evaluate your design and determine its registrability.",
      },
      {
        number: 2,
        title: "Registration Process",
        description:
          "Guide you through the complete design registration process.",
      },
      {
        number: 3,
        title: "Design Protection",
        description: "Ensure your design is properly protected and enforced.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Design Registration Services?",
      features: [
        {
          icon: Palette,
          title: "Design Law Expertise",
          description:
            "Deep understanding of design laws and registration procedures.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Shield,
          title: "Design Protection",
          description:
            "We protect your creative designs and prevent unauthorized use.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Gavel,
          title: "Design Litigation",
          description:
            "Expert handling of design infringement and enforcement matters.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
        {
          icon: Clock,
          title: "Timely Registration",
          description: "Efficient design registration and protection services.",
          bgColor: "bg-purple-100",
          textColor: "text-purple-600",
        },
      ],
    },
    services: {
      title: "Design Registration Services We Provide",
      items: [
        { name: "Design Registration", color: "text-purple-600" },
        { name: "Design Search", color: "text-purple-600" },
        { name: "Design Protection", color: "text-purple-600" },
        { name: "Design Infringement", color: "text-purple-600" },
        { name: "Design Consultation", color: "text-purple-600" },
        { name: "Design Strategy", color: "text-purple-600" },
        { name: "Design Enforcement", color: "text-purple-600" },
        { name: "Design Portfolio", color: "text-purple-600" },
      ],
      description:
        "Our comprehensive design registration services cover all aspects of industrial design protection. We provide expert legal guidance to protect your creative designs and prevent unauthorized use.",
    },
    formData: {
      defaultService: "design-registration",
      title: "Get Design Registration Help",
      subtitle:
        "Tell us about your design registration needs and we'll connect you with experienced design law attorneys.",
    },
  },

  internationalTrademark: {
    title: "International Trademark Legal Services",
    subtitle: "Expert legal guidance for global trademark protection",
    heroGradient: "bg-gradient-to-r from-emerald-600 to-teal-600",
    mainTitle: "How We Can Help You with International Trademark Protection",
    description:
      "Our experienced international IP attorneys specialize in global trademark registration, Madrid Protocol applications, and international trademark protection. We help businesses secure trademark protection across multiple jurisdictions worldwide.",
    steps: [
      {
        number: 1,
        title: "Global Strategy",
        description:
          "We'll develop a comprehensive international trademark strategy for your brand.",
      },
      {
        number: 2,
        title: "International Registration",
        description:
          "Guide you through international trademark registration procedures.",
      },
      {
        number: 3,
        title: "Global Protection",
        description:
          "Ensure your trademark is protected across all target markets.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our International Trademark Services?",
      features: [
        {
          icon: GlobeIcon,
          title: "Global IP Expertise",
          description:
            "Deep understanding of international trademark laws and procedures.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Shield,
          title: "Global Protection",
          description:
            "We protect your brand identity across multiple jurisdictions worldwide.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Gavel,
          title: "International Experience",
          description:
            "Extensive experience in international trademark registration and protection.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
        {
          icon: Clock,
          title: "Timely Registration",
          description:
            "Efficient international trademark registration and protection services.",
          bgColor: "bg-emerald-100",
          textColor: "text-emerald-600",
        },
      ],
    },
    services: {
      title: "International Trademark Services We Provide",
      items: [
        { name: "Madrid Protocol", color: "text-emerald-600" },
        { name: "Global Registration", color: "text-emerald-600" },
        { name: "International Search", color: "text-emerald-600" },
        { name: "Global Protection", color: "text-emerald-600" },
        { name: "International Consultation", color: "text-emerald-600" },
        { name: "Global Strategy", color: "text-emerald-600" },
        { name: "International Enforcement", color: "text-emerald-600" },
        { name: "Global Portfolio", color: "text-emerald-600" },
      ],
      description:
        "Our comprehensive international trademark services cover all aspects of global trademark protection. We provide expert legal guidance to secure your brand identity across multiple jurisdictions worldwide.",
    },
    formData: {
      defaultService: "international-trademark",
      title: "Get International Trademark Help",
      subtitle:
        "Tell us about your international trademark needs and we'll connect you with experienced global IP attorneys.",
    },
  },

  trademarkClassFinder: {
    title: "Trademark Class Finder Services",
    subtitle:
      "Expert assistance in finding the right trademark class for your goods and services",
    heroGradient: "bg-gradient-to-r from-amber-600 to-orange-600",
    mainTitle: "How We Can Help You Find the Right Trademark Class",
    description:
      "Our experienced trademark attorneys help you identify the correct trademark classes for your goods and services. We provide expert guidance to ensure your trademark application covers all relevant classes for comprehensive protection.",
    steps: [
      {
        number: 1,
        title: "Business Analysis",
        description:
          "We'll analyze your business activities and identify relevant trademark classes.",
      },
      {
        number: 2,
        title: "Class Identification",
        description:
          "Identify the correct trademark classes for your goods and services.",
      },
      {
        number: 3,
        title: "Application Support",
        description:
          "Support your trademark application with proper class selection.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our Trademark Class Finder Services?",
      features: [
        {
          icon: Search,
          title: "Class Expertise",
          description:
            "Deep understanding of trademark classification systems and procedures.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Shield,
          title: "Comprehensive Protection",
          description:
            "We ensure your trademark covers all relevant classes for maximum protection.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Gavel,
          title: "Expert Guidance",
          description:
            "Expert guidance in trademark class selection and application.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
        {
          icon: Clock,
          title: "Quick Identification",
          description:
            "Efficient trademark class identification and application support.",
          bgColor: "bg-amber-100",
          textColor: "text-amber-600",
        },
      ],
    },
    services: {
      title: "Trademark Class Finder Services We Provide",
      items: [
        { name: "Class Identification", color: "text-amber-600" },
        { name: "Business Analysis", color: "text-amber-600" },
        { name: "Application Support", color: "text-amber-600" },
        { name: "Class Consultation", color: "text-amber-600" },
        { name: "Multi-Class Filing", color: "text-amber-600" },
        { name: "Class Strategy", color: "text-amber-600" },
        { name: "Registration Support", color: "text-amber-600" },
        { name: "Protection Planning", color: "text-amber-600" },
      ],
      description:
        "Our comprehensive trademark class finder services help you identify the correct trademark classes for your goods and services. We provide expert guidance to ensure comprehensive trademark protection.",
    },
    formData: {
      defaultService: "trademark-class-finder",
      title: "Get Trademark Class Finder Help",
      subtitle:
        "Tell us about your business and we'll help you identify the right trademark classes.",
    },
  },

  gstLoginPortal: {
    title: "GST Login Portal Services",
    subtitle: "Expert assistance with GST portal access and compliance",
    heroGradient: "bg-gradient-to-r from-green-600 to-emerald-600",
    mainTitle: "How We Can Help You with GST Portal Access",
    description:
      "Our experienced GST consultants help businesses access and navigate the GST portal effectively. We provide assistance with GST login, portal navigation, return filing, and compliance management through the official GST portal.",
    steps: [
      {
        number: 1,
        title: "Portal Access",
        description:
          "We'll help you access the GST portal and set up your account.",
      },
      {
        number: 2,
        title: "Portal Navigation",
        description:
          "Guide you through GST portal features and functionalities.",
      },
      {
        number: 3,
        title: "Compliance Support",
        description:
          "Provide ongoing support for GST portal compliance and filing.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our GST Portal Services?",
      features: [
        {
          icon: Globe,
          title: "Portal Expertise",
          description:
            "Deep understanding of GST portal features and functionalities.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Shield,
          title: "Compliance Support",
          description:
            "We help ensure proper GST compliance through portal management.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Gavel,
          title: "Portal Navigation",
          description: "Expert guidance in GST portal navigation and usage.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
        {
          icon: Clock,
          title: "Timely Support",
          description:
            "Efficient GST portal support and compliance assistance.",
          bgColor: "bg-green-100",
          textColor: "text-green-600",
        },
      ],
    },
    services: {
      title: "GST Portal Services We Provide",
      items: [
        { name: "Portal Access", color: "text-green-600" },
        { name: "Login Support", color: "text-green-600" },
        { name: "Portal Navigation", color: "text-green-600" },
        { name: "Return Filing", color: "text-green-600" },
        { name: "Compliance Management", color: "text-green-600" },
        { name: "Portal Training", color: "text-green-600" },
        { name: "Technical Support", color: "text-green-600" },
        { name: "Portal Consultation", color: "text-green-600" },
      ],
      description:
        "Our comprehensive GST portal services help businesses effectively access and use the GST portal for compliance and filing. We provide expert guidance for all GST portal-related activities.",
    },
    formData: {
      defaultService: "gst-login-portal",
      title: "Get GST Portal Help",
      subtitle:
        "Tell us about your GST portal needs and we'll connect you with experienced GST consultants.",
    },
  },

  hsnCodeFinder: {
    title: "HSN Code Finder Services",
    subtitle:
      "Expert assistance in finding the correct HSN codes for your goods",
    heroGradient: "bg-gradient-to-r from-blue-600 to-cyan-600",
    mainTitle: "How We Can Help You Find the Right HSN Codes",
    description:
      "Our experienced GST consultants help businesses identify the correct HSN (Harmonized System of Nomenclature) codes for their goods and services. We provide expert guidance to ensure proper GST classification and compliance.",
    steps: [
      {
        number: 1,
        title: "Product Analysis",
        description:
          "We'll analyze your products and identify the correct HSN codes.",
      },
      {
        number: 2,
        title: "Code Identification",
        description:
          "Identify the appropriate HSN codes for your goods and services.",
      },
      {
        number: 3,
        title: "Compliance Support",
        description:
          "Support your GST compliance with proper HSN code classification.",
      },
    ],
    whyChooseUs: {
      title: "Why Choose Our HSN Code Finder Services?",
      features: [
        {
          icon: Search,
          title: "HSN Expertise",
          description:
            "Deep understanding of HSN classification system and GST codes.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Shield,
          title: "Compliance Protection",
          description:
            "We ensure proper HSN code classification for GST compliance.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Gavel,
          title: "Expert Guidance",
          description:
            "Expert guidance in HSN code identification and application.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
        {
          icon: Clock,
          title: "Quick Identification",
          description:
            "Efficient HSN code identification and classification support.",
          bgColor: "bg-blue-100",
          textColor: "text-blue-600",
        },
      ],
    },
    services: {
      title: "HSN Code Finder Services We Provide",
      items: [
        { name: "HSN Code Search", color: "text-blue-600" },
        { name: "Product Classification", color: "text-blue-600" },
        { name: "Code Identification", color: "text-blue-600" },
        { name: "GST Compliance", color: "text-blue-600" },
        { name: "Code Consultation", color: "text-blue-600" },
        { name: "Classification Support", color: "text-blue-600" },
        { name: "Compliance Guidance", color: "text-blue-600" },
        { name: "Code Verification", color: "text-blue-600" },
      ],
      description:
        "Our comprehensive HSN code finder services help businesses identify the correct HSN codes for their goods and services. We provide expert guidance to ensure proper GST classification and compliance.",
    },
    formData: {
      defaultService: "hsn-code-finder",
      title: "Get HSN Code Finder Help",
      subtitle:
        "Tell us about your products and we'll help you identify the correct HSN codes.",
    },
  },
};
