export const siteMeta = {
  name: 'Ankit Siwach',
  role: 'AI/ML & Generative AI Engineer',
  location: 'Bengaluru, Karnataka, India',
  email: 'ankitsiwach3011@gmail.com',
  phone: '+91 7206679930',
  phoneHref: 'tel:+917206679930',
  linkedin: 'https://www.linkedin.com/in/itz-ankit-siwach/',
  github: 'https://github.com/Itz-Ankit-Siwach',
  resume: '/assets/resume.pdf',
  avatar: '/assets/profile-pic.jpeg',
};

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const heroData = {
  badge: 'AI / ML ENGINEER · GENAI & AGENTIC SYSTEMS',
  headlineWords: ['Engineering', 'Intelligent', 'Systems', 'That', 'Ship.'],
  subheadline: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Agentic AI',
    'RAG',
    'LLMs',
    'Software Engineering',
  ],
  description:
    'I build LLM-powered applications, multi-stage agentic workflows, and RAG pipelines with Python, LangChain, and Pinecone — alongside enterprise DXP engineering.',
};

export const editorialStats = [
  {
    value: 3,
    suffix: '-Stage',
    label: 'Agentic Pipeline',
    detail: 'Content Analysis, Model Matching & JSON Generation',
  },
  {
    value: 2,
    suffix: 'x',
    label: 'Self-Healing Retries',
    detail: 'Automated schema validation with zero human intervention',
  },
  {
    value: 8.4,
    decimals: 1,
    suffix: ' GPA',
    label: 'B.Tech CSE',
    detail: 'Lovely Professional University · Data Science',
  },
  {
    value: 3,
    suffix: '+',
    label: 'Shipped ML Systems',
    detail: 'Computer Vision, NLP Classification & Regression',
  },
];

export const aboutData = {
  lead: 'I am a software engineer focused on Artificial Intelligence, Machine Learning, and Generative AI — building LLM-powered applications, RAG pipelines, and autonomous agent workflows.',
  secondary:
    'At Tenarai (formerly Infogain), I engineer production GenAI automation and enterprise DXP platforms including Contentstack and Adobe Experience Manager (AEM).',
  pillars: [
    {
      index: '01',
      title: 'Agentic AI & RAG Systems',
      description:
        'Multi-stage LLM pipelines using LangChain, LangGraph, Claude, OpenAI embeddings, and Pinecone vector retrieval with self-healing schema validation.',
      tags: ['LangChain', 'LangGraph', 'Pinecone', 'MCP', 'RAG'],
    },
    {
      index: '02',
      title: 'Applied Machine Learning & Vision',
      description:
        'Real-time computer vision with OpenCV and MediaPipe, NLP text classification with Scikit-learn, and statistical regression modeling.',
      tags: ['Python', 'OpenCV', 'MediaPipe', 'Scikit-learn', 'Java'],
    },
    {
      index: '03',
      title: 'Enterprise DXP & Full-Stack Delivery',
      description:
        'Headless CMS migrations, Contentstack modeling, AEM, Edge Delivery Services, and Flask/React web interfaces deployed to production.',
      tags: ['Contentstack', 'AEM', 'EDS', 'Flask', 'React'],
    },
  ],
};

export const experienceData = [
  {
    id: 'tenarai',
    company: 'Tenarai',
    formerName: 'Formerly known as Infogain',
    isCurrent: true,
    location: 'Bengaluru, Karnataka, India · On-site',
    linkedin: 'https://www.linkedin.com/in/itz-ankit-siwach/',
    roles: [
      {
        title: 'Software Engineer · Consultant - Analytics (GenAI)',
        type: 'Full-time',
        duration: 'May 2026 – Present',
      },
    ],
    projectHighlight: 'AI-Powered CMS Migration Tool',
    responsibilities: [
      'Built a 3-stage agentic pipeline (Content Analysis -> Model Matching -> JSON Generation) using Claude (claude-sonnet-4) via LangChain to automate legacy web page migration into Contentstack CMS.',
      'Implemented Retrieval-Augmented Generation (RAG) using Pinecone and OpenAI embeddings to retrieve semantically similar HTML-to-JSON examples as few-shot context, improving LLM output accuracy.',
      'Engineered a self-healing AI validation loop that feeds schema errors back to Claude for auto-correction, handling up to 2 retries per component with zero human intervention.',
    ],
    technologies: [
      'Python',
      'Large Language Models (LLM)',
      'Retrieval-Augmented Generation (RAG)',
      'Agentic AI',
      'LangChain',
      'LangGraph',
      'Model Context Protocol (MCP)',
      'Pinecone',
      'OpenAI Embeddings',
      'Contentstack',
    ],
  },
  {
    id: 'infogain',
    company: 'Infogain',
    formerName: '2-Role Progression',
    isCurrent: false,
    location: 'Bengaluru, Karnataka, India · On-site',
    roles: [
      {
        title: 'Associate Software Engineer',
        type: 'Full-time',
        duration: 'October 2025 – May 2026',
      },
      {
        title: 'Trainee',
        type: 'Apprenticeship',
        duration: 'July 2025 – October 2025',
      },
    ],
    projectHighlight: 'Enterprise DXP & AI Engineering',
    responsibilities: [
      'Progressed from Trainee Apprenticeship to full-time Associate Software Engineer within three months.',
      'Contributed to enterprise Digital Experience Platform (DXP) implementations across AEM, Contentstack, and Edge Delivery Services (EDS), alongside GenAI workflow tooling.',
    ],
    technologies: ['AEM', 'Contentstack', 'Edge Delivery Services', 'Python', 'Java', 'JavaScript'],
  },
];

export const skillGroups = [
  {
    id: 'languages',
    index: '01',
    category: 'Programming Languages',
    span: 'wide',
    description: 'Core languages for ML engineering, backend services, mobile, and data querying.',
    skills: ['Python', 'Java', 'Kotlin', 'JavaScript', 'SQL'],
  },
  {
    id: 'ai-ml',
    index: '02',
    category: 'AI & Machine Learning',
    span: 'normal',
    description: 'Classical ML, natural language processing, and real-time computer vision.',
    skills: ['Machine Learning', 'NLP', 'Computer Vision', 'OpenCV', 'MediaPipe', 'Scikit-learn'],
  },
  {
    id: 'genai-llms',
    index: '03',
    category: 'Generative AI & LLMs',
    span: 'normal',
    description: 'Production LLM orchestration, prompt engineering, and structured JSON generation.',
    skills: ['Generative AI', 'Large Language Models (LLM)', 'Claude', 'OpenAI Embeddings', 'Prompt Engineering'],
  },
  {
    id: 'agentic-rag',
    index: '04',
    category: 'Agentic AI & RAG',
    span: 'wide',
    description: 'Multi-stage autonomous pipelines, semantic retrieval, and self-healing validation loops.',
    skills: ['Agentic AI', 'RAG', 'LangChain', 'LangGraph', 'Model Context Protocol (MCP)', 'Few-Shot Retrieval'],
  },
  {
    id: 'backend',
    index: '05',
    category: 'Backend Development',
    span: 'normal',
    description: 'Lightweight web APIs, ML inference servers, and enterprise integration.',
    skills: ['Flask', 'REST APIs', 'API Integration', 'Software Engineering'],
  },
  {
    id: 'frontend',
    index: '06',
    category: 'Frontend Development',
    span: 'normal',
    description: 'Interactive web interfaces, desktop GUIs, and native Android apps.',
    skills: ['React', 'HTML / CSS', 'Tkinter GUI', 'Android Development'],
  },
  {
    id: 'databases',
    index: '07',
    category: 'Databases',
    span: 'normal',
    description: 'Vector similarity search and relational data modeling.',
    skills: ['Pinecone', 'VectorDB', 'MySQL'],
  },
  {
    id: 'tools-infra',
    index: '08',
    category: 'Developer Tools & Infrastructure',
    span: 'full',
    description: 'Enterprise DXP platforms, version control, notebooks, and cloud deployment.',
    skills: ['AEM', 'Contentstack', 'Edge Delivery Services (EDS)', 'Git & GitHub', 'VS Code', 'Jupyter Notebook', 'Render'],
  },
];

export const projectsData = [
  {
    id: 'smart-controller',
    caseNumber: 'CASE 01',
    title: 'Smart Controller (HANDTRACK)',
    category: 'Computer Vision · Featured System',
    year: '2025',
    isFeatured: true,
    image: '/assets/smart-controller.png',
    description:
      'Control presentations, mouse movement, and screen zoom in real time using hand gestures captured through a standard webcam.',
    problemStatement:
      'Presenters and desktop users often need touch-free navigation for slides, cursor control, and zoom without carrying dedicated hardware clickers.',
    technicalImplementation:
      'Built a real-time computer vision pipeline using OpenCV and MediaPipe hand landmark detection, paired with a Tkinter desktop GUI and a Flask companion web application deployed on Render with tutorials and EXE downloads.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'Tkinter', 'JavaScript'],
    github: 'https://github.com/Itz-Ankit-Siwach',
    live: 'https://smart-controller-website.onrender.com/',
    highlights: [
      'Real-time hand landmark tracking and spatial coordinate mapping',
      'Modular gesture controls for mouse movement, slide navigation, and screen zoom',
      'Desktop GUI (Tkinter) + companion web app deployed on Render with EXE downloads',
    ],
  },
  {
    id: 'emotion-detection',
    caseNumber: 'CASE 02',
    title: 'Emotion Detection Using Text',
    category: 'NLP & Machine Learning',
    year: '2024',
    isFeatured: false,
    image: '/assets/Emotion pic.png',
    description:
      'Classifies emotional sentiment from raw text inputs using an NLP preprocessing pipeline and Scikit-learn models.',
    problemStatement:
      'Unstructured user text carries nuanced emotional signals that rule-based keyword matching fails to classify reliably.',
    technicalImplementation:
      'Implemented text tokenization, vector feature extraction, and multi-class classification with Scikit-learn, wrapped in a Flask web application for instant inference.',
    technologies: ['Python', 'NLP', 'Scikit-learn', 'Flask', 'Machine Learning'],
    github: 'https://github.com/Itz-Ankit-Siwach/Emotion-Dectection-ML-Project',
    live: 'https://emotion-detection-using-text.onrender.com/',
    highlights: [
      'Multi-class text classification pipeline for emotion detection',
      'Tokenization, feature extraction, and text preprocessing',
      'Live Flask web interface returning instant sentiment predictions',
    ],
  },
  {
    id: 'price-prediction',
    caseNumber: 'CASE 03',
    title: 'Price Prediction Model',
    category: 'Statistical Regression · Java',
    year: '2024',
    isFeatured: false,
    image: '/assets/price proj.jpg',
    description:
      'Predicts product prices from multi-variate market features using statistical regression implemented in Java.',
    problemStatement:
      'Estimating product pricing across correlated market attributes requires normalized feature pipelines and interpretable error evaluation.',
    technicalImplementation:
      'Engineered regression modeling algorithms from scratch in Java with feature normalization, market attribute preprocessing, and residual error metric evaluation.',
    technologies: ['Java', 'Machine Learning', 'Regression Algorithms', 'Data Analysis'],
    github: 'https://github.com/Itz-Ankit-Siwach/Price-Predection-Model-In-Java',
    live: null,
    highlights: [
      'Custom regression modeling implemented in Java',
      'Data preprocessing, feature normalization, and market attribute analysis',
      'Residual error evaluation and model tuning',
    ],
  },
];

export const educationData = {
  institution: 'Lovely Professional University',
  location: 'Phagwara, Punjab',
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Computer Science and Engineering · Data Science',
  duration: '2021 – 2025',
  gpa: '8.4 GPA',
  summary:
    'Curriculum covering mathematical statistics, machine learning, data engineering, distributed systems, and predictive modeling.',
  coursework: [
    'Machine Learning & Deep Neural Models',
    'Data Structures & Algorithmic Complexity',
    'Natural Language Processing & Analytics',
    'Database Systems & Statistical Inference',
  ],
};
