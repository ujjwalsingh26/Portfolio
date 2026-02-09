
import type { Skill, Project, Experience, Education } from './types';
import Forever from './Forever.png';
import Carrento from './Carrento.png'



export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const SKILLS: Skill[] = [
  { name: 'SQL', category: 'Languages', level: 90 },
  { name: 'Python', category: 'Languages', level: 85 },
  { name: 'C++', category: 'Languages', level: 80 },
  { name: 'JavaScript', category: 'Languages', level: 85 },
  { name: 'React.js', category: 'Technologies', level: 90 },
  { name: 'Node.js', category: 'Technologies', level: 75 },
  { name: 'Tailwind CSS', category: 'Technologies', level: 95 },
  { name: 'Azure AI', category: 'Tools', level: 70 },
  { name: 'Power BI', category: 'Tools', level: 80 },
  { name: 'Excel', category: 'Tools', level: 90 },
  { name: 'Data Structures', category: 'Core', level: 85 },
  { name: 'Machine Learning', category: 'Core', level: 75 },
];

export const PROJECTS: Project[] = [
  {
    id: 'carrento',
    title: 'CarRento',
    description: 'A full-stack car rental platform with seamless booking and real-time data handling.',
    problem: 'Traditional car rental processes are often slow and lack transparency in real-time availability.',
    outcome: 'Built a scalable MERN stack application with Clerk authentication and integrated OpenAI API for smart queries.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Clerk', 'Tailwind'],
    image: Carrento,
    github: 'https://github.com/ujjwalsingh26/carrento'
  },
  {
    id: 'bharat-bhraman',
    title: 'FOREVER',
    description: ' A full-stack E-Commerce application using React.js and Node.js, featuring a dynamic shoppings system with real-time availability updates.',
    problem: 'Travelers struggle to compare prices across multiple platforms during trip planning.',
    outcome: 'Created a unified interface that aggregates travel data, improving planning efficiency by 40%.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    image: Forever
  },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Web and Email Developer Intern',
    company: 'Hogarth Studios (WPP)',
    location: 'Gurugram',
    period: 'Jun 2025 – Aug 2025',
    points: [
      'Developed responsive email templates for global marketing campaigns using HTML, CSS, and Litmus.',
      'Collaborated with cross-functional teams to ensure brand consistency and optimized performance.',
    ]
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Psy-Care',
    location: 'Chennai',
    period: 'Feb 2025 – May 2025',
    points: [
      'Built a fully responsive mental health platform using React.js.',
      'Designed and integrated a custom chatbot interface to assist users in real-time.',
    ]
  }
];

export const EDUCATIONS: Education[] = [
  {
    degree: 'B.Tech in Electronics and Computer Engineering',
    institution: 'Vellore Institute of Technology',
    period: 'Sept 2022 – Current',
    score: 'GPA: 8.27/10'
  },
  {
    degree: 'High School',
    institution: 'Casterbridge School, Ballia',
    period: 'Completed 2022',
    score: 'X: 89.42% | XII: 84.20%'
  }
];
