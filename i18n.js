/* ============================================================
   SHEVA — i18n.js
   Système de traduction FR / EN (vanilla JS)
   Usage HTML : <span data-i18n="hero_slogan"></span>
   Attributs : data-i18n-attr="placeholder:field_name"
   ============================================================ */

const translations = {
  fr: {
    /* Navigation */
    nav_histoire: "Notre Histoire",
    nav_menu: "Le Menu",
    nav_reservations: "Réservations",
    nav_galerie: "Galerie",
    nav_reserver: "Réserver",

    /* Hero accueil */
    hero_slogan: "Day Seven, Every Day",
    hero_signature: "Plein d'amour, plein de goût.",
    hero_intro: "Un rooftop israélien et oriental, entre Tel Aviv et Biarritz. La challa fraîche le jour, les mezze au coucher du soleil.",
    cta_reserver_table: "Réserver une table",
    cta_voir_menu: "Voir le menu",

    /* Marquee */
    marquee: "CHALLA FRAÎCHE · MEZZE DU SOIR · SHABBAT MOOD · ROOFTOP · NOMI APPROUVE ✓ · DAY SEVEN · FAIT MAISON ·",

    /* Concept */
    concept_title: "Deux temps dans la journée",
    concept_1_title: "Le midi, snack à la challa",
    concept_1_desc: "De 10h à 16h, compose ton sandwich dans une challa fraîche faite maison chaque matin.",
    concept_2_title: "Le soir, mezze en rooftop",
    concept_2_desc: "Plateaux à partager, lumières chaudes et coucher de soleil sur les toits.",
    concept_3_title: "Le Salon Neshama",
    concept_3_desc: "Une table unique, cachée, pour une expérience gastronomique immersive.",
    tag_reservation: "Sur réservation",

    /* Challa */
    challa_title: "Pas une baguette. Pas une brioche. La challa.",
    challa_desc: "Ce pain tressé, brioché, légèrement doré que les familles juives préparent depuis des générations. Chez nous, elle est faite fraîche chaque matin — le cœur de Sheva.",
    challa_cta: "Compose le tien →",

    /* Sandwichs phares */
    signatures_title: "Nos sandwichs signatures",

    /* Ambiance */
    ambiance_title: "L'ambiance Sheva",

    /* Citation */
    quote_home: "Chez Sheva, on célèbre le jour 7. Celui où l'on ralentit, où l'on partage, où l'on savoure vraiment.",

    /* Footer */
    footer_horaires: "Horaires",
    footer_hours_day: "Snack challa : 10h – 16h",
    footer_hours_eve: "Rooftop & mezze : 18h – minuit",
    footer_contact: "Contact",
    footer_suivez: "Suivez-nous",
    footer_signature: "Plein d'amour, plein de goût. ♥",
    footer_address: "Adresse à venir — TODO",

    /* Notre histoire */
    histoire_hero_title: "Le jour sept",
    histoire_hero_sub: "Et si chaque jour était un Shabbat ?",
    histoire_b1_title: "L'origine",
    histoire_b1: "Sheva, c'est sept en hébreu. Le chiffre du repos, du partage, de la gratitude. Dans la tradition juive, le septième jour est sacré — celui où l'on s'arrête, où l'on mange bien, où l'on est ensemble. Noah et Alexandra ont voulu créer un endroit où ce sentiment existe tous les jours.",
    histoire_b2_title: "La challa",
    histoire_b2: "Au cœur de Sheva, il y a la challa. Ce pain tressé, brioché, légèrement doré que les familles juives préparent le vendredi soir depuis des générations. Chez nous, elle est faite chaque matin, fraîche, et elle ne ressemble à rien de ce que tu as déjà mangé en sandwich.",
    histoire_b3_title: "Le lieu",
    histoire_b3: "Un rooftop. Une terrasse. Une vue. Le soir venu, Sheva se transforme : les tables se remplissent de mezze, les conversations s'allongent, le soleil se couche et personne ne veut partir.",
    histoire_b4_title: "Nomi",
    histoire_b4: "Nomi est un petit garçon joufflu aux cheveux bouclés qui croque dans une challa avec un sourire de bonheur absolu. Gourmand, sincère, attachant : il aime les bonnes choses, savoure chaque instant et ne regrette jamais une bouchée. Il est l'âme émotionnelle de Sheva.",
    timeline_title: "Notre chemin",
    timeline_1: "Origine du concept",
    timeline_2: "Développement",
    timeline_3: "Ouverture (bientôt)",
    valeurs_title: "Nos valeurs",
    valeur_1: "Challa artisanale faite avec amour",
    valeur_2: "Ingrédients de qualité",
    valeur_3: "Fait maison chaque jour",
    valeur_4: "Pour tous les moments de plaisir",

    /* Menu */
    menu_hero_title: "La Carte",
    menu_hero_sub: "Fais ton Sheva, ou laisse-toi tenter par nos signatures.",
    tab_sandwichs: "Sandwichs",
    tab_mezze: "Mezze du soir",
    tab_douceurs: "Douceurs",
    tab_boissons: "Boissons",
    builder_title: "Fais ton Sheva",
    builder_step1: "Choisis ta challa",
    builder_step2: "Choisis tes garnitures (max 4)",
    builder_step3: "Ton Sheva",
    builder_empty: "Compose ton sandwich…",
    builder_order: "Commander",
    builder_max: "Maximum 4 garnitures atteint",
    mezze_title: "Plateaux à partager",
    mezze_carte_title: "À la carte",
    douceurs_title: "Douceurs",
    boissons_title: "Boissons",

    /* Réservations */
    resa_hero_title: "Réservations",
    resa_hero_sub: "Une table en terrasse, ou le secret du Salon Neshama.",
    resa_std_title: "Réserver une table (soir mezze)",
    f_prenom: "Prénom", f_nom: "Nom", f_email: "Email", f_tel: "Téléphone",
    f_date: "Date", f_heure: "Heure", f_couverts: "Nombre de couverts", f_message: "Message",
    resa_confirm: "Confirmer ma réservation",
    neshama_title: "Le Salon Neshama",
    neshama_desc: "Cachée à l'intérieur, une table unique pour une expérience gastronomique immersive autour de la cuisine israélienne revisitée. Lumières tamisées, menu dégustation, service attentionné.",
    neshama_cta: "Demander une table au Salon Neshama",
    neshama_note: "Places très limitées · Sur demande uniquement",
    infos_title: "Infos pratiques",
    infos_horaires: "Horaires",
    infos_adresse: "Adresse",
    infos_acces: "Accès & parking",

    /* Galerie */
    galerie_hero_title: "Galerie",
    galerie_hero_sub: "Un avant-goût de l'univers Sheva.",
    filter_all: "Tout", filter_sandwichs: "Sandwichs", filter_ambiance: "Ambiance",
    filter_equipe: "Équipe", filter_rooftop: "Rooftop",

    /* 404 */
    e404_text: "Oups, cette page n'existe pas encore. Mais la challa, elle, est bien là.",
    e404_cta: "Retour à l'accueil",

    bubble_miam: "Miam !",
    bubble_valide: "Je valide !",
    loading: "Challa en préparation…"
  },

  en: {
    nav_histoire: "Our Story",
    nav_menu: "The Menu",
    nav_reservations: "Reservations",
    nav_galerie: "Gallery",
    nav_reserver: "Book",

    hero_slogan: "Day Seven, Every Day",
    hero_signature: "Full of love, full of flavour.",
    hero_intro: "An Israeli & Mediterranean rooftop, somewhere between Tel Aviv and Biarritz. Fresh challa by day, mezze at sunset.",
    cta_reserver_table: "Book a table",
    cta_voir_menu: "See the menu",

    marquee: "FRESH CHALLA · EVENING MEZZE · SHABBAT MOOD · ROOFTOP · NOMI APPROVED ✓ · DAY SEVEN · HOMEMADE ·",

    concept_title: "Two moods, one day",
    concept_1_title: "By day, the challa snack",
    concept_1_desc: "From 10am to 4pm, build your sandwich in a fresh challa baked every morning.",
    concept_2_title: "By night, rooftop mezze",
    concept_2_desc: "Sharing platters, warm lights and a sunset over the rooftops.",
    concept_3_title: "The Neshama Room",
    concept_3_desc: "A unique, hidden table for an immersive fine-dining experience.",
    tag_reservation: "By reservation",

    challa_title: "Not a baguette. Not a brioche. The challa.",
    challa_desc: "This braided, slightly sweet golden bread that Jewish families have baked for generations. Here, it's made fresh every morning — the heart of Sheva.",
    challa_cta: "Build your own →",

    signatures_title: "Our signature sandwiches",
    ambiance_title: "The Sheva mood",

    quote_home: "At Sheva, we celebrate day seven. The day we slow down, share, and truly savour.",

    footer_horaires: "Hours",
    footer_hours_day: "Challa snack: 10am – 4pm",
    footer_hours_eve: "Rooftop & mezze: 6pm – midnight",
    footer_contact: "Contact",
    footer_suivez: "Follow us",
    footer_signature: "Full of love, full of flavour. ♥",
    footer_address: "Address coming soon — TODO",

    histoire_hero_title: "Day seven",
    histoire_hero_sub: "What if every day were a Shabbat?",
    histoire_b1_title: "The origin",
    histoire_b1: "Sheva means seven in Hebrew — the number of rest, sharing and gratitude. In Jewish tradition the seventh day is sacred: the day we stop, eat well, and are together. Noah and Alexandra wanted a place where that feeling lives every day.",
    histoire_b2_title: "The challa",
    histoire_b2: "At the heart of Sheva is the challa — the braided, slightly sweet golden bread Jewish families have baked on Friday nights for generations. Here it's made fresh every morning, and it's like no sandwich you've ever had.",
    histoire_b3_title: "The place",
    histoire_b3: "A rooftop. A terrace. A view. At night Sheva transforms: tables fill with mezze, conversations stretch out, the sun sets and nobody wants to leave.",
    histoire_b4_title: "Nomi",
    histoire_b4: "Nomi is a chubby curly-haired little boy biting into a challa with a smile of pure bliss. Greedy, sincere, endearing: he loves good things, savours every moment and never regrets a bite. He is the emotional soul of Sheva.",
    timeline_title: "Our journey",
    timeline_1: "Concept origin",
    timeline_2: "Development",
    timeline_3: "Opening (soon)",
    valeurs_title: "Our values",
    valeur_1: "Artisan challa made with love",
    valeur_2: "Quality ingredients",
    valeur_3: "Homemade every day",
    valeur_4: "For every moment of pleasure",

    menu_hero_title: "The Menu",
    menu_hero_sub: "Build your Sheva, or give in to our signatures.",
    tab_sandwichs: "Sandwiches",
    tab_mezze: "Evening mezze",
    tab_douceurs: "Sweets",
    tab_boissons: "Drinks",
    builder_title: "Build your Sheva",
    builder_step1: "Choose your challa",
    builder_step2: "Choose your fillings (max 4)",
    builder_step3: "Your Sheva",
    builder_empty: "Build your sandwich…",
    builder_order: "Order",
    builder_max: "Maximum 4 fillings reached",
    mezze_title: "Sharing platters",
    mezze_carte_title: "À la carte",
    douceurs_title: "Sweets",
    boissons_title: "Drinks",

    resa_hero_title: "Reservations",
    resa_hero_sub: "A table on the terrace, or the secret of the Neshama Room.",
    resa_std_title: "Book a table (evening mezze)",
    f_prenom: "First name", f_nom: "Last name", f_email: "Email", f_tel: "Phone",
    f_date: "Date", f_heure: "Time", f_couverts: "Number of guests", f_message: "Message",
    resa_confirm: "Confirm my booking",
    neshama_title: "The Neshama Room",
    neshama_desc: "Hidden inside, a unique table for an immersive fine-dining experience around reimagined Israeli cuisine. Dimmed lights, tasting menu, attentive service.",
    neshama_cta: "Request a table in the Neshama Room",
    neshama_note: "Very limited seating · By request only",
    infos_title: "Useful info",
    infos_horaires: "Hours",
    infos_adresse: "Address",
    infos_acces: "Access & parking",

    galerie_hero_title: "Gallery",
    galerie_hero_sub: "A taste of the Sheva world.",
    filter_all: "All", filter_sandwichs: "Sandwiches", filter_ambiance: "Mood",
    filter_equipe: "Team", filter_rooftop: "Rooftop",

    e404_text: "Oops, this page doesn't exist yet. But the challa? It's right here.",
    e404_cta: "Back home",

    bubble_miam: "Yum!",
    bubble_valide: "I approve!",
    loading: "Baking the challa…"
  }
};

function applyTranslations(lang) {
  const dict = translations[lang] || translations.fr;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  // attributs (placeholder, aria-label, content…) -> data-i18n-attr="placeholder:key"
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
      const [attr, key] = pair.split(':');
      if (dict[key] !== undefined) el.setAttribute(attr, dict[key]);
    });
  });

  document.querySelectorAll('.lang-toggle button').forEach(b =>
    b.classList.toggle('active', b.dataset.lang === lang));

  // notifie les autres modules (ex: menu-builder)
  document.dispatchEvent(new CustomEvent('sheva:lang', { detail: { lang, dict } }));
}

function initI18n() {
  const saved = localStorage.getItem('sheva-lang') || 'fr';
  applyTranslations(saved);
  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      localStorage.setItem('sheva-lang', lang);
      applyTranslations(lang);
    });
  });
}

function currentLang() { return localStorage.getItem('sheva-lang') || 'fr'; }

document.addEventListener('DOMContentLoaded', initI18n);
window.ShevaI18n = { translations, applyTranslations, currentLang };
