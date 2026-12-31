export const me = {
  name: "David Makumi Nyongesa",
  short: "David Nyongesa",
  email: "davymnyongesa@gmail.com",
  github: "https://github.com/David-Nyongesa",
  linkedin: "https://www.linkedin.com/in/david-m-nyongesa",
  resume: "/docs/David-Nyongesa-Resume.pdf",
  cv: "/docs/David-Nyongesa-CV.pdf",
};

export const projects = [
  {
    id: "trustbridge",
    name: "TrustBridge254",
    kind: "A rental marketplace for homes, cars and motorcycles",
    status: "In development",
    role: "Solo developer",
    facts: [
      ["79", "API endpoints"],
      ["400+", "automated tests"],
      ["3", "rental categories"],
    ],
    stack: "React, Redux Toolkit, Tailwind CSS, Flask, PostgreSQL",
    summary:
      "Renters see every fee before they commit, owners are identity-checked, and both sides sign the agreement online.",
    done: [
      "Built 79 API endpoints covering listings, map-based search, booking requests and two-party e-signed agreements with PDF copies.",
      "Secured accounts with email and phone verification, one-time sign-in codes and administrator-reviewed identity checks.",
      "Wrote 400+ Pytest and Vitest tests, with a GitHub Actions pipeline for linting, migration checks and a coverage threshold.",
    ],
    next: "Next: M-Pesa payments, payouts and compliance reporting.",
    code: "https://github.com/David-Nyongesa/TrustBridge254",
    shots: [
      {
        file: "trustbridge-fees",
        label: "Fee breakdown",
        alt: "A flat listing showing rent, service charge, deposit and the total to move in",
      },
      {
        file: "trustbridge-dates",
        label: "Vehicle dates",
        alt: "Calendar for choosing the pick-up day of a hired car",
      },
      {
        file: "trustbridge-home",
        label: "Home",
        alt: "TrustBridge254 home page with search for homes and vehicles",
      },
    ],
  },
  {
    id: "stockpilot",
    name: "StockPilot",
    kind: "Inventory and point of sale for small businesses",
    status: "Live",
    role: "Scrum Master, QA and DevOps in a team of four",
    facts: [
      ["140+", "API endpoints"],
      ["500+", "automated tests"],
      ["4", "person team, which I led"],
    ],
    stack: "React, JavaScript, Flask, PostgreSQL, Vitest, Pytest",
    summary:
      "One installation serves many businesses. Each runs its till, stockroom and purchasing, takes M-Pesa payments and sees only its own data.",
    done: [
      "Led the team as Scrum Master on a platform with M-Pesa payments and 140+ API endpoints.",
      "Owned DevOps: a GitHub Actions pipeline for linting, migration checks and tests, with deployment to Render and Netlify.",
      "Owned quality assurance for 500+ automated tests, and contributed to the frontend and backend.",
    ],
    live: "https://stockpilotke254.netlify.app/",
    code: "https://github.com/David-Nyongesa/StockPilot",
    shots: [
      {
        file: "stockpilot-dashboard",
        label: "Dashboard",
        alt: "StockPilot dashboard with low stock, approvals and sales for the week",
      },
      {
        file: "stockpilot-till",
        label: "Till",
        alt: "StockPilot new sale screen with a basket and cash, M-Pesa or card payment",
      },
      {
        file: "stockpilot-insights",
        label: "Sales forecast",
        alt: "StockPilot insights page with a two-week sales forecast chart",
      },
    ],
  },
];

export const experience = [
  {
    when: "May – Dec 2026",
    title: "Software Engineering",
    org: "Moringa School",
    points: ["Certificate of Completion awarded 4 December 2026."],
  },
  {
    when: "Sep 2023 – Nov 2024",
    title: "Graphic Designer",
    org: "Benvin Solutions Limited",
    points: [
      "Designed logos, business cards, banners, posters and billboards, contributing to brand identity development.",
      "Integrated printing services into the design process.",
      "Worked with clients to make sure final products reflected their vision.",
    ],
  },
];

export const skills = {
  Languages: ["JavaScript", "Python", "SQL"],
  Frontend: ["React", "HTML5", "CSS3", "Tailwind CSS"],
  Backend: ["Flask", "Node.js", "REST APIs"],
  Databases: ["PostgreSQL", "MySQL"],
  Testing: ["Vitest", "Pytest"],
  "Tools and delivery": [
    "Git",
    "GitHub",
    "GitHub Actions",
    "Docker",
    "VS Code",
    "npm",
    "Postman",
    "Vercel",
    "Netlify",
    "Render",
    "Agile",
  ],
  Design: [
    "Adobe Illustrator",
    "Adobe Photoshop",
    "Canva",
    "Branding and identity",
    "Layout and typography",
  ],
};

export const certificates = [
  {
    img: "moringa",
    title: "Software Engineering",
    org: "Moringa School",
    when: "December 2026",
  },
  {
    img: "ibm",
    title: "Web Development Fundamentals",
    org: "IBM SkillsBuild",
    when: "June 2026",
    verify:
      "https://www.credly.com/badges/a8e9b3a6-5cdd-4c0c-bc03-da78a30d5281",
  },
  {
    img: "shangtao",
    title: "Corporate Branding and Graphic Design",
    org: "Shang Tao Media Arts College",
    when: "June 2023",
  },
  {
    img: "icdl",
    title: "ICDL Profile Certificate, Presentation",
    org: "ICDL Africa",
    when: "September 2022",
  },
];
