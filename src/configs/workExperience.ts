import { WorkItem } from '../models/Section';

const workExperience: WorkItem[] = [
  {
    organization: 'Cefalo',
    workRole: 'Staff Software Engineer',
    period: 'November, 2018 - Present',
    link: 'https://www.cefalo.com/en/',
    projects: [
      {
        client: 'EVICI',
        role: 'Staff Software Engineer',
        period: 'April, 2025 - Present',
        details:
          "Integrating Claude agentic workflows into EVICI's digital inspection platform and ERP systems to automate complex tasks and support decision-making. Building full-stack geospatial services that combine AI insights with satellite data.",
        stack: [
          'Claude agentic workflows',
          'JavaScript',
          'AngularJS',
          'NestJS',
          'Firebase',
          'PostgreSQL',
          'GCS',
          'Leaflet',
        ],
      },
      {
        client: 'Kör',
        role: 'Senior Software Engineer',
        period: 'July, 2024 - March, 2025',
        details:
          'Built the student web app and admin portal for a driving-school platform that connects learners with schools and instructors. Frontend focus, with backend contributions.',
        stack: [
          'JavaScript',
          'React',
          'Next.js',
          'NestJS',
          'PostgreSQL',
          'Auth0',
        ],
      },
      {
        client: 'Mentor Medier',
        role: 'Senior Software Engineer',
        period: 'July, 2022 - May, 2024',
        details:
          'Built web components and their backend logic for the newspaper sites of a Norwegian media group modernizing its publishing systems.',
        stack: [
          'JavaScript',
          'React',
          'RC publishing (CMS)',
          'Pact Broker',
          'PostgreSQL',
        ],
      },
      {
        client: 'NTB (SDL)',
        role: 'Senior Software Engineer',
        period: 'November, 2018 - July, 2022',
        details:
          'Worked on Media Manager in the Scanpix Digital Library: microservices for bulk media import/export over FTP, S3 and the web UI, and metadata editing for search across millions of assets.',
        stack: [
          'JavaScript',
          'React',
          'Foundation',
          'Java',
          'Spring Boot',
          'PostgreSQL',
          'MyBatis',
          'Sequelize',
          'Redis',
          'Elasticsearch',
        ],
      },
    ],
  },
  {
    organization: 'RedQ Inc.',
    workRole: 'Software Developer',
    details:
      "I mainly develop React-based apps here. I worked with various modules, RESTful APIs, dashboard and WordPress plugins. I have to test and solve bugs in their functioning. I collaborated with designers to meet customers' expectations and optimized website usability. We have to maintain the team workflow to complete programming and development tasks of different difficulty levels.",
    period: 'July, 2016 - October, 2018',
    link: 'https://themeforest.net/user/redqteam',
    stack: ['JavaScript', 'jQuery', 'React'],
  },
  {
    organization: 'Zert Interactive',
    workRole: 'Senior Android developer',
    details:
      'Zert Interactive mainly deals with Android and iOS apps. Among Android apps I have worked on over 80 projects including live wallpapers, live score streaming, custom UI generator and so on.',
    period: 'January, 2016 - June, 2016',
    link: 'https://play.google.com/store/apps/dev?id=7517071410630168868',
    stack: ['Java', 'Android Studio'],
  },
  {
    organization: 'TechCare Ltd.',
    workRole: 'Android developer',
    details:
      'A start-up for UI/UX design, mobile app development and web app development. I worked as a UX developer and on Android app development.',
    period: '2012 - 2015',
    link: 'https://techcare.co/',
    stack: ['Java', 'Android Studio'],
  },
];

export default workExperience;
