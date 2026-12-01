// estro's page (src/pages/estro.astro). estro is not open yet: every line says what the shop will do,
// taken from the owner's estro brief. When it opens, change the words to the present tense and add its link.

export const page = {
  title: "estro by Metro's: an online vinyl record shop, coming soon",
  description: "estro is Metro's second app: an online shop for new and used vinyl records, based in Malaysia and selling across Southeast Asia. Coming soon.",
};

export const hero = {
  pill: "Coming soon",
  pillMuted: "Metro's second app",
  h1: "estro, an online shop for vinyl records",
  lead: "estro will sell new and used records from Malaysia to customers across Southeast Asia. Every record is bought by hand, from crate digging, collectors and distributors.",
  primary: "Ask about estro",
  secondary: "See every product",
  windowLabel: "The seven countries estro will sell to, each with its own currency",
};

export const regions = {
  title: "Where estro will sell",
  meta: "7 countries",
  list: [
    { code: "MY", name: "Malaysia", currency: "MYR" },
    { code: "SG", name: "Singapore", currency: "SGD" },
    { code: "TH", name: "Thailand", currency: "THB" },
    { code: "ID", name: "Indonesia", currency: "IDR" },
    { code: "PH", name: "Philippines", currency: "PHP" },
    { code: "VN", name: "Vietnam", currency: "VND" },
    { code: "BN", name: "Brunei", currency: "BND" },
  ],
};

export const features = {
  h2: "What estro will offer record buyers",
  cards: [
    {
      title: "Used records graded twice",
      text: "Each used copy gets its own photos and two grades on the Goldmine scale, one for the record and one for the sleeve.",
      panel: { title: "Goldmine grades", meta: "Media and sleeve", rows: [["M", "Mint"], ["NM", "Near Mint"], ["VG+", "Very Good Plus"], ["VG", "Very Good"], ["G+", "Good Plus"]] },
    },
    {
      title: "Prices in your own currency",
      text: "Each country gets prices set in its own currency, rounded to sensible numbers instead of converted live.",
      panel: { title: "Currencies", meta: "Set by hand", rows: [["MYR", "Malaysia"], ["SGD", "Singapore"], ["THB", "Thailand"], ["IDR", "Indonesia"], ["PHP", "Philippines"]] },
    },
    {
      title: "Pay the way your country pays",
      text: "Cards, Apple Pay and Google Pay everywhere, plus the local methods of each country and a bank transfer option.",
      panel: { title: "At checkout", meta: "By country", rows: [["MY", "FPX, GrabPay, Touch 'n Go, DuitNow QR"], ["SG", "PayNow, GrabPay"], ["TH", "PromptPay"], ["ID", "OVO, DANA, ShopeePay"], ["PH", "GCash, Maya"]] },
    },
    {
      title: "estro Points on every order",
      text: "Customers earn points on paid orders and take them off the price of the next one. Points last 12 months.",
      panel: { title: "estro Points", meta: "Earn and spend", rows: [["+", "A paid order"], ["+", "A new account"], ["+", "A friend's first order"], ["+", "A review of a record you bought"], ["−", "Money off at checkout"]] },
    },
  ],
};
