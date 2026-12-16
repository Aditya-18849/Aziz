/**
 * ENGLISH DICTIONARY — source of truth for the dictionary shape.
 * The Arabic dictionary (ar.ts) is typed against this, so a missing or
 * misspelled Arabic key is a TypeScript error.
 */
export const en = {
  meta: {
    title: "Aziz Mezdag | The Black Horse — Personal Trainer & Online Coach",
    description:
      "Discover Aziz Mezdag, The Black Horse. Explore his fitness journey, bodybuilding identity, personal training, online coaching, and lifestyle.",
  },

  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    switchTo: "Switch language to",
    english: "English",
    arabic: "Arabic",
    newTab: "(opens in a new tab)",
    backToTop: "Back to top",
    skipIntro: "Skip intro",
    closeLightbox: "Close image viewer",
    previous: "Previous image",
    next: "Next image",
    openImage: "Open image",
    imageOf: "Image {current} of {total}",
    primaryNav: "Primary",
    footerNav: "Footer",
    filterGallery: "Filter gallery",
    showPhoto: "Bring photo {n} of {total} to the front",
  },

  nav: {
    brand: "The Black Horse",
    name: "Aziz Mezdag",
    links: {
      home: "Home",
      about: "About",
      coaching: "Coaching",
      journey: "Journey",
      media: "Media",
      contact: "Contact",
    },
    cta: "Work With Me",
    menu: "Menu",
    close: "Close",
    follow: "Follow",
  },

  intro: {
    brand: "The Black Horse",
    name: "Aziz Mezdag",
    skip: "Skip",
  },

  hero: {
    eyebrow: "Aziz Mezdag — The Black Horse",
    title: ["The discipline", "behind the physique."],
    statement: "Building strength. Defining discipline. Creating a legacy.",
    ctaPrimary: "Explore my journey",
    ctaSecondary: "Work with me",
    scroll: "Scroll",
    roles: ["Personal Trainer", "Online Coach", "Bodybuilding", "Model", "Creator"],
  },

  manifesto: {
    words: ["Power", "Discipline", "Precision", "Elegance"],
  },

  about: {
    label: "About",
    title: ["More than", "just physique."],
    lead: "Aziz Mezdag, known as The Black Horse, represents a combination of bodybuilding, fitness, personal development, modelling, and digital influence.",
    body: "Through his personal brand, he shares his fitness journey, training-related content, and passion for physique development.",
    identityTitle: "Identity",
    identity: [
      "Aziz Mezdag",
      "The Black Horse",
      "Personal Trainer",
      "Online Coach",
      "Bodybuilding Personality",
    ],
    backdrop: "Black Horse",
    caption: "The man behind the physique",
  },

  coaching: {
    label: "Coaching",
    title: ["Your goals.", "Your discipline.", "Your next level."],
    intro:
      "Coaching built around bodybuilding, physique development and personal training — in person or online.",
    services: {
      personalTraining: {
        title: "Personal Training",
        text: "Personal fitness guidance focused on physical development and training.",
      },
      onlineCoaching: {
        title: "Online Coaching",
        text: "Remote fitness coaching for individuals seeking online fitness guidance.",
      },
      bodybuilding: {
        title: "Bodybuilding",
        text: "A dedicated space for bodybuilding and physique-development interests.",
      },
      physique: {
        title: "Physique Development",
        text: "Focused on fitness, physique development and your training aspirations.",
      },
    },
    enquire: "Enquire",
    cta: "Let's discuss your goals",
    ctaNote: "Every coaching conversation starts with your goals.",
  },

  journey: {
    label: "Journey",
    title: ["The journey", "is the legacy."],
    intro:
      "Bodybuilding, physique development and a training lifestyle — the chapters behind The Black Horse.",
    chapter: "Chapter",
    entries: {
      foundation: {
        title: "The Foundation",
        text: "Every physique begins with a single decision — to start, and to keep showing up.",
      },
      development: {
        title: "Physique Development",
        text: "Structure, refinement and patience. A physique is built one session at a time.",
      },
      lifestyle: {
        title: "The Training Lifestyle",
        text: "Discipline that extends beyond the gym — routine, recovery and consistency as a way of life.",
      },
      stage: {
        title: "The Stage",
        text: "Bodybuilding is a test of preparation, symmetry and presentation — the standard behind every session.",
      },
      brand: {
        title: "The Black Horse",
        text: "Today the journey continues through coaching, modelling and content — sharing the discipline with an international audience.",
      },
      ifbbGulfClassic2019: {
        title: "IFBB Gulf Classic 2019",
        text: "Men's Classic Physique Over 180 cm — Fourth Place.",
      },
    },
  },

  media: {
    label: "Media",
    title: ["Beyond", "the gym."],
    intro:
      "Fitness, bodybuilding, lifestyle and modelling — the personal brand of a content creator and fashion model.",
    filters: {
      all: "All",
      fitness: "Fitness",
      bodybuilding: "Bodybuilding",
      lifestyle: "Lifestyle",
      modelling: "Modelling",
      training: "Training",
    },
    items: {
      g01: "Fitness portrait",
      g02: "Lifestyle",
      g03: "Modelling campaign",
      g04: "Training session",
      g05: "Bodybuilding portrait",
      g06: "Editorial modelling",
      g07: "In training",
      g08: "Off duty",
      g09: "On stage",
    },
    instagramCta: "Follow the journey",
    youtubeCta: "Watch on YouTube",
  },

  social: {
    label: "Social",
    title: ["The Black Horse", "in motion."],
    intro: "Training, lifestyle and behind-the-scenes content — published on Instagram and YouTube.",
    instagram: {
      platform: "Instagram",
      text: "Daily training, physique and lifestyle content.",
    },
    youtube: {
      platform: "YouTube",
      text: "Long-form videos from the world of The Black Horse.",
    },
    reelsTitle: "Selected reels",
    reel: "Reel",
    watch: "Watch",
    visit: "Visit",
    followers: "Followers",
    posts: "Posts",
  },

  contact: {
    label: "Contact",
    title: ["Ready to take", "the next step?"],
    intro:
      "Every journey starts with a decision. Get in touch to discuss your fitness and coaching goals.",
    asideTitle: "Prefer a direct message?",
    asideText: "You can also reach out on Instagram.",
    required: "Required",
    optional: "Optional",
    fields: {
      name: { label: "Full name", placeholder: "Your full name" },
      email: { label: "Email address", placeholder: "you@example.com" },
      country: { label: "Country", placeholder: "Where are you based?" },
      method: { label: "Preferred contact method" },
      handle: {
        label: "Phone number or Instagram handle",
        placeholder: "So we can reach you that way",
      },
      interest: { label: "Coaching interest", placeholder: "Select an option" },
      message: { label: "Message", placeholder: "Tell me about your goals, experience and what you are looking for." },
      company: { label: "Leave this field empty" },
    },
    methods: {
      email: "Email",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      phone: "Phone call",
    },
    interests: {
      personalTraining: "Personal Training",
      onlineCoaching: "Online Coaching",
      bodybuilding: "Bodybuilding",
      physique: "Physique Development",
      general: "General Fitness Guidance",
    },
    errors: {
      summary: "Please check the highlighted fields.",
      nameRequired: "Please enter your full name.",
      nameShort: "Your name should be at least 2 characters.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address, e.g. name@example.com.",
      countryRequired: "Please tell us your country.",
      methodRequired: "Please choose how you would like to be contacted.",
      handleRequired: "Please add your phone number or Instagram handle.",
      interestRequired: "Please choose a coaching interest.",
      messageRequired: "Please write a short message.",
      messageShort: "Please add a little more detail (at least 20 characters).",
      submitFailed: "Something went wrong while sending. Please try again, or message on Instagram.",
    },
    submit: "Send an enquiry",
    sending: "Sending…",
    success: {
      title: "Enquiry received.",
      text: "Thank you — your message has been sent. You will hear back soon.",
      again: "Send another enquiry",
    },
    notConnected: {
      title: "Online enquiries are opening soon.",
      text: "This form is not connected yet, so your message has not been sent. For now, please send a direct message on Instagram.",
      cta: "Message on Instagram",
      back: "Back to the form",
    },
    characters: "{count} characters",
  },

  footer: {
    brand: "The Black Horse.",
    name: "Aziz Mezdag",
    tagline: ["Build your discipline.", "Define your journey."],
    navTitle: "Navigate",
    followTitle: "Follow",
    languageTitle: "Language",
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },

  alts: {
    hero: "Aziz Mezdag, The Black Horse — a rotating 3D gallery of stage and physique photographs",
    aboutPortrait: "Portrait of Aziz Mezdag",
    aboutDetail: "Aziz Mezdag training — detail",
    service: "{service} — coaching with Aziz Mezdag",
    journey: "{chapter} — Aziz Mezdag",
    reel: "Instagram reel {n} by Aziz Mezdag",
    heroCard: "Aziz Mezdag — photo {n}",
  },
};

export type Dictionary = typeof en;
