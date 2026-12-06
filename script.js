/*
    Tatsiana Rukhlenko landing page behavior.

    The page stays intentionally simple:
    - no external JavaScript dependencies,
    - no analytics,
    - no backend form submission,
    - language switching happens in the browser.
*/

document.addEventListener('DOMContentLoaded', () => {
    const supportedLanguages = ['en', 'de'];
    const defaultLanguage = 'en';

    /*
        Centralized translation data keeps the HTML clean.
        Each key matches a data-i18n attribute in the public HTML pages.
    */
    const translations = {
        de: {
            skipLink: 'Zum Inhalt springen',
            navServices: 'Mein Ansatz',
            navProcess: 'Der Ablauf',
            navAbout: 'Über mich',
            navFaq: 'FAQ',
            navContact: 'Kontakt',
            navHome: 'Startseite',
            navCta: 'Kennenlerngespräch',
            heroEyebrow: 'Tatsiana Rukhlenko Fitness Coaching',
            heroTitle: 'Ein starker und beweglicher Körper für ein Leben voller Möglichkeiten.',
            heroLead: 'Ich helfe vielbeschäftigten Frauen, sich frei zu bewegen und sich in ihrem Körper stark und selbstbewusst zu fühlen.',
            heroPrimary: 'Kennenlerngespräch',
            heroFact1: 'Online oder vor Ort',
            heroFact2: '1:1-Coaching',
            heroFact3: 'Training & Ernährung',
            heroFact4: 'Individueller Ansatz',
            mobileCtaPrimary: 'Termin buchen',
            mobileCtaEmail: 'E-Mail',
            forYouTitle: 'Hast du es satt, dich von deinem Körper ausgebremst zu fühlen?',
            forYouLead: 'Mit mir an deiner Seite kannst du:',
            benefit1: 'Deinen Rücken stärken und langes Sitzen ausgleichen',
            benefit2: 'Deine Haltung verbessern und dich in deinem Körper selbstbewusster fühlen',
            benefit3: 'Tiefe Muskulatur aufbauen, damit sich dein Körper als Einheit bewegt',
            benefit4: 'Deinem Körper vertrauen lernen und Freude an Bewegung finden',
            benefit5: 'Alles tun können, was du liebst, ohne dich von deinem Körper eingeschränkt zu fühlen',
            servicesTitle: 'Mein Ansatz',
            coachingTitle: 'Davon profitierst du:',
            coachingStartTitle: 'Ein persönlicher Start',
            coachingStartText: 'Ein 1:1-Onboarding-Call, in dem wir gemeinsam alle Bereiche des Coachings durchgehen, zum Beispiel deinen individuellen Trainingsplan, die Tracking-Funktionen und die Ernährung. Zusammen legen wir deine Ziele fest, und ich zeige dir den Weg, wie du sie erreichst.',
            coachingPlanTitle: 'Passt leicht in deinen Alltag',
            coachingPlanText: 'Ich biete dir einen flexiblen Ansatz: Du entscheidest, ob du zu Hause oder im Fitnessstudio trainierst.',
            coachingExercisesTitle: 'Sorgfältig zusammengestellter Trainingsplan',
            coachingExercisesText: 'Gezielt ausgewählte Übungen, abgestimmt auf deine individuellen Bedürfnisse: Mobility- und Krafttraining kombiniert, mit progressiver Belastungssteigerung.',
            coachingFeedbackTitle: 'Feedback und 1:1-Training',
            coachingFeedbackText: 'Feedback zu deiner Technik, live oder per Video, und feste Termine für 1:1-Personal-Training, online oder vor Ort.',
            coachingNutritionTitle: 'Ernährung leicht gemacht',
            coachingNutritionText: 'Gemeinsam legen wir deine Ernährungsziele fest. Du bekommst einfache Tools, um sie zu tracken, und leicht umsetzbare Anpassungen auf Basis deiner Ernährungsanalyse.',
            coachingSupportTitle: 'Tägliche Begleitung und Motivation',
            coachingSupportText: 'Täglicher Chat-Support und ein wöchentlicher Check-in in der App: Rückblick, neue Wochenziele und Feedback, bei Bedarf mit einem 10-minütigen Call.',
            servicesLead: 'Ich zeige dir, wie du Fitness und Ernährung effektiv, gesund und mit Freude angehst.',
            servicesCta: 'Kennenlerngespräch',
            mobilityServicesTitle: 'Mobility-Fokus',
            processEyebrow: 'Ablauf',
            processTitle: 'Vom ersten Kontakt bis zur langfristigen Zusammenarbeit.',
            processOneTitle: 'Kennenlernen',
            processOneText: 'Ein kurzes Telefonat (15 Min.): Du erzählst mir von deinen Zielen und Erwartungen, und wir entscheiden, ob eine Zusammenarbeit passen könnte.',
            processTwoTitle: 'Dein persönlicher Ansatz',
            processTwoText: 'In einem Videocall (30 Min.) stelle ich dir einen Ansatz vor, der auf deine Bedürfnisse zugeschnitten ist, und du entscheidest, ob er zu dir passt.',
            processThreeTitle: '1:1-Onboarding',
            processThreeText: 'In der Onboarding-Session (online oder vor Ort) gehen wir deinen Trainingsplan gemeinsam durch. Ich gebe dir alle Werkzeuge an die Hand, die du für die bestmöglichen Ergebnisse brauchst: Trainingsprogramm, Ernährung, Gewohnheiten, Tracking und mehr.',
            processFourTitle: 'Langfristige Zusammenarbeit',
            processFourText: 'Ich bin für dich da: Ich motiviere dich, beantworte deine Fragen, korrigiere deine Technik und passe dein Trainingsprogramm laufend an.',
            aboutEyebrow: 'Über mich',
            aboutTitle: 'Gib deinem Körper die Bewegung, die er verdient, und erlebe, wie sich dein Leben zum Besseren verändert.',
            aboutTextOne: 'Viele Jahre lang habe ich gegen meinen Körper trainiert statt mit ihm: zu intensiv, zu oft, ohne genug Erholung, ohne klare Struktur und ohne auf meine Ernährung zu achten.',
            aboutTextTwo: 'Die Ausbildung zur zertifizierten Personal Trainerin hat meinen Blick auf Training verändert. Ich habe gelernt, effektiv, gesund und mit Freude zu trainieren: mit weniger Quälerei, aber mehr Spaß und besseren Ergebnissen.',
            aboutTextThree: '2025 habe ich Calisthenics für mich entdeckt, und es ist schnell meine liebste Form des Krafttrainings geworden. Damit fühle ich mich stark und selbstbewusst in meinem Körper. Zusammen mit regelmäßigem Mobility-Training kann ich mich heute frei bewegen und habe mir einen Körper aufgebaut, auf den ich mich verlassen kann.',
            aboutTextFour: 'Genau dabei möchte ich auch dich unterstützen.',
            certTitle: 'Qualifikationen',
            certPersonal: 'Personal Trainerin',
            certGroup: 'Group-Fitness-Trainerin',
            certPilates: 'Pilates-Trainerin',
            certZumba: 'Zumba-Trainerin',
            faqEyebrow: 'FAQ',
            faqOneQuestion: 'Brauche ich ein bestimmtes Fitnesslevel?',
            faqOneAnswer: 'Auf keinen Fall. Ich helfe dir gern dabei, bei null anzufangen.',
            faqTwoQuestion: 'Brauche ich eine Mitgliedschaft im Fitnessstudio?',
            faqTwoAnswer: 'Nein. Dein Training lässt sich so anpassen, dass du zu Hause trainieren kannst. Wenn du lieber ins Fitnessstudio gehst, passen wir deinen Plan natürlich daran an.',
            faqThreeQuestion: 'Brauche ich Equipment?',
            faqThreeAnswer: 'Das hängt von deinem Level und deinen Zielen ab. Auch wenn du Equipment brauchst, bleibt es sehr überschaubar, zum Beispiel Widerstandsbänder oder Kurzhanteln.',
            faqCostQuestion: 'Was kostet das Coaching?',
            faqCostAnswer: 'Ich biete verschiedene Pakete und Ansätze an, je nach deiner aktuellen Situation. Alles über den Ansatz und die Kosten erfährst du im 30-minütigen Videocall.',
            faqDecisionQuestion: 'Muss ich mich direkt nach dem ersten Gespräch entscheiden?',
            faqDecisionAnswer: 'Nein, überhaupt nicht. Im 15-minütigen Telefonat bekommst du einen ersten Eindruck und erzählst mir von deinen aktuellen Zielen. Danach bekommst du im 30-minütigen Videocall mehr Informationen und ein Angebot, das auf dich zugeschnitten ist.',
            faqFiveQuestion: 'In welcher Sprache findet das Coaching statt?',
            faqFiveAnswer: 'Auf Deutsch oder Englisch, ganz wie du möchtest.',
            contactEyebrow: 'Kontakt',
            bookingTitle: 'Buche dein kostenloses Kennenlerngespräch',
            bookingLead: 'Wähle in meinem Kalender einen Termin, der dir passt.',
            bookingConsentText: 'Der Kalender wird von Calendly (USA) bereitgestellt und erst geladen, wenn du auf den Button klickst. Calendly kann dann Cookies setzen und Daten wie deine IP-Adresse verarbeiten. Deine Auswahl wird auf diesem Gerät gespeichert, damit der Kalender beim nächsten Besuch direkt erscheint. Du kannst ihn jederzeit wieder ausblenden.',
            bookingHide: 'Kalender ausblenden und Auswahl vergessen',
            bookingPrivacyLink: 'Mehr in der Datenschutzerklärung',
            bookingButton: 'Kalender anzeigen',
            bookingExternal: 'Calendly in neuem Tab öffnen',
            impressumTitle: 'Impressum',
            impressumProvider: 'Angaben gemäß § 5 DDG',
            legalContact: 'Kontakt',
            privacyTitle: 'Datenschutzerklärung',
            privacyPageEyebrow: 'Datenschutz',
            privacyPageIntro: 'Hier erfährst du, welche Daten beim Besuch dieser Website verarbeitet werden und welche Rechte du hast.',
            privacyControllerHeading: 'Verantwortliche',
            privacyOverviewHeading: 'Überblick',
            privacyEmailHeading: 'Kontakt per E-Mail',
            privacyCalendlyHeading: 'Terminbuchung mit Calendly',
            privacyStorageHeading: 'Gespeicherte Einstellungen',
            privacyRightsHeading: 'Deine Rechte',
            privacyHostingHeading: 'Hosting und Server-Log-Dateien',
            privacyHosting: 'Diese Website wird bei GitHub Pages gehostet (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Wenn du die Website aufrufst, speichert GitHub automatisch technische Daten in sogenannten Server-Log-Dateien, zum Beispiel deine IP-Adresse, Datum und Uhrzeit des Aufrufs, die aufgerufene Seite, die zuvor besuchte Seite sowie Browsertyp und Betriebssystem. Das ist technisch nötig, um die Website auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übermittelt werden.',
            privacyHostingMore: 'Mehr dazu in der Datenschutzerklärung von GitHub:',
            privacySslHeading: 'SSL- bzw. TLS-Verschlüsselung',
            privacySsl: 'Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennst du am Schloss-Symbol und an „https://“ in der Adresszeile deines Browsers. So können Daten, die du an diese Website überträgst, nicht von Dritten mitgelesen werden.',
            privacyInstagramHeading: 'Link zu Instagram',
            privacyInstagram: 'Auf dieser Website verlinke ich mein Instagram-Profil. Das ist ein einfacher Link und kein eingebettetes Plugin: Beim Aufruf dieser Website werden keine Daten an Instagram übertragen. Erst wenn du auf den Link klickst, öffnet sich Instagram (Meta Platforms Ireland Limited), und es gilt dessen Datenschutzerklärung.',
            privacyRetentionHeading: 'Speicherdauer',
            privacyRetention: 'Soweit oben keine genauere Speicherdauer genannt ist, speichere ich personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck nötig ist. Wenn du die Löschung verlangst oder eine Einwilligung widerrufst, lösche ich deine Daten, sofern keine gesetzlichen Aufbewahrungsfristen (zum Beispiel aus dem Steuerrecht) dagegensprechen.',
            privacyObjectionHeading: 'Widerspruchsrecht',
            privacyObjection: 'Wenn ich Daten auf Grundlage meines berechtigten Interesses verarbeite (Art. 6 Abs. 1 lit. f DSGVO), kannst du dieser Verarbeitung jederzeit aus Gründen widersprechen, die sich aus deiner besonderen Situation ergeben (Art. 21 DSGVO). Ich verarbeite deine Daten dann nicht mehr, es sei denn, ich kann zwingende schutzwürdige Gründe nachweisen, die deine Interessen überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.',
            privacyIntro: 'Diese Website verwendet keine Analyse- oder Marketing-Tools. Beim Aufruf der Seite werden keine Cookies gesetzt. Schriften und Symbole sind direkt auf dieser Website gespeichert und werden nicht von fremden Servern geladen.',
            privacyEmail: 'Wenn du mir eine E-Mail schreibst, verarbeite ich deine Angaben (zum Beispiel Name, E-Mail-Adresse und Inhalt der Nachricht), um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO). Ich lösche diese Daten, sobald sie dafür nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten bestehen.',
            privacyCalendly: 'Für die Terminbuchung nutze ich Calendly (Calendly LLC, USA). Der Kalender wird erst geladen, wenn du auf „Kalender anzeigen“ klickst. Mit diesem Klick willigst du ein, dass Calendly Cookies setzt und Daten wie deine IP-Adresse und deine Buchungsangaben verarbeitet (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Dabei können Daten in die USA übermittelt werden; Calendly ist nach dem EU-US Data Privacy Framework zertifiziert. Du kannst deine Einwilligung jederzeit widerrufen, indem du auf „Kalender ausblenden und Auswahl vergessen“ klickst.',
            privacyStorage: 'Im Speicher deines Browsers werden nur zwei Einstellungen abgelegt: deine Sprachauswahl, wenn du die Sprache wechselst, und deine Entscheidung zum Kalender. Diese Angaben bleiben auf deinem Gerät und werden nicht an mich gesendet.',
            privacyRights: 'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine Einwilligung kannst du jederzeit für die Zukunft widerrufen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.',
            footerTagline: 'Mobility & Fitness Coaching für mehr Bewegungsfreiheit im Alltag.',
            footerImpressum: 'Impressum',
            footerPrivacy: 'Datenschutz',
            legalHomeLabel: 'Tatsi in motion – Zur Startseite von Tatsiana Rukhlenko',
            legalPageEyebrow: 'Anbieterkennzeichnung',
            legalPageTitle: 'Impressum',
            legalPageIntro: 'Hier findest du die gesetzlichen Angaben zu dieser Website.',
            legalProviderHeading: 'Angaben gemäß § 5 DDG',
            legalCountry: 'Deutschland',
            legalContactPhoneLabel: 'Mobil:',
            legalContactEmailLabel: 'E-Mail:',
            legalContactInstagramLabel: 'Instagram:',
            legalWIdHeading: 'Wirtschafts-Identifikationsnummer',
            legalWIdText: 'Wirtschafts-Identifikationsnummer gemäß § 139c Abgabenordnung: DE427668029-00001',
            legalResponsibleHeading: 'Verantwortlich für den Inhalt',
            legalConsumerHeading: 'Verbraucherstreitbeilegung',
            legalConsumerText: 'Ich bin nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
            legalContentLiabilityHeading: 'Haftung für Inhalte',
            legalContentLiabilityText: 'Als Diensteanbieterin bin ich für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Ich bemühe mich, die Inhalte aktuell und korrekt zu halten. Eine Gewähr für Vollständigkeit, Richtigkeit und Aktualität wird jedoch nicht übernommen.',
            legalLinksLiabilityHeading: 'Haftung für Links',
            legalLinksLiabilityText: 'Diese Website kann Links zu externen Websites Dritter enthalten, auf deren Inhalte ich keinen Einfluss habe. Für diese fremden Inhalte ist der jeweilige Anbieter oder Betreiber der verlinkten Seite verantwortlich. Wenn mir Rechtsverletzungen bekannt werden, entferne ich die entsprechenden Links umgehend.',
            legalCopyrightHeading: 'Urheberrecht',
            legalCopyrightText: 'Die auf dieser Website erstellten Inhalte, Texte, Bilder und Gestaltungen unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung oder sonstige Nutzung außerhalb der Grenzen des Urheberrechts benötigen die vorherige Zustimmung der jeweiligen Rechteinhaberin.',
            legalPhotoCredit: 'Bildnachweis: Fotos von Tatsiana Rukhlenko beziehungsweise mit Zustimmung für diese Website bereitgestellte Trainerfotos.',
            legalBackHome: 'Zurück zur Startseite',
            legalPrivacyLink: 'Datenschutzerklärung'
        },
        en: {
            skipLink: 'Skip to content',
            navServices: 'My approach',
            navProcess: 'The process',
            navAbout: 'About me',
            navFaq: 'FAQ',
            navContact: 'Contact',
            navHome: 'Homepage',
            navCta: 'Free consultation',
            heroEyebrow: 'Tatsiana Rukhlenko Fitness Coaching',
            heroTitle: 'Build a body that keeps up with the life you want.',
            heroLead: 'I help busy women move freely and feel strong and confident in their bodies.',
            heroPrimary: 'Free consultation',
            heroFact1: 'Online or in person',
            heroFact2: '1:1 coaching',
            heroFact3: 'Training & nutrition',
            heroFact4: 'Individual approach',
            mobileCtaPrimary: 'Book a time',
            mobileCtaEmail: 'Email',
            forYouTitle: 'Tired of feeling held back by your body?',
            forYouLead: 'Working with me will help you:',
            benefit1: 'Strengthen your back and balance out long hours of sitting',
            benefit2: 'Improve your posture and feel more confident in your body',
            benefit3: 'Build deep muscles that help your body move together as a whole',
            benefit4: 'Learn to trust your body and find joy in movement',
            benefit5: 'Be able to do all the activities you love without feeling restricted by your body',
            servicesTitle: 'My approach',
            coachingTitle: 'You will benefit from:',
            coachingStartTitle: 'A personal start',
            coachingStartText: 'A 1:1 onboarding call where we go through all parts of the coaching together, such as your individual training plan, the tracking features, and nutrition. Together we set your goals, and I show you the approach to reach them.',
            coachingPlanTitle: 'Easy to fit into your daily life',
            coachingPlanText: 'I offer a flexible approach: you choose whether you want to train at home or at the gym.',
            coachingExercisesTitle: 'Carefully chosen training plan',
            coachingExercisesText: 'A thorough selection of exercises based on your specific needs, combining mobility and strength training, with a progressive increase in training load.',
            coachingFeedbackTitle: 'Feedback and 1:1 training',
            coachingFeedbackText: 'Feedback on your technique, live or by video, and fixed appointments for 1:1 personal training, online or in person.',
            coachingNutritionTitle: 'Nutrition made easy',
            coachingNutritionText: 'Together we set your nutrition goals. You get simple tools to track them and easy-to-apply changes based on your nutrition analysis.',
            coachingSupportTitle: 'Daily support and motivation',
            coachingSupportText: 'Daily chat support and a weekly check-in in the app: looking back, new weekly goals, and feedback, with a 10-minute call when needed.',
            servicesLead: 'I will show you how to approach fitness and nutrition in an effective, healthy and fun way.',
            servicesCta: 'Free consultation',
            mobilityServicesTitle: 'Mobility focus',
            processEyebrow: 'Process',
            processTitle: 'From our first contact to working together long term.',
            processOneTitle: 'Get to know each other',
            processOneText: 'A short phone call (15 min): you tell me about your goals and expectations, and we decide if working together could be the right fit.',
            processTwoTitle: 'Your personal approach',
            processTwoText: 'In a video call (30 min), I present an approach tailored to your needs, and you decide whether it suits you.',
            processThreeTitle: '1:1 onboarding',
            processThreeText: 'In the onboarding session (online or in person), we go through your training plan together. I give you all the tools you need for the best possible results: training programme, nutrition, habits, tracking and more.',
            processFourTitle: 'Working together long term',
            processFourText: 'I’m here for you: I motivate you, answer your questions, correct your technique and continuously adapt your training programme.',
            aboutEyebrow: 'About me',
            aboutTitle: 'Give your body the movement it deserves and see your life change for the better.',
            aboutTextOne: 'For many years, I trained against my body instead of with it: too intense, too often, without enough rest, without a clear structure, and without paying attention to nutrition.',
            aboutTextTwo: 'Becoming a certified personal trainer changed how I see training. I learned to train in an effective, healthy and fun way: with less strain, but more fun and better results.',
            aboutTextThree: 'In 2025, I discovered calisthenics, and it quickly became my favorite kind of strength training. It makes me feel strong and confident in my body. Combined with regular mobility work, I can now move freely, and I have built a body I can rely on.',
            aboutTextFour: 'This is exactly what I want to help you with, too.',
            certTitle: 'Qualifications',
            certPersonal: 'Personal trainer',
            certGroup: 'Group fitness instructor',
            certPilates: 'Pilates instructor',
            certZumba: 'Zumba instructor',
            faqEyebrow: 'FAQ',
            faqOneQuestion: 'Do I need a specific fitness level?',
            faqOneAnswer: 'Absolutely not. I’m happy to help you start from zero.',
            faqTwoQuestion: 'Do I need a gym membership?',
            faqTwoAnswer: 'No. Your workouts can be adapted to training at home. If you prefer to go to the gym, of course we will adapt your plan to that.',
            faqThreeQuestion: 'Do I need equipment?',
            faqThreeAnswer: 'It depends on your level and goals. Even if you need equipment, it stays very manageable, for example resistance bands or dumbbells.',
            faqCostQuestion: 'What does the coaching cost?',
            faqCostAnswer: 'I offer different packages and approaches depending on your current situation. You will find out everything about the approach and the costs in the 30-minute video call.',
            faqDecisionQuestion: 'Do I have to decide right after the first call?',
            faqDecisionAnswer: 'Not at all. The 15-minute call is for you to get a first impression and share your current goals with me. After that, you will get more information and a tailored offer in the 30-minute video call.',
            faqFiveQuestion: 'In which language is the coaching?',
            faqFiveAnswer: 'In German or English, whichever you prefer.',
            contactEyebrow: 'Contact',
            bookingTitle: 'Book your free consultation',
            bookingLead: 'Choose a time that suits you in my calendar.',
            bookingConsentText: 'The calendar is provided by Calendly (USA) and only loads after you click the button. Calendly may then set cookies and process data such as your IP address. Your choice is saved on this device, so the calendar appears directly on your next visit. You can hide it again at any time.',
            bookingHide: 'Hide calendar and forget my choice',
            bookingPrivacyLink: 'More in the privacy policy',
            bookingButton: 'Show calendar',
            bookingExternal: 'Open Calendly in a new tab',
            impressumTitle: 'Imprint',
            impressumProvider: 'Information according to Section 5 DDG',
            legalContact: 'Contact',
            privacyTitle: 'Privacy Policy',
            privacyPageEyebrow: 'Privacy',
            privacyPageIntro: 'Here you can find out which data is processed when you visit this website and what rights you have.',
            privacyControllerHeading: 'Controller',
            privacyOverviewHeading: 'Overview',
            privacyEmailHeading: 'Contact by email',
            privacyCalendlyHeading: 'Booking with Calendly',
            privacyStorageHeading: 'Saved settings',
            privacyRightsHeading: 'Your rights',
            privacyHostingHeading: 'Hosting and server log files',
            privacyHosting: 'This website is hosted on GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). When you open the website, GitHub automatically stores technical data in so-called server log files, for example your IP address, the date and time of your visit, the page you opened, the page you came from, and your browser type and operating system. This is technically necessary to deliver the website and protect it against attacks. The legal basis is my legitimate interest in a secure and working website (Art. 6(1)(f) GDPR). Data may be transferred to the USA in the process.',
            privacyHostingMore: 'More in GitHub’s privacy statement:',
            privacySslHeading: 'SSL/TLS encryption',
            privacySsl: 'For security reasons, this website uses SSL/TLS encryption. You can recognise an encrypted connection by the lock symbol and “https://” in your browser’s address bar. This means that data you send to this website cannot be read by third parties.',
            privacyInstagramHeading: 'Link to Instagram',
            privacyInstagram: 'This website links to my Instagram profile. It is a simple link, not an embedded plugin: no data is sent to Instagram when you open this website. Only when you click the link does Instagram (Meta Platforms Ireland Limited) open, and its privacy policy applies.',
            privacyRetentionHeading: 'Storage period',
            privacyRetention: 'Unless a more specific storage period is mentioned above, I keep personal data only as long as it is needed for the respective purpose. If you request deletion or withdraw your consent, I delete your data unless legal retention periods (for example under tax law) require me to keep it.',
            privacyObjectionHeading: 'Right to object',
            privacyObjection: 'If I process data based on my legitimate interest (Art. 6(1)(f) GDPR), you can object to this processing at any time on grounds relating to your particular situation (Art. 21 GDPR). I will then no longer process your data, unless I can demonstrate compelling legitimate grounds that override your interests, or the processing serves to establish, exercise, or defend legal claims.',
            privacyIntro: 'This website does not use any analytics or marketing tools. No cookies are set when you open the page. Fonts and icons are stored directly on this website and are not loaded from other servers.',
            privacyEmail: 'If you send me an email, I process your details (for example your name, email address, and the content of your message) to answer your request (Art. 6(1)(b) GDPR). I delete this data once it is no longer needed for that purpose and no legal retention obligations apply.',
            privacyCalendly: 'For booking appointments, I use Calendly (Calendly LLC, USA). The calendar only loads after you click “Show calendar”. With this click, you consent to Calendly setting cookies and processing data such as your IP address and your booking details (Art. 6(1)(a) GDPR, Section 25(1) TDDDG). Data may be transferred to the USA in the process; Calendly is certified under the EU-U.S. Data Privacy Framework. You can withdraw your consent at any time by clicking “Hide calendar and forget my choice”.',
            privacyStorage: 'Only two settings are saved in your browser’s storage: your language choice, if you switch the language, and your decision about the calendar. This information stays on your device and is not sent to me.',
            privacyRights: 'You have the right to access, correction, deletion, restriction of processing, data portability, and objection. You can withdraw any consent at any time with effect for the future. You also have the right to lodge a complaint with a data protection supervisory authority.',
            footerTagline: 'Mobility & Fitness Coaching for more freedom of movement in everyday life.',
            footerImpressum: 'Imprint',
            footerPrivacy: 'Privacy',
            legalHomeLabel: 'Tatsi in motion – Go to Tatsiana Rukhlenko homepage',
            legalPageEyebrow: 'Provider information',
            legalPageTitle: 'Imprint',
            legalPageIntro: 'Here you will find the legal information about this website.',
            legalProviderHeading: 'Information according to Section 5 DDG',
            legalCountry: 'Germany',
            legalContactPhoneLabel: 'Mobile:',
            legalContactEmailLabel: 'Email:',
            legalContactInstagramLabel: 'Instagram:',
            legalWIdHeading: 'Business identification number',
            legalWIdText: 'Business identification number (Wirtschafts-Identifikationsnummer) according to Section 139c of the German Fiscal Code: DE427668029-00001',
            legalResponsibleHeading: 'Responsible for content',
            legalConsumerHeading: 'Consumer dispute resolution',
            legalConsumerText: 'I am not obliged and not willing to participate in dispute resolution proceedings before a consumer arbitration board.',
            legalContentLiabilityHeading: 'Liability for content',
            legalContentLiabilityText: 'As a service provider, I am responsible for my own content on these pages under general law. I make reasonable efforts to keep the content current and correct. However, no guarantee is given for completeness, accuracy, or timeliness.',
            legalLinksLiabilityHeading: 'Liability for links',
            legalLinksLiabilityText: 'This website may contain links to external third-party websites over whose content I have no influence. The respective provider or operator of the linked page is responsible for that third-party content. If I become aware of legal violations, I will remove corresponding links promptly.',
            legalCopyrightHeading: 'Copyright',
            legalCopyrightText: 'The content, text, images, and design created for this website are subject to German copyright law. Reproduction, editing, distribution, or other use beyond the limits of copyright law requires prior consent from the respective rights holder.',
            legalPhotoCredit: 'Photo credit: photos of Tatsiana Rukhlenko or trainer photos provided with permission for this website.',
            legalBackHome: 'Back to homepage',
            legalPrivacyLink: 'Privacy Policy'
        }
    };

    const languageButtons = document.querySelectorAll('[data-lang-switch]');
    const bookingLinks = document.querySelectorAll('a[href="#booking"]');
    const bookingSection = document.querySelector('#booking');

    function getInitialLanguage() {
        let savedLanguage = null;

        try {
            savedLanguage = localStorage.getItem('preferredLanguage');
        } catch (error) {
            // Some browsers block storage (for example in private mode). Then use the default.
        }

        if (supportedLanguages.includes(savedLanguage)) {
            return savedLanguage;
        }

        return defaultLanguage;
    }

    function translatePage(language) {
        const dictionary = translations[language] || translations[defaultLanguage];

        document.documentElement.lang = language;

        document.querySelectorAll('[data-i18n]').forEach((element) => {
            const key = element.dataset.i18n;
            if (dictionary[key]) {
                element.textContent = dictionary[key];
            }
        });

        document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
            const key = element.dataset.i18nPlaceholder;
            if (dictionary[key]) {
                element.placeholder = dictionary[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
            const key = element.dataset.i18nAriaLabel;
            if (dictionary[key]) {
                element.setAttribute('aria-label', dictionary[key]);
            }
        });

        languageButtons.forEach((button) => {
            const isActive = button.dataset.langSwitch === language;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
    }

    /*
        The language is saved on the visitor's device only after they click DE or
        EN. Under § 25 TDDDG, storing it is allowed without consent only once the
        visitor actually uses the language function, not on the first page load.
    */
    function saveLanguageChoice(language) {
        try {
            localStorage.setItem('preferredLanguage', language);
        } catch (error) {
            // Storage is blocked: the page still works, the choice is just not remembered.
        }
    }

    function scrollToBooking(event) {
        /*
            Native anchor scrolling is kept as the no-JavaScript fallback.
            With JavaScript enabled, this explicit scroll is more reliable for
            fixed mobile CTAs and still respects the CSS scroll-padding-top.
        */
        if (!bookingSection) {
            return;
        }

        event.preventDefault();

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        bookingSection.scrollIntoView({
            block: 'start',
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

        history.pushState(null, '', '#booking');
    }

    function initializeRevealAnimation() {
        const revealElements = document.querySelectorAll('.reveal');

        if (!('IntersectionObserver' in window)) {
            revealElements.forEach((element) => element.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.14 });

        revealElements.forEach((element) => observer.observe(element));
    }

    function initializeMobileConversionBar() {
        /*
            The sticky mobile CTA should help while the booking calendar is off-screen.
            Once the visitor reaches the booking section, we hide the bar so it
            does not cover the calendar on small screens.
        */
        if (!bookingSection || !('IntersectionObserver' in window)) {
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                document.body.classList.toggle('booking-in-view', entry.isIntersecting);
            });
        }, {
            rootMargin: '0px 0px -40% 0px',
            threshold: 0.01
        });

        observer.observe(bookingSection);
    }

    languageButtons.forEach((button) => {
        button.addEventListener('click', () => {
            translatePage(button.dataset.langSwitch);
            saveLanguageChoice(button.dataset.langSwitch);
        });
    });

    bookingLinks.forEach((link) => {
        link.addEventListener('click', scrollToBooking);
    });

    translatePage(getInitialLanguage());
    initializeRevealAnimation();
    initializeMobileConversionBar();

    /*
        Calendly booking calendar (two-click solution with a remembered choice).
        Nothing is loaded from Calendly until the visitor clicks "Show calendar".
        That click is their consent, and it is remembered on their device, so
        on later visits the calendar appears directly. "Hide calendar" withdraws
        the consent just as easily (Art. 7 (3) GDPR) and shows the button again.
    */
    const bookingEmbed = document.querySelector('#booking-embed');
    const calendlyConsentKey = 'calendlyConsent';
    const bookingPlaceholder = bookingEmbed ? bookingEmbed.innerHTML : '';

    function hasCalendlyConsent() {
        try {
            return localStorage.getItem(calendlyConsentKey) === 'yes';
        } catch (error) {
            return false;
        }
    }

    function saveCalendlyConsent(isGiven) {
        try {
            if (isGiven) {
                localStorage.setItem(calendlyConsentKey, 'yes');
            } else {
                localStorage.removeItem(calendlyConsentKey);
            }
        } catch (error) {
            // Storage is blocked: the calendar still works for this visit.
        }
    }

    function loadCalendly() {
        if (!bookingEmbed || bookingEmbed.classList.contains('is-loaded')) {
            return;
        }

        const widget = document.createElement('div');
        widget.className = 'calendly-inline-widget';
        widget.dataset.url = bookingEmbed.dataset.calendlyUrl;
        widget.style.minWidth = '320px';
        widget.style.height = '700px';

        const hideButton = document.createElement('button');
        hideButton.type = 'button';
        hideButton.className = 'booking-hide';
        hideButton.id = 'booking-hide';
        hideButton.dataset.i18n = 'bookingHide';

        bookingEmbed.replaceChildren(widget, hideButton);
        bookingEmbed.classList.add('is-loaded');
        translatePage(document.documentElement.lang);

        if (window.Calendly && typeof window.Calendly.initInlineWidget === 'function') {
            // Calendly's script is already on the page (the calendar was shown before).
            window.Calendly.initInlineWidget({
                url: bookingEmbed.dataset.calendlyUrl,
                parentElement: widget,
            });
        } else if (!document.querySelector('script[data-calendly-script]')) {
            const calendlyScript = document.createElement('script');
            calendlyScript.src = 'https://assets.calendly.com/assets/external/widget.js';
            calendlyScript.async = true;
            calendlyScript.dataset.calendlyScript = 'true';
            document.body.append(calendlyScript);
        }
    }

    function hideCalendly() {
        saveCalendlyConsent(false);
        bookingEmbed.classList.remove('is-loaded');
        bookingEmbed.innerHTML = bookingPlaceholder;
        translatePage(document.documentElement.lang);
    }

    if (bookingEmbed) {
        bookingEmbed.addEventListener('click', (event) => {
            if (event.target.closest('#booking-load')) {
                saveCalendlyConsent(true);
                loadCalendly();
            } else if (event.target.closest('#booking-hide')) {
                hideCalendly();
            }
        });

        // Visitors who already agreed see the calendar directly. It loads as they
        // approach the section, so the top of the page stays fast.
        if (hasCalendlyConsent()) {
            if ('IntersectionObserver' in window) {
                const bookingObserver = new IntersectionObserver((entries) => {
                    if (entries.some((entry) => entry.isIntersecting)) {
                        bookingObserver.disconnect();
                        loadCalendly();
                    }
                }, { rootMargin: '600px 0px' });

                bookingObserver.observe(bookingEmbed);
            } else {
                loadCalendly();
            }
        }
    }
});
