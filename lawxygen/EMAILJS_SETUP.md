# EmailJS Setup Guide

This guide will help you set up EmailJS for the Lawxygen forms using environment variables for better security.

## Step 1: Create EmailJS Account

1. Go to [EmailJS](https://www.emailjs.com/) and create a free account
2. Verify your email address

## Step 2: Create Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the authentication steps
5. Note down your **Service ID**

## Step 3: Create Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Design your email template with these variables:

   - `{{from_name}}` - Customer's full name
   - `{{from_email}}` - Customer's email (optional)
   - `{{from_phone}}` - Customer's phone number
   - `{{company}}` - Company name (optional)
   - `{{service}}` - Selected service
   - `{{message}}` - Additional message (optional)
   - `{{to_name}}` - Recipient name

4. Save the template and note down your **Template ID**

## Step 4: Get Public Key

1. Go to "Account" → "API Keys"
2. Copy your **Public Key**

## Step 5: Configure Environment Variables

### Option A: Using .env file (Recommended)

1. Copy the `.env.example` file to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and replace the placeholder values:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_actual_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_actual_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_actual_public_key
   ```

### Example:

```env
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_xyz789
VITE_EMAILJS_PUBLIC_KEY=public_key_def456
```

## Step 6: Restart Development Server

After updating the environment variables, restart your development server:

```bash
npm run dev
```

## Example Email Template

Here's a sample email template you can use:

**Subject:** New Consultation Request from {{from_name}}

**Body:**

```
Hello Lawxygen Team,

You have received a new consultation request:

**Customer Details:**
- Name: {{from_name}}
- Email: {{from_email}}
- Phone: {{from_phone}}
- Company: {{company}}

**Service Requested:**
{{service}}

**Additional Message:**
{{message}}

Please contact the customer within 24 hours.

Best regards,
Lawxygen System
```

## Testing

1. Fill out the forms on your website
2. Check your email inbox for the test emails
3. Verify all form data is being sent correctly

## Troubleshooting

- **"EmailJS is not properly configured"**: Check your `.env` file and ensure all variables are set correctly
- **"Service not found"**: Double-check your Service ID
- **"Template not found"**: Double-check your Template ID
- **"Invalid public key"**: Double-check your Public Key
- **"Email not sending"**: Check your email service configuration

## Security Best Practices

- ✅ **Environment variables**: Use `.env` file for credentials
- ✅ **Git ignore**: Ensure `.env` is in your `.gitignore` file
- ✅ **Validation**: The app validates EmailJS configuration before sending
- ✅ **Error handling**: Proper error messages for misconfiguration

## Environment Variables Reference

| Variable                   | Description              | Required |
| -------------------------- | ------------------------ | -------- |
| `VITE_EMAILJS_SERVICE_ID`  | Your EmailJS service ID  | Yes      |
| `VITE_EMAILJS_TEMPLATE_ID` | Your EmailJS template ID | Yes      |
| `VITE_EMAILJS_PUBLIC_KEY`  | Your EmailJS public key  | Yes      |

## Production Deployment

For production deployment:

1. Set environment variables in your hosting platform (Vercel, Netlify, etc.)
2. Never commit `.env` files to version control
3. Use different EmailJS credentials for production vs development
4. Consider rate limiting for form submissions

## Development vs Production

- **Development**: Use `.env` file locally
- **Production**: Set environment variables in your hosting platform
- **Testing**: Use test EmailJS account for development
