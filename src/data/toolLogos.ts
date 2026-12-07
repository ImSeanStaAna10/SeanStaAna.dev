export interface ToolVisual {
  logo?: string;
  label?: string;
  kind?: 'practice';
}

// Local brand assets retain their original artwork. See src/assets/stack/ATTRIBUTION.md.
// Import the SVG artwork at build time so logos don't depend on public-path requests.
const bundledLogos = import.meta.glob<string>('../assets/stack/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

// Each image keeps its own SVG namespace (including gradients) and needs no file request.
const logoSources = Object.fromEntries(Object.entries(bundledLogos).map(([path, svg]) => [
  path,
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
]));

export function getToolLogo(name: string): string | undefined {
  const logo = toolVisuals[name]?.logo;
  return logo ? logoSources[`../assets/stack/${logo}.svg`] : undefined;
}

export const toolVisuals: Record<string, ToolVisual> = {
  'C#': { logo: 'csharp' },
  Javascript: { logo: 'javascript', label: 'JavaScript' },
  Java: { logo: 'java' },
  Python: { logo: 'python' },
  TypeScript: { logo: 'typescript' },
  SQL: { kind: 'practice' },
  'ASP.NET Core': { logo: 'dotnet' },
  'Spring Boot': { logo: 'spring' },
  'Node.js': { logo: 'nodejs' },
  'Express.js': { logo: 'express' },
  FastAPI: { logo: 'fastapi' },
  'RESTful APIs': { label: 'REST APIs', kind: 'practice' },
  React: { logo: 'react' },
  HTML5: { logo: 'html5' },
  CSS3: { logo: 'css3' },
  PostgreSQL: { logo: 'postgresql' },
  MySQL: { logo: 'mysql' },
  'Microsoft SQL Server': { logo: 'mssql', label: 'SQL Server' },
  Supabase: { logo: 'supabase' },
  phpMyAdmin: { logo: 'phpmyadmin' },
  Docker: { logo: 'docker' },
  'CI/CD': { kind: 'practice' },
  Git: { logo: 'git' },
  GitHub: { logo: 'github' },
  'GitHub Actions': { logo: 'github-actions' },
  'GitHub Container Registry': { logo: 'github', label: 'GitHub Registry' },
  'Bash Scripting': { logo: 'bash', label: 'Bash' },
  Postman: { logo: 'postman' },
  'Swagger / OpenAPI': { logo: 'swagger', label: 'Swagger' },
  Vitest: { logo: 'vitest' },
  'xUnit (.NET)': { logo: 'xunit', label: 'xUnit' },
  Cline: { logo: 'cline' },
  Antigravity: { logo: 'antigravity' },
  'Gemini Models': { logo: 'gemini', label: 'Gemini' },
  'OpenAI Codex': { logo: 'codex', label: 'Codex' },
  OmniRoute: { logo: 'omniroute' },
  'Model Context Protocol (MCP)': { logo: 'mcp', label: 'MCP' },
  Figma: { logo: 'figma' },
};

export const skillCategoryLabels: Record<string, string> = {
  'Programming Languages': 'Languages',
  'Backend Development': 'Backend',
  'Frontend Development': 'Frontend',
  'Database & Data Management': 'Databases',
  'Version Control & Collaboration': 'Version control',
  'DevOps & Cloud Technologies': 'DevOps',
  'Testing & API Tools': 'Testing',
  'AI-Assisted & Agentic Development Tools': 'AI tools',
};
