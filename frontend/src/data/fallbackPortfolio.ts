import type { PortfolioData } from "../types/portfolio";

export const FALLBACK_PORTFOLIO: PortfolioData = {
  brand: {
    preloaderMark: "LAXMI.",
    headerMark: "LAXMI+",
    ownerName: "Laxmipriya Kar",
    role: "Python AI/ML & RPA Developer",
    location: "BHUBANESWAR, ODISHA · 20.2961° N, 85.8245° E",
    availability: "OPEN TO AI/ML & GENAI ROLES",
    year: "2026",
    email: "karlaxmipriya422@gmail.com",
    phone: "+91 9438117014"
  },
  hero: {
    kicker: "LAXMIPRIYA KAR — EDITION '26",
    titleLines: ["EXPLORE", "MY", "PORTFOLIO"],
    subtitle:
      "PYTHON AI/ML, GENERATIVE AI, RAG SYSTEMS, COMPUTER VISION & INTELLIGENT AUTOMATION.",
    portraitUrl: "/images/portrait.png"
  },
  about: {
    portalLabel: "ABOUT ME",
    eyebrow: "DISCIPLINE & CRAFT",
    headline: "Engineering AI systems, LLMs & Python automation.",
    bio: "Python AI/ML developer (2 yrs exp, MCA 8.84) building GenAI, RAG, NLP, and RPA platforms at IshvaraTech Consulting.",
    disciplines: [
      "Python & SQL",
      "GenAI & RAG",
      "LLMs & Agents",
      "YOLOv8 & CV",
      "Flask & APIs",
      "RPA & Playwright"
    ],
    stats: [
      { label: "EXPERIENCE", value: "02 YRS" },
      { label: "APIS INTEGRATED", value: "25+" },
      { label: "MCA CGPA", value: "8.84" }
    ]
  },
  services: [
    {
      id: "genai-rag",
      code: "01",
      title: "Generative AI, LLMs & RAG Systems",
      timeline: "2–6 Weeks",
      investment: "Full-Time / Consulting",
      description:
        "Production LLM applications, retrieval-augmented generation (RAG) pipelines, prompt engineering, and autonomous AI agent workflows using LangChain and FAISS vector search.",
      deliverables: [
        "Custom RAG & Vector Search Architecture",
        "Prompt Engineering & Evaluation",
        "AI Agent & Multi-Step Orchestration",
        "Flask / REST API Deployment"
      ]
    },
    {
      id: "rpa-automation",
      code: "02",
      title: "Python Automation & RPA Workflows",
      timeline: "2–4 Weeks",
      investment: "Full-Time / Consulting",
      description:
        "End-to-end business workflow automation integrating third-party REST APIs, Selenium/Playwright browser scraping, and high-volume backend data pipelines.",
      deliverables: [
        "Automated Python & RPA Workflows",
        "Third-Party API Integration & Sync",
        "Selenium & Playwright Data Extraction",
        "PostgreSQL / MySQL Pipeline Engineering"
      ]
    },
    {
      id: "cv-ml",
      code: "03",
      title: "Computer Vision & Deep Learning",
      timeline: "3–6 Weeks",
      investment: "Full-Time / Consulting",
      description:
        "Custom object detection and image classification pipelines trained with YOLOv8, ResNet50, CNNs, transfer learning, and OpenCV for real-world operational metrics.",
      deliverables: [
        "Dataset Preprocessing & Augmentation",
        "YOLOv8 & CNN / Transfer Learning Models",
        "Precision / Recall / mAP Benchmarking",
        "Streamlit & REST Inference Endpoints"
      ]
    }
  ],
  timeline: {
    eyebrow: "CHRONOLOGY / 2020 — 2026",
    title: "WHERE I'VE BEEN",
    milestones: [
      {
        id: "edu-bsc",
        year: "2020–23",
        category: "learning",
        watermark: "B.SC. PHYSICS",
        role: "B.Sc. — Physics",
        organization: "Utkal University · Jajpur",
        summary: "Analytical, mathematical & statistical foundations.",
        highlights: ["CGPA 8.00", "Physics", "Statistics"]
      },
      {
        id: "edu-mca",
        year: "2023–25",
        category: "learning",
        watermark: "OUTR MCA",
        role: "Master of Computer Applications (MCA)",
        organization: "OUTR · Bhubaneswar",
        summary: "Focused on Python, ML, Deep Learning & SQL systems.",
        highlights: ["CGPA 8.84", "Deep Learning", "Python & SQL"]
      },
      {
        id: "exp-invincix",
        year: "JAN–MAR '25",
        category: "experience",
        watermark: "INVINCIX",
        role: "AI/ML Intern",
        organization: "INVINCIX Solution Pvt. Ltd.",
        summary: "Built Glassdoor NLP & sentiment analysis pipelines.",
        highlights: ["100+ Reviews", "Selenium & Playwright", "PostgreSQL"]
      },
      {
        id: "exp-ishvaratech",
        year: "APR '25–NOW",
        category: "experience",
        watermark: "ISHVARATECH",
        role: "Python AI/ML & RPA Developer",
        organization: "IshvaraTech Consulting Pvt. Ltd.",
        summary: "Engineering GenAI apps, LLM workflows & RPA automation.",
        highlights: ["HireMitra & IRMA", "25+ APIs", "10 Workflows"]
      }
    ]
  },
  landingPages: [
    {
      id: "hiremitra",
      index: "01",
      title: "HIREMITRA",
      subtitle: "AI-Driven Recruitment Workflow Platform",
      year: "2025",
      role: "Python AI/ML & RPA Developer",
      client: "IshvaraTech Consulting Pvt. Ltd.",
      stack: ["Python", "LLMs", "Generative AI", "REST APIs", "Prompt Engineering"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "orbital",
      summary:
        "AI-powered recruitment automation platform streamlining candidate screening, intelligent matching, and multi-channel hiring workflows through LLM pipelines.",
      takeaways: [
        "Engineered LLM prompt workflows and backend components supporting recruitment automation.",
        "Connected third-party HR/recruitment APIs with automated data processing and validation.",
        "Reduced manual screening bottlenecks through structured Python automation workflows."
      ]
    },
    {
      id: "irma-engine",
      index: "02",
      title: "IRMA ENGINE",
      subtitle: "Intelligent Marketing & Automation Engine",
      year: "2025",
      role: "Python AI/ML & RPA Developer",
      client: "IshvaraTech Consulting Pvt. Ltd.",
      stack: ["Python", "AI Agents", "RPA", "REST APIs", "Third-Party APIs"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "matrix",
      summary:
        "AI-driven marketing automation engine orchestrating intelligent campaign workflows, third-party API integrations, and automated business operations.",
      takeaways: [
        "Contributed to core AI-driven modules powering automated marketing workflows.",
        "Integrated part of 25+ third-party APIs and built 10 automated Python workflows across systems.",
        "Implemented robust testing, debugging, and data transformation pipelines."
      ]
    },
    {
      id: "glassdoor-nlp",
      index: "03",
      title: "GLASSDOOR NLP",
      subtitle: "AI Employee Review & Sentiment Analyzer",
      year: "2025",
      role: "AI/ML Intern",
      client: "INVINCIX Solution Pvt. Ltd.",
      stack: ["Python", "NLP", "Selenium", "Playwright", "Pandas", "PostgreSQL"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "lattice",
      summary:
        "End-to-end NLP intelligence application extracting employee reviews automatically and surfacing sentiment trends and keyword insights.",
      takeaways: [
        "Automated extraction of 100+ employee reviews using Selenium and Playwright.",
        "Built text preprocessing, feature extraction, and sentiment classification workflows.",
        "Stored structured review analytics and keyword metrics in PostgreSQL."
      ]
    },
    {
      id: "coal-mine-cv",
      index: "04",
      title: "COAL MINE CV",
      subtitle: "YOLOv8 Loading & Unloading Detection",
      year: "2025",
      role: "Computer Vision Engineer",
      client: "Computer Vision Research Project",
      stack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Computer Vision"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "wireframe",
      summary:
        "Industrial computer vision pipeline trained on 7,314 annotated mining images to accurately detect loading and unloading equipment and site activity.",
      takeaways: [
        "Trained YOLOv8 across a custom 7,314-image mining dataset.",
        "Achieved 86.3% mAP@50, 89% recall, and 77.1% precision during evaluation.",
        "Optimized detection pipelines for real-time site monitoring reliability."
      ]
    },
    {
      id: "castwide-smtp",
      index: "05",
      title: "CASTWIDE SMTP",
      subtitle: "High-Volume Automated Email Service",
      year: "2025",
      role: "Backend & Automation Developer",
      client: "Castwide Project",
      stack: ["Python", "SMTP", "Flask", "REST APIs", "Automation"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "monolith",
      summary:
        "Scalable SMTP-based email delivery and backend automation architecture built to reliably dispatch and track high-volume campaigns.",
      takeaways: [
        "Supported automated email queues handling up to 10,000 emails per day.",
        "Engineered backend batch processing and delivery status workflows.",
        "Ensured resilient error handling for sustained high-throughput dispatches."
      ]
    }
  ],
  works: [
    {
      id: "coal-mine-detection",
      index: "01",
      title: "COAL MINE VISION",
      category: "COMPUTER VISION / YOLOV8",
      year: "2025",
      role: "ML & Computer Vision Engineer",
      client: "Industrial Vision Study",
      stack: ["YOLOv8", "PyTorch", "OpenCV", "Python", "NumPy"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "wireframe",
      summary:
        "Trained YOLOv8 on a dataset of 7,314 images for automated coal mine loading and unloading object and activity detection.",
      takeaways: [
        "Trained YOLOv8 object detector on 7,314 domain-specific mining images.",
        "Achieved 86.3% mAP@50, 89% recall, and 77.1% precision in evaluation.",
        "Automated frame annotation validation and bounding-box diagnostics."
      ]
    },
    {
      id: "plant-disease-cnn",
      index: "02",
      title: "PLANT DISEASE AI",
      category: "DEEP LEARNING / RESNET50",
      year: "2024",
      role: "Deep Learning Engineer",
      client: "Academic & Applied ML",
      stack: ["TensorFlow", "ResNet50", "CNN", "Transfer Learning", "Python"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "atelier",
      summary:
        "CNN-based plant disease classification system utilizing image preprocessing, transfer learning, and a comparative benchmark across 5 architectures.",
      takeaways: [
        "Achieved 96% classification accuracy using ResNet50 transfer learning.",
        "Benchmarked 5 distinct deep learning architectures on precision and validation loss.",
        "Built clean image augmentation and preprocessing pipelines."
      ]
    },
    {
      id: "hiremitra-platform",
      index: "03",
      title: "HIREMITRA AI",
      category: "GENERATIVE AI / RECRUITMENT",
      year: "2025",
      role: "Python AI/ML & RPA Developer",
      client: "IshvaraTech Consulting Pvt. Ltd.",
      stack: ["Python", "LLMs", "RAG", "Prompt Engineering", "REST APIs"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "orbital",
      summary:
        "AI-driven recruitment platform automating candidate evaluation, workflow orchestration, and multi-API enterprise integrations.",
      takeaways: [
        "Implemented LLM workflows, prompt engineering, and REST APIs.",
        "Integrated third-party services across recruitment operations.",
        "Delivered automated Python workflows improving operational throughput."
      ]
    },
    {
      id: "irma-automation",
      index: "04",
      title: "IRMA ENGINE",
      category: "AI AUTOMATION / RPA",
      year: "2025",
      role: "Python AI/ML & RPA Developer",
      client: "IshvaraTech Consulting Pvt. Ltd.",
      stack: ["Python", "AI Agents", "LangChain", "FAISS", "APIs"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "matrix",
      summary:
        "Intelligent marketing automation platform combining Generative AI capabilities with 10+ automated Python workflows and 25+ API integrations.",
      takeaways: [
        "Built intelligent automation workflows reducing repetitive manual tasks.",
        "Integrated 25 third-party APIs across marketing and AI pipelines.",
        "Owned end-to-end backend testing, debugging, and data processing."
      ]
    },
    {
      id: "ecse-school-erp",
      index: "05",
      title: "ECSE SCHOOL ERP",
      category: "BACKEND & ENTERPRISE ERP",
      year: "2024",
      role: "Backend & Integration Developer",
      client: "ECSE Education Systems",
      stack: ["Python", "Flask", "SQL", "PostgreSQL", "REST APIs"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "arch",
      summary:
        "Comprehensive School ERP application supporting academic workflows, administrative operations, and backend system integration.",
      takeaways: [
        "Engineered backend workflows supporting daily academic and admin modules.",
        "Integrated relational database schemas with clean RESTful endpoints.",
        "Improved data consistency across student and administrative records."
      ]
    },
    {
      id: "castwide-email",
      index: "06",
      title: "CASTWIDE SMTP",
      category: "HIGH-VOLUME EMAIL AUTOMATION",
      year: "2025",
      role: "Backend Automation Engineer",
      client: "Castwide Service",
      stack: ["Python", "SMTP", "MySQL", "JSON", "Automation"],
      liveUrl: "https://github.com/Karlaxmipriyakar1234",
      visualTheme: "acoustic",
      summary:
        "SMTP-based high-volume email delivery engine engineered for automated outreach and backend processing at up to 10,000 emails per day.",
      takeaways: [
        "Supported automated backend email processing scaling to 10,000 emails/day.",
        "Implemented structured queue scheduling and SMTP delivery handling.",
        "Built clean logging and API integration hooks for campaign triggers."
      ]
    }
  ],
  socials: [
    {
      id: "linkedin",
      label: "LINKEDIN",
      handle: "laxmipriya-kar",
      url: "https://www.linkedin.com/in/laxmipriya-kar-823117295/"
    },
    {
      id: "github",
      label: "GITHUB",
      handle: "Karlaxmipriyakar1234",
      url: "https://github.com/Karlaxmipriyakar1234"
    },
    {
      id: "email",
      label: "EMAIL",
      handle: "karlaxmipriya422@gmail.com",
      url: "mailto:karlaxmipriya422@gmail.com"
    },
    {
      id: "phone",
      label: "CALL / +91 94381",
      handle: "+91 9438117014",
      url: "tel:+919438117014"
    }
  ]
};
