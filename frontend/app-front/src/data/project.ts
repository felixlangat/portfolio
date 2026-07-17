import type { Project, SkillCategory } from '../types';

export const projectsData: Project[] = [
  {
    id: 'Ts sound app',
    name: 'Ts sound app',
    description: 'A sound app with the best meme sounds ',
    techStack: ['Typescript', 'HTML', 'CSS'],
    liveUrl: 'https://felixlangat.github.io/TS-sound-App/',
    repoUrl: 'https://github.com/felixlangat/TS-sound-App',
    status: 'active',
  },
  {
    id: 'weather app',
    name: 'weatherApp',
    description: 'A weather app that shows the weather of any city in the world',
    techStack: ['Javascript', 'HTML', 'CSS'],
    liveUrl: 'https://felixlangat.github.io/weatherApp/',
    repoUrl: 'https://github.com/felixlangat/weatherApp',
    status: 'active',
  },
];

export const skillsData: SkillCategory[] = [
  {
    title: 'Frontend',
    skill: ['HTML', 'CSS', 'Javascript', 'Typescript', 'React'],
    systemLoad: 5,
  },
  {
    title: 'Backend',
    skill: ['Nodejs', 'Expressjs', 'MongoDB'],
    systemLoad: 4,
  },
  {
    title: 'DevOps',
    skill: ['Docker', 'Kubernetes', 'AWS'],
    systemLoad: 3,
  },
];