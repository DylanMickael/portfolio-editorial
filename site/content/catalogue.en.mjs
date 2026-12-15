// Automation templates (English text, mirrors catalogue.fr.mjs).
export default [
 {
  "slug": "clients-google-maps",
  "name": "Find clients on Google Maps, qualified by AI",
  "short": "Find clients on Google Maps",
  "problem": "Finding companies to approach takes you hours, one listing at a time.",
  "result": "A list of qualified companies lands in your Google Sheet, with an opening line ready to review.",
  "detail": "You describe your target, the city and your offer in a form. The flow queries Google Maps through the official API, skips companies already in your file and reads each website’s home page to find a public e-mail. The AI gives a score from 1 to 5, explains why and suggests a two-sentence opening line. An e-mail sums up the five most promising. Nothing is sent to prospects without you.",
  "tools": [
   "n8n",
   "Google Places API (your key)",
   "Google Sheets",
   "OpenAI",
   "SMTP"
  ],
  "needs": "A Google Places API key: Google offers a free monthly quota, then bills by usage.",
  "flow": [
   "Form: target activity, city, your offer",
   "Google Maps search through the official API (up to 60 results)",
   "Open businesses only",
   "Companies already in your file are skipped",
   "Website read: public e-mail and excerpt",
   "AI score, reason and opening line",
   "Added to the Prospects sheet",
   "E-mail summary of the top five"
  ],
  "extras": [],
  "who": "B2B providers: agencies, freelancers, consultants and suppliers who approach local businesses.",
  "faq": [
   [
    "Is this scraping?",
    "No. The flow uses the official Google Places API, with your own key."
   ],
   [
    "What does it cost to run?",
    "Google offers a free monthly quota, then bills by usage. The AI costs a few cents per search with gpt-4o-mini."
   ],
   [
    "Are messages sent automatically?",
    "No. The flow drafts an opening line; you review it and get in touch yourself."
   ],
   [
    "Can I target several cities?",
    "Yes, one search per city. Companies already found are skipped."
   ],
   [
    "What about personal data?",
    "The flow keeps only public business information. Follow your country’s prospecting rules and always offer an opt-out."
   ]
  ]
 },
 {
  "slug": "relance-factures",
  "name": "Automatic reminders for unpaid invoices",
  "short": "Unpaid invoice reminders",
  "problem": "You chase customers by hand, and some invoices sit unpaid.",
  "result": "Each late invoice triggers a polite reminder, then an alert for you.",
  "detail": "Every morning at 9 am, the flow reads your Invoices sheet and sends the message that matches the delay: a polite reminder at D+3, then firmer reminders at D+10 and D+20. The wording can be edited.",
  "tools": [
   "n8n",
   "Google Sheets",
   "SMTP",
   "Telegram (optional)"
  ],
  "needs": "An SMTP account is enough for sending; Gmail is not required.",
  "flow": [
   "Daily trigger at 9 am",
   "Read the Invoices sheet",
   "Work out the reminder level from the due date",
   "Send the matching e-mail",
   "Update the status in the sheet"
  ],
  "extras": [],
  "who": "Freelancers and SMEs that invoice on credit.",
  "faq": [
   [
    "How do I stop the reminders?",
    "Set the status to “Paid” in the sheet: the flow then skips the invoice."
   ],
   [
    "How many reminder levels are there?",
    "Three, at D+3, D+10 and D+20, with wording you can edit."
   ],
   [
    "Does the flow read my bank account?",
    "No. You enter the “Paid” status by hand in the sheet."
   ],
   [
    "Can an invoice be reminded twice at the same level?",
    "No, each level is sent only once per invoice."
   ],
   [
    "Do I need a Gmail account?",
    "No, an SMTP account is enough."
   ]
  ]
 },
 {
  "slug": "prospects-crm",
  "name": "Website enquiries to your CRM, with alert",
  "short": "Website enquiries to your CRM",
  "problem": "Website enquiries get lost in an inbox.",
  "result": "Each enquiry lands in your CRM and you are notified right away.",
  "detail": "Your website form sends the enquiry to the flow. It cleans the fields, removes duplicates by e-mail, adds the row to your Google Sheets CRM and alerts you by e-mail and Telegram. The prospect receives an acknowledgement.",
  "tools": [
   "n8n",
   "Google Sheets",
   "SMTP",
   "Telegram (optional)"
  ],
  "needs": "The website form must be able to send a JSON POST.",
  "flow": [
   "The website form sends a webhook",
   "Clean the fields",
   "Read the CRM",
   "Deduplicate by e-mail",
   "Add to the CRM",
   "Alert by e-mail and Telegram",
   "Acknowledgement to the prospect"
  ],
  "extras": [],
  "who": "Showcase sites and service providers that receive enquiries through a form.",
  "faq": [
   [
    "Which forms are compatible?",
    "Any form that can send a JSON POST to the flow’s address."
   ],
   [
    "Is there spam protection?",
    "No. It should be handled on the website, before sending to the flow."
   ],
   [
    "How are duplicates detected?",
    "By e-mail address."
   ],
   [
    "Can I add fields?",
    "Yes, in the cleaning and CRM nodes."
   ],
   [
    "Do I need Telegram?",
    "No, it is optional: the e-mail alert is enough."
   ]
  ]
 },
 {
  "slug": "rendez-vous-rappels",
  "name": "Appointments and reminders in Google Calendar",
  "short": "Appointment reminders",
  "problem": "Forgotten appointments and back-and-forth to set a date.",
  "result": "The client books, the event is added to Google Calendar, reminders go out on their own.",
  "detail": "The flow checks your Google Calendar every 30 minutes. The client receives an e-mail 24 h before, a message 2 h before (Telegram, ready for SMS), then a follow-up e-mail after the appointment.",
  "tools": [
   "n8n",
   "Google Calendar",
   "SMTP",
   "Telegram"
  ],
  "needs": "The client must be invited as a guest to the Google Calendar event.",
  "flow": [
   "Runs every 30 minutes",
   "Read upcoming appointments",
   "Reminder e-mail 24 h before",
   "Message 2 h before (Telegram, ready for SMS)",
   "Read past appointments",
   "Follow-up e-mail after the appointment"
  ],
  "extras": [],
  "who": "Consultants, coaches, practices and salons that work by appointment.",
  "faq": [
   [
    "Does the client need to be invited to the event?",
    "Yes, as a guest on the Google Calendar event."
   ],
   [
    "Can it send SMS?",
    "Yes: replace the Telegram node with your SMS provider’s node."
   ],
   [
    "Does the flow detect no-shows?",
    "No. The follow-up goes out after every past appointment."
   ],
   [
    "How often does the flow run?",
    "Every 30 minutes; you can change it."
   ],
   [
    "Which calendar is supported?",
    "Google Calendar."
   ]
  ]
 },
 {
  "slug": "onboarding-client",
  "name": "Automated onboarding for new clients",
  "short": "New client onboarding",
  "problem": "Every new client needs the same documents and the same steps.",
  "result": "A form creates the client’s Drive folder and notifies the whole team.",
  "detail": "A form creates the client’s folder in Drive with three subfolders (contract, deliverables, invoices), copies your contract template in their name, adds a row to the Sheets CRM, sends the welcome e-mail with the checklist and notifies you on Telegram.",
  "tools": [
   "n8n",
   "Google Drive, Docs and Sheets",
   "Gmail",
   "Telegram"
  ],
  "needs": "A free Google account is enough.",
  "flow": [
   "The client or you fill in the form",
   "Create the client folder in Drive",
   "Create three subfolders: contract, deliverables, invoices",
   "Copy the contract template in the client’s name",
   "Add a row to the Sheets CRM",
   "Welcome e-mail with checklist",
   "Telegram notice to you"
  ],
  "extras": [
   "an onboarding checklist template"
  ],
  "who": "Freelancers, agencies and trainers who take on several clients a month.",
  "faq": [
   [
    "Do I need a paid Google account?",
    "No, a free Google account is enough."
   ],
   [
    "Can I change the subfolders?",
    "Yes, by duplicating or renaming the subfolder nodes."
   ],
   [
    "Is the contract signed automatically?",
    "No. The flow creates a personalised copy that you send for signature."
   ],
   [
    "Where is the flow hosted?",
    "On your own n8n. No data goes through my servers."
   ],
   [
    "Can I get the notice by e-mail instead of Telegram?",
    "Yes, replace the Telegram node with an E-mail node."
   ]
  ]
 },
 {
  "slug": "devis-pdf",
  "name": "PDF quote generated from a form",
  "short": "PDF quote from a form",
  "problem": "A quote takes an hour to format.",
  "result": "You fill in a form, and the branded PDF quote is ready and sent.",
  "detail": "You enter the client and the service lines. The flow calculates totals before and after tax, generates the quote in HTML, converts it to PDF with Gotenberg, sends it to the client with a blind copy to you and saves it in Google Sheets.",
  "tools": [
   "n8n",
   "Gotenberg (Docker)",
   "Gmail",
   "Google Sheets"
  ],
  "needs": "Gotenberg runs on Docker; the guide explains how to install it.",
  "flow": [
   "Fill in the form: client, lines, VAT",
   "Split the lines",
   "Calculate the total before and after tax",
   "Generate the quote in HTML",
   "Convert to PDF with Gotenberg",
   "Send to the client with a copy to you",
   "Save in Sheets"
  ],
  "extras": [
   "an editable HTML template"
  ],
  "who": "Freelancers, tradespeople and small agencies that issue quotes often.",
  "faq": [
   [
    "Why Gotenberg?",
    "It is an open-source HTML-to-PDF converter, easy to host, that avoids a community node."
   ],
   [
    "Can I customise the layout?",
    "Yes, the quote is an HTML template you edit."
   ],
   [
    "Is the quote legally compliant?",
    "Add your mandatory legal mentions to the template and have them checked."
   ],
   [
    "How many lines can a quote contain?",
    "There is no practical limit."
   ],
   [
    "Does the flow work without Gmail?",
    "Yes, replace the Gmail node with an SMTP node."
   ]
  ]
 },
 {
  "slug": "publication-reseaux",
  "name": "Social media posts, written by AI",
  "short": "AI-written posts",
  "problem": "Posting everywhere takes time and ideas run short.",
  "result": "You list your topics in Google Sheets, AI writes, the networks publish.",
  "detail": "Each day, the flow takes the next “to publish” row from your Google Sheets. AI writes a LinkedIn version and a Facebook version, which you receive on Telegram with Approve and Reject buttons. Nothing is published without your approval.",
  "tools": [
   "n8n",
   "Google Sheets",
   "OpenAI or Anthropic",
   "Telegram",
   "LinkedIn",
   "Facebook"
  ],
  "needs": "AI is billed per use by its provider; self-hosted n8n is free.",
  "flow": [
   "Daily trigger",
   "Read the next “to publish” row",
   "AI writes the LinkedIn and Facebook versions",
   "Sent on Telegram with Approve or Reject",
   "If approved: published on LinkedIn then Facebook",
   "Status updated: published or rejected"
  ],
  "extras": [
   "the editorial sheet structure"
  ],
  "who": "Freelancers and small businesses that want a regular presence without spending hours on it.",
  "faq": [
   [
    "Can the flow publish without my approval?",
    "No, approval on Telegram is required."
   ],
   [
    "Which AI should I use?",
    "OpenAI by default; Anthropic by changing the node."
   ],
   [
    "Can I add Instagram?",
    "It is possible with the Graph API, but not provided."
   ],
   [
    "What happens if I reject a post?",
    "The row is set to “rejected” in the sheet."
   ],
   [
    "Do I need a paid subscription?",
    "Not for self-hosted n8n. AI is billed per use."
   ]
  ]
 },
 {
  "slug": "support-email-ia",
  "name": "E-mail replies prepared by AI, approved by you",
  "short": "AI-prepared e-mail replies",
  "problem": "The same questions arrive in your inbox every day.",
  "result": "AI prepares each reply, you approve in one click before it is sent.",
  "detail": "Each e-mail with the chosen Gmail label is classified by AI, which prepares a reply based on your FAQ. The flow creates a Gmail draft and notifies you on Telegram. It never sends a reply itself.",
  "tools": [
   "n8n",
   "Gmail",
   "Google Sheets",
   "OpenAI or Anthropic",
   "Telegram"
  ],
  "needs": "The content of processed e-mails is sent to the AI provider you choose.",
  "flow": [
   "New e-mail with the label",
   "Read the FAQ",
   "AI classifies the e-mail and writes a reply",
   "Create the Gmail draft",
   "Telegram notice"
  ],
  "extras": [
   "an FAQ template"
  ],
  "who": "Small teams and freelancers who receive many recurring questions.",
  "faq": [
   [
    "Does the flow send the replies?",
    "Never: it only creates drafts."
   ],
   [
    "Where does the FAQ go?",
    "In a Google Sheets sheet."
   ],
   [
    "Which categories are used?",
    "Question, complaint, sales and other; you can change them."
   ],
   [
    "Can I use Anthropic?",
    "Yes, by changing the AI node."
   ],
   [
    "Are my e-mails stored?",
    "The flow does not store them, but their content is sent to the AI provider."
   ]
  ]
 },
 {
  "slug": "avis-google",
  "name": "Google reviews: collection and AI-prepared replies",
  "short": "Google review collection and replies",
  "problem": "Few reviews, and replies to reviews keep waiting.",
  "result": "Your customers receive a review request, and replies are prepared for you.",
  "detail": "Two days after each sale marked “done”, the customer receives a review request by e-mail, with text ready for SMS. Every Monday, the flow reads your Google reviews and suggests a reply to those without one; you approve in Sheets.",
  "tools": [
   "n8n",
   "Google Sheets",
   "Gmail",
   "Google Business Profile API",
   "OpenAI or Anthropic"
  ],
  "needs": "Google must approve your access request to the Business Profile API, which is not immediate.",
  "flow": [
   "Read “done” sales with no request sent",
   "Wait two days",
   "Review request e-mail, SMS text included",
   "Mark in Sheets",
   "Every Monday: read reviews via the API",
   "AI suggests replies to unanswered reviews",
   "You approve in Sheets"
  ],
  "extras": [
   "the sheet structure"
  ],
  "who": "Shops, practices and service providers whose local reputation matters.",
  "faq": [
   [
    "Is API access immediate?",
    "No, Google must approve your access request."
   ],
   [
    "Are replies published automatically?",
    "No, you approve them in Sheets."
   ],
   [
    "Can I send the requests by SMS?",
    "The text is ready; you need to connect an SMS provider."
   ],
   [
    "Is it allowed to ask for reviews?",
    "Yes, without rewards and without filtering for satisfied customers."
   ],
   [
    "What about a negative review?",
    "AI suggests continuing in private. Always reread before publishing."
   ]
  ]
 }
];
