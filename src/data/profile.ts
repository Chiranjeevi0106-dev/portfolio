// Everything personal lives here. Anything left as "" stays off the site.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const profile = {
  name: "SV Chiranjeevi",
  title: ["Full-Stack", "Developer"],
  cardLine: "Full-stack developer and computer science student in Bengaluru.",
  intro:
    "I build web apps with React, Next.js and Node.js. My major project is PhishGuard, a Python app that spots phishing links and explains why.",
  photo: "/images/portrait.jpg",
  email: "skv.chiranjeevi@gmail.com",
  github: "https://github.com/Chiranjeevi0106-dev",
  linkedin: "https://www.linkedin.com/in/sv-chiranjeevi-a97231291",
  phone: "+91 82172 67413",
  resume: "/SV-Chiranjeevi-Resume.pdf",
  site: host ? `https://${host}` : "http://localhost:3000",
};

export const stats = [
  { value: "6", label: ["Projects", "built"] },
  { value: "130+", label: ["Algorithm", "solutions"] },
  { value: "96%", label: ["PhishGuard", "accuracy"] },
];

export const timeline = [
  { place: "MediBuddy", role: "Front-End Developer Intern", when: "Sep 2026 - Present" },
  { place: "REVA University, Bengaluru", role: "B.Tech in Computer Science and Engineering", when: "Expected June 2027" },
];

const repo = `${profile.github}/leetcode-solutions`;
const topic = (name: string, count: number, folder: string) => ({
  name,
  count,
  href: `${repo}/tree/main/${encodeURIComponent(folder)}`,
});

export const practice = {
  repo,
  topics: [
    topic("Arrays", 27, "Arrays"),
    topic("Binary trees", 16, "BinaryTree"),
    topic("Graphs", 14, "Graphs"),
    topic("Linked lists", 12, "Linked Lists"),
    topic("Stacks and queues", 12, "Stacks & Queues"),
    topic("Strings", 11, "Strings"),
    topic("Recursion", 11, "Recursion and backtracking"),
    topic("Heaps", 8, "Heaps"),
  ],
};
