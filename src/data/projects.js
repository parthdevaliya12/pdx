import proseImg from '../assets/images/projects/prose.png';
import spendiqImg from '../assets/images/projects/spendiq.jpg';
import nexiqImg from '../assets/images/projects/nexiq.png';
import esvioImg from '../assets/images/projects/esvio.png';
import telemartImg from '../assets/images/projects/telemart.jpg';
import airwellImg from '../assets/images/projects/airwell.jpg';

export const projectCategories = [
  'All',
  'Full-Stack',
  'AI & FinTech',
  'E-Commerce',
];

export const projects = [
  {
    id: 'prose',
    name: 'Prose',
    subtitle: 'AI-Powered Blog Platform',
    tagline:
      'Next-gen publishing platform featuring AI-assisted writing workflows',
    type: 'Full-Stack Web App',
    category: 'Full-Stack',
    description:
      'Full-featured MERN blog platform with AI-powered content generation, intelligent category-based filtering, like/save tracking, realtime discussions, and robust Google OAuth user authentication.',
    stack: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'AI API',
      'Tailwind CSS',
    ],
    repo: 'https://github.com/parthdevaliya12/Prose---BlogApp---MERN',
    live: 'https://prose-blog-app.vercel.app/',
    featured: true,
    stats: 'AI Generation • OAuth 2.0 • Realtime',
    image: proseImg,
  },
  {
    id: 'spendiq',
    name: 'SpendIQ',
    subtitle: 'AI Expense Tracker & Analytics',
    tagline: 'Intelligent fiscal intelligence with automated categorization',
    type: 'FinTech App',
    category: 'AI & FinTech',
    description:
      'Smart financial management platform leveraging Google Gemini API for automated transaction categorization, proactive budget warnings, and interactive SVG analytics visualizing spending trends over time.',
    stack: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Gemini API',
      'Recharts',
    ],
    repo: 'https://github.com/parthdevaliya12/Expense-Tracker',
    live: 'https://spendiqai.vercel.app',
    featured: true,
    stats: 'Gemini API • Budgeting • Analytics',
    image: spendiqImg,
  },
  {
    id: 'nexiq',
    name: 'Nexiq',
    subtitle: 'E-Commerce Application',
    tagline: 'Modern gadget marketplace with seamless checkout experience',
    type: 'E-Commerce Platform',
    category: 'E-Commerce',
    description:
      'End-to-end e-commerce platform for smartphones and accessories featuring dynamic cart management, multi-step checkout flow, real-time order tracking, and an administrative control panel for catalogue management.',
    stack: [
      'MongoDB',
      'Express.js',
      'React.js',
      'Node.js',
      'Tailwind CSS',
    ],
    repo: 'https://github.com/parthdevaliya12/Nexiq---E-commerce',
    live: 'https://nexiq-ecommerce.vercel.app/',
    featured: false,
    stats: 'Cart & Order Flow • Admin Portal',
    image: nexiqImg,
  },
  {
    id: 'esvio',
    name: 'Esvio',
    subtitle: 'Property Booking Platform',
    tagline: 'Airbnb-style architecture for real-estate rental management',
    type: 'Marketplace Platform',
    category: 'Full-Stack',
    description:
      'Responsive property listing and reservation platform developed with the MERN stack. Allows hosts to publish detailed listings with image galleries, while travelers search, filter by location, and manage active reservations.',
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT Auth'],
    repo: 'https://github.com/parthdevaliya12/Airbnb-Clone',
    live: 'https://esvio.vercel.app',
    featured: false,
    stats: 'Listing Engine • Booking Ledger',
    image: esvioImg,
  },
  // {
  //   id: 'telemart',
  //   name: 'TeleMart',
  //   subtitle: 'TV Shopping Portal',
  //   tagline:
  //     'Enterprise consumer electronics catalogue with Django backend',
  //   type: 'E-Commerce Platform',
  //   category: 'E-Commerce',
  //   description:
  //     'Complete TV selling and merchandise platform developed using Python Django with SQLite. Accompanied by a customized Django Admin panel managing stock, category taxonomies, and consumer orders.',
  //   stack: ['Django', 'Python', 'SQLite', 'JavaScript', 'Bootstrap'],
  //   repo: 'https://github.com/parthdevaliya12/TeleMart-TV-Django',
  //   live: '',
  //   featured: false,
  //   stats: 'Django ORM • Admin CRM',
  //   image: telemartImg,
  // },
  // {
  //   id: 'airwell',
  //   name: 'AirWell',
  //   subtitle: 'AC Shopping System',
  //   tagline: 'HVAC retail store with relational inventory management',
  //   type: 'E-Commerce Platform',
  //   category: 'E-Commerce',
  //   description:
  //     'Air conditioner procurement solution providing dynamic product catalogs, customer account management, cart checkout pipeline, and a backend dashboard for inventory control.',
  //   stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'Apache'],
  //   repo: 'https://github.com/parthdevaliya12/AirWell-AC-PHP',
  //   live: '',
  //   featured: false,
  //   stats: 'Relational DB • Session Cart',
  //   image: airwellImg,
  // },
];
