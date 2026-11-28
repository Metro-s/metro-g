// All the words on the Metro's site live in this file, so you can change text without touching layout code.
// Each block matches one section of src/pages/index.astro, in page order.

export const ANANA_URL = "https://anana.wedding-card-generator.workers.dev/";

// Stand-in until you give us a real address: the form opens the visitor's email app with this address.
// When you have a Formspree form, put its address in FORM_ENDPOINT (e.g. "https://formspree.io/f/abcd1234").
export const CONTACT_EMAIL = "hello@metros.example";
export const FORM_ENDPOINT = "";

export const site = {
  name: "Metro's",
  title: "Metro's: apps for weddings and what comes next, from an ICT studio",
  description:
    "Metro's is an ICT company founded in 2026. Its first app, anana, gives couples an online wedding invitation with RSVPs, from RM2 a day.",
  url: "https://metro-s.github.io/",
  mainAction: "Try anana",
};

export const nav = {
  links: [
    { label: "anana", href: "#anana", menu: true },
    { label: "About", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Contact", href: "#contact-form" },
  ],
  menu: {
    columns: [
      {
        label: "Make",
        items: [
          { name: "Designs", line: "Six to choose from", href: "#features" },
          { name: "Languages", line: "English, Malay or Indonesian", href: "#features" },
          { name: "Dates", line: "Opens and closes by itself", href: "#features" },
        ],
      },
      {
        label: "Share",
        items: [
          { name: "Replies", line: "Every RSVP in one list", href: "#anana" },
          { name: "WhatsApp and QR", line: "Send it the way you like", href: "#features" },
        ],
      },
    ],
    card: { title: "anana is live", line: "Wedding invitations from RM2 a day", href: "#anana" },
  },
  theme: { label: "Colour theme", system: "System", light: "Light", dark: "Dark" },
};

export const hero = {
  pill: "anana is live",
  pillMuted: "See the invitation",
  h1: "We make apps, starting with weddings",
  lead: "Metro's is an ICT company founded in 2026. Our first app, anana, gives couples an online wedding invitation with RSVPs, from RM2 a day.",
  secondary: "Get in touch",
  windowLabel: "anana showing the replies to Adam and Hawa's wedding invitation",
};

// The sample wedding is anana's own example couple (Adam and Hawa); the guests are made up for the picture.
export const sample = {
  couple: "Adam & Hawa",
  event: "Wedding Reception",
  dateLong: "Saturday, 12 December 2026",
  dateShort: "12 · 12 · 2026",
  time: "11:00 to 16:00",
  venue: "Dewan Seri Kenanga",
  town: "Kuala Lumpur",
  message:
    "Together with our families, we warmly invite you to celebrate our wedding with us.",
  rsvpBy: "Please reply by 1 December",
};

export const guests = [
  { initials: "SA", name: "Siti Aminah", reply: "Attending · 3 guests", tone: 1, age: "2m", status: "open" },
  { initials: "FH", name: "Farid Hakim", reply: "Attending · 2 guests", tone: 3, age: "9m", status: "open" },
  { initials: "ML", name: "Mei Ling Tan", reply: "Attending · 1 guest", tone: 4, age: "21m", status: "open" },
  { initials: "RK", name: "Rajesh Kumar", reply: "Attending · 4 guests", tone: 2, age: "1h", status: "done" },
  { initials: "NA", name: "Nurul Ain", reply: "Not attending", tone: 5, age: "2h", status: "done" },
  { initials: "ZI", name: "Zulkifli Ismail", reply: "Attending · 2 guests", tone: 3, age: "3h", status: "done" },
  { initials: "KS", name: "Kavitha Subramaniam", reply: "Attending · 2 guests", tone: 1, age: "5h", status: "done" },
  { initials: "HY", name: "Hafiz Yusof", reply: "Attending · 4 guests", tone: 4, age: "1d", status: "done" },
  { initials: "WL", name: "Wong Li Wei", reply: "Not attending", tone: 2, age: "1d", status: "done" },
  { initials: "AR", name: "Aisyah Rahman", reply: "Attending · 3 guests", tone: 5, age: "2d", status: "done" },
];

export const heroChat = {
  guestMessage: "Insya-Allah we will be there. Congratulations, Adam and Hawa!",
  tool: "Adding Siti Aminah's reply to your list",
  summary: "46 guests attending so far. Replies close on 1 December, eleven days before the reception.",
  summaryNote: "Replies",
  actions: ["Share on WhatsApp", "QR code"],
};

export const appFrame = {
  h2: "Your invitation and every reply, in one place",
  text: "Fill in the names, the date and the venue, pick a design and add up to seven photos. Guests open the link, read the invitation and send a reply, which lands in your list.",
  link: "See what goes into it",
  label: "anana's replies list beside the invitation guests open",
  rsvpQuestion: "Will you attend?",
  rsvpYes: "Yes, I'll attend",
  rsvpNo: "Sorry, I can't",
  rsvpSend: "Send reply",
};

export const features = {
  h2: "What goes into an anana invitation",
  cards: [
    {
      title: "Six designs for your invitation",
      text: "Minimalist, Floral, Luxury, Traditional, Modern or Botanical. Each one carries your names, date, venue and photos.",
    },
    {
      title: "3 languages: English, Malay and Indonesian",
      text: "Every invitation has its own language for the words guests read, from the title down to the reply form.",
    },
    {
      title: "Online for 1 to 90 days, by itself",
      text: "It opens on the date you pick and closes by itself after 1 to 90 days. Each day costs RM2.",
    },
    {
      title: "Share the invitation on WhatsApp or by QR code",
      text: "Send the link in a WhatsApp message, or print the QR code on paper cards for older relatives.",
    },
  ],
  designs: [
    { name: "Minimalist", sub: "Neutral colours, clean type", on: true },
    { name: "Floral", sub: "Soft pastel flowers", on: false },
    { name: "Luxury", sub: "Dark and gold accents", on: false },
    { name: "Traditional", sub: "Malay decorative details", on: false },
    { name: "Modern", sub: "Editorial layout", on: false },
  ],
  languages: [
    { code: "EN", title: "Wedding Reception" },
    { code: "MS", title: "Majlis Perkahwinan" },
    { code: "ID", title: "Resepsi Pernikahan" },
  ],
  calendar: {
    month: "December",
    year: "2026",
    range: "Dec 1 – 14",
    events: [
      { day: "1", title: "Invitation opens", sub: "Guests can open the link" },
      { day: "12", title: "Wedding Reception", sub: "11:00 at Dewan Seri Kenanga" },
      { day: "14", title: "Invitation closes", sub: "14 days, RM28" },
    ],
  },
  notes: [
    { title: "Shared on WhatsApp", time: "now", body: "Sent to the family group" },
    { title: "QR code downloaded", time: "6m", body: "PNG, ready to print" },
    { title: "Link copied", time: "12m", body: "Your invitation's guest link" },
  ],
};

export const about = {
  label: "About Metro's",
  // <strong> marks the word that turns to the accent colour as you scroll.
  statement:
    "Metro's is an ICT company that started in 2026. We design, build and run our own apps. We began with the day families plan for a year, and anana is <strong>the first</strong> of several.",
};

export const products = {
  h2: "Products from Metro's",
  cards: [
    { title: "anana", chip: "Live", text: "Online wedding invitations with RSVPs, live now in three languages.", link: "Visit anana", live: true },
    { title: "Metro's second app", chip: "Coming soon", text: "Our second product is in development. It joins anana here once it is ready.", live: false },
    { title: "Metro's third app", chip: "Something new is brewing", text: "A third idea is in the works. We will name it when there is something to show.", live: false },
  ],
};

export const contact = {
  h2: "Write to Metro's",
  text: "Partnerships, client work, hiring or press: tell us what you have in mind and we answer by email.",
  work: "We also build for clients: web apps, mobile apps and digital tools.",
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
  h2: "Make your wedding invitation on anana",
  line: "From RM2 a day, paid with FPX online banking.",
  lede: "An ICT company building its own apps.",
  columns: [
    { title: "anana", links: [{ label: "Replies", href: "#anana" }, { label: "Designs", href: "#features" }] },
    { title: "Metro's", links: [{ label: "About", href: "#about" }, { label: "Products", href: "#products" }] },
    { title: "Contact", links: [{ label: "Write to us", href: "#contact-form" }, { label: "Contact", href: "#contact" }] },
  ],
  copyright: "© 2026 Metro's",
};
