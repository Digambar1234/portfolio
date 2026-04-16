import {
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  Globe,
  Layers3,
  LineChart,
} from 'lucide-react';

export const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Training' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const portfolioData = {
  name: 'Digambar Shukla',
  title: 'Software Developer',
  subtitle: 'AI & Full Stack Enthusiast',
  headline: 'Building modern software products with engineering discipline, strong growth momentum, and product-focused thinking.',
  intro:
    'B.Tech Computer Science and Engineering student at Lovely Professional University, currently undergoing professional corporate training under Capgemini while building practical software and machine learning projects.',
  availability: 'Open to internships, job opportunities, freelance projects, and product collaborations',
  resumeHref: '/resume/Digambar-Shukla-Resume.pdf',
  email: 'digambarshukla02@gmail.com',
  phone: '+91-8470838677',
  github: 'https://github.com/Digambar1234',
  linkedin: 'https://www.linkedin.com/in/digambar-shukla-692679255',
  badges: [
    'B.Tech CSE Student',
    'Corporate Trainee',
    'Software Developer',
    'AI & Full Stack Enthusiast',
  ],
  metrics: [
    { value: '98%', label: 'CNN test accuracy' },
    { value: '13K+', label: 'Frames processed' },
    { value: '7+', label: 'Recognized certifications' },
  ],
  about: [
    'I am Digambar Shukla, pursuing B.Tech in Computer Science and Engineering from Lovely Professional University, Punjab.',
    'I am currently undergoing professional corporate training under Capgemini, where I am strengthening workplace readiness, communication, structured problem solving, and understanding of enterprise work culture.',
    'I am passionate about software development, building real-world projects, solving business problems with technology, and continuously improving my skills through disciplined practice.',
    'My interests include Full Stack Development, Backend Systems, AI/ML projects, and scalable software products. I am ambitious, focused, and intentional about building a strong long-term career in tech.',
  ],
  highlights: [
    {
      title: 'Academic Direction',
      description: 'Strong foundation in computer science with a practical focus on software engineering and project execution.',
    },
    {
      title: 'Enterprise Readiness',
      description: 'Developing professional habits and structured thinking through Capgemini corporate training.',
    },
    {
      title: 'Builder Mindset',
      description: 'Interested in products that combine technical quality, business utility, and real user value.',
    },
    {
      title: 'Career Focus',
      description: 'Positioning for internships, high-quality engineering roles, freelance work, and serious product opportunities.',
    },
  ],
  skills: [
    {
      title: 'Programming Languages',
      icon: Code2,
      items: ['Python', 'C++', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      title: 'Web / Frontend',
      icon: Globe,
      items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'],
    },
    {
      title: 'Backend / API',
      icon: Layers3,
      items: ['FastAPI', 'REST APIs', 'ASP.NET Core (Learning)', 'Backend Development'],
    },
    {
      title: 'Databases / Tools',
      icon: Database,
      items: ['MySQL', 'SQL Server', 'Git', 'GitHub', 'Linux', 'VS Code', 'Postman'],
    },
    {
      title: 'AI / ML',
      icon: BrainCircuit,
      items: [
        'Scikit-Learn',
        'TensorFlow',
        'Keras',
        'OpenCV',
        'NumPy',
        'Pandas',
        'Streamlit',
        'Feature Engineering',
        'CNNs',
        'Supervised & Unsupervised Learning',
      ],
    },
  ],
  experience: [
    {
      company: 'Capgemini',
      role: 'Corporate Training Program',
      period: 'Professional Training',
      description:
        'Currently undergoing professional corporate training under Capgemini, focused on professional workplace readiness, technical growth, communication, structured problem solving, and understanding enterprise work culture.',
      points: [
        'Strengthening professional communication and workplace collaboration.',
        'Improving structured problem solving and business-oriented thinking.',
        'Understanding enterprise software culture, delivery expectations, and professional growth habits.',
      ],
      icon: BriefcaseBusiness,
    },
    {
      company: 'Board Infinity',
      role: 'Internship - Data Structure and Algorithms',
      period: 'Internship Experience',
      description:
        'Practical internship experience centered on problem solving and hands-on implementation using Python and foundational data structure thinking.',
      points: [
        'Applied Python for algorithmic problem solving.',
        'Built a text-based library management system demonstrating data handling and logical design.',
      ],
      icon: LineChart,
    },
  ],
  projects: [
    {
      title: 'Crime Classification using CNN',
      description:
        'Built a deep learning-based crime classification system using the UCF-Crime dataset. Processed 13k+ frames using OpenCV, designed CNN models using TensorFlow/Keras, and compared results against Random Forest + HOG approaches. Achieved 98% test accuracy and deployed inference with Streamlit.',
      tech: ['TensorFlow', 'Keras', 'OpenCV', 'Scikit-Learn', 'Streamlit'],
      github: 'https://github.com/Digambar1234/crime-classification',
      status: 'Featured Project',
      accent: 'from-sky-400/70 via-blue-400/45 to-cyan-200/30',
    },
    {
      title: 'Medical Insurance Cost Prediction',
      description:
        'Developed a supervised machine learning project to predict medical insurance charges. Performed data cleaning, preprocessing, feature engineering, and model building using regression techniques. Achieved strong predictive performance and deployed it with FastAPI and Streamlit.',
      tech: ['Python', 'Pandas', 'Scikit-Learn', 'FastAPI', 'Streamlit'],
      github: 'https://github.com/Digambar1234/insurance-prediction',
      status: 'ML + API Project',
      accent: 'from-emerald-400/70 via-teal-400/40 to-cyan-200/20',
    },
    {
      title: 'Spam Email Classification',
      description:
        'Built an NLP-based spam email classifier using TF-IDF and Logistic Regression. Implemented preprocessing, feature extraction, and deployed the model using FastAPI with a Streamlit frontend.',
      tech: ['Python', 'NLP', 'TF-IDF', 'Logistic Regression', 'FastAPI', 'Streamlit'],
      github: 'https://github.com/Digambar1234/spam-classifier',
      status: 'NLP Project',
      accent: 'from-violet-400/70 via-fuchsia-400/40 to-slate-200/15',
    },
    {
      title: 'Vehicle Telemetry Data Platform',
      description:
        'A future software concept for collecting, organizing, and presenting vehicle telemetry data with a focus on backend systems, reliability, and data-driven product thinking.',
      tech: ['Backend Systems', 'Data Platform', 'APIs', 'Analytics'],
      github: null,
      status: 'More details coming soon',
      accent: 'from-white/20 via-slate-300/10 to-white/5',
    },
    {
      title: 'Business / Booking Platform Project',
      description:
        'A premium software concept aimed at solving real business workflow and booking needs through scalable full stack architecture and strong product execution.',
      tech: ['Business Software', 'Full Stack', 'Scalable Systems', 'Product Design'],
      github: null,
      status: 'More details coming soon',
      accent: 'from-amber-200/20 via-slate-200/10 to-white/5',
    },
  ],
  education: {
    institution: 'Lovely Professional University, Punjab',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    period: '2022 - Present',
  },
  certifications: [
    'Machine Learning Specialization - Coursera',
    'Deep Learning Specialization - DeepLearning.AI',
    'Convolutional Neural Networks - DeepLearning.AI',
    'Natural Language Processing Specialization - Coursera',
    'TensorFlow Developer Professional Certificate - Coursera',
    'Data Visualization with Python - Coursera',
    'SQL for Data Science - Coursera',
  ],
  exploring: [
    'Full Stack Development',
    'Backend Systems',
    'AI/ML Applications',
    'Business-focused Software Solutions',
    'Freelance and Product Development',
  ],
  githubStats: [
    { label: 'GitHub Profile', value: 'Digambar1234', note: 'Primary public work and project repository' },
    { label: 'Top Accuracy', value: '98%', note: 'Best reported project result in portfolio' },
    { label: 'Frames Processed', value: '13K+', note: 'Computer vision data preparation and evaluation' },
    { label: 'Current Focus', value: 'AI + Product', note: 'Applied ML with software delivery thinking' },
  ],
};
