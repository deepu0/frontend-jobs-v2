export interface MockJob {
  id: string;
  title: string;
  company: string;
  company_logo?: string;
  location: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  skills: string[];
  salary?: string;
  job_type: string;
  is_remote: boolean;
  experience_level: string;
  link: string;
  posted_at: string;
  slug: string;
  company_description?: string;
  company_website?: string;
  company_size?: string;
  benefits?: string[];
}

export const MOCK_JOBS: MockJob[] = [
  {
    id: "1",
    title: "Senior React Developer",
    company: "Flipkart",
    company_logo: "F",
    location: "Bangalore, India",
    description:
      "We are looking for a Senior React Developer to join our frontend team at Flipkart. You will be responsible for building and maintaining high-performance web applications that serve millions of users daily. You'll work closely with product managers, designers, and backend engineers to deliver exceptional user experiences.\n\nAs a senior member of the team, you'll mentor junior developers, participate in architecture decisions, and drive best practices across the frontend organization.",
    requirements: [
      "5+ years of experience with React.js and modern JavaScript",
      "Strong understanding of React hooks, context, and state management",
      "Experience with TypeScript in production applications",
      "Proficiency in CSS-in-JS solutions or Tailwind CSS",
      "Experience with performance optimization and web vitals",
      "Strong understanding of RESTful APIs and GraphQL",
      "Bachelor's degree in Computer Science or equivalent experience",
    ],
    responsibilities: [
      "Build and maintain high-performance React applications",
      "Lead technical design discussions and code reviews",
      "Mentor junior developers and drive best practices",
      "Collaborate with cross-functional teams to deliver features",
      "Optimize application performance and user experience",
    ],
    skills: ["React", "TypeScript", "JavaScript", "Redux", "GraphQL", "CSS"],
    salary: "₹30L - ₹50L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Senior",
    link: "https://www.flipkart.com/careers",
    posted_at: "2026-02-10T10:00:00Z",
    slug: "senior-react-developer-flipkart",
    company_description:
      "Flipkart is India's leading e-commerce marketplace with over 450 million registered users. We're building the future of commerce in India.",
    company_website: "https://www.flipkart.com",
    company_size: "10,000+",
    benefits: [
      "Competitive salary and ESOPs",
      "Health insurance for family",
      "Flexible work hours",
      "Learning & development budget",
      "Free meals at office",
    ],
  },
  {
    id: "2",
    title: "Frontend Engineer - React Native",
    company: "Swiggy",
    company_logo: "S",
    location: "Bangalore, India",
    description:
      "Swiggy is looking for a Frontend Engineer specializing in React Native to help build our next-generation mobile experiences. You'll work on features used by millions of users ordering food, groceries, and more every day.\n\nThis role offers the opportunity to work on complex mobile applications with real-time features, animations, and performance-critical code.",
    requirements: [
      "3+ years of experience with React Native",
      "Strong JavaScript/TypeScript fundamentals",
      "Experience with native module integration (iOS/Android)",
      "Understanding of mobile app performance optimization",
      "Experience with state management (Redux/MobX/Zustand)",
      "Familiarity with CI/CD pipelines for mobile apps",
    ],
    responsibilities: [
      "Develop and maintain React Native mobile applications",
      "Implement pixel-perfect UI from design specifications",
      "Optimize app performance and reduce bundle size",
      "Write unit and integration tests",
      "Collaborate with native iOS and Android teams",
    ],
    skills: ["React Native", "TypeScript", "JavaScript", "Redux", "iOS", "Android"],
    salary: "₹20L - ₹35L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Mid-level",
    link: "https://careers.swiggy.com",
    posted_at: "2026-02-09T08:00:00Z",
    slug: "frontend-engineer-react-native-swiggy",
    company_description:
      "Swiggy is India's largest food delivery platform, also offering grocery delivery and more through Swiggy Instamart.",
    company_website: "https://www.swiggy.com",
    company_size: "5,000+",
    benefits: [
      "Competitive compensation",
      "Health and wellness benefits",
      "Swiggy One membership",
      "Flexible work policy",
      "Annual learning budget",
    ],
  },
  {
    id: "3",
    title: "Staff Frontend Engineer",
    company: "Razorpay",
    company_logo: "R",
    location: "Bangalore, India",
    description:
      "Razorpay is seeking a Staff Frontend Engineer to lead our payments dashboard team. You'll architect and build the tools that thousands of businesses use to manage their payments, settlements, and financial operations.\n\nThis is a high-impact role where you'll define the technical direction for our frontend platform and work on solving complex problems in the fintech space.",
    requirements: [
      "7+ years of frontend development experience",
      "Expert-level knowledge of React and TypeScript",
      "Experience building complex data-heavy dashboards",
      "Strong understanding of web security best practices",
      "Experience with micro-frontend architectures",
      "Track record of mentoring and leading teams",
    ],
    responsibilities: [
      "Define technical architecture for frontend platform",
      "Build scalable, secure payment dashboard interfaces",
      "Lead a team of frontend engineers",
      "Drive adoption of best practices and coding standards",
      "Collaborate with product and design teams on roadmap",
    ],
    skills: ["React", "TypeScript", "Next.js", "Micro-frontends", "Webpack", "Testing"],
    salary: "₹45L - ₹70L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Staff",
    link: "https://razorpay.com/careers",
    posted_at: "2026-02-11T12:00:00Z",
    slug: "staff-frontend-engineer-razorpay",
    company_description:
      "Razorpay is India's leading full-stack financial solutions company, powering payments for over 8 million businesses.",
    company_website: "https://razorpay.com",
    company_size: "3,000+",
    benefits: [
      "Top-of-market compensation + ESOPs",
      "Comprehensive health coverage",
      "Remote-friendly culture",
      "Conference and learning budget",
      "Wellness programs",
    ],
  },
  {
    id: "4",
    title: "Vue.js Developer",
    company: "Zerodha",
    company_logo: "Z",
    location: "Bangalore, India",
    description:
      "Zerodha is looking for a Vue.js Developer to work on our trading platforms. You'll build real-time, high-performance interfaces that handle millions of trades daily. Our tech stack is lean and efficient, and we value simplicity and performance above all.\n\nThis is a unique opportunity to work at India's largest stock broker and build tools that democratize financial markets.",
    requirements: [
      "3+ years of experience with Vue.js (Vue 3 preferred)",
      "Strong JavaScript fundamentals and ES6+",
      "Experience with real-time data (WebSockets)",
      "Understanding of financial markets is a plus",
      "Experience with charting libraries (D3.js, Chart.js)",
      "Strong CSS skills and responsive design experience",
    ],
    responsibilities: [
      "Build and maintain trading platform interfaces",
      "Implement real-time data visualization features",
      "Optimize for performance with large datasets",
      "Write clean, maintainable, and well-tested code",
      "Participate in code reviews and technical discussions",
    ],
    skills: ["Vue.js", "JavaScript", "WebSockets", "D3.js", "CSS", "HTML"],
    salary: "₹18L - ₹30L",
    job_type: "Full-time",
    is_remote: true,
    experience_level: "Mid-level",
    link: "https://zerodha.com/careers",
    posted_at: "2026-02-08T09:00:00Z",
    slug: "vuejs-developer-zerodha",
    company_description:
      "Zerodha is India's largest stock broker by active clients. We're a bootstrapped, profitable company that believes in building simple, elegant technology.",
    company_website: "https://zerodha.com",
    company_size: "1,200+",
    benefits: [
      "Competitive salary",
      "Fully remote work option",
      "Health insurance",
      "No bureaucracy - flat structure",
      "Work-life balance focused culture",
    ],
  },
  {
    id: "5",
    title: "Angular Developer",
    company: "Infosys",
    company_logo: "I",
    location: "Hyderabad, India",
    description:
      "Infosys is hiring an Angular Developer for our digital experience team. You'll work on enterprise-grade applications for global clients across banking, healthcare, and retail sectors.\n\nThis role offers exposure to large-scale projects and the opportunity to work with cutting-edge frontend technologies.",
    requirements: [
      "3+ years of experience with Angular (12+)",
      "Strong TypeScript skills",
      "Experience with RxJS and reactive programming",
      "Knowledge of Angular Material or PrimeNG",
      "Experience with unit testing (Jasmine/Karma)",
      "Understanding of CI/CD and DevOps practices",
    ],
    responsibilities: [
      "Develop enterprise Angular applications",
      "Implement complex business logic in the frontend",
      "Ensure code quality through testing and reviews",
      "Collaborate with global distributed teams",
      "Document technical solutions and architecture",
    ],
    skills: ["Angular", "TypeScript", "RxJS", "NgRx", "SCSS", "Jasmine"],
    salary: "₹12L - ₹22L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Mid-level",
    link: "https://www.infosys.com/careers",
    posted_at: "2026-02-07T11:00:00Z",
    slug: "angular-developer-infosys",
    company_description:
      "Infosys is a global leader in next-generation digital services and consulting, enabling clients in more than 56 countries to navigate their digital transformation.",
    company_website: "https://www.infosys.com",
    company_size: "300,000+",
    benefits: [
      "Health and life insurance",
      "Provident fund",
      "Training and certifications",
      "Global mobility opportunities",
      "Employee stock purchase plan",
    ],
  },
  {
    id: "6",
    title: "Frontend Lead - Next.js",
    company: "CRED",
    company_logo: "C",
    location: "Bangalore, India",
    description:
      "CRED is looking for a Frontend Lead to spearhead our web platform built on Next.js. You'll lead a team of talented engineers building beautiful, performant experiences for India's most creditworthy community.\n\nAt CRED, design and user experience are at the core of everything we build. You'll work closely with our world-class design team to push the boundaries of what's possible on the web.",
    requirements: [
      "6+ years of frontend development experience",
      "Deep expertise in Next.js and React ecosystem",
      "Experience leading frontend teams (3+ engineers)",
      "Strong eye for design and attention to detail",
      "Experience with animation libraries (Framer Motion, GSAP)",
      "Performance optimization expertise (Core Web Vitals)",
    ],
    responsibilities: [
      "Lead the frontend team and define technical strategy",
      "Architect and build the Next.js web platform",
      "Drive design system development and adoption",
      "Ensure exceptional performance and user experience",
      "Hire and mentor frontend engineers",
    ],
    skills: ["Next.js", "React", "TypeScript", "Framer Motion", "Tailwind CSS", "Node.js"],
    salary: "₹40L - ₹60L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Lead",
    link: "https://careers.cred.club",
    posted_at: "2026-02-11T14:00:00Z",
    slug: "frontend-lead-nextjs-cred",
    company_description:
      "CRED is a members-only credit card management platform that rewards its members for responsible financial behavior.",
    company_website: "https://cred.club",
    company_size: "1,000+",
    benefits: [
      "Top-tier compensation + ESOPs",
      "Premium health insurance",
      "CRED coins and rewards",
      "Beautiful office spaces",
      "Learning and growth opportunities",
    ],
  },
  {
    id: "7",
    title: "React Developer (Remote)",
    company: "Freshworks",
    company_logo: "F",
    location: "Chennai, India",
    description:
      "Freshworks is hiring a React Developer to work on our suite of business software products. This is a fully remote position open to candidates across India.\n\nYou'll work on building intuitive interfaces for our CRM, helpdesk, and marketing automation products used by over 60,000 businesses worldwide.",
    requirements: [
      "3-5 years of experience with React.js",
      "Proficiency in JavaScript and TypeScript",
      "Experience with state management solutions",
      "Knowledge of testing frameworks (Jest, React Testing Library)",
      "Experience with design systems and component libraries",
      "Good communication skills for remote collaboration",
    ],
    responsibilities: [
      "Build reusable React components and features",
      "Contribute to the shared design system",
      "Write comprehensive unit and integration tests",
      "Participate in sprint planning and retrospectives",
      "Collaborate with remote team members across time zones",
    ],
    skills: ["React", "TypeScript", "JavaScript", "Jest", "Storybook", "CSS"],
    salary: "₹15L - ₹28L",
    job_type: "Full-time",
    is_remote: true,
    experience_level: "Mid-level",
    link: "https://www.freshworks.com/careers",
    posted_at: "2026-02-10T06:00:00Z",
    slug: "react-developer-remote-freshworks",
    company_description:
      "Freshworks makes business software that people love to use. Our products are used by over 60,000 businesses worldwide.",
    company_website: "https://www.freshworks.com",
    company_size: "5,000+",
    benefits: [
      "Fully remote work",
      "Competitive salary",
      "Health insurance",
      "Stock options",
      "Home office setup allowance",
    ],
  },
  {
    id: "8",
    title: "Junior Frontend Developer",
    company: "Meesho",
    company_logo: "M",
    location: "Bangalore, India",
    description:
      "Meesho is looking for a Junior Frontend Developer to join our growing engineering team. This is a great opportunity for early-career developers who want to work on products that impact millions of small businesses and entrepreneurs across India.\n\nYou'll receive mentorship from senior engineers and have the opportunity to grow rapidly in a fast-paced startup environment.",
    requirements: [
      "0-2 years of experience in frontend development",
      "Good understanding of HTML, CSS, and JavaScript",
      "Familiarity with React.js or any modern framework",
      "Basic understanding of version control (Git)",
      "Eagerness to learn and grow",
      "Bachelor's degree in CS/IT or equivalent",
    ],
    responsibilities: [
      "Build UI components under guidance of senior engineers",
      "Fix bugs and improve existing features",
      "Write clean, readable code with proper documentation",
      "Participate in code reviews and learn best practices",
      "Contribute to team knowledge sharing sessions",
    ],
    skills: ["JavaScript", "React", "HTML", "CSS", "Git"],
    salary: "₹8L - ₹14L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Junior",
    link: "https://meesho.io/careers",
    posted_at: "2026-02-09T15:00:00Z",
    slug: "junior-frontend-developer-meesho",
    company_description:
      "Meesho is India's fastest-growing e-commerce platform, enabling millions of small businesses to sell online.",
    company_website: "https://meesho.com",
    company_size: "2,000+",
    benefits: [
      "Competitive salary for freshers",
      "Health insurance",
      "Mentorship program",
      "Fast career growth",
      "Free meals and snacks",
    ],
  },
  {
    id: "9",
    title: "UI Engineer - Design Systems",
    company: "PhonePe",
    company_logo: "P",
    location: "Bangalore, India",
    description:
      "PhonePe is hiring a UI Engineer to work on our design system team. You'll build and maintain the component library that powers all of PhonePe's web applications, ensuring consistency and quality across our products.\n\nThis role is perfect for someone who is passionate about design systems, accessibility, and building reusable components at scale.",
    requirements: [
      "4+ years of frontend development experience",
      "Experience building and maintaining design systems",
      "Expert-level CSS/SCSS skills",
      "Experience with Storybook and component documentation",
      "Strong understanding of accessibility (WCAG 2.1)",
      "Experience with React and TypeScript",
    ],
    responsibilities: [
      "Build and maintain the PhonePe design system",
      "Create accessible, reusable UI components",
      "Write comprehensive documentation and usage guides",
      "Collaborate with designers on component specifications",
      "Drive adoption of the design system across teams",
    ],
    skills: ["React", "TypeScript", "CSS", "Storybook", "Accessibility", "Design Systems"],
    salary: "₹25L - ₹40L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Senior",
    link: "https://www.phonepe.com/careers",
    posted_at: "2026-02-08T13:00:00Z",
    slug: "ui-engineer-design-systems-phonepe",
    company_description:
      "PhonePe is India's leading digital payments platform with over 500 million registered users.",
    company_website: "https://www.phonepe.com",
    company_size: "5,000+",
    benefits: [
      "Competitive compensation",
      "Health and wellness benefits",
      "Learning budget",
      "Flexible work hours",
      "Team outings and events",
    ],
  },
  {
    id: "10",
    title: "Frontend Developer - Contract",
    company: "Atlassian",
    company_logo: "A",
    location: "Bangalore, India",
    description:
      "Atlassian is looking for a contract Frontend Developer to work on our Jira and Confluence products. This is a 12-month contract with the possibility of conversion to full-time.\n\nYou'll work with a global team building collaboration tools used by millions of teams worldwide.",
    requirements: [
      "3+ years of frontend development experience",
      "Strong React and TypeScript skills",
      "Experience with large-scale web applications",
      "Familiarity with Atlassian Design System is a plus",
      "Experience with performance profiling and optimization",
      "Good communication skills for global team collaboration",
    ],
    responsibilities: [
      "Develop features for Jira and Confluence web apps",
      "Collaborate with designers and product managers",
      "Write unit and integration tests",
      "Participate in code reviews",
      "Contribute to technical documentation",
    ],
    skills: ["React", "TypeScript", "JavaScript", "Testing", "CSS", "Performance"],
    salary: "₹20L - ₹35L",
    job_type: "Contract",
    is_remote: true,
    experience_level: "Mid-level",
    link: "https://www.atlassian.com/company/careers",
    posted_at: "2026-02-06T10:00:00Z",
    slug: "frontend-developer-contract-atlassian",
    company_description:
      "Atlassian builds collaboration tools like Jira, Confluence, and Trello that help teams work better together.",
    company_website: "https://www.atlassian.com",
    company_size: "10,000+",
    benefits: [
      "Competitive contract rate",
      "Remote work flexibility",
      "Access to Atlassian tools and resources",
      "Potential for full-time conversion",
      "Global team exposure",
    ],
  },
  {
    id: "11",
    title: "Senior Angular Developer",
    company: "Google",
    company_logo: "G",
    location: "Hyderabad, India",
    description:
      "Google is hiring a Senior Angular Developer for our Cloud Console team in Hyderabad. You'll work on building the management interfaces for Google Cloud Platform, used by millions of developers and enterprises worldwide.\n\nThis is an opportunity to work on Angular at the company that created it, with access to the framework team and cutting-edge tooling.",
    requirements: [
      "5+ years of experience with Angular",
      "Expert TypeScript and RxJS skills",
      "Experience with large-scale enterprise applications",
      "Strong understanding of web performance",
      "Experience with testing (unit, integration, e2e)",
      "Bachelor's or Master's in Computer Science",
    ],
    responsibilities: [
      "Build and maintain Google Cloud Console interfaces",
      "Collaborate with the Angular framework team",
      "Drive performance improvements across the platform",
      "Mentor team members and conduct code reviews",
      "Contribute to internal Angular tooling and libraries",
    ],
    skills: ["Angular", "TypeScript", "RxJS", "Material Design", "Testing", "GCP"],
    salary: "₹50L - ₹80L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Senior",
    link: "https://careers.google.com",
    posted_at: "2026-02-11T08:00:00Z",
    slug: "senior-angular-developer-google",
    company_description:
      "Google's mission is to organize the world's information and make it universally accessible and useful.",
    company_website: "https://www.google.com",
    company_size: "180,000+",
    benefits: [
      "Industry-leading compensation",
      "Comprehensive health coverage",
      "Free meals and wellness facilities",
      "20% time for personal projects",
      "Generous parental leave",
    ],
  },
  {
    id: "12",
    title: "Full Stack Developer (React + Node)",
    company: "Zomato",
    company_logo: "Z",
    location: "Gurgaon, India",
    description:
      "Zomato is looking for a Full Stack Developer with strong React and Node.js skills. You'll work on our restaurant partner platform, building tools that help restaurants manage their online presence, orders, and analytics.\n\nThis role requires someone comfortable working across the stack but with a strong frontend focus.",
    requirements: [
      "3-5 years of full-stack development experience",
      "Strong React.js and Node.js skills",
      "Experience with PostgreSQL or MongoDB",
      "Understanding of RESTful API design",
      "Experience with cloud services (AWS/GCP)",
      "Knowledge of Docker and containerization",
    ],
    responsibilities: [
      "Build full-stack features for restaurant partner platform",
      "Design and implement RESTful APIs",
      "Optimize database queries and application performance",
      "Deploy and monitor applications in production",
      "Collaborate with product and design teams",
    ],
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker"],
    salary: "₹18L - ₹32L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Mid-level",
    link: "https://www.zomato.com/careers",
    posted_at: "2026-02-07T14:00:00Z",
    slug: "full-stack-developer-react-node-zomato",
    company_description:
      "Zomato is one of India's leading food technology companies, connecting customers with restaurants for food delivery and dining out.",
    company_website: "https://www.zomato.com",
    company_size: "5,000+",
    benefits: [
      "Competitive salary",
      "Zomato Pro membership",
      "Health insurance",
      "Flexible work hours",
      "Team events and hackathons",
    ],
  },
  {
    id: "13",
    title: "React Native Developer (Remote)",
    company: "Paytm",
    company_logo: "P",
    location: "Noida, India",
    description:
      "Paytm is hiring a React Native Developer to work on our consumer-facing mobile applications. This is a remote-friendly position where you'll build features for one of India's most-used fintech apps.\n\nYou'll work on payments, banking, and commerce features that serve hundreds of millions of users.",
    requirements: [
      "3+ years of React Native experience",
      "Published apps on App Store and Play Store",
      "Experience with native module bridging",
      "Strong debugging and performance optimization skills",
      "Experience with payment/fintech apps is a plus",
      "Knowledge of mobile security best practices",
    ],
    responsibilities: [
      "Develop and maintain React Native mobile applications",
      "Implement payment and banking features",
      "Optimize app performance and startup time",
      "Collaborate with native iOS and Android teams",
      "Ensure security best practices in financial features",
    ],
    skills: ["React Native", "JavaScript", "TypeScript", "iOS", "Android", "Redux"],
    salary: "₹22L - ₹38L",
    job_type: "Full-time",
    is_remote: true,
    experience_level: "Mid-level",
    link: "https://paytm.com/careers",
    posted_at: "2026-02-10T11:00:00Z",
    slug: "react-native-developer-remote-paytm",
    company_description:
      "Paytm is India's leading digital payments and financial services company with over 300 million users.",
    company_website: "https://paytm.com",
    company_size: "8,000+",
    benefits: [
      "Competitive salary",
      "Remote work option",
      "Health and life insurance",
      "Stock options",
      "Annual performance bonus",
    ],
  },
  {
    id: "14",
    title: "Frontend Intern",
    company: "Groww",
    company_logo: "G",
    location: "Bangalore, India",
    description:
      "Groww is offering a Frontend Internship for students and recent graduates passionate about building great user interfaces. You'll work alongside experienced engineers on real product features.\n\nThis is a 6-month internship with the possibility of a full-time offer based on performance.",
    requirements: [
      "Currently pursuing or recently completed B.Tech/B.E. in CS/IT",
      "Basic knowledge of HTML, CSS, and JavaScript",
      "Familiarity with React.js is a plus",
      "Strong problem-solving skills",
      "Eagerness to learn and contribute",
      "Available for 6 months full-time",
    ],
    responsibilities: [
      "Build UI components and features under mentorship",
      "Learn and apply frontend best practices",
      "Participate in team standups and sprint ceremonies",
      "Write documentation for implemented features",
      "Present work in team demos",
    ],
    skills: ["JavaScript", "HTML", "CSS", "React", "Git"],
    salary: "₹40K - ₹60K/month",
    job_type: "Internship",
    is_remote: false,
    experience_level: "Intern",
    link: "https://groww.in/careers",
    posted_at: "2026-02-09T09:00:00Z",
    slug: "frontend-intern-groww",
    company_description:
      "Groww is India's fastest-growing investment platform, making investing accessible to millions of Indians.",
    company_website: "https://groww.in",
    company_size: "1,500+",
    benefits: [
      "Stipend",
      "Mentorship from senior engineers",
      "Certificate of completion",
      "Full-time offer possibility",
      "Free lunch at office",
    ],
  },
  {
    id: "15",
    title: "Senior Frontend Engineer (Remote)",
    company: "Postman",
    company_logo: "P",
    location: "Remote, India",
    description:
      "Postman is hiring a Senior Frontend Engineer to work on our API development platform. You'll build features that help millions of developers design, test, and document their APIs.\n\nThis is a fully remote position. We believe in async-first communication and trust our engineers to manage their own time.",
    requirements: [
      "5+ years of frontend development experience",
      "Expert React and TypeScript skills",
      "Experience building developer tools or technical products",
      "Strong understanding of API technologies (REST, GraphQL, gRPC)",
      "Experience with Electron or desktop app development is a plus",
      "Excellent written communication skills",
    ],
    responsibilities: [
      "Build features for the Postman web and desktop apps",
      "Improve developer experience and productivity",
      "Collaborate with a globally distributed team",
      "Drive technical decisions and architecture",
      "Contribute to open-source projects",
    ],
    skills: ["React", "TypeScript", "Electron", "Node.js", "GraphQL", "Testing"],
    salary: "₹35L - ₹55L",
    job_type: "Full-time",
    is_remote: true,
    experience_level: "Senior",
    link: "https://www.postman.com/careers",
    posted_at: "2026-02-11T16:00:00Z",
    slug: "senior-frontend-engineer-remote-postman",
    company_description:
      "Postman is the world's leading API platform, used by over 30 million developers and 500,000 organizations worldwide.",
    company_website: "https://www.postman.com",
    company_size: "1,000+",
    benefits: [
      "Fully remote work",
      "Competitive global compensation",
      "Health insurance",
      "Home office budget",
      "Unlimited PTO",
    ],
  },
  {
    id: "16",
    title: "JavaScript Developer",
    company: "Ola",
    company_logo: "O",
    location: "Mumbai, India",
    description:
      "Ola is looking for a JavaScript Developer to work on our rider and driver web applications. You'll build real-time features for ride tracking, payments, and user management.\n\nThis role requires strong vanilla JavaScript skills along with modern framework experience.",
    requirements: [
      "2-4 years of JavaScript development experience",
      "Strong understanding of vanilla JavaScript and DOM APIs",
      "Experience with React or Vue.js",
      "Knowledge of WebSocket and real-time communication",
      "Experience with maps and geolocation APIs",
      "Understanding of progressive web apps (PWA)",
    ],
    responsibilities: [
      "Build real-time web features for ride-hailing platform",
      "Implement map-based interfaces and tracking",
      "Optimize web app performance for low-end devices",
      "Build progressive web app features",
      "Collaborate with mobile and backend teams",
    ],
    skills: ["JavaScript", "React", "WebSockets", "Maps API", "PWA", "CSS"],
    salary: "₹14L - ₹24L",
    job_type: "Full-time",
    is_remote: false,
    experience_level: "Mid-level",
    link: "https://www.olacabs.com/careers",
    posted_at: "2026-02-06T12:00:00Z",
    slug: "javascript-developer-ola",
    company_description:
      "Ola is India's largest ride-hailing company, also expanding into electric vehicles and financial services.",
    company_website: "https://www.olacabs.com",
    company_size: "4,000+",
    benefits: [
      "Competitive salary",
      "Ola ride credits",
      "Health insurance",
      "Flexible work hours",
      "Career growth opportunities",
    ],
  },
];

export const CATEGORIES = [
  { name: "React", slug: "react", count: 7 },
  { name: "Vue.js", slug: "vue", count: 2 },
  { name: "Angular", slug: "angular", count: 3 },
  { name: "TypeScript", slug: "typescript", count: 8 },
  { name: "JavaScript", slug: "javascript", count: 10 },
  { name: "Next.js", slug: "nextjs", count: 3 },
  { name: "React Native", slug: "react-native", count: 2 },
  { name: "Remote", slug: "remote", count: 5 },
];

export const LOCATIONS = [
  "Bangalore",
  "Mumbai",
  "Hyderabad",
  "Delhi",
  "Gurgaon",
  "Chennai",
  "Noida",
  "Remote",
];

export const EXPERIENCE_LEVELS = ["Intern", "Junior", "Mid-level", "Senior", "Staff", "Lead"];

export const JOB_TYPES = ["Full-time", "Contract", "Internship", "Part-time"];

export function getJobBySlug(slug: string): MockJob | undefined {
  return MOCK_JOBS.find((job) => job.slug === slug);
}

export function filterJobs(params: {
  query?: string;
  location?: string;
  experience?: string;
  jobType?: string;
  isRemote?: boolean;
  skill?: string;
}): MockJob[] {
  let filtered = [...MOCK_JOBS];

  if (params.query) {
    const q = params.query.toLowerCase();
    filtered = filtered.filter(
      (job) =>
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.skills.some((s) => s.toLowerCase().includes(q))
    );
  }

  if (params.location) {
    const loc = params.location.toLowerCase();
    filtered = filtered.filter((job) => job.location.toLowerCase().includes(loc));
  }

  if (params.experience) {
    filtered = filtered.filter((job) => job.experience_level === params.experience);
  }

  if (params.jobType) {
    filtered = filtered.filter((job) => job.job_type === params.jobType);
  }

  if (params.isRemote) {
    filtered = filtered.filter((job) => job.is_remote);
  }

  if (params.skill) {
    const skill = params.skill.toLowerCase();
    filtered = filtered.filter((job) =>
      job.skills.some((s) => s.toLowerCase().includes(skill)) ||
      job.title.toLowerCase().includes(skill)
    );
  }

  return filtered.sort(
    (a, b) => new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
  );
}
