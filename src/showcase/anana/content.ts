// anana's showcase: the words for the hero, the product section and the features while anana is the
// newest live product (see src/showcase/index.ts). The sample wedding is anana's own example couple
// (Adam and Hawa); the guests are made up for the picture.

export const hero = {
  pill: "anana is live",
  pillMuted: "See the invitation",
  h1: "We make apps, starting with weddings",
  lead: "Metro's is an ICT company founded in 2026. Our first app, anana, gives couples an online wedding invitation with RSVPs, from RM2 a day.",
  windowLabel: "anana showing the replies to Adam and Hawa's wedding invitation",
};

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
