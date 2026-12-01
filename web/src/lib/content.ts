export const guides = [
  {
    slug: "measure-your-pet",
    title: "How to measure your pet for clothing",
    summary: "A demo editorial structure awaiting a supplier-approved size guide.",
  },
  {
    slug: "prepare-for-grooming",
    title: "Preparing for a grooming enquiry",
    summary: "The useful details to share when asking the team about an appointment.",
  },
  {
    slug: "choose-an-everyday-harness",
    title: "Choosing an everyday harness",
    summary: "A placeholder guide outline that must be reviewed against real products.",
  },
];
export const policies = {
  shipping: {
    title: "Shipping policy draft",
    intro:
      "Shipping zones, charges, dispatch timing and delivery estimates are open business decisions.",
    points: [
      "Who packs and hands over orders",
      "Serviceable PIN codes and delivery partners",
      "Charges and free-shipping threshold",
      "Delays, damage and failed-delivery process",
    ],
  },
  returns: {
    title: "Returns policy draft",
    intro: "The return window, eligible products, exclusions and refund method are not approved.",
    points: [
      "Eligibility and return window",
      "Hygiene and personalised-item exclusions",
      "Exchange and refund method",
      "Damaged or incorrect order process",
    ],
  },
  privacy: {
    title: "Privacy policy draft",
    intro: "A legal review and confirmed processors are required before launch.",
    points: [
      "Information collected and why",
      "Payment, shipping and communication processors",
      "Retention, access and deletion",
      "Cookies, analytics and contact",
    ],
  },
  terms: {
    title: "Terms of service draft",
    intro: "Legal entity, tax, payment, order and dispute terms still need approval.",
    points: [
      "Business identity and applicable law",
      "Catalogue errors and order acceptance",
      "Payments, cancellations and fulfilment",
      "Liability and customer support",
    ],
  },
} as const;
