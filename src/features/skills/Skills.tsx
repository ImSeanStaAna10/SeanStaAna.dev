import { useState } from 'react';
import { CodeXml, Minus, Plus } from 'lucide-react';
import { AnimatedIcon } from '../../components/AnimatedIcon';
import { skillsData } from '../../data/skills';
import { getToolLogo, skillCategoryLabels, toolVisuals } from '../../data/toolLogos';
import './skills.css';

const toolsByName = new Map(skillsData.flatMap(category => category.skills).map(skill => [skill.name, skill]));
const coreToolNames = ['C#', 'Javascript', 'TypeScript', 'React', 'ASP.NET Core', 'Node.js', 'PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'Git', 'GitHub', 'Docker'];
const coreTools = coreToolNames.flatMap(name => {
  const tool = toolsByName.get(name);
  return tool ? [tool] : [];
});
const allTools = [...coreTools, ...[...toolsByName.values()].filter(tool => toolVisuals[tool.name]?.logo && !coreToolNames.includes(tool.name))];

function ToolLogo({ name }: { name: string }) {
  const logo = getToolLogo(name);
  return (
    <span className="toolkit-logo" aria-hidden="true">
      <img className="toolkit-brand-mark" src={logo} alt="" width={34} height={34} loading="eager" decoding="async" />
    </span>
  );
}

function ToolItem({ name }: { name: string }) {
  const label = toolVisuals[name]?.label ?? name;

  return (
    <li className="toolkit-item">
      <ToolLogo name={name} />
      <span className="toolkit-name" title={label !== name ? name : undefined}>
        <span aria-hidden={label !== name ? true : undefined}>{label}</span>
        {label !== name && <span className="sr-only">{name === 'Javascript' ? 'JavaScript' : name}</span>}
      </span>
    </li>
  );
}

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const selectedItems = selectedCategory === null ? [...toolsByName.values()] : skillsData.find(category => category.title === selectedCategory)?.skills ?? [];
  const visibleTools = selectedCategory === null ? (expanded ? allTools : coreTools) : selectedItems.filter(tool => toolVisuals[tool.name]?.logo);
  const relatedPractices = selectedItems.filter(tool => toolVisuals[tool.name]?.kind === 'practice');

  return (
    <section id="skills" className="section site-container toolkit-section" aria-labelledby="skills-heading">
      <div className="section-heading toolkit-heading">
        <div>
          <p className="eyebrow"><AnimatedIcon icon={CodeXml} />THE TOOLKIT</p>
          <h2 id="skills-heading">The tools behind<br /><span>the things I build.</span></h2>
        </div>
        <p>A mix of languages, frameworks, and everyday tools I use to turn ideas into working software.</p>
      </div>
      <div className="toolkit-board">
        <div className="toolkit-toolbar">
          <div className="toolkit-filters" role="group" aria-label="Filter technologies">
            <button type="button" className="toolkit-filter" aria-pressed={selectedCategory === null} aria-controls="toolkit-results" onClick={() => { setSelectedCategory(null); setExpanded(true); }}>All tools</button>
            {skillsData.map(category => (
              <button type="button" className="toolkit-filter" key={category.title} aria-pressed={selectedCategory === category.title} aria-controls="toolkit-results" onClick={() => setSelectedCategory(category.title)}>{skillCategoryLabels[category.title] ?? category.title}</button>
            ))}
          </div>
          <p className="toolkit-count" role="status" aria-live="polite" aria-atomic="true">{selectedCategory === null ? `${visibleTools.length} of ${allTools.length} tools` : `${visibleTools.length} in ${skillCategoryLabels[selectedCategory] ?? selectedCategory}`}</p>
        </div>
        <div id="toolkit-results">
          <ul id="toolkit-list" className="toolkit-grid" aria-label={selectedCategory ?? 'All tools'}>
            {visibleTools.map(tool => <ToolItem key={tool.name} name={tool.name} />)}
          </ul>
          {relatedPractices.length > 0 && <div className="toolkit-practices" role="group" aria-label="Related practices and concepts">
            <span>Also work with</span>
            <ul aria-label="Practices and concepts">{relatedPractices.map(practice => <li key={practice.name}>{toolVisuals[practice.name]?.label ?? practice.name}</li>)}</ul>
          </div>}
        </div>
        {selectedCategory === null && <div className="toolkit-expand-row"><button type="button" className="toolkit-expand" aria-expanded={expanded} aria-controls="toolkit-results" onClick={() => setExpanded(value => !value)}>{expanded ? <Minus size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}{expanded ? 'Show less' : `Show all ${allTools.length} tools`}</button></div>}
      </div>
    </section>
  );
}
