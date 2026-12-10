export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  technologies: string[];
  category: 'AI & Agents' | 'Automation' | 'Web Apps' | 'Startup';
  featured?: boolean;
  image: string;
  demoUrl?: string;
  githubUrl?: string;
  keyHighlights: string[];
}

export interface SkillItem {
  name: string;
  category: string;
  status: 'Mastering' | 'Actively Building' | 'Completed Coursework';
  description: string;
  iconName: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface JourneyMilestone {
  id: string;
  period: string;
  role: string;
  organization: string;
  description: string;
  skillsGained: string[];
  status: 'completed' | 'in-progress' | 'future';
  type: 'education' | 'project' | 'startup';
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  gradient: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
  username: string;
}
