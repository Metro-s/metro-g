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
  title: "Metro's: an ICT company building apps, starting with anana for weddings",
  description:
    "Metro's is an ICT company founded in 2026. Its first app, anana, makes online wedding invitations from RM5. Its second, Estro, an online vinyl record shop, is on the way.",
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
};

export const products: Product[] = [
  {
    id: "anana",
    name: "anana",
    status: "live",
    line: "Online wedding invitations",
    text: "Online wedding invitations in eight designs and three languages, live now.",
    url: ANANA_URL,
    action: "Try anana",
    link: "Visit anana",
  },
  {
    id: "estro",
    name: "Estro",
    status: "soon",
    line: "Vinyl record shop",
    text: "An online shop for new and used vinyl records, based in Malaysia and shipping across Southeast Asia.",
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
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact-form" },
  ],
  theme: { label: "Colour theme", system: "System", light: "Light", dark: "Dark" },
};

export const hero = {
  secondary: "Get in touch",
};

export const productsSection = {
  h2: "Products from Metro's",
};

export const about = {
  label: "About Metro's",
  // <strong> marks the words that turn to the accent colour as you scroll.
  statement:
    "Metro's is an ICT company that started in 2026. We design, build and run our own apps. We began with the day families plan for a year, and anana is <strong>the first</strong> of several.",
  work: [
    { icon: "apps", title: "Our own apps", text: "We design and build apps of our own, one problem at a time. anana came first, and Estro is next." },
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
    { label: "About", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Write to us", href: "#contact-form" },
  ],
  copyright: "© 2026 Metro's",
};
