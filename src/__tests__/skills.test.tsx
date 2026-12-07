import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { Skills } from '../features/skills/Skills';
import { skillsData } from '../data/skills';
import { getToolLogo, toolVisuals } from '../data/toolLogos';

afterEach(cleanup);

it('starts compact, expands every unique tool, and omits proficiency ratings', () => {
  const { container } = render(<Skills />);
  const list = screen.getByRole('list', { name: 'All technologies and practices' });
  const uniqueNames = new Set(skillsData.flatMap(category => category.skills.map(skill => skill.name)));
  expect(within(list).getAllByRole('listitem')).toHaveLength(12);
  const expand = screen.getByRole('button', { name: 'Show all 36 tools' });
  expect(expand).toHaveAttribute('aria-expanded', 'false');
  expand.focus();
  fireEvent.click(expand);
  expect(expand).toHaveFocus();
  expect(expand).toHaveAttribute('aria-expanded', 'true');
  expect(within(list).getAllByRole('listitem')).toHaveLength(uniqueNames.size);
  expect(within(list).getAllByText('TypeScript')).toHaveLength(1);
  expect(within(list).getAllByText('SQL')).toHaveLength(1);
  expect(screen.getByRole('button', { name: 'All tools' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.queryByRole('group', { name: 'Star rating guide' })).not.toBeInTheDocument();
  expect(container.querySelector('.skill-rating')).toBeNull();
  const logos = Array.from(list.querySelectorAll<HTMLImageElement>('img.toolkit-brand-mark'));
  expect(logos.length).toBeGreaterThan(25);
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
  expect(within(frontendList).getAllByRole('listitem')).toHaveLength(4);
  expect(within(frontendList).getByText('TypeScript')).toBeInTheDocument();
  expect(within(frontendList).queryByText('Docker')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Languages' }));
  expect(within(screen.getByRole('list', { name: 'Programming Languages' })).getByText('TypeScript')).toBeInTheDocument();
  expect(within(screen.getByRole('list', { name: 'Programming Languages' })).getByText('SQL')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'All tools' }));
  expect(within(screen.getByRole('list', { name: 'All technologies and practices' })).getAllByText('TypeScript')).toHaveLength(1);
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
  const names = ['PostgreSQL', 'Supabase', 'SQL', 'phpMyAdmin'];
  expect(within(databaseList).getAllByRole('listitem')).toHaveLength(names.length);
  names.forEach(name => expect(within(databaseList).getByText(name)).toBeVisible());
  expect(databaseList.querySelectorAll('img.toolkit-brand-mark')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: 'Backend' }));
  const backendList = screen.getByRole('list', { name: 'Backend Development' });
  names.forEach(name => expect(within(backendList).queryByText(name)).not.toBeInTheDocument());

  fireEvent.click(screen.getByRole('button', { name: 'All tools' }));
  expect(screen.getByRole('list', { name: 'All technologies and practices' }).closest('.toolkit-board')).toBe(board);
  names.forEach(name => expect(screen.getAllByText(name)).toHaveLength(1));
});

it('renders real colored brand artwork without image requests or sticky error placeholders', () => {
  render(<Skills />);
  const reactTool = screen.getByText('React').closest('li');
  const reactLogo = reactTool?.querySelector<HTMLImageElement>('img.toolkit-brand-mark');
  expect(reactLogo).not.toBeNull();
  expect(decodeURIComponent(reactLogo!.src.split(',')[1])).toContain('fill="#61DAFB"');
  expect(reactLogo).toHaveAttribute('loading', 'eager');
  expect(reactTool?.querySelector('.toolkit-initials')).toBeNull();

  // A missing or renamed asset must fail this check instead of silently showing initials.
  Object.entries(toolVisuals).filter(([, visual]) => visual.logo).forEach(([name]) => {
    const source = getToolLogo(name);
    expect(source, name).toMatch(/^data:image\/svg\+xml;charset=utf-8,/);
    const svg = decodeURIComponent(source!.split(',')[1]);
    expect(svg, name).toMatch(/<svg\b/);
    expect(svg, name).toMatch(/<(path|circle|rect|polygon|use)\b/);
  });
});
