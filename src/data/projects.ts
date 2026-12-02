import Cubby from "../assets/CubbyPreview.png";
import SVNHS from "../assets/SVNHS-ATMS.png";
import XChango from "../assets/XChango-preview.png";

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  previewImage: string;
  technologies: string[];
  category: "Full Stack" | "Frontend" | "Backend" | "AI & Tools";
  featured: boolean;
  projectStage?: "MVP" | "In Development" | "Completed";
  githubUrl: string;
  liveUrl?: string;
  liveDemo?: {
    url: string;
    accounts: {
      role: string;
      email: string;
      password: string;
    }[];
  };
  overview: string;
  problem: string;
  goals: string[];
  keyFeatures: string[];
  architecture: string;
  challenges: string;
  solutions: string;
  futureImprovements: string[];
}

export const projectsData: Project[] = [
  // ATMS Project
  {
    slug: "automated-attendance-management-system",
    title:
      "Automated Attendance Management System with Face Recognition and Anti-Spoofing",
    shortDescription:
      "A multi-role, session-based attendance management platform featuring optimized face recognition, liveness detection, anti-spoofing validation, and student attendance monitoring.",

    previewImage: SVNHS,

    technologies: [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "React",
      "JavaScript",
      "Python",
      "FastAPI",
      "InsightFace",
      "ONNX Runtime",
      "OpenCV",
      "PostgreSQL",
      "Docker",
      "Render",
      "Modal",
    ],

    category: "Full Stack",
    featured: true,
    projectStage: "MVP",

    githubUrl: "https://github.com/ImSeanStaAna10/SVNHS-AMS-Face-Recognition",

    liveUrl: "https://svnhs-atms-system.onrender.com/login",

    liveDemo: {
      url: "https://svnhs-atms-system.onrender.com/login",
      accounts: [
        {
          role: "Super Admin",
          email: "superadmin@attendance.com",
          password: "superadmin123",
        },
        {
          role: "Councilor",
          email: "councilor@attendance.com",
          password: "councilor123",
        },
        {
          role: "Class Adviser",
          email: "johndoe@gmail.com",
          password: "johndoe123",
        },
      ],
    },

    overview:
      "Developed a multi-role, session-based Automated Attendance Management System that streamlines student attendance through optimized face recognition and anti-spoofing technology. The platform provides hierarchical access for Heads of School, Department Heads, and Advisers, with dedicated administrative capabilities for each role. It integrates a Python-based machine learning service for face detection, face embedding generation, identity verification, and liveness detection. Additional features include section-based enrollment validation, attendance analytics, automatically saved attendance records and reports, email notifications, parent-teacher communication, and accessibility-focused voice assistance.",

    problem:
      "Traditional attendance monitoring can be time-consuming and difficult to manage across multiple departments, sections, and classrooms. Manual processes also make it challenging to maintain accurate attendance records, prevent duplicate or unauthorized attendance attempts, monitor student absenteeism, and communicate attendance concerns to parents. The project aimed to address these challenges through a centralized, automated, and role-based attendance management platform.",

    goals: [
      "Centralize attendance management across multiple departments, sections, and advisers.",
      "Automate student attendance recording through face recognition and identity verification.",
      "Optimize face detection, face embedding generation, and liveness detection to improve recognition efficiency and reduce attendance processing time.",
      "Implement anti-spoofing validation to assess whether the captured face comes from a legitimate person in front of the camera rather than a spoofed image.",
      "Validate student identity and section enrollment to prevent unauthorized attendance and duplicate records across sections.",
      "Implement hierarchical role-based access with dedicated functionalities for each administrative level.",
      "Provide attendance analytics and reporting to help identify students at risk due to frequent absences.",
      "Improve communication between advisers and parents through email notifications and replies.",
      "Support accessibility through voice assistance during the face recognition process.",
    ],

    keyFeatures: [
      "Multi-role access control for Heads of School, Department Heads, and Advisers.",
      "Session-based attendance management with configurable automatic and manual session settings.",
      "Automated student attendance through face detection, face embeddings, and identity verification.",
      "Optimized face recognition and liveness detection workflows to reduce processing time during attendance.",
      "Anti-spoofing validation that checks the legitimacy of the captured face and helps detect attempts to use spoofed images instead of a live person.",
      "Face identity verification across sections, ensuring that students can only record attendance in sections where they are enrolled.",
      "Duplicate attendance prevention through centralized identity and enrollment validation.",
      "Manual attendance fallback for exceptional cases involving twins or students with highly similar facial appearances.",
      "Voice assistance during face recognition to support accessibility, including students who may benefit from audio guidance.",
      "Department-level management of sections, adviser assignments, and attendance monitoring.",
      "Attendance analytics and identification of students at risk due to frequent absences.",
      "Automatically saved attendance session records and reports.",
      "Email notifications and parent-teacher communication through email replies.",
      "Filtering and pagination for managing attendance records and student data.",
    ],

    architecture:
      "Implemented using Layered Architecture with a Model-Service-Controller pattern, following object-oriented programming principles. The Spring Boot backend handles application logic, business operations, role-based access, and database interactions through Spring Data JPA. The React frontend communicates with the backend through APIs. A separate Python-based machine learning service, built with FastAPI, integrates InsightFace, ONNX Runtime, and OpenCV to handle face detection, face embedding generation, identity recognition, and anti-spoofing/liveness detection. The machine learning workflows were optimized to reduce unnecessary processing and improve the efficiency of the attendance recognition process. The frontend and backend are deployed on Render, while the machine learning service is deployed on Modal. Docker was used for containerization.",

    challenges:
      "Developing an efficient face recognition and anti-spoofing workflow while maintaining reliable identity verification during real-world attendance sessions. Additional challenges included distinguishing students with highly similar facial appearances, validating enrollment across different sections, preventing duplicate attendance records, and implementing a hierarchical permission system for multiple administrative roles. The system also needed to accommodate exceptional recognition cases without unnecessarily interrupting the attendance process.",

    solutions:
      "Integrated a dedicated Python-based machine learning service using pretrained and fine-tuned models with InsightFace, ONNX Runtime, and OpenCV. Worked on optimizing face detection, face embedding generation, and anti-spoofing/liveness detection to improve processing efficiency and reduce recognition time. Implemented identity and section enrollment validation to ensure that a recognized student can only record attendance in their assigned section and to prevent duplicate or unauthorized attendance attempts. Added manual attendance verification as a fallback for exceptional cases, particularly when students have highly similar facial appearances, such as twins. Combined these capabilities with configurable attendance sessions, role-specific functionalities, automated record saving, analytics, and email-based communication.",

    futureImprovements: [
      "Expand the platform into a community-based attendance management solution that can support multiple schools and educational institutions.",
      "Introduce configurable institutional settings to accommodate different school policies and attendance workflows.",
      "Further improve face recognition accuracy, processing efficiency, and liveness detection reliability.",
      "Enhance accessibility features and voice-assisted interactions.",
      "Expand analytics and reporting capabilities for more comprehensive student attendance insights.",
    ],
  },

  // Cubby Project
  {
    slug: "cubby-personal-digital-cabinet",
    title: "Cubby — Personal Digital Cabinet",

    shortDescription:
      "A cabinet-inspired full-stack content organizer for saving, managing, and organizing links, notes, images, and screenshots, with an upcoming AI-powered image analysis service.",

    previewImage: Cubby,

    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Axios",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Vitest",
      "Python",
      "FastAPI",
      "Docker",
      "Render",
    ],

    category: "Full Stack",
    featured: true,
    projectStage: "In Development",

    githubUrl: "https://github.com/ImSeanStaAna10/Cubby",

    liveUrl: "https://cubby-my-personal-cabinet.onrender.com",

    overview:
      "Developed a cabinet-inspired full-stack content organizer designed to provide a personal space for saving and managing digital content. Users can create customizable cabinets and shelves to organize links, notes, images, and screenshots into structured collections. The frontend uses React, TypeScript, and TanStack Query for server-state management, with Axios handling API communication. The backend is built with Node.js and Express, using Prisma ORM and PostgreSQL hosted on Supabase. Supabase Storage handles media files separately from relational database records. A dedicated Python and FastAPI service is also in development to introduce AI-powered image and screenshot analysis.",

    problem:
      "Digital content is often scattered across browser tabs, bookmarks, folders, and different applications, making it difficult to organize and retrieve information. Managing different content types in separate platforms also creates unnecessary friction when revisiting saved resources. The project addresses these challenges through a centralized, cabinet-inspired organization system while exploring the architectural requirements of relational data management, external media storage, server-state caching, and future AI service integration.",

    goals: [
      "Create an intuitive cabinet-style interface with dedicated compartments for organizing links, notes, images, and screenshots.",
      "Practice relational database modeling and ERD design using PostgreSQL, Prisma ORM, and database migrations.",
      "Separate binary media storage from relational data using Supabase Storage and PostgreSQL metadata references.",
      "Implement efficient server-state management and caching using TanStack Query with Axios.",
      "Establish automated API quality checks and testing workflows using Vitest and GitHub Actions.",
      "Prepare a modular backend architecture for future integration with a Python and FastAPI AI service.",
    ],

    keyFeatures: [
      "Cabinet-inspired content organization with customizable cabinets and shelves.",
      "Centralized organization of links, notes, images, and screenshots.",
      "React, TypeScript, Vite, and Tailwind CSS frontend.",
      "TanStack Query integration for asynchronous server-state management and caching.",
      "Node.js and Express REST API with TypeScript.",
      "PostgreSQL relational database managed through Prisma ORM and Supabase.",
      "Supabase Authentication and Storage integration.",
      "Separate media file storage and relational metadata management.",
      "Vitest automated testing and GitHub Actions CI workflows.",
      "Docker-based API containerization and Render deployment workflow.",
      "In-development Python and FastAPI service for AI-powered image and screenshot analysis.",
    ],

    architecture:
      "Structured around a modular full-stack architecture documented in ADR-001. The frontend uses React, TypeScript, Vite, and Tailwind CSS, with TanStack Query managing server state and Axios handling HTTP requests. The main backend runs on Node.js, Express, and TypeScript, using Prisma ORM to manage relational data in PostgreSQL hosted on Supabase. Supabase also provides authentication and object storage, keeping uploaded media files separate from structured database records. A dedicated Python and FastAPI service is being developed for future AI-powered image and screenshot analysis, maintaining a separate service boundary from the core backend. Docker supports containerization, while GitHub Actions and Render support automated quality checks and deployment workflows.",

    challenges:
      "Designing normalized relational database schemas and managing Prisma migrations while keeping binary media files outside the database. Additional challenges included separating frontend server state from local UI state, maintaining predictable data fetching and caching behavior, coordinating monorepo paths and Docker build contexts, and configuring automated CI checks and Render deployments. The project also required careful planning of service boundaries, communication, and error handling ahead of integrating the Python-based AI image analysis service.",

    solutions:
      "Implemented PostgreSQL with Prisma ORM for relational data management and Supabase Storage for media files, storing file references and metadata in the database. Integrated TanStack Query and Axios to separate server-state management from frontend presentation and local interaction state. Configured GitHub Actions workflows with an ephemeral PostgreSQL test service to support automated backend validation and testing. Aligned monorepo configurations, Docker build contexts, and deployment workflows to support Render deployments. Established a dedicated Python and FastAPI service boundary to keep future AI image-processing responsibilities independent of the core backend.",

    futureImprovements: [
      "Complete the Python and FastAPI integration for AI-powered image and screenshot analysis.",
      "Implement automated image tagging, content extraction, and intelligent search.",
      "Improve filtering, sorting, and content discovery across cabinets and shelves.",
      "Strengthen service-to-service communication, error handling, and deployment resilience.",
      "Expand automated test coverage and improve production readiness.",
    ],
  },

  // Xchango - Thesis
  // XChango Project
  {
    slug: "xchango-barter-trading-platform",
    title: "XChango — Barter-Based Trading Platform",

    shortDescription:
      "A thesis project: a barter-based mobile trading platform for pre-loved and second-hand items, with user verification, real-time chat, trade tracking, ML-powered categorization and OCR, and meet-up or user-arranged shipping options. Developed by Sean Chandrick Sta Ana (Backend/ML Developer), Christian Mark Sison (UI/UX & Frontend Developer), Shane Khirzten Agor (UI/UX & Project Manager), and Andrei Custodio (Development & Documentation Support).",

    previewImage: XChango,

    technologies: [
      "React Native",
      "Expo",
      "JavaScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Python",
      "FastAPI",
      "Google SSO",
      "Figma",
    ],

    category: "Full Stack",
    featured: true,
    projectStage: "Completed",

    githubUrl: "https://github.com/SHANIHEY/Xchango_app.git", // TODO: add repo link

    liveUrl: "", // TODO: add link if there is one

    overview:
      'Developed XChango as a thesis project titled "XChango: Design and Implementation of a Barter-Based Trading Platform for Pre-loved and Second-hand Items." It is a mobile trading platform where users exchange goods item-for-item instead of paying for them. Users can post items, browse listings by category, send trade requests, negotiate through real-time chat, and complete trades through either an in-person meet-up or shipping arranged by the traders themselves. Trust is built into the platform through user verification, trade tracking, and a community-based rating system. The mobile app is built with React Native and Expo, the interface was designed in Figma, and the backend runs on Node.js and Express.js in JavaScript. Contributed as the Backend Developer and ML Developer of the research team.',

    problem:
      "Digital commerce has made trading convenient, but it has also brought scams, a lack of trust, and limited support for bartering. Most platforms focus only on money-based transactions, leaving no secure system for item-for-item exchanges, and people are often hesitant to use them in local contexts where trust-based relationships matter. XChango addresses this gap with a safe, community-centered platform that revives the spirit of community bartering in a digital setting while promoting sustainability, cost savings, and trust.",

    goals: [
      "Design a user-friendly application where anyone with an internet connection can post items for trade, view listings, and connect with others in their community.",
      "Develop an item-for-item trade feature that lets users exchange goods directly without monetary transactions.",
      "Integrate two exchange methods: in-person meet-ups for direct handovers, and shipping handled by the traders through their preferred courier or delivery service.",
      "Develop a community-based local verification mechanism that lets users verify the authenticity of profiles.",
      "Collect data on user satisfaction, transactions, and verification feedback during platform testing to improve trust, usability, and security.",
      "Evaluate the system's effectiveness and user experience through a pilot implementation with structured feedback collection and analysis.",
    ],

    keyFeatures: [
      "Item listings with category browsing, search, and favorites.",
      "Item-for-item trade requests and offers that can be accepted, rejected, or cancelled with a reason.",
      "Real-time messaging for trade negotiations, plus a customer service chat with the XChango team.",
      "Two exchange options: in-person meet-ups with map-based meet-up details, and user-arranged shipping through a preferred courier.",
      "Trade tracking for both exchange flows, from preparing to completed.",
      "Sign-up and login with email and password or Google SSO.",
      "User verification with in-app notifications for submission and approval status.",
      "Community-based rating system and a Top Traders leaderboard.",
      "Support for item-for-item trades and donations of second-hand items.",
      "Trade notifications and an option to report items.",
      "React Native and Expo mobile app with the UI/UX designed in Figma.",
      "Node.js and Express.js backend written in JavaScript, with a PostgreSQL database.",
      "Machine learning features for automatic categorization, classification, and OCR, built with Python and FastAPI.",
    ],

    architecture:
      "Structured as a client-server architecture. The mobile client is built with React Native and Expo, and the interface was designed and prototyped in Figma before implementation. The backend runs on Node.js and Express.js in JavaScript, uses PostgreSQL as its database, and supports the platform's core trading workflows, including authentication with Google SSO, trade requests, messaging, verification, notifications, and trade tracking for both meet-up and shipping exchanges. The machine learning features, covering automatic categorization, classification, and OCR, are built with Python and FastAPI.",

    challenges:
      "Building trust into a platform with no payment layer, where scams and unreliable traders are the main risk. The system also had to support two different exchange flows, meet-ups and user-arranged shipping, each with its own tracking stages, while keeping requests, negotiation, and status updates consistent for both traders. Community-based verification depends on active user participation, which may be limited at launch, and logistics such as shipping costs and dispute resolution rely on user cooperation and external arrangements.",

    solutions:
      "Introduced user verification and a community-based rating system to give traders a way to judge each other's credibility. Modeled trades as tracked workflows with separate meet-up and shipping stages so both parties can follow progress from request to completion. Added real-time messaging so traders can negotiate and agree on terms before exchanging items. Kept the scope to basic item-for-item trades and donations, with logistics handled by the traders, which keeps the platform flexible while the pilot evaluates usability, trust, and security.",

    futureImprovements: [
      "Support complex trades such as multi-party and multi-item exchanges.",
      "Grow participation in community-based verification beyond launch.",
      "Add platform-level support for shipping logistics and dispute resolution.",
      "Improve accessibility for users with limited internet access or digital literacy.",
      "Refine the platform based on pilot feedback and evaluation results.",
    ],
  },
];
