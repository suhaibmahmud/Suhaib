# Portfolio

A single-page Next.js portfolio, combining computer vision and AI engineering work with CRM, workflow automation, and web systems work.

## Run locally

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```powershell
npm run build
npm run start
```

Project details, employment history and skills are in src/app/profile.ts. Edit cv.html and print to PDF at A4 size with browser headers and footers turned off. Save the result over the existing CV in public/ so the download stays current.

## Contact form on Vercel

The browser opens a new tab and sends a regular HTML form POST to [FormSubmit](https://formsubmit.co/documentation). The recipient in src/app/contact.ts is also the public contact address. The visitor's email becomes the reply address and the inquiry type sets the subject.

1. Deploy the portfolio on Vercel. The contact form needs no environment variables.
2. Submit a test inquiry on the production domain. Open the activation email in the portfolio Gmail inbox and confirm the form. Check Spam if needed.
3. Send another test from the same domain and verify receipt and the Reply address.

FormSubmit processes the name, email, subject and message. The new tab displays the provider response, including any CAPTCHA or activation instructions. The original tab retains the draft. Keep the default CAPTCHA enabled. Use the production domain when testing activation.
