export interface Skill {
  name: string;
  /** Where the skill was used or learned. Only list skills you can point to. */
  evidence: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-End Development",
    skills: [
      { name: "React", evidence: "FreshCart, Social" },
      { name: "Next.js", evidence: "FreshCart" },
      { name: "TypeScript", evidence: "FreshCart, Social" },
      { name: "JavaScript", evidence: "NutriPlan, QuizMaster, ContactHub" },
      { name: "HTML & CSS", evidence: "The UX Review, GameArena, Clarity" },
      { name: "Tailwind CSS", evidence: "FreshCart, this website" },
      { name: "Bootstrap", evidence: "ContactHub, GameArena, Clarity" },
      { name: "REST APIs", evidence: "FreshCart, Social, NutriPlan" },
      { name: "React Hook Form & Zod", evidence: "FreshCart, Social" },
      { name: "React Router", evidence: "Social" },
      { name: "NextAuth", evidence: "FreshCart" },
    ],
  },
  {
    title: "Programming & Computer Science",
    skills: [
      { name: "C & C++", evidence: "Computer Science studies" },
      { name: "Algorithms", evidence: "Constructor University" },
      { name: "Data structures", evidence: "Constructor University" },
      { name: "Problem-solving", evidence: "University and payments work" },
      { name: "Object-oriented code", evidence: "NutriPlan, QuizMaster" },
    ],
  },
  {
    title: "Development Tools",
    skills: [
      { name: "Git & GitHub", evidence: "FreshCart, Social, QuizMaster" },
      { name: "Vite", evidence: "Social, this website" },
      { name: "npm", evidence: "FreshCart, Social" },
      { name: "GitHub Pages", evidence: "QuizMaster" },
    ],
  },
  {
    title: "AI-Assisted Development",
    skills: [{ name: "Claude", evidence: "AI development assistant" }],
  },
];
