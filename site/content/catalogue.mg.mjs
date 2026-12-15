// Malagasy text (draft, to be reviewed by a native speaker), mirrors catalogue.fr.mjs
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
  "name": "Fampahatsiahivana mandeha ho azy ny faktiora tsy voaloa",
  "short": "Fampahatsiahivana faktiora tsy voaloa",
  "problem": "Ianao mihitsy no mampahatsiahy ny mpanjifanao, ary misy faktiora mijanona tsy voaloa.",
  "result": "Isaky ny misy faktiora tara dia misy fampahatsiahivana am-pahalalam-pomba, avy eo fampitandremana ho anao.",
  "detail": "Isa-maraina amin’ny 9 ora, vakian’ny fizotra ny tabilao Faktiora-nao ary alefany ny hafatra mifanaraka amin’ny haben’ny tara: fampahatsiahivana am-pahalalam-pomba amin’ny J+3, avy eo fampahatsiahivana henjana kokoa amin’ny J+10 sy J+20. Azo ovaina ny lahatsoratra.",
  "tools": ["n8n", "Google Sheets", "SMTP", "Telegram (tsy voatery)"],
  "needs": "Ampy ny kaonty SMTP iray handefasana, tsy voatery Gmail.",
  "flow": [
   "Fanombohana isan’andro amin’ny 9 ora",
   "Famakiana ny tabilao Faktiora",
   "Kajy ny ambaratongan’ny fampahatsiahivana araka ny fe-potoana",
   "Fandefasana ny e-mail mifanaraka",
   "Fanavaozana ny sata ao amin’ny tabilao"
  ],
  "extras": [],
  "who": "Mpiasa tsy miankina sy PME mivarotra amin’ny trosa.",
  "faq": [
   ["Ahoana no hampijanonana ny fampahatsiahivana?", "Ovay ho « Payé » (voaloa) ny sata ao amin’ny tabilao: tsy raharahian’ny fizotra intsony ilay faktiora."],
   ["Ambaratonga firy ny fampahatsiahivana?", "Telo, amin’ny J+3, J+10 ary J+20, miaraka amin’ny lahatsoratra azonao ovaina."],
   ["Mamaky ny kaonty bankiko ve ny fizotra?", "Tsia. Ianao no manoratra amin’ny tanana ny sata « Payé » ao amin’ny tabilao."],
   ["Mety hampahatsiahivina indroa amin’ny ambaratonga iray ve ny faktiora iray?", "Tsia, indray mandeha monja isaky ny faktiora no andefasana ny ambaratonga tsirairay."],
   ["Mila kaonty Gmail ve?", "Tsia, ampy ny kaonty SMTP iray."]
  ]
 },
 {
  "slug": "prospects-crm",
  "name": "Fangatahana avy amin’ny site mankany amin’ny CRM-nao, miaraka amin’ny fampitandremana",
  "short": "Fangatahana avy amin’ny site mankany amin’ny CRM",
  "problem": "Very ao anaty boaty mailaka ny fangatahana avy amin’ny site.",
  "result": "Tonga ao amin’ny CRM-nao ny fangatahana tsirairay ary ampahafantarina avy hatrany ianao.",
  "detail": "Alefan’ny formulaire ao amin’ny site-nao any amin’ny fizotra ny fangatahana. Diovina ny saha, esorina ny mitovy araka ny e-mail, ampiana ao amin’ny CRM Google Sheets-nao ny andalana ary ampitandremana ianao amin’ny e-mail sy Telegram. Mahazo fanamafisana fa voaray ny fangatahany ilay mpanjifa ho avy.",
  "tools": ["n8n", "Google Sheets", "SMTP", "Telegram (tsy voatery)"],
  "needs": "Tsy maintsy afaka mandefa POST JSON ny formulaire ao amin’ny site.",
  "flow": [
   "Mandefa webhook ny formulaire ao amin’ny site",
   "Fanadiovana ny saha",
   "Famakiana ny CRM",
   "Fanesorana ny mitovy araka ny e-mail",
   "Fampidirana ao amin’ny CRM",
   "Fampitandremana amin’ny e-mail sy Telegram",
   "Fanamafisana fandraisana ho an’ilay mpanjifa ho avy"
  ],
  "extras": [],
  "who": "Site vitrine sy mpanome tolotra mandray fangatahana amin’ny formulaire.",
  "faq": [
   ["Formulaire inona no mifanaraka?", "Izay formulaire rehetra afaka mandefa POST JSON any amin’ny adiresin’ny fizotra."],
   ["Misy fiarovana amin’ny spam ve?", "Tsia. Tokony hatao eo amin’ny site izany, alohan’ny handefasana any amin’ny fizotra."],
   ["Ahoana no ahitana ny mitovy?", "Amin’ny adiresy e-mail."],
   ["Azoko ampiana saha ve?", "Eny, ao amin’ny nœud fanadiovana sy fampidirana ao amin’ny CRM."],
   ["Mila Telegram ve?", "Tsia, tsy voatery izy: ampy ny fampitandremana amin’ny e-mail."]
  ]
 },
 {
  "slug": "rendez-vous-rappels",
  "name": "Fotoana fihaonana sy fampahatsiahivana ao amin’ny Google Agenda",
  "short": "Fampahatsiahivana fotoana fihaonana",
  "problem": "Fotoana fihaonana hadino sy resaka maro hamaritana daty.",
  "result": "Mamandrika ny mpanjifa, miditra ao amin’ny Google Agenda ny hetsika, lasa ho azy ny fampahatsiahivana.",
  "detail": "Jeren’ny fizotra isaky ny 30 minitra ny Google Agenda-nao. Mahazo e-mail 24 ora mialoha ny mpanjifa, hafatra 2 ora mialoha (Telegram, vonona ho SMS), avy eo e-mail fanarahana aorian’ny fihaonana.",
  "tools": ["n8n", "Google Agenda", "SMTP", "Telegram"],
  "needs": "Tsy maintsy asaina ho mpandray anjara amin’ny hetsika Google Agenda ny mpanjifa.",
  "flow": [
   "Mandeha isaky ny 30 minitra",
   "Famakiana ny fotoana fihaonana ho avy",
   "E-mail fampahatsiahivana 24 ora mialoha",
   "Hafatra 2 ora mialoha (Telegram, vonona ho SMS)",
   "Famakiana ny fotoana fihaonana efa lasa",
   "E-mail fanarahana aorian’ny fihaonana"
  ],
  "extras": [],
  "who": "Mpanolo-tsaina, coach, birao ary salon miasa amin’ny fotoana voatondro.",
  "faq": [
   ["Tsy maintsy asaina amin’ny hetsika ve ny mpanjifa?", "Eny, ho mpandray anjara amin’ny hetsika Google Agenda."],
   ["Azo andefasana SMS ve?", "Eny: soloy ny nœud an’ny mpanome SMS-nao ny nœud Telegram."],
   ["Fantatry ny fizotra ve ny tsy fahatongavana?", "Tsia. Lasa aorian’ny fotoana fihaonana rehetra efa lasa ny fanarahana."],
   ["Impiry no mandeha ny fizotra?", "Isaky ny 30 minitra; azonao ovaina izany."],
   ["Agenda inona no raisina an-tanana?", "Google Agenda."]
  ]
 },
 {
  "slug": "onboarding-client",
  "name": "Fandraisana mandeha ho azy ny mpanjifa vaovao",
  "short": "Fandraisana ny mpanjifa vaovao",
  "problem": "Mangataka antontan-taratasy sy dingana mitovy avokoa ny mpanjifa vaovao tsirairay.",
  "result": "Formulaire iray no mamorona ny dossier-n’ny mpanjifa ao amin’ny Drive ary mampahafantatra ny ekipa manontolo.",
  "detail": "Formulaire iray no mamorona ny dossier-n’ny mpanjifa ao amin’ny Drive misy zana-dossier telo (fifanarahana, zavatra atolotra, faktiora), mandika ny modely fifanarahanao amin’ny anarany, manampy andalana ao amin’ny CRM Sheets, mandefa ny e-mail fandraisana miaraka amin’ny checklist ary mampahafantatra anao amin’ny Telegram.",
  "tools": ["n8n", "Google Drive, Docs sy Sheets", "Gmail", "Telegram"],
  "needs": "Ampy ny kaonty Google maimaimpoana.",
  "flow": [
   "Famenoana ny formulaire ataon’ny mpanjifa na ianao",
   "Famoronana ny dossier-n’ny mpanjifa ao amin’ny Drive",
   "Famoronana zana-dossier telo: fifanarahana, zavatra atolotra, faktiora",
   "Fandikana ny modely fifanarahana amin’ny anaran’ny mpanjifa",
   "Fampidirana andalana ao amin’ny CRM Sheets",
   "E-mail fandraisana miaraka amin’ny checklist",
   "Fampahafantarana amin’ny Telegram ho anao"
  ],
  "extras": ["modely checklist fandraisana"],
  "who": "Freelance, masoivoho ary mpampiofana mandray mpanjifa maromaro isam-bolana.",
  "faq": [
   ["Mila kaonty Google mandoa ve?", "Tsia, ampy ny kaonty Google maimaimpoana."],
   ["Azoko ovaina ve ny zana-dossier?", "Eny, amin’ny fandikana na fanovana anarana ny nœud zana-dossier."],
   ["Voasonia ho azy ve ny fifanarahana?", "Tsia. Mamorona dika natokana ny fizotra, ary ianao no mandefa azy hosoniavina."],
   ["Aiza no ampiantranoina ny fizotra?", "Ao amin’ny n8n-nao manokana. Tsy misy angona mandalo amin’ny mpizarako."],
   ["Azoko raisina amin’ny e-mail ve ny fampahafantarana fa tsy amin’ny Telegram?", "Eny, soloy nœud E-mail ny nœud Telegram."]
  ]
 },
 {
  "slug": "devis-pdf",
  "name": "Devis PDF vokarina avy amin’ny formulaire",
  "short": "Devis PDF avy amin’ny formulaire",
  "problem": "Mandany adiny iray ny fandrafetana devis iray.",
  "result": "Mameno formulaire ianao, vonona sy lasa ny devis PDF misy ny endriky ny orinasanao.",
  "detail": "Ampidirinao ny mpanjifa sy ny andalan’ny tolotra. Kajian’ny fizotra ny totaliny HT sy TTC, vokariny amin’ny HTML ny devis, avadiny ho PDF amin’ny Gotenberg, alefany any amin’ny mpanjifa miaraka amin’ny dika miafina ho anao ary raketiny ao amin’ny Google Sheets.",
  "tools": ["n8n", "Gotenberg (Docker)", "Gmail", "Google Sheets"],
  "needs": "Mandeha amin’ny Docker ny Gotenberg; hazavain’ny torolalana ny fametrahana azy.",
  "flow": [
   "Famenoana ny formulaire: mpanjifa, andalana, TVA",
   "Fanasarahana ny andalana",
   "Kajy ny totaliny HT sy TTC",
   "Famoronana ny devis amin’ny HTML",
   "Famadihana ho PDF amin’ny Gotenberg",
   "Fandefasana any amin’ny mpanjifa miaraka amin’ny dika ho anao",
   "Firaketana ao amin’ny Sheets"
  ],
  "extras": ["modely HTML azo ovaina"],
  "who": "Freelance, mpanao asa tanana ary masoivoho kely manao devis matetika.",
  "faq": [
   ["Nahoana no Gotenberg?", "Mpamadika HTML ho PDF malalaka (libre) izy io, mora ampiantranoina, ary tsy mila nœud avy amin’ny vondrom-piarahamonina."],
   ["Azoko ovaina ve ny fandrafetana?", "Eny, modely HTML azonao ovaina ny devis."],
   ["Manaraka ny lalàna ve ny devis?", "Ampio ao amin’ny modely ny filazana tsy maintsy misy, ary ampanamarino."],
   ["Andalana firy no mety ho ao amin’ny devis iray?", "Tsy misy fetra azo tsapain-tanana."],
   ["Mandeha tsy misy Gmail ve ny fizotra?", "Eny, soloy nœud SMTP ny nœud Gmail."]
  ]
 },
 {
  "slug": "publication-reseaux",
  "name": "Famoahana amin’ny tambajotra sosialinao, nosoratan’ny IA",
  "short": "Famoahana nosoratan’ny IA",
  "problem": "Mandany fotoana ny famoahana na aiza na aiza ary tsy ampy ny hevitra.",
  "result": "Ataonao lisitra ao amin’ny Google Sheets ny lohahevitra, manoratra ny IA, mamoaka ny tambajotra.",
  "detail": "Isan’andro, raisin’ny fizotra ny andalana manaraka misy « à publier » ao amin’ny Google Sheets-nao. Manoratra dika LinkedIn sy dika Facebook ny IA, ka raisinao amin’ny Telegram miaraka amin’ny bokotra Approuver (ekena) sy Refuser (lavina). Tsy misy famoahana raha tsy misy fanekenao.",
  "tools": ["n8n", "Google Sheets", "OpenAI na Anthropic", "Telegram", "LinkedIn", "Facebook"],
  "needs": "Andoavana araka ny fampiasana amin’ny mpanome azy ny IA; maimaimpoana ny n8n ampiantranoinao ihany.",
  "flow": [
   "Fanombohana isan’andro",
   "Famakiana ny andalana manaraka « à publier »",
   "Fanoratan’ny IA ny dika LinkedIn sy Facebook",
   "Fandefasana amin’ny Telegram miaraka amin’ny Approuver na Refuser",
   "Raha ekena: famoahana amin’ny LinkedIn avy eo Facebook",
   "Fanavaozana ny sata: navoaka na nolavina"
  ],
  "extras": ["ny rafitry ny tabilao fandaharana famoahana"],
  "who": "Mpiasa tsy miankina sy orinasa kely te ho hita tsy tapaka nefa tsy handany ora maro.",
  "faq": [
   ["Afaka mamoaka tsy misy fanekeko ve ny fizotra?", "Tsia, tsy maintsy ekenao amin’ny Telegram aloha."],
   ["IA inona no ampiasaina?", "OpenAI no voafidy mialoha; Anthropic raha ovaina ny nœud."],
   ["Azoko ampiana Instagram ve?", "Azo atao amin’ny Graph API, saingy tsy tafiditra."],
   ["Inona no mitranga raha laviko ny famoahana iray?", "Lasa « refuse » ao amin’ny tabilao ilay andalana."],
   ["Mila abonnement mandoa ve?", "Tsy ilaina ho an’ny n8n ampiantranoinao ihany. Andoavana araka ny fampiasana ny IA."]
  ]
 },
 {
  "slug": "support-email-ia",
  "name": "Valin’ny e-mail nomanin’ny IA, hamarininao",
  "short": "Valin’ny e-mail nomanin’ny IA",
  "problem": "Miverina isan’andro ao amin’ny boaty mailakao ny fanontaniana mitovy.",
  "result": "Manomana ny valiny tsirairay ny IA, manamarina amin’ny tsindry iray ianao alohan’ny handefasana.",
  "detail": "Ny e-mail tsirairay misy ilay libellé Gmail nofidina dia sokajian’ny IA, izay manomana valiny miainga amin’ny FAQ-nao. Mamorona brouillon Gmail ny fizotra ary mampahafantatra anao amin’ny Telegram. Tsy mandefa valiny mihitsy izy.",
  "tools": ["n8n", "Gmail", "Google Sheets", "OpenAI na Anthropic", "Telegram"],
  "needs": "Alefa any amin’ny mpanome IA nofidinao ny votoatin’ny e-mail karakarainy.",
  "flow": [
   "E-mail vaovao misy ilay libellé",
   "Famakiana ny FAQ",
   "Fanasokajiana ny e-mail sy fanoratan’ny IA",
   "Famoronana ny brouillon Gmail",
   "Fampahafantarana amin’ny Telegram"
  ],
  "extras": ["modely FAQ"],
  "who": "Ekipa kely sy mpiasa tsy miankina mahazo fanontaniana miverimberina betsaka.",
  "faq": [
   ["Mandefa ny valiny ve ny fizotra?", "Tsy mihitsy: brouillon ihany no ataony."],
   ["Aiza no apetraka ny FAQ?", "Ao amin’ny tabilao Google Sheets."],
   ["Sokajy inona avy no ampiasaina?", "Fanontaniana, fitarainana, ara-barotra ary hafa; azonao ovaina ireo."],
   ["Azoko ampiasaina ve Anthropic?", "Eny, amin’ny fanovana ny nœud IA."],
   ["Tehirizina ve ny e-mail-ko?", "Tsy tehirizin’ny fizotra izy ireo, fa alefa any amin’ny mpanome IA ny votoatiny."]
  ]
 },
 {
  "slug": "avis-google",
  "name": "Hevitra Google: fanangonana sy valiny nomanin’ny IA",
  "short": "Fanangonana sy famaliana ny hevitra Google",
  "problem": "Vitsy ny hevitra, ary tsy voavaly ny hevitra.",
  "result": "Mahazo fangatahana hevitra ny mpanjifanao, voaomana ho anao ny valiny.",
  "detail": "Roa andro aorian’ny varotra tsirairay voamarika « terminé », mahazo fangatahana hevitra amin’ny e-mail ny mpanjifa, miaraka amin’ny lahatsoratra vonona ho SMS. Isaky ny Alatsinainy, vakian’ny fizotra ny hevitra Google-nao ary manolotra valiny ho an’ireo tsy mbola voavaly; ianao no manamarina ao amin’ny Sheets.",
  "tools": ["n8n", "Google Sheets", "Gmail", "API Google Business Profile", "OpenAI na Anthropic"],
  "needs": "Tsy maintsy ekena amin’ny Google ny fangatahanao hidirana amin’ny API Business Profile, ary tsy avy hatrany izany.",
  "flow": [
   "Famakiana ny varotra « terminé » mbola tsy nandefasana fangatahana",
   "Fiandrasana roa andro",
   "E-mail fangatahana hevitra, misy lahatsoratra SMS",
   "Famarihana ao amin’ny Sheets",
   "Isaky ny Alatsinainy: famakiana ny hevitra amin’ny API",
   "Tolo-bavaly avy amin’ny IA ho an’ny hevitra tsy voavaly",
   "Fanamarinanao ao amin’ny Sheets"
  ],
  "extras": ["ny rafitry ny tabilao"],
  "who": "Mpivarotra, birao ary mpanome tolotra manan-danja aminy ny lazany eo an-toerana.",
  "faq": [
   ["Avy hatrany ve ny fidirana amin’ny API?", "Tsia, tsy maintsy ekena amin’ny Google ny fangatahanao."],
   ["Mivoaka ho azy ve ny valiny?", "Tsia, ianao no manamarina azy ao amin’ny Sheets."],
   ["Azoko alefa amin’ny SMS ve ny fangatahana?", "Vonona ny lahatsoratra; mila ampifandraisina amin’ny mpanome SMS."],
   ["Azo atao ve ny mangataka hevitra?", "Eny, raha tsy misy valisoa ary tsy misafidy afa-tsy ny mpanjifa afa-po."],
   ["Inona no atao amin’ny hevitra ratsy?", "Manolotra ny hanohizana ny resaka manokana ny IA. Vakio foana alohan’ny hamoahana."]
  ]
 }
];
