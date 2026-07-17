export interface Project {
    id: string;
    name: string;
    description: string;
    techStack: string[];
    liveUrl: string;
    repoUrl: string;
    // to know the status of the project, whether it is active, beta or completed
    status: 'active' | 'beta' | 'completed';
}

// interface for skills in the project
export interface SkillCategory {
    title: string;
    skill: string[];
    systemLoad: number; // to know the load of the skill in the project, whether it is high, medium or low
}