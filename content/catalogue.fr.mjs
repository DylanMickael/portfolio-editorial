// Automation templates (French source). Structure mirrored in catalogue.en.mjs and catalogue.mg.mjs.
export default [
 {
  "slug": "clients-google-maps",
  "name": "Trouver des clients sur Google Maps, qualifiés par l’IA",
  "short": "Trouver des clients sur Google Maps",
  "problem": "Chercher des entreprises à démarcher vous prend des heures, une fiche après l’autre.",
  "result": "Une liste d’entreprises qualifiées arrive dans votre Google Sheet, avec une accroche prête à relire.",
  "detail": "Vous décrivez votre cible, la ville et votre offre dans un formulaire. Le flux interroge Google Maps par l’API officielle, écarte les entreprises déjà dans votre fichier et lit la page d’accueil de chaque site pour trouver un e-mail public. L’IA donne un score de 1 à 5, explique pourquoi et propose une accroche de deux phrases. Un e-mail vous résume les cinq plus prometteuses. Rien n’est envoyé aux prospects sans vous.",
  "tools": [
   "n8n",
   "Google Places API (votre clé)",
   "Google Sheets",
   "OpenAI",
   "SMTP"
  ],
  "needs": "Une clé Google Places API : Google offre un quota mensuel gratuit, puis facture à l’usage.",
  "flow": [
   "Formulaire : activité ciblée, ville, votre offre",
   "Recherche sur Google Maps par l’API officielle (jusqu’à 60 résultats)",
   "Filtre des établissements ouverts",
   "Écart des entreprises déjà dans votre fichier",
   "Lecture du site : e-mail public et extrait",
   "Score, raison et accroche par l’IA",
   "Ajout à la feuille Prospects",
   "Récapitulatif par e-mail des cinq meilleurs"
  ],
  "extras": [],
  "who": "Prestataires B2B : agences, freelances, consultants et fournisseurs qui démarchent des entreprises locales.",
  "faq": [
   [
    "Est-ce du scraping ?",
    "Non. Le flux utilise l’API officielle Google Places, avec votre propre clé."
   ],
   [
    "Combien coûte l’usage ?",
    "Google offre un quota mensuel gratuit, puis facture à l’usage. L’IA coûte quelques centimes par recherche avec gpt-4o-mini."
   ],
   [
    "Les messages partent-ils tout seuls ?",
    "Non. Le flux prépare une accroche ; vous relisez et contactez vous-même."
   ],
   [
    "Puis-je cibler plusieurs villes ?",
    "Oui, une recherche par ville. Les entreprises déjà trouvées sont écartées."
   ],
   [
    "Et les données personnelles ?",
    "Le flux ne garde que des informations publiques d’entreprises. Respectez les règles de prospection de votre pays et proposez toujours de ne plus être contacté."
   ]
  ]
 },
 {
  "slug": "relance-factures",
  "name": "Relance automatique des factures impayées",
  "short": "Relance des factures impayées",
  "problem": "Vous relancez vos clients à la main, et certaines factures dorment.",
  "result": "Chaque facture en retard déclenche une relance polie, puis une alerte pour vous.",
  "detail": "Chaque matin à 9 h, le flux lit votre feuille Factures et envoie le message adapté au retard : un rappel poli à J+3, puis des relances plus fermes à J+10 et J+20. Les textes sont modifiables.",
  "tools": [
   "n8n",
   "Google Sheets",
   "SMTP",
   "Telegram (facultatif)"
  ],
  "needs": "Un compte SMTP suffit pour l’envoi, Gmail n’est pas obligatoire.",
  "flow": [
   "Déclencheur quotidien à 9 h",
   "Lecture de la feuille Factures",
   "Calcul du niveau de relance selon l’échéance",
   "Envoi de l’e-mail adapté",
   "Mise à jour du statut dans la feuille"
  ],
  "extras": [],
  "who": "Indépendants et PME qui facturent à crédit.",
  "faq": [
   [
    "Comment arrêter les relances ?",
    "Passez le statut à « Payé » dans la feuille : le flux ignore alors la facture."
   ],
   [
    "Combien de niveaux de relance y a-t-il ?",
    "Trois, à J+3, J+10 et J+20, avec des textes que vous modifiez."
   ],
   [
    "Le flux lit-il mon compte bancaire ?",
    "Non. Vous saisissez le statut « Payé » à la main dans la feuille."
   ],
   [
    "Une facture peut-elle être relancée deux fois au même niveau ?",
    "Non, chaque niveau n’est envoyé qu’une fois par facture."
   ],
   [
    "Faut-il un compte Gmail ?",
    "Non, un compte SMTP suffit."
   ]
  ]
 },
 {
  "slug": "prospects-crm",
  "name": "Demandes du site vers votre CRM, avec alerte",
  "short": "Demandes du site vers votre CRM",
  "problem": "Les demandes du site se perdent dans une boîte mail.",
  "result": "Chaque demande arrive dans votre CRM et vous êtes prévenu tout de suite.",
  "detail": "Le formulaire de votre site envoie la demande au flux. Il nettoie les champs, écarte les doublons d’après l’e-mail, ajoute la ligne à votre CRM Google Sheets et vous alerte par e-mail et Telegram. Le prospect reçoit un accusé de réception.",
  "tools": [
   "n8n",
   "Google Sheets",
   "SMTP",
   "Telegram (facultatif)"
  ],
  "needs": "Le formulaire du site doit pouvoir envoyer un POST JSON.",
  "flow": [
   "Le formulaire du site envoie un webhook",
   "Nettoyage des champs",
   "Lecture du CRM",
   "Dédoublonnage sur l’e-mail",
   "Ajout au CRM",
   "Alerte par e-mail et Telegram",
   "Accusé de réception au prospect"
  ],
  "extras": [],
  "who": "Sites vitrines et prestataires qui reçoivent des demandes par formulaire.",
  "faq": [
   [
    "Quel formulaire est compatible ?",
    "Tout formulaire capable d’envoyer un POST JSON à l’adresse du flux."
   ],
   [
    "Y a-t-il un anti-spam ?",
    "Non. Il est à prévoir côté site, avant l’envoi au flux."
   ],
   [
    "Comment les doublons sont-ils détectés ?",
    "Sur l’adresse e-mail."
   ],
   [
    "Puis-je ajouter des champs ?",
    "Oui, dans les nœuds de nettoyage et d’ajout au CRM."
   ],
   [
    "Faut-il Telegram ?",
    "Non, il est facultatif : l’alerte par e-mail suffit."
   ]
  ]
 },
 {
  "slug": "rendez-vous-rappels",
  "name": "Rendez-vous et rappels dans Google Agenda",
  "short": "Rappels de rendez-vous",
  "problem": "Des rendez-vous oubliés et des échanges pour fixer une date.",
  "result": "Le client réserve, l’événement s’ajoute à Google Agenda, les rappels partent seuls.",
  "detail": "Le flux consulte votre Google Agenda toutes les 30 minutes. Le client reçoit un e-mail 24 h avant, un message 2 h avant (Telegram, prêt pour un SMS), puis un e-mail de suivi après le rendez-vous.",
  "tools": [
   "n8n",
   "Google Agenda",
   "SMTP",
   "Telegram"
  ],
  "needs": "Le client doit être invité comme participant à l’événement Google Agenda.",
  "flow": [
   "Exécution toutes les 30 minutes",
   "Lecture des rendez-vous à venir",
   "E-mail de rappel 24 h avant",
   "Message 2 h avant (Telegram, prêt pour un SMS)",
   "Lecture des rendez-vous passés",
   "E-mail de suivi après le rendez-vous"
  ],
  "extras": [],
  "who": "Consultants, coachs, cabinets et salons sur rendez-vous.",
  "faq": [
   [
    "Le client doit-il être invité à l’événement ?",
    "Oui, comme participant de l’événement Google Agenda."
   ],
   [
    "Peut-on envoyer des SMS ?",
    "Oui : remplacez le nœud Telegram par celui de votre fournisseur de SMS."
   ],
   [
    "Le flux détecte-t-il les absences ?",
    "Non. Le suivi part après tout rendez-vous passé."
   ],
   [
    "À quelle fréquence le flux tourne-t-il ?",
    "Toutes les 30 minutes ; vous pouvez la modifier."
   ],
   [
    "Quel agenda est pris en charge ?",
    "Google Agenda."
   ]
  ]
 },
 {
  "slug": "onboarding-client",
  "name": "Accueil automatisé des nouveaux clients",
  "short": "Accueil des nouveaux clients",
  "problem": "Chaque nouveau client demande les mêmes documents et les mêmes étapes.",
  "result": "Un formulaire crée le dossier Drive du client et prévient toute l’équipe.",
  "detail": "Un formulaire crée le dossier du client dans Drive avec trois sous-dossiers (contrat, livrables, factures), copie votre modèle de contrat à son nom, ajoute une ligne au CRM Sheets, envoie l’e-mail de bienvenue avec la checklist et vous prévient sur Telegram.",
  "tools": [
   "n8n",
   "Google Drive, Docs et Sheets",
   "Gmail",
   "Telegram"
  ],
  "needs": "Un compte Google gratuit suffit.",
  "flow": [
   "Remplissage du formulaire par le client ou par vous",
   "Création du dossier client dans Drive",
   "Création de trois sous-dossiers : contrat, livrables, factures",
   "Copie du modèle de contrat au nom du client",
   "Ajout d’une ligne au CRM Sheets",
   "E-mail de bienvenue avec checklist",
   "Avis Telegram à vous"
  ],
  "extras": [
   "un modèle de checklist d’accueil"
  ],
  "who": "Freelances, agences et formateurs qui accueillent plusieurs clients par mois.",
  "faq": [
   [
    "Faut-il un compte Google payant ?",
    "Non, un compte Google gratuit suffit."
   ],
   [
    "Puis-je changer les sous-dossiers ?",
    "Oui, en dupliquant ou en renommant les nœuds de sous-dossier."
   ],
   [
    "Le contrat est-il signé automatiquement ?",
    "Non. Le flux crée une copie personnalisée que vous envoyez à la signature."
   ],
   [
    "Où le flux est-il hébergé ?",
    "Sur votre propre n8n. Aucune donnée ne passe par mes serveurs."
   ],
   [
    "Puis-je recevoir l’avis par e-mail plutôt que sur Telegram ?",
    "Oui, remplacez le nœud Telegram par un nœud E-mail."
   ]
  ]
 },
 {
  "slug": "devis-pdf",
  "name": "Devis PDF généré depuis un formulaire",
  "short": "Devis PDF depuis un formulaire",
  "problem": "Un devis prend une heure à mettre en page.",
  "result": "Vous remplissez un formulaire, le devis PDF à votre image est prêt et envoyé.",
  "detail": "Vous saisissez le client et les lignes de prestation. Le flux calcule les totaux HT et TTC, génère le devis en HTML, le convertit en PDF avec Gotenberg, l’envoie au client avec une copie cachée pour vous et l’enregistre dans Google Sheets.",
  "tools": [
   "n8n",
   "Gotenberg (Docker)",
   "Gmail",
   "Google Sheets"
  ],
  "needs": "Gotenberg tourne sur Docker ; le guide en explique l’installation.",
  "flow": [
   "Remplissage du formulaire : client, lignes, TVA",
   "Découpe des lignes",
   "Calcul du total HT et TTC",
   "Génération du devis en HTML",
   "Conversion en PDF par Gotenberg",
   "Envoi au client avec copie à vous",
   "Enregistrement dans Sheets"
  ],
  "extras": [
   "un modèle HTML modifiable"
  ],
  "who": "Freelances, artisans et petites agences qui émettent des devis fréquents.",
  "faq": [
   [
    "Pourquoi Gotenberg ?",
    "C’est un convertisseur libre de HTML vers PDF, simple à héberger, qui évite un nœud communautaire."
   ],
   [
    "Puis-je personnaliser la mise en page ?",
    "Oui, le devis est un modèle HTML que vous modifiez."
   ],
   [
    "Le devis est-il conforme légalement ?",
    "Ajoutez vos mentions obligatoires au modèle et faites-les valider."
   ],
   [
    "Combien de lignes un devis peut-il contenir ?",
    "Il n’y a pas de limite pratique."
   ],
   [
    "Le flux fonctionne-t-il sans Gmail ?",
    "Oui, remplacez le nœud Gmail par un nœud SMTP."
   ]
  ]
 },
 {
  "slug": "publication-reseaux",
  "name": "Publications sur vos réseaux, rédigées par IA",
  "short": "Publications rédigées par IA",
  "problem": "Publier partout prend du temps et l’inspiration manque.",
  "result": "Vous listez vos sujets dans Google Sheets, l’IA rédige, les réseaux publient.",
  "detail": "Chaque jour, le flux prend la prochaine ligne « à publier » de votre Google Sheets. L’IA rédige une variante LinkedIn et une variante Facebook, que vous recevez sur Telegram avec les boutons Approuver et Refuser. La publication n’a lieu qu’après votre accord.",
  "tools": [
   "n8n",
   "Google Sheets",
   "OpenAI ou Anthropic",
   "Telegram",
   "LinkedIn",
   "Facebook"
  ],
  "needs": "L’IA est facturée à l’usage par son fournisseur ; n8n auto-hébergé est gratuit.",
  "flow": [
   "Déclencheur quotidien",
   "Lecture de la prochaine ligne « à publier »",
   "Rédaction des variantes LinkedIn et Facebook par l’IA",
   "Envoi sur Telegram avec Approuver ou Refuser",
   "Si approuvé : publication sur LinkedIn puis Facebook",
   "Statut mis à jour : publié ou refusé"
  ],
  "extras": [
   "la structure de la feuille éditoriale"
  ],
  "who": "Indépendants et petites entreprises qui veulent une présence régulière sans y passer des heures.",
  "faq": [
   [
    "Le flux peut-il publier sans mon accord ?",
    "Non, l’approbation sur Telegram est obligatoire."
   ],
   [
    "Quelle IA utiliser ?",
    "OpenAI par défaut ; Anthropic en changeant le nœud."
   ],
   [
    "Puis-je ajouter Instagram ?",
    "C’est possible avec la Graph API, mais ce n’est pas fourni."
   ],
   [
    "Que se passe-t-il si je refuse une publication ?",
    "La ligne passe à « refuse » dans la feuille."
   ],
   [
    "Faut-il un abonnement payant ?",
    "Pas pour n8n auto-hébergé. L’IA est facturée à l’usage."
   ]
  ]
 },
 {
  "slug": "support-email-ia",
  "name": "Réponses e-mail préparées par IA, validées par vous",
  "short": "Réponses e-mail préparées par IA",
  "problem": "Les mêmes questions reviennent chaque jour dans votre boîte mail.",
  "result": "L’IA prépare chaque réponse, vous validez en un clic avant l’envoi.",
  "detail": "Chaque e-mail portant le libellé Gmail choisi est classé par l’IA, qui prépare une réponse à partir de votre FAQ. Le flux crée un brouillon Gmail et vous prévient sur Telegram. Il n’envoie jamais de réponse lui-même.",
  "tools": [
   "n8n",
   "Gmail",
   "Google Sheets",
   "OpenAI ou Anthropic",
   "Telegram"
  ],
  "needs": "Le contenu des e-mails traités est envoyé au fournisseur d’IA que vous choisissez.",
  "flow": [
   "Nouvel e-mail portant le libellé",
   "Lecture de la FAQ",
   "Classement de l’e-mail et rédaction par l’IA",
   "Création du brouillon Gmail",
   "Avis Telegram"
  ],
  "extras": [
   "un gabarit de FAQ"
  ],
  "who": "Petites équipes et indépendants qui reçoivent beaucoup de questions récurrentes.",
  "faq": [
   [
    "Le flux envoie-t-il les réponses ?",
    "Jamais : il crée uniquement des brouillons."
   ],
   [
    "Où met-on la FAQ ?",
    "Dans une feuille Google Sheets."
   ],
   [
    "Quelles catégories sont utilisées ?",
    "Question, réclamation, commercial et autre ; vous pouvez les modifier."
   ],
   [
    "Puis-je utiliser Anthropic ?",
    "Oui, en changeant le nœud IA."
   ],
   [
    "Mes e-mails sont-ils stockés ?",
    "Le flux ne les stocke pas, mais leur contenu est envoyé au fournisseur d’IA."
   ]
  ]
 },
 {
  "slug": "avis-google",
  "name": "Avis Google : collecte et réponses préparées par IA",
  "short": "Collecte et réponses aux avis Google",
  "problem": "Peu d’avis, et les réponses aux avis restent en attente.",
  "result": "Vos clients reçoivent une demande d’avis, les réponses sont préparées pour vous.",
  "detail": "Deux jours après chaque vente marquée « terminé », le client reçoit une demande d’avis par e-mail, avec un texte prêt pour un SMS. Chaque lundi, le flux lit vos avis Google et propose une réponse à ceux qui n’en ont pas ; vous validez dans Sheets.",
  "tools": [
   "n8n",
   "Google Sheets",
   "Gmail",
   "API Google Business Profile",
   "OpenAI ou Anthropic"
  ],
  "needs": "Google doit approuver votre demande d’accès à l’API Business Profile, ce qui n’est pas immédiat.",
  "flow": [
   "Lecture des ventes « terminé » sans demande envoyée",
   "Attente de deux jours",
   "E-mail de demande d’avis, texte SMS inclus",
   "Marquage dans Sheets",
   "Chaque lundi : lecture des avis via l’API",
   "Proposition de réponse par l’IA aux avis sans réponse",
   "Validation par vous dans Sheets"
  ],
  "extras": [
   "la structure des feuilles"
  ],
  "who": "Commerces, cabinets et prestataires de services dont la réputation locale compte.",
  "faq": [
   [
    "L’accès à l’API est-il immédiat ?",
    "Non, Google doit approuver votre demande d’accès."
   ],
   [
    "Les réponses sont-elles publiées seules ?",
    "Non, vous les validez dans Sheets."
   ],
   [
    "Puis-je envoyer les demandes par SMS ?",
    "Le texte est prêt ; il faut brancher un fournisseur de SMS."
   ],
   [
    "Est-il autorisé de demander des avis ?",
    "Oui, sans récompense et sans trier les clients satisfaits."
   ],
   [
    "Que faire d’un avis négatif ?",
    "L’IA propose de poursuivre en privé. Relisez toujours avant de publier."
   ]
  ]
 }
];
