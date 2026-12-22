export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  note?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  platform: string;
  credentialId?: string;
  credentialUrl: string;
}

export const PROFILE = {
  name: 'Isha Chib',
  initials: 'IC',
  title: 'Aspiring Software Engineer | React.js Developer | Full Stack Developer',
  location: 'Pune Division, Maharashtra, India',
  shortLocation: 'Pune, Maharashtra, India',
  email: 'ishachib641@gmail.com',
  githubUrl: 'https://github.com/ishachib',
  linkedinUrl: 'https://www.linkedin.com/in/isha-chib-864955379/',
  resumeUrl: '/Isha_Chib_Resume.pdf',
  heroHeading: "Hi, I'm Isha Chib.",
  heroSubheadline: 'Building digital experiences through code, creativity and innovation.',
  heroDescription:
    "I'm an aspiring Software Engineer passionate about developing modern web applications, exploring new technologies, and transforming ideas into functional digital experiences.",
  summary:
    'Currently pursuing her studies and building a strong foundation in Software Engineering with skills in React.js, JavaScript, Full Stack Development, MySQL, and PostgreSQL. Passionate about creating responsive, user-friendly, and scalable web applications while continuously learning modern technologies and improving problem-solving abilities.',
} as const;

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'se',
    title: 'Software Engineering',
    description: 'Building a strong foundation in structured problem-solving, clean code, and modern web architecture.',
    icon: 'Code2',
  },
  {
    id: 'react',
    title: 'React.js & JavaScript',
    description: 'Crafting modular, interactive, and component-driven user interfaces with React.js and modern JavaScript.',
    icon: 'Layers',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    description: 'Connecting intuitive frontends with reliable backend logic and structured APIs.',
    icon: 'Server',
  },
  {
    id: 'db',
    title: 'Database Management',
    description: 'Designing and querying relational schemas using MySQL and PostgreSQL.',
    icon: 'Database',
  },
  {
    id: 'uiux',
    title: 'UI/UX & Responsive Design',
    description: 'Focusing on accessibility, clean typography, and seamless experiences across all screen sizes.',
    icon: 'Sparkles',
  },
  {
    id: 'learning',
    title: 'Continuous Learning',
    description: 'Actively exploring emerging tools, AI workflows, and sharpening algorithmic thinking.',
    icon: 'TrendingUp',
  },
] as const;

export type SkillIconKey =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'react'
  | 'mysql'
  | 'postgresql'
  | 'fullstack'
  | 'ai'
  | 'uiux'
  | 'data';

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    icon: SkillIconKey;
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Building responsive, interactive interfaces',
    skills: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    subtitle: 'Data modeling & full-stack foundations',
    skills: [
      { name: 'MySQL', icon: 'mysql' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'Full Stack Development', icon: 'fullstack' },
    ],
  },
  {
    id: 'interests',
    title: 'Other Interests',
    subtitle: 'Exploring adjacent disciplines',
    skills: [
      { name: 'Artificial Intelligence', icon: 'ai' },
      { name: 'UI/UX Design', icon: 'uiux' },
      { name: 'Data Analysis', icon: 'data' },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: "Chanakya Education Society's Indira College of Commerce & Science",
    location: 'Pune, Maharashtra',
    period: '2025 to Present',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Education',
    institution: 'Bharatiya Shiksha Kender Higher Secondary School',
    location: 'Jammu',
    period: 'May 2024 to March 2025',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'isro-bah',
    title: 'ISRO BAH',
    platform: 'Hack2Skill',
    credentialId: '2026H2S06BAH-P29700',
    credentialUrl: 'https://certificate.hack2skill.com/verify/2026H2S06BAH-P29700',
  },
  {
    id: 'fullstack-bootcamp',
    title: 'Full-Stack Web Development Bootcamp',
    platform: 'Udemy',
    credentialId: 'UC-64d94415-7beb-439c-97a9-1a0c85bbe7cc',
    credentialUrl: 'https://www.udemy.com/certificate/UC-64d94415-7beb-439c-97a9-1a0c85bbe7cc/',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;
