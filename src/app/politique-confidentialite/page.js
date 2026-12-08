// src/app/politique-confidentialite/page.js
import { EMAIL } from "@/config/contact";

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="max-w-4xl mx-auto py-16 md:py-24 px-6 text-graywarm leading-relaxed">
      <h1 className="text-3xl md:text-4xl font-bold text-primary mb-10">
        Politique de Confidentialité
      </h1>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">1. Collecte des données</h2>
          <p>
            Les données personnelles collectées sur ce site via le formulaire de contact et via le formulaire de demande de carte cadeau sont uniquement destinées à la gestion de vos demandes (rendez-vous, informations, carte cadeau) et à la communication avec Hilary Farid. Elles ne sont ni vendues ni utilisées à d'autres fins.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">2. Formulaire de demande de carte cadeau</h2>
          <p>
            Pour préparer et envoyer une carte cadeau, le formulaire recueille : le nom, le prénom, le téléphone et l'adresse e-mail de la personne qui offre ; le nom et le prénom de la personne qui reçoit la carte (et son adresse e-mail uniquement si vous demandez à Hilary de lui envoyer la carte directement) ; et, en option, un message de dédicace et une date d'envoi souhaitée. Aucune coordonnée bancaire n'est demandée sur le site : le règlement se fait par virement ou en espèces au cabinet.
          </p>
          <p className="mt-4">
            Ces informations servent uniquement à préparer, encaisser et envoyer la carte cadeau, et à vous répondre. Si vous indiquez les coordonnées d'une autre personne, vous confirmez que vous êtes en droit de les communiquer pour l'envoi de ce cadeau.
          </p>
          <p className="mt-4">
            Votre demande est conservée pendant la durée de validité de la carte cadeau (12 mois). Les justificatifs de paiement sont conservés 10 ans, au titre des obligations comptables. Si votre demande n'aboutit pas à l'achat d'une carte, elle est supprimée au plus tard 3 ans après le dernier contact.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">3. Utilisation des cookies</h2>
          <p>
            Ce site utilise des cookies (Google Analytics, GTM) afin d'analyser l'audience et d'améliorer l'expérience utilisateur. Vous pouvez vous opposer à l'enregistrement de ces cookies via les paramètres de votre navigateur.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">4. Prestataires techniques</h2>
          <p>
            Les messages envoyés via les formulaires du site sont transmis par e-mail grâce au service FormSubmit (formsubmit.co), puis lus par Hilary Farid dans sa messagerie. Le site utilise aussi Google Analytics et Google Tag Manager (voir la section sur les cookies).
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">5. Vos droits</h2>
          <p>
            Conformément à la loi « Informatique et Libertés » et au RGPD, vous bénéficiez d’un droit d’accès, de rectification et de suppression des données vous concernant.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-primary mb-4">6. Contact</h2>
          <p>
            Pour toute question concernant vos données, vous pouvez nous contacter par email à : <br />
            <a href={`mailto:${EMAIL}`} className="font-medium">{EMAIL}</a>
          </p>
        </section>
      </div>
    </main>
  );
}
