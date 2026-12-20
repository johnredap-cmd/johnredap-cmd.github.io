export const profile = {
  name: 'John Reda Milad',
  firstName: 'John',
  role: 'Backend Developer',
  headline: 'Building Backend Systems, One Project at a Time.',
  intro:
    "I'm John Reda Milad, an Information Systems student at Port Said University with a passion for software development and backend engineering.",
  location: 'Giza, Egypt',
  email: 'johnredap@gmail.com',
  github: 'https://github.com/johnredap-cmd',
  githubHandle: 'johnredap-cmd',
  linkedin: 'https://www.linkedin.com/in/johnreda13/',
  cv: '/John_Reda_Milad_CV.pdf',
  siteUrl: 'https://johnredap-cmd.github.io/',
} as const

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export const heroBadges = ['C++', 'PHP', 'C#', '.NET', 'SQL'] as const

export type SkillGroup = {
  id: string
  title: string
  note: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'worked',
    title: 'Worked with',
    note: 'Languages and databases I have built projects in.',
    items: ['C++', 'PHP', 'JavaScript', 'HTML', 'CSS', 'Python', 'MySQL', 'SQL'],
  },
  {
    id: 'learning',
    title: 'Currently learning',
    note: 'The .NET ecosystem and the design ideas behind larger systems.',
    items: [
      'C#',
      '.NET',
      'ASP.NET Core',
      'Entity Framework Core',
      'SQL Server',
      'REST APIs',
      'Software Architecture',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    note: 'What I use day to day.',
    items: ['Git', 'GitHub', 'Visual Studio', 'VS Code'],
  },
  {
    id: 'familiar',
    title: 'Familiar with',
    note: 'Concepts and tools I have used, without claiming depth.',
    items: ['Bootstrap', 'Object-Oriented Programming', 'Data Structures', 'Algorithms'],
  },
]

export type Project = {
  id: string
  title: string
  summary: string
  highlights: string[]
  stack: string[]
  repo: string | null
  demo: string | null
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'bank-management-system',
    title: 'Bank Management System',
    summary:
      'A console banking application in C++ with file-based persistence, authentication and role-based access control.',
    highlights: [
      'File-based persistence for clients, users and balances',
      'Username and password authentication with role-based permissions',
      'Client management to add, update, delete and search records',
      'Deposits, withdrawals and balance handling',
      'Object-oriented architecture with separated responsibilities',
    ],
    stack: ['C++', 'OOP'],
    repo: null,
    demo: null,
    featured: true,
  },
  {
    id: 'string-date-module',
    title: 'String and Date OOP Module',
    summary:
      'A reusable C++ library of String and Date classes built to practise encapsulation, constructors and static members.',
    highlights: [
      'String and Date classes written from scratch',
      'Encapsulation behind clear public interfaces',
      'Constructor and static-member patterns for shared behaviour',
      'Modular header-based design that other projects can reuse',
    ],
    stack: ['C++', 'OOP'],
    repo: null,
    demo: null,
  },
  {
    id: 'math-quiz-game',
    title: 'Math Quiz Game',
    summary:
      'An interactive console quiz where the player chooses the number of questions, the difficulty and the operation type.',
    highlights: [
      'Selectable difficulty levels and operation types',
      'Randomized question generation so each round differs',
      'Structures and enums model the quiz settings and questions',
      'Console flow that keeps the game readable and easy to extend',
    ],
    stack: ['C++'],
    repo: null,
    demo: null,
  },
  {
    id: 'php-employee-management',
    title: 'PHP Employee Management System',
    summary:
      'A PHP and MySQL application for managing employee and department records with full CRUD operations.',
    highlights: [
      'CRUD operations for employee and department records',
      'MySQL database connectivity and query handling',
      'Employee and department management in one interface',
      'Server-side validation before records are stored',
    ],
    stack: ['PHP', 'MySQL'],
    repo: null,
    demo: null,
  },
]

export type ExperienceItem = {
  id: string
  role: string
  org: string
  period: string
  kind: 'internship' | 'work' | 'volunteering'
}

export const experience: ExperienceItem[] = [
  {
    id: 'banque-misr',
    role: 'Summer Internship',
    org: 'Banque Misr',
    period: 'Sep 2026',
    kind: 'internship',
  },
  {
    id: 'egbank',
    role: 'Summer Internship',
    org: 'EGBANK',
    period: 'Aug 2026',
    kind: 'internship',
  },
  {
    id: 'cib',
    role: 'Summer Internship',
    org: 'CIB',
    period: 'Jul 2026',
    kind: 'internship',
  },
  {
    id: 'eye',
    role: 'Organizer',
    org: 'Ministry of Youth and Sports (EYE)',
    period: 'Jul 2025 - Present',
    kind: 'volunteering',
  },
  {
    id: 'dys',
    role: 'Public Relations',
    org: 'DYS',
    period: 'May 2025 - Jul 2025',
    kind: 'volunteering',
  },
  {
    id: 'security-ops',
    role: 'Security Operations Manager',
    org: '6 of October',
    period: 'Jul 2024 - Oct 2024',
    kind: 'work',
  },
]

export type Certification = {
  id: string
  title: string
  issuer: string
  period: string
}

export const certifications: Certification[] = [
  {
    id: 'nti',
    title: 'Full Stack Web Development using PHP',
    issuer: 'NTI - supported by ITIDA',
    period: 'Aug 2026 - Sep 2026',
  },
  {
    id: 'aspire',
    title: 'Aspire Leaders Program',
    issuer: 'Aspire Institute - Cohort 3',
    period: '2026',
  },
  {
    id: 'programming-advices',
    title: 'Software Engineering Intensive Track',
    issuer: 'Programming Advices',
    period: 'Completed',
  },
]

export const education = {
  degree: 'BSc Management Technology and Information Systems',
  school: 'Port Said University',
  period: 'Oct 2023 - Jul 2027 (expected)',
  gpa: '3.33 / 4.00',
  note: 'Information Systems student, currently in the final stretch of the degree.',
} as const

export const counts = {
  projects: projects.length,
  internships: experience.filter((item) => item.kind === 'internship').length,
  certifications: certifications.length,
} as const
