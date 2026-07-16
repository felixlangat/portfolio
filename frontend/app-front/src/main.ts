
import './styles/global.css'; // Import our global style layers
import { projectsData, skillsData } from './data/project.ts';
import type { Project, SkillCategory } from './types/index.ts';

/**
 * Creates the HTML structure for a single project instance card
 */
function createProjectCard(project: Project): string {
  // Build the tech badges list cleanly
  const techBadges = project.techStack
    .map(tech => `<span style="font-size: 0.75rem; background: #111827; border: 1px solid #1f2937; padding: 0.25rem 0.5rem; border-radius: 4px; color: var(--text-muted);">${tech}</span>`)
    .join(' ');

  // Conditional links rendering based on project availability
  const links = `
    <div style="margin-top: 1rem; display: flex; gap: 1rem; font-size: 0.85rem;">
      ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" style="color: var(--accent-neon); text-decoration: none; font-weight: 500;">Live Deployment ↗</a>` : ''}
      <a href="${project.repoUrl}" target="_blank" style="color: var(--text-muted); text-decoration: none;">Source Code ↗</a>
    </div>
  `;

  return `
    <div class="card-widget" style="position: relative;">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
        <h3 style="font-size: 1.15rem; font-weight: 600; letter-spacing: -0.02em;">${project.name}</h3>
        <span class="status-badge">${project.status}</span>
      </div>
      <p style="color: var(--text-muted); font-size: 0.9rem; line-height: 1.5; margin-bottom: 1rem;">${project.description}</p>
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
        ${techBadges}
      </div>
      ${links}
    </div>
  `;
}

/**
 * Creates the HTML layout for a single diagnostic skill segment
 */
function createSkillWidget(category: SkillCategory): string {
  const skillList = category.skill.join(' • ');

  return `
    <div class="card-widget">
      <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.5rem;">
        <span style="font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">${category.title}</span>
        <span style="color: var(--accent-neon); font-family: monospace;">LOAD: ${category.systemLoad}%</span>
      </div>
      <div style="width: 100%; height: 4px; background-color: #111827; border-radius: 2px; margin-bottom: 0.75rem; overflow: hidden;">
        <div style="width: ${category.systemLoad}%; height: 100%; background-color: var(--accent-neon);"></div>
      </div>
      <p style="color: var(--text-muted); font-size: 0.9rem;">${skillList}</p>
    </div>
  `;
}

/**
 * Main execution setup block running on load
 */
function initDashboard(): void {
  const projectsContainer = document.getElementById('projects-target');
  const skillsContainer = document.getElementById('skills-target');

  if (projectsContainer) {
    projectsContainer.innerHTML = projectsData.map(createProjectCard).join('');
  }

  if (skillsContainer) {
    skillsContainer.innerHTML = skillsData.map(createSkillWidget).join('');
  }
}

// Fire initialization when DOM content is safe
document.addEventListener('DOMContentLoaded', initDashboard);