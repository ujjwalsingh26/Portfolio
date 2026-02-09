


export interface Skill {
  name: string;
  category: 'Languages' | 'Technologies' | 'Tools' | 'Core';
  level: number; // 0-100
}

export interface Project {
  id: string;
  title: string;
  description: string;
  problem: string;
  outcome: string;
  tech: string[];
  link?: string;
  github?: string;
  image: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  points: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  score: string;
}
