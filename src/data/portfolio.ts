/**
 * Centralized portfolio data source for Mrinmoy Mukherjee.
 * Strictly grounded in the provided resume — do not add fabricated stats,
 * fake testimonials, invented URLs, or unverified claims.
 *
 * Replace `null` URLs below with verified profile / repository links when ready.
 */

export interface SocialLink {
  id: "github" | "linkedin" | "leetcode";
  label: string;
  handle: string;
  url: string | null;
}

export interface CoreStrength {
  index: string;
  title: string;
  description: string;
  accent: "blue" | "cyan" | "green";
  tag: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  accent: "blue" | "cyan" | "green";
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  domain: string;
  accent: "blue" | "green";
  summary: string;
  responsibilities: string[];
  tags: string[];
  commands?: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  reportedOutcomes?: ProjectMetric[];
  outcomesDisclaimer?: string;
  githubUrl: string | null;
  liveUrl: string | null;
  visualType: "train-tracker" | "doc-converter";
}

export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  location: string;
  duration: string;
  cgpa: string;
  coursework: string[];
}

export interface MilestoneItem {
  id: string;
  type: "Achievement" | "Certification";
  title: string;
  issuer: string;
  date?: string;
  description: string;
  accent: "blue" | "cyan" | "green";
}

export interface NavItem {
  id: string;
  label: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Mrinmoy Mukherjee",
    shortName: "MM",
    identity:
      "Computer Science Student | Aspiring Software Engineer | Machine Learning Enthusiast",
    identityParts: [
      "Computer Science Student",
      "Aspiring Software Engineer",
      "Machine Learning Enthusiast",
    ],
    location: "Kolkata, India",
    email: "mukherjeemrinmoy442@gmail.com",
    phone: "+91 7001083387",
    phoneHref: "tel:+917001083387",
    objective:
      "Seeking software engineering or machine learning internship opportunities.",
    positioningStatement:
      "Building practical software, exploring intelligent systems, and solving real-world problems through code.",
    heroHeadline: "ENGINEERING IDEAS INTO REALITY.",
    heroIntro:
      "I'm Mrinmoy Mukherjee, a Computer Science student interested in software engineering, machine learning, and building practical applications that solve real-world problems.",
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "riju4924",
      url: "https://github.com/riju4924",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "mrinmoy-mukherjee-72848722a",
      url: "https://www.linkedin.com/in/mrinmoy-mukherjee-72848722a/",
    },
    {
      id: "leetcode",
      label: "LeetCode",
      handle: "riju4924",
      url: "https://leetcode.com/u/riju4924/",
    },
  ] as SocialLink[],

  navigation: [
    { id: "home", label: "HOME" },
    { id: "about", label: "ABOUT" },
    { id: "skills", label: "SKILLS" },
    { id: "experience", label: "EXPERIENCE" },
    { id: "projects", label: "PROJECTS" },
    { id: "education", label: "EDUCATION" },
    { id: "contact", label: "CONTACT" },
  ] as NavItem[],

  about: {
    kicker: "01 / ABOUT",
    heading: "BEHIND THE CODE.",
    paragraphs: [
      "I'm a Computer Science & Engineering (AI&ML) student at The Neotia University with a strong interest in software development, machine learning, and Linux system administration.",
      "I enjoy transforming ideas into practical applications, working with data, exploring algorithms, and understanding how systems operate behind the scenes.",
      "Through internships and personal projects, I've gained hands-on experience with Python, SQL databases, Streamlit, machine learning libraries, and Ubuntu Linux.",
      "I'm continuously learning, experimenting with technologies, and looking for opportunities to contribute to meaningful engineering projects.",
    ],
    strengths: [
      {
        index: "S-01",
        title: "Software Development & Problem-Solving",
        description:
          "Translating concrete requirements into clean, modular applications grounded in data structures, algorithms, and object-oriented design.",
        accent: "blue",
        tag: "ENGINEERING",
      },
      {
        index: "S-02",
        title: "Practical Machine Learning & Data Analysis",
        description:
          "Working with structured datasets, forecasting workflows, and interactive Streamlit dashboards using Python's scientific stack.",
        accent: "cyan",
        tag: "DATA / ML",
      },
      {
        index: "S-03",
        title: "Linux System Administration & Infrastructure",
        description:
          "Operating Ubuntu Linux environments from the CLI, configuring permissions and security policies, monitoring resources, and diagnosing networks.",
        accent: "green",
        tag: "SYSTEMS",
      },
    ] as CoreStrength[],
  },

  skills: {
    kicker: "02 / TOOLKIT",
    heading: "TOOLS OF THE TRADE.",
    intro:
      "Core languages, libraries, CS fundamentals, databases, and Linux tooling applied across coursework, internships, and shipped projects.",
    categories: [
      {
        id: "languages",
        index: "01",
        title: "Programming Languages",
        description:
          "Core languages used for application logic, data analysis, scripting, and foundational coursework.",
        accent: "blue",
        skills: ["Python", "Java", "C", "JavaScript"],
      },
      {
        id: "data-ml",
        index: "02",
        title: "Data & Machine Learning",
        description:
          "Libraries for tabular data manipulation, numerical computing, predictive modeling, and visualization.",
        accent: "cyan",
        skills: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib"],
      },
      {
        id: "cs-fundamentals",
        index: "03",
        title: "Computer Science Fundamentals",
        description:
          "Core theoretical foundations that guide reliable architecture, algorithmic thinking, and systems debugging.",
        accent: "blue",
        skills: [
          "Data Structures",
          "Algorithms",
          "Object-Oriented Programming",
          "Database Management Systems",
          "Operating Systems",
          "Computer Networks",
        ],
      },
      {
        id: "databases",
        index: "04",
        title: "Databases",
        description:
          "Relational database engines for structured querying, schema design, and analytical workloads.",
        accent: "cyan",
        skills: ["MySQL", "PostgreSQL", "Oracle DB"],
      },
      {
        id: "tools",
        index: "05",
        title: "Tools & Platforms",
        description:
          "Version control, Linux operating environments, command-line workflows, and rapid web deployment.",
        accent: "green",
        skills: [
          "Git",
          "GitHub",
          "Linux",
          "Ubuntu",
          "Command Line Interface",
          "Streamlit",
        ],
      },
    ] as SkillCategory[],
  },

  experience: {
    kicker: "03 / EXPERIENCE",
    heading: "EXPERIENCE THAT BUILDS.",
    intro:
      "Hands-on internships bridging machine learning deployment and Linux systems reliability.",
    items: [
      {
        id: "unified-mentor",
        index: "EXP-01",
        role: "Machine Learning Intern",
        company: "Unified Mentor",
        location: "Remote",
        duration: "June 2026 – July 2026",
        domain: "Machine Learning · Analytics · Deployment",
        accent: "blue",
        summary:
          "Combined predictive modeling, interactive data visualization, and cloud deployment troubleshooting for an EdTech forecasting workflow.",
        responsibilities: [
          "Applied machine learning techniques to forecast course demand and revenue for EduPro, an EdTech platform.",
          "Built a Streamlit analytics dashboard to present course demand and revenue forecasts.",
          "Resolved a Streamlit Cloud deployment failure caused by incompatible model file versions.",
        ],
        tags: [
          "Python",
          "Machine Learning",
          "Forecasting",
          "Streamlit",
          "Streamlit Cloud",
          "Data Analysis",
        ],
      },
      {
        id: "webel",
        index: "EXP-02",
        role: "Trainee Intern — Linux System Administration",
        company: "WEBEL",
        location: "Kolkata, India",
        duration: "June 2025 – July 2025",
        domain: "Linux · Infrastructure · Networking",
        accent: "green",
        summary:
          "Focused on practical Ubuntu Linux administration, access control, resource monitoring, uptime reliability, and network diagnostics.",
        responsibilities: [
          "Administered Ubuntu Linux systems and performed advanced CLI operations.",
          "Maintained over 99% uptime across managed systems.",
          "Configured user accounts, access permissions, and security policies.",
          "Monitored system resources using top, htop, ps, and df.",
          "Diagnosed network connectivity issues using ping, netstat, and ifconfig.",
        ],
        tags: [
          "Ubuntu Linux",
          "CLI",
          "Security Policies",
          "System Monitoring",
          "Network Diagnostics",
          "99%+ Uptime",
        ],
        commands: ["top", "htop", "ps", "df", "ping", "netstat", "ifconfig"],
      },
    ] as ExperienceItem[],
  },

  projects: {
    kicker: "04 / PROJECTS",
    heading: "SELECTED ENGINEERING WORK.",
    intro:
      "Practical software applications built with Python, Streamlit, and external APIs to address concrete user needs.",
    items: [
      {
        id: "live-train-tracker",
        index: "01",
        category: "API Integration · Web Application",
        title: "Live Train Tracker",
        description:
          "A web application that tracks the live running status of Indian Railways trains using a train number and the RailRadar API.",
        technologies: [
          "Python",
          "Streamlit",
          "Requests",
          "python-dotenv",
          "RailRadar API",
        ],
        features: [
          "Live train running status",
          "Current and next station information",
          "Train delay and speed information",
          "Complete train route",
          "Journey details",
          "Streamlit-based interface",
        ],
        githubUrl: null,
        liveUrl: null,
        visualType: "train-tracker",
      },
      {
        id: "document-converter",
        index: "02",
        category: "Document Automation · Utility Web App",
        title: "Document Converter Web Application",
        description:
          "A document conversion web application developed to automate bidirectional conversion between PDF and Microsoft Word formats for university peers.",
        technologies: ["Python", "Streamlit", "docx2pdf", "pdf2docx"],
        features: [
          "PDF to DOCX conversion",
          "DOCX to PDF conversion",
          "Responsive Streamlit interface",
          "Automated document processing",
        ],
        reportedOutcomes: [
          {
            value: "99%",
            label: "Layout retention accuracy",
            note: "Resume-reported",
          },
          {
            value: "75%",
            label: "Reduction in average processing time",
            note: "Resume-reported",
          },
          {
            value: "10+ hrs",
            label: "Manual admin work saved per month",
            note: "Resume-reported",
          },
        ],
        outcomesDisclaimer:
          "Figures above are reported as stated in Mrinmoy Mukherjee's resume and are not independently benchmarked.",
        githubUrl: null,
        liveUrl: null,
        visualType: "doc-converter",
      },
    ] as ProjectItem[],
  },

  education: {
    kicker: "05 / EDUCATION",
    heading: "THE FOUNDATION.",
    primary: {
      institution: "The Neotia University",
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science & Engineering (AI&ML)",
      location: "Kolkata, India",
      duration: "July 2024 – May 2028",
      cgpa: "8.93 / 10",
      coursework: [
        "Data Structures & Algorithms",
        "Object-Oriented Programming",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
      ],
    } as EducationItem,
  },

  milestones: {
    kicker: "06 / MILESTONES",
    heading: "MILESTONES.",
    items: [
      {
        id: "technical-quiz",
        type: "Achievement",
        title: "National Science Day Technical Quiz",
        issuer: "The Neotia University",
        date: "September 2025",
        description:
          "Outperformed 30 competing groups at The Neotia University's National Science Day technical quiz, demonstrating rapid problem-solving and interdisciplinary technical comprehension.",
        accent: "cyan",
      },
      {
        id: "sql-intermediate",
        type: "Certification",
        title: "SQL Intermediate",
        issuer: "HackerRank",
        description:
          "Certified in intermediate relational querying, joins, aggregations, and structured problem solving using SQL.",
        accent: "green",
      },
    ] as MilestoneItem[],
  },

  beyondCode: {
    kicker: "07 / APPROACH",
    heading: "CONTINUOUSLY BUILDING.",
    description:
      "Beyond coursework and internships, my focus stays anchored on deepening core engineering intuition and understanding how software behaves end to end.",
    pillars: [
      {
        index: "01",
        title: "Continuous Learning",
        detail: "Steadily sharpening fundamentals across coursework, documentation, and hands-on iteration.",
      },
      {
        index: "02",
        title: "Software Technologies",
        detail: "Exploring practical tools and frameworks that turn raw ideas into maintainable applications.",
      },
      {
        index: "03",
        title: "Algorithmic Problem-Solving",
        detail: "Working through programming challenges with attention to structure, clarity, and edge cases.",
      },
      {
        index: "04",
        title: "Systems & Infrastructure",
        detail: "Understanding operating systems, Linux environments, resource behavior, and networking.",
      },
      {
        index: "05",
        title: "Data & Machine Learning",
        detail: "Experimenting with datasets, forecasting workflows, and clear visual interpretation.",
      },
    ],
  },

  contact: {
    kicker: "08 / CONTACT",
    heading: "LET'S BUILD SOMETHING MEANINGFUL.",
    supportingText:
      "I'm always interested in learning, collaborating, and exploring opportunities in software engineering and machine learning.",
    closingCommand:
      "echo \"Open to Software Engineering & ML internships — Kolkata, IN\"",
    closingOutput:
      "Ready to connect. Reach out via email or phone to discuss roles, collaborations, or engineering ideas.",
  },
} as const;
