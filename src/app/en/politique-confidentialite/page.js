// src/app/en/politique-confidentialite/page.js
import { EMAIL } from "@/config/contact";

export default function PolitiqueConfidentialiteEnPage() {
  return (
    <main className="max-w-4xl mx-auto py-16 md:py-24 px-6 text-graywarm leading-relaxed">
      <h1 className="text-3xl md:text-4xl font-bold text-primary mb-10">
        Privacy Policy
      </h1>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">1. Data Collection</h2>
          <p>
            Personal data collected on this site via the contact form and via the gift card request form is used solely to manage your requests (appointments, information, gift card) and to communicate with Hilary Farid. It is neither sold nor used for any other purpose.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">2. Gift Card Request Form</h2>
          <p>
            To prepare and send a gift card, the form collects: the last name, first name, phone number and email address of the person giving the gift; the last name and first name of the person receiving the card (and their email address only if you ask Hilary to send the card to them directly); and, optionally, a personal message and a preferred sending date. No bank details are requested on the site: payment is made by bank transfer or in cash at the practice.
          </p>
          <p className="mt-4">
            This information is used solely to prepare, collect payment for and send the gift card, and to reply to you. If you provide another person's details, you confirm that you are entitled to share them for the purpose of sending this gift.
          </p>
          <p className="mt-4">
            Your request is kept for the validity period of the gift card (12 months). Payment records are kept for 10 years, in line with accounting obligations. If your request does not lead to the purchase of a card, it is deleted no later than 3 years after the last contact.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">3. Use of Cookies</h2>
          <p>
            This site uses cookies (Google Analytics, GTM) to analyse traffic and improve the user experience. You can disable these cookies in your browser settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">4. Technical Service Providers</h2>
          <p>
            Messages sent via the site's forms are forwarded by email through the FormSubmit service (formsubmit.co), then read by Hilary Farid in her mailbox. The site also uses Google Analytics and Google Tag Manager (see the section on cookies).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">5. Your Rights</h2>
          <p>
            In accordance with the French "Informatique et Libertés" law and the GDPR, you have the right to access, rectify and delete data concerning you.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">6. Contact</h2>
          <p>
            For any questions regarding your data, you can contact us by email at: <br />
            <a href={`mailto:${EMAIL}`} className="font-medium">{EMAIL}</a>
          </p>
        </section>
      </div>
    </main>
  );
}
