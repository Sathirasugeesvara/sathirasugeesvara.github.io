const projects = [
  {
    title: 'CINERO’26',
    category: 'Web Application',
    summary:
      'A film competition website developed for CINERO’26, organized by J’Pura Voice at the University of Sri Jayewardenepura.',
    description:
      'A complete event platform for CINERO’26, an inter-school and inter-university short-film festival organized by J’Pura Voice at the University of Sri Jayewardenepura. Visitors can explore the festival, categories, awards, organizing team, key dates, and downloadable competition guidelines through a responsive website designed for desktop and mobile.\n\nTeams can register through a guided multi-step form, and registered teams can submit films with supporting details and files. The platform also includes event contact forms, photo uploads, an approved photo gallery with previews and downloads, and event announcements.\n\nAuthenticated crew members have dedicated dashboards to search school and university registrations and review, approve, reject, or remove submitted gallery photos. Behind the scenes, the React and TypeScript application uses Vercel serverless APIs and Google Apps Script integrations with Sheets and Drive for registration records, submissions, and media workflows. Large uploads support resumable transfer and recovery, while gallery images can be optimized in the browser using Web Workers and Canvas.',
    highlights: [
      'React + TypeScript',
      'Vercel serverless APIs',
      'Google Sheets & Drive',
      'Resumable uploads',
    ],
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'Web3Forms',
      'SweetAlert2',
      'Google Apps Script',
      'Vercel',
      'Custom Domain',
    ],
    image: '/images/Project6.webp',
    live: 'https://cinero26.live',
    github: 'https://github.com/KubiForge/Cinero-26.git',
  },
  {
    title: 'Beyond the Darkness',
    category: 'Web Application',
    summary:
      'A multilingual substance-use prevention and recovery-support platform built for the Leo Club of the University of Sri Jayewardenepura.',
    description:
      'Beyond the Darkness – අඳුරෙන් එළියට is a multilingual prevention, awareness, and recovery-support platform organized by the Leo Club of the University of Sri Jayewardenepura. It brings evidence-based information, confidential support pathways, and Sri Lankan service listings together in one responsive experience, available in Sinhala, English, and Tamil.\n\nVisitors can explore substance-specific educational guides, prevention resources, emergency information, quizzes, and downloadable materials. An anonymous self-assessment and a guided 10-step support wizard help users find relevant information and support options, with consent before generating a personalized pathway. The AI assistant provides multilingual, safety-guided responses grounded in approved information, with clear escalation guidance for urgent or crisis situations; it does not diagnose or prescribe.\n\nA map-based directory lets users find and filter support services by province, district, and care type, and make confidential referral requests with consent. The platform also includes administration tools for content and directory review, technical monitoring tools, donation workflows, and a legal and policy centre. Built with React, TypeScript, and Vite, it integrates a server-side Grok API through Google Apps Script, Google Sheets, and Google Drive, and is hosted on Vercel.',
    highlights: [
      'Sinhala, English & Tamil',
      '10-step support wizard',
      'Safety-guided AI assistant',
      'Sri Lankan support locator',
    ],
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Grok API',
      'Google Apps Script',
      'Google Sheets',
      'Leaflet',
      'OpenStreetMap',
      'Vercel',
    ],
    image: '/images/Project7.webp',
    live: 'https://andurenepita.vercel.app/',
    github: 'https://github.com/KubiForge/adurenepita.git',
  },
  {
    title: 'A/L & O/L Past Papers',
    category: 'Education Platform',
    summary:
      'A past-paper library for all A/L and O/L subjects in Sinhala, Tamil, and English, inspired by my own struggle to find exam papers.',
    description:
      'I built this site after struggling to find past papers while preparing for my A/L exams. It brings A/L and O/L past papers together for all subjects in Sinhala, Tamil, and English, making papers easier for students to browse and download.',
    highlights: [
      'A/L and O/L papers',
      'All subjects',
      'Sinhala, Tamil, and English',
      'Past-paper downloads',
      'Inspired by my own exam experience',
    ],
    tags: [],
    image: '/images/Project8.webp',
    live: null,
    github: null,
  },
  {
    title: 'Women’s Safety App',
    category: 'Mobile Application',
    summary:
      'An upcoming women’s safety app created for a competition with the Leo Club of the University of Sri Jayewardenepura.',
    description:
      'A mobile app concept focused on supporting women’s safety, created for a competition connected with the Leo Club of the University of Sri Jayewardenepura. More project details and visuals will be added soon.',
    highlights: ['Women’s safety', 'Competition project', 'Project details coming soon'],
    tags: [],
    image: '/images/Project9.webp',
    live: null,
    github: null,
  },
  {
    title: 'Xaro Clothing Store',
    category: 'Web Application',
    description:
      'A clothing e-commerce app that reads and writes product & stock data from Google Sheets in real time.',
    tags: ['React', 'Google Sheets API', 'JavaScript'],
    image: '/images/Project1.webp',
    live: 'https://sathirasugeesvara.github.io/xaro-clothing/',
    github: 'https://github.com/Sathirasugeesvara/xaro-clothing',
  },
  {
    title: 'Logistics Management System',
    category: 'Systems / C',
    description:
      'A C-based simulation of delivery operations — cities, vehicles and routes — with route-cost analysis and persistent file storage between runs.',
    tags: ['C', 'Data Structures', 'File I/O'],
    image: '/images/Project2.webp',
    live: null,
    github: 'https://github.com/Sathirasugeesvara/Logistic-Management-System',
  },
  {
    title: 'LankaGo AI',
    category: 'Web Application',
    description:
      'An AI-assisted Sri Lanka travel planner that generates itineraries from budget, destinations and trip length, with weather alerts and Google Maps integration.',
    tags: ['PHP', 'JavaScript', 'MySQL', 'AI/APIs'],
    image: '/images/Project3.webp',
    live: null,
    github: 'https://github.com/Sathirasugeesvara/LankaGoAI',
  },
  {
    title: 'Workly - Household Services Platform',
    category: 'Web Application',
    description:
      'A platform for connecting households with reliable service providers for various domestic needs.',
    tags: ['React', 'Java Spring Boot', 'MongoDB', 'OOP'],
    image: '/images/Project4.webp',
    live: 'https://workly-home.vercel.app/',
    github: 'https://github.com/Sathirasugeesvara/Workly',
  },
  {
    title: 'Pandora',
    category: 'Web Application',
    description:
      'A university community platform designed to connect students through games, events, invitations, leaderboards, and shared memories.',
    tags: ['React', 'Google Sheets API', 'JavaScript' ],
    image: '/images/Project5.webp',
    live: 'https://pandora-welcome-app.vercel.app/',
    github: 'https://github.com/Sathirasugeesvara/pandora-welcome-app.git',
  },
  
]

export default projects
