const portfolioData = {
  name: "Muhammad Haroon Waheed",
  role: "Software Engineer | Full-Stack Developer",
  location: "Islamabad, Pakistan",
  summary: "Final-year Software Engineering student at FAST-NUCES Islamabad (graduating 2026) with practical experience in frontend design, backend systems, and full-stack web development. Eager to build scalable, user-centric solutions.",
  education: [
    {
      school: "FAST NUCES Islamabad",
      degree: "BS in Software Engineering",
      period: "Aug 2022 - June 2026",
      details: "Focusing on Software Architecture, UI/UX, and Full-Stack Development."
    },
    {
      school: "Punjab Group of Colleges",
      degree: "Intermediate in Computer Science (ICS)",
      period: "May 2020 - June 2022",
      details: "Grade: A+"
    },
    {
      school: "Naveed-e-Sahar",
      degree: "Matriculation (Computer Science)",
      period: "June 2018 - July 2020",
      details: "Foundational computer science studies."
    }
  ],
  experience: [
    {
      company: "Telenor Shared Services",
      role: "Software Engineer (Intern)",
      period: "June 2025 - Aug 2025",
      details: [
        "Frontend Designer for Telenor’s Learning Management System (LMS).",
        "Developed responsive web pages with a focus on UI/UX and branding consistency.",
        "Enhanced corporate learning experience through modern frontend practices."
      ]
    },
    {
      company: "Moboroid",
      role: "Web Developer (Intern)",
      period: "June 2024 - Aug 2024",
      details: [
        "Built backend features with Django, including database models and REST APIs.",
        "Collaborated on authentication systems and improved application performance.",
        "Developed real-world software development practices in a professional environment."
      ]
    },
    {
      company: "FAST NUCES Islamabad",
      role: "Computer Lab Assistant",
      period: "Aug 2025 - Jan 2026",
      details: [
        "Computer Lab Assistant for 'Programming Fundamentals' course.",
        "Assist students in understanding core programming concepts and debugging."
      ]
    }
  ],
  projects: [
    {
      title: "Splash (Influencer Platform)",
      description: "An influencer brand collaboration platform with AI-powered matching and campaign analytics.",
      image: "/projects/splash.png",
      tech: ["Next.js", "TypeScript", "Gemini AI", "Drizzle", "Flux", "Full-Stack"],
      link: "https://github.com/Haroon-12/Splash"
    },
    {
      title: "E2E Messaging",
      description: "A secure messaging application encrypted using AES and RSA, providing true end-to-end privacy.",
      image: "/projects/e2e.png",
      tech: ["React.js", "Node.js", "AES/RSA", "Socket.io"],
      link: "https://github.com/Haroon-12/E2E-Messaging"
    },
    {
      title: "EventHub",
      description: "A modern event discovery and management platform with a focus on seamless user interaction.",
      image: "/projects/eventhub.png",
      tech: ["React", "Tailwind CSS", "Framer Motion"],
      link: "https://github.com/Haroon-12/EventHub"
    },
    {
      title: "Cafe Management",
      description: "A comprehensive solution for managing cafe operations, from orders to inventory and personnel.",
      image: "/projects/cafe.png",
      tech: ["MERN Stack", "Express", "MongoDB"],
      link: "https://github.com/Haroon-12/CafeManagementSystem"
    }
  ],
  skills: {
    frontend: ["React.js", "Next.js", "AngularJS", "React Native", "TypeScript", "Redux.js", "Tailwind CSS", "HTML5/CSS3", "Figma", "UI/UX"],
    backend: ["Node.js", "Express.js", "Django", "Spring Boot", "Spring MVC", ".NET Core", ".NET Framework", "Microservices", "REST", "GraphQL"],
    databases: ["MongoDB", "PostgreSQL", "MySQL", "NoSQL", "Vector Databases"],
    devops: ["AWS", "Docker", "Kubernetes", "Jenkins", "DevOps", "Jira", "n8n", "lovable", "SaaS"],
    engineering: ["C/C++", "Java", "Python", "C#", "UML", "Software Architecture", "RSA Security", "LLM Integration", "Workflow Automation"]
  },
  certifications: [
    "Software Architecture: Patterns for Developers",
    "Software Architecture: Domain-Driven Design",
    "Software Design: Modeling with UML",
    "Agile: It's Not Just for Software",
    "HTML for Programmers"
  ],
  languages: [
    { name: "Urdu", level: "Native" },
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Professional" },
    { name: "Punjabi", level: "Native" },
    { name: "Arabic", level: "Elementary" }
  ],
  socials: {
    github: "https://github.com/Haroon-12",
    linkedin: "https://www.linkedin.com/in/haroon-waheed-a46b452b1/",
    email: "haroonmust123@gmail.com"
  }
};

export default portfolioData;
