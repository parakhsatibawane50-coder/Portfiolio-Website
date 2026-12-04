// All site content lives here. Edit this file to update the portfolio.
// Every value below is sample content: replace it with your own details.

export const profile = {
  name: "Your Name",
  role: "Front-end developer",
  intro:
    "I build fast, accessible web interfaces with React. Here are some of the things I have made.",
  email: "you@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
  resumeFile: "resume.pdf",
};

export const about = {
  paragraphs: [
    "I am a front-end developer who enjoys making interfaces that feel quick and are easy to use. Most of my work is in React, and I pay close attention to the parts people notice first: loading states, navigation, forms, and error messages.",
    "I started by building small tools for myself. Later I worked on products that other people depend on, which taught me to test on real devices, read bug reports carefully, and write components a teammate can understand months later.",
  ],
  facts: [
    { label: "Based in", value: "City, Country" },
    { label: "Focus", value: "React, accessibility, performance" },
    { label: "Availability", value: "Open to full-time and freelance work" },
  ],
};

export const projects = [
  {
    id: "route-planner",
    title: "Route Planner",
    year: "2025",
    summary:
      "A map-based planner that turns a list of stops into a walking route, with keyboard-friendly reordering.",
    details:
      "Built with React and a mapping library. The stop list supports drag and drop, and a keyboard alternative for every mouse action. Route calculations run in a web worker, so the page stays responsive on long routes.",
    stack: ["React", "Leaflet", "Web Workers"],
    image: {
      src: "images/route-planner.svg",
      alt: "Abstract street map with a dotted route between five stops",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/route-planner",
  },
  {
    id: "budget-tracker",
    title: "Budget Tracker",
    year: "2024",
    summary:
      "A personal finance dashboard with monthly summaries, category limits, and CSV import.",
    details:
      "Summaries are calculated from transactions stored in local state. Charts are lazy loaded so the dashboard opens quickly, and the import step shows row-level errors instead of failing the whole file.",
    stack: ["React", "Chart.js", "Context API"],
    image: {
      src: "images/budget-tracker.svg",
      alt: "Bar chart with one highlighted month",
    },
    repoUrl: "https://github.com/your-username/budget-tracker",
  },
  {
    id: "recipe-notebook",
    title: "Recipe Notebook",
    year: "2024",
    summary:
      "A recipe app that scales ingredient amounts and keeps notes available offline.",
    details:
      "Recipes are saved in IndexedDB and cached by a service worker, so they open without a connection. Ingredient amounts scale as the number of servings changes, with fractions rounded to kitchen measures.",
    stack: ["React", "IndexedDB", "Service worker"],
    image: {
      src: "images/recipe-notebook.svg",
      alt: "Ruled notebook page with a margin line and text lines",
    },
    repoUrl: "https://github.com/your-username/recipe-notebook",
  },
  {
    id: "weather-dashboard",
    title: "Weather Dashboard",
    year: "2023",
    summary:
      "A forecast view with hourly charts, saved locations, and an accessible unit switch.",
    details:
      "The app fetches forecasts from a public weather API and caches the last response. The unit switch is a labelled radio group, and the hourly chart includes a text table for screen reader users.",
    stack: ["React", "Open-Meteo API", "CSS Modules"],
    image: {
      src: "images/weather-dashboard.svg",
      alt: "Dark panel with a sun arc above a simple temperature line",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com/your-username/weather-dashboard",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React, including hooks, context, and lazy loading",
      "JavaScript (ES2022 and later)",
      "Semantic HTML and accessible markup",
      "CSS layout with Flexbox and Grid",
    ],
  },
  {
    title: "Quality",
    items: [
      "Responsive design across phones, tablets, and desktops",
      "Accessibility audits and keyboard testing",
      "Testing with Vitest and React Testing Library",
      "Performance audits with Lighthouse",
    ],
  },
  {
    title: "Tooling",
    items: [
      "Vite and npm",
      "Git and GitHub",
      "GitHub Actions for automated deployment",
    ],
  },
  {
    title: "Working style",
    items: [
      "Code review and written documentation",
      "Turning design files into components with designers",
    ],
  },
];

export const resume = {
  summary:
    "Front-end developer with experience shipping React applications, from internal tools to customer-facing products.",
  experience: [
    {
      period: "2024 to present",
      title: "Front-end developer",
      organization: "Company name",
      summary:
        "Build and maintain React interfaces for a customer-facing product. Run accessibility reviews and work with designers on shared components.",
    },
    {
      period: "2022 to 2024",
      title: "Junior developer",
      organization: "Company name",
      summary:
        "Built reusable form components and helped move a legacy codebase to function components and hooks.",
    },
  ],
  education: [
    {
      period: "2020 to 2024",
      title: "B.Tech in Computer Science",
      organization: "University name",
      summary: "Coursework in data structures, web development, and databases.",
    },
  ],
};
