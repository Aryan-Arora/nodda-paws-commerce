export const guides: {
  slug: string;
  title: string;
  summary: string;
  sections: [string, string][];
}[] = [
  {
    slug: "measure-your-pet",
    title: "How to measure your pet for clothing",
    summary: "The two measurements to take before choosing a size.",
    sections: [
      ["Chest", "Wrap a soft tape around the widest part of the chest and note the number."],
      ["Back", "Measure from the base of the neck to the base of the tail."],
      [
        "Then compare",
        "Check both numbers against the size guide for that item, and ask if unsure.",
      ],
    ],
  },
  {
    slug: "prepare-for-grooming",
    title: "Preparing for a grooming enquiry",
    summary: "Details worth having ready when you call about an appointment.",
    sections: [
      ["Your pet", "Name, breed or type, rough age and coat length."],
      ["Anything to mention", "Past grooming experiences, sensitive spots and health notes."],
      ["Questions to ask", "What is included, how long it takes and what it costs."],
    ],
  },
  {
    slug: "choose-an-everyday-harness",
    title: "Choosing an everyday harness",
    summary: "Questions to ask before picking a harness.",
    sections: [
      ["Size", "Measure the chest first; weight alone is not enough to choose a size."],
      ["Fastenings", "Look at how it goes on and where it adjusts."],
      ["Try it", "Ask whether you can check the fit in the store."],
    ],
  },
];
export const policies = {
  shipping: {
    title: "Shipping policy",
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
    title: "Returns policy",
    intro: "The return window, eligible products, exclusions and refund method are not approved.",
    points: [
      "Eligibility and return window",
      "Hygiene and personalised-item exclusions",
      "Exchange and refund method",
      "Damaged or incorrect order process",
    ],
  },
  privacy: {
    title: "Privacy policy",
    intro: "A legal review and confirmed processors are required before launch.",
    points: [
      "Information collected and why",
      "Payment, shipping and communication processors",
      "Retention, access and deletion",
      "Cookies, analytics and contact",
    ],
  },
  terms: {
    title: "Terms of service",
    intro: "Legal entity, tax, payment, order and dispute terms still need approval.",
    points: [
      "Business identity and applicable law",
      "Catalogue errors and order acceptance",
      "Payments, cancellations and fulfilment",
      "Liability and customer support",
    ],
  },
} as const;
