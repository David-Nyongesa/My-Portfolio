export const me = {
  name: "David Nyongesa",
  email: "davymnyongesa@gmail.com",
  github: "https://github.com/David-Nyongesa",
  linkedin: "www.linkedin.com/in/david-m-nyongesa",
  resume: "resume.pdf/",
};
export const projects = [
  {
    id: "stockpilot",
    name: "StockPilot",
    status: "Live",
    tags: ["Business", "M-Pesa"],
    summary:
      "Till, stockroom, purchasing and company assets for small businesses. One installation serves many businesses, and each sees only its own data.",
    live: "https://stockpilotke254.netlify.app",
    code: "https://github.com/David-Nyongesa/StockPilot",
    features: {
      Selling: [
        "Product grid point of sale with M-Pesa prompts that complete the sale on Safaricom’s confirmation",
        "Cash and card sales, VAT receipts and same-day voids",
      ],
      "Stock and buying": [
        "A stock ledger records every sale, delivery and adjustment",
        "Low stock prepares or sends purchase orders",
        "Staff requests, approvals, partial deliveries and goods received notes",
        "Asset barcode labels, assignments and a repair board",
      ],
      Insights: [
        "Two-week sales forecast and 30-day cashflow outlook",
        "M-Pesa statement import that learns how to categorise senders",
        "Receipt scanning, evening email and WhatsApp warnings",
        "One-page loan-readiness PDF for a SACCO or bank",
      ],
      "Security and billing": [
        "Email confirmation, one-time codes and revocable sessions",
        "Role checks on every endpoint and strict tenant separation",
        "Trial and monthly M-Pesa subscriptions with a platform console",
      ],
    },
  },
  {
    id: "trustbridge",
    name: "TrustBridge254",
    status: "In progress",
    tags: ["Marketplace"],
    summary:
      "A rental marketplace for homes, cars and motorcycles in Kenya, with verified owners and every fee shown before you commit.",
    code: "https://github.com/David-Nyongesa/TrustBridge254",
    features: {
      Trust: [
        "Email and SMS confirmation, one-time sign-in codes",
        "Private ID and selfie review, listing review with an audit log",
        "Contact details in messages stay hidden until there is an agreement",
      ],
      Renting: [
        "Live search by county, town, price and bedrooms, with a map view",
        "Fee breakdowns, vehicle date pricing and side-by-side shortlist",
        "Applications and bookings that owners approve or decline",
      ],
      Agreements: [
        "Typed signatures, saved PDF copies and automatic lapse",
        "Move-in, pick-up and return records confirmed by the renter",
      ],
      "Coming next": ["M-Pesa payments, payouts and compliance reporting"],
    },
  },
];
export const skills = {
  Frontend: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
  Backend: ["Python", "Flask", "Node.js", "SQL"],
  Tools: ["Git", "GitHub", "Docker", "Netlify", "Postman", "Render"],
  Design: [
    "Corporate branding and identity",
    "Layout and typography",
    "Photo editing",
    "Visual communication",
    "Graphic design principles",
    "Adobe Illustrator and Photoshop",
  ],
};
export const journey = [
  {
    when: "Sep 2022",
    title: "ICDL Profile Certificate",
    org: "ICDL Africa, Presentation module",
    img: "icdl",
  },
  {
    when: "Jun 2023",
    title: "Graphic Design Certificate",
    org: "Shang Tao Media Arts College",
    img: "shangtao",
  },
  {
    when: "Jun 2026",
    title: "Web Development Fundamentals",
    org: "IBM SkillsBuild",
    img: "ibm",
    verify:
      "https://www.credly.com/badges/a8e9b3a6-5cdd-4c0c-bc03-da78a30d5281",
  },
  {
    when: "Dec 2026",
    title: "Software Engineering",
    org: "Moringa School",
    img: "moringa",
  },
];
