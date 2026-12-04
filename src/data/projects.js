import previews from '../assets/images/projects/project-previews.png';
import portfolio from '../assets/images/projects/portfolio.png';

const projects = [
  {
    id: '01',
    title: 'ModelLab',
    category: 'AI & SCIENTIFIC COMPUTING',
    tagline: 'Experiment. Analyze. Discover.',

    description:
      'Built an end-to-end workflow for uploading CSV datasets, inspecting previews and missing values, selecting target columns and running supervised machine learning experiments.',

    technologies: [
      'Python',
      'FastAPI',
      'scikit-learn',
      'pandas',
      'NumPy',
      'React',
      'JavaScript',
      'MongoDB Atlas',
      'PyMongo',
      'Recharts',
    ],

    image: previews,
    position: '0% 50%',
    composite: true,

    github: 'https://github.com/Akshitpal95/ModelLab-AI-Experimentation-Platform',
    demo: '',
  },

  {
    id: '02',
    title: 'Kalakriti',
    category: 'AI-ASSISTED WEB DEVELOPMENT',
    tagline: 'Preserving heritage through technology.',

    description:
      'Built a bilingual artisan marketplace with voice-assisted product cataloguing, editable product-listing drafts, fair-price estimates and optional AI-assisted listing generation.',

    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
    ],

    image: previews,
    position: '50% 50%',
    composite: true,

    github: 'https://github.com/Akshitpal95/Kalakriti-React-TypeScript-Vite-Tailwind-CSS',
    demo: '',
  },

  {
    id: '03',
    title: 'Noteit',
    category: 'FULL-STACK DEVELOPMENT',
    tagline: 'Your thoughts, beautifully organized.',

    description:
      'Developed a full-stack notes management application supporting CRUD operations, integrating a React frontend with REST APIs built using Express.js, MongoDB and Mongoose.',

    technologies: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
    ],

    image: previews,
    position: '100% 50%',
    previewSize: '343% 100%',
    composite: true,

    github: 'https://github.com/Akshitpal95/Noteit-CRUD-Node.js-Express-Mongodb-React-',
    demo: '',
  },

  {
    id: '04',
    title: 'Personal Portfolio',
    category: 'CREATIVE DEVELOPMENT',
    tagline: 'A little code. A little creativity.',

    description:
      'An interactive editorial-style portfolio built with React, featuring smooth animations, responsive layouts and immersive project presentations.',

    technologies: [
      'React',
      'Vite',
      'Motion',
      'CSS',
    ],

    image: portfolio,
    position: 'center',
    composite: false,

    github: 'https://github.com/Akshitpal95/Akshit',
    demo: '',
  },
];

export default projects;