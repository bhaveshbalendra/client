import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { EMAILJS_CONFIG, isEmailJSConfigured } from "@/config/emailjs";
import { toast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import React from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

// Schema for form validation - email optional, phone mandatory
const formSchema = z.object({
  fullName: z.string().min(2, {
    message: "Full name must be at least 2 characters.",
  }),
  email: z
    .string()
    .email({
      message: "Please enter a valid email address.",
    })
    .optional()
    .or(z.literal("")),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 characters.",
  }),
  company: z.string().optional(),
  service: z.string({
    required_error: "Please select a service.",
  }),
  message: z.string().optional(),
});

// Complete list of all services
const services = [
  // Business Incorporation Services
  {
    id: "private-limited-company",
    label: "Private Limited Company Registration",
  },
  {
    id: "llp-registration",
    label: "Limited Liability Partnership Registration",
  },
  { id: "one-person-company", label: "One Person Company Registration" },
  { id: "sole-proprietorship", label: "Sole Proprietorship Registration" },
  { id: "partnership-firm", label: "Partnership Firm Registration" },
  { id: "section-8-company", label: "Section 8 Company Registration" },
  { id: "nidhi-company", label: "Nidhi Company Registration" },
  { id: "producer-company", label: "Producer Company Registration" },
  { id: "ngo-registration", label: "NGO Registration" },
  { id: "startup-india-registration", label: "Startup India Registration" },

  // Government Registrations
  { id: "gst-registration", label: "GST Registration" },
  { id: "gst-filing", label: "GST Filing" },
  { id: "import-export-code", label: "Import Export Code Registration" },
  { id: "hsn-code-finder", label: "HSN Code Finder" },
  { id: "gst-login-portal", label: "GST Login Portal" },

  // Compliance Services
  { id: "company-annual-filing", label: "Company Annual Filing" },
  { id: "roc-compliance", label: "ROC Compliance" },
  { id: "annual-compliance", label: "Annual Compliance" },
  { id: "financial-compliance", label: "Financial Compliance" },
  { id: "hr-payroll-compliance", label: "HR & Payroll Compliance" },
  { id: "hr-policies", label: "HR Policies" },
  { id: "tds-filing", label: "TDS Filing" },

  // Taxation Services
  { id: "income-tax-filing", label: "Income Tax Return Filing" },
  { id: "tax-filing-services", label: "Tax Filing Services" },
  { id: "tax-planning", label: "Tax Planning" },

  // Intellectual Property
  { id: "trademark-registration", label: "Trademark Registration" },
  { id: "trademark-search", label: "Trademark Search" },
  { id: "trademark-objection", label: "Trademark Objection" },
  { id: "trademark-copyright", label: "Trademark & Copyright" },
  { id: "trademark-class-finder", label: "Trademark Class Finder" },
  { id: "international-trademark", label: "International Trademark" },
  { id: "copyright-registration", label: "Copyright Registration" },
  { id: "patent-filing", label: "Patent Filing" },
  { id: "design-registration", label: "Design Registration" },
  { id: "ipr-services", label: "IPR Services" },

  // Legal Documents
  { id: "legal-documentation", label: "Legal Documentation" },
  { id: "legal-documents", label: "Legal Documents" },
  { id: "legal-notice", label: "Legal Notice" },
  { id: "nda-agreement", label: "Non-Disclosure Agreement" },
  { id: "founders-agreement", label: "Founders Agreement" },
  { id: "shareholders-agreement", label: "Shareholders Agreement" },
  { id: "service-level-agreement", label: "Service Level Agreement" },
  { id: "mou-agreement", label: "MOU Agreement" },
  { id: "pitch-deck", label: "Business Pitch Deck" },

  // Advisory Services
  { id: "business-advisory", label: "Business Advisory" },
  { id: "legal-consultation", label: "Legal Consultation" },
  { id: "legal-retainer", label: "Legal Retainer Plans" },
  { id: "fundraising", label: "Fundraising Support" },

  // Specialized Services
  { id: "litigation", label: "Litigation Support" },
  { id: "arbitration", label: "Arbitration" },
  { id: "supreme-court", label: "Supreme Court" },
  { id: "armed-forces-tribunal", label: "Armed Forces Tribunal" },
  { id: "customs-excise", label: "Customs & Excise" },
  { id: "international-law", label: "International Law" },
  { id: "immigration", label: "Immigration" },

  // Banking & Finance
  { id: "banking-finance", label: "Banking & Finance" },
  { id: "insurance", label: "Insurance" },

  // Corporate Services
  { id: "corporate", label: "Corporate Services" },
  { id: "business-contracts", label: "Business Contracts" },
  { id: "company-registration", label: "Company Registration" },

  // Individual Services
  { id: "divorce", label: "Divorce" },
  { id: "family-dispute", label: "Family Dispute" },
  { id: "child-custody", label: "Child Custody" },
  { id: "muslim-law", label: "Muslim Law" },
  { id: "medical-negligence", label: "Medical Negligence" },
  { id: "motor-accident", label: "Motor Accident" },
  { id: "criminal", label: "Criminal" },
  { id: "property", label: "Property" },
  { id: "landlord-tenant", label: "Landlord / Tenant" },
  { id: "cyber-crime", label: "Cyber Crime" },
  { id: "wills-trusts", label: "Wills / Trusts" },
  { id: "labour-service", label: "Labour & Service" },
  { id: "documentation", label: "Documentation" },
  { id: "consumer-court", label: "Consumer Court" },
  { id: "civil", label: "Civil" },
  { id: "cheque-bounce", label: "Cheque Bounce" },
  { id: "recovery", label: "Recovery" },

  // Find a Lawyer
  { id: "find-lawyer", label: "Find a Lawyer" },
  { id: "find-professional", label: "Find a Professional" },
];

interface LeadCaptureFormProps {
  defaultService?: string;
  variant?: "sidebar" | "inline" | "popup";
  className?: string;
  title?: string;
  subtitle?: string;
  onSubmitSuccess?: () => void;
}

const LeadCaptureForm: React.FC<LeadCaptureFormProps> = ({
  defaultService,
  variant = "inline",
  className = "",
  title = "Get a Free Consultation",
  subtitle = "Fill out this form, and our legal experts will get back to you within 24 hours.",
  onSubmitSuccess,
}) => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Form initialization
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      service: defaultService || "",
      message: "",
    },
  });

  // Form submission handler with EmailJS
  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      // Check if EmailJS is properly configured
      if (!isEmailJSConfigured()) {
        throw new Error(
          "EmailJS is not properly configured. Please check your environment variables."
        );
      }

      // Prepare email template parameters
      const templateParams = {
        name: values.fullName,
        email: values.email || "Not provided",
        phone: values.phone,
        company: values.company || "Not provided",
        service: values.service,
        message: values.message || "No additional message",
        to_name: "Lawxygen Team",
      };

      // Send email using EmailJS
      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      console.log("Email sent successfully:", response);

      toast({
        title: "Consultation Request Submitted!",
        description:
          "Thank you for reaching out. Our legal expert will contact you within 24 hours.",
      });

      form.reset();
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (error) {
      console.error("EmailJS error:", error);
      toast({
        title: "Submission failed",
        description:
          "There was a problem submitting your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  // Determine form styling based on variant
  const formStyles = {
    sidebar: "bg-indigo-50 p-5 rounded-lg border border-indigo-100 shadow-sm",
    inline: "bg-white p-6 rounded-xl border border-slate-200 shadow-md",
    popup: "bg-white p-6 rounded-xl border border-slate-200 shadow-lg",
  };

  return (
    <div className={`${formStyles[variant]} ${className}`}>
      <h3 className="text-xl font-bold text-indigo-800 mb-2">{title}</h3>
      <p className="text-slate-600 mb-6">{subtitle}</p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name*</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input
                    placeholder="john@example.com"
                    type="email"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Optional</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number*</FormLabel>
                  <FormControl>
                    <Input placeholder="+91 98765 43210" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="company"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name</FormLabel>
                  <FormControl>
                    <Input placeholder="ABC Corp" {...field} />
                  </FormControl>
                  <FormDescription>Optional</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="service"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Service Interested In*</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a service" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-60">
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Message</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Tell us about your specific requirements..."
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>Optional</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Get Free Consultation"}
            {!isSubmitting && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>

          <p className="text-xs text-slate-500 text-center pt-2">
            By submitting, you agree to our
            <a href="/privacy" className="text-indigo-600 hover:underline">
              {" "}
              Privacy Policy
            </a>
          </p>
        </form>
      </Form>
    </div>
  );
};

export default LeadCaptureForm;
