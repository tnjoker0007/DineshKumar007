export const defaultPortfolioData = {
  personalInfo: {
    name: "Dinesh Kumar E",
    title: "Team Lead & Computer Science Engineering Student",
    tagline: "Computer Science Engineer & Team Lead with expertise in Java, Python, Web Engineering, AI Tools & Hardware Projects.",
    bio: "Computer Science Engineering student at R.M.K. Engineering College with hands-on experience as a Team Lead at LTI, contributing to real-time projects with strong experience in team coordination, project execution, and technical problem-solving. Proficient in Java, C, C++, Python, JavaScript, HTML, CSS, and web development. Skilled in AI tools, cybersecurity tools, digital marketing, vector graphics, and hands-on hardware projects including EV bike assembly and battery manufacturing.",
    availability: "Available for Team Lead & Engineering Roles",
    statusBadge: "Open for Opportunities & Projects 🚀",
    email: "dineshelumalai2006@gmail.com",
    phone: "+91 8072741080",
    location: "Tamil Nadu, India",
    avatar: "/dinesh_photo.jpg",
    resumeUrl: "#download-resume",
    socials: {
      github: "https://github.com/tnjoker0007",
      linkedin: "https://www.linkedin.com/in/dinesh-kumar-9b276843a/",
      instagram: "https://www.instagram.com/tj_editz_07",
      twitter: "https://x.com/TJEDITZ2006"
    },
    stats: {
      yearsExperience: "2+ Yrs",
      completedProjects: "12+",
      happyClients: "15+",
      certifications: "14"
    }
  },

  projects: [
    {
      id: "p-tj-pro",
      title: "TJ Player Pro - Audiophile Audio Engine",
      shortDesc: "Audiophile music player with custom UAC 2.0 bit-perfect USB streaming, parametric EQ, and DSD playback.",
      longDesc: "Flagship audiophile music player engineered for Android. Built with low-level Rust audio pipelines bypassing standard Android audio mixer resampling for true bit-perfect USB Audio Class 2 (UAC 2.0) transmission to external DACs. Features a high-precision multi-band parametric equalizer, lossless DSD/DSF/FLAC decoders, dynamic waveform visualizers, and custom neon dark UI.",
      category: "Mobile App",
      tags: ["Android", "Flutter", "Rust FFI", "UAC 2.0", "ExoPlayer", "Audio DSP", "Lossless DSD/FLAC"],
      image: "/images/projects/tj_player_pro.png",
      liveUrl: "https://github.com/tnjoker0007/tj-player-pro/releases/tag/v1.0.0",
      githubUrl: "https://github.com/tnjoker0007/tj-player-pro",
      featured: true
    },
    {
      id: "p-tj-native",
      title: "TJ Player Native (Android Kotlin)",
      shortDesc: "100% native Android music player with automated media store indexing, rotary knob EQ, and background playback service.",
      longDesc: "Native Android architecture powered by modern Kotlin, AndroidX Media3 / ExoPlayer, and Android AudioFx APIs. Built with custom rotary knob UI controls, SQLite playlist persistence, automated storage scanning, and system notification lockscreen media controls.",
      category: "Mobile App",
      tags: ["Kotlin", "Android SDK", "ExoPlayer", "Media3", "AudioFx", "Custom Views", "SQLite"],
      image: "/images/projects/tj_player_native.png",
      liveUrl: "",
      githubUrl: "https://github.com/tnjoker0007/tj-player-android",
      featured: true
    },
    {
      id: "p-aurora",
      title: "Aurora Audio Player (Web & Hybrid)",
      shortDesc: "High-fidelity web and hybrid mobile audio player featuring real-time 60fps canvas waveform visualizers and 10-band EQ.",
      longDesc: "Full-featured web audio platform built with Vanilla JavaScript, Web Audio API, and HTML5 Canvas. Features real-time frequency spectrum analysis, interactive multi-band graphic equalizer with preset curves, sleep timer controller, and dynamic queue management.",
      category: "Web App",
      tags: ["JavaScript", "Web Audio API", "HTML5 Canvas", "Capacitor", "Equalizer", "Glassmorphism"],
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/tnjoker0007/aurora-audio-player",
      featured: true
    },
    {
      id: "p-ev-bike",
      title: "Smart EV Bike & Intelligent BMS Platform",
      shortDesc: "Electric bike conversion featuring custom lithium battery pack manufacturing, smart BMS IoT telemetry, and predictive thermal circularity.",
      longDesc: "Hands-on electric vehicle engineering and embedded systems project featuring custom lithium-ion battery pack assembly, precision cell spot-welding, and active Battery Management System (BMS) integration. Integrated ESP32 microcontroller telemetry broadcasting real-time pack voltage, current, and cell temperatures over MQTT/WebSockets to the EVGUARD circularity intelligence platform for AI-powered State of Charge (SoC), State of Health (SoH) monitoring, and cell balancing.",
      category: "Hardware & EV",
      tags: ["EV Engineering", "Lithium Battery Pack", "Smart BMS", "IoT Telemetry", "ESP32", "MQTT", "Hardware Assembly"],
      image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/tnjoker0007/evguard",
      featured: true
    },
    {
      id: "p-sih-mining",
      title: "SIH Smart Mining Safety & Rock Hazard AI",
      shortDesc: "Smart India Hackathon AI platform for real-time rock instability detection, hazard forecasting, and mine worker safety.",
      longDesc: "Engineered for the Smart India Hackathon to enhance occupational safety in underground and open-cast mining operations. Integrates computer vision algorithms with IoT sensor streams to analyze rock fissure growth, predict slope stability hazards, and trigger automated emergency warning sirens.",
      category: "AI & Web Apps",
      tags: ["Python AI", "Computer Vision", "IoT Sensors", "Hazard Forecasting", "React", "FastAPI"],
      image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/tnjoker0007/sih_mining",
      featured: true
    },
    {
      id: "p-behavioral-well",
      title: "BehavioralWell - Mental Health & Stress Analytics",
      shortDesc: "AI-driven behavioral wellness and psychological stress analysis platform powered by Large Language Models.",
      longDesc: "Comprehensive mental health screening and psychological wellbeing assistant. Uses natural language processing to gauge sentiment, stress levels, and emotional patterns from daily conversational check-ins, generating actionable therapeutic wellness recommendations.",
      category: "AI & Web Apps",
      tags: ["LLM / NLP", "Python", "FastAPI", "Sentiment Analysis", "React", "TailwindCSS"],
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/tnjoker0007/BehavioralWell",
      featured: true
    },
    {
      id: "p1",
      title: "NovaCare AI Health Assistant",
      shortDesc: "AI-powered medical triage, patient scheduling, and real-time health analytics platform.",
      longDesc: "NovaCare AI is an enterprise healthcare portal built with React, Node.js, and Zoho Catalyst serverless microservices to optimize patient triage, medical data processing, and clinical analytics.",
      category: "AI & Web Apps",
      tags: ["React", "Node.js", "Python AI", "Zoho Catalyst", "PostgreSQL", "TailwindCSS"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800",
      liveUrl: "https://novacare-ai.onslate.in",
      githubUrl: "https://github.com/tnjoker0007/NovaCare-AI",
      featured: true
    },
    {
      id: "p-portfolio-cms",
      title: "Enterprise Portfolio & Real-Time Data Control CMS",
      shortDesc: "Full-stack React portfolio and real-time Upstash Redis CMS with Google Authenticator TOTP 2FA and client-side PDF certificate rendering.",
      longDesc: "Custom-engineered personal portfolio and serverless content management system built with React 18, Vite, Vercel API routes, and Upstash Redis cloud persistence. Features 2-step TOTP authentication, live inquiry dispatch, dynamic category filtering, PDF.js canvas certificate verification, and custom ambient HUD visualizers.",
      category: "Web App",
      tags: ["React", "Vite", "Upstash Redis", "Serverless API", "TOTP 2FA", "PDF.js"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
      liveUrl: "https://dinesh-kumar007.vercel.app",
      githubUrl: "https://github.com/tnjoker0007/DineshKumar007",
      featured: true
    },
    {
      id: "p-surprise",
      title: "Celestial Interactive GSAP Showcase",
      shortDesc: "Motion-choreographed web experience built with GSAP timelines, responsive typography, and custom visual storytelling.",
      longDesc: "Interactive front-end creative showcase combining GSAP animation choreography, custom CSS atmospheric layers, and multi-font editorial typography for smooth cross-device storytelling.",
      category: "UI/UX Design",
      tags: ["HTML5", "CSS3", "JavaScript", "GSAP", "Motion UI"],
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/tnjoker0007/surprise",
      featured: false
    },
    {
      id: "p2",
      title: "LTI Real-Time Portal (Frontend)",
      shortDesc: "Real-time project management and team coordination portal built during LTI Team Lead tenure.",
      longDesc: "Architected real-time task allocation, problem-solving workflows, and project tracking dashboards for cross-functional engineering teams.",
      category: "Web App",
      tags: ["React", "JavaScript", "HTML/CSS", "Team Leadership", "Agile"],
      image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/tnjoker0007/Lti-portal2-frontend",
      isPrivateRepo: true,
      featured: true
    },
    {
      id: "p3",
      title: "LTI Enterprise Execution Pipeline (Backend)",
      shortDesc: "Enterprise backend API coordinating real-time data flows, task timelines, and resource distribution.",
      longDesc: "Coordinated technical execution, problem-solving pipelines, and backend microservice integration for complex multi-tier application deliverables.",
      category: "Web App",
      tags: ["Node.js", "Express", "DBMS", "Software Engineering", "Agile"],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/tnjoker0007/Lti-portal2-backend",
      isPrivateRepo: true,
      featured: true
    },
    {
      id: "p4",
      title: "LTI Tech Platforms",
      shortDesc: "Comprehensive enterprise technology stack and platform infrastructure for LTI project execution.",
      longDesc: "Unified developer platform tools, deployment automation, and system administration services built for team operations.",
      category: "Web App",
      tags: ["Python", "Java Tools", "DevOps", "Tech Infrastructure", "Platform Engineering"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/lti4webgit/lti_tech_platforms",
      isPrivateRepo: true,
      featured: true
    },
    {
      id: "p5",
      title: "LTI Portfolio Application (Frontend)",
      shortDesc: "High-performance responsive frontend web platform for corporate portfolio & client showcase.",
      longDesc: "Built with modern TypeScript component architecture, smooth micro-animations, and dynamic data visualization.",
      category: "Web App",
      tags: ["TypeScript", "React", "CSS3", "UI/UX Architecture"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/lti4webgit/asma-portfolio-frontend",
      isPrivateRepo: true,
      featured: false
    },
    {
      id: "p6",
      title: "LTI Portfolio Application (Backend)",
      shortDesc: "Scalable RESTful API backend service managing content storage and security authentication.",
      longDesc: "Flask and MongoDB Atlas backend service managing cloud data persistence, JWT authentication middleware, Cloudinary media, and administrative control APIs.",
      category: "Web App",
      tags: ["Python", "Flask", "MongoDB Atlas", "JWT Auth", "REST API"],
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
      liveUrl: "",
      githubUrl: "https://github.com/lti4webgit/asma-portfolio-backend",
      isPrivateRepo: true,
      featured: false
    }
  ],

  certificates: [
    {
      id: "c1",
      title: "Introduction to Internet of Things (IoT)",
      issuer: "NPTEL / IIT Kharagpur (SWAYAM)",
      date: "Jan - Apr 2026",
      credentialId: "NPTEL26CS37S851200596",
      verifyUrl: "https://nptel.ac.in/noc",
      badgeImage: "/certs/nptel_cert_21_NOC26CS37S85120059604261300__1__pdf.pdf",
      skills: ["Internet of Things", "Embedded Systems", "Sensory Networks", "IoT Security", "Score: 84%"]
    },
    {
      id: "c2",
      title: "The Joy of Computing using Python",
      issuer: "NPTEL / IIT Ropar (SWAYAM)",
      date: "Jul - Oct 2025",
      credentialId: "NPTEL25CS103S1075200649",
      verifyUrl: "https://nptel.ac.in/noc",
      badgeImage: "/certs/nptel_cert_22_The_Joy_of_Computing_using_Python_pdf.pdf",
      skills: ["Python Programming", "Algorithmic Thinking", "Data Processing", "Problem Solving", "Score: 81%"]
    },
    {
      id: "c3",
      title: "Soft Skill Development",
      issuer: "NPTEL / IIT Kharagpur (SWAYAM)",
      date: "Jan - Mar 2025",
      credentialId: "NPTEL25HS72S643310843",
      verifyUrl: "https://nptel.ac.in/noc",
      badgeImage: "/certs/nptel_cert_10_111724102045_NPTEL_pdf.pdf",
      skills: ["Professional Communication", "Leadership Skills", "Presentation", "Team Dynamics", "Score: 52%"]
    },
    {
      id: "c4",
      title: "Java Developer Certification",
      issuer: "Infosys Springboard",
      date: "Nov 8, 2025",
      credentialId: "INFOSYS-JAVA-DEV-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_9_111724102045_JAVA_DEVELOPER_pdf.pdf",
      skills: ["Java Core", "Enterprise Java", "Object-Oriented Programming", "Backend Development"]
    },
    {
      id: "c5",
      title: "Java SE 8 Features",
      issuer: "Infosys Springboard",
      date: "Nov 6, 2025",
      credentialId: "INFOSYS-JAVA-SE8-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_1_1_92a5b162_c91c_4792_9ba2_8b1cafe5692b_pdf.pdf",
      skills: ["Streams API", "Lambda Expressions", "Optional Class", "Functional Interfaces"]
    },
    {
      id: "c6",
      title: "Java Tools",
      issuer: "Infosys Springboard",
      date: "Nov 6, 2025",
      credentialId: "INFOSYS-JAVA-TOOLS-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_2_1_d73dd3c9_1405_4321_8b30_9d8d43531f05_pdf.pdf",
      skills: ["Maven", "Gradle", "JUnit", "Debugging Tools"]
    },
    {
      id: "c7",
      title: "Java Language Features",
      issuer: "Infosys Springboard",
      date: "Nov 6, 2025",
      credentialId: "INFOSYS-JAVA-FEAT-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_11_111724102045_pdf.pdf",
      skills: ["Java Syntax", "Collections Framework", "Generics", "Exception Handling"]
    },
    {
      id: "c8",
      title: "Database Management System Part - 1",
      issuer: "Infosys Springboard",
      date: "Oct 13, 2025",
      credentialId: "INFOSYS-DBMS-P1-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_4_111724102045_dbms_part1_pdf.pdf",
      skills: ["SQL", "Relational Databases", "ER Diagrams", "Normalization"]
    },
    {
      id: "c9",
      title: "Database Management System Part - 2",
      issuer: "Infosys Springboard",
      date: "Oct 13, 2025",
      credentialId: "INFOSYS-DBMS-P2-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_5_111724102045_dbms_part2_pdf.pdf",
      skills: ["ACID Transactions", "Indexing", "Query Optimization", "Stored Procedures"]
    },
    {
      id: "c10",
      title: "Artificial Intelligence Foundation Certification",
      issuer: "Infosys Springboard",
      date: "Feb 27, 2025",
      credentialId: "INFOSYS-AI-FOUNDATION-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_6_111724102045_DINESH_KUMAR_pdf.pdf",
      skills: ["AI Foundations", "Machine Learning Concepts", "Neural Networks", "Data Intelligence"]
    },
    {
      id: "c11",
      title: "Java Programming Fundamentals",
      issuer: "Infosys Springboard",
      date: "Feb 17, 2025",
      credentialId: "INFOSYS-JAVA-PROG-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_8_111724102045_infosys_pdf.pdf",
      skills: ["OOP Design", "Logic Building", "Classes & Objects", "Data Types"]
    },
    {
      id: "c12",
      title: "Software Engineering & Agile Software Development",
      issuer: "Infosys Springboard",
      date: "Dec 8, 2024",
      credentialId: "INFOSYS-AGILE-SE-2024",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_14_111724102045DINESH_SDP_1_pdf.pdf",
      skills: ["Agile Methodology", "Scrum Framework", "SDLC", "Software Architecture"]
    },
    {
      id: "c13",
      title: "HTML5 - The Language",
      issuer: "Infosys Springboard",
      date: "Dec 8, 2024",
      credentialId: "INFOSYS-HTML5-2024",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_17_111724102045DINESH_SDP_2_pdf.pdf",
      skills: ["HTML5 Semantic Elements", "Web Accessibility", "DOM Structure", "Form Validations"]
    },
    {
      id: "c14",
      title: "Full Stack Internship Certification",
      issuer: "LTI (Larsen & Toubro Infotech)",
      date: "Jun - Aug 2026",
      credentialId: "LTI-HR-CERT-2026-003",
      verifyUrl: "https://dinesh-kumar007.vercel.app/certificates",
      badgeImage: "/certs/nptel_cert_19_Dinesh_certificate_pdf.pdf",
      skills: ["Full Stack Engineering", "React", "Python", "MongoDB", "Flask", "GitHub"]
    },
    {
      id: "c15",
      title: "Summer/Winter Internship Program",
      issuer: "GSC / R.M.K. Engineering College",
      date: "Jun - Aug 2025",
      credentialId: "GSC-INTERN-2025-08",
      verifyUrl: "https://dinesh-kumar007.vercel.app/certificates",
      badgeImage: "/certs/nptel_cert_18_2045certificate_pdf.pdf",
      skills: ["Digital Marketing", "Social Media Operations", "Content Creation", "Team Execution"]
    },
    {
      id: "c16",
      title: "APAAR Academic Registry Certification",
      issuer: "Ministry of Education (APAAR / DigiLocker)",
      date: "Feb 1, 2026",
      credentialId: "APAAR-620175917356",
      verifyUrl: "https://digilocker.gov.in",
      badgeImage: "/certs/nptel_cert_20_download_pdf.pdf",
      skills: ["Academic Records Verification", "Verified Student Identity", "APAAR Registration"]
    },
    {
      id: "c17",
      title: "Cloud Computing (SWAYAM)",
      issuer: "NPTEL / IIT Kharagpur (SWAYAM)",
      date: "Jan - Apr 2025",
      credentialId: "NPTEL25CS44S71290042",
      verifyUrl: "https://nptel.ac.in/noc",
      badgeImage: "/certs/media_1787028044305.pdf",
      skills: ["Cloud Architecture", "Virtualization", "Distributed Systems", "Storage Management"]
    },
    {
      id: "c18",
      title: "SDP Track 1 - Advanced Web Engineering",
      issuer: "Infosys Springboard",
      date: "Jul 2025",
      credentialId: "INFOSYS-SDP-TRACK1-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_12_111724102045DINESH_SDP_1__1__pdf.pdf",
      skills: ["Full Stack Architecture", "REST APIs", "Modern Web Standards"]
    },
    {
      id: "c19",
      title: "SDP Track 2 - Full Stack Web Mastery",
      issuer: "Infosys Springboard",
      date: "Jul 2025",
      credentialId: "INFOSYS-SDP-TRACK2-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_15_111724102045DINESH_SDP_2__1__pdf.pdf",
      skills: ["Frontend Engineering", "Responsive Design", "State Management"]
    },
    {
      id: "c20",
      title: "LTI Enterprise Tech Platform Certification",
      issuer: "LTI Tech Platforms",
      date: "May 2025",
      credentialId: "LTI-PLATFORM-2025-88",
      verifyUrl: "https://github.com/lti4webgit/lti_tech_platforms",
      badgeImage: "/certs/nptel_cert_3_111724102045__1__pdf.pdf",
      skills: ["Enterprise Systems", "Cloud Deployment", "Microservices Architecture"]
    },
    {
      id: "c21",
      title: "Advanced Java Enterprise Applications",
      issuer: "Infosys Springboard",
      date: "Nov 2025",
      credentialId: "INFOSYS-ADV-JAVA-2025",
      verifyUrl: "https://verify.onwingspan.com",
      badgeImage: "/certs/nptel_cert_7_111724102045_infosys__1__pdf.pdf",
      skills: ["Spring Boot", "Hibernate Framework", "Enterprise Java Security"]
    },
    {
      id: "c22",
      title: "Python Data Structures & Problem Solving",
      issuer: "NPTEL / SWAYAM",
      date: "Oct 2025",
      credentialId: "NPTEL-PYTHON-DS-2025",
      verifyUrl: "https://nptel.ac.in/noc",
      badgeImage: "/certs/nptel_cert_13_111724102045DINESH_SDP_1__2__pdf.pdf",
      skills: ["Algorithms", "Data Structures", "Python Problem Solving", "Complexity Analysis"]
    }
  ],

  skills: [
    { name: "Java / C / C++", category: "Programming & Languages", level: 92, icon: "Code" },
    { name: "Python", category: "Programming & Languages", level: 90, icon: "Terminal" },
    { name: "HTML5 / CSS3 / JavaScript", category: "Web Engineering", level: 94, icon: "Layout" },
    { name: "Web Development", category: "Web Engineering", level: 88, icon: "Server" },
    { name: "AI & Cybersecurity Tools", category: "Tech & Security", level: 85, icon: "Shield" },
    { name: "Database Management (DBMS)", category: "Tech & Security", level: 88, icon: "Database" },
    { name: "Leadership & Project Management", category: "Management & Leadership", level: 95, icon: "Users" },
    { name: "Video, Photo & Vector Editing", category: "Creative & Design", level: 88, icon: "Video" },
    { name: "Digital Marketing & Social Media", category: "Creative & Design", level: 86, icon: "Share2" },
    { name: "Hardware, EV & Battery Projects", category: "Hardware & EV Projects", level: 85, icon: "Cpu" }
  ],

  experience: [
    {
      id: "e1",
      role: "Team Lead",
      company: "LTI",
      period: "Recent",
      location: "Tamil Nadu, India",
      description: "Worked on two real-time projects; coordinated team activities, supported problem-solving, and contributed to timely project completion.",
      achievements: [
        "Led cross-functional team coordination on two real-time production projects",
        "Streamlined technical problem-solving workflows to hit project deadlines",
        "Managed agile task tracking and software quality benchmarks"
      ]
    },
    {
      id: "e2",
      role: "Marketing & Social Media Specialist",
      company: "GSC",
      period: "2025",
      location: "Tamil Nadu, India",
      description: "Worked on marketing, social media activities, digital content creation, and promotional campaign execution.",
      achievements: [
        "Created digital content, vector graphics, and video presentations for brand reach",
        "Executed social media marketing campaigns for student community initiatives"
      ]
    },
    {
      id: "e3",
      role: "Practical Trainee",
      company: "Celtan",
      period: "June 2025 - August 2025",
      location: "Coimbatore, India",
      description: "Gained practical professional experience and exposure to workplace activities.",
      achievements: [
        "Completed 3-month hands-on industry internship program",
        "Gained practical exposure to workplace engineering and team operations"
      ]
    }
  ],

  education: [
    {
      id: "ed1",
      degree: "B.E. Computer Science & Engineering",
      institution: "R.M.K. Engineering College",
      period: "Expected 06/2028",
      details: "Tamil Nadu, India. Focus on Software Engineering, Data Structures, Java, Cloud Computing, and Hardware Engineering."
    }
  ],

  services: [
    {
      id: "s1",
      title: "Team Lead & Project Execution",
      description: "Technical leadership, agile team coordination, problem-solving, and project delivery.",
      startingPrice: "Quote on Request",
      deliverables: [
        "Cross-functional team coordination",
        "Real-time project execution",
        "Agile task tracking & problem solving",
        "Quality assurance & delivery"
      ]
    },
    {
      id: "s2",
      title: "Full-Stack & Java Web Development",
      description: "Building responsive web applications with Java, Python, JavaScript, and database integration.",
      startingPrice: "$1,500",
      deliverables: [
        "Responsive web application frontend & backend",
        "Database design (DBMS) & API endpoints",
        "Clean OOP code architecture",
        "Deployment & documentation"
      ]
    },
    {
      id: "s3",
      title: "Digital Marketing & Media Production",
      description: "Social media operations, video/photo editing, vector graphics, and presentation design.",
      startingPrice: "$800",
      deliverables: [
        "High-quality video & photo editing",
        "Vector graphics & PPT presentation design",
        "Social media campaign strategy",
        "Digital content creation"
      ]
    }
  ],

  testimonials: [],

  inquiries: []
};
