// Portfolio content. Update links here; the components read from these arrays.
// Set a link to null to hide it.

export const projects = [
  {
    title: 'Urban Transport Route Planner',
    category: 'Mobile',
    summary:
      'Cross-platform mobile application designed to help riders plan urban transit routes with real-time mapping and location-based navigation.',
    tech: ['Flutter', 'Dart', 'Firebase', 'Google Maps API'],
    github: null,
    live: null,
    note: 'University Project',
  },
  {
    title: 'Real-Time Power Supply Management Platform',
    category: 'Full-Stack / Web & Mobile',
    summary:
      'Full-stack system built to monitor and manage real-time power supply operations across web and mobile interfaces with REST APIs and NoSQL persistence.',
    tech: ['Ionic', 'Angular', 'Spring Boot', 'Java', 'MongoDB'],
    github: null,
    live: null,
    note: 'Client Production System',
  },
  {
    title: 'Microfinance Web & Mobile Platforms',
    category: 'Mobile & Front-End',
    summary:
      'Production web and mobile applications built for microfinance institutions to streamline client management, account workflows, and digital operations.',
    tech: ['Angular', 'Flutter', 'Android Kotlin', 'REST APIs', 'MySQL'],
    github: null,
    live: null,
    note: 'Client Production System',
  },
  {
    title: 'E-Commerce marketplace',
    category: 'Full-Stack',
    summary:
      'Online flea market for second hand goods with database indexing for faster search and automated backups.',
    tech: ['Prestashop', 'PHP', 'MySQL'],
    github: null,
    live: null,
    note: 'Client Production System',
  },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'I-Tech Sarl',
    dates: 'Apr 2023 – Sep 2024',
    highlights: [
      'Designed and built production web and mobile applications for microfinance institutions across the full software development lifecycle.',
      'Collaborated with stakeholders to translate operational requirements into reliable, user-friendly interfaces and backend API integrations.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Urgent2k',
    dates: 'Sep 2022 – Feb 2023',
    highlights: [
      'Managed end-to-end software creation, digital platforms, and technical product presentations.',
      'Delivered responsive web solutions and coordinated iterative feature updates.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    company: 'IT Nearshore Services',
    dates: 'Feb 2022 – Aug 2022',
    highlights: [
      'Built a real-time power supply management application using Ionic, Angular, Spring Boot, and MongoDB.',
      'Developed and integrated backend services with responsive client dashboards.',
    ],
  },
  {
    role: 'Mobile Software Developer',
    company: 'St. Jerome Catholic University',
    dates: 'Jan 2021 – Jul 2021',
    highlights: [
      'Designed and implemented an urban transport route planning app using Flutter, Firebase, and the Google Maps API.',
    ],
  },
  {
    role: 'Web Developer',
    company: 'Cobweb Group',
    dates: 'Dec 2020 – May 2021',
    highlights: [
      'Built and maintained an online flea market web platform using PrestaShop, phpMyAdmin, and LWS.',
    ],
  },
]

export const education = {
  degree: 'M.S. in Computer Science & Electronics (Software Engineering)',
  school: 'St. Jerome Catholic University',
  location: 'Douala, Cameroon',
  dates: 'Sep 2017 – Jul 2022',
}

// Contact details used by the Contact section and Footer. Swap in your own.
export const contactInfo = {
  email: 'yvannaayuk@yahoo.com',
  location: 'Houston, TX (Open to Remote)',
  availability: 'Open to Full-Stack & Cloud Engineering Roles',
  linkedin: 'https://www.linkedin.com/in/ayuk-yvanna-chelsea-04370b22b/',
  github: 'https://github.com/thatgirlyvy/',
  // Formspree form ID: the part after /f/ in your form's endpoint,
  // e.g. 'xyzabcde' for https://formspree.io/f/xyzabcde. Messages are emailed to you.
  formspreeId: 'xkjbkzeq',
}
