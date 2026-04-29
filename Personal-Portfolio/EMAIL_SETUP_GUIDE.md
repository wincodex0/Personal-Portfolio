# Email Setup Guide for Contact Form

Your contact form is configured to send emails to your Gmail using **Formspree** (a free service).

## Setup Steps:

### 1. Sign up for Formspree (Free)
1. Go to https://formspree.io/
2. Click "Get Started" or "Sign Up"
3. Sign up with your Gmail account (or any email)

### 2. Create a New Form
1. After logging in, click "New Form" or "+"
2. Give it a name like "Portfolio Contact Form"
3. Enter your Gmail address where you want to receive messages
4. Click "Create Form"

### 3. Get Your Form ID
1. After creating the form, you'll see a form endpoint like:
   ```
   https://formspree.io/f/xyzabc123
   ```
2. Copy the part after `/f/` (e.g., `xyzabc123`)

### 4. Update Your HTML
1. Open `index.html`
2. Find this line (around line 139):
   ```html
   <form id="contact-form" class="contact-form" action="https://formspree.io/f/xzdagkpe" method="POST" novalidate>
   ```
3. Replace `xzdagkpe` with your actual form ID from step 3
4. Example:
   ```html
   <form id="contact-form" class="contact-form" action="https://formspree.io/f/xyzabc123" method="POST" novalidate>
   ```

### 5. Test Your Form
1. Save the file
2. Open your website
3. Fill out the contact form and submit
4. Check your Gmail inbox - you should receive the message!

## Features Included:

✅ Messages sent directly to your Gmail
✅ Email subject: "New Contact Form Submission from Portfolio"
✅ Includes sender's name, email, and message
✅ Form validation before sending
✅ Success/error messages
✅ Loading animation during submission

## Formspree Free Plan Limits:

- 50 submissions per month (free)
- Unlimited forms
- Email notifications
- Spam filtering included

If you need more submissions, you can upgrade to a paid plan later.

## Alternative: EmailJS (Another Free Option)

If you prefer EmailJS instead:
1. Go to https://www.emailjs.com/
2. Sign up and create a service
3. Get your service ID, template ID, and public key
4. Let me know and I'll update the code to use EmailJS

## Troubleshooting:

**Form not sending?**
- Make sure you replaced `YOUR_FORM_ID` with your actual Formspree form ID
- Check that you're connected to the internet
- Verify your Formspree account is active

**Not receiving emails?**
- Check your spam/junk folder
- Verify the email address in your Formspree dashboard
- Make sure the form ID is correct

---

**Need help?** Let me know and I can assist with the setup!
