// Strings written by app.js at run time, so the build cannot find them in the pages.
import {T} from './i18n.mjs';
T('Passer en mode clair', 'Switch to light mode');
T('Fermer le menu', 'Close the menu');
T('Trop de demandes rapprochées. Réessayez dans quelques minutes.', 'Too many requests in a short time. Try again in a few minutes.');
T('Votre demande n’a pas pu être enregistrée. Réessayez ou écrivez-moi par e-mail.', 'Your request could not be saved. Try again or write to me by e-mail.');
T('Votre référence :', 'Your reference:');
T('Indiquez-la en motif de paiement.', 'Quote it as the payment note.');
T('Montant à payer :', 'Amount to pay:');
T('Envoi en cours…', 'Sending…');
T('Choisissez un besoin pour continuer.', 'Choose a need to continue.');
T('Votre choix :', 'Your choice:');
T('à partir de', 'from');
T('automatisation', 'automation');
T('automatisations', 'automations');
T('Modèle seul', 'Template only');
T('Clé en main', 'Turnkey');
T('Guide PDF', 'PDF guide');

const shorts = [['Relance des factures impayées','Unpaid invoice reminders'],['Demandes du site vers votre CRM','Website enquiries into your CRM'],['Rappels de rendez-vous','Appointment reminders'],['Accueil des nouveaux clients','New client onboarding'],['Devis PDF depuis un formulaire','PDF quotes from a form'],['Publications rédigées par IA','AI-written social posts'],['Réponses e-mail préparées par IA','AI-drafted e-mail replies'],['Collecte et réponses aux avis Google','Google review requests and replies']];
for (const [fr, en] of shorts) T(fr, en);
