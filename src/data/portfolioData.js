// Personal Information
export const personalInfo = {
  name: 'Atiqullah Bashiri',
  profession: 'Web Developer',
  shortBio: 'Passionate web developer creating modern, responsive, and user-friendly web applications.',
  fullBio: 'I am a dedicated web developer with a strong foundation in computer science from Kabul Polytechnic University. My passion lies in creating elegant, efficient, and user-centric web solutions that make a difference.',
  location: 'Kabul, Afghanistan',
  email: 'atiqullahbashiri19@gmail.com',
  phone: '+93 700340144',
  github: 'https://github.com/Atiqullahbashiri',
  linkedin: 'https://www.linkedin.com/in/atiqullah-bashiri-186643298/',
  education: {
    university: 'Kabul Polytechnic University',
    faculty: 'Computer Science',
    department: 'Information Systems',
    period: '2020 - 2024',
    degree: 'Bachelor of Science'
  }
};

// Skills Data with Real Icons (using react-icons)
export const skillsData = {
  frontend: [
    { name: 'HTML5', level: 90, icon: 'SiHtml5', color: '#E34F26' },
    { name: 'CSS3', level: 85, icon: 'SiCss3', color: '#1572B6' },
    { name: 'JavaScript', level: 88, icon: 'SiJavascript', color: '#F7DF1E' },
    { name: 'TypeScript', level: 80, icon: 'SiTypescript', color: '#3178C6' },
    { name: 'React', level: 85, icon: 'FaReact', color: '#61DAFB' },
    { name: 'Tailwind CSS', level: 90, icon: 'SiTailwindcss', color: '#06B6D4' }
  ],
  backend: [
    { name: 'ASP.NET Core', level: 75, icon: 'SiDotnet', color: '#512BD4' },
    { name: 'C#', level: 78, icon: 'SiCsharp', color: '#239120' }
  ],
  databases: [
    { name: 'SQL Server', level: 80, icon: 'SiMicrosoftsqlserver', color: '#CC2927' },
    { name: 'MySQL', level: 75, icon: 'SiMysql', color: '#4479A1' }
  ],
  tools: [
    { name: 'Git', level: 85, icon: 'SiGit', color: '#F05032' },
    { name: 'GitHub', level: 85, icon: 'SiGithub', color: '#181717' },
    { name: 'Visual Studio', level: 80, icon: 'SiVisualstudio', color: '#5C2D91' },
    { name: 'VS Code', level: 90, icon: 'SiVisualstudiocode', color: '#007ACC' }
  ]
};

// Projects Data
export const projectsData = [
  {
    id: 1,
    name: 'Pharmacy Management System',
    description: 'A comprehensive pharmacy management system with inventory tracking, sales management, and reporting features.',
    technologies: ['React', 'ASP.NET Core', 'SQL Server', 'Tailwind CSS'],
    githubLink: 'https://github.com/atiqullahbashiri/pharmacy-system',
    liveDemo: 'https://pharmacy-system.demo.com',
    image: '/src/assets/images/pharmacy-system.jpg',
    category: 'fullstack'
  },
  {
    id: 2,
    name: 'Wholesale Management System',
    description: 'Enterprise-level wholesale management system for inventory, orders, and customer management.',
    technologies: ['JavaScript', 'ASP.NET Core', 'MySQL', 'Bootstrap'],
    githubLink: 'https://github.com/atiqullahbashiri/wholesale-system',
    liveDemo: 'https://wholesale-system.demo.com',
    image: '/src/assets/images/wholesale-system.jpg',
    category: 'fullstack'
  },
  {
    id: 3,
    name: 'Portfolio Website',
    description: 'Modern, responsive portfolio website showcasing web development skills and projects.',
    technologies: ['React', 'Tailwind CSS', 'Framer Motion'],
    githubLink: 'https://github.com/atiqullahbashiri/portfolio',
    liveDemo: 'https://atiqullahbashiri.dev',
    image: '/src/assets/images/portfolio-project.jpg',
    category: 'frontend'
  },
  {
    id: 4,
    name: 'Inventory Management System',
    description: 'Real-time inventory management system with barcode scanning and analytics dashboard.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    githubLink: 'https://github.com/atiqullahbashiri/inventory-system',
    liveDemo: 'https://inventory-system.demo.com',
    image: '/src/assets/images/inventory-system.jpg',
    category: 'fullstack'
  }
];

// Experience Data
export const experienceData = [
  {
    id: 1,
    title: 'Academic Projects Lead',
    company: 'Kabul Polytechnic University',
    period: '2023 - Present',
    description: 'Leading academic web development projects, mentoring junior developers, and managing project timelines.',
    achievements: [
      'Completed 5+ major academic projects',
      'Mentored 10+ students in web development',
      'Implemented modern development practices'
    ]
  },
  {
    id: 2,
    title: 'Freelance Web Developer',
    company: 'Self-employed',
    period: '2022 - Present',
    description: 'Developing custom websites and web applications for clients worldwide.',
    achievements: [
      'Delivered 15+ successful projects',
      'Maintained 100% client satisfaction',
      'Implemented responsive and accessible designs'
    ]
  },
  {
    id: 3,
    title: 'Personal Projects Developer',
    company: 'Independent',
    period: '2021 - Present',
    description: 'Creating innovative web applications and contributing to open-source projects.',
    achievements: [
      'Built 10+ personal projects',
      'Contributed to 5+ open-source repositories',
      'Published 20+ technical articles'
    ]
  }
];