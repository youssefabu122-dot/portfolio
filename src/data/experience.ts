interface Role {
  title: string;
  company: string;
  /** Left out when there are no dates to show. */
  period?: string;
  context: string;
  work: string[];
}

/** Matches the CV in /public. Update both together. */
export const roles: Role[] = [
  {
    title: "Operations Specialist",
    company: "Paymob",
    period: "April 2026 – Present",
    context: "Payment service provider",
    work: [
      "Handle daily payment operations and merchant account requests",
      "Resolve transaction and operational issues with internal teams",
      "Keep operational data and records accurate",
    ],
  },
  {
    title: "Operations & POS Support Officer",
    company: "VaultsPay",
    period: "August 2025 – April 2026",
    context: "Payment service provider, Dubai, UAE",
    work: [
      "Supported more than 150 POS terminals, including their configuration and deployment",
      "Onboarded more than 100 merchants on backend platforms, MPGS and Zoho CRM",
      "Prepared VAT and transaction-fee reports, and maintained merchant and transaction data",
      "Worked with other teams to improve internal processes and resolve issues faster",
    ],
  },
];

export const transferableSkills = [
  "Problem-solving",
  "Technical support",
  "Teamwork",
  "Responsibility",
  "Attention to detail",
];

export const education = [
  {
    title: "Constructor University, Bremen, Germany",
    detail: "B.Sc. Computer Science, September 2025 – Present",
    note: "Second-year student, with a foundation in algorithms, data structures and problem-solving.",
  },
  {
    title: "Front-End Development Training",
    detail: "Six-month intensive course",
    note: "A practical course built around assignments and hands-on projects.",
  },
  {
    title: "UAE Golden Visa",
    detail: "Academic excellence",
    note: "Awarded in recognition of outstanding academic performance in high school.",
  },
];
