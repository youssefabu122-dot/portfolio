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
    title: "Operations & POS Support Officer",
    company: "VaultsPay",
    period: "August 2025 – Present",
    context: "Payment service provider, Dubai, UAE",
    work: [
      "Support more than 150 POS terminals, including their configuration and deployment",
      "Onboard merchants on backend platforms, MPGS and Zoho CRM, with more than 100 so far",
      "Prepare VAT and transaction-fee reports, and maintain merchant and transaction data",
      "Work with other teams to improve internal processes and resolve issues faster",
    ],
  },
  {
    title: "Operations Specialist",
    company: "Paymob",
    context: "Payment service provider",
    work: [
      "Handled daily payment operations and merchant account requests",
      "Resolved transaction and operational issues with internal teams",
      "Kept operational data and records accurate",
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
    title: "Constructor University, Germany",
    detail: "B.Sc. Computer Science, September 2025 – Present",
    note: "First year completed, with a foundation in algorithms, data structures and problem-solving.",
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
