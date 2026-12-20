/*
    Tatsiana Rukhlenko landing page behavior.

    The page stays intentionally simple:
    - no external JavaScript dependencies,
    - no backend form submission,
    - one dictionary below holds every text in both languages.

    The page works in two modes:
    - built page (from dist/, marked with data-built on <html>): build.js has
      already written the texts, the language comes from the address, and the
      DE/EN links simply open the other language version;
    - template (the root HTML file opened directly, without a build): the page
      is translated to English on load and DE/EN switch the language in place.
*/

/*
    Centralized translation data keeps the HTML clean.
    Each key matches a data-i18n attribute in the public HTML pages.
    The dictionary sits at the top level so build.js can read it in Node.
*/
const translations = {
    de: {
        // Page titles and search descriptions (<title> and <meta> in <head>).
        pageTitleHome: 'Fitness-Coaching für mehr Beweglichkeit | Tatsiana Rukhlenko',
        pageDescriptionHome: 'Mobility- und Fitness-Coaching mit Tatsiana Rukhlenko: Ich helfe vielbeschäftigten Frauen, sich frei zu bewegen und sich stark und selbstbewusst zu fühlen.',
        pageTitleNotFound: 'Seite nicht gefunden | Tatsiana Rukhlenko',
        // Not visible on the page: the job title in the search-engine data (JSON-LD).
        structuredDataJobTitle: 'Mobility- und Fitness-Coach',
        notFoundTitle: 'Diese Seite gibt es nicht.',
        notFoundText: 'Der Link ist vielleicht veraltet, oder in der Adresse steckt ein Tippfehler. Auf der Startseite findest du alles zum Coaching.',
        pageTitleImpressum: 'Impressum | Tatsiana Rukhlenko',
        pageDescriptionImpressum: 'Impressum und Anbieterkennzeichnung für die Website von Tatsiana Rukhlenko.',
        pageTitlePrivacy: 'Datenschutz | Tatsiana Rukhlenko',
        pageDescriptionPrivacy: 'Datenschutzerklärung für die Website von Tatsiana Rukhlenko.',
        skipLink: 'Zum Inhalt springen',
        heroImageAlt: 'Tatsiana Rukhlenko steht in Sportkleidung vor grünen Büschen und lächelt über die Schulter.',
        handstandImageAlt: 'Tatsiana Rukhlenko macht draußen einen Handstand auf einer Steinmauer, ganz ohne Equipment.',
        offerImageAlt: 'Tatsiana Rukhlenko sitzt draußen auf einer Steinmauer und macht eine Mobility-Übung.',
        aboutImageAlt: 'Porträt von Tatsiana Rukhlenko, die im Park lächelt.',
        brandHomeLabel: 'Tatsi in motion – Tatsiana Rukhlenko, zur Startseite',
        mainNavLabel: 'Hauptnavigation',
        languageLabel: 'Sprachauswahl',
        heroPortraitLabel: 'Porträt von Tatsiana Rukhlenko',
        mobileBarLabel: 'Schnellkontakt',
        emailLabel: 'E-Mail an Tatsiana Rukhlenko',
        footerNavLabel: 'Navigation in der Fußzeile',
        legalNavLabel: 'Seitennavigation',
        navServices: 'Mein Ansatz',
        navProcess: 'Der Ablauf',
        navAbout: 'Über mich',
        navFaq: 'FAQ',
        navContact: 'Kontakt',
        navHome: 'Startseite',
        navCta: 'Kennenlerngespräch',
        heroEyebrow: 'Tatsiana Rukhlenko Fitness Coaching',
        heroTitle: 'Ein starker und beweglicher Körper für ein Leben voller Möglichkeiten.',
        heroLead: 'Ich helfe vielbeschäftigten Frauen, sich frei zu bewegen und sich in ihrem Körper stark und selbstbewusst zu fühlen, auch mit Bürojob und vollem Kalender.',
        heroFact1: 'Zu Hause und ohne Equipment möglich',
        heroFact2: 'Ganzheitlicher Ansatz',
        heroFact4: 'Langfristige Ergebnisse',
        mobileCtaPrimary: 'Gespräch anfragen',
        mobileCtaEmail: 'E-Mail',
        forYouTitle: 'Hast du es satt, dich von deinem Körper ausgebremst zu fühlen?',
        forYouLead: 'Mit mir an deiner Seite',
        painToday: 'Kennst du das?',            benefit1: 'Wieder Ja sagen, wenn deine Freund:innen zum Bouldern oder Wandern einladen',
        benefit2: 'Langes Sitzen ausgleichen und deinen Rücken stärken',
        benefit3: 'Deine Haltung verbessern',
        benefit4: 'Dich im Alltag stark und unabhängig fühlen',
        benefit5: 'Wieder Freude an Bewegung finden',
        ctaBook: 'Kennenlerngespräch anfragen',
        pain1: 'Du sitzt stundenlang am Schreibtisch, und langsam sieht man es an deiner Haltung.',
        pain2: 'Deine Freund:innen gehen bouldern, und du sagst ab, weil dein Körper nicht mithält.',
        pain3: 'Dein Körper fühlt sich älter an, als du wirklich bist.',
        pain5: 'Du hast schon fünfmal angefangen, dann aber die Motivation verloren.',
        painClosing: 'Wenn du dich hier wiederfindest: Es liegt nicht an dir. Dir hat nur der richtige Weg gefehlt.',
        startTitle: 'Egal, wo du gerade stehst.',
        start1: 'Du fängst nach Jahren wieder an?',
        start3: 'Du trainierst, kommst aber nicht weiter?',
        start4: 'Du stehst ganz am Anfang?',
        startAnswer: 'Ich hole dich genau da ab, wo du stehst.',
        everydayTitle: 'Fitness, die in deinen vollen Alltag passt.',
        everydayHomeTitle: 'Zu Hause, ohne Studio und Equipment',
        everydayHomeText: 'Du trainierst, wo es für dich passt. Für den Start brauchst du nur dich selbst.',
        everydayTimeTitle: 'Einheiten, die in deinen Tag passen',
        everydayTimeText: 'Dein Training richtet sich nach deinem Alltag, auch wenn er gerade voll ist. Für den Urlaub bekommst du einen passenden Alternativplan.',
        everydayStepsTitle: 'Woche für Woche kleine Schritte',
        everydayStepsText: 'Du musst nicht alles auf einmal umstellen. Jede Woche bekommst du kleine, machbare Schritte.',
        everydayNoteStart: 'Genau ',
        everydayNoteMark: 'das ist der Unterschied',
        everydayNoteEnd: ' zu all den Anläufen, die vorher nicht geklappt haben.',
        everydayPersonal: 'Ich weiß, wie es sich anfühlt: Ich verbringe den Großteil des Tages vor dem Bildschirm und habe mir trotzdem einen starken, beweglichen Körper aufgebaut.',
        everydayPersonalEnd: 'Das schaffst du auch.',
        conceptTitle: 'Ich verfolge einen ganzheitlichen Ansatz.',
        conceptHub: 'Du',
        conceptHubText: 'im Mittelpunkt',
        conceptTrainingTitle: 'Training',
        conceptTrainingText: 'Ein Trainingsplan für zu Hause, der zu deinen Zielen passt, Spaß macht und dich weiterbringt.',
        conceptMobilityTitle: 'Mobility',
        conceptMobilityText: 'Gezielte Übungen gegen das Steifsein vom vielen Sitzen, damit du dich wieder frei bewegst.',
        conceptNutritionTitle: 'Ernährung',
        conceptNutritionText: 'Einfache Grundlagen und Rezeptideen statt strenger Diäten.',
        conceptHabitsTitle: 'Mindset',
        conceptHabitsText: 'Ich helfe dir, die Gedanken zu erkennen, die dich zurückhalten, und sie in Gedanken zu verwandeln, die dich weiterbringen.',
        conceptSupportTitle: 'Begleitung',
        conceptSupportText: 'Täglicher Chat, wöchentlicher Check-in in der App und Feedback zu deiner Technik, online oder vor Ort.',
        appTitle: 'Alles, was wir gemeinsam machen, findest du in einer App.',
        appSubtitle: 'Du musst dir nichts mehr selbst zusammensuchen.',
        appNutritionCaption: 'Kalorien und Nährwerte im Blick',
        appNutritionAlt: 'Screenshot der App: Ernährungsübersicht mit Kalorien, Nährwerten und Rezept des Tages.',
        appPlanCaption: 'Dein Trainingsplan für zu Hause',
        appPlanAlt: 'Screenshot der App: Trainingsplan „Home“ mit Übungen, Sätzen und Wiederholungen.',
        appExerciseCaption: 'Jede Übung mit Video und Erklärung',
        appExerciseAlt: 'Screenshot der App: Übung „Elevated Pike Pushups“ mit den trainierten Muskeln.',
        processEyebrow: 'Ablauf',
        processTitle: 'Vom ersten Schritt bis zur Zusammenarbeit.',
        processOneTitle: 'Ein kurzes Telefonat',
        processOneBefore: 'Du füllst das ',
        processOneLink: 'Kontaktformular',
        processOneAfter: ' aus, und ich melde mich bei dir. In einem Telefonat (15 Min.) finden wir heraus, ob eine Zusammenarbeit infrage kommen würde.',
        processTwoTitle: 'Wir sehen uns per Video',
        processTwoText: 'In einem kostenlosen und unverbindlichen Videocall (30 Min.) erzählst du mir mehr über deine Ziele, und ich präsentiere dir das Angebot, das am besten zu dir passt.',
        processThreeTitle: 'Dein Onboarding',
        processThreeText: 'Gemeinsam richten wir alles ein: Training, Ernährung, Gewohnheiten und Tracking in der App. Und dann beginnt deine Reise.',
        aboutEyebrow: 'Über mich',
        aboutTitle: 'Vom Training gegen meinen Körper zum Training mit ihm.',
        aboutTextOne: 'Jahrelang habe ich meinen Körper hart gefordert, ohne wirklich zu verstehen, was er braucht und wie ich ihn durch Bewegung unterstützen kann. Ich habe gegen meinen Körper gearbeitet statt mit ihm, und mein Verhältnis zu Sport und Essen war ungesund. In dieser Zeit hatte ich Schmerzen im unteren Rücken und in den Knien, mein Gewicht schwankte ständig, und ich fühlte mich unsicher in meinem Körper.',
        aboutTextChange: 'Alles änderte sich mit meiner Ausbildung zur Fitnesstrainerin. Sie hat meinen Blick komplett verändert: Ich habe gelernt, Kraft, Mobility und Ernährung auf gesunde Weise zu verbinden. Heute bin ich beweglicher als mit 16 und habe mir einen Körper aufgebaut, auf den ich mich verlassen kann.',
        aboutTextTwo: 'Und genau dabei möchte ich dir helfen.',
        certTitle: 'Qualifikationen',
        certYears: 'Seit 6 Jahren als Trainerin tätig.',
        certPersonal: 'Personal Trainerin (KAF Akademie)',
        certGroup: 'Group-Fitness-Trainerin (SAFS & BETA Akademie)',
        certPilates: 'Pilates-Trainerin (Akademie für Sport und Gesundheit)',
        faqTitle: 'Häufige Fragen',
        faqCallQuestion: 'Was passiert, nachdem ich das Kontaktformular ausgefüllt habe?',
        faqCallAnswer: 'Ich melde mich telefonisch bei dir. In einem 15-minütigen Telefonat erzählst du mir von deinen Zielen und deinem Alltag, und wir schauen gemeinsam, ob eine Zusammenarbeit infrage kommen würde. Das Gespräch ist kostenlos und verpflichtet dich zu nichts.',
        faqOneQuestion: 'Brauche ich ein bestimmtes Fitnesslevel?',
        faqOneAnswer: 'Auf keinen Fall. Ich helfe dir gern dabei, bei null anzufangen.',
        faqPainQuestion: 'Ich habe Beschwerden, zum Beispiel im Rücken oder in den Knien. Kann ich trotzdem mitmachen?',
        faqPainAnswer: 'Mein Coaching ersetzt keine ärztliche Behandlung. Wenn du Schmerzen oder gesundheitliche Einschränkungen hast, sprich bitte zuerst mit deiner Ärztin oder deinem Arzt. Im Kennenlerngespräch erzählst du mir davon. Dann schauen wir gemeinsam, ob eine Zusammenarbeit für dich passt, und ich berücksichtige deine Einschränkungen in deinem Plan.',
        faqTwoQuestion: 'Brauche ich ein Fitnessstudio oder Equipment?',
        faqTwoAnswer: 'Nein. Für den Start trainierst du ganz entspannt zu Hause, ohne Equipment. Je nach Level und Zielen kann später etwas Equipment sinnvoll sein, zum Beispiel Widerstandsbänder oder Kurzhanteln. Wenn du lieber ins Fitnessstudio gehst, passen wir deinen Plan natürlich daran an.',
        faqCostQuestion: 'Was kostet das Coaching?',
        faqCostAnswer: 'Ich biete verschiedene Pakete und Ansätze an, je nach deiner aktuellen Situation. Alles über den Ansatz und die Kosten erfährst du im kostenlosen 30-minütigen Videocall.',
        faqDurationQuestion: 'Wie lange arbeiten wir zusammen?',
        faqDurationAnswer: 'Echte Veränderung braucht Zeit. Ich empfehle mindestens sechs Monate, damit Bewegung ein fester Teil deines Alltags wird und du langfristig etwas davon hast.',
        faqFiveQuestion: 'In welcher Sprache findet das Coaching statt?',
        faqFiveAnswer: 'Auf Deutsch oder Englisch, ganz wie du möchtest.',
        contactEyebrow: 'Kontakt',
        bookingTitle: 'Passt mein Ansatz zu dir?',
        bookingSubtitle: 'Lass uns in Kontakt kommen.',
        bookingPrivacyLink: 'Mehr in der Datenschutzerklärung',
        formTopicsLegend: 'Welche Coaching-Themen interessieren dich am meisten?',
        formTopicsHint: 'Wähle alles, was passt.',
        formTopicNutrition: 'Ernährung',
        formTopicMuscle: 'Muskelaufbau',
        formTopicMobility: 'Beweglichkeit',
        formTopicBack: 'Rücken\u00ADgesundheit',
        formTopicOther: 'Sonstiges',
        formOtherLabel: 'Was interessiert dich noch?',
        formDetailsLegend: 'Wie erreiche ich dich?',
        formNameLabel: 'Voller Name',
        formEmailLabel: 'E-Mail',
        formPhoneLabel: 'Telefon',
        formMessageLabel: 'Nachricht (freiwillig)',
        formSubmit: 'Kennenlerngespräch anfragen',
        formPrivacy: 'Deine Angaben werden über den Dienst Web3Forms an mich gesendet, und ich nutze sie nur, um mich bei dir zu melden.',
        formErrorRequired: 'Bitte fülle Name, E-Mail und Telefon aus.',
        formErrorSend: 'Das hat leider nicht geklappt. Schreib mir gern direkt an coaching@tatsi-in-motion.com.',
        formSuccessTitle: 'Danke, deine Anfrage ist angekommen!',
        formSuccessText: 'Ich melde mich bald bei dir.',
        formMailTitle: 'Fast geschafft!',
        formMailText: 'Dein E-Mail-Programm hat sich mit deiner Anfrage geöffnet. Bitte dort noch auf Senden klicken.',
        impressumTitle: 'Impressum',
        impressumProvider: 'Angaben gemäß § 5 DDG',
        legalContact: 'Kontakt',
        privacyTitle: 'Datenschutzerklärung',
        privacyPageEyebrow: 'Datenschutz',
        privacyPageIntro: 'Hier erfährst du, welche Daten beim Besuch dieser Website verarbeitet werden und welche Rechte du hast.',
        privacyControllerHeading: 'Verantwortliche',
        privacyOverviewHeading: 'Überblick',
        privacyEmailHeading: 'Kontakt per E-Mail',
        privacyFormHeading: 'Kontaktformular (Web3Forms)',
        privacyStorageHeading: 'Gespeicherte Einstellungen',
        privacyRightsHeading: 'Deine Rechte',
        privacyHostingHeading: 'Hosting und Server-Log-Dateien',
        privacyHosting: 'Diese Website wird über Cloudflare Pages bereitgestellt (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA). Cloudflare liefert die Website über ein weltweites Servernetz aus. Wenn du die Website aufrufst, verarbeitet Cloudflare automatisch technische Daten, zum Beispiel deine IP-Adresse, Datum und Uhrzeit des Aufrufs, die aufgerufene Seite, die zuvor besuchte Seite sowie Browsertyp und Betriebssystem. Das ist technisch nötig, um die Website auszuliefern und vor Angriffen zu schützen. Rechtsgrundlage ist mein berechtigtes Interesse an einer sicheren und funktionierenden Website (Art. 6 Abs. 1 lit. f DSGVO). Dabei können Daten in die USA übermittelt werden. Cloudflare ist nach dem EU-US Data Privacy Framework zertifiziert.',
        privacyHostingMore: 'Mehr dazu in der Datenschutzerklärung von Cloudflare:',
        privacySslHeading: 'SSL- bzw. TLS-Verschlüsselung',
        privacySsl: 'Diese Website nutzt aus Sicherheitsgründen eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennst du am Schloss-Symbol und an „https://“ in der Adresszeile deines Browsers. So können Daten, die du an diese Website überträgst, nicht von Dritten mitgelesen werden.',
        privacyInstagramHeading: 'Link zu Instagram',
        privacyInstagram: 'Auf dieser Website verlinke ich mein Instagram-Profil. Das ist ein einfacher Link und kein eingebettetes Plugin: Beim Aufruf dieser Website werden keine Daten an Instagram übertragen. Erst wenn du auf den Link klickst, öffnet sich Instagram (Meta Platforms Ireland Limited), und es gilt dessen Datenschutzerklärung.',
        privacyRetentionHeading: 'Speicherdauer',
        privacyRetention: 'Soweit oben keine genauere Speicherdauer genannt ist, speichere ich personenbezogene Daten nur so lange, wie es für den jeweiligen Zweck nötig ist. Wenn du die Löschung verlangst oder eine Einwilligung widerrufst, lösche ich deine Daten, sofern keine gesetzlichen Aufbewahrungsfristen (zum Beispiel aus dem Steuerrecht) dagegensprechen.',
        privacyObjectionHeading: 'Widerspruchsrecht',
        privacyObjection: 'Wenn ich Daten auf Grundlage meines berechtigten Interesses verarbeite (Art. 6 Abs. 1 lit. f DSGVO), kannst du dieser Verarbeitung jederzeit aus Gründen widersprechen, die sich aus deiner besonderen Situation ergeben (Art. 21 DSGVO). Ich verarbeite deine Daten dann nicht mehr, es sei denn, ich kann zwingende schutzwürdige Gründe nachweisen, die deine Interessen überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen.',
        privacyIntro: 'Schriften und Symbole werden direkt von dieser Website geladen.',
        privacyServerAnalyticsHeading: 'Serverseitige Besuchsstatistik',
        privacyServerAnalytics: 'Ich nutze zusammengefasste Berichte von Cloudflare für eine Übersicht über Besuche, Seitenaufrufe und die Verteilung nach Ländern. Die Berichte beruhen auf den HTTP-Anfragen, die Cloudflare beim Ausliefern der Website verarbeitet. Die Auswertung benötigt kein Analyseskript im Browser und setzt keine Analyse-Cookies. Mein berechtigtes Interesse ist es, die Nutzung der Website in zusammengefasster Form zu verstehen und ihre Inhalte zu verbessern (Art. 6 Abs. 1 lit. f DSGVO).',
        privacyEmail: 'Wenn du mir eine E-Mail schreibst, verarbeite ich deine Angaben (zum Beispiel Name, E-Mail-Adresse und Inhalt der Nachricht), um deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO). Ich lösche diese Daten, sobald sie dafür nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten bestehen.',
        privacyForm: 'Wenn du das Kontaktformular ausfüllst, verarbeite ich deine Angaben (Name, E-Mail-Adresse, Telefonnummer, gewählte Themen und deine Nachricht), um mich bei dir zu melden und deine Anfrage zu beantworten (Art. 6 Abs. 1 lit. b DSGVO). Für den Versand nutze ich den Dienst Web3Forms (Web3Creative, Indien). Web3Forms leitet deine Angaben als E-Mail an mich weiter und handelt dabei als Auftragsverarbeiter in meinem Auftrag. Web3Forms nutzt dafür Server von Amazon Web Services, Cloudflare und Hetzner; zum Schutz vor Spam können deine IP-Adresse und E-Mail-Adresse an die Dienste CleanTalk und Akismet übermittelt werden. Dabei können Daten in Länder außerhalb der EU übermittelt werden, zum Beispiel nach Indien oder in die USA; Web3Forms stützt solche Übermittlungen nach eigenen Angaben auf die EU-Standardvertragsklauseln. Web3Forms speichert Formulardaten höchstens drei Jahre. Mehr dazu: web3forms.com/privacy. Ich selbst lösche deine Angaben, sobald sie nicht mehr benötigt werden und keine gesetzlichen Aufbewahrungspflichten bestehen.',
        privacyStorage: 'Im Speicher deines Browsers werden nur zwei Einstellungen abgelegt: deine Sprachauswahl, wenn du die Sprache wechselst, und deine Entscheidung zum Kalender. Diese Angaben bleiben auf deinem Gerät und werden nicht an mich gesendet.',
        privacyRights: 'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Eine Einwilligung kannst du jederzeit für die Zukunft widerrufen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.',
        footerTagline: 'Mobility & Fitness Coaching für mehr Bewegungsfreiheit im Alltag.',
        footerHealthNote: 'Mein Coaching ersetzt keine ärztliche Behandlung.',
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
        // Page titles and search descriptions (<title> and <meta> in <head>).
        pageTitleHome: 'Tatsiana Rukhlenko | Mobility & Fitness Coaching',
        pageDescriptionHome: 'Mobility and fitness coaching with Tatsiana Rukhlenko: I help busy women move freely and feel strong and confident in their bodies.',
        pageTitleNotFound: 'Page not found | Tatsiana Rukhlenko',
        structuredDataJobTitle: 'Mobility and fitness coach',
        notFoundTitle: 'This page does not exist.',
        notFoundText: 'The link may be out of date, or the address has a typo. You will find everything about the coaching on the home page.',
        pageTitleImpressum: 'Imprint | Tatsiana Rukhlenko',
        pageDescriptionImpressum: 'Imprint and provider identification for the website of Tatsiana Rukhlenko.',
        pageTitlePrivacy: 'Privacy Policy | Tatsiana Rukhlenko',
        pageDescriptionPrivacy: 'Privacy policy for the website of Tatsiana Rukhlenko.',
        skipLink: 'Skip to content',
        heroImageAlt: 'Tatsiana Rukhlenko in sportswear in front of green bushes, smiling over her shoulder.',
        handstandImageAlt: 'Tatsiana Rukhlenko doing a handstand outdoors on a stone wall, without any equipment.',
        offerImageAlt: 'Tatsiana Rukhlenko sitting outdoors on a stone wall, doing a mobility exercise.',
        aboutImageAlt: 'Portrait of Tatsiana Rukhlenko smiling in the park.',
        brandHomeLabel: 'Tatsi in motion – Tatsiana Rukhlenko home',
        mainNavLabel: 'Main navigation',
        languageLabel: 'Language selector',
        heroPortraitLabel: 'Tatsiana Rukhlenko portrait',
        mobileBarLabel: 'Quick contact',
        emailLabel: 'Email Tatsiana Rukhlenko',
        footerNavLabel: 'Footer navigation',
        legalNavLabel: 'Page navigation',
        navServices: 'My approach',
        navProcess: 'The process',
        navAbout: 'About me',
        navFaq: 'FAQ',
        navContact: 'Contact',
        navHome: 'Homepage',
        navCta: 'Free consultation',
        heroEyebrow: 'Tatsiana Rukhlenko Fitness Coaching',
        heroTitle: 'Build a body that keeps up with the life you want.',
        heroLead: 'I help busy women move freely and feel strong and confident in their bodies, even with a desk job and a full calendar.',
        heroFact1: 'No gym or equipment needed',
        heroFact2: 'Holistic approach',
        heroFact4: 'Long-term results',
        mobileCtaPrimary: 'Request a call',
        mobileCtaEmail: 'Email',
        forYouTitle: 'Tired of feeling held back by your body?',
        forYouLead: 'With me by your side',
        painToday: 'Sound familiar?',            benefit1: 'Say yes again when your friends invite you bouldering or hiking',
        benefit2: 'Balance out long hours of sitting and strengthen your back',
        benefit3: 'Improve your posture',
        benefit4: 'Feel strong and independent in everyday life',
        benefit5: 'Find joy in movement again',
        ctaBook: 'Request free consultation',
        pain1: 'You sit at your desk for hours, and it is starting to show in your posture.',
        pain2: 'Your friends go bouldering, and you cancel because your body can’t keep up.',
        pain3: 'Your body feels older than you really are.',
        pain5: 'You have started five times already, but then lost your motivation.',
        painClosing: 'If you recognise yourself here: it is not your fault. You just haven’t had the right approach yet.',
        startTitle: 'No matter where you are right now.',
        start1: 'Starting again after years?',
        start3: 'Training already, but not making progress?',
        start4: 'Just starting out?',
        startAnswer: 'I meet you exactly where you are.',
        everydayTitle: 'Fitness that fits into your busy life.',
        everydayHomeTitle: 'At home, no gym or equipment needed',
        everydayHomeText: 'You train wherever it suits you. To get started, all you need is yourself.',
        everydayTimeTitle: 'Workouts that fit into your day',
        everydayTimeText: 'Your training adapts to your daily life, even when it is busy. For holidays, you get a matching alternative plan.',
        everydayStepsTitle: 'Small steps, week by week',
        everydayStepsText: 'You don’t have to change everything at once. Every week, you get small, doable steps.',
        everydayNoteStart: 'This is exactly ',
        everydayNoteMark: 'what makes the difference',
        everydayNoteEnd: ' to all the attempts that didn’t work before.',
        everydayPersonal: 'I know how it feels: I spend most of the day in front of a screen and still built a strong, mobile body.',
        everydayPersonalEnd: 'You can do it too.',
        conceptTitle: 'I follow a holistic approach.',
        conceptHub: 'You',
        conceptHubText: 'at the centre',
        conceptTrainingTitle: 'Training',
        conceptTrainingText: 'A home training plan that fits your goals, is fun and helps you progress.',
        conceptMobilityTitle: 'Mobility',
        conceptMobilityText: 'Targeted exercises against the stiffness from sitting so much, so you can move freely again.',
        conceptNutritionTitle: 'Nutrition',
        conceptNutritionText: 'Simple basics and recipe ideas instead of strict diets.',
        conceptHabitsTitle: 'Mindset',
        conceptHabitsText: 'I help you notice the thoughts that hold you back and turn them into ones that carry you forward.',
        conceptSupportTitle: 'Support',
        conceptSupportText: 'Daily chat, a weekly check-in in the app, and feedback on your technique, online or in person.',
        appTitle: 'Everything we do together lives in one app.',
        appSubtitle: 'No more piecing it all together yourself.',
        appNutritionCaption: 'Calories and nutrients at a glance',
        appNutritionAlt: 'App screenshot: nutrition overview with calories, nutrients and the recipe of the day.',
        appPlanCaption: 'Your home training plan',
        appPlanAlt: 'App screenshot: the “Home” training plan with exercises, sets and reps.',
        appExerciseCaption: 'Every exercise with video and guidance',
        appExerciseAlt: 'App screenshot: the “Elevated Pike Pushups” exercise with the muscles it trains.',
        processEyebrow: 'Process',
        processTitle: 'From the first step to working together.',
        processOneTitle: 'A short call',
        processOneBefore: 'You fill in the ',
        processOneLink: 'contact form',
        processOneAfter: ', and I get in touch with you. In a phone call (15 min) we find out whether working together could be an option.',
        processTwoTitle: 'Let’s meet on video',
        processTwoText: 'In a free, no-obligation video call (30 min) you tell me more about your goals, and I present the offer that suits you best.',
        processThreeTitle: 'Your onboarding',
        processThreeText: 'Together we set everything up: training, nutrition, habits and tracking in the app. And your journey begins.',
        aboutEyebrow: 'About me',
        aboutTitle: 'From training against my body to training with it.',
        aboutTextOne: 'For years, I pushed my body hard without really understanding what it needed or how I could support it through movement. I was working against my body instead of with it, and I had an unhealthy relationship with exercise and food. During that time, I struggled with lower back and knee pain, my weight kept going up and down, and I felt insecure in my body.',
        aboutTextChange: 'Everything changed when I became a fitness instructor. It completely shifted my perspective: I learned to combine strength, mobility and nutrition in a healthy way. Today, I am more mobile than I was at 16, and I have built a body I can rely on.',
        aboutTextTwo: 'And that is exactly what I want to help you with.',
        certTitle: 'Qualifications',
        certYears: 'Working as a trainer for 6 years.',
        certPersonal: 'Personal trainer (KAF Akademie)',
        certGroup: 'Group fitness instructor (SAFS & BETA Akademie)',
        certPilates: 'Pilates instructor (Akademie für Sport und Gesundheit)',
        faqTitle: 'Frequently asked questions',
        faqCallQuestion: 'What happens after I fill in the contact form?',
        faqCallAnswer: 'I give you a call. In a 15-minute phone call, you tell me about your goals and your everyday life, and together we see whether working together could be an option. The call is free and there is no obligation.',
        faqOneQuestion: 'Do I need a specific fitness level?',
        faqOneAnswer: 'Absolutely not. I’m happy to help you start from zero.',
        faqPainQuestion: 'I have issues with my back or knees, for example. Can I still take part?',
        faqPainAnswer: 'My coaching does not replace medical treatment. If you have pain or health limitations, please talk to your doctor first. In the intro call, you tell me about it. Then we see together whether working together suits you, and I take your limitations into account in your plan.',
        faqTwoQuestion: 'Do I need a gym or equipment?',
        faqTwoAnswer: 'No. To get started, you train at home in a relaxed way, without equipment. Depending on your level and goals, a little equipment can be useful later, for example resistance bands or dumbbells. If you prefer to go to the gym, of course we will adapt your plan to that.',
        faqCostQuestion: 'What does the coaching cost?',
        faqCostAnswer: 'I offer different packages and approaches depending on your current situation. You will find out everything about the approach and the costs in the free 30-minute video call.',
        faqDurationQuestion: 'How long do we work together?',
        faqDurationAnswer: 'Real change takes time. I recommend at least six months, so that movement becomes a lasting part of your daily life and you benefit in the long run.',
        faqFiveQuestion: 'In which language is the coaching?',
        faqFiveAnswer: 'In German or English, whichever you prefer.',
        contactEyebrow: 'Contact',
        bookingTitle: 'Does my approach feel right for you?',
        bookingSubtitle: 'Let\u2019s get in touch.',
        bookingPrivacyLink: 'More in the privacy policy',
        formTopicsLegend: 'Which coaching topics interest you most?',
        formTopicsHint: 'Choose everything that fits.',
        formTopicNutrition: 'Nutrition',
        formTopicMuscle: 'Building muscle',
        formTopicMobility: 'Mobility',
        formTopicBack: 'Back health',
        formTopicOther: 'Something else',
        formOtherLabel: 'What else interests you?',
        formDetailsLegend: 'How can I reach you?',
        formNameLabel: 'Full name',
        formEmailLabel: 'Email',
        formPhoneLabel: 'Phone',
        formMessageLabel: 'Message (optional)',
        formSubmit: 'Request free consultation',
        formPrivacy: 'Your details are sent to me through the service Web3Forms, and I only use them to get back to you.',
        formErrorRequired: 'Please fill in your name, email and phone.',
        formErrorSend: 'Sorry, that did not work. Feel free to email me directly at coaching@tatsi-in-motion.com.',
        formSuccessTitle: 'Thank you, your request has arrived!',
        formSuccessText: 'I will get back to you soon.',
        formMailTitle: 'Almost done!',
        formMailText: 'Your email app has opened with your request. Please press send there.',
        impressumTitle: 'Imprint',
        impressumProvider: 'Information according to Section 5 DDG',
        legalContact: 'Contact',
        privacyTitle: 'Privacy Policy',
        privacyPageEyebrow: 'Privacy',
        privacyPageIntro: 'Here you can find out which data is processed when you visit this website and what rights you have.',
        privacyControllerHeading: 'Controller',
        privacyOverviewHeading: 'Overview',
        privacyEmailHeading: 'Contact by email',
        privacyFormHeading: 'Contact form (Web3Forms)',
        privacyStorageHeading: 'Saved settings',
        privacyRightsHeading: 'Your rights',
        privacyHostingHeading: 'Hosting and server log files',
        privacyHosting: 'This website is delivered via Cloudflare Pages (Cloudflare, Inc., 101 Townsend St., San Francisco, CA 94107, USA). Cloudflare delivers the website through a worldwide server network. When you open the website, Cloudflare automatically processes technical data, for example your IP address, the date and time of your visit, the page you opened, the page you came from, and your browser type and operating system. This is technically necessary to deliver the website and protect it against attacks. The legal basis is my legitimate interest in a secure and working website (Art. 6(1)(f) GDPR). Data may be transferred to the USA in the process. Cloudflare is certified under the EU-US Data Privacy Framework.',
        privacyHostingMore: 'More in Cloudflare’s privacy policy:',
        privacySslHeading: 'SSL/TLS encryption',
        privacySsl: 'For security reasons, this website uses SSL/TLS encryption. You can recognise an encrypted connection by the lock symbol and “https://” in your browser’s address bar. This means that data you send to this website cannot be read by third parties.',
        privacyInstagramHeading: 'Link to Instagram',
        privacyInstagram: 'This website links to my Instagram profile. It is a simple link, not an embedded plugin: no data is sent to Instagram when you open this website. Only when you click the link does Instagram (Meta Platforms Ireland Limited) open, and its privacy policy applies.',
        privacyRetentionHeading: 'Storage period',
        privacyRetention: 'Unless a more specific storage period is mentioned above, I keep personal data only as long as it is needed for the respective purpose. If you request deletion or withdraw your consent, I delete your data unless legal retention periods (for example under tax law) require me to keep it.',
        privacyObjectionHeading: 'Right to object',
        privacyObjection: 'If I process data based on my legitimate interest (Art. 6(1)(f) GDPR), you can object to this processing at any time on grounds relating to your particular situation (Art. 21 GDPR). I will then no longer process your data, unless I can demonstrate compelling legitimate grounds that override your interests, or the processing serves to establish, exercise, or defend legal claims.',
        privacyIntro: 'Fonts and icons are loaded directly from this website.',
        privacyServerAnalyticsHeading: 'Server-side visitor statistics',
        privacyServerAnalytics: 'I use Cloudflare’s aggregated reports to see visits, page views and how traffic is distributed across countries. The reports are based on the HTTP requests Cloudflare processes when serving the website. This reporting requires no analytics script in your browser and uses no analytics cookies. My legitimate interest is to understand overall website usage and improve its content (Art. 6(1)(f) GDPR).',
        privacyEmail: 'If you send me an email, I process your details (for example your name, email address, and the content of your message) to answer your request (Art. 6(1)(b) GDPR). I delete this data once it is no longer needed for that purpose and no legal retention obligations apply.',
        privacyForm: 'When you fill in the contact form, I process your details (name, email address, phone number, chosen topics and your message) to get back to you and answer your request (Art. 6(1)(b) GDPR). To send the form, I use the service Web3Forms (Web3Creative, India). Web3Forms forwards your details to me by email and acts as a processor on my behalf. For this, Web3Forms uses servers from Amazon Web Services, Cloudflare and Hetzner; to protect against spam, your IP address and email address may be passed to the services CleanTalk and Akismet. Data may be transferred to countries outside the EU in the process, for example to India or the USA; according to Web3Forms, such transfers are based on the EU Standard Contractual Clauses. Web3Forms stores form data for a maximum of three years. More: web3forms.com/privacy. I delete your details myself as soon as they are no longer needed and no legal retention obligations apply.',
        privacyStorage: 'Only two settings are saved in your browser’s storage: your language choice, if you switch the language, and your decision about the calendar. This information stays on your device and is not sent to me.',
        privacyRights: 'You have the right to access, correction, deletion, restriction of processing, data portability, and objection. You can withdraw any consent at any time with effect for the future. You also have the right to lodge a complaint with a data protection supervisory authority.',
        footerTagline: 'Mobility & Fitness Coaching for more freedom of movement in everyday life.',
        footerHealthNote: 'My coaching does not replace medical treatment.',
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

// In Node (build.js and the tests) `require('./script.js')` returns the dictionary.
if (typeof module !== 'undefined' && module.exports) {
    module.exports = translations;
}

function initializePage() {
    const supportedLanguages = ['en', 'de'];
    const defaultLanguage = 'en';

    // build.js marks finished pages; without the marker this is the raw template.
    const isBuiltPage = document.documentElement.hasAttribute('data-built');
    const languageLinks = document.querySelectorAll('[data-lang-switch]');
    const bookingLinks = document.querySelectorAll('a[href="#booking"]');
    const bookingSection = document.querySelector('#booking');

    /*
        The visitor's explicit language choice is kept in localStorage as
        "preferredLanguage" ('en' or 'de'). It is written only when the visitor
        clicks DE or EN. On a built page, a small script that build.js puts into
        <head> reads it and opens the stored language version before the page
        is shown. Storage may be blocked, so every access is wrapped in try/catch.
    */
    const languageStorageKey = 'preferredLanguage';

    function readStoredLanguage() {
        try {
            const stored = localStorage.getItem(languageStorageKey);
            return supportedLanguages.includes(stored) ? stored : null;
        } catch (error) {
            return null;
        }
    }

    function storeLanguage(language) {
        try {
            localStorage.setItem(languageStorageKey, language);
        } catch (error) {
            // Storage is blocked: the choice simply is not remembered.
        }
    }

    /*
        On a built page the address decides the language, so it is read from
        <html lang>. The template opens in the stored language, or in English.
    */
    let currentLanguage = defaultLanguage;
    if (isBuiltPage) {
        if (supportedLanguages.includes(document.documentElement.lang)) {
            currentLanguage = document.documentElement.lang;
        }
    } else {
        currentLanguage = readStoredLanguage() || defaultLanguage;
    }

    function translatePage(language) {
        const dictionary = translations[language] || translations[defaultLanguage];

        currentLanguage = language;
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

        document.querySelectorAll('[data-i18n-alt]').forEach((element) => {
            const key = element.dataset.i18nAlt;
            if (dictionary[key]) {
                element.alt = dictionary[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria-label]').forEach((element) => {
            const key = element.dataset.i18nAriaLabel;
            if (dictionary[key]) {
                element.setAttribute('aria-label', dictionary[key]);
            }
        });

        document.querySelectorAll('[data-i18n-content]').forEach((element) => {
            const key = element.dataset.i18nContent;
            if (dictionary[key]) {
                element.setAttribute('content', dictionary[key]);
            }
        });

        languageLinks.forEach((link) => {
            const isActive = link.dataset.langSwitch === language;
            link.classList.toggle('is-active', isActive);
            if (isActive) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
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

    /*
        Built pages: DE/EN are ordinary links to the other language version;
        the click only stores the choice and the link opens as usual.
        Template: the links store the choice and switch the language in place.
    */
    languageLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const language = link.dataset.langSwitch;
            if (!supportedLanguages.includes(language)) {
                return;
            }
            storeLanguage(language);
            if (!isBuiltPage) {
                event.preventDefault();
                translatePage(language);
            }
        });
    });

    bookingLinks.forEach((link) => {
        link.addEventListener('click', scrollToBooking);
    });

    // Built pages already contain the right text; the template is translated
    // to the stored language, or to English.
    if (!isBuiltPage) {
        translatePage(currentLanguage);
    }
    initializeRevealAnimation();
    initializeMobileConversionBar();
    initializeConceptLinks();
    initializeActiveNav();
    initializeAppShowcase();

    /*
        App section: one phone, three screenshots. Every few seconds the
        phone shows the next screenshot and the matching feature in the list
        is marked. Clicking a feature shows its screenshot right away. With
        "reduce motion" switched on, the screen only changes on click.
    */
    function initializeAppShowcase() {
        const images = Array.from(document.querySelectorAll('.phone-3d-screen img'));
        const buttons = Array.from(document.querySelectorAll('.app-feature'));

        if (!images.length || images.length !== buttons.length) {
            return;
        }

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let current = 0;
        let timer = null;

        function show(index) {
            current = index;
            images.forEach((image, i) => image.classList.toggle('is-active', i === index));
            buttons.forEach((button, i) => {
                button.classList.toggle('is-active', i === index);
                button.setAttribute('aria-pressed', String(i === index));
            });
        }

        function start() {
            if (reduceMotion) {
                return;
            }
            window.clearInterval(timer);
            timer = window.setInterval(() => show((current + 1) % images.length), 4000);
        }

        buttons.forEach((button, index) => {
            button.addEventListener('click', () => {
                show(index);
                start();
            });
        });

        images.forEach((image) => {
            image.loading = 'eager';
        });

        show(0);
        start();
    }

    /*
        The menu shows where the visitor is: the link of the part they are
        reading gets the "is-current" class. A part starts at its link target
        and runs until the next link target, so "My approach" stays marked
        through all sections up to "The process". Above the first target
        (the hero) no link is marked.
    */
    function initializeActiveNav() {
        const links = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
        const parts = links
            .map((link) => ({ link, target: document.querySelector(link.getAttribute('href')) }))
            .filter((part) => part.target);

        if (!parts.length) {
            return;
        }

        let scheduled = false;

        function update() {
            scheduled = false;
            const header = document.querySelector('.site-header');
            const line = (header ? header.offsetHeight : 0) + window.innerHeight * 0.3;
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            let current = null;

            parts.forEach((part) => {
                if (part.target.getBoundingClientRect().top <= line) {
                    current = part;
                }
            });

            if (atBottom) {
                current = parts[parts.length - 1];
            }

            parts.forEach((part) => {
                const isCurrent = part === current;
                part.link.classList.toggle('is-current', isCurrent);
                if (isCurrent) {
                    part.link.setAttribute('aria-current', 'location');
                } else {
                    part.link.removeAttribute('aria-current');
                }
            });
        }

        function schedule() {
            if (!scheduled) {
                scheduled = true;
                window.requestAnimationFrame(update);
            }
        }

        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        update();
    }

    /*
        "My approach": a circle in the graphic and its block in the list belong
        together. Pointing at one turns both teal. They are paired by order:
        the first circle goes with the first block, and so on.
    */
    function initializeConceptLinks() {
        const nodes = document.querySelectorAll('.concept-node');
        const items = document.querySelectorAll('.concept-list li');

        nodes.forEach((node, index) => {
            const pair = [node, items[index]];
            if (!pair[1]) {
                return;
            }

            pair.forEach((element) => {
                element.addEventListener('mouseenter', () => {
                    pair.forEach((part) => part.classList.add('is-active'));
                });
                element.addEventListener('mouseleave', () => {
                    pair.forEach((part) => part.classList.remove('is-active'));
                });
            });
        });
    }

    /*
        Phones: the logo row slides away while scrolling down and comes back as
        soon as the visitor scrolls up a little; the menu row always stays
        visible. At the top everything is shown. --header-shift is the height
        of the logo row, measured each time, so a wrapped menu still fits.
    */
    const phoneQuery = window.matchMedia('(max-width: 640px)');
    const siteHeader = document.querySelector('.site-header');
    const siteNav = document.querySelector('.site-nav');
    let lastScrollY = window.scrollY;

    function updateHeaderVisibility() {
        const y = window.scrollY;
        const delta = y - lastScrollY;

        if (!phoneQuery.matches || !siteHeader || y < siteHeader.offsetHeight || siteHeader.contains(document.activeElement)) {
            document.body.classList.remove('header-hidden');
        } else if (delta > 6) {
            if (siteNav) {
                const shift = siteNav.getBoundingClientRect().top - siteHeader.getBoundingClientRect().top;
                siteHeader.style.setProperty('--header-shift', `${Math.round(shift)}px`);
            }
            document.body.classList.add('header-hidden');
        } else if (delta < -6) {
            document.body.classList.remove('header-hidden');
        }

        if (Math.abs(delta) > 6 || y < siteHeader.offsetHeight) {
            lastScrollY = y;
        }
    }

    window.addEventListener('scroll', updateHeaderVisibility, { passive: true });
    phoneQuery.addEventListener('change', updateHeaderVisibility);

    /*
        Contact form (sent through Web3Forms).
        The topic chips are checkboxes; "Sonstiges" opens a small text field.
        When data-endpoint is set, the answers are sent to Web3Forms, which
        emails them to Tatsiana (subject and field names in German). While it
        is empty, the visitor's email app opens with the answers filled in.
    */
    const contactForm = document.querySelector('#contact-form');

    if (contactForm) {
        const otherCheckbox = contactForm.querySelector('#topic-other');
        const otherField = contactForm.querySelector('#topic-other-field');
        const errorBox = contactForm.querySelector('#form-error');
        const submitButton = contactForm.querySelector('.form-submit');
        const successBox = document.querySelector('#form-success');
        const requiredFields = contactForm.querySelectorAll('[required]');

        const text = (key) => translations[currentLanguage][key];

        function isFieldValid(field) {
            const value = field.value.trim();

            if (field.type === 'email') {
                return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
            }

            if (field.type === 'tel') {
                return value.replace(/\D/g, '').length >= 6;
            }

            return value.length >= 2;
        }

        function markField(field, showError) {
            const wrapper = field.closest('.form-field');
            const valid = isFieldValid(field);
            wrapper.classList.toggle('is-valid', valid);
            wrapper.classList.toggle('is-invalid', showError && !valid);
            field.setAttribute('aria-invalid', showError && !valid ? 'true' : 'false');
            return valid;
        }

        otherCheckbox.addEventListener('change', () => {
            otherField.hidden = !otherCheckbox.checked;

            if (otherCheckbox.checked) {
                otherField.querySelector('input').focus();
            }
        });

        requiredFields.forEach((field) => {
            field.addEventListener('input', () => {
                markField(field, field.closest('.form-field').classList.contains('is-invalid'));
            });
            field.addEventListener('blur', () => {
                if (field.value.trim() !== '') {
                    markField(field, true);
                }
            });
        });

        function collectAnswers() {
            const data = new FormData(contactForm);
            const topicNames = {
                nutrition: text('formTopicNutrition'),
                muscle: text('formTopicMuscle'),
                mobility: text('formTopicMobility'),
                back: text('formTopicBack'),
                other: text('formTopicOther'),
            };

            return {
                name: (data.get('name') || '').trim(),
                email: (data.get('email') || '').trim(),
                phone: (data.get('phone') || '').trim(),
                // Remove the hidden hyphenation hint (\u00AD) before the names go into the email.
                topics: data.getAll('topics').map((topic) => topicNames[topic].replace(/\u00AD/g, '')),
                other: (data.get('other') || '').trim(),
                message: (data.get('message') || '').trim(),
                language: currentLanguage,
            };
        }

        function showSuccess(titleKey, textKey) {
            const title = successBox.querySelector('h3');
            const paragraph = successBox.querySelector('p');
            title.dataset.i18n = titleKey;
            paragraph.dataset.i18n = textKey;
            title.textContent = text(titleKey);
            paragraph.textContent = text(textKey);
            contactForm.hidden = true;
            successBox.hidden = false;
            successBox.focus();
        }

        function openEmailApp(answers) {
            const lines = [
                `${text('formNameLabel')}: ${answers.name}`,
                `${text('formEmailLabel')}: ${answers.email}`,
                `${text('formPhoneLabel')}: ${answers.phone}`,
                `${text('formTopicsLegend')} ${answers.topics.join(', ') || '-'}`,
            ];

            if (answers.other) {
                lines.push(`${text('formTopicOther')}: ${answers.other}`);
            }

            if (answers.message) {
                lines.push('', answers.message);
            }

            const subject = `${text('formSubmit')}: ${answers.name}`;
            window.location.href = `mailto:${contactForm.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
        }

        contactForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            errorBox.hidden = true;

            const invalidFields = [...requiredFields].filter((field) => !markField(field, true));

            if (invalidFields.length > 0) {
                errorBox.dataset.i18n = 'formErrorRequired';
                errorBox.textContent = text('formErrorRequired');
                errorBox.hidden = false;
                invalidFields[0].focus();
                return;
            }

            // Spam bots fill in the hidden field; people never see it.
            if (contactForm.elements.website.value !== '') {
                showSuccess('formSuccessTitle', 'formSuccessText');
                return;
            }

            const answers = collectAnswers();
            const endpoint = contactForm.dataset.endpoint;

            if (!endpoint) {
                openEmailApp(answers);
                showSuccess('formMailTitle', 'formMailText');
                return;
            }

            submitButton.disabled = true;
            submitButton.classList.add('is-sending');

            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({
                        access_key: contactForm.dataset.accessKey,
                        subject: `Neue Anfrage über tatsi-in-motion.com: ${answers.name}`,
                        from_name: 'Tatsi in Motion Website',
                        replyto: answers.email,
                        Name: answers.name,
                        'E-Mail': answers.email,
                        Telefon: answers.phone,
                        Themen: answers.topics.join(', ') || '–',
                        Sonstiges: answers.other || '–',
                        Nachricht: answers.message || '–',
                        Sprache: answers.language === 'de' ? 'Deutsch' : 'Englisch',
                    }),
                });
                const result = await response.json().catch(() => ({}));

                if (!response.ok || result.success === false) {
                    throw new Error(`Status ${response.status}`);
                }

                showSuccess('formSuccessTitle', 'formSuccessText');
            } catch (error) {
                errorBox.dataset.i18n = 'formErrorSend';
                errorBox.textContent = text('formErrorSend');
                errorBox.hidden = false;
            } finally {
                submitButton.disabled = false;
                submitButton.classList.remove('is-sending');
            }
        });
    }
}

// The page code needs a browser; Node only reads the dictionary above.
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializePage);
}
