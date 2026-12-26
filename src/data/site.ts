/**
 * Personal details and links used across the site.
 * Anything set to null is shown as "coming soon" instead of a broken link.
 */
interface SiteConfig {
  name: string;
  role: string;
  headline: string;
  intro: string;
  availability: string;
  description: string;
  url: string | null;
  cv: string | null;
  links: {
    email: string | null;
    linkedin: string | null;
    github: string | null;
    freelance: string | null;
  };
}

export const site: SiteConfig = {
  name: "Youssef Abubakr",
  role: "Front-End Developer & Computer Science Student",
  headline: "Building modern web experiences with a strong foundation in computer science.",
  intro:
    "I started working in FinTech at 17. Today I study Computer Science at Constructor University in Germany and build web interfaces with React, Next.js and TypeScript.",
  availability:
    "Junior Frontend Developer (React, Next.js, TypeScript) based in Dubai. Open to remote roles worldwide and hybrid roles in the UAE. Available within two weeks.",
  description:
    "Portfolio of Youssef Abubakr, a front-end developer and Computer Science student at Constructor University. Projects built with React, Next.js, TypeScript and JavaScript.",

  // The address of the published site, for example "https://example.com".
  url: "https://youssefabu122-dot.github.io/portfolio",

  // A PDF in /public.
  cv: "Youssef_Abubakr_CV_Website.pdf",

  links: {
    email: "youssefabu122@gmail.com",
    linkedin: "https://www.linkedin.com/in/youssef-abubakr-04b2883b0/",
    github: "https://github.com/youssefabu122-dot",
    freelance: null, // Optional. Hidden until it is set.
  },
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
