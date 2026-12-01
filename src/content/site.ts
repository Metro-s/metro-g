// All of Metro's own words live in this file, so you can change text without touching layout code.
// The words about the newest live product (the hero, the product section and its features) live in
// that product's showcase folder instead: src/showcase/<product id>/content.ts.

export const ANANA_URL = "https://anana.wedding-card-generator.workers.dev/";

// Stand-in until you give us a real address: the form opens the visitor's email app with this address.
// When you have a Formspree form, put its address in FORM_ENDPOINT (e.g. "https://formspree.io/f/abcd1234").
export const CONTACT_EMAIL = "hello@metros.example";
export const FORM_ENDPOINT = "";

export const site = {
  name: "Metro's",
  title: "Metro's: an ICT company that designs, builds and runs its own apps",
  description:
    "Metro's is an ICT company founded in 2026. We design, build and run our own apps, and build web apps, mobile apps and digital tools for clients.",
  url: "https://metro-s.github.io/",
};

// ---- Every product, newest launch first.
// status: "live" (out now), "soon" (in development) or "idea" (not named yet).
// When a product launches:
//   1. set its status to "live", give it a url, and move it to the top of this list;
//   2. make its showcase: copy the folder src/showcase/anana to src/showcase/<its id> and change the words
//      and screens inside, then add it to the list in src/showcase/index.ts.
// The page then shows it in the hero, the product section and the features. Until step 2 is done the
// page keeps showing the last product that has a showcase.
export type Product = {
  id: string;
  name: string;
  status: "live" | "soon" | "idea";
  line: string; // a few words, for the menu
  text: string; // a sentence, for the product cards
  url?: string;
  action?: string; // the button that opens it, e.g. "Try anana"
  link?: string; // the link on its card
  page?: string; // its own page on this site, e.g. "/anana" (the file src/pages/anana.astro)
};

// Where a product's name links to: its own page, or the products page until it has one.
export const pageOf = (p: Product) => p.page ?? "/products";

export const products: Product[] = [
  {
    id: "anana",
    name: "anana",
    status: "live",
    line: "Wedding card generator",
    text: "A wedding card generator with eight designs and three languages, live now.",
    url: ANANA_URL,
    action: "Try anana",
    link: "See anana",
    page: "/anana",
  },
  {
    id: "estro",
    name: "estro",
    status: "soon",
    line: "Vinyl record shop",
    text: "An online shop for new and used vinyl records, based in Malaysia and shipping across Southeast Asia.",
    link: "See estro",
    page: "/estro",
  },
  {
    id: "third-app",
    name: "Metro's third app",
    status: "idea",
    line: "Something new is brewing",
    text: "A third idea is in the works. We will name it when there is something to show.",
  },
];

export const statusLabel = { live: "Live", soon: "Coming soon", idea: "Something new is brewing" };

export const nav = {
  products: "Products",
  menuLive: "Live now",
  menuNext: "On the way",
  links: [
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact-form" },
  ],
  theme: { label: "Colour theme", system: "System", light: "Light", dark: "Dark" },
};

// The home page is about Metro's itself; each product has its own page (src/pages/<id>.astro).
export const hero = {
  pill: "Founded in 2026",
  pillMuted: "An ICT company",
  h1: "We design, build and run our own apps",
  lead: "Metro's is an ICT company founded in 2026. We make apps of our own, one problem at a time, and build web apps, mobile apps and digital tools for clients.",
  primary: "See our products",
  secondary: "Get in touch",
  windowLabel: "The Metro's logo, drawn by hand, on a painted green landscape",
};

export const productsSection = {
  title: "Products from Metro's: anana, estro and what comes next",
  description: "Every app Metro's makes: anana, a wedding card generator, live now; estro, an online vinyl record shop, coming soon; and a third idea in the works.",
  h1: "Apps from Metro's, one problem each",
  lead: "anana, a wedding card generator, is live from RM5 for one day. estro, an online vinyl record shop, is on the way, and a third app is in the works.",
  heads: { anana: "anana, the wedding card generator", estro: "estro, the vinyl record shop" },
  third: { label: "Metro's third app", text: "A third idea is in the works. <mark>We will name it</mark> when there is something to show.", action: "Write to Metro's" },
};

export const about = {
  label: "About Metro's",
  // <strong> marks the words that turn to the accent colour as you scroll.
  statement:
    "Metro's is an ICT company that started in 2026. We design, build and run our own apps. We began with the day families plan for a year, and anana is <strong>the first</strong> of several.",
  work: [
    { icon: "apps", title: "Our own apps", text: "We design and build apps of our own, one problem at a time. anana came first, and estro is next." },
    { icon: "client", title: "Apps for clients", text: "We also build for clients: web apps, mobile apps and digital tools." },
    { icon: "run", title: "Running the apps we launch", text: "We run what we launch: hosting, fixes and updates." },
  ],
};

export const contact = {
  h2: "Write to Metro's",
  text: "Partnerships, client work, hiring or press: tell us what you have in mind and we answer by email.",
  fields: {
    name: "Your name",
    nameError: "Write the name we should answer to.",
    email: "Email",
    emailError: "Write an email address with an @, like name@example.com.",
    topic: "What it is about",
    topics: ["Partnerships", "Client work", "Hiring", "Press"],
    message: "Message",
    messageError: "Write a few words so we know how to help.",
  },
  submit: "Send your message",
  sent: "Your message is on its way. We answer by email.",
  note: "Sending opens your email app until our form service is set up.",
};

export const closing = {
  h2: "Apps from Metro's",
  lede: "An ICT company building its own apps.",
  productsTitle: "Products",
  companyTitle: "Metro's",
  companyLinks: [
    { label: "About", href: "/#about" },
    { label: "Products", href: "/products" },
    { label: "Write to us", href: "/#contact-form" },
  ],
  copyright: "© 2026 Metro's",
};
