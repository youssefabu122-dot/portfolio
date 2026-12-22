export interface Project {
  id: string;
  name: string;
  summary: string;
  /** Short list of what the project does. Shown on the large cards only. */
  features?: string[];
  /** What I built, for projects that began from course starter files. */
  contribution?: string;
  technologies: string[];
  /** File name in /screenshots without the extension. */
  image: string;
  imageAlt: string;
  /** null shows "coming soon" instead of a link. */
  demo: string | null;
  source: string | null;
  /** "large" and "standard" are featured. "more" sits behind "View all projects". */
  tier: "large" | "standard" | "more";
}

/** Projects appear on the page in this order. To add one, see the README. */
export const projects: Project[] = [
  {
    id: "freshcart",
    name: "FreshCart",
    summary:
      "An online shop covering the full path from browsing to checkout, connected to a REST API.",
    features: [
      "Browse products by category or brand",
      "Cart and wishlist, with quantities you can update",
      "Cash and online payment, plus an order history",
      "Sign-up, login and password reset, with protected pages",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NextAuth", "React Hook Form", "Zod"],
    image: "freshcart-products",
    imageAlt: "FreshCart products page showing a grid of clothing with prices and add to cart buttons",
    demo: "https://freshcart-ecommerce-five.vercel.app/",
    source: "https://github.com/youssefabu122-dot/freshcart-ecommerce-react",
    tier: "large",
  },
  {
    id: "social",
    name: "Social",
    summary:
      "A social media app where members publish posts, join conversations and manage their profile.",
    features: [
      "Create, edit and delete posts and comments",
      "Photo uploads in posts",
      "Profile page with your own recent posts",
      "Validated forms and routes that require a login",
    ],
    technologies: ["React", "TypeScript", "Vite", "React Router", "Axios", "React Hook Form", "Zod"],
    image: "social",
    imageAlt: "Social home feed with a form for creating a post and a list of sample posts",
    demo: "https://social-media-app-chi-red.vercel.app/",
    source: "https://github.com/youssefabu122-dot/SocialProject",
    tier: "large",
  },
  {
    id: "nutriplan",
    name: "NutriPlan",
    summary:
      "A food planner for finding recipes, looking up products by name or barcode, and keeping a daily food log with a weekly summary.",
    contribution:
      "The page design came with the course. I wrote the JavaScript: API requests, search and filters, page navigation and the saved food log.",
    technologies: ["JavaScript", "REST API", "Local Storage"],
    image: "nutriplan",
    imageAlt: "NutriPlan recipes page showing a grid of dishes beside a navigation sidebar",
    demo: "https://youssefabu122-dot.github.io/nutriplan/",
    source: "https://github.com/youssefabu122-dot/nutriplan",
    tier: "standard",
  },
  {
    id: "quizmaster",
    name: "QuizMaster",
    summary:
      "A timed quiz with live questions, a choice of category and difficulty, keyboard answers and a saved leaderboard.",
    contribution:
      "The page design and a code outline came with the course. I wrote the quiz logic: questions, timer, scoring and high scores.",
    technologies: ["JavaScript", "Open Trivia DB API", "Local Storage"],
    image: "quizmaster",
    imageAlt: "QuizMaster question screen with a progress bar, countdown timer and four answers",
    demo: "https://youssefabu122-dot.github.io/quiz-app/",
    source: "https://github.com/youssefabu122-dot/quiz-app",
    tier: "standard",
  },
  {
    id: "contacthub",
    name: "ContactHub",
    summary:
      "A contact manager with search, groups, favourites and emergency contacts. Entries are validated and stay saved in the browser.",
    technologies: ["JavaScript", "Bootstrap", "SweetAlert2", "Local Storage"],
    image: "contacthub",
    imageAlt: "ContactHub dashboard with sample contacts, totals, favourites and emergency contacts",
    demo: "https://youssefabu122-dot.github.io/contacthub/",
    source: "https://github.com/youssefabu122-dot/contacthub",
    tier: "standard",
  },
  {
    id: "ux-review",
    name: "The UX Review",
    summary:
      "A blog page with a bold, high-contrast look. It uses CSS Grid and Flexbox, without a framework, and adapts from desktop to phone.",
    technologies: ["HTML", "CSS"],
    image: "ux-review",
    imageAlt: "The UX Review home page with large black, red and blue headline text on yellow",
    demo: "https://youssefabu122-dot.github.io/the-ux-review/",
    source: "https://github.com/youssefabu122-dot/the-ux-review",
    tier: "standard",
  },
  {
    id: "whats-for-dinner",
    name: "What’s For Dinner",
    summary:
      "Suggests a random recipe, with tabs for ingredients, instructions, nutrition and tips.",
    technologies: ["JavaScript", "Bootstrap", "CSS"],
    image: "whats-for-dinner",
    imageAlt: "What’s For Dinner showing a pizza recipe with its ingredients list",
    demo: "https://youssefabu122-dot.github.io/whats-for-dinner/",
    source: "https://github.com/youssefabu122-dot/whats-for-dinner",
    tier: "more",
  },
  {
    id: "gamearena",
    name: "GameArena",
    summary: "A landing page for an esports brand, covering its games, services and team.",
    technologies: ["HTML", "CSS", "Bootstrap"],
    image: "gamearena",
    imageAlt: "GameArena landing page with a gaming desk lit in purple and lime green buttons",
    demo: "https://youssefabu122-dot.github.io/gamearena/",
    source: "https://github.com/youssefabu122-dot/gamearena",
    tier: "more",
  },
  {
    id: "clarity",
    name: "Clarity",
    summary: "A digital agency website with tabbed content, a testimonial carousel and an FAQ.",
    technologies: ["HTML", "CSS", "Bootstrap"],
    image: "clarity",
    imageAlt: "Clarity landing page with an orange headline beside a photo of a desk with monitors",
    demo: "https://youssefabu122-dot.github.io/clarity-agency-website/",
    source: "https://github.com/youssefabu122-dot/clarity-agency-website",
    tier: "more",
  },
];
