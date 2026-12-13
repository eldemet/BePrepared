/*
  BePrepared — content (English / Greek)
  Adapted from "Preparing for Crises and Emergencies", Finnish Ministry of the Interior,
  Helsinki 2026, ISBN 978-952-324-809-0 (PDF), licensed CC BY-SA 4.0.
  This adaptation (changes listed on the About screen) is also licensed CC BY-SA 4.0.

  Block types used in topics:
    {p}  paragraph        {h}  sub-heading      {ul} bullet list     {ol} ordered steps
    {dl} [term, text] pairs                     {key} key fact (highlighted)
    {eu} Europe-wide adaptation note             {fi} note on what the Finnish source says
    {sign} civil defence sign figure             {call} 112 call button
*/
window.BP_CONTENT = {
  en: {
    ui: {
      skip: "Skip to content",
      tagline: "Household preparedness for crises and emergencies",
      navHome: "Guide", navNow: "Act now", navList: "Checklist", navCountries: "Countries", navAbout: "About",
      langLabel: "Language",
      alertQ: "Received a warning or hearing a siren?",
      alertBtn: "What to do now",
      heroTitle: "Ready for 72 hours",
      heroText: "Be ready to look after yourself and those around you for at least 3 days. You don't need to do everything at once — even small steps make a difference.",
      people: "People at home", days: "Days", day: "Day", litre: "L", moreCountries: "National advice and shelter maps",
      fewer: "Fewer people", more: "More people",
      waterOut: "litres of drinking water",
      foodOut: "daily food rations that need no cooking",
      calcNote: "Based on at least 3 litres of clean water per person per day. The EU recommends at least 72 hours; some countries advise longer, for example one week in Norway.",
      calcLink: "Open the supplies checklist",
      groupBefore: "Prepare", groupDuring: "In an emergency",
      call112: "Call 112",
      call112Note: "Free emergency number in every EU country",
      allTopics: "All topics", prev: "Previous", next: "Next",
      euLabel: "Across Europe", fiLabel: "In the Finnish source guide",
      signCaption: "International civil defence sign: a blue triangle on an orange background.",
      nowTitle: "Warning? Do this now",
      nowSteps: [
        "Go immediately into the nearest building.",
        "Follow information and instructions from the authorities — on your phone, radio or TV.",
        "Stay indoors until the authorities say it is safe."
      ],
      nowIf: "If the warning is about…",
      nowLinks: [
        ["air-threat", "A threat from the air or drones"],
        ["shelter-indoors", "Smoke, fire or a chemical release"],
        ["cd-shelters", "Going to a civil defence shelter"],
        ["suspicious-object", "A drone or suspicious object you found"]
      ],
      nowAllClear: "When the danger has passed, the authorities give the all-clear through the same channels.",
      listTitle: "Emergency supplies checklist",
      listIntro: "Keep enough essential supplies at home to last at least 3 days. Everyone's needs are different — remember supplies for your pets too.",
      listProgress: "{n} of {t} ready",
      listHousehold: "Your household: {w} litres for {d} days",
      listReset: "Clear all ticks", listResetConfirm: "Press again to clear all ticks",
      listPrint: "Print checklist",
      listSaved: "Your ticks are saved on this device only.",
      ctyTitle: "Advice in your country",
      ctyIntro: "112 is the free emergency number in every EU country and in many other European countries. Each country also publishes its own preparedness advice and warning system — find yours below.",
      ctyLinks: "Links open official websites and need an internet connection.",
      ctyMissing: "Country not listed? Look for your national civil protection authority's website.",
      aboutTitle: "About BePrepared",
      aboutText: "BePrepared is an independent, unofficial app that adapts Finland's household preparedness guide for readers across Europe, in English and Greek. Once opened, it works without an internet connection.",
      aboutWarn: "In an emergency, always follow the instructions of your local authorities. They take precedence over anything in this app.",
      srcTitle: "Original source",
      srcText: "Preparing for Crises and Emergencies. Finnish Ministry of the Interior, Helsinki 2026. ISBN 978-952-324-809-0 (PDF). Produced with the support of the National Emergency Supply Agency.",
      srcGuide: "Full Finnish preparedness guide (suomi.fi)",
      src72: "72 hours — practical advice (72tuntia.fi)",
      licTitle: "Licence",
      licText: "The original guide is licensed under Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0). This adaptation is shared under the same licence.",
      licLink: "Read the CC BY-SA 4.0 licence",
      chgTitle: "Changes made to the original",
      chgList: [
        "Reorganised the guide into app screens and an interactive checklist.",
        "Replaced Finland-only services (the 112 Suomi app, teletext page 112, Yle, Suomi.fi Messages) with Europe-wide information.",
        "Added EU context: the 72-hour recommendation of the EU Preparedness Union Strategy and the EU public warning requirement (Article 110 of the European Electronic Communications Code).",
        "Added floods, earthquakes and heatwaves to the list of hazards, a household water and food calculator, and links to national preparedness advice.",
        "Translated the content into Greek."
      ],
      chgEndorse: "The Finnish Ministry of the Interior has not reviewed or endorsed this adaptation.",
      privTitle: "Privacy",
      privText: "No accounts, no tracking, no data leaves your device. Your language, household size and checklist are stored only in this browser.",
      fontsText: "Typeface: Fira Sans, SIL Open Font License 1.1.",
      version: "Version",
      footer: "Adapted from “Preparing for Crises and Emergencies”, Finnish Ministry of the Interior (CC BY-SA 4.0).",
      footerLink: "Source and licence",
      online: "Online", offline: "Offline — everything here still works",
      ready: "Available offline", preparing: "Saving for offline use…",
      install: "Install app",
      iosInstall: "To install on iPhone or iPad: in Safari, tap Share, then Add to Home Screen.",
      updated: "A new version is ready.", reload: "Reload",
      textSize: "Text size", sizeM: "Standard", sizeL: "Large", sizeXL: "Larger",
      newTab: "(opens in a new tab)",
      calcSay: "{p} people, {d} days: {w} litres of drinking water and {f} daily food rations.",
      calcSay1: "1 person, {d} days: {w} litres of drinking water and {f} daily food rations.",
      listCleared: "All ticks cleared.",
      a11yTitle: "Accessibility",
      navHomeApp: "Home", navSettings: "Settings", back: "Back",
      langOther: "ΕΛ", langOtherName: "Ελληνικά",
      readyTitle: "Your supplies", readyCta: "Open the checklist",
      householdTitle: "Your household",
      countryTitle: "Your country", chooseCountry: "Choose your country for national advice",
      setCountry: "Set as my country", isMyCountry: "This is your country",
      searchCountries: "Search countries", noResults: "No country matches your search.",
      settingsTitle: "Settings", appearance: "Appearance",
      themeSystem: "Device", themeLight: "Light", themeDark: "Dark",
      myCountry: "My country", noCountry: "Not set",
      offlineUse: "Offline use",
      share: "Share BePrepared", shareText: "Household preparedness for crises and emergencies — works without internet.",
      copied: "Link copied.",
      aboutRow: "About, source and licence",
      installTitle: "Install BePrepared", installText: "Add it to your home screen. It opens like an app and works without internet.",
      notNow: "Not now",
      welcomeTitle: "Welcome to BePrepared",
      welcomeText: "Practical advice for crises and emergencies, based on Finland's official household guide and adapted for Europe. Once opened, it works without internet.",
      welcomeCountry: "Your country (optional)", start: "Get started",
      sourceShort: "Source: “Preparing for Crises and Emergencies”, Finnish Ministry of the Interior. Adapted, CC BY-SA 4.0.",
      a11yText: "BePrepared is designed to meet WCAG 2.2 level AA. It works with a keyboard and screen readers, keeps text contrast at 4.5:1 or more, supports text zoom and has its own text-size setting, and follows your device's dark mode, increased-contrast, high-contrast and reduced-motion settings."
    },

    topics: [
      { id: "prepare", group: "before", title: "What to prepare for",
        summary: "What an emergency could mean in daily life, and what preparedness is.",
        blocks: [
          { p: "Across Europe we prepare for many kinds of incidents and emergencies, including storms, floods, wildfires, earthquakes, heatwaves and telecommunications outages. We must also prepare for serious, long-term threats such as pandemics, hybrid influence activities and military threats." },
          { p: "These situations can disrupt daily life in many ways. Authorities, businesses and organisations work together on preparedness, but your own preparedness also matters." },
          { h: "In daily life, an emergency could mean that:" },
          { ul: [
            "the power is off for a long time",
            "the water supply is cut off or the water is unsafe to drink",
            "card payments and banking services are disrupted",
            "phone and internet services stop working",
            "you cannot get to a shop or pharmacy, or some products are unavailable",
            "the authorities tell you to shelter indoors"
          ] },
          { h: "Preparedness means" },
          { dl: [
            ["Knowledge and skills", "You have planned what to do in different incidents and emergencies."],
            ["Supplies", "You have enough water, food, medicines and other essential items for at least three days."],
            ["Helping one another", "You help others and ask for help when you need it."]
          ] },
          { eu: "The EU Preparedness Union Strategy (2025) encourages every household to be able to cope on its own for at least 72 hours, so that emergency services can focus on those most in need." }
        ] },

      { id: "food-water", group: "before", title: "Food and water",
        summary: "If you cannot get to the shops, or the water supply is cut off.",
        blocks: [
          { h: "If you cannot get to the shops" },
          { ul: [
            "Keep enough food at home for at least three days.",
            "Choose foods that keep well and that you can eat without cooking, such as tinned food and crispbread.",
            "Stock foods that you normally eat."
          ] },
          { h: "If your water supply is cut off for several days" },
          { ul: [
            "Keep bottled drinking water at home.",
            "Keep clean buckets or containers with lids for carrying and storing water.",
            "You need water not only for drinking and cooking but also for personal hygiene. Wet wipes and hand sanitiser help when water is unavailable."
          ] },
          { key: "Each person needs at least 3 litres of clean water a day." }
        ] },

      { id: "information", group: "before", title: "Staying informed without phone or internet",
        summary: "Radio, power banks and an agreed meeting place.",
        blocks: [
          { h: "If phone and internet services are down for a long time" },
          { ul: [
            "Get a battery-powered radio or a radio that works without mains electricity. You can also use a car radio.",
            "Get a power bank for your essential devices and keep it charged.",
            "Agree with family and friends where to meet if you cannot contact each other."
          ] },
          { key: "If other communications fail, information about major incidents is broadcast on radio." }
        ] },

      { id: "heat", group: "before", title: "If your home gets cold",
        summary: "Keeping warm when the heating stops.",
        blocks: [
          { ul: [
            "Try to keep one room warm. Close the doors to other rooms.",
            "Put extra rugs on the floor. Cover windows with heavy curtains or blankets.",
            "Dress warmly. You can also use outdoor clothing and blankets."
          ] }
        ] },

      { id: "toilet", group: "before", title: "Using the toilet without water",
        summary: "What to do during a short or long water outage.",
        blocks: [
          { dl: [
            ["Short outage", "Keep using the toilet, but do not flush after every use. Put used toilet paper in the mixed waste bin to prevent blockages."],
            ["Long outage", "Use a bucket with a lid or a dry toilet. When services return to normal, empty the bucket gradually into the toilet, or take it to a collection point according to local instructions."]
          ] },
          { p: "Maintain good hand hygiene. Use hand sanitiser if needed." }
        ] },

      { id: "help", group: "before", title: "Helping each other",
        summary: "Neighbours, family, and supporting children and young people.",
        blocks: [
          { h: "Who could you help, and who could help you?" },
          { ul: [
            "Do not hesitate to ask for help or to offer it.",
            "Does a family member, friend or neighbour need help? They may not know what has happened or what to do. They may not have enough food or water. Even a small act of support makes a difference.",
            "Think about situations where you might need help yourself and who you could ask. It is a good idea to agree this in advance."
          ] },
          { h: "Support children and young people" },
          { ul: [
            "Explain the situation clearly and calmly. Tell them what has happened and what you will do next.",
            "Listen to their questions and answer them. Give them chances to talk about their thoughts and worries. You do not need to know every answer — it is fine to say that you do not know.",
            "Be aware of how news and social media affect them. Disturbing images and videos and a constant stream of news can make them more worried. Talk to them about what they have seen and heard."
          ] }
        ] },

      { id: "wellbeing", group: "before", title: "Looking after your wellbeing",
        summary: "Routines, contact with others and taking breaks from the news.",
        blocks: [
          { p: "Dealing with unexpected events, or coping with uncertainty for a long time, is stressful. In unusual situations it is normal to feel worried, afraid and stressed." },
          { p: "Look after your wellbeing in normal times too. The habits you build will also help you cope in a crisis." },
          { h: "In a crisis" },
          { dl: [
            ["Keep to your daily routines", "Try to sleep and eat regularly. Continue normal daily activities whenever possible. Routines give a sense of security and help you cope."],
            ["Stay in touch with others", "Keep in touch with family, friends and people around you. Spending time together, talking and helping one another supports your wellbeing."],
            ["Do things that help you stay calm", "Physical activity, music, hobbies and other familiar activities can reduce stress and help recovery."],
            ["Follow reliable information, but take breaks", "Enough information helps you make informed decisions. Constantly following news and social media can increase stress."]
          ] }
        ] },

      { id: "warnings", group: "during", title: "How the authorities warn you",
        summary: "Phone alerts, radio, TV and sirens.",
        blocks: [
          { p: "Authorities may issue an emergency warning when a situation threatens life or health or could cause major property damage — for example smoke from a nearby fire, a chemical accident, a flood, a wildfire or a drone carrying explosives." },
          { key: "If you are in the affected area, the warning comes directly to your phone. Most phones display it and sound an alarm automatically." },
          { eu: "Under EU law, every EU country must be able to send public warnings to mobile phones in an affected area (European Electronic Communications Code, Article 110). Many countries use cell broadcast (EU-Alert), under national names such as NL-Alert in the Netherlands or the 112 alerts in Greece; others use SMS or an official app." },
          { h: "Warnings are also issued through" },
          { ul: [
            "your country's official warning app, if there is one",
            "radio",
            "television",
            "the official websites and social media accounts of the authorities"
          ] },
          { p: "Stay up to date. Check official sources of information and follow the news. When the danger has passed, the authorities give the all-clear through the same channels." },
          { h: "Sirens" },
          { p: "Authorities may use outdoor sirens to sound a public warning signal. If you hear it, go indoors immediately. Siren signals differ between countries, so learn the ones used where you live." },
          { fi: "In Finland, the public warning signal is a rising and falling sound that lasts one minute. The all-clear is a continuous sound that lasts one minute." },
          { h: "Check your phone now" },
          { ul: [
            "Keep your phone's software up to date.",
            "Make sure emergency alerts are switched on in your phone's settings.",
            "If your country has an official warning app, install it and allow the permissions it asks for, so that you can use all its features."
          ] }
        ] },

      { id: "shelter-indoors", group: "during", title: "Sheltering indoors",
        summary: "What to do when told to stay inside, or when there is smoke nearby.",
        blocks: [
          { p: "Sheltering indoors can protect you from danger. In certain emergencies the authorities will tell you to shelter indoors. You can shelter at home, at school, at work or in other buildings." },
          { p: "Plan ahead what you and those around you should do. Make sure everyone in your household who may be at home alone knows what to do." },
          { h: "If a warning tells you to shelter indoors, or you hear the warning signal:" },
          { ol: [
            "Go immediately into the nearest building.",
            "Follow information and instructions from the authorities, for example on public radio and TV.",
            "Stay indoors until the authorities say it is safe."
          ] },
          { h: "When told to shelter indoors, or if you notice smoke from a nearby fire:" },
          { ul: [
            "Close doors, windows and air vents. Seal any gaps.",
            "If the building has a mechanical ventilation system, turn it off. Check the building's emergency plan in advance to find out how this is done."
          ] }
        ] },

      { id: "air-threat", group: "during", title: "A threat from the air",
        summary: "Where to go if you are warned about drones or other aerial threats.",
        blocks: [
          { p: "Military use of drones has increased in parts of Europe and its neighbouring areas. Drones carrying explosives can cause dangerous situations." },
          { h: "If you receive an emergency warning about a threat from the air" },
          { dl: [
            ["Indoors", "Stay in the centre of the building, away from windows and doors. In a tall building, move down from the upper floors."],
            ["Outdoors", "If you cannot get into a building, find the safest place nearby."],
            ["In a car or other vehicle", "Leave it and go into the nearest building. If you cannot leave the vehicle safely, for example because of traffic, continue to your destination."]
          ] },
          { h: "Why a drone warning may cover a wide area" },
          { ul: [
            "Drones carrying explosives range from small devices to the size of a small aircraft.",
            "Their routes cannot be predicted.",
            "They may fly low or high, slowly or at very high speed.",
            "Several drones may be flying across a wide area."
          ] }
        ] },

      { id: "suspicious-object", group: "during", title: "If you find a drone or suspicious object",
        summary: "Keep 150 metres away and call 112.",
        blocks: [
          { p: "You may find old ammunition, explosives, crashed drones or drone parts on the ground." },
          { ol: [
            "Do not touch it.",
            "Move at least 150 metres away and warn others.",
            "Call 112."
          ] },
          { call: true },
          { key: "Do not share your location or a photo of the drone on social media." },
          { p: "Drones come in many shapes and sizes. Besides military use, many types of drones are used by the authorities and by hobby flyers. Treat all crashed drones with caution." }
        ] },

      { id: "cd-shelters", group: "during", title: "Civil defence shelters",
        summary: "What shelters are, how they are marked and when to use them.",
        blocks: [
          { p: "Civil defence shelters are designed for wartime use. They have a strong structure, their own ventilation system, an emergency exit and supplies." },
          { p: "A typical shelter is a space in the basement of an apartment building or another large building. Some cities also have large underground shelters." },
          { sign: true },
          { eu: "Shelter arrangements differ between countries. Find out now where your nearest shelter is — many countries offer an official map or app, such as SafeCY in Cyprus or LT72 in Lithuania.", more: "countries" },
          { h: "If you need to take shelter" },
          { ul: [
            "You may be at home, at work, at school or at a leisure activity. Choose a shelter based on where you are at the time.",
            "When the authorities issue a warning, go to the nearest civil defence shelter.",
            "If there is no shelter nearby, go into a building and stay as close as possible to strong structures, for example the centre of the building.",
            "You would usually stay in a shelter only for a short time."
          ] },
          { h: "Pets" },
          { p: "Home is the safest and least stressful place for pets. Leave water available for them in several places." },
          { fi: "In Finland, pets are not allowed in civil defence shelters, but guide dogs and assistance dogs are. Rules vary between countries, so check local advice. Finnish shelters are activated by order of the authorities if there is a threat of war, and not without warning." }
        ] }
    ],

    checklist: [
      "Food that does not need cooking",
      "At least 3 litres of clean water per person per day",
      "Clean containers with lids for storing water",
      "Essential medicines",
      "First aid supplies",
      "A battery-powered radio, or a radio that works without mains electricity",
      "A torch that works without mains electricity",
      "Spare batteries and a charged power bank",
      "Wet wipes and hand sanitiser",
      "A small amount of cash",
      "Iodine tablets — only as recommended by the authorities",
      "Duct tape for sealing windows and doors",
      "A container with a lid for use as a toilet",
      "Food, water and other supplies for your pets"
    ]
  },

  el: {
    ui: {
      skip: "Μετάβαση στο περιεχόμενο",
      tagline: "Ετοιμότητα του νοικοκυριού για κρίσεις και καταστάσεις έκτακτης ανάγκης",
      navHome: "Οδηγός", navNow: "Άμεσα", navList: "Λίστα", navCountries: "Χώρες", navAbout: "Σχετικά",
      langLabel: "Γλώσσα",
      alertQ: "Λάβατε ειδοποίηση ή ακούτε σειρήνα;",
      alertBtn: "Τι κάνω τώρα",
      heroTitle: "Έτοιμοι για 72 ώρες",
      heroText: "Να είστε έτοιμοι να φροντίσετε τον εαυτό σας και όσους είναι γύρω σας για τουλάχιστον 3 ημέρες. Δεν χρειάζεται να τα κάνετε όλα μαζί — ακόμη και μικρά βήματα κάνουν τη διαφορά.",
      people: "Άτομα στο σπίτι", days: "Ημέρες", day: "Ημέρα", litre: "λ", moreCountries: "Εθνικές οδηγίες και χάρτες καταφυγίων",
      fewer: "Λιγότερα άτομα", more: "Περισσότερα άτομα",
      waterOut: "λίτρα πόσιμο νερό",
      foodOut: "ημερήσιες μερίδες τροφίμων χωρίς μαγείρεμα",
      calcNote: "Με βάση τουλάχιστον 3 λίτρα καθαρό νερό ανά άτομο την ημέρα. Η ΕΕ συνιστά τουλάχιστον 72 ώρες· ορισμένες χώρες συνιστούν περισσότερο, για παράδειγμα μία εβδομάδα η Νορβηγία.",
      calcLink: "Άνοιγμα λίστας εφοδίων",
      groupBefore: "Προετοιμασία", groupDuring: "Σε κατάσταση έκτακτης ανάγκης",
      call112: "Κλήση 112",
      call112Note: "Δωρεάν αριθμός έκτακτης ανάγκης σε κάθε χώρα της ΕΕ",
      allTopics: "Όλα τα θέματα", prev: "Προηγούμενο", next: "Επόμενο",
      euLabel: "Στην Ευρώπη", fiLabel: "Στον αρχικό φινλανδικό οδηγό",
      signCaption: "Διεθνές σήμα πολιτικής άμυνας: μπλε τρίγωνο σε πορτοκαλί φόντο.",
      nowTitle: "Ειδοποίηση; Κάντε αυτό τώρα",
      nowSteps: [
        "Μπείτε αμέσως στο πλησιέστερο κτίριο.",
        "Ακολουθήστε τις πληροφορίες και τις οδηγίες των αρχών — στο κινητό, στο ραδιόφωνο ή στην τηλεόραση.",
        "Μείνετε μέσα μέχρι οι αρχές να ανακοινώσουν ότι είναι ασφαλές."
      ],
      nowIf: "Αν η ειδοποίηση αφορά…",
      nowLinks: [
        ["air-threat", "Απειλή από αέρος ή drones"],
        ["shelter-indoors", "Καπνό, φωτιά ή διαρροή χημικών"],
        ["cd-shelters", "Μετάβαση σε καταφύγιο πολιτικής άμυνας"],
        ["suspicious-object", "Drone ή ύποπτο αντικείμενο που βρήκατε"]
      ],
      nowAllClear: "Όταν ο κίνδυνος περάσει, οι αρχές ανακοινώνουν τη λήξη του συναγερμού από τα ίδια κανάλια.",
      listTitle: "Λίστα εφοδίων έκτακτης ανάγκης",
      listIntro: "Να έχετε στο σπίτι αρκετά απαραίτητα εφόδια για τουλάχιστον 3 ημέρες. Οι ανάγκες του καθενός διαφέρουν — μην ξεχάσετε εφόδια και για τα κατοικίδιά σας.",
      listProgress: "{n} από {t} έτοιμα",
      listHousehold: "Για το νοικοκυριό σας: {w} λίτρα για {d} ημέρες",
      listReset: "Καθαρισμός όλων", listResetConfirm: "Πατήστε ξανά για καθαρισμό όλων",
      listPrint: "Εκτύπωση λίστας",
      listSaved: "Οι επιλογές σας αποθηκεύονται μόνο σε αυτή τη συσκευή.",
      ctyTitle: "Οδηγίες στη χώρα σας",
      ctyIntro: "Το 112 είναι ο δωρεάν αριθμός έκτακτης ανάγκης σε κάθε χώρα της ΕΕ και σε πολλές άλλες ευρωπαϊκές χώρες. Κάθε χώρα δημοσιεύει επίσης τις δικές της οδηγίες ετοιμότητας και έχει το δικό της σύστημα ειδοποιήσεων — βρείτε τη δική σας παρακάτω.",
      ctyLinks: "Οι σύνδεσμοι ανοίγουν επίσημους ιστότοπους και χρειάζονται σύνδεση στο διαδίκτυο.",
      ctyMissing: "Δεν βρίσκετε τη χώρα σας; Αναζητήστε τον ιστότοπο της εθνικής αρχής πολιτικής προστασίας.",
      aboutTitle: "Σχετικά με το BePrepared",
      aboutText: "Το BePrepared είναι μια ανεξάρτητη, ανεπίσημη εφαρμογή που προσαρμόζει τον φινλανδικό οδηγό ετοιμότητας νοικοκυριών για αναγνώστες σε όλη την Ευρώπη, στα αγγλικά και στα ελληνικά. Αφού ανοίξει μία φορά, λειτουργεί χωρίς σύνδεση στο διαδίκτυο.",
      aboutWarn: "Σε κατάσταση έκτακτης ανάγκης ακολουθείτε πάντα τις οδηγίες των τοπικών αρχών. Αυτές υπερισχύουν οποιασδήποτε πληροφορίας σε αυτή την εφαρμογή.",
      srcTitle: "Αρχική πηγή",
      srcText: "Preparing for Crises and Emergencies (Προετοιμασία για κρίσεις και καταστάσεις έκτακτης ανάγκης). Υπουργείο Εσωτερικών της Φινλανδίας, Ελσίνκι 2026. ISBN 978-952-324-809-0 (PDF). Με την υποστήριξη του Εθνικού Οργανισμού Εφοδιασμού Έκτακτης Ανάγκης.",
      srcGuide: "Ο πλήρης φινλανδικός οδηγός ετοιμότητας (suomi.fi)",
      src72: "72 ώρες — πρακτικές συμβουλές (72tuntia.fi)",
      licTitle: "Άδεια χρήσης",
      licText: "Ο αρχικός οδηγός διατίθεται με άδεια Creative Commons Αναφορά Δημιουργού – Παρόμοια Διανομή 4.0 (CC BY-SA 4.0). Η παρούσα προσαρμογή διατίθεται με την ίδια άδεια.",
      licLink: "Η άδεια CC BY-SA 4.0",
      chgTitle: "Αλλαγές σε σχέση με το πρωτότυπο",
      chgList: [
        "Ο οδηγός αναδιοργανώθηκε σε οθόνες εφαρμογής με διαδραστική λίστα εφοδίων.",
        "Οι υπηρεσίες που ισχύουν μόνο στη Φινλανδία (εφαρμογή 112 Suomi, σελίδα 112 του teletext, Yle, Suomi.fi Messages) αντικαταστάθηκαν με πληροφορίες για όλη την Ευρώπη.",
        "Προστέθηκε το ευρωπαϊκό πλαίσιο: η σύσταση των 72 ωρών της Στρατηγικής της ΕΕ για την Ένωση Ετοιμότητας και η υποχρέωση δημόσιων προειδοποιήσεων της ΕΕ (άρθρο 110 του Ευρωπαϊκού Κώδικα Ηλεκτρονικών Επικοινωνιών).",
        "Προστέθηκαν πλημμύρες, σεισμοί και καύσωνες στους κινδύνους, υπολογιστής νερού και τροφίμων για το νοικοκυριό και σύνδεσμοι σε εθνικές οδηγίες ετοιμότητας.",
        "Το περιεχόμενο μεταφράστηκε στα ελληνικά."
      ],
      chgEndorse: "Το Υπουργείο Εσωτερικών της Φινλανδίας δεν έχει ελέγξει ούτε εγκρίνει την παρούσα προσαρμογή.",
      privTitle: "Απόρρητο",
      privText: "Χωρίς λογαριασμούς, χωρίς παρακολούθηση· κανένα δεδομένο δεν φεύγει από τη συσκευή σας. Η γλώσσα, το μέγεθος του νοικοκυριού και η λίστα σας αποθηκεύονται μόνο σε αυτό το πρόγραμμα περιήγησης.",
      fontsText: "Γραμματοσειρά: Fira Sans, SIL Open Font License 1.1.",
      version: "Έκδοση",
      footer: "Προσαρμογή από τον οδηγό «Preparing for Crises and Emergencies» του Υπουργείου Εσωτερικών της Φινλανδίας (CC BY-SA 4.0).",
      footerLink: "Πηγή και άδεια",
      online: "Σε σύνδεση", offline: "Εκτός σύνδεσης — όλα εδώ λειτουργούν κανονικά",
      ready: "Διαθέσιμο χωρίς σύνδεση", preparing: "Αποθήκευση για χρήση χωρίς σύνδεση…",
      install: "Εγκατάσταση εφαρμογής",
      iosInstall: "Για εγκατάσταση σε iPhone ή iPad: στο Safari πατήστε Κοινοποίηση και μετά Προσθήκη στην οθόνη Αφετηρίας.",
      updated: "Υπάρχει νέα έκδοση.", reload: "Ανανέωση",
      textSize: "Μέγεθος κειμένου", sizeM: "Κανονικό", sizeL: "Μεγάλο", sizeXL: "Πολύ μεγάλο",
      newTab: "(ανοίγει σε νέα καρτέλα)",
      calcSay: "{p} άτομα, {d} ημέρες: {w} λίτρα πόσιμο νερό και {f} ημερήσιες μερίδες τροφίμων.",
      calcSay1: "1 άτομο, {d} ημέρες: {w} λίτρα πόσιμο νερό και {f} ημερήσιες μερίδες τροφίμων.",
      listCleared: "Όλες οι επιλογές καθαρίστηκαν.",
      a11yTitle: "Προσβασιμότητα",
      navHomeApp: "Αρχική", navSettings: "Ρυθμίσεις", back: "Πίσω",
      langOther: "EN", langOtherName: "English",
      readyTitle: "Τα εφόδιά σας", readyCta: "Άνοιγμα της λίστας",
      householdTitle: "Το νοικοκυριό σας",
      countryTitle: "Η χώρα σας", chooseCountry: "Επιλέξτε τη χώρα σας για εθνικές οδηγίες",
      setCountry: "Ορισμός ως η χώρα μου", isMyCountry: "Αυτή είναι η χώρα σας",
      searchCountries: "Αναζήτηση χώρας", noResults: "Καμία χώρα δεν ταιριάζει με την αναζήτηση.",
      settingsTitle: "Ρυθμίσεις", appearance: "Εμφάνιση",
      themeSystem: "Συσκευή", themeLight: "Ανοιχτό", themeDark: "Σκούρο",
      myCountry: "Η χώρα μου", noCountry: "Δεν έχει οριστεί",
      offlineUse: "Χρήση χωρίς σύνδεση",
      share: "Κοινοποίηση του BePrepared", shareText: "Ετοιμότητα του νοικοκυριού για κρίσεις και καταστάσεις έκτακτης ανάγκης — λειτουργεί χωρίς διαδίκτυο.",
      copied: "Ο σύνδεσμος αντιγράφηκε.",
      aboutRow: "Σχετικά, πηγή και άδεια",
      installTitle: "Εγκαταστήστε το BePrepared", installText: "Προσθέστε το στην αρχική οθόνη. Ανοίγει σαν εφαρμογή και λειτουργεί χωρίς διαδίκτυο.",
      notNow: "Όχι τώρα",
      welcomeTitle: "Καλώς ήρθατε στο BePrepared",
      welcomeText: "Πρακτικές οδηγίες για κρίσεις και καταστάσεις έκτακτης ανάγκης, με βάση τον επίσημο φινλανδικό οδηγό για νοικοκυριά, προσαρμοσμένο για την Ευρώπη. Αφού ανοίξει μία φορά, λειτουργεί χωρίς διαδίκτυο.",
      welcomeCountry: "Η χώρα σας (προαιρετικά)", start: "Ξεκινήστε",
      sourceShort: "Πηγή: «Preparing for Crises and Emergencies», Υπουργείο Εσωτερικών της Φινλανδίας. Προσαρμογή, CC BY-SA 4.0.",
      a11yText: "Το BePrepared είναι σχεδιασμένο σύμφωνα με το πρότυπο WCAG 2.2 επιπέδου AA. Λειτουργεί με πληκτρολόγιο και αναγνώστες οθόνης, διατηρεί αντίθεση κειμένου τουλάχιστον 4,5:1, υποστηρίζει μεγέθυνση κειμένου και έχει δική του ρύθμιση μεγέθους κειμένου, και ακολουθεί τις ρυθμίσεις της συσκευής σας για σκούρο θέμα, αυξημένη αντίθεση, υψηλή αντίθεση και μειωμένη κίνηση."
    },

    topics: [
      { id: "prepare", group: "before", title: "Για τι προετοιμαζόμαστε",
        summary: "Τι μπορεί να σημαίνει μια κρίση στην καθημερινότητα και τι είναι η ετοιμότητα.",
        blocks: [
          { p: "Σε όλη την Ευρώπη προετοιμαζόμαστε για πολλά είδη συμβάντων και καταστάσεων έκτακτης ανάγκης, όπως καταιγίδες, πλημμύρες, πυρκαγιές, σεισμούς, καύσωνες και διακοπές τηλεπικοινωνιών. Πρέπει επίσης να προετοιμαστούμε για σοβαρές, μακροχρόνιες απειλές, όπως πανδημίες, υβριδικές επιχειρήσεις επιρροής και στρατιωτικές απειλές." },
          { p: "Αυτές οι καταστάσεις μπορούν να διαταράξουν την καθημερινότητα με πολλούς τρόπους. Οι αρχές, οι επιχειρήσεις και οι οργανισμοί συνεργάζονται για την ετοιμότητα, αλλά μετράει και η δική σας προετοιμασία." },
          { h: "Στην καθημερινότητα, μια κατάσταση έκτακτης ανάγκης μπορεί να σημαίνει ότι:" },
          { ul: [
            "το ρεύμα είναι κομμένο για μεγάλο διάστημα",
            "η υδροδότηση διακόπτεται ή το νερό δεν είναι ασφαλές για πόση",
            "οι πληρωμές με κάρτα και οι τραπεζικές υπηρεσίες διαταράσσονται",
            "η τηλεφωνία και το διαδίκτυο σταματούν να λειτουργούν",
            "δεν μπορείτε να πάτε σε κατάστημα ή φαρμακείο, ή κάποια προϊόντα δεν υπάρχουν",
            "οι αρχές σάς ζητούν να παραμείνετε σε εσωτερικό χώρο"
          ] },
          { h: "Ετοιμότητα σημαίνει" },
          { dl: [
            ["Γνώσεις και δεξιότητες", "Έχετε σχεδιάσει τι θα κάνετε σε διάφορα συμβάντα και καταστάσεις έκτακτης ανάγκης."],
            ["Εφόδια", "Έχετε αρκετό νερό, τρόφιμα, φάρμακα και άλλα απαραίτητα για τουλάχιστον τρεις ημέρες."],
            ["Αλληλοβοήθεια", "Βοηθάτε τους άλλους και ζητάτε βοήθεια όταν τη χρειάζεστε."]
          ] },
          { eu: "Η Στρατηγική της ΕΕ για την Ένωση Ετοιμότητας (2025) ενθαρρύνει κάθε νοικοκυριό να μπορεί να τα βγάλει πέρα μόνο του για τουλάχιστον 72 ώρες, ώστε οι υπηρεσίες έκτακτης ανάγκης να επικεντρώνονται σε όσους έχουν τη μεγαλύτερη ανάγκη." }
        ] },

      { id: "food-water", group: "before", title: "Τρόφιμα και νερό",
        summary: "Αν δεν μπορείτε να πάτε για ψώνια ή αν κοπεί το νερό.",
        blocks: [
          { h: "Αν δεν μπορείτε να πάτε για ψώνια" },
          { ul: [
            "Να έχετε στο σπίτι αρκετά τρόφιμα για τουλάχιστον τρεις ημέρες.",
            "Επιλέξτε τρόφιμα που διατηρούνται καλά και τρώγονται χωρίς μαγείρεμα, όπως κονσέρβες και παξιμάδια ή κράκερ.",
            "Να έχετε αποθέματα από τρόφιμα που τρώτε συνήθως."
          ] },
          { h: "Αν η υδροδότηση διακοπεί για αρκετές ημέρες" },
          { ul: [
            "Να έχετε εμφιαλωμένο πόσιμο νερό στο σπίτι.",
            "Να έχετε καθαρούς κουβάδες ή δοχεία με καπάκι για τη μεταφορά και την αποθήκευση νερού.",
            "Χρειάζεστε νερό όχι μόνο για πόση και μαγείρεμα αλλά και για την προσωπική υγιεινή. Τα υγρά μαντηλάκια και το αντισηπτικό χεριών βοηθούν όταν δεν υπάρχει νερό."
          ] },
          { key: "Κάθε άτομο χρειάζεται τουλάχιστον 3 λίτρα καθαρό νερό την ημέρα." }
        ] },

      { id: "information", group: "before", title: "Ενημέρωση χωρίς τηλέφωνο και διαδίκτυο",
        summary: "Ραδιόφωνο, φορητός φορτιστής και συμφωνημένο σημείο συνάντησης.",
        blocks: [
          { h: "Αν η τηλεφωνία και το διαδίκτυο δεν λειτουργούν για μεγάλο διάστημα" },
          { ul: [
            "Προμηθευτείτε ραδιόφωνο με μπαταρίες ή ραδιόφωνο που λειτουργεί χωρίς ρεύμα από το δίκτυο. Μπορείτε επίσης να χρησιμοποιήσετε το ραδιόφωνο του αυτοκινήτου.",
            "Προμηθευτείτε φορητό φορτιστή (power bank) για τις απαραίτητες συσκευές σας και κρατήστε τον φορτισμένο.",
            "Συμφωνήστε με την οικογένεια και τους φίλους σας πού θα συναντηθείτε αν δεν μπορείτε να επικοινωνήσετε."
          ] },
          { key: "Αν τα άλλα μέσα επικοινωνίας δεν λειτουργούν, οι πληροφορίες για μεγάλα συμβάντα μεταδίδονται από το ραδιόφωνο." }
        ] },

      { id: "heat", group: "before", title: "Αν το σπίτι κρυώσει",
        summary: "Πώς να μείνετε ζεστοί όταν σταματήσει η θέρμανση.",
        blocks: [
          { ul: [
            "Προσπαθήστε να κρατήσετε ένα δωμάτιο ζεστό. Κλείστε τις πόρτες προς τα άλλα δωμάτια.",
            "Στρώστε επιπλέον χαλιά στο πάτωμα. Καλύψτε τα παράθυρα με βαριές κουρτίνες ή κουβέρτες.",
            "Ντυθείτε ζεστά. Μπορείτε να χρησιμοποιήσετε και ρούχα για έξω και κουβέρτες."
          ] }
        ] },

      { id: "toilet", group: "before", title: "Τουαλέτα χωρίς νερό",
        summary: "Τι να κάνετε σε σύντομη ή παρατεταμένη διακοπή νερού.",
        blocks: [
          { dl: [
            ["Σύντομη διακοπή", "Συνεχίστε να χρησιμοποιείτε την τουαλέτα, αλλά μην τραβάτε το καζανάκι μετά από κάθε χρήση. Ρίχνετε το χρησιμοποιημένο χαρτί υγείας στα σύμμεικτα απορρίμματα για να μη βουλώσουν οι σωλήνες."],
            ["Παρατεταμένη διακοπή", "Χρησιμοποιήστε κουβά με καπάκι ή ξηρή τουαλέτα. Όταν οι υπηρεσίες αποκατασταθούν, αδειάστε τον κουβά σταδιακά στην τουαλέτα ή μεταφέρετέ τον σε σημείο συλλογής σύμφωνα με τις τοπικές οδηγίες."]
          ] },
          { p: "Φροντίστε την καλή υγιεινή των χεριών. Χρησιμοποιήστε αντισηπτικό αν χρειάζεται." }
        ] },

      { id: "help", group: "before", title: "Αλληλοβοήθεια",
        summary: "Γείτονες, οικογένεια και στήριξη παιδιών και νέων.",
        blocks: [
          { h: "Ποιον θα μπορούσατε να βοηθήσετε και ποιος θα μπορούσε να βοηθήσει εσάς;" },
          { ul: [
            "Μη διστάζετε να ζητήσετε ή να προσφέρετε βοήθεια.",
            "Χρειάζεται βοήθεια κάποιο μέλος της οικογένειας, φίλος ή γείτονας; Μπορεί να μην ξέρει τι έχει συμβεί ή τι πρέπει να κάνει. Μπορεί να μην έχει αρκετό φαγητό ή νερό. Ακόμη και μια μικρή στήριξη κάνει τη διαφορά.",
            "Σκεφτείτε σε ποιες περιπτώσεις μπορεί να χρειαστείτε κι εσείς βοήθεια και σε ποιον θα μπορούσατε να απευθυνθείτε. Καλό είναι να το συμφωνήσετε από πριν."
          ] },
          { h: "Στηρίξτε τα παιδιά και τους νέους" },
          { ul: [
            "Εξηγήστε την κατάσταση καθαρά και ήρεμα. Πείτε τους τι έχει συμβεί και τι θα κάνετε στη συνέχεια.",
            "Ακούστε τις ερωτήσεις τους και απαντήστε. Δώστε τους ευκαιρίες να μιλήσουν για τις σκέψεις και τις ανησυχίες τους. Δεν χρειάζεται να ξέρετε όλες τις απαντήσεις — είναι εντάξει να πείτε ότι δεν ξέρετε.",
            "Να έχετε υπόψη πώς τα νέα και τα μέσα κοινωνικής δικτύωσης επηρεάζουν τα παιδιά και τους νέους. Οι σκληρές εικόνες και τα βίντεο και η συνεχής ροή ειδήσεων μπορεί να τους ανησυχήσουν περισσότερο. Συζητήστε μαζί τους για όσα έχουν δει και ακούσει."
          ] }
        ] },

      { id: "wellbeing", group: "before", title: "Φροντίστε τον εαυτό σας",
        summary: "Ρουτίνα, επαφή με άλλους και διαλείμματα από τις ειδήσεις.",
        blocks: [
          { p: "Η αντιμετώπιση απρόοπτων γεγονότων ή η μακροχρόνια αβεβαιότητα προκαλεί άγχος. Σε ασυνήθιστες καταστάσεις είναι φυσιολογικό να νιώθετε ανησυχία, φόβο και άγχος." },
          { p: "Φροντίστε την ευεξία σας και σε κανονικούς καιρούς. Οι συνήθειες που χτίζετε θα σας βοηθήσουν να αντέξετε και σε μια κρίση." },
          { h: "Σε μια κρίση" },
          { dl: [
            ["Κρατήστε την καθημερινή σας ρουτίνα", "Προσπαθήστε να κοιμάστε και να τρώτε τακτικά. Συνεχίστε τις συνηθισμένες δραστηριότητες όποτε είναι δυνατόν. Η ρουτίνα δίνει αίσθημα ασφάλειας και σας βοηθά να αντέξετε."],
            ["Μείνετε σε επαφή με άλλους", "Κρατήστε επαφή με την οικογένεια, τους φίλους και τους ανθρώπους γύρω σας. Ο κοινός χρόνος, η κουβέντα και η αλληλοβοήθεια στηρίζουν την ευεξία σας."],
            ["Κάντε πράγματα που σας ηρεμούν", "Η σωματική άσκηση, η μουσική, τα χόμπι και άλλες οικείες δραστηριότητες μειώνουν το άγχος και βοηθούν στην ανάκαμψη."],
            ["Ενημερώνεστε από αξιόπιστες πηγές, αλλά κάνετε διαλείμματα", "Η επαρκής ενημέρωση σας βοηθά να παίρνετε τεκμηριωμένες αποφάσεις. Η συνεχής παρακολούθηση ειδήσεων και μέσων κοινωνικής δικτύωσης μπορεί όμως να αυξήσει το άγχος."]
          ] }
        ] },

      { id: "warnings", group: "during", title: "Πώς σας ειδοποιούν οι αρχές",
        summary: "Ειδοποιήσεις στο κινητό, ραδιόφωνο, τηλεόραση και σειρήνες.",
        blocks: [
          { p: "Οι αρχές μπορεί να εκδώσουν ειδοποίηση έκτακτης ανάγκης όταν μια κατάσταση απειλεί τη ζωή ή την υγεία ή μπορεί να προκαλέσει μεγάλες υλικές ζημιές — για παράδειγμα καπνός από κοντινή πυρκαγιά, χημικό ατύχημα, πλημμύρα, δασική πυρκαγιά ή drone που μεταφέρει εκρηκτικά." },
          { key: "Αν βρίσκεστε στην πληττόμενη περιοχή, η ειδοποίηση έρχεται απευθείας στο κινητό σας. Τα περισσότερα κινητά την εμφανίζουν και ηχούν αυτόματα." },
          { eu: "Σύμφωνα με το δίκαιο της ΕΕ, κάθε χώρα της ΕΕ πρέπει να μπορεί να στέλνει δημόσιες προειδοποιήσεις στα κινητά τηλέφωνα μιας πληττόμενης περιοχής (Ευρωπαϊκός Κώδικας Ηλεκτρονικών Επικοινωνιών, άρθρο 110). Πολλές χώρες χρησιμοποιούν εκπομπή κυψέλης (EU-Alert), με εθνικές ονομασίες όπως το NL-Alert στις Κάτω Χώρες ή οι ειδοποιήσεις του 112 στην Ελλάδα· άλλες χρησιμοποιούν SMS ή επίσημη εφαρμογή." },
          { h: "Ειδοποιήσεις εκδίδονται επίσης μέσω" },
          { ul: [
            "της επίσημης εφαρμογής ειδοποιήσεων της χώρας σας, αν υπάρχει",
            "του ραδιοφώνου",
            "της τηλεόρασης",
            "των επίσημων ιστοσελίδων και λογαριασμών των αρχών στα μέσα κοινωνικής δικτύωσης"
          ] },
          { p: "Μείνετε ενημερωμένοι. Ελέγχετε τις επίσημες πηγές πληροφόρησης και παρακολουθείτε τις ειδήσεις. Όταν ο κίνδυνος περάσει, οι αρχές ανακοινώνουν τη λήξη του συναγερμού από τα ίδια κανάλια." },
          { h: "Σειρήνες" },
          { p: "Οι αρχές μπορεί να χρησιμοποιήσουν σειρήνες εξωτερικού χώρου για δημόσιο σήμα προειδοποίησης. Αν το ακούσετε, μπείτε αμέσως σε εσωτερικό χώρο. Τα σήματα των σειρήνων διαφέρουν από χώρα σε χώρα, γι’ αυτό μάθετε αυτά που ισχύουν εκεί όπου ζείτε." },
          { fi: "Στη Φινλανδία, το δημόσιο σήμα προειδοποίησης είναι ήχος που ανεβοκατεβαίνει και διαρκεί ένα λεπτό. Το σήμα λήξης κινδύνου είναι συνεχής ήχος διάρκειας ενός λεπτού." },
          { h: "Ελέγξτε το κινητό σας τώρα" },
          { ul: [
            "Κρατάτε ενημερωμένο το λογισμικό του κινητού σας.",
            "Βεβαιωθείτε ότι οι ειδοποιήσεις έκτακτης ανάγκης είναι ενεργοποιημένες στις ρυθμίσεις του τηλεφώνου.",
            "Αν η χώρα σας έχει επίσημη εφαρμογή ειδοποιήσεων, εγκαταστήστε την και επιτρέψτε τις άδειες που ζητά, ώστε να μπορείτε να χρησιμοποιείτε όλες τις λειτουργίες της."
          ] }
        ] },

      { id: "shelter-indoors", group: "during", title: "Παραμονή σε εσωτερικό χώρο",
        summary: "Τι να κάνετε όταν σας ζητούν να μείνετε μέσα ή όταν υπάρχει καπνός κοντά.",
        blocks: [
          { p: "Η παραμονή σε εσωτερικό χώρο μπορεί να σας προστατέψει από τον κίνδυνο. Σε ορισμένες καταστάσεις έκτακτης ανάγκης οι αρχές θα σας ζητήσουν να μείνετε μέσα. Μπορείτε να προφυλαχθείτε στο σπίτι, στο σχολείο, στη δουλειά ή σε άλλα κτίρια." },
          { p: "Σχεδιάστε από πριν τι θα κάνετε εσείς και όσοι είναι γύρω σας. Βεβαιωθείτε ότι όλα τα μέλη του νοικοκυριού που μπορεί να βρεθούν μόνα στο σπίτι ξέρουν τι να κάνουν." },
          { h: "Αν μια ειδοποίηση σας ζητά να μείνετε μέσα ή ακούσετε το σήμα προειδοποίησης:" },
          { ol: [
            "Μπείτε αμέσως στο πλησιέστερο κτίριο.",
            "Ακολουθήστε τις πληροφορίες και τις οδηγίες των αρχών, για παράδειγμα από τη δημόσια ραδιοφωνία και τηλεόραση.",
            "Μείνετε μέσα μέχρι οι αρχές να ανακοινώσουν ότι είναι ασφαλές."
          ] },
          { h: "Όταν οι αρχές σας ζητούν να μείνετε μέσα ή αν αντιληφθείτε καπνό από κοντινή πυρκαγιά:" },
          { ul: [
            "Κλείστε πόρτες, παράθυρα και αεραγωγούς. Σφραγίστε τυχόν κενά.",
            "Αν το κτίριο έχει μηχανικό σύστημα εξαερισμού, απενεργοποιήστε το. Ενημερωθείτε από πριν, από το σχέδιο έκτακτης ανάγκης του κτιρίου, πώς γίνεται αυτό."
          ] }
        ] },

      { id: "air-threat", group: "during", title: "Απειλή από αέρος",
        summary: "Πού να πάτε αν λάβετε ειδοποίηση για drones ή άλλη απειλή από αέρος.",
        blocks: [
          { p: "Η στρατιωτική χρήση drones έχει αυξηθεί σε περιοχές της Ευρώπης και στη γειτονιά της. Τα drones που μεταφέρουν εκρηκτικά μπορούν να προκαλέσουν επικίνδυνες καταστάσεις." },
          { h: "Αν λάβετε ειδοποίηση έκτακτης ανάγκης για απειλή από αέρος" },
          { dl: [
            ["Σε εσωτερικό χώρο", "Μείνετε στο κέντρο του κτιρίου, μακριά από παράθυρα και πόρτες. Σε ψηλό κτίριο, κατεβείτε από τους πάνω ορόφους."],
            ["Σε εξωτερικό χώρο", "Αν δεν μπορείτε να μπείτε σε κτίριο, βρείτε το ασφαλέστερο σημείο κοντά σας."],
            ["Σε αυτοκίνητο ή άλλο όχημα", "Βγείτε από το όχημα και μπείτε στο πλησιέστερο κτίριο. Αν δεν μπορείτε να βγείτε με ασφάλεια, για παράδειγμα λόγω κίνησης, συνεχίστε προς τον προορισμό σας."]
          ] },
          { h: "Γιατί μια ειδοποίηση για drones μπορεί να καλύπτει μεγάλη περιοχή" },
          { ul: [
            "Τα drones με εκρηκτικά ποικίλλουν από μικρές συσκευές έως το μέγεθος μικρού αεροσκάφους.",
            "Οι διαδρομές τους δεν μπορούν να προβλεφθούν.",
            "Μπορεί να πετούν χαμηλά ή ψηλά, αργά ή πολύ γρήγορα.",
            "Πολλά drones μπορεί να πετούν ταυτόχρονα σε μεγάλη περιοχή."
          ] }
        ] },

      { id: "suspicious-object", group: "during", title: "Αν βρείτε drone ή ύποπτο αντικείμενο",
        summary: "Απομακρυνθείτε 150 μέτρα και καλέστε το 112.",
        blocks: [
          { p: "Μπορεί να βρείτε στο έδαφος παλιά πυρομαχικά, εκρηκτικά, πεσμένα drones ή κομμάτια από drones." },
          { ol: [
            "Μην το αγγίζετε.",
            "Απομακρυνθείτε τουλάχιστον 150 μέτρα και προειδοποιήστε τους άλλους.",
            "Καλέστε το 112."
          ] },
          { call: true },
          { key: "Μη δημοσιεύετε την τοποθεσία σας ή φωτογραφία του drone στα μέσα κοινωνικής δικτύωσης." },
          { p: "Τα drones έχουν πολλά σχήματα και μεγέθη. Εκτός από τη στρατιωτική χρήση, πολλοί τύποι drones χρησιμοποιούνται από τις αρχές και από ερασιτέχνες. Να είστε προσεκτικοί με κάθε πεσμένο drone." }
        ] },

      { id: "cd-shelters", group: "during", title: "Καταφύγια πολιτικής άμυνας",
        summary: "Τι είναι, πώς σημαίνονται και πότε τα χρησιμοποιούμε.",
        blocks: [
          { p: "Τα καταφύγια πολιτικής άμυνας είναι σχεδιασμένα για χρήση σε καιρό πολέμου. Έχουν ισχυρή κατασκευή, δικό τους σύστημα εξαερισμού, έξοδο κινδύνου και εφόδια." },
          { p: "Ένα τυπικό καταφύγιο είναι χώρος στο υπόγειο πολυκατοικίας ή άλλου μεγάλου κτιρίου. Ορισμένες πόλεις διαθέτουν και μεγάλα υπόγεια καταφύγια." },
          { sign: true },
          { eu: "Οι ρυθμίσεις για τα καταφύγια διαφέρουν από χώρα σε χώρα. Βρείτε από τώρα πού είναι το πλησιέστερο καταφύγιο — πολλές χώρες διαθέτουν επίσημο χάρτη ή εφαρμογή, όπως το SafeCY στην Κύπρο ή το LT72 στη Λιθουανία.", more: "countries" },
          { h: "Αν χρειαστεί να καταφύγετε" },
          { ul: [
            "Μπορεί να βρίσκεστε στο σπίτι, στη δουλειά, στο σχολείο ή σε δραστηριότητα αναψυχής. Επιλέξτε καταφύγιο ανάλογα με το πού βρίσκεστε εκείνη τη στιγμή.",
            "Όταν οι αρχές εκδώσουν προειδοποίηση, πηγαίνετε στο πλησιέστερο καταφύγιο πολιτικής άμυνας.",
            "Αν δεν υπάρχει καταφύγιο κοντά, μπείτε σε κτίριο και μείνετε όσο το δυνατόν πιο κοντά σε ισχυρά δομικά στοιχεία, για παράδειγμα στο κέντρο του κτιρίου.",
            "Συνήθως η παραμονή σε καταφύγιο διαρκεί μόνο για μικρό χρονικό διάστημα."
          ] },
          { h: "Κατοικίδια" },
          { p: "Το σπίτι είναι το ασφαλέστερο και λιγότερο αγχωτικό μέρος για τα κατοικίδια. Αφήστε τους νερό σε αρκετά σημεία." },
          { fi: "Στη Φινλανδία τα κατοικίδια δεν επιτρέπονται στα καταφύγια πολιτικής άμυνας, εκτός από σκύλους-οδηγούς και σκύλους βοήθειας. Οι κανόνες διαφέρουν από χώρα σε χώρα, γι’ αυτό ελέγξτε τις τοπικές οδηγίες. Τα φινλανδικά καταφύγια ενεργοποιούνται με εντολή των αρχών αν υπάρξει απειλή πολέμου, και όχι χωρίς προειδοποίηση." }
        ] }
    ],

    checklist: [
      "Τρόφιμα που δεν χρειάζονται μαγείρεμα",
      "Τουλάχιστον 3 λίτρα καθαρό νερό ανά άτομο την ημέρα",
      "Καθαρά δοχεία με καπάκι για αποθήκευση νερού",
      "Απαραίτητα φάρμακα",
      "Είδη πρώτων βοηθειών",
      "Ραδιόφωνο με μπαταρίες ή ραδιόφωνο που λειτουργεί χωρίς ρεύμα από το δίκτυο",
      "Φακός που λειτουργεί χωρίς ρεύμα από το δίκτυο",
      "Εφεδρικές μπαταρίες και φορτισμένος φορητός φορτιστής (power bank)",
      "Υγρά μαντηλάκια και αντισηπτικό χεριών",
      "Μικρό ποσό σε μετρητά",
      "Δισκία ιωδίου — μόνο σύμφωνα με τις συστάσεις των αρχών",
      "Υφασμάτινη ταινία (duct tape) για σφράγισμα παραθύρων και θυρών",
      "Δοχείο με καπάκι για χρήση ως τουαλέτα",
      "Τροφή, νερό και άλλα εφόδια για τα κατοικίδιά σας"
    ]
  }
};

/* National preparedness advice. Links checked December 2026. */
window.BP_COUNTRIES = [
  { id: "eu", name: { en: "European Union", el: "Ευρωπαϊκή Ένωση" },
    org: { en: "European Commission — EU Civil Protection", el: "Ευρωπαϊκή Επιτροπή — Πολιτική Προστασία της ΕΕ" },
    links: [{ label: { en: "Preparedness and 72-hour guidelines", el: "Ετοιμότητα και οδηγίες για τις 72 ώρες" }, url: "https://civil-protection-humanitarian-aid.ec.europa.eu/what/civil-protection/preparedness_en" }] },
  { id: "at", name: { en: "Austria", el: "Αυστρία" },
    org: { en: "Austrian Civil Protection Association", el: "Αυστριακή Ένωση Πολιτικής Προστασίας" },
    links: [{ label: { en: "Household stockpiling advice (German)", el: "Συμβουλές για αποθέματα (γερμανικά)" }, url: "https://www.zivilschutzverband.at" }],
    note: { en: "Phone warnings: AT-Alert.", el: "Ειδοποιήσεις στο κινητό: AT-Alert." } },
  { id: "cy", name: { en: "Cyprus", el: "Κύπρος" },
    org: { en: "Cyprus Civil Defence", el: "Πολιτική Άμυνα Κύπρου" },
    links: [
      { label: { en: "SafeCY shelter finder — Android", el: "SafeCY εύρεση καταφυγίων — Android" }, url: "https://play.google.com/store/apps/details?id=com.moi.safecy" },
      { label: { en: "SafeCY shelter finder — iPhone", el: "SafeCY εύρεση καταφυγίων — iPhone" }, url: "https://apps.apple.com/cy/app/safecy/id6746747464" }
    ],
    tel: [{ label: { en: "Civil Defence operations centre", el: "Κέντρο επιχειρήσεων Πολιτικής Άμυνας" }, nums: ["+35722403451", "+35722403452"], show: ["22 403451", "22 403452"] }] },
  { id: "dk", name: { en: "Denmark", el: "Δανία" },
    org: { en: "Danish authorities (brs.dk)", el: "Δανικές αρχές (brs.dk)" },
    links: [{ label: { en: "Prepared for crises", el: "Προετοιμασμένοι για κρίσεις" }, url: "https://brs.dk/en/prepared" }] },
  { id: "ee", name: { en: "Estonia", el: "Εσθονία" },
    org: { en: "Estonian Rescue Board", el: "Εσθονική Υπηρεσία Διάσωσης" },
    links: [
      { label: { en: "Ole valmis! (Be ready!) guide and app", el: "Οδηγός και εφαρμογή Ole valmis! (Να είστε έτοιμοι!)" }, url: "https://www.olevalmis.ee" },
      { label: { en: "Crisis information (kriis.ee)", el: "Πληροφορίες για κρίσεις (kriis.ee)" }, url: "https://www.kriis.ee" }
    ],
    note: { en: "Phone warnings: EE-ALARM. State helpline 1247.", el: "Ειδοποιήσεις στο κινητό: EE-ALARM. Κρατική γραμμή βοήθειας 1247." } },
  { id: "fi", name: { en: "Finland", el: "Φινλανδία" },
    org: { en: "Ministry of the Interior (source of this app)", el: "Υπουργείο Εσωτερικών (πηγή της εφαρμογής)" },
    links: [
      { label: { en: "Preparedness guide (suomi.fi)", el: "Οδηγός ετοιμότητας (suomi.fi)" }, url: "https://suomi.fi/preparedness" },
      { label: { en: "72 hours — practical advice", el: "72 ώρες — πρακτικές συμβουλές" }, url: "https://72tuntia.fi/en/" }
    ],
    note: { en: "Warning app: 112 Suomi.", el: "Εφαρμογή ειδοποιήσεων: 112 Suomi." } },
  { id: "fr", name: { en: "France", el: "Γαλλία" },
    org: { en: "French Government — “Tous responsables” guide", el: "Γαλλική κυβέρνηση — οδηγός «Tous responsables»" },
    links: [{ label: { en: "Risks and preparedness (French)", el: "Κίνδυνοι και ετοιμότητα (γαλλικά)" }, url: "https://www.info.gouv.fr/risques" }],
    note: { en: "Phone warnings: FR-Alert.", el: "Ειδοποιήσεις στο κινητό: FR-Alert." } },
  { id: "de", name: { en: "Germany", el: "Γερμανία" },
    org: { en: "Federal Office of Civil Protection (BBK)", el: "Ομοσπονδιακή Υπηρεσία Πολιτικής Προστασίας (BBK)" },
    links: [{ label: { en: "Preparing for crises and disasters (German)", el: "Προετοιμασία για κρίσεις και καταστροφές (γερμανικά)" }, url: "https://www.bbk.bund.de/ratgeber" }],
    note: { en: "Warning app: NINA.", el: "Εφαρμογή ειδοποιήσεων: NINA." } },
  { id: "gr", name: { en: "Greece", el: "Ελλάδα" },
    org: { en: "Ministry for Climate Crisis and Civil Protection", el: "Υπουργείο Κλιματικής Κρίσης και Πολιτικής Προστασίας" },
    links: [{ label: { en: "112 emergency alerts and protection guidelines", el: "Ειδοποιήσεις 112 και οδηγίες προστασίας" }, url: { en: "https://civilprotection.gov.gr/en/112", el: "https://civilprotection.gov.gr/112" } }],
    note: { en: "112 alerts arrive by cell broadcast, SMS and email.", el: "Οι ειδοποιήσεις του 112 έρχονται με εκπομπή κυψέλης, SMS και email." } },
  { id: "lv", name: { en: "Latvia", el: "Λετονία" },
    org: { en: "Ministry of Defence", el: "Υπουργείο Άμυνας" },
    links: [{ label: { en: "What to do in the first 72 hours (PDF)", el: "Τι να κάνετε τις πρώτες 72 ώρες (PDF)" }, url: "https://www.mod.gov.lv/sites/mod/files/document/72H%20buklets_ENG_WEB_2024.pdf" }] },
  { id: "lt", name: { en: "Lithuania", el: "Λιθουανία" },
    org: { en: "LT72 — official preparedness website", el: "LT72 — επίσημος ιστότοπος ετοιμότητας" },
    links: [{ label: { en: "Preparedness advice and shelter map", el: "Οδηγίες ετοιμότητας και χάρτης καταφυγίων" }, url: "https://lt72.lt/?lang=en" }] },
  { id: "nl", name: { en: "Netherlands", el: "Κάτω Χώρες" },
    org: { en: "Denk vooruit (Think ahead)", el: "Denk vooruit (Σκεφτείτε μπροστά)" },
    links: [{ label: { en: "Be prepared for an emergency", el: "Προετοιμασία για έκτακτη ανάγκη" }, url: "https://english.denkvooruit.nl" }],
    note: { en: "Phone warnings: NL-Alert.", el: "Ειδοποιήσεις στο κινητό: NL-Alert." } },
  { id: "no", name: { en: "Norway", el: "Νορβηγία" },
    org: { en: "Directorate for Civil Protection (DSB)", el: "Διεύθυνση Πολιτικής Προστασίας (DSB)" },
    links: [{ label: { en: "Self-preparedness advice", el: "Συμβουλές αυτοπροστασίας" }, url: "https://www.sikkerhverdag.no/en/" }],
    note: { en: "Norway recommends being self-sufficient for one week.", el: "Η Νορβηγία συνιστά αυτάρκεια για μία εβδομάδα." } },
  { id: "pl", name: { en: "Poland", el: "Πολωνία" },
    org: { en: "Government Centre for Security (RCB)", el: "Κυβερνητικό Κέντρο Ασφάλειας (RCB)" },
    links: [{ label: { en: "Safety handbook (crisis and war guide)", el: "Εγχειρίδιο ασφάλειας (οδηγός για κρίση και πόλεμο)" }, url: "https://www.gov.pl/web/rcb-en/crisis-and-war-guide" }] },
  { id: "se", name: { en: "Sweden", el: "Σουηδία" },
    org: { en: "Swedish Civil Defence and Resilience Agency", el: "Σουηδική Υπηρεσία Πολιτικής Άμυνας και Ανθεκτικότητας" },
    links: [{ label: { en: "Brochure: In case of crisis or war", el: "Φυλλάδιο: Σε περίπτωση κρίσης ή πολέμου" }, url: "https://www.mcf.se/en/advice-for-individuals/the-brochure-in-case-of-crisis-or-war/" }] },
  { id: "ch", name: { en: "Switzerland", el: "Ελβετία" },
    org: { en: "Federal Office for Civil Protection — Alertswiss", el: "Ομοσπονδιακή Υπηρεσία Πολιτικής Προστασίας — Alertswiss" },
    links: [{ label: { en: "Alertswiss: alerts and emergency plan", el: "Alertswiss: ειδοποιήσεις και σχέδιο έκτακτης ανάγκης" }, url: "https://www.alert.swiss/en.html" }],
    note: { en: "Warning app: Alertswiss.", el: "Εφαρμογή ειδοποιήσεων: Alertswiss." } }
];
