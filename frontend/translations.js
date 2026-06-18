const TRANSLATIONS = {
  en: {
    nav: { features: "Features", pricing: "Pricing", faq: "FAQ", install: "Install free" },
    hero: {
      badge: "EU Directive 2023/2673 — Mandatory from June 19, 2026",
      title: "The withdrawal button every EU Shopify store needs",
      subtitle: "Install in 2 minutes. Stay compliant. No coding required.",
      cta1: "Install free on Shopify",
      cta2: "See how it works",
      stats: ["3,000+ stores protected", "5.0 ★ Shopify rating", "GDPR-ready", "EU-hosted data"]
    },
    logos: { title: "Trusted by stores across Europe" },
    problem: {
      title: "Non-compliance is not an option",
      pain: {
        title: "Without it",
        items: ["Fines up to €50,000", "Customer disputes & chargebacks", "Manual return chaos", "Legal liability exposure"]
      },
      solution: {
        title: "With WithdrawKit",
        items: ["Full EU compliance in minutes", "Automated return workflow", "Audit-ready PDF proof", "Happy, trusting customers"]
      }
    },
    howItWorks: {
      title: "Up and running in 3 steps",
      steps: [
        { number: "01", title: "Install from Shopify App Store", desc: "One click. No theme changes, no developer needed." },
        { number: "02", title: "Customise to match your brand", desc: "Adjust colours, position and wording in minutes." },
        { number: "03", title: "Customers withdraw with one click", desc: "Clean flow, instant confirmation, full audit trail." }
      ]
    },
    features: {
      title: "Everything you need, nothing you don't",
      tabs: { customers: "For customers", merchants: "For merchants" },
      customer: [
        { title: "One-click withdrawal", desc: "Customers initiate a return in seconds — no emails, no forms." },
        { title: "14-day countdown", desc: "Clear deadline displayed so customers know exactly where they stand." },
        { title: "Instant confirmation", desc: "Automatic email sent the moment a withdrawal is submitted." }
      ],
      merchant: [
        { title: "Audit log & PDF proof", desc: "Every withdrawal is timestamped and exportable as legal evidence." },
        { title: "Partial refund controls", desc: "Approve full or partial refunds directly from your dashboard." },
        { title: "Custom SMTP", desc: "Send confirmation emails from your own domain. (Pro)" },
        { title: "Shopify Flow ready", desc: "Trigger automations the moment a withdrawal lands." },
        { title: "7 EU languages", desc: "Auto-detects the customer's language — no setup needed." },
        { title: "GDPR-compliant", desc: "Data processed and stored on EU servers, covered by DPA." }
      ]
    },
    comparison: {
      title: "Why WithdrawKit wins",
      headers: ["Custom dev", "Other apps", "WithdrawKit"],
      rows: [
        { label: "Setup time",            values: ["4+ weeks", "Hours",    "2 minutes"] },
        { label: "Cost",                  values: ["€4,000+",  "€25/mo",   "Free–€25/mo"] },
        { label: "Compliance guarantee",  values: ["✗",        "~",        "✓"] },
        { label: "No code needed",        values: ["✗",        "✓",        "✓"] },
        { label: "GDPR-compliant",        values: ["~",        "~",        "✓"] },
        { label: "EU-hosted data",        values: ["✗",        "✗",        "✓"] },
        { label: "Audit logs + PDF",      values: ["✓",        "✗",        "✓"] },
        { label: "14-day free trial",     values: ["—",        "✗",        "✓"] }
      ]
    },
    pricing: {
      title: "Simple, transparent pricing",
      toggle: { monthly: "Monthly", annual: "Annual (save 2 months)" },
      plans: [
        {
          name: "Free", price: { monthly: "€0", annual: "€0" }, desc: "For stores getting started",
          features: ["Core EU compliance", "Unlimited withdrawals", "1 language", "Email support"],
          cta: "Install free", highlighted: false
        },
        {
          name: "Essential", price: { monthly: "€9", annual: "€7.50" }, desc: "For growing stores",
          features: ["Everything in Free", "Custom branding", "7 EU languages", "Partial refunds", "Shopify Flow", "Priority support"],
          cta: "Start free trial", highlighted: true
        },
        {
          name: "Professional", price: { monthly: "€25", annual: "€20.83" }, desc: "For compliance-critical stores",
          features: ["Everything in Essential", "Custom SMTP", "Audit logs + PDF proof", "API access", "Dedicated support"],
          cta: "Start free trial", highlighted: false
        }
      ],
      trial: "14-day free trial · No credit card required"
    },
    testimonials: {
      title: "Stores across Europe trust us",
      items: [
        { quote: "Setting up took less than 5 minutes and we were fully compliant the same day. Incredible product.", name: "Sarah M.", store: "HomeGoods NL", country: "🇳🇱" },
        { quote: "The audit log PDF literally saved us during a compliance inspection. Worth every cent.", name: "Marco B.", store: "Moda Italia", country: "🇮🇹" },
        { quote: "Finally a clean solution that doesn't break our theme or slow down the store.", name: "Thomas K.", store: "TechStore DE", country: "🇩🇪" }
      ]
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "Is the withdrawal button really mandatory?", a: "Yes. EU Directive 2023/2673 requires all online retailers selling to EU consumers to provide a clear, accessible withdrawal mechanism from June 19, 2026. Non-compliance can lead to fines up to €50,000." },
        { q: "What happens if I don't install it before June 19, 2026?", a: "You risk fines, customer disputes, and potential suspension of your store's ability to sell to EU consumers. The deadline is set and enforcement is expected to begin immediately." },
        { q: "Does it work with any Shopify theme?", a: "Yes. WithdrawKit injects the button without modifying your theme files. It works with all Shopify themes including custom and headless setups." },
        { q: "Is my customer data GDPR-compliant?", a: "Absolutely. All data is processed and stored on EU servers. We sign a Data Processing Agreement (DPA) with every merchant, included in all plans." },
        { q: "How does the refund process work?", a: "When a customer submits a withdrawal, you receive a notification and can approve a full or partial refund directly from your Shopify dashboard or our app panel." },
        { q: "Do you support multiple languages?", a: "Yes. The withdrawal flow auto-detects the customer's browser language across EN, DE, FR, ES, IT, NL, and PL. Essential and Pro plans include all 7 languages." },
        { q: "Can I try before I buy?", a: "Yes. All paid plans include a 14-day free trial with no credit card required. The Free plan is free forever." }
      ]
    },
    finalCta: {
      title: "The deadline is closer than you think.",
      subtitle: "Join 3,000+ stores already compliant. Install in 2 minutes.",
      cta: "Install free on Shopify"
    },
    footer: {
      tagline: "EU withdrawal compliance for Shopify stores.",
      legal: { privacy: "Privacy Policy", terms: "Terms of Service", imprint: "Imprint", dpa: "DPA", cookies: "Cookie Policy" },
      trust: "EU-hosted · GDPR compliant · Made in Europe"
    }
  },

  de: {
    nav: { features: "Funktionen", pricing: "Preise", faq: "FAQ", install: "Kostenlos installieren" },
    hero: {
      badge: "EU-Richtlinie 2023/2673 — Pflicht ab 19. Juni 2026",
      title: "Die Widerrufsschaltfläche, die jeder EU-Shopify-Shop braucht",
      subtitle: "In 2 Minuten installiert. Rechtssicher. Kein Code erforderlich.",
      cta1: "Kostenlos bei Shopify installieren",
      cta2: "So funktioniert es",
      stats: ["3.000+ Shops geschützt", "5,0 ★ auf Shopify", "DSGVO-konform", "EU-gehostete Daten"]
    },
    logos: { title: "Vertraut von Shops in ganz Europa" },
    problem: {
      title: "Nichteinhaltung ist keine Option",
      pain: {
        title: "Ohne WithdrawKit",
        items: ["Bußgelder bis zu 50.000 €", "Kundenbeschwerden & Rückbuchungen", "Manuelles Chaos bei Rücksendungen", "Rechtliches Haftungsrisiko"]
      },
      solution: {
        title: "Mit WithdrawKit",
        items: ["Volle EU-Konformität in Minuten", "Automatisierter Rückgabeprozess", "Revisionssicherer PDF-Nachweis", "Zufriedene, vertrauende Kunden"]
      }
    },
    howItWorks: {
      title: "In 3 Schritten einsatzbereit",
      steps: [
        { number: "01", title: "Aus dem Shopify App Store installieren", desc: "Ein Klick. Keine Theme-Änderungen, kein Entwickler nötig." },
        { number: "02", title: "An Ihre Marke anpassen", desc: "Farben, Position und Text in Minuten einstellen." },
        { number: "03", title: "Kunden widerrufen mit einem Klick", desc: "Sauberer Ablauf, sofortige Bestätigung, vollständige Prüfspur." }
      ]
    },
    features: {
      title: "Alles was Sie brauchen, nichts was Sie nicht brauchen",
      tabs: { customers: "Für Kunden", merchants: "Für Händler" },
      customer: [
        { title: "Widerruf per Klick", desc: "Kunden starten eine Rückgabe in Sekunden — kein E-Mail, kein Formular." },
        { title: "14-Tage-Countdown", desc: "Klare Fristanzeige, damit Kunden genau wissen, wo sie stehen." },
        { title: "Sofortbestätigung", desc: "Automatische E-Mail im Moment der Widerrufseingabe." }
      ],
      merchant: [
        { title: "Prüfprotokoll & PDF-Nachweis", desc: "Jeder Widerruf ist zeitgestempelt und als Rechtsbeweis exportierbar." },
        { title: "Teilerstattungssteuerung", desc: "Voll- oder Teilerstattungen direkt aus dem Dashboard genehmigen." },
        { title: "Eigener SMTP", desc: "Bestätigungs-E-Mails von Ihrer eigenen Domain versenden. (Pro)" },
        { title: "Shopify Flow kompatibel", desc: "Automatisierungen auslösen, sobald ein Widerruf eingeht." },
        { title: "7 EU-Sprachen", desc: "Erkennt automatisch die Sprache des Kunden — kein Setup nötig." },
        { title: "DSGVO-konform", desc: "Daten werden auf EU-Servern verarbeitet und gespeichert, mit AVV abgedeckt." }
      ]
    },
    comparison: {
      title: "Warum WithdrawKit gewinnt",
      headers: ["Eigenentwicklung", "Andere Apps", "WithdrawKit"],
      rows: [
        { label: "Einrichtungszeit",         values: ["4+ Wochen", "Stunden",   "2 Minuten"] },
        { label: "Kosten",                   values: ["4.000 €+",  "25 €/Mo",   "Kostenlos–25 €/Mo"] },
        { label: "Konformitätsgarantie",     values: ["✗",         "~",         "✓"] },
        { label: "Kein Code nötig",          values: ["✗",         "✓",         "✓"] },
        { label: "DSGVO-konform",            values: ["~",         "~",         "✓"] },
        { label: "EU-gehostete Daten",       values: ["✗",         "✗",         "✓"] },
        { label: "Prüfprotokoll + PDF",      values: ["✓",         "✗",         "✓"] },
        { label: "14-Tage-Testversion",      values: ["—",         "✗",         "✓"] }
      ]
    },
    pricing: {
      title: "Einfache, transparente Preise",
      toggle: { monthly: "Monatlich", annual: "Jährlich (2 Monate sparen)" },
      plans: [
        { name: "Kostenlos", price: { monthly: "0 €", annual: "0 €" }, desc: "Für den Einstieg", features: ["EU-Kernkonformität", "Unbegrenzte Widerrufe", "1 Sprache", "E-Mail-Support"], cta: "Kostenlos installieren", highlighted: false },
        { name: "Essential", price: { monthly: "9 €", annual: "7,50 €" }, desc: "Für wachsende Shops", features: ["Alles in Kostenlos", "Eigenes Branding", "7 EU-Sprachen", "Teilerstattungen", "Shopify Flow", "Prioritäts-Support"], cta: "Testversion starten", highlighted: true },
        { name: "Professional", price: { monthly: "25 €", annual: "20,83 €" }, desc: "Für compliance-kritische Shops", features: ["Alles in Essential", "Eigener SMTP", "Prüfprotokoll + PDF", "API-Zugang", "Dedizierter Support"], cta: "Testversion starten", highlighted: false }
      ],
      trial: "14 Tage kostenlos testen · Keine Kreditkarte erforderlich"
    },
    testimonials: {
      title: "Shops in ganz Europa vertrauen uns",
      items: [
        { quote: "Die Einrichtung dauerte weniger als 5 Minuten und wir waren noch am selben Tag vollständig konform.", name: "Sarah M.", store: "HomeGoods NL", country: "🇳🇱" },
        { quote: "Das Prüfprotokoll-PDF hat uns buchstäblich bei einer Compliance-Prüfung gerettet.", name: "Marco B.", store: "Moda Italia", country: "🇮🇹" },
        { quote: "Endlich eine saubere Lösung, die unser Theme nicht verändert oder den Shop verlangsamt.", name: "Thomas K.", store: "TechStore DE", country: "🇩🇪" }
      ]
    },
    faq: {
      title: "Häufig gestellte Fragen",
      items: [
        { q: "Ist die Widerrufsschaltfläche wirklich Pflicht?", a: "Ja. Die EU-Richtlinie 2023/2673 verpflichtet alle Online-Händler, die an EU-Verbraucher verkaufen, ab dem 19. Juni 2026 einen klaren Widerrufsmechanismus bereitzustellen. Verstöße können mit Bußgeldern bis zu 50.000 € geahndet werden." },
        { q: "Was passiert, wenn ich es nicht bis zum 19. Juni 2026 installiere?", a: "Sie riskieren Bußgelder, Kundenbeschwerden und potenziell die Aussetzung Ihres Shops für EU-Kunden." },
        { q: "Funktioniert es mit jedem Shopify-Theme?", a: "Ja. WithdrawKit fügt den Button hinzu, ohne Ihre Theme-Dateien zu ändern. Es funktioniert mit allen Shopify-Themes." },
        { q: "Sind die Kundendaten DSGVO-konform?", a: "Absolut. Alle Daten werden auf EU-Servern verarbeitet und gespeichert. Wir unterzeichnen mit jedem Händler einen Auftragsverarbeitungsvertrag (AVV)." },
        { q: "Wie funktioniert der Erstattungsprozess?", a: "Wenn ein Kunde einen Widerruf einreicht, erhalten Sie eine Benachrichtigung und können eine Voll- oder Teilerstattung direkt aus Ihrem Dashboard genehmigen." },
        { q: "Unterstützen Sie mehrere Sprachen?", a: "Ja. Der Widerrufsprozess erkennt automatisch die Browsersprache des Kunden in EN, DE, FR, ES, IT, NL und PL." },
        { q: "Kann ich es vor dem Kauf testen?", a: "Ja. Alle kostenpflichtigen Pläne beinhalten eine 14-tägige kostenlose Testversion ohne Kreditkarte. Der kostenlose Plan ist dauerhaft kostenlos." }
      ]
    },
    finalCta: { title: "Die Frist rückt näher, als Sie denken.", subtitle: "Schließen Sie sich 3.000+ bereits konformen Shops an. Installation in 2 Minuten.", cta: "Kostenlos bei Shopify installieren" },
    footer: { tagline: "EU-Widerrufskonformität für Shopify-Shops.", legal: { privacy: "Datenschutz", terms: "AGB", imprint: "Impressum", dpa: "AVV", cookies: "Cookie-Richtlinie" }, trust: "EU-gehostet · DSGVO-konform · Made in Europe" }
  },

  fr: {
    nav: { features: "Fonctionnalités", pricing: "Tarifs", faq: "FAQ", install: "Installer gratuitement" },
    hero: {
      badge: "Directive UE 2023/2673 — Obligatoire dès le 19 juin 2026",
      title: "Le bouton de rétractation indispensable pour chaque boutique Shopify en UE",
      subtitle: "Installation en 2 minutes. Restez conforme. Aucun code requis.",
      cta1: "Installer gratuitement sur Shopify",
      cta2: "Voir comment ça marche",
      stats: ["3 000+ boutiques protégées", "5,0 ★ sur Shopify", "Compatible RGPD", "Données hébergées en UE"]
    },
    logos: { title: "Utilisé par des boutiques dans toute l'Europe" },
    problem: {
      title: "La non-conformité n'est pas une option",
      pain: { title: "Sans WithdrawKit", items: ["Amendes jusqu'à 50 000 €", "Litiges clients & rétrofacturations", "Retours manuels chaotiques", "Exposition à la responsabilité légale"] },
      solution: { title: "Avec WithdrawKit", items: ["Conformité UE complète en minutes", "Processus de retour automatisé", "Preuve PDF prête pour l'audit", "Clients satisfaits et confiants"] }
    },
    howItWorks: {
      title: "Opérationnel en 3 étapes",
      steps: [
        { number: "01", title: "Installer depuis le Shopify App Store", desc: "Un clic. Aucune modification du thème, aucun développeur nécessaire." },
        { number: "02", title: "Personnaliser selon votre marque", desc: "Couleurs, position et texte ajustés en quelques minutes." },
        { number: "03", title: "Les clients se rétractent en un clic", desc: "Parcours fluide, confirmation instantanée, trace d'audit complète." }
      ]
    },
    features: {
      title: "Tout ce qu'il vous faut, rien de superflu",
      tabs: { customers: "Pour les clients", merchants: "Pour les marchands" },
      customer: [
        { title: "Rétractation en un clic", desc: "Les clients initient un retour en secondes — sans email, sans formulaire." },
        { title: "Compte à rebours de 14 jours", desc: "Délai clairement affiché pour que les clients sachent exactement où ils en sont." },
        { title: "Confirmation instantanée", desc: "Email automatique envoyé dès qu'une rétractation est soumise." }
      ],
      merchant: [
        { title: "Journal d'audit & preuve PDF", desc: "Chaque rétractation est horodatée et exportable comme preuve légale." },
        { title: "Contrôle des remboursements partiels", desc: "Approuver des remboursements complets ou partiels directement depuis votre tableau de bord." },
        { title: "SMTP personnalisé", desc: "Envoyez des emails de confirmation depuis votre propre domaine. (Pro)" },
        { title: "Compatible Shopify Flow", desc: "Déclenchez des automatisations dès qu'une rétractation arrive." },
        { title: "7 langues européennes", desc: "Détecte automatiquement la langue du client — aucune configuration." },
        { title: "Conforme RGPD", desc: "Données traitées et stockées sur des serveurs UE, couvertes par le DPA." }
      ]
    },
    comparison: {
      title: "Pourquoi WithdrawKit s'impose",
      headers: ["Dev. sur mesure", "Autres apps", "WithdrawKit"],
      rows: [
        { label: "Temps de mise en place",    values: ["4+ semaines", "Des heures",  "2 minutes"] },
        { label: "Coût",                      values: ["4 000 €+",    "25 €/mois",   "Gratuit–25 €/mois"] },
        { label: "Garantie de conformité",    values: ["✗",           "~",           "✓"] },
        { label: "Sans code",                 values: ["✗",           "✓",           "✓"] },
        { label: "Conforme RGPD",             values: ["~",           "~",           "✓"] },
        { label: "Données hébergées en UE",   values: ["✗",           "✗",           "✓"] },
        { label: "Journal d'audit + PDF",     values: ["✓",           "✗",           "✓"] },
        { label: "Essai gratuit 14 jours",    values: ["—",           "✗",           "✓"] }
      ]
    },
    pricing: {
      title: "Des tarifs simples et transparents",
      toggle: { monthly: "Mensuel", annual: "Annuel (2 mois offerts)" },
      plans: [
        { name: "Gratuit", price: { monthly: "0 €", annual: "0 €" }, desc: "Pour démarrer", features: ["Conformité UE de base", "Rétractations illimitées", "1 langue", "Support email"], cta: "Installer gratuitement", highlighted: false },
        { name: "Essential", price: { monthly: "9 €", annual: "7,50 €" }, desc: "Pour les boutiques en croissance", features: ["Tout du plan Gratuit", "Marque personnalisée", "7 langues européennes", "Remboursements partiels", "Shopify Flow", "Support prioritaire"], cta: "Démarrer l'essai", highlighted: true },
        { name: "Professional", price: { monthly: "25 €", annual: "20,83 €" }, desc: "Pour les boutiques exigeantes", features: ["Tout du plan Essential", "SMTP personnalisé", "Journal d'audit + PDF", "Accès API", "Support dédié"], cta: "Démarrer l'essai", highlighted: false }
      ],
      trial: "Essai gratuit 14 jours · Aucune carte bancaire requise"
    },
    testimonials: {
      title: "Des boutiques à travers l'Europe nous font confiance",
      items: [
        { quote: "L'installation a pris moins de 5 minutes et nous étions pleinement conformes le jour même.", name: "Sarah M.", store: "HomeGoods NL", country: "🇳🇱" },
        { quote: "La preuve PDF du journal d'audit nous a littéralement sauvés lors d'un contrôle de conformité.", name: "Marco B.", store: "Moda Italia", country: "🇮🇹" },
        { quote: "Enfin une solution propre qui ne casse pas notre thème et ne ralentit pas la boutique.", name: "Thomas K.", store: "TechStore DE", country: "🇩🇪" }
      ]
    },
    faq: {
      title: "Questions fréquemment posées",
      items: [
        { q: "Le bouton de rétractation est-il vraiment obligatoire ?", a: "Oui. La directive UE 2023/2673 oblige tous les détaillants en ligne vendant à des consommateurs européens à fournir un mécanisme de rétractation clair à partir du 19 juin 2026. Le non-respect peut entraîner des amendes allant jusqu'à 50 000 €." },
        { q: "Que se passe-t-il si je ne l'installe pas avant le 19 juin 2026 ?", a: "Vous risquez des amendes, des litiges clients et potentiellement la suspension de votre capacité à vendre à des consommateurs européens." },
        { q: "Fonctionne-t-il avec tous les thèmes Shopify ?", a: "Oui. WithdrawKit injecte le bouton sans modifier vos fichiers de thème. Il fonctionne avec tous les thèmes Shopify." },
        { q: "Les données clients sont-elles conformes au RGPD ?", a: "Absolument. Toutes les données sont traitées et stockées sur des serveurs européens. Nous signons un accord de traitement des données (DPA) avec chaque marchand." },
        { q: "Comment fonctionne le processus de remboursement ?", a: "Lorsqu'un client soumet une rétractation, vous recevez une notification et pouvez approuver un remboursement complet ou partiel directement depuis votre tableau de bord." },
        { q: "Supportez-vous plusieurs langues ?", a: "Oui. Le parcours de rétractation détecte automatiquement la langue du navigateur du client en EN, DE, FR, ES, IT, NL et PL." },
        { q: "Puis-je essayer avant d'acheter ?", a: "Oui. Tous les plans payants incluent un essai gratuit de 14 jours sans carte bancaire. Le plan gratuit est gratuit pour toujours." }
      ]
    },
    finalCta: { title: "La date limite est plus proche que vous ne le pensez.", subtitle: "Rejoignez plus de 3 000 boutiques déjà conformes. Installation en 2 minutes.", cta: "Installer gratuitement sur Shopify" },
    footer: { tagline: "Conformité de rétractation UE pour les boutiques Shopify.", legal: { privacy: "Politique de confidentialité", terms: "CGU", imprint: "Mentions légales", dpa: "DPA", cookies: "Politique des cookies" }, trust: "Hébergé en UE · Conforme RGPD · Fabriqué en Europe" }
  },

  es: {
    nav: { features: "Funciones", pricing: "Precios", faq: "FAQ", install: "Instalar gratis" },
    hero: {
      badge: "Directiva UE 2023/2673 — Obligatorio desde el 19 de junio de 2026",
      title: "El botón de desistimiento que toda tienda Shopify de la UE necesita",
      subtitle: "Instalación en 2 minutos. Mantente conforme. Sin código.",
      cta1: "Instalar gratis en Shopify",
      cta2: "Ver cómo funciona",
      stats: ["3.000+ tiendas protegidas", "5,0 ★ en Shopify", "Listo para RGPD", "Datos alojados en UE"]
    },
    logos: { title: "La confianza de tiendas en toda Europa" },
    problem: {
      title: "El incumplimiento no es una opción",
      pain: { title: "Sin WithdrawKit", items: ["Multas de hasta 50.000 €", "Disputas y contracargos", "Caos en las devoluciones manuales", "Exposición a responsabilidad legal"] },
      solution: { title: "Con WithdrawKit", items: ["Cumplimiento UE completo en minutos", "Flujo de devolución automatizado", "Prueba PDF lista para auditoría", "Clientes satisfechos y confiados"] }
    },
    howItWorks: {
      title: "Listo en 3 pasos",
      steps: [
        { number: "01", title: "Instalar desde Shopify App Store", desc: "Un clic. Sin cambios de tema, sin desarrollador." },
        { number: "02", title: "Personalizar según tu marca", desc: "Ajusta colores, posición y texto en minutos." },
        { number: "03", title: "Los clientes desisten con un clic", desc: "Flujo limpio, confirmación instantánea, auditoría completa." }
      ]
    },
    features: {
      title: "Todo lo que necesitas, nada más",
      tabs: { customers: "Para clientes", merchants: "Para comerciantes" },
      customer: [
        { title: "Desistimiento en un clic", desc: "Los clientes inician una devolución en segundos." },
        { title: "Cuenta regresiva de 14 días", desc: "Fecha límite clara para que los clientes sepan dónde están." },
        { title: "Confirmación instantánea", desc: "Email automático en el momento del desistimiento." }
      ],
      merchant: [
        { title: "Registro de auditoría & PDF", desc: "Cada desistimiento está sellado en el tiempo y es exportable como prueba legal." },
        { title: "Control de reembolsos parciales", desc: "Aprueba reembolsos completos o parciales desde tu panel." },
        { title: "SMTP personalizado", desc: "Envía confirmaciones desde tu propio dominio. (Pro)" },
        { title: "Compatible con Shopify Flow", desc: "Activa automatizaciones cuando llegue un desistimiento." },
        { title: "7 idiomas europeos", desc: "Detecta automáticamente el idioma del cliente." },
        { title: "Conforme con RGPD", desc: "Datos procesados en servidores de la UE, cubiertos por DPA." }
      ]
    },
    comparison: {
      title: "Por qué WithdrawKit gana",
      headers: ["Desarrollo propio", "Otras apps", "WithdrawKit"],
      rows: [
        { label: "Tiempo de configuración",    values: ["4+ semanas", "Horas",      "2 minutos"] },
        { label: "Coste",                      values: ["4.000 €+",   "25 €/mes",   "Gratis–25 €/mes"] },
        { label: "Garantía de conformidad",    values: ["✗",          "~",          "✓"] },
        { label: "Sin código",                 values: ["✗",          "✓",          "✓"] },
        { label: "Conforme con RGPD",          values: ["~",          "~",          "✓"] },
        { label: "Datos alojados en UE",       values: ["✗",          "✗",          "✓"] },
        { label: "Registro auditoría + PDF",   values: ["✓",          "✗",          "✓"] },
        { label: "Prueba gratuita 14 días",    values: ["—",          "✗",          "✓"] }
      ]
    },
    pricing: {
      title: "Precios simples y transparentes",
      toggle: { monthly: "Mensual", annual: "Anual (ahorra 2 meses)" },
      plans: [
        { name: "Gratis", price: { monthly: "0 €", annual: "0 €" }, desc: "Para empezar", features: ["Cumplimiento UE básico", "Desistimientos ilimitados", "1 idioma", "Soporte por email"], cta: "Instalar gratis", highlighted: false },
        { name: "Essential", price: { monthly: "9 €", annual: "7,50 €" }, desc: "Para tiendas en crecimiento", features: ["Todo en Gratis", "Marca personalizada", "7 idiomas europeos", "Reembolsos parciales", "Shopify Flow", "Soporte prioritario"], cta: "Iniciar prueba", highlighted: true },
        { name: "Professional", price: { monthly: "25 €", annual: "20,83 €" }, desc: "Para tiendas exigentes", features: ["Todo en Essential", "SMTP personalizado", "Registro auditoría + PDF", "Acceso API", "Soporte dedicado"], cta: "Iniciar prueba", highlighted: false }
      ],
      trial: "Prueba gratuita 14 días · Sin tarjeta de crédito"
    },
    testimonials: {
      title: "Tiendas de toda Europa confían en nosotros",
      items: [
        { quote: "La configuración tardó menos de 5 minutos y ya éramos conformes el mismo día.", name: "Sarah M.", store: "HomeGoods NL", country: "🇳🇱" },
        { quote: "El PDF del registro de auditoría nos salvó literalmente en una inspección de cumplimiento.", name: "Marco B.", store: "Moda Italia", country: "🇮🇹" },
        { quote: "Por fin una solución limpia que no rompe nuestro tema ni ralentiza la tienda.", name: "Thomas K.", store: "TechStore DE", country: "🇩🇪" }
      ]
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Es realmente obligatorio el botón de desistimiento?", a: "Sí. La Directiva UE 2023/2673 exige a todos los minoristas online que venden a consumidores europeos proporcionar un mecanismo de desistimiento claro a partir del 19 de junio de 2026." },
        { q: "¿Qué pasa si no lo instalo antes del 19 de junio de 2026?", a: "Arriesgas multas, disputas con clientes y potencialmente la suspensión de tu tienda para consumidores de la UE." },
        { q: "¿Funciona con cualquier tema de Shopify?", a: "Sí. WithdrawKit inyecta el botón sin modificar tus archivos de tema." },
        { q: "¿Son los datos del cliente conformes con el RGPD?", a: "Absolutamente. Todos los datos se procesan en servidores de la UE y firmamos un DPA con cada comerciante." },
        { q: "¿Cómo funciona el proceso de reembolso?", a: "Cuando un cliente envía un desistimiento, recibes una notificación y puedes aprobar el reembolso desde tu panel." },
        { q: "¿Soportan múltiples idiomas?", a: "Sí. El flujo detecta automáticamente el idioma del navegador en EN, DE, FR, ES, IT, NL y PL." },
        { q: "¿Puedo probar antes de comprar?", a: "Sí. Todos los planes de pago incluyen 14 días de prueba gratuita sin tarjeta de crédito." }
      ]
    },
    finalCta: { title: "La fecha límite está más cerca de lo que crees.", subtitle: "Únete a más de 3.000 tiendas ya conformes. Instalación en 2 minutos.", cta: "Instalar gratis en Shopify" },
    footer: { tagline: "Cumplimiento de desistimiento UE para tiendas Shopify.", legal: { privacy: "Privacidad", terms: "Términos", imprint: "Aviso legal", dpa: "DPA", cookies: "Política de cookies" }, trust: "Alojado en UE · Conforme RGPD · Hecho en Europa" }
  },

  it: {
    nav: { features: "Funzionalità", pricing: "Prezzi", faq: "FAQ", install: "Installa gratis" },
    hero: {
      badge: "Direttiva UE 2023/2673 — Obbligatorio dal 19 giugno 2026",
      title: "Il pulsante di recesso che ogni negozio Shopify nell'UE necessita",
      subtitle: "Installazione in 2 minuti. Rimani conforme. Nessun codice richiesto.",
      cta1: "Installa gratis su Shopify",
      cta2: "Scopri come funziona",
      stats: ["3.000+ negozi protetti", "5,0 ★ su Shopify", "Pronto per GDPR", "Dati ospitati in UE"]
    },
    logos: { title: "Scelto da negozi in tutta Europa" },
    problem: {
      title: "La non conformità non è un'opzione",
      pain: { title: "Senza WithdrawKit", items: ["Multe fino a 50.000 €", "Dispute clienti e storni", "Caos nei resi manuali", "Esposizione a responsabilità legale"] },
      solution: { title: "Con WithdrawKit", items: ["Piena conformità UE in minuti", "Flusso di reso automatizzato", "Prova PDF pronta per l'audit", "Clienti soddisfatti e fiduciosi"] }
    },
    howItWorks: {
      title: "Operativo in 3 passaggi",
      steps: [
        { number: "01", title: "Installa dall'App Store di Shopify", desc: "Un clic. Nessuna modifica al tema, nessuno sviluppatore necessario." },
        { number: "02", title: "Personalizza secondo il tuo brand", desc: "Colori, posizione e testo regolati in pochi minuti." },
        { number: "03", title: "I clienti recendono con un clic", desc: "Flusso pulito, conferma istantanea, audit trail completo." }
      ]
    },
    features: {
      title: "Tutto ciò che serve, niente di più",
      tabs: { customers: "Per i clienti", merchants: "Per i commercianti" },
      customer: [
        { title: "Recesso in un clic", desc: "I clienti avviano un reso in secondi — nessuna email, nessun modulo." },
        { title: "Conto alla rovescia di 14 giorni", desc: "Scadenza chiara mostrata ai clienti." },
        { title: "Conferma istantanea", desc: "Email automatica al momento della presentazione del recesso." }
      ],
      merchant: [
        { title: "Registro audit & prova PDF", desc: "Ogni recesso è marcato temporalmente ed esportabile come prova legale." },
        { title: "Controllo rimborsi parziali", desc: "Approva rimborsi completi o parziali direttamente dalla dashboard." },
        { title: "SMTP personalizzato", desc: "Invia email di conferma dal tuo dominio. (Pro)" },
        { title: "Compatibile con Shopify Flow", desc: "Attiva automazioni quando arriva un recesso." },
        { title: "7 lingue europee", desc: "Rileva automaticamente la lingua del cliente." },
        { title: "Conforme al GDPR", desc: "Dati elaborati su server UE, coperti da DPA." }
      ]
    },
    comparison: {
      title: "Perché WithdrawKit vince",
      headers: ["Sviluppo custom", "Altre app", "WithdrawKit"],
      rows: [
        { label: "Tempo di configurazione",  values: ["4+ settimane", "Ore",       "2 minuti"] },
        { label: "Costo",                    values: ["4.000 €+",     "25 €/mese", "Gratis–25 €/mese"] },
        { label: "Garanzia di conformità",   values: ["✗",            "~",         "✓"] },
        { label: "Senza codice",             values: ["✗",            "✓",         "✓"] },
        { label: "Conforme al GDPR",         values: ["~",            "~",         "✓"] },
        { label: "Dati ospitati in UE",      values: ["✗",            "✗",         "✓"] },
        { label: "Registro audit + PDF",     values: ["✓",            "✗",         "✓"] },
        { label: "Prova gratuita 14 giorni", values: ["—",            "✗",         "✓"] }
      ]
    },
    pricing: {
      title: "Prezzi semplici e trasparenti",
      toggle: { monthly: "Mensile", annual: "Annuale (risparmia 2 mesi)" },
      plans: [
        { name: "Gratuito", price: { monthly: "0 €", annual: "0 €" }, desc: "Per iniziare", features: ["Conformità UE di base", "Recessi illimitati", "1 lingua", "Supporto email"], cta: "Installa gratis", highlighted: false },
        { name: "Essential", price: { monthly: "9 €", annual: "7,50 €" }, desc: "Per negozi in crescita", features: ["Tutto nel piano Gratuito", "Brand personalizzato", "7 lingue europee", "Rimborsi parziali", "Shopify Flow", "Supporto prioritario"], cta: "Inizia la prova", highlighted: true },
        { name: "Professional", price: { monthly: "25 €", annual: "20,83 €" }, desc: "Per negozi esigenti", features: ["Tutto in Essential", "SMTP personalizzato", "Registro audit + PDF", "Accesso API", "Supporto dedicato"], cta: "Inizia la prova", highlighted: false }
      ],
      trial: "Prova gratuita 14 giorni · Nessuna carta di credito richiesta"
    },
    testimonials: {
      title: "Negozi in tutta Europa si fidano di noi",
      items: [
        { quote: "La configurazione ha richiesto meno di 5 minuti ed eravamo completamente conformi lo stesso giorno.", name: "Sarah M.", store: "HomeGoods NL", country: "🇳🇱" },
        { quote: "Il PDF del registro di audit ci ha letteralmente salvati durante un'ispezione di conformità.", name: "Marco B.", store: "Moda Italia", country: "🇮🇹" },
        { quote: "Finalmente una soluzione pulita che non rompe il tema e non rallenta il negozio.", name: "Thomas K.", store: "TechStore DE", country: "🇩🇪" }
      ]
    },
    faq: {
      title: "Domande frequenti",
      items: [
        { q: "Il pulsante di recesso è davvero obbligatorio?", a: "Sì. La Direttiva UE 2023/2673 richiede a tutti i rivenditori online che vendono a consumatori UE di fornire un meccanismo di recesso chiaro dal 19 giugno 2026. Le sanzioni possono arrivare fino a 50.000 €." },
        { q: "Cosa succede se non lo installo entro il 19 giugno 2026?", a: "Rischi multe, dispute con i clienti e potenzialmente la sospensione della vendita ai consumatori UE." },
        { q: "Funziona con qualsiasi tema Shopify?", a: "Sì. WithdrawKit inserisce il pulsante senza modificare i file del tema." },
        { q: "I dati dei clienti sono conformi al GDPR?", a: "Assolutamente. Tutti i dati vengono elaborati su server UE e firmiamo un DPA con ogni commerciante." },
        { q: "Come funziona il processo di rimborso?", a: "Quando un cliente invia un recesso, ricevi una notifica e puoi approvare il rimborso dalla tua dashboard." },
        { q: "Supportate più lingue?", a: "Sì. Il flusso rileva automaticamente la lingua del browser in EN, DE, FR, ES, IT, NL e PL." },
        { q: "Posso provare prima di acquistare?", a: "Sì. Tutti i piani a pagamento includono 14 giorni di prova gratuita senza carta di credito." }
      ]
    },
    finalCta: { title: "La scadenza è più vicina di quanto pensi.", subtitle: "Unisciti a oltre 3.000 negozi già conformi. Installazione in 2 minuti.", cta: "Installa gratis su Shopify" },
    footer: { tagline: "Conformità al recesso UE per i negozi Shopify.", legal: { privacy: "Privacy", terms: "Termini", imprint: "Note legali", dpa: "DPA", cookies: "Cookie Policy" }, trust: "Ospitato in UE · Conforme GDPR · Fatto in Europa" }
  },

  nl: {
    nav: { features: "Functies", pricing: "Prijzen", faq: "FAQ", install: "Gratis installeren" },
    hero: {
      badge: "EU-Richtlijn 2023/2673 — Verplicht vanaf 19 juni 2026",
      title: "De herroepingsknop die elke EU Shopify-winkel nodig heeft",
      subtitle: "Installeer in 2 minuten. Blijf compliant. Geen code nodig.",
      cta1: "Gratis installeren op Shopify",
      cta2: "Bekijk hoe het werkt",
      stats: ["3.000+ winkels beschermd", "5,0 ★ op Shopify", "AVG-klaar", "EU-gehoste data"]
    },
    logos: { title: "Vertrouwd door winkels door heel Europa" },
    problem: {
      title: "Non-compliance is geen optie",
      pain: { title: "Zonder WithdrawKit", items: ["Boetes tot €50.000", "Klantgeschillen & chargebacks", "Handmatige retourchoas", "Juridische aansprakelijkheid"] },
      solution: { title: "Met WithdrawKit", items: ["Volledige EU-compliance in minuten", "Geautomatiseerd retourproces", "Audit-klaar PDF-bewijs", "Tevreden, vertrouwende klanten"] }
    },
    howItWorks: {
      title: "In 3 stappen operationeel",
      steps: [
        { number: "01", title: "Installeer vanuit de Shopify App Store", desc: "Één klik. Geen thema-wijzigingen, geen ontwikkelaar nodig." },
        { number: "02", title: "Pas aan aan uw merk", desc: "Kleuren, positie en tekst in minuten ingesteld." },
        { number: "03", title: "Klanten herroepen met één klik", desc: "Schone stroom, directe bevestiging, volledige audit trail." }
      ]
    },
    features: {
      title: "Alles wat u nodig heeft, niets wat u niet nodig heeft",
      tabs: { customers: "Voor klanten", merchants: "Voor verkopers" },
      customer: [
        { title: "Herroeping met één klik", desc: "Klanten starten een retour in seconden." },
        { title: "14-dagen aftelling", desc: "Duidelijke deadline zodat klanten precies weten waar ze staan." },
        { title: "Directe bevestiging", desc: "Automatische email op het moment van herroeping." }
      ],
      merchant: [
        { title: "Auditlogboek & PDF-bewijs", desc: "Elke herroeping is tijdgestempeld en exporteerbaar als juridisch bewijs." },
        { title: "Gedeeltelijke terugbetalingen", desc: "Volledige of gedeeltelijke terugbetalingen vanuit uw dashboard." },
        { title: "Aangepaste SMTP", desc: "Bevestigings-emails van uw eigen domein. (Pro)" },
        { title: "Shopify Flow compatibel", desc: "Automatiseringen activeren zodra een herroeping binnenkomt." },
        { title: "7 EU-talen", desc: "Detecteert automatisch de taal van de klant." },
        { title: "AVG-conform", desc: "Gegevens verwerkt op EU-servers, gedekt door DPA." }
      ]
    },
    comparison: {
      title: "Waarom WithdrawKit wint",
      headers: ["Maatwerk dev", "Andere apps", "WithdrawKit"],
      rows: [
        { label: "Installatietijd",          values: ["4+ weken", "Uren",       "2 minuten"] },
        { label: "Kosten",                   values: ["€4.000+",  "€25/mnd",    "Gratis–€25/mnd"] },
        { label: "Compliance garantie",      values: ["✗",        "~",          "✓"] },
        { label: "Geen code nodig",          values: ["✗",        "✓",          "✓"] },
        { label: "AVG-conform",              values: ["~",        "~",          "✓"] },
        { label: "EU-gehoste data",          values: ["✗",        "✗",          "✓"] },
        { label: "Auditlog + PDF",           values: ["✓",        "✗",          "✓"] },
        { label: "14-daagse gratis trial",   values: ["—",        "✗",          "✓"] }
      ]
    },
    pricing: {
      title: "Eenvoudige, transparante prijzen",
      toggle: { monthly: "Maandelijks", annual: "Jaarlijks (2 maanden gratis)" },
      plans: [
        { name: "Gratis", price: { monthly: "€0", annual: "€0" }, desc: "Om te beginnen", features: ["Kern EU-compliance", "Onbeperkte herroepingen", "1 taal", "E-mailondersteuning"], cta: "Gratis installeren", highlighted: false },
        { name: "Essential", price: { monthly: "€9", annual: "€7,50" }, desc: "Voor groeiende winkels", features: ["Alles in Gratis", "Eigen branding", "7 EU-talen", "Gedeeltelijke terugbetalingen", "Shopify Flow", "Prioriteitsondersteuning"], cta: "Start gratis trial", highlighted: true },
        { name: "Professional", price: { monthly: "€25", annual: "€20,83" }, desc: "Voor compliance-kritische winkels", features: ["Alles in Essential", "Aangepaste SMTP", "Auditlog + PDF", "API-toegang", "Dedicated ondersteuning"], cta: "Start gratis trial", highlighted: false }
      ],
      trial: "14 dagen gratis trial · Geen creditcard vereist"
    },
    testimonials: {
      title: "Winkels door heel Europa vertrouwen ons",
      items: [
        { quote: "De installatie duurde minder dan 5 minuten en we waren dezelfde dag volledig compliant.", name: "Sarah M.", store: "HomeGoods NL", country: "🇳🇱" },
        { quote: "De audit log PDF heeft ons letterlijk gered tijdens een compliance-inspectie.", name: "Marco B.", store: "Moda Italia", country: "🇮🇹" },
        { quote: "Eindelijk een schone oplossing die ons thema niet breekt of de winkel vertraagt.", name: "Thomas K.", store: "TechStore DE", country: "🇩🇪" }
      ]
    },
    faq: {
      title: "Veelgestelde vragen",
      items: [
        { q: "Is de herroepingsknop echt verplicht?", a: "Ja. EU-Richtlijn 2023/2673 verplicht alle online retailers die aan EU-consumenten verkopen om een duidelijk herroepingsmechanisme te bieden vanaf 19 juni 2026. Niet-naleving kan leiden tot boetes tot €50.000." },
        { q: "Wat gebeurt er als ik het niet installeer voor 19 juni 2026?", a: "U riskeert boetes, klantgeschillen en mogelijk opschorting van uw winkel voor EU-consumenten." },
        { q: "Werkt het met elk Shopify-thema?", a: "Ja. WithdrawKit voegt de knop toe zonder uw themabestanden te wijzigen." },
        { q: "Zijn klantgegevens AVG-conform?", a: "Absoluut. Alle gegevens worden verwerkt op EU-servers en wij tekenen een DPA met elke verkoper." },
        { q: "Hoe werkt het terugbetalingsproces?", a: "Wanneer een klant een herroeping indient, ontvangt u een melding en kunt u een terugbetaling goedkeuren vanuit uw dashboard." },
        { q: "Ondersteunen jullie meerdere talen?", a: "Ja. De herroepingsstroom detecteert automatisch de browsertaal in EN, DE, FR, ES, IT, NL en PL." },
        { q: "Kan ik het uitproberen voor aankoop?", a: "Ja. Alle betaalde plannen bevatten een gratis proefperiode van 14 dagen zonder creditcard." }
      ]
    },
    finalCta: { title: "De deadline is dichterbij dan u denkt.", subtitle: "Sluit u aan bij 3.000+ al conforme winkels. Installatie in 2 minuten.", cta: "Gratis installeren op Shopify" },
    footer: { tagline: "EU-herroepingscompliance voor Shopify-winkels.", legal: { privacy: "Privacybeleid", terms: "Gebruiksvoorwaarden", imprint: "Colofon", dpa: "DPA", cookies: "Cookiebeleid" }, trust: "EU-gehost · AVG-conform · Gemaakt in Europa" }
  },

  pl: {
    nav: { features: "Funkcje", pricing: "Cennik", faq: "FAQ", install: "Zainstaluj za darmo" },
    hero: {
      badge: "Dyrektywa UE 2023/2673 — Obowiązkowe od 19 czerwca 2026",
      title: "Przycisk odstąpienia od umowy dla każdego sklepu Shopify w UE",
      subtitle: "Instalacja w 2 minuty. Pozostań zgodny. Bez kodowania.",
      cta1: "Zainstaluj za darmo w Shopify",
      cta2: "Zobacz jak to działa",
      stats: ["3 000+ sklepów objętych ochroną", "5,0 ★ w Shopify", "Gotowy na RODO", "Dane hostowane w UE"]
    },
    logos: { title: "Zaufany przez sklepy w całej Europie" },
    problem: {
      title: "Niezgodność nie wchodzi w grę",
      pain: { title: "Bez WithdrawKit", items: ["Kary do 50 000 €", "Spory i obciążenia zwrotne", "Chaos przy ręcznych zwrotach", "Narażenie na odpowiedzialność prawną"] },
      solution: { title: "Z WithdrawKit", items: ["Pełna zgodność z UE w minuty", "Automatyczny przepływ zwrotów", "Dowód PDF gotowy do audytu", "Zadowoleni, ufający klienci"] }
    },
    howItWorks: {
      title: "Gotowy w 3 krokach",
      steps: [
        { number: "01", title: "Zainstaluj ze Shopify App Store", desc: "Jeden klik. Bez zmian w motywie, bez programisty." },
        { number: "02", title: "Dostosuj do swojej marki", desc: "Kolory, pozycja i tekst w kilka minut." },
        { number: "03", title: "Klienci odstępują jednym kliknięciem", desc: "Czysty przepływ, natychmiastowe potwierdzenie, pełna ścieżka audytu." }
      ]
    },
    features: {
      title: "Wszystko czego potrzebujesz, nic ponadto",
      tabs: { customers: "Dla klientów", merchants: "Dla sprzedawców" },
      customer: [
        { title: "Odstąpienie jednym kliknięciem", desc: "Klienci inicjują zwrot w sekundy — bez maili, bez formularzy." },
        { title: "Odliczanie 14 dni", desc: "Wyraźnie wyświetlony termin, aby klienci wiedzieli gdzie stoją." },
        { title: "Natychmiastowe potwierdzenie", desc: "Automatyczny e-mail w momencie złożenia wniosku o odstąpienie." }
      ],
      merchant: [
        { title: "Dziennik audytu i dowód PDF", desc: "Każde odstąpienie jest ostemplowane czasem i eksportowalne jako dowód prawny." },
        { title: "Kontrola częściowych zwrotów", desc: "Zatwierdzaj pełne lub częściowe zwroty bezpośrednio z pulpitu." },
        { title: "Własny SMTP", desc: "Wysyłaj potwierdzenia z własnej domeny. (Pro)" },
        { title: "Kompatybilny z Shopify Flow", desc: "Uruchamiaj automatyzacje gdy wpłynie odstąpienie." },
        { title: "7 języków europejskich", desc: "Automatycznie wykrywa język klienta." },
        { title: "Zgodny z RODO", desc: "Dane przetwarzane na serwerach UE, objęte umową DPA." }
      ]
    },
    comparison: {
      title: "Dlaczego WithdrawKit wygrywa",
      headers: ["Własny dev", "Inne aplikacje", "WithdrawKit"],
      rows: [
        { label: "Czas konfiguracji",           values: ["4+ tygodnie", "Godziny",    "2 minuty"] },
        { label: "Koszt",                        values: ["4 000 €+",    "25 €/mies.", "Gratis–25 €/mies."] },
        { label: "Gwarancja zgodności",          values: ["✗",           "~",          "✓"] },
        { label: "Bez kodu",                     values: ["✗",           "✓",          "✓"] },
        { label: "Zgodny z RODO",                values: ["~",           "~",          "✓"] },
        { label: "Dane hostowane w UE",          values: ["✗",           "✗",          "✓"] },
        { label: "Dziennik audytu + PDF",        values: ["✓",           "✗",          "✓"] },
        { label: "14-dniowy bezpłatny okres",    values: ["—",           "✗",          "✓"] }
      ]
    },
    pricing: {
      title: "Proste, przejrzyste ceny",
      toggle: { monthly: "Miesięcznie", annual: "Rocznie (oszczędź 2 miesiące)" },
      plans: [
        { name: "Bezpłatny", price: { monthly: "0 €", annual: "0 €" }, desc: "Na start", features: ["Podstawowa zgodność z UE", "Nieograniczone odstąpienia", "1 język", "Wsparcie e-mail"], cta: "Zainstaluj za darmo", highlighted: false },
        { name: "Essential", price: { monthly: "9 €", annual: "7,50 €" }, desc: "Dla rozwijających się sklepów", features: ["Wszystko z Bezpłatnego", "Własna marka", "7 języków europejskich", "Częściowe zwroty", "Shopify Flow", "Wsparcie priorytetowe"], cta: "Rozpocznij okres próbny", highlighted: true },
        { name: "Professional", price: { monthly: "25 €", annual: "20,83 €" }, desc: "Dla wymagających sklepów", features: ["Wszystko z Essential", "Własny SMTP", "Dziennik audytu + PDF", "Dostęp do API", "Dedykowane wsparcie"], cta: "Rozpocznij okres próbny", highlighted: false }
      ],
      trial: "14-dniowy bezpłatny okres próbny · Bez karty kredytowej"
    },
    testimonials: {
      title: "Sklepy z całej Europy nam ufają",
      items: [
        { quote: "Konfiguracja zajęła mniej niż 5 minut i tego samego dnia byliśmy w pełni zgodni.", name: "Sarah M.", store: "HomeGoods NL", country: "🇳🇱" },
        { quote: "PDF dziennika audytu dosłownie uratował nas podczas kontroli zgodności.", name: "Marco B.", store: "Moda Italia", country: "🇮🇹" },
        { quote: "W końcu czyste rozwiązanie, które nie psuje motywu ani nie spowalnia sklepu.", name: "Thomas K.", store: "TechStore DE", country: "🇩🇪" }
      ]
    },
    faq: {
      title: "Często zadawane pytania",
      items: [
        { q: "Czy przycisk odstąpienia jest naprawdę obowiązkowy?", a: "Tak. Dyrektywa UE 2023/2673 wymaga od wszystkich sprzedawców internetowych sprzedających konsumentom UE zapewnienia wyraźnego mechanizmu odstąpienia od umowy od 19 czerwca 2026 r. Kary mogą wynosić do 50 000 €." },
        { q: "Co się stanie jeśli nie zainstaluję go przed 19 czerwca 2026?", a: "Ryzykujesz kary, spory z klientami i potencjalne zawieszenie możliwości sprzedaży konsumentom UE." },
        { q: "Czy działa z każdym motywem Shopify?", a: "Tak. WithdrawKit dodaje przycisk bez modyfikowania plików motywu." },
        { q: "Czy dane klientów są zgodne z RODO?", a: "Absolutnie. Wszystkie dane są przetwarzane na serwerach UE i podpisujemy umowę DPA z każdym sprzedawcą." },
        { q: "Jak działa proces zwrotu?", a: "Gdy klient złoży wniosek o odstąpienie, otrzymujesz powiadomienie i możesz zatwierdzić zwrot z pulpitu." },
        { q: "Czy obsługujecie wiele języków?", a: "Tak. Przepływ automatycznie wykrywa język przeglądarki w EN, DE, FR, ES, IT, NL i PL." },
        { q: "Czy mogę wypróbować przed zakupem?", a: "Tak. Wszystkie płatne plany obejmują 14-dniowy bezpłatny okres próbny bez karty kredytowej." }
      ]
    },
    finalCta: { title: "Termin jest bliżej niż myślisz.", subtitle: "Dołącz do ponad 3 000 sklepów już zgodnych z przepisami. Instalacja w 2 minuty.", cta: "Zainstaluj za darmo w Shopify" },
    footer: { tagline: "Zgodność z prawem odstąpienia UE dla sklepów Shopify.", legal: { privacy: "Polityka prywatności", terms: "Regulamin", imprint: "Impressum", dpa: "DPA", cookies: "Polityka cookies" }, trust: "Hostowane w UE · Zgodne z RODO · Wyprodukowano w Europie" }
  }
};
