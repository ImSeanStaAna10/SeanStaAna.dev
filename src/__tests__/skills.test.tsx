import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { Skills } from '../features/skills/Skills';
import { skillsData } from '../data/skills';
import { getToolLogo, toolVisuals } from '../data/toolLogos';

afterEach(cleanup);

it('starts compact, expands every unique tool, and omits proficiency ratings', () => {
  const { container } = render(<Skills />);
  const list = screen.getByRole('list', { name: 'All tools' });
  const uniqueNames = new Set(skillsData.flatMap(category => category.skills.map(skill => skill.name)).filter(name => toolVisuals[name]?.logo));
  expect(within(list).getAllByRole('listitem')).toHaveLength(12);
  const expand = screen.getByRole('button', { name: 'Show all 35 tools' });
  ['MySQL', 'SQL Server', 'Git', 'GitHub'].forEach(name => expect(within(list).getByText(name)).toBeVisible());
  expect(expand).toHaveAttribute('aria-expanded', 'false');
  expand.focus();
  fireEvent.click(expand);
  expect(expand).toHaveFocus();
  expect(expand).toHaveAttribute('aria-expanded', 'true');
  expect(within(list).getAllByRole('listitem')).toHaveLength(uniqueNames.size);
  expect(within(list).getAllByText('TypeScript')).toHaveLength(1);
  expect(within(list).queryByText('SQL')).not.toBeInTheDocument();
  expect(within(screen.getByRole('list', { name: 'Practices and concepts' })).getByText('SQL')).toBeVisible();
  expect(screen.getByRole('button', { name: 'All tools' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.queryByRole('group', { name: 'Star rating guide' })).not.toBeInTheDocument();
  expect(container.querySelector('.skill-rating')).toBeNull();
  const logos = Array.from(list.querySelectorAll<HTMLImageElement>('img.toolkit-brand-mark'));
  expect(logos.length).toBe(uniqueNames.size);
  within(list).getAllByRole('listitem').forEach(item => expect(item.querySelectorAll('img.toolkit-brand-mark')).toHaveLength(1));
  expect(logos.every(logo => logo.src.startsWith('data:image/svg+xml;') && logo.alt === '')).toBe(true);
  expect(list.querySelector('.toolkit-initials')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
  expect(within(list).getAllByRole('listitem')).toHaveLength(12);
});

it('filters categories while keeping shared tools and keyboard focus usable', () => {
  render(<Skills />);
  const frontend = screen.getByRole('button', { name: 'Frontend' });
  frontend.focus();
  fireEvent.click(frontend);
  expect(frontend).toHaveFocus();
  expect(frontend).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'All tools' })).toHaveAttribute('aria-pressed', 'false');
  const frontendList = screen.getByRole('list', { name: 'Frontend Development' });
  expect(within(frontendList).getAllByRole('listitem')).toHaveLength(6);
  expect(within(frontendList).getByText('TypeScript')).toBeInTheDocument();
  ['JavaScript', 'Figma'].forEach(name => {
    const tools = new Set(within(frontendList).getAllByText(name).map(label => label.closest('li')));
    expect(tools.size).toBe(1);
    const [tool] = tools;
    expect(tool?.querySelector('img.toolkit-brand-mark')).not.toBeNull();
  });
  expect(screen.queryByRole('button', { name: 'Practices' })).not.toBeInTheDocument();
  expect(within(frontendList).queryByText('Docker')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Languages' }));
  expect(within(screen.getByRole('list', { name: 'Programming Languages' })).getByText('TypeScript')).toBeInTheDocument();
  expect(within(screen.getByRole('list', { name: 'Programming Languages' })).queryByText('SQL')).not.toBeInTheDocument();
  expect(within(screen.getByRole('list', { name: 'Practices and concepts' })).getByText('SQL')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'All tools' }));
  expect(within(screen.getByRole('list', { name: 'All tools' })).getAllByText('TypeScript')).toHaveLength(1);
  ['JavaScript', 'Figma'].forEach(name => {
    const tools = new Set(within(screen.getByRole('list', { name: 'All tools' })).getAllByText(name).map(label => label.closest('li')));
    expect(tools.size).toBe(1);
  });
});

it('filters database tools inside the same card and includes them once in All tools', () => {
  const { container } = render(<Skills />);
  const board = container.querySelector('.toolkit-board');
  const databaseButton = screen.getByRole('button', { name: 'Databases' });
  databaseButton.focus();
  fireEvent.click(databaseButton);
  expect(databaseButton).toHaveFocus();
  expect(databaseButton).toHaveAttribute('aria-pressed', 'true');
  const databaseList = screen.getByRole('list', { name: 'Database & Data Management' });
  expect(databaseList.closest('.toolkit-board')).toBe(board);
  expect(container.querySelectorAll('.toolkit-board')).toHaveLength(1);
  expect(screen.queryByRole('region', { name: 'Databases & data tools' })).not.toBeInTheDocument();
  const names = ['PostgreSQL', 'MySQL', 'SQL Server', 'Supabase', 'phpMyAdmin'];
  expect(within(databaseList).getAllByRole('listitem')).toHaveLength(names.length);
  names.forEach(name => expect(within(databaseList).getByText(name)).toBeVisible());
  expect(databaseList.querySelectorAll('img.toolkit-brand-mark')).toHaveLength(names.length);
  expect(within(databaseList).queryByText('SQL')).not.toBeInTheDocument();
  expect(within(screen.getByRole('list', { name: 'Practices and concepts' })).getAllByRole('listitem')).toHaveLength(1);
  expect(within(screen.getByRole('list', { name: 'Practices and concepts' })).getByText('SQL')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Backend' }));
  const backendList = screen.getByRole('list', { name: 'Backend Development' });
  names.forEach(name => expect(within(backendList).queryByText(name)).not.toBeInTheDocument());

  fireEvent.click(screen.getByRole('button', { name: 'All tools' }));
  expect(screen.getByRole('list', { name: 'All tools' }).closest('.toolkit-board')).toBe(board);
  names.forEach(name => expect(screen.getAllByText(name)).toHaveLength(1));
});

it('groups Git and GitHub under version control inside the shared card', () => {
  const { container } = render(<Skills />);
  const button = screen.getByRole('button', { name: 'Version control' });
  button.focus();
  fireEvent.click(button);
  expect(button).toHaveFocus();
  expect(button).toHaveAttribute('aria-pressed', 'true');
  const list = screen.getByRole('list', { name: 'Version Control & Collaboration' });
  expect(list.closest('.toolkit-board')).toBe(container.querySelector('.toolkit-board'));
  expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  ['Git', 'GitHub'].forEach(name => expect(within(list).getByText(name).closest('li')?.querySelector('img.toolkit-brand-mark')).not.toBeNull());
  expect(screen.queryByRole('group', { name: 'Related practices and concepts' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'All tools' }));
  const all = screen.getByRole('list', { name: 'All tools' });
  ['Git', 'GitHub', 'GitHub Registry'].forEach(name => expect(within(all).getAllByText(name)).toHaveLength(1));
});

it('renders real colored brand artwork without image requests or sticky error placeholders', () => {
  render(<Skills />);
  const reactTool = screen.getByText('React').closest('li');
  const reactLogo = reactTool?.querySelector<HTMLImageElement>('img.toolkit-brand-mark');
  expect(reactLogo).not.toBeNull();
  expect(decodeURIComponent(reactLogo!.src.split(',')[1])).toContain('fill="#61DAFB"');
  expect(reactLogo).toHaveAttribute('loading', 'eager');
  expect(reactTool?.querySelector('.toolkit-initials')).toBeNull();

  // Every declared tool needs real artwork; filtering must never silently hide a missing logo.
  const names = new Set(skillsData.flatMap(category => category.skills.map(skill => skill.name)));
  names.forEach(name => {
    if (toolVisuals[name]?.kind === 'practice') {
      expect(getToolLogo(name)).toBeUndefined();
      return;
    }
    const source = getToolLogo(name);
    expect(source, name).toMatch(/^data:image\/svg\+xml;charset=utf-8,/);
    const svg = decodeURIComponent(source!.split(',')[1]);
    expect(svg, name).toMatch(/<svg\b/);
    expect(svg, name).toMatch(/<(path|circle|rect|polygon|use)\b/);
    const parsed = new DOMParser().parseFromString(svg, 'image/svg+xml');
    expect(parsed.querySelector('parsererror'), name).toBeNull();
  });
});
