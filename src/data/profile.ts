export interface ProfileData {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  degree: string;
  focusAreas: string[];
  statement: string;
  aboutEditorial: {
    lead: string;
    paragraphs: string[];
    mindset: string[];
  };
  status: {
    available: boolean;
    label: string;
  };
  portrait: string;
  journey: {
    year: string;
    title: string;
    description: string;
    tags: string[];
  }[];
}

export const profileData: ProfileData = {
  name: "ARYAN KAUSHAL",
  firstName: "ARYAN",
  lastName: "KAUSHAL",
  role: "Computer Science Engineer",
  degree: "B.Tech in Computer Science Engineering",
  focusAreas: [
    "Cybersecurity",
    "Artificial Intelligence",
    "Software Systems",
    "Research",
    "Automation",
    "Emerging Technology"
  ],
  statement: "I build, experiment and research at the intersection of intelligent software and secure systems.",
  aboutEditorial: {
    lead: "A student of systems, security, and computational intelligence.",
    paragraphs: [
      "I am a Computer Science Engineering student exploring cybersecurity, artificial intelligence, software engineering, and research.",
      "I enjoy understanding how systems work at a fundamental level, dissecting architectures, experimenting with emerging paradigms, and turning unconventional technical ideas into resilient, working prototypes.",
      "Rather than specializing in a narrow silo, I thrive at the friction points between disciplines: where defensive security meets machine learning, where low-level systems meet distributed software, and where theory becomes concrete code."
    ],
    mindset: [
      "Learns deeply and methodically from first principles",
      "Experiments relentlessly with novel paradigms",
      "Architects systems with built-in security discipline",
      "Translates theoretical research into production-grade software"
    ]
  },
  status: {
    available: true,
    label: "AVAILABLE FOR BUILDING / COLLABORATION"
  },
  portrait: "/avatar.jpg",
  journey: [
    {
      year: "2024",
      title: "Foundational Immersion & First Principles",
      description: "Beginning deep, focused exploration of core computer science fundamentals, data structures, low-level architecture, and algorithm design.",
      tags: ["C / C++", "Data Structures", "System Design Foundations"]
    },
    {
      year: "2025",
      title: "Interdisciplinary Expansion & Systems",
      description: "Expanding into full-stack software engineering, applied machine learning pipelines, network security protocols, and autonomous tools.",
      tags: ["Python", "Machine Learning", "Network Security", "FastAPI"]
    },
    {
      year: "2026",
      title: "Research, Experimentation & Defense",
      description: "Leading research-driven prototypes: AI-powered smart grid cyberattack mitigation, edge physical security nodes, and high-throughput real-time telemetry.",
      tags: ["Smart Grid Defense", "Computer Vision", "Real-Time Telemetry", "AI Security"]
    },
    {
      year: "NEXT",
      title: "Building High-Impact Resilient Systems",
      description: "Developing robust software infrastructure and autonomous defensive systems that solve mission-critical problems at global scale.",
      tags: ["Distributed Systems", "Applied AI Research", "Critical Infrastructure"]
    }
  ]
};
