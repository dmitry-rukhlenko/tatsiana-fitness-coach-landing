/*
    Tatsiana Rukhlenko landing page behavior.

    The page stays intentionally simple:
    - no external JavaScript dependencies,
    - no analytics,
    - no backend form submission,
    - language switching happens in the browser.
*/

document.addEventListener('DOMContentLoaded', () => {
    const supportedLanguages = ['de', 'en'];
    const defaultLanguage = 'de';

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
            navCta: 'Kostenlose Beratung',
            heroEyebrow: 'Tatsiana Rukhlenko Fitness Coaching',
            heroTitle: 'Freier bewegen. Stärker trainieren. Besser fühlen.',
            heroLead: 'Kostenlose Online-Beratung für Erwachsene, die mehr Bewegungsfreiheit, bessere Haltung und ein Training suchen, das wirklich in den Alltag passt.',
            heroPrimary: 'Kostenlose Beratung',
            mobileCtaPrimary: 'Termin buchen',
            mobileCtaEmail: 'Email',
            forYouEyebrow: 'Für wen',
            forYouTitle: 'Keine Lust mehr, dich von deinem Körper ausbremsen zu lassen?',
            forYouLead: 'Mit mir an deiner Seite kannst du:',
            benefit1: 'Einen gesunden, starken Rücken bekommen und langes Sitzen ausgleichen',
            benefit2: 'Deine Haltung verbessern und dich in deinem Körper selbstbewusster fühlen',
            benefit3: 'Muskeln aufbauen, die deinem Körper helfen, sich als Ganzes zu bewegen',
            benefit4: 'Deinem Körper vertrauen lernen und Freude an Bewegung erleben',
            benefit5: 'Alles machen, was du liebst, ohne dich von deinem Körper eingeschränkt zu fühlen',
            servicesTitle: 'Mein Ansatz',
            coachingTitle: 'Davon profitierst du:',
            coachingStartTitle: 'Persönlicher Start',
            coachingStartText: '1:1-Onboarding-Call (30 Min.): Wir besprechen deine Ausgangssituation und setzen gemeinsam deine Ziele.',
            coachingPlanTitle: 'Training, das zu dir passt',
            coachingPlanText: 'Individuelle Trainingspläne für zu Hause, Alternativpläne für den Urlaub und regelmäßige Fortschrittsanalysen mit Anpassungen.',
            coachingExercisesTitle: 'Sorgfältig ausgewählter Trainingsplan',
            coachingExercisesText: 'Sorgfältig ausgewählte Übungen für deine individuellen Bedürfnisse, die Mobility- und Krafttraining verbinden.',
            coachingFeedbackTitle: 'Feedback und 1:1-Training',
            coachingFeedbackText: 'Feedback zu deiner Übungsausführung, live oder per Video, und feste Termine für Online-Personal-Training 1:1.',
            coachingNutritionTitle: 'Ernährung leicht gemacht',
            coachingNutritionText: 'Gemeinsam legen wir deine Ernährungsziele fest. Du bekommst einfache Tools, um sie im Blick zu behalten, und leicht umsetzbare Tipps auf Basis deiner Ernährungsanalyse.',
            coachingSupportTitle: 'Tägliche Begleitung und Motivation',
            coachingSupportText: 'Täglicher Chat-Support und ein wöchentlicher Check-in in der App: Rückblick, neue Wochenziele und Feedback, bei Bedarf als 10-minütiges Gespräch.',
            servicesLead: 'Ich zeige dir, wie du Fitness und Ernährung effektiv, gesund und mit Freude angehst.',
            servicesCta: 'Kostenlose Beratung',
            mobilityServicesTitle: 'Mobility-Fokus',
            processEyebrow: 'Ablauf',
            processTitle: 'Von der Anfrage zum klaren nächsten Schritt.',
            processOneTitle: 'Termin wählen',
            processOneText: 'Du wählst im Kalender einen freien Termin, der dir passt.',
            processTwoTitle: 'Bestätigung erhalten',
            processTwoText: 'Du bekommst per E-Mail eine Bestätigung mit allen Details.',
            processThreeTitle: 'Online sprechen',
            processThreeText: 'Im Gespräch klären wir, was dich bewegt, was dich einschränkt und welche Richtung Sinn ergibt.',
            processFourTitle: 'Nächsten Schritt kennen',
            processFourText: 'Du bekommst eine klare Empfehlung, ohne medizinische Diagnose oder unrealistische Versprechen.',
            aboutEyebrow: 'Über mich',
            aboutTitle: 'Gib deinem Körper die Bewegung, die er verdient, und erlebe, wie sich dein Leben zum Besseren verändert.',
            aboutTextOne: 'Viele Jahre lang habe ich gegen meinen Körper trainiert statt mit ihm: zu intensiv, zu oft, ohne genug Erholung, ohne klare Struktur und ohne auf meine Ernährung zu achten.',
            aboutTextTwo: 'Die Ausbildung zur zertifizierten Personal Trainerin hat meinen Blick darauf verändert. Ich habe gelernt, effektiv, gesund und mit Freude zu trainieren: mit weniger Quälerei, aber mehr Spaß und besseren Ergebnissen.',
            aboutTextThree: '2025 habe ich Calisthenics für mich entdeckt, und es ist schnell meine liebste Form des Krafttrainings geworden. Damit fühle ich mich stark und selbstbewusst in meinem Körper. Zusammen mit gezieltem Mobility-Training kann ich mich heute frei bewegen und habe mir einen Körper aufgebaut, auf den ich mich verlassen kann.',
            aboutTextFour: 'Genau dabei möchte ich auch dich unterstützen.',
            certTitle: 'Qualifikationen',
            certPersonal: 'Personal Trainerin',
            certGroup: 'Group-Fitness-Trainerin',
            certPilates: 'Pilates-Trainerin',
            certZumba: 'Zumba-Instructorin',
            faqEyebrow: 'FAQ',
            faqTitle: 'Häufige Fragen vor der ersten Beratung.',
            faqOneQuestion: 'Ist das nur für sportliche Menschen?',
            faqOneAnswer: 'Nein. Die Beratung ist besonders sinnvoll, wenn du einen verständlichen Einstieg suchst und wissen möchtest, wie du ohne Überforderung anfangen kannst.',
            faqTwoQuestion: 'Geht es um Schmerzbehandlung?',
            faqTwoAnswer: 'Nein. Das Coaching ersetzt keine medizinische Diagnose oder Therapie. Wir sprechen vorsichtig über Bewegungseinschränkungen und alltagstaugliche Trainingsmöglichkeiten.',
            faqThreeQuestion: 'Brauche ich Equipment?',
            faqThreeAnswer: 'Für die erste Beratung nicht. Wenn später ein Training entsteht, wird es an dein Umfeld angepasst: Zuhause, Studio oder einfache Hilfsmittel.',
            faqFourQuestion: 'Wie buche ich aktuell einen Termin?',
            faqFourAnswer: 'Wähle unten auf der Seite im Kalender einen Termin. Du bekommst danach eine Bestätigung per E-Mail.',
            faqFiveQuestion: 'In welcher Sprache findet das Coaching statt?',
            faqFiveAnswer: 'Auf Deutsch oder Englisch, ganz wie du möchtest. Das gilt für die Beratung, das Training und den Chat.',
            contactEyebrow: 'Lieber direkt schreiben?',
            bookingEyebrow: 'Online buchen',
            bookingTitle: 'Buche deine kostenlose Beratung',
            bookingLead: 'Wähle in meinem Kalender einen Termin, der dir passt.',
            bookingConsentText: 'Der Kalender wird von Calendly (USA) bereitgestellt und erst geladen, wenn du auf den Button klickst. Calendly kann dann Cookies setzen und Daten wie deine IP-Adresse verarbeiten. Deine Auswahl wird auf diesem Gerät gespeichert, damit der Kalender beim nächsten Besuch direkt erscheint. Du kannst ihn jederzeit wieder ausblenden.',
            bookingHide: 'Kalender ausblenden und Auswahl vergessen',
            bookingPrivacyLink: 'Mehr in der Datenschutzerklärung',
            bookingButton: 'Kalender anzeigen',
            bookingExternal: 'Calendly in neuem Tab öffnen',
            impressumTitle: 'Impressum',
            impressumProvider: 'Angaben gemäß § 5 DDG',
            addressPlaceholder: 'Adresse folgt',
            legalContact: 'Kontakt',
            vatPlaceholder: 'folgt',
            impressumNote: 'Hinweis: Adresse, USt-IdNr. und weitere Pflichtangaben müssen vor dem öffentlichen Launch final geprüft und ergänzt werden.',
            privacyTitle: 'Datenschutzerklärung',
            privacyIntro: 'Diese MVP-Version verwendet keine Analytics-Skripte, keine Marketing-Pixel und keine eingebetteten Drittanbieter-Widgets.',
            privacyForm: 'Wenn du das Formular nutzt, öffnet dein E-Mail-Programm eine vorbereitete Nachricht. Die Verarbeitung erfolgt dann über deine E-Mail-App und den E-Mail-Dienst der Empfängerin.',
            privacyRights: 'Du kannst Auskunft, Berichtigung oder Löschung deiner personenbezogenen Daten verlangen. Die finale Datenschutzerklärung muss vor dem Launch rechtlich geprüft werden.',
            footerTagline: 'Mobility & Fitness Coaching für mehr Bewegungsfreiheit im Alltag.',
            footerImpressum: 'Impressum',
            footerPrivacy: 'Datenschutz',
            legalHomeLabel: 'Tatsi in motion – Zur Startseite von Tatsiana Rukhlenko',
            legalPageEyebrow: 'Anbieterkennzeichnung',
            legalPageTitle: 'Impressum',
            legalPageIntro: 'Angaben gemäß § 5 DDG. Diese Seite enthält typische Pflichtangaben für den MVP und muss vor dem öffentlichen Launch mit den finalen Daten geprüft und ergänzt werden.',
            legalProviderHeading: 'Angaben gemäß § 5 DDG',
            legalCountry: 'Deutschland',
            legalContactEmailLabel: 'E-Mail:',
            legalContactInstagramLabel: 'Instagram:',
            legalContactNote: 'Eine Telefonnummer oder ein weiterer unmittelbarer elektronischer Kontaktweg sollte ergänzt werden, sobald die finalen Kontaktdaten vorliegen.',
            legalVatHeading: 'Umsatzsteuer',
            legalVatText: 'Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: folgt',
            legalResponsibleHeading: 'Verantwortlich für den Inhalt',
            legalResponsibleNote: 'Falls die Website später journalistisch-redaktionelle Inhalte enthält, muss diese Angabe vor dem Launch nach § 18 Abs. 2 MStV final geprüft werden.',
            legalOdrHeading: 'EU-Streitschlichtung',
            legalOdrPrefix: 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit:',
            legalConsumerHeading: 'Verbraucherstreitbeilegung',
            legalConsumerText: 'Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
            legalContentLiabilityHeading: 'Haftung für Inhalte',
            legalContentLiabilityText: 'Als Diensteanbieterin sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir bemühen uns, die Inhalte aktuell und korrekt zu halten. Eine Gewähr für Vollständigkeit, Richtigkeit und Aktualität wird jedoch nicht übernommen.',
            legalLinksLiabilityHeading: 'Haftung für Links',
            legalLinksLiabilityText: 'Diese Website kann Links zu externen Websites Dritter enthalten, auf deren Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte ist der jeweilige Anbieter oder Betreiber der verlinkten Seite verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entfernen wir entsprechende Links zeitnah.',
            legalCopyrightHeading: 'Urheberrecht',
            legalCopyrightText: 'Die auf dieser Website erstellten Inhalte, Texte, Bilder und Gestaltungen unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung oder sonstige Nutzung außerhalb der Grenzen des Urheberrechts benötigen die vorherige Zustimmung der jeweiligen Rechteinhaberin.',
            legalPhotoCredit: 'Bildnachweis: Fotos von Tatsiana Rukhlenko beziehungsweise mit Zustimmung für diese Website bereitgestellte Trainerfotos.',
            legalMvpHeading: 'Hinweis zum MVP',
            legalMvpText: 'Adresse, Telefonnummer beziehungsweise weiterer Kontaktweg, Umsatzsteuerdaten, Qualifikationen und gegebenenfalls weitere Pflichtangaben müssen vor Veröffentlichung final ergänzt und rechtlich geprüft werden.',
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
            navCta: 'Free consultation',
            heroEyebrow: 'Tatsiana Rukhlenko Fitness Coaching',
            heroTitle: 'Build a body that keeps up with the life you want.',
            heroLead: 'I help busy women move freely and feel strong and confident in their bodies.',
            heroPrimary: 'Free consultation',
            mobileCtaPrimary: 'Book a time',
            mobileCtaEmail: 'Email',
            forYouEyebrow: 'Who it helps',
            forYouTitle: 'Tired of feeling held back by your body?',
            forYouLead: 'Working with me will help you:',
            benefit1: 'Get a healthy, strong back and counteract long hours of sitting',
            benefit2: 'Improve your posture and feel more confident in your body',
            benefit3: 'Build muscles that help your body move together as a whole',
            benefit4: 'Learn to trust your body and find joy in movement',
            benefit5: 'Do all the activities you love without feeling restricted by your body',
            servicesTitle: 'My approach',
            coachingTitle: 'You will benefit from:',
            coachingStartTitle: 'A personal start',
            coachingStartText: 'A 1:1 onboarding call (30 min) to talk through where you are now and set your goals together.',
            coachingPlanTitle: 'Training that fits you',
            coachingPlanText: 'Individual training plans for home, alternative plans for holidays, and regular progress reviews with adjustments.',
            coachingExercisesTitle: 'Carefully chosen training plan',
            coachingExercisesText: 'A thorough selection of exercises based on your specific needs, combining mobility and strength training.',
            coachingFeedbackTitle: 'Feedback and 1:1 training',
            coachingFeedbackText: 'Feedback on your technique, live or by video, and fixed appointments for 1:1 online personal training.',
            coachingNutritionTitle: 'Nutrition made easy',
            coachingNutritionText: 'Together we set your nutrition goals. You get simple tools to track them and easy-to-apply changes based on your nutrition analysis.',
            coachingSupportTitle: 'Daily support and motivation',
            coachingSupportText: 'Daily chat support and a weekly check-in in the app: looking back, new weekly goals, and feedback, with a 10-minute call when needed.',
            servicesLead: 'I will show you how to approach fitness and nutrition in an effective, healthy and fun way.',
            servicesCta: 'Free consultation',
            mobilityServicesTitle: 'Mobility focus',
            processEyebrow: 'Process',
            processTitle: 'From request to a clear next step.',
            processOneTitle: 'Choose a time',
            processOneText: 'You pick a free slot in the calendar that suits you.',
            processTwoTitle: 'Get a confirmation',
            processTwoText: 'You receive a confirmation with all the details by email.',
            processThreeTitle: 'Talk online',
            processThreeText: 'In the call, we clarify what moves you, what limits you, and which direction makes sense.',
            processFourTitle: 'Know the next step',
            processFourText: 'You receive a clear recommendation without medical diagnosis or unrealistic promises.',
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
            faqTitle: 'Common questions before the first consultation.',
            faqOneQuestion: 'Is this only for athletic people?',
            faqOneAnswer: 'No. The consultation is especially useful if you want an understandable start and want to begin without overwhelm.',
            faqTwoQuestion: 'Is this pain treatment?',
            faqTwoAnswer: 'No. Coaching does not replace medical diagnosis or therapy. We carefully discuss movement limitations and practical training options.',
            faqThreeQuestion: 'Do I need equipment?',
            faqThreeAnswer: 'Not for the first consultation. If training is developed later, it can be adapted to your setting: home, gym, or simple tools.',
            faqFourQuestion: 'How do I book a time right now?',
            faqFourAnswer: 'Choose a time in the calendar at the bottom of the page. You will receive a confirmation by email.',
            faqFiveQuestion: 'In which language is the coaching?',
            faqFiveAnswer: 'In German or English, whichever you prefer. This applies to the consultation, the training, and the chat.',
            contactEyebrow: 'Prefer to message me directly?',
            bookingEyebrow: 'Book online',
            bookingTitle: 'Book your free consultation',
            bookingLead: 'Choose a time that suits you in my calendar.',
            bookingConsentText: 'The calendar is provided by Calendly (USA) and only loads after you click the button. Calendly may then set cookies and process data such as your IP address. Your choice is saved on this device, so the calendar appears directly on your next visit. You can hide it again at any time.',
            bookingHide: 'Hide calendar and forget my choice',
            bookingPrivacyLink: 'More in the privacy policy',
            bookingButton: 'Show calendar',
            bookingExternal: 'Open Calendly in a new tab',
            impressumTitle: 'Imprint',
            impressumProvider: 'Information according to Section 5 DDG',
            addressPlaceholder: 'Address to be added',
            legalContact: 'Contact',
            vatPlaceholder: 'to be added',
            impressumNote: 'Note: address, VAT ID, and any further mandatory legal details must be reviewed and completed before public launch.',
            privacyTitle: 'Privacy Policy',
            privacyIntro: 'This MVP version does not use analytics scripts, marketing pixels, or embedded third-party widgets.',
            privacyForm: 'When you use the form, your email app opens a prepared message. Processing then happens through your email app and the recipient email service.',
            privacyRights: 'You may request access, correction, or deletion of your personal data. The final privacy policy must be legally reviewed before launch.',
            footerTagline: 'Mobility & Fitness Coaching for more freedom of movement in everyday life.',
            footerImpressum: 'Imprint',
            footerPrivacy: 'Privacy',
            legalHomeLabel: 'Tatsi in motion – Go to Tatsiana Rukhlenko homepage',
            legalPageEyebrow: 'Provider information',
            legalPageTitle: 'Imprint',
            legalPageIntro: 'Information according to Section 5 DDG. This page contains typical legal notice information for the MVP and must be reviewed and completed with final details before public launch.',
            legalProviderHeading: 'Information according to Section 5 DDG',
            legalCountry: 'Germany',
            legalContactEmailLabel: 'Email:',
            legalContactInstagramLabel: 'Instagram:',
            legalContactNote: 'A phone number or another direct electronic contact option should be added once the final contact details are available.',
            legalVatHeading: 'VAT',
            legalVatText: 'VAT identification number according to Section 27a of the German VAT Act: to be added',
            legalResponsibleHeading: 'Responsible for content',
            legalResponsibleNote: 'If the website later contains journalistic-editorial content, this information must be reviewed before launch according to Section 18(2) MStV.',
            legalOdrHeading: 'EU dispute resolution',
            legalOdrPrefix: 'The European Commission provides a platform for online dispute resolution:',
            legalConsumerHeading: 'Consumer dispute resolution',
            legalConsumerText: 'We are not obliged and not willing to participate in dispute resolution proceedings before a consumer arbitration board.',
            legalContentLiabilityHeading: 'Liability for content',
            legalContentLiabilityText: 'As a service provider, we are responsible for our own content on these pages under general law. We make reasonable efforts to keep the content current and correct. However, no guarantee is given for completeness, accuracy, or timeliness.',
            legalLinksLiabilityHeading: 'Liability for links',
            legalLinksLiabilityText: 'This website may contain links to external third-party websites over whose content we have no influence. The respective provider or operator of the linked page is responsible for that third-party content. If we become aware of legal violations, we will remove corresponding links promptly.',
            legalCopyrightHeading: 'Copyright',
            legalCopyrightText: 'The content, text, images, and design created for this website are subject to German copyright law. Reproduction, editing, distribution, or other use beyond the limits of copyright law requires prior consent from the respective rights holder.',
            legalPhotoCredit: 'Photo credit: photos of Tatsiana Rukhlenko or trainer photos provided with permission for this website.',
            legalMvpHeading: 'MVP note',
            legalMvpText: 'Address, phone number or another contact option, VAT details, qualifications, and any further mandatory information must be finalized and legally reviewed before publication.',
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

    /*
        The hero lines move with SVG <animate>, which the CSS reduced-motion
        rule cannot stop. Pause them for visitors who prefer less motion.
    */
    const heroLines = document.querySelector('.hero-lines');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function updateHeroLineMotion() {
        if (!heroLines || typeof heroLines.pauseAnimations !== 'function') {
            return;
        }

        if (reducedMotion.matches) {
            heroLines.pauseAnimations();
            heroLines.setCurrentTime(0);
        } else {
            heroLines.unpauseAnimations();
        }
    }

    reducedMotion.addEventListener('change', updateHeroLineMotion);

    /*
        Fit the hero lines into the empty area below the intro text, left of
        the photo and above the button, so they never run behind text or the
        photo. The text length changes with the language and screen size, so
        this runs again whenever the layout changes.
    */
    const hero = document.querySelector('.hero');
    const heroLead = hero ? hero.querySelector('.hero-lead') : null;
    const heroButton = hero ? hero.querySelector('.hero-cta') : null;
    const heroMedia = hero ? hero.querySelector('.hero-media') : null;
    const minimumLineWidth = 140;
    const gapBelowIntro = 4;
    const gapAboveButton = 12;
    const gapBeforePhoto = 16;
    // The thin teal line around the photo sits 10px outside it.
    const photoLineSpace = 12;

    function positionHeroLines() {
        if (!heroLines || !hero || !heroLead) {
            return;
        }

        const heroBox = hero.getBoundingClientRect();
        const leadBottom = heroLead.getBoundingClientRect().bottom;
        const buttonTop = heroButton ? heroButton.getBoundingClientRect().top : heroBox.bottom;
        const mediaLeft = heroMedia ? heroMedia.getBoundingClientRect().left - photoLineSpace : heroBox.right;

        const top = leadBottom - heroBox.top + gapBelowIntro;
        const height = buttonTop - heroBox.top - top - gapAboveButton;
        const left = 0;
        const width = mediaLeft - heroBox.left - gapBeforePhoto;

        if (width < minimumLineWidth || height < 60) {
            heroLines.classList.add('is-hidden');
            return;
        }

        heroLines.classList.remove('is-hidden');
        heroLines.style.setProperty('--lines-top', `${Math.round(top)}px`);
        heroLines.style.setProperty('--lines-left', `${Math.round(left)}px`);
        heroLines.style.setProperty('--lines-width', `${Math.round(width)}px`);
        heroLines.style.setProperty('--lines-height', `${Math.round(height)}px`);
    }

    if (heroLines && hero && 'ResizeObserver' in window) {
        new ResizeObserver(positionHeroLines).observe(hero);
    }

    languageButtons.forEach((button) => {
        button.addEventListener('click', positionHeroLines);
    });

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(positionHeroLines);
    }

    translatePage(getInitialLanguage());
    initializeRevealAnimation();
    initializeMobileConversionBar();
    updateHeroLineMotion();
    positionHeroLines();

    // The text slides in slightly on load, so measure again once it has settled.
    window.setTimeout(positionHeroLines, 800);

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
