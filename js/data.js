// All editable content lives here. Change this file to update the site.
const DATA = {
  roles: ["Software engineer.", "Full stack developer.", "Mobile developer."],

  stats: [
    { value: 6, label: "Projects completed" },
    { value: 2, label: "Professional positions" },
    { value: 5, label: "Internships" },
    { value: 8, label: "Certificates" },
  ],

  experience: [
    {
      date: "Jul 2023 – Today",
      title:
        "Web & Mobile Developer (React, Next.js, Node.js, React Native, Python)",
      place: "SBG TECHELECTRO",
      points: [
        "Analyzed functional and technical requirements to design and deliver scalable web and mobile solutions.",
        "Ongoing frontend development and maintenance of the company's websites, with a focus on React and Next.js.",
        "Developed backend services using Node.js (Prisma ORM), Python (Django/Flask), Redis and data validation using Zod.",
        "Tested, validated, and integrated APIs using Postman and Swagger.",
        "Deployments microservices-based architectures on Ubuntu and DigitalOcean infrastructure using Nginx, Gunicorn, Docker and Portainer, implemented SSL certificates and HTTPS security policies, and established CI/CD pipelines and github actions.",
        "Developed cross-platform mobile applications with React Native for Android and iOS, including real-time notifications, OTP authentication, user profile management, Bluetooth Low Energy (BLE) connectivity, push notifications (FCM & APNs), native builds with EAS, and application publishing through Google Play Console and Apple App Store Connect.",
        "Publication on Google Play Console & App Store Connect (TestFlight, beta testing).",
        "Flask web application: device connection, real-time dashboard, integrated application store, embedded code deployment.",
        "Creation, deployment and integration of a ClickHouse database for IoT time-series data, built for scalability and fast analytics.",
        "Version control and team collaboration with Git, Gitlab and GitHub.",
        "Agile (Scrum) methodology to ensure continuous project delivery and iteration.",
      ],
    },
    {
      date: "Oct 2022 – May 2023",
      title: "Backend developer (Python Django)",
      place: "CARNELIAN DIGITAL INNOVATION",
      points: [
        "Analysis of business and technical requirements to design appropriate solutions.",
        "Recommendation and implementation of technical solutions while considering time, budget, and resource constraints.",
        "Design, testing, and validation of features in a staging environment, in close collaboration with the project team.",
        "Development and integration of services using Celery, Redis, and Elasticsearch.",
        "Implementation of security measures and access management for applications.",
        "Database administration and optimization with PostgreSQL.",
        "Version control and team collaboration with Git.",
        "Agile (Scrum) methodology to ensure continuous project improvement and delivery.",
      ],
    },
  ],

  internships: [
    {
      date: "07 Feb 2022 – 08 Jul 2022",
      title: "Full stack developer",
      place: "CLEVERTECH FRANCE",
      points: [
        "Web and mobile application for restaurant management (Django, React JS, React Native, Agile Scrum, Azure)",
        "QR code generation",
        "Twilio and SendGrid integration",
      ],
    },
    {
      date: "01 Aug 2021 – 31 Aug 2021",
      title: "Full stack developer",
      place: "GROUPE FLORUS",
      points: [
        "Web application for user management (Angular, Spring Boot, Agile Scrum)",
      ],
    },
    {
      date: "10 Aug 2020 – 10 Sep 2020",
      title: "Full stack developer",
      place: "CARTHAGE SOLUTION",
      points: [
        "Web application for company management (HTML, CSS, JavaScript, PHP, MySQL)",
        "Client project with WordPress",
      ],
    },
    {
      date: "11 Feb 2019 – 10 May 2019",
      title: "Full stack developer",
      place: "DEV-GX",
      points: ["Human resources management web application (Angular, Laravel)"],
    },
    {
      date: "01 Jul 2018 – 31 Jul 2018",
      title: "Web developer",
      place: "SANCELLA",
      points: ["Leave management web application in PHP"],
    },
  ],

  projects: [
    {
      title: "Custom design marketplace",
      type: "Web",
      icon: "🛍️",
      meta: "E-commerce platform . Freelance",
      summary:
        "Customers create their own product designs, and designers sell theirs.",
      groups: {
        "Design studio": [
          "Create custom designs in a visual editor built with Konva",
        ],
        Marketplace: [
          "Designers publish designs for sale",
          "Customers buy designers' work",
          "Cart and order tracking",
        ],
        "Roles and permissions": [
          "Admin, designer and user roles",
          "Role-based access to features",
        ],
        Administration: ["Manage users, designs and orders"],
      },
      tech: ["Next.js", "Django", "Konva", "Vercel", "Render", "Gitlab"],
    },
    {
      title: "Employee HR app",
      type: "Mobile",
      icon: "💼",
      meta: "Human resources . Freelance",
      summary: "Payslips, leave and HR requests in one mobile app.",
      groups: {
        "Payroll and documents": [
          "View and download payslips",
          "Request work certificates and other documents",
        ],
        "Leave and attendance": [
          "Check leave balance",
          "Request vacation and follow its approval",
          "Clock in and out",
        ],
        Communication: [
          "Company announcements",
          "Notifications on request status",
        ],
        Account: ["Secure sign-in", "Employee profile"],
      },
      tech: ["React Native", "Expo"],
    },
    {
      title: "Device notification app",
      type: "Mobile",
      icon: "🔔",
      meta: "SBG TECHELECTRO",
      summary:
        "Real-time device alerts, device details and conversations on Android and iOS.",
      groups: {
        "Alerts and devices": [
          "Real-time device notifications",
          "Detailed device information",
        ],
        Conversations: ["Read conversations", "Delete conversations"],
        Account: [
          "Phone number authentication with OTP",
          "User profile management",
        ],
      },
      tech: ["React Native", "Firebase", "Expo", "Play Store", "App Store"],
    },
    {
      title: "Device management platform",
      type: "Web",
      icon: "🖥️",
      meta: "SBG TECHELECTRO",
      summary:
        "Connect a device, manage its data, install apps and deploy embedded code from the browser.",
      groups: {
        "Device connection and data": [
          "Connect a device to a computer",
          "Display device data in real time in the web interface",
          "Add, update and delete device data",
        ],
        "Application store": [
          "Browse and download applications",
          "Install one or several applications directly on the device",
        ],
        "Embedded code deployment": [
          "Build code online",
          "Install it automatically on the board through the application",
        ],
        "Built-in terminal": [
          "Read device data in the interface and clear it",
          "Run and stop code",
          "Download logs",
        ],
      },
      tech: ["Flask", "Python", "JavaScript", "DigitalOcean"],
    },
    {
      title: "Bluetooth (BLE) app",
      type: "Mobile",
      icon: "📡",
      meta: "SBG TECHELECTRO",
      summary: "Find nearby devices, then read and write their data.",
      groups: {
        Discovery: ["Scan and detect nearby devices"],
        Communication: [
          "Two-way real-time communication",
          "Read and write data",
        ],
      },
      tech: ["React Native", "BLE", "Expo", "Play Store", "App Store"],
    },
    {
      title: "Restaurant management",
      type: "Mobile",
      also: "Web",
      icon: "🍽️",
      meta: "Clevertech France · 2022",
      summary: "Web and mobile application for running restaurants.",
      groups: {
        Management: [
          "Create, read, update and delete records for every table in the restaurant data schema",
        ],
        "Features and integrations": [
          "QR code generation",
          "Twilio and SendGrid integration",
        ],
        Method: ["Agile Scrum delivery"],
      },
      tech: ["Django", "React JS", "React Native", "Azure"],
    },
  ],

  skills: {
    "Front end": [
      "HTML & CSS",
      "Tailwind CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
    ],
    "Back end": [
      "Python",
      "Django",
      "Django REST Framework",
      "Flask",
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "Zod",
      "JWT",
    ],
    Mobile: [
      "React Native",
      "Expo",
      "Expo Application Services (EAS)",
      "TestFlight",
      "Google play console",
      "Apple Store connect",
    ],
    "Databases & Caching": [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "ClickHouse",
      "Redis",
    ],
    "DevOps & Cloud": [
      "Docker",
      "Portainer",
      "CI/CD Pipelines",
      "GitHub Actions",
      "CI Runners",
      "Automated Builds & Deployments",
      "Ubuntu",
      "Nginx",
      "Gunicorn",
      "Reverse Proxy",
      "SSL/TLS",
      "HTTPS",
      "DigitalOcean",
      "Vercel",
      "Render",
    ],
    "Architecture & APIs": [
      "Microservices",
      "API Documentation (Swagger)",
      "API Testing (Postman)",
    ],
    "Tools & Methodology": ["Git", "GitHub", "GitLab", "Agile (Scrum)"],
  },

  tools: ["Notion", "Trello", "WinSCP", "PuTTY", "Slack", "StarUML", "Canva"],

  strengths: [
    "Agile",
    "Attention to detail",
    "Ability to anticipate",
    "Team spirit",
    "Remote work",
    "Analytical skills",
    "Sense of organization",
  ],

  education: [
    {
      date: "2019 – 2022",
      title: "National Engineering Diploma in Software Engineering",
      place: "Private Polytechnic School of Monastir",
    },
    {
      date: "2016 – 2019",
      title: "Fundamental License in Computer Science Applied to Management",
      place: "Higher Institute of Management of Sousse",
    },
  ],

  certificates: [
    {
      date: "April 2024",
      title: "IBM Full Stack Developer",
      place: "Coursera - IBM",
      url: "https://www.coursera.org/account/accomplishments/professional-cert/QFAW7RVFJB35",
    },
    {
      date: "June 2023",
      title: "Meta Backend Developer",
      place: "Coursera - Meta",
      url: "https://www.coursera.org/account/accomplishments/professional-cert/BB6YY4TNTBRC",
    },
    {
      date: "June 2022",
      title: "Become a Software Developer",
      place: "LinkedIn Learning",
      url: "https://www.linkedin.com/learning/certificates/0feaea34dd19fff06127deb790b471769a0d68b5e13e137116237ff5fc853f6f",
    },
    {
      date: "January 2022",
      title: "Scrum Fundamentals Certified",
      place: "SCRUMstudy",
      url: "https://www.scrumstudy.com/certification/verify?type=SFC&number=891020",
    },
    {
      date: "July 2021",
      title: "IBM Academic Certificate: Big Data Engineer",
      place: "IBM",
      url: "https://www.credly.com/badges/ba726a69-fc6e-4523-8177-df3a6da481fb?source=linked_in_profile",
    },
    {
      date: "February 2021",
      title: "Microsoft MTA",
      place:
        "HTML, CSS, JavaScript, Database administration, Software development",
      url: "https://www.certiport.com/Portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=129&cvid=ILwXKp5weeSnK/ACKdiuUg==",
    },
    {
      date: "August 2020",
      title: "Full Stack Development Track",
      place: "Udacity",
      url: "https://graduation-api.udacity.com/api/certificate/ZUPEHNFT/download",
    },
    {
      date: "August 2018",
      title: "CS305: Web Development",
      place: "Saylor Academy",
      url: "https://www.credential.net/11841782",
    },
  ],

  // Add posts like: { date: "Jan 2027", title: "My first post", summary: "...", url: "https://..." }
  blog: [],
};
