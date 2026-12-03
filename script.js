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
            topQuote: 'Gib deinem Körper die Bewegung, die er verdient, und erlebe, wie sich dein Leben zum Besseren verändert.',
            mobileCtaPrimary: 'Termin buchen',
            mobileCtaEmail: 'Email',
            forYouEyebrow: 'Für wen',
            forYouTitle: 'Für Erwachsene, die sich nicht mehr steif durch den Tag bewegen wollen.',
            forYouLead: 'Der erste Schritt ist keine harte Challenge. Es ist ein klares Gespräch darüber, was dich im Alltag einschränkt und welche Trainingsrichtung sinnvoll ist.',
            benefitOneTitle: 'Mehr Bewegungs\u00ADfreiheit',
            benefitOneText: 'Für Menschen, die sich im Rücken, in Hüfte, Schultern oder Nacken oft eingeschränkt fühlen.',
            benefitTwoTitle: 'Bessere Haltung',
            benefitTwoText: 'Für alle, die viel sitzen und wieder stabiler, aufrechter und bewusster trainieren möchten.',
            benefitThreeTitle: 'Sicherer Wiedereinstieg',
            benefitThreeText: 'Für Erwachsene, die nach einer Pause wieder anfangen wollen und einen ruhigen, nachvollziehbaren Plan brauchen.',
            servicesTitle: 'Meine Leistungen',
            coachingTitle: 'Das ist im Coaching enthalten',
            coachingStartTitle: 'Persönlicher Start',
            coachingStartText: '1:1-Onboarding-Call (30 Min.): Wir besprechen deine Ausgangssituation und setzen gemeinsam deine Ziele.',
            coachingPlanTitle: 'Training, das zu dir passt',
            coachingPlanText: 'Individuelle Trainingspläne für zu Hause, Alternativpläne für den Urlaub und regelmäßige Fortschrittsanalysen mit Anpassungen.',
            coachingExercisesTitle: 'Gezielte Übungsauswahl',
            coachingExercisesText: 'Sorgfältig ausgewählte Übungen für deine individuellen Bedürfnisse, die Mobility- und Krafttraining verbinden.',
            coachingFeedbackTitle: 'Feedback und 1:1-Training',
            coachingFeedbackText: 'Feedback zu deiner Übungsausführung, live oder per Video, und feste Termine für Online-Personal-Training 1:1.',
            coachingNutritionTitle: 'Ernährung im Alltag',
            coachingNutritionText: 'Die wichtigsten Ernährungsgrundsätze verständlich erklärt, Hilfe bei der Umsetzung und bei deinen Fragen, dazu Rezeptideen.',
            coachingSupportTitle: 'Begleitung jeden Tag',
            coachingSupportText: 'Täglicher Chat-Support und ein wöchentlicher Check-in in der App: Rückblick, neue Wochenziele und Feedback, bei Bedarf als 10-minütiges Gespräch.',
            servicesLead: 'In der kostenlosen Beratung schauen wir auf Beweglichkeit, Haltung, Kontrolle und deinen realistischen nächsten Schritt.',
            servicesCta: 'Kostenlose Beratung',
            mobilityServicesTitle: 'Mobility-Fokus',
            offerEyebrow: 'Kostenlose Beratung',
            offerTitle: 'Erst verstehen, dann trainieren.',
            offerText: 'In der kostenlosen Online-Beratung sprechen wir über deinen Alltag, deine Bewegungseinschränkungen, dein Trainingslevel und deinen nächsten realistischen Schritt. Danach weißt du klarer, welche Art Training zu dir passt.',
            offerPointOne: 'Keine pauschalen Versprechen',
            offerPointTwo: 'Kein Druck, direkt ein Programm zu kaufen',
            offerPointThree: 'Ein ruhiger Blick auf Ziel, Körpergefühl und Routinen',
            offerCta: 'Kostenlose Beratung buchen',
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
            aboutEyebrow: 'Über Tatsiana',
            aboutTitle: 'Training soll sich nach mehr Freiheit anfühlen, nicht nach mehr Druck.',
            aboutTextOne: 'Tatsiana Rukhlenko arbeitet mit Menschen, die ihren Körper wieder bewusster bewegen möchten: stärker, flexibler und mit mehr Vertrauen in alltägliche Bewegung.',
            aboutTextTwo: 'Die Beratung ist der Startpunkt. Sie hilft, Ziele zu sortieren, Einschränkungen vorsichtig einzuordnen und einen Trainingsweg zu finden, der nicht überfordert.',
            certTitle: 'Qualifikationen',
            certText: 'Zertifikate und genaue Ausbildungsdetails folgen vor dem öffentlichen Launch.',
            aboutQuote: 'Ein Körper, der mit deinem Leben Schritt hält.',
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
            contactEyebrow: 'Kontakt',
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
            topQuote: 'Give your body the movement it deserves and see your life change for the better.',
            mobileCtaPrimary: 'Book a time',
            mobileCtaEmail: 'Email',
            forYouEyebrow: 'Who it helps',
            forYouTitle: 'For adults who do not want to move through the day feeling stiff',
            forYouLead: 'The first step is not a hard challenge. It is a clear conversation about what limits your movement and what kind of training direction makes sense.',
            benefitOneTitle: 'More freedom of movement',
            benefitOneText: 'For people who often feel restricted in the back, hips, shoulders, or neck.',
            benefitTwoTitle: 'Better posture',
            benefitTwoText: 'For anyone who sits a lot and wants to train with more stability, awareness, and control.',
            benefitThreeTitle: 'A safer restart',
            benefitThreeText: 'For adults returning after a break who need a calm, understandable next step.',
            servicesTitle: 'My approach',
            coachingTitle: 'What’s included in the coaching',
            coachingStartTitle: 'A personal start',
            coachingStartText: 'A 1:1 onboarding call (30 min) to talk through where you are now and set your goals together.',
            coachingPlanTitle: 'Training that fits you',
            coachingPlanText: 'Individual training plans for home, alternative plans for holidays, and regular progress reviews with adjustments.',
            coachingExercisesTitle: 'Carefully chosen exercises',
            coachingExercisesText: 'A thorough selection of exercises based on your specific needs, combining mobility and strength training.',
            coachingFeedbackTitle: 'Feedback and 1:1 training',
            coachingFeedbackText: 'Feedback on your technique, live or by video, and fixed appointments for 1:1 online personal training.',
            coachingNutritionTitle: 'Nutrition in everyday life',
            coachingNutritionText: 'The key nutrition principles explained simply, help putting them into practice and with your questions, plus recipe ideas.',
            coachingSupportTitle: 'Support every day',
            coachingSupportText: 'Daily chat support and a weekly check-in in the app: looking back, new weekly goals, and feedback, with a 10-minute call when needed.',
            servicesLead: 'In the free consultation, we look at mobility, posture, control, and your realistic next step. I will show you how to approach fitness and nutrition in an effective, healthy and fun way.',
            servicesCta: 'Free consultation',
            mobilityServicesTitle: 'Mobility focus',
            offerEyebrow: 'Free consultation',
            offerTitle: 'Understand first. Train second.',
            offerText: 'In the free online consultation, we talk about your routine, movement limitations, training level, and next realistic step. After that, you will have a clearer idea of what kind of training fits you.',
            offerPointOne: 'No generic promises',
            offerPointTwo: 'No pressure to buy a program immediately',
            offerPointThree: 'A calm look at goals, body awareness, and routines',
            offerCta: 'Book free consultation',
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
            aboutEyebrow: 'About Tatsiana',
            aboutTitle: 'Training should feel like more freedom, not more pressure.',
            aboutTextOne: 'Tatsiana Rukhlenko works with people who want to move their bodies with more awareness: stronger, more flexible, and with more confidence in everyday movement.',
            aboutTextTwo: 'The consultation is the starting point. It helps sort goals, carefully discuss limitations, and find a training path that does not overwhelm you.',
            certTitle: 'Qualifications',
            certText: 'Certificates and exact education details will be added before the public launch.',
            aboutQuote: 'Build a body that keeps up with the life you want.',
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
            contactEyebrow: 'Contact',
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
        Fit the hero lines into the empty area to the right of the headline and
        above the intro text, so they never run behind text. The headline length
        changes with the language and screen size, so this runs again whenever
        the layout changes.
    */
    const hero = document.querySelector('.hero');
    const heroTitle = hero ? hero.querySelector('h1') : null;
    const heroLead = hero ? hero.querySelector('.hero-lead') : null;
    const minimumLineWidth = 140;
    const gapAfterHeadline = 24;
    const gapAboveIntro = 12;

    function positionHeroLines() {
        if (!heroLines || !hero || !heroTitle || !heroLead) {
            return;
        }

        const heroBox = hero.getBoundingClientRect();
        const titleRange = document.createRange();
        titleRange.selectNodeContents(heroTitle);
        const titleLines = Array.from(titleRange.getClientRects());

        if (!titleLines.length) {
            return;
        }

        const titleRight = Math.max(...titleLines.map((line) => line.right));
        const left = titleRight - heroBox.left + gapAfterHeadline;
        const width = heroBox.width - left;
        const height = heroLead.getBoundingClientRect().top - heroBox.top - gapAboveIntro;

        if (width < minimumLineWidth || height < 80) {
            heroLines.classList.add('is-hidden');
            return;
        }

        heroLines.classList.remove('is-hidden');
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
