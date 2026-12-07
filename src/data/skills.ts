export interface SkillItem {
  name: string;
  proficiency?: "Familiar" | "Intermediate" | "Proficient";
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: SkillItem[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Programming Languages",
    description:
      "Writing application logic and solving programming problems using multiple languages.",
    skills: [
      { name: "C#", proficiency: "Proficient" },
      { name: "Javascript", proficiency: "Proficient" },
      { name: "Java", proficiency: "Intermediate" },
      { name: "Python", proficiency: "Intermediate" },
      { name: "TypeScript", proficiency: "Intermediate" },
      { name: "SQL", proficiency: "Intermediate" },
    ],
  },
  {
    title: "Backend Development",
    description:
      "Building server-side applications, RESTful APIs, and backend services.",
    skills: [
      { name: "ASP.NET Core", proficiency: "Proficient" },
      { name: "Spring Boot", proficiency: "Intermediate" },
      { name: "Node.js", proficiency: "Proficient" },
      { name: "Express.js", proficiency: "Proficient" },
      { name: "FastAPI", proficiency: "Intermediate" },
      { name: "RESTful APIs", proficiency: "Proficient" },
    ],
  },
  {
    title: "Frontend Development",
    description:
      "Designing and developing responsive user interfaces and integrating frontend applications with backend services.",
    skills: [
      { name: "React", proficiency: "Intermediate" },
      { name: "Javascript", proficiency: "Proficient" },
      { name: "TypeScript", proficiency: "Proficient" },
      { name: "HTML5", proficiency: "Intermediate" },
      { name: "CSS3", proficiency: "Intermediate" },
      { name: "Figma", proficiency: "Intermediate" },
    ],
  },
  {
    title: "Database & Data Management",
    description:
      "Working with relational databases and backend data management platforms.",
    skills: [
      { name: "PostgreSQL", proficiency: "Intermediate" },
      { name: "MySQL" },
      { name: "Microsoft SQL Server" },
      { name: "Supabase", proficiency: "Intermediate" },
      { name: "SQL", proficiency: "Intermediate" },
      { name: "phpMyAdmin", proficiency: "Familiar" },
    ],
  },

  {
    title: "Version Control & Collaboration",
    description: "Tracking changes, managing repositories, and collaborating on code.",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
    ],
  },
  {
    title: "DevOps & Cloud Technologies",
    description:
      "Managing application containers, deployment workflows, and continuous integration and delivery.",
    skills: [
      { name: "Docker", proficiency: "Intermediate" },
      { name: "CI/CD", proficiency: "Intermediate" },
      { name: "GitHub Actions", proficiency: "Intermediate" },
      { name: "GitHub Container Registry", proficiency: "Intermediate" },
      { name: "Bash Scripting", proficiency: "Proficient" },
    ],
  },
  {
    title: "Testing & API Tools",
    description:
      "Testing backend APIs, validating endpoints, and ensuring software quality through automated tests.",
    skills: [
      { name: "Postman", proficiency: "Proficient" },
      { name: "Swagger / OpenAPI", proficiency: "Intermediate" },
      { name: "Vitest", proficiency: "Intermediate" },
      { name: "xUnit (.NET)", proficiency: "Familiar" },
    ],
  },
  {
    title: "AI-Assisted & Agentic Development Tools",
    description:
      "Leveraging modern AI assistants, agentic workflows, and context protocols for advanced software engineering.",
    skills: [
      { name: "Cline", proficiency: "Proficient" },
      { name: "Antigravity", proficiency: "Proficient" },
      { name: "Gemini Models", proficiency: "Proficient" },
      { name: "OpenAI Codex", proficiency: "Intermediate" },
      { name: "OmniRoute", proficiency: "Intermediate" },
      { name: "Model Context Protocol (MCP)", proficiency: "Intermediate" },
    ],
  },
];
