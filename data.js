/* ==========================================================
   MAYA FIT  -  ALL WEBSITE CONTENT IS IN THIS FILE

   How to edit
   1. Change the words between the "quotes", save, refresh the page.
   2. Keep the quotes, and keep the comma at the end of each line.
   3. To add an item to a list, copy a whole line (or { ... } block)
      and change it. To remove an item, delete it.

   Inside any text you can use
     **bold words**
     [link words](contact.html)     link to a page or web address
     {email}  {instagram}           filled in from the settings below
   To use a " inside text, write \"

   If the whole site shows an error after an edit, a quote or comma
   is missing: undo your last change.
   ========================================================== */
window.SITE_DATA = {

  /* ---------- SETTINGS ---------- */
  settings: {
    // Dodo Payments checkout link.
    // THIS IS A TEST MODE LINK: no real money is taken.
    // Before launch: copy the product to live mode in Dodo, then use
    // https://checkout.dodopayments.com/buy/YOUR_LIVE_PRODUCT_ID?quantity=1
    buyLink: "https://test.checkout.dodopayments.com/buy/pdt_0NudAPbreaGlJrkCOZ6R9?quantity=1",

    // Prices: numbers only, no $. Must match what Dodo really charges.
    // Leave launchPrice empty ("") to show only the regular price.
    price: "15.99",
    launchPrice: "12",
    launchNote: "Launch price.",
    taxNote: "Taxes may be added at checkout depending on where you live.",

    email: "mayahomeworkouts@gmail.com",
    instagramName: "@mayahomeworkouts",
    instagramLink: "https://www.instagram.com/mayahomeworkouts/"
  },

  /* ---------- TOP MENU AND FOOTER (every page) ---------- */
  brand: { first: "Maya", highlighted: "Fit" },

  menu: [
    { text: "Home", link: "index.html" },
    { text: "The guide", link: "guide.html" },
    { text: "Gallery", link: "gallery.html" },
    { text: "About", link: "about.html" },
    { text: "FAQ", link: "faq.html" },
    { text: "Contact", link: "contact.html" }
  ],
  menuButton: "Buy the guide",

  footer: {
    tagline: "7-Day Home Workout and Eating Guide",
    links: [
      { text: "The guide", link: "guide.html" },
      { text: "Gallery", link: "gallery.html" },
      { text: "About", link: "about.html" },
      { text: "FAQ", link: "faq.html" },
      { text: "Contact", link: "contact.html" },
      { text: "Terms & Conditions", link: "terms.html" },
      { text: "Privacy Policy", link: "privacy.html" }
    ],
    smallPrint: "© 2026 Maya Fit. An independent project run by an individual. Maya is an AI-generated character. General wellness information only, not medical advice. Payments are processed by Dodo Payments."
  },

  /* ---------- SHARED PARTS (used on several pages) ---------- */
  // health notice: home, guide and about pages
  healthNotice: "**Please read:** this guide is general wellness information, not medical advice. Check with a doctor or other qualified health professional before starting any exercise or eating plan, especially if you have a health condition, an injury, an allergy, are pregnant, or are unsure. Stop if something hurts or feels wrong. You exercise and eat at your own risk.",

  // yellow strip: home, gallery, about and FAQ pages
  buyStrip: {
    heading: "Ready for Day 1?",
    text: "One payment, one PDF, no subscription. All sales are final, so please read the [Terms](terms.html) first.",
    button: "Start my 7 days"
  },

  // the eight moves: gallery shows all, home shows those with onHome: true
  // group must be "feet" or "floor"
  moves: [
    {
      name: "Wall push-up", group: "feet", onHome: false,
      text: "Standing, hands on a wall. Chest, shoulders and arms.",
      picture: { file: "images/moves/wall-push-up.svg", description: "Side view of a person leaning into a wall push-up" }
    },
    {
      name: "Squat", group: "feet", onHome: true,
      text: "Sit back as if there were a chair. Thighs and glutes.",
      picture: { file: "images/moves/squat.svg", description: "Side view of a person in a squat with arms forward" }
    },
    {
      name: "Lunge", group: "feet", onHome: false,
      text: "One long step forward, then lower. Legs and balance.",
      picture: { file: "images/moves/lunge.svg", description: "Side view of a person in a lunge with hands on hips" }
    },
    {
      name: "Glute bridge", group: "floor", onHome: true,
      text: "On your back, lift your hips. Glutes and back of the legs.",
      picture: { file: "images/moves/glute-bridge.svg", description: "Side view of a person on their back lifting the hips" }
    },
    {
      name: "Plank", group: "floor", onHome: false,
      text: "Forearms down, body in one long line. The whole core.",
      picture: { file: "images/moves/plank.svg", description: "Side view of a person holding a forearm plank" }
    },
    {
      name: "Bird dog", group: "floor", onHome: true,
      text: "On hands and knees, reach one arm and the opposite leg. Back and balance.",
      picture: { file: "images/moves/bird-dog.svg", description: "Side view of a person on hands and knees reaching one arm and one leg" }
    },
    {
      name: "Dead bug", group: "floor", onHome: false,
      text: "On your back, lower opposite arm and leg slowly. Deep core.",
      picture: { file: "images/moves/dead-bug.svg", description: "Side view of a person on their back with one leg bent and one extended" }
    },
    {
      name: "Superman", group: "floor", onHome: true,
      text: "Face down, lift arms and legs a little. Lower back.",
      picture: { file: "images/moves/superman.svg", description: "Side view of a person face down lifting arms and legs" }
    }
  ],

  /* ---------- HOME PAGE (index.html) ---------- */
  home: {
    browserTitle: "Maya Fit | 7-Day Home Workout and Eating Guide",
    searchDescription: "A 20-page beginner-friendly PDF guide with a 7-day home workout plan and a simple balanced eating plan. Instant digital download. No equipment needed.",

    heading: "Start moving at home in just 7 days.",
    intro: "A 20-page PDF with one short workout a day and a simple eating plan. Made for beginners. No gym, no equipment.",
    buyButton: "Start my 7 days",
    secondButton: { text: "See what's inside", link: "guide.html" },
    smallText: "Instant download. Secure checkout by Dodo Payments. All sales final.",
    // square picture, shown in a circle
    picture: { file: "images/maya-hero.webp", description: "Maya, an AI-generated character, waving from an exercise mat with a glass of water and a bowl of fruit, with the days 1 to 7 around the picture" },

    planHeading: "One small plan, start to finish",
    plan: [
      { title: "Move", text: "A short session each day from Day 1 to Day 7, with rest built in." },
      { title: "Eat", text: "Easy meal ideas for the week, with notes for allergies and sensitive stomachs." },
      { title: "Track", text: "A weekly tracker page to note how you feel as you go." }
    ],

    movesHeading: "Eight moves. That's the whole library.",
    movesLink: { text: "See all eight in the gallery", link: "gallery.html" },

    mayaHeading: "Who is Maya?",
    mayaText: "Maya is an AI-generated character who shares simple home-workout ideas on Instagram at {instagram}. Maya is not a real person, a doctor or a certified trainer.",
    mayaLink: { text: "More about the project", link: "about.html" },
    mayaPicture: { file: "images/maya-portrait.webp", description: "Maya, an AI-generated character, smiling" }
  },

  /* ---------- THE GUIDE (guide.html) ---------- */
  guide: {
    browserTitle: "The guide | Maya Fit",
    searchDescription: "See what is inside the 20-page Maya Fit PDF: a 7-day home workout plan, eight beginner moves, a balanced eating plan and a weekly tracker.",

    heading: "7-Day Home Workout and Eating Guide",
    intro: "Written for people who are just starting. Each step is short, and you set your own pace.",

    insideHeading: "What's inside",
    inside: [
      { title: "7-day workout plan", text: "One short session per day, planned from Day 1 to Day 7, with rest built in. Use your own body weight and the floor or a wall." },
      { title: "Exercise library", text: "Step-by-step instructions for eight beginner moves: wall push-up, squat, glute bridge, lunge, plank, bird dog, dead bug and superman." },
      { title: "Balanced eating plan", text: "A simple 7-day eating guide with easy meal ideas, plus notes for common food allergies and for sensitive stomachs." },
      { title: "Weekly tracker", text: "One page to note how you feel through the week." }
    ],

    // two pictures side by side
    pictures: [
      { file: "images/maya-lunge.webp", description: "Maya, an AI-generated character, in a lunge" },
      { file: "images/plate.webp", description: "A plate of salmon, grains and vegetables beside berries and water" }
    ],

    whoHeading: "Who it's for",
    who: [
      "Complete beginners who want a calm, clear place to start",
      "People with a small space and no gym or equipment",
      "Anyone who likes a plan they can finish in one week",
      "Readers who want workouts and meals in one guide"
    ],

    buyHeading: "Get the guide",
    buyPoints: [
      "20-page PDF for phone, tablet or computer",
      "Instant download after purchase",
      "One payment, no subscription"
    ],
    buyButton: "Start my 7 days",
    buySmallText: "Secure checkout by Dodo Payments. This is a digital product and all sales are final. Please read the [Terms](terms.html) before buying."
  },

  /* ---------- GALLERY (gallery.html) ---------- */
  gallery: {
    browserTitle: "Gallery | Maya Fit",
    searchDescription: "Pictures of Maya, the AI-generated character of Maya Fit, and drawings of the eight beginner home exercises in the guide.",

    heading: "Gallery",
    intro: "Maya at home, in the kitchen and outdoors, plus the eight moves from the guide.",

    // Put new pictures in the "images" folder, then add a line here.
    photos: [
      { file: "images/maya-mat.webp", description: "Maya holding a rolled mat and a water bottle", caption: "Ready to start" },
      { file: "images/maya-squat.webp", description: "Maya in a squat with arms forward", caption: "Squat" },
      { file: "images/maya-lunge.webp", description: "Maya in a lunge with hands on hips", caption: "Lunge" },
      { file: "images/maya-plank.webp", description: "Maya holding a forearm plank on a mat", caption: "Plank" },
      { file: "images/maya-sitting.webp", description: "Maya sitting on a mat beside water and a bowl of fruit", caption: "Time for a snack" },
      { file: "images/maya-standing.webp", description: "Maya standing on a mat in a living room", caption: "A little floor space is enough" },
      { file: "images/plate.webp", description: "A plate of salmon, grains and vegetables beside berries and water", caption: "A balanced plate" },
      { file: "images/maya-cooking.webp", description: "Maya chopping vegetables in a kitchen", caption: "Simple prep" },
      { file: "images/maya-eating.webp", description: "Maya eating a meal with salmon, grains and vegetables", caption: "Lunch" },
      { file: "images/maya-table.webp", description: "Maya smiling at a table with a meal and berries", caption: "At the table" },
      { file: "images/maya-shoes.webp", description: "Maya tying a running shoe on a park path", caption: "Laces first" },
      { file: "images/maya-stretch.webp", description: "Maya stretching one leg on a park bench", caption: "A slow stretch" },
      { file: "images/maya-morning.webp", description: "Maya waving on a park path in morning light", caption: "Morning walk" },
      { file: "images/maya-run.webp", description: "Maya running through a park, seen from the side", caption: "Out for a run" },
      { file: "images/maya-water.webp", description: "Maya drinking from a bottle on a park path", caption: "Water break" },
      { file: "images/maya-park.webp", description: "Maya smiling in a park", caption: "Fresh air" }
    ],
    photosNote: "Maya is an AI-generated character. These pictures are illustrations, not a real person or customer results.",

    movesHeading: "The eight moves",
    feetHeading: "On your feet",
    floorHeading: "On the floor",
    movesNote: "Drawings are simplified to show the shape of each move. The guide has the step-by-step instructions. Stop any exercise that causes pain."
  },

  /* ---------- ABOUT (about.html) ---------- */
  about: {
    browserTitle: "About | Maya Fit",
    searchDescription: "Maya Fit is an independent project that makes simple home-workout guides for beginners. Maya is an AI-generated character.",

    heading: "A calm place to start exercising",
    intro: "Maya Fit is a small, independent project for people who want to move more at home and don't know where to begin.",

    // "picture" is optional in every section
    sections: [
      {
        heading: "Why a 7-day guide",
        text: ["A week is short enough to finish. The guide keeps to eight moves, one short session a day and easy meal ideas, so there is less to decide and more time to simply try it."]
      },
      {
        heading: "Who Maya is",
        picture: { file: "images/maya-portrait.webp", description: "Maya, an AI-generated character, smiling" },
        text: ["Maya is an AI-generated character who shares simple home-workout ideas on Instagram at {instagram}. Maya is not a real person, a doctor, a dietitian or a certified trainer."]
      },
      {
        heading: "Who runs it",
        text: ["Maya Fit is run by an individual. No registered company or professional practice stands behind it."]
      },
      {
        heading: "What we don't promise",
        text: ["Results differ from person to person. The guide makes no promises about weight, body shape or health. It is a simple starting plan to help you build a habit."]
      }
    ],
    closingText: "Have a question? [Write to us](contact.html)."
  },

  /* ---------- FAQ (faq.html) ---------- */
  faq: {
    browserTitle: "Questions | Maya Fit",
    searchDescription: "Answers about the Maya Fit guide: equipment, delivery, safety, refunds and sharing.",

    heading: "Questions before you buy",
    questions: [
      {
        question: "Do I need equipment?",
        answer: "No. The workouts use your body weight. A wall, a floor space and a pair of comfortable shoes or bare feet are enough."
      },
      {
        question: "How do I get the guide?",
        answer: "After payment you receive the PDF through the receipt and confirmation from checkout. You can download it straight away and read it on any device."
      },
      {
        question: "Is it safe for me?",
        answer: "The guide is made for healthy beginners and is general information only. If you have a health condition, an injury, a food allergy, or are pregnant, talk to your doctor first. Stop any exercise that causes pain."
      },
      {
        question: "Will it give me guaranteed results?",
        answer: "No. Results differ from person to person, and the guide makes no promises about weight, body shape, health or income. It is a simple starting plan to help you build a habit."
      },
      {
        question: "Can I get a refund?",
        answer: "This is a digital product, so all sales are final and non-refundable once purchased. Please read the [Terms](terms.html) before you buy."
      },
      {
        question: "Is Maya a real person?",
        answer: "No. Maya is an AI-generated character. The guide is an independent project run by an individual, and no company or professional practice stands behind it."
      },
      {
        question: "Can I share or resell the guide?",
        answer: "No. The guide is licensed for your personal use only. Please don't share, copy, post or resell it."
      }
    ],
    closingText: "Something else? [Write to us](contact.html)."
  },

  /* ---------- CONTACT (contact.html) ---------- */
  contact: {
    browserTitle: "Contact | Maya Fit",
    searchDescription: "Contact Maya Fit with a question about the guide or a problem opening your file.",

    heading: "Write to us",
    intro: "Questions about the guide, or a problem opening the file? We'll reply as soon as we can.",
    sections: [
      {
        heading: "If your download isn't working",
        text: ["Check your receipt email first, including the spam folder. If you still can't open the guide, email us with the address you used at checkout and the device you are on. Please don't send card details."]
      },
      {
        heading: "Instagram",
        text: [
          "Maya shares workout ideas at {instagram}.",
          "You may find a quick answer in the [FAQ](faq.html)."
        ]
      }
    ]
  },

  /* ---------- TERMS (terms.html) ---------- */
  // Text in "quotes" is a paragraph. { list: [ ... ] } makes bullet points.
  // If you change the terms or the policy, update "updated" as well.
  terms: {
    browserTitle: "Terms & Conditions | Maya Fit",
    searchDescription: "Terms and conditions for the Maya Fit 7-Day Home Workout and Eating Guide.",
    heading: "Terms & Conditions",
    updated: "Last updated: 22 December 2026",
    intro: "These terms apply to the purchase and use of the **7-Day Home Workout and Eating Guide** (the \"Guide\"), sold through this website. By buying or using the Guide you agree to these terms. If you do not agree, please do not buy it.",
    sections: [
      {
        heading: "1. Who we are",
        text: [
          "The Guide is published as an independent project run by an individual (the \"Publisher\"). No registered company or professional practice stands behind it. \"Maya\" is an AI-generated character and is not a real person, doctor, dietitian or certified trainer."
        ]
      },
      {
        heading: "2. Licence",
        text: [
          "When you buy the Guide you receive a personal, non-exclusive, non-transferable licence to read and use it for your own use. You own no rights in the content itself."
        ]
      },
      {
        heading: "3. No sharing or resale",
        text: [
          "You may not copy, share, post, upload, distribute, sell, rent or otherwise make the Guide available to anyone else, in whole or in part, in any form."
        ]
      },
      {
        heading: "4. Non-refundable",
        text: [
          "The Guide is a digital product delivered immediately. Once a purchase is made it cannot be cancelled, returned, refunded or exchanged, for any reason and regardless of status, including change of mind, dissatisfaction or non-use. Please read the page and these terms before you buy."
        ]
      },
      {
        heading: "5. Health notice",
        text: [
          "The Guide is general wellness information only. It is not medical advice, diagnosis or treatment, and it is not a substitute for advice from a doctor or other qualified health professional. Talk to a doctor before starting any exercise or eating plan, especially if you have a health condition, an injury, a food allergy or intolerance, a digestive condition, or are pregnant, or if you are unsure. Stop immediately if you feel pain, dizziness or discomfort and seek medical help if needed."
        ]
      },
      {
        heading: "6. Assumption of risk and release",
        text: [
          "You use the Guide, and you exercise and eat, entirely at your own risk. To the fullest extent the law allows, the Publisher is not liable for any injury, illness, death, loss or damage of any kind arising from the use of the Guide or from following any exercise or eating suggestion, even if caused by negligence. To the fullest extent the law allows, you release the Publisher from all such claims and agree not to bring any claim or legal action against the Publisher in connection with the Guide.",
          "The Guide is provided \"as is\" with no warranties of any kind, including fitness for a particular purpose."
        ]
      },
      {
        heading: "7. No guaranteed results",
        text: [
          "Results differ from person to person. The Guide makes no promise or guarantee about weight, body shape, health, fitness, income or any other outcome. Any examples shown are illustrations only."
        ]
      },
      {
        heading: "8. Updates",
        text: [
          "The Publisher may update the Guide or these terms from time to time. The terms shown on this website when you buy apply to your purchase."
        ]
      },
      {
        heading: "9. Payments",
        text: [
          "Payments are processed by Dodo Payments, which acts as the merchant of record. Prices are shown in US dollars and taxes may be added at checkout depending on your location. Dodo Payments' own terms and policies apply to the payment itself."
        ]
      },
      {
        heading: "10. Legal rights",
        text: [
          "Nothing in these terms is meant to remove any right that the law in your country does not allow to be removed."
        ]
      },
      {
        heading: "11. Contact",
        text: [
          "Questions about these terms: {email}"
        ]
      }
    ]
  },

  /* ---------- PRIVACY (privacy.html) ---------- */
  privacy: {
    browserTitle: "Privacy Policy | Maya Fit",
    searchDescription: "Privacy policy for the Maya Fit website and the 7-Day Home Workout and Eating Guide.",
    heading: "Privacy Policy",
    updated: "Last updated: 22 December 2026",
    intro: "This policy explains what information is used when you visit this website or buy the **7-Day Home Workout and Eating Guide**. Maya Fit is an independent project run by an individual.",
    sections: [
      {
        heading: "1. Information we receive",
        text: [
          "When you buy the Guide, the payment is handled by Dodo Payments. We receive the details needed to deliver your purchase and answer you, such as your name, email address, country and order information. We do not receive or store your full card or bank details.",
          "If you write to us by email, we receive your email address and the message you send."
        ]
      },
      {
        heading: "2. How we use it",
        text: [
          { list: [
            "to deliver the Guide and confirm your purchase",
            "to answer your questions and give help with your file",
            "to send occasional workout tips and updates, only if you agreed to it at checkout; you can unsubscribe at any time",
            "to keep records that the law may require"
          ] }
        ]
      },
      {
        heading: "3. Sharing",
        text: [
          "We do not sell your information. It is shared only with the services needed to run the shop, such as Dodo Payments for payment, receipts and delivery, and with anyone the law requires us to inform."
        ]
      },
      {
        heading: "4. Website data",
        text: [
          "This website is a simple static site. It does not ask you to create an account. Your hosting provider and your browser may keep basic technical records, such as the pages visited, that are normal for any website."
        ]
      },
      {
        heading: "5. Links to other sites",
        text: [
          "This site links to Instagram and to the Dodo Payments checkout. Those sites have their own privacy practices, and we are not responsible for them."
        ]
      },
      {
        heading: "6. Keeping your information",
        text: [
          "We keep information only as long as needed for the purposes above or as the law requires. We take reasonable care to protect it, but no online service can be completely secure."
        ]
      },
      {
        heading: "7. Your choices",
        text: [
          "You can ask to see, correct or delete the information we hold about you, or stop marketing messages at any time, by writing to us. Some information may be kept where the law requires it or where Dodo Payments needs it for its own records."
        ]
      },
      {
        heading: "8. Children",
        text: [
          "The Guide is for adults. It is not meant for children under 16, and we do not knowingly collect information from them."
        ]
      },
      {
        heading: "9. Changes",
        text: [
          "We may update this policy. The version on this page is the current one."
        ]
      },
      {
        heading: "10. Contact",
        text: [
          "Privacy questions: {email}"
        ]
      }
    ]
  },

  /* ---------- PAGE NOT FOUND (404.html) ---------- */
  notFound: {
    browserTitle: "Page not found | Maya Fit",
    searchDescription: "This page could not be found.",
    heading: "We can't find that page",
    intro: "The link may be old or mistyped.",
    button: { text: "Go to the home page", link: "index.html" }
  }
};
