export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  category: "Frontend" | "Backend" | "Full Stack";
  duration: string;
  teamSize: string;
  challenges: string[];
  solutions: string[];
  gallery: string[];
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  twitter: string;
  availability: string;
}

export const portfolioData = {
  personal: {
    name: "John Developer",
    title: "Full Stack Developer",
    tagline:
      "A passionate Full Stack Developer with 5+ years of experience building modern web applications. I love turning complex problems into simple, beautiful, and intuitive solutions.",
    about:
      "I'm a dedicated developer who believes in writing clean, maintainable code and creating exceptional user experiences. I specialize in building scalable web applications using modern technologies. From frontend to backend, I ensure every aspect of the application is optimized for performance and user experience.",
    approach:
      "I believe in iterative development and continuous improvement. Every project is an opportunity to learn something new and push the boundaries of what's possible. I work closely with clients and teams to understand requirements and deliver solutions that exceed expectations while maintaining high code quality standards.",
  },

  skills: [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "SQL",
    "MongoDB",
    "AWS",
    "Docker",
    "Git",
    "REST APIs",
    "GraphQL",
    "Jest",
  ],

  experiences: [
    {
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      period: "2022 - Present",
      description:
        "Led development of React-based web applications, mentored junior developers, and implemented CI/CD pipelines.",
    },
    {
      title: "Full Stack Developer",
      company: "StartupXYZ",
      period: "2020 - 2022",
      description:
        "Built and maintained full-stack applications using React, Node.js, and PostgreSQL.",
    },
    {
      title: "Junior Developer",
      company: "Digital Solutions",
      period: "2018 - 2020",
      description:
        "Developed responsive web applications and collaborated with design teams on UI/UX improvements.",
    },
  ] as Experience[],

  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "A comprehensive e-commerce solution that provides a seamless shopping experience for both customers and administrators. This project demonstrates full-stack development capabilities with modern web technologies.",
      longDescription: `This e-commerce platform was built from the ground up to handle the complete online shopping experience. The application features a responsive design that works seamlessly across all devices, from mobile phones to desktop computers.

Key features include:
• User authentication and authorization with JWT tokens
• Product catalog with advanced search and filtering
• Shopping cart with persistent storage
• Secure payment processing with Stripe integration
• Admin dashboard for product and order management
• Real-time inventory tracking
• Order history and tracking
• Customer reviews and ratings system

The project showcases my ability to work with complex business logic, integrate third-party APIs, and create scalable solutions that can handle real-world usage patterns.`,
      image:
        "https://via.placeholder.com/800x400/007bff/ffffff?text=E-Commerce+Platform",
      technologies: [
        "React",
        "Node.js",
        "MongoDB",
        "Stripe",
        "JWT",
        "Express",
        "Redux",
        "Socket.io",
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      category: "Full Stack" as const,
      duration: "3 months",
      teamSize: "Solo",
      challenges: [
        "Implementing secure payment processing with Stripe",
        "Building a scalable database architecture",
        "Creating an intuitive admin interface",
        "Optimizing performance for large product catalogs",
      ],
      solutions: [
        "Used Stripe's webhook system for secure payment verification",
        "Implemented MongoDB aggregation for efficient data queries",
        "Created a modular admin component system",
        "Added Redis caching for frequently accessed data",
      ],
      gallery: [
        "https://via.placeholder.com/300x200/007bff/ffffff?text=Homepage",
        "https://via.placeholder.com/300x200/28a745/ffffff?text=Product+Page",
        "https://via.placeholder.com/300x200/17a2b8/ffffff?text=Admin+Panel",
        "https://via.placeholder.com/300x200/6f42c1/ffffff?text=Checkout",
      ],
    },
    {
      id: 2,
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      longDescription: `This task management application was designed to improve team productivity and project coordination. It features a modern, intuitive interface that makes project management simple and efficient.

The application includes:
• Real-time collaboration with live updates
• Drag-and-drop task organization
• Team member management and role assignment
• Project templates and recurring tasks
• File attachment and sharing capabilities
• Progress tracking and reporting
• Mobile-responsive design
• Offline functionality with sync

Built with React and TypeScript for type safety, the app uses Firebase for real-time data synchronization and authentication. The drag-and-drop interface was implemented using react-beautiful-dnd for smooth user interactions.`,
      image:
        "https://via.placeholder.com/800x400/28a745/ffffff?text=Task+Management+App",
      technologies: [
        "React",
        "TypeScript",
        "Firebase",
        "Socket.io",
        "Tailwind",
        "React Query",
        "Zustand",
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      category: "Frontend" as const,
      duration: "2 months",
      teamSize: "Solo",
      challenges: [
        "Implementing real-time collaboration features",
        "Creating smooth drag-and-drop interactions",
        "Managing complex state across components",
        "Ensuring offline functionality",
      ],
      solutions: [
        "Used Firebase Realtime Database for live updates",
        "Integrated react-beautiful-dnd for smooth interactions",
        "Implemented Zustand for global state management",
        "Added service worker for offline capabilities",
      ],
      gallery: [
        "https://via.placeholder.com/300x200/28a745/ffffff?text=Dashboard",
        "https://via.placeholder.com/300x200/17a2b8/ffffff?text=Task+Board",
        "https://via.placeholder.com/300x200/6f42c1/ffffff?text=Team+View",
        "https://via.placeholder.com/300x200/fd7e14/ffffff?text=Analytics",
      ],
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description:
        "A weather application that provides current conditions, forecasts, and interactive maps using multiple weather APIs and chart libraries.",
      longDescription: `The Weather Dashboard is a comprehensive weather application that provides users with detailed weather information in an easy-to-understand format. It combines multiple data sources to deliver accurate and comprehensive weather insights.

Features include:
• Current weather conditions with detailed metrics
• 7-day and hourly forecasts
• Interactive weather maps with multiple layers
• Historical weather data and trends
• Weather alerts and notifications
• Location-based weather updates
• Customizable dashboard layouts
• Export functionality for weather data

The application integrates with OpenWeather API for current conditions and forecasts, uses Chart.js for data visualization, and incorporates Leaflet for interactive maps. The responsive design ensures optimal viewing on all devices.`,
      image:
        "https://via.placeholder.com/800x400/17a2b8/ffffff?text=Weather+Dashboard",
      technologies: [
        "React",
        "OpenWeather API",
        "Chart.js",
        "Leaflet",
        "CSS3",
        "Axios",
        "React Router",
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      category: "Frontend" as const,
      duration: "1 month",
      teamSize: "Solo",
      challenges: [
        "Integrating multiple weather APIs",
        "Creating responsive charts and graphs",
        "Implementing interactive maps",
        "Handling API rate limits and errors",
      ],
      solutions: [
        "Used OpenWeather's comprehensive API suite",
        "Implemented Chart.js with responsive breakpoints",
        "Integrated Leaflet with custom weather overlays",
        "Added error handling and retry logic",
      ],
      gallery: [
        "https://via.placeholder.com/300x200/17a2b8/ffffff?text=Current+Weather",
        "https://via.placeholder.com/300x200/28a745/ffffff?text=Forecast",
        "https://via.placeholder.com/300x200/6f42c1/ffffff?text=Weather+Map",
        "https://via.placeholder.com/300x200/fd7e14/ffffff?text=Charts",
      ],
    },
    {
      id: 4,
      title: "REST API Service",
      description:
        "A scalable REST API service built with Express.js, featuring authentication, rate limiting, data validation, and comprehensive testing.",
      longDescription: `This REST API service was designed to provide a robust backend for various client applications. It demonstrates best practices in API design, security, and scalability.

The service includes:
• JWT-based authentication and authorization
• Role-based access control (RBAC)
• Rate limiting and request throttling
• Input validation and sanitization
• Comprehensive error handling
• API documentation with Swagger
• Database migrations and seeding
• Unit and integration testing
• Logging and monitoring
• Docker containerization

Built with Node.js and Express, the API uses PostgreSQL for data persistence and includes comprehensive testing with Jest. The service is designed to be easily deployable and maintainable.`,
      image:
        "https://via.placeholder.com/800x400/6f42c1/ffffff?text=REST+API+Service",
      technologies: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Jest",
        "Swagger",
        "JWT",
        "Bcrypt",
        "Helmet",
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      category: "Backend" as const,
      duration: "2 months",
      teamSize: "Solo",
      challenges: [
        "Implementing secure authentication system",
        "Designing scalable database architecture",
        "Creating comprehensive test coverage",
        "Ensuring API security and validation",
      ],
      solutions: [
        "Used JWT with refresh tokens for security",
        "Implemented database indexing and query optimization",
        "Created test suites with 90%+ coverage",
        "Added input validation and rate limiting",
      ],
      gallery: [
        "https://via.placeholder.com/300x200/6f42c1/ffffff?text=API+Docs",
        "https://via.placeholder.com/300x200/28a745/ffffff?text=Database+Schema",
        "https://via.placeholder.com/300x200/17a745/ffffff?text=Test+Results",
        "https://via.placeholder.com/300x200/fd7e14/ffffff?text=Monitoring",
      ],
    },
    {
      id: 5,
      title: "Portfolio Website",
      description:
        "A responsive portfolio website showcasing my work and skills, built with modern web technologies and best practices.",
      longDescription: `This portfolio website represents my personal brand and showcases my development skills and projects. It's designed to be both visually appealing and functionally robust.

The website features:
• Responsive design that works on all devices
• Modern, clean aesthetic with smooth animations
• Project showcase with detailed case studies
• Skills and experience sections
• Contact form with validation
• SEO optimization
• Fast loading times
• Accessibility compliance

Built with React and TypeScript, the site uses Bootstrap for responsive design and includes smooth scrolling, interactive elements, and modern CSS animations. The code is clean, well-documented, and follows best practices.`,
      image:
        "https://via.placeholder.com/800x400/fd7e14/ffffff?text=Portfolio+Website",
      technologies: [
        "React",
        "TypeScript",
        "Bootstrap",
        "React Router",
        "Vite",
        "CSS3",
        "React Icons",
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      category: "Frontend" as const,
      duration: "1 month",
      teamSize: "Solo",
      challenges: [
        "Creating an engaging user experience",
        "Ensuring responsive design across devices",
        "Optimizing performance and loading times",
        "Making the site accessible to all users",
      ],
      solutions: [
        "Used modern design principles and animations",
        "Implemented Bootstrap's responsive grid system",
        "Optimized images and used lazy loading",
        "Added ARIA labels and keyboard navigation",
      ],
      gallery: [
        "https://via.placeholder.com/300x200/fd7e14/ffffff?text=Homepage",
        "https://via.placeholder.com/300x200/28a745/ffffff?text=Projects",
        "https://via.placeholder.com/300x200/17a2b8/ffffff?text=About",
        "https://via.placeholder.com/300x200/6f42c1/ffffff?text=Contact",
      ],
    },
    {
      id: 6,
      title: "Chat Application",
      description:
        "A real-time chat application with private messaging, group chats, and file sharing capabilities using WebSocket technology.",
      longDescription: `This chat application provides a modern messaging experience with real-time communication capabilities. It's designed to handle both individual and group conversations with advanced features.

The application includes:
• Real-time messaging with WebSocket connections
• Private and group chat functionality
• File upload and sharing
• User presence indicators
• Message history and search
• Push notifications
• Mobile-responsive design
• End-to-end encryption for private messages
• User profiles and avatars
• Chat room management

Built with React on the frontend and Node.js with Socket.io on the backend, the app provides a seamless real-time experience. MongoDB is used for data persistence, and the application includes comprehensive error handling and connection management.`,
      image:
        "https://via.placeholder.com/800x400/dc3545/ffffff?text=Chat+Application",
      technologies: [
        "React",
        "Socket.io",
        "Node.js",
        "MongoDB",
        "Multer",
        "JWT",
        "Express",
        "React Router",
      ],
      githubUrl: "https://github.com",
      liveUrl: "https://example.com",
      category: "Full Stack" as const,
      duration: "3 months",
      teamSize: "Solo",
      challenges: [
        "Implementing real-time WebSocket connections",
        "Managing file uploads and storage",
        "Creating scalable chat architecture",
        "Ensuring message delivery and persistence",
      ],
      solutions: [
        "Used Socket.io for reliable real-time communication",
        "Implemented cloud storage for file management",
        "Created modular chat room system",
        "Added message queuing and retry logic",
      ],
      gallery: [
        "https://via.placeholder.com/300x200/dc3545/ffffff?text=Chat+Interface",
        "https://via.placeholder.com/300x200/28a745/ffffff?text=Group+Chat",
        "https://via.placeholder.com/300x200/17a2b8/ffffff?text=File+Sharing",
        "https://via.placeholder.com/300x200/6f42c1/ffffff?text=User+Profiles",
      ],
    },
  ] as Project[],

  contact: {
    email: "john.developer@example.com",
    phone: "+1 (234) 567-890",
    location: "San Francisco, CA",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    availability:
      "I'm currently available for freelance projects and full-time opportunities. I'm particularly interested in React, TypeScript, and full-stack development roles.",
  } as ContactInfo,
};

export default portfolioData;
