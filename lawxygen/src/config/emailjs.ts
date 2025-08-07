// EmailJS Configuration
// Uses environment variables for security

export interface EmailJSTemplateParams {
  from_name: string;
  from_email: string;
  from_phone: string;
  company?: string;
  service?: string;
  message?: string;
  to_name: string;
}

export const EMAILJS_CONFIG = {
  SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
  TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
  PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY",
};

// Template parameters for different form types
export const EMAILJS_TEMPLATES = {
  LEAD_CAPTURE: {
    serviceId: EMAILJS_CONFIG.SERVICE_ID,
    templateId: EMAILJS_CONFIG.TEMPLATE_ID,
    publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
  },
  CONTACT_FORM: {
    serviceId: EMAILJS_CONFIG.SERVICE_ID,
    templateId: EMAILJS_CONFIG.TEMPLATE_ID,
    publicKey: EMAILJS_CONFIG.PUBLIC_KEY,
  },
};

// Helper function to send emails
export const sendEmail = async (
  templateParams: Record<string, unknown>,
  templateType: "LEAD_CAPTURE" | "CONTACT_FORM" = "LEAD_CAPTURE"
) => {
  const { serviceId, templateId, publicKey } = EMAILJS_TEMPLATES[templateType];

  const emailjs = await import("@emailjs/browser");
  return emailjs.default.send(serviceId, templateId, templateParams, publicKey);
};

// Validation function to check if EmailJS is properly configured
export const isEmailJSConfigured = () => {
  return (
    EMAILJS_CONFIG.SERVICE_ID !== "YOUR_SERVICE_ID" &&
    EMAILJS_CONFIG.TEMPLATE_ID !== "YOUR_TEMPLATE_ID" &&
    EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_PUBLIC_KEY"
  );
};
