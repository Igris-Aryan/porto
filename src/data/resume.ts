export interface ResumeSection {
  title: string;
  items: {
    heading: string;
    subheading: string;
    period: string;
    details: string[];
  }[];
}

export const resumeData = {
  name: "ARYAN KAUSHAL",
  role: "Computer Science Engineer",
  email: "aryankaushal269@gmail.com",
  filePath: "/resume.pdf", // Configurable path
  lastUpdated: "October 2026",
  summary: "Computer Science Engineering student focused on the intersection of cybersecurity, artificial intelligence, and resilient software systems. Experienced in architecting machine learning threat detection models, edge computer vision surveillance stations, and high-frequency real-time telemetry pipelines.",
  education: [
    {
      degree: "Bachelor of Technology in Computer Science Engineering",
      institution: "Computer Science Department",
      period: "2023 – Present",
      details: [
        "Core coursework: Operating Systems, Computer Networks, Data Structures & Algorithms, Database Systems, Cryptography, Theory of Computation",
        "Focused academic research in cyber-physical smart grid defense and autonomous system security"
      ]
    }
  ],
  experienceAndProjects: [
    {
      title: "Smart Grid Cyberattack Detection System",
      type: "Research & Systems Lead",
      period: "2026",
      points: [
        "Designed spatiotemporal graph neural network architecture to detect stealthy False Data Injection Attacks (FDIA) on IEEE bus topologies.",
        "Engineered real-time anomaly detection pipeline with <45ms inference latency and 98.4% detection F1 score."
      ]
    },
    {
      title: "SENTRY Edge Physical Security Platform",
      type: "System Architect",
      period: "2025 – 2026",
      points: [
        "Constructed zero-cloud, edge-first automated video monitoring platform executing on local hardware at 32 FPS.",
        "Implemented dynamic geometric polygon boundary intersects, reducing false alerts by 88%."
      ]
    },
    {
      title: "WordPulse Real-Time Signal Stream",
      type: "Full-Stack Engineer",
      period: "2025",
      points: [
        "Architected full-duplex WebSocket stream pipeline capable of processing 5,000+ incoming textual events per minute.",
        "Built reactive client interface with custom canvas frequency visualizers maintaining consistent 60 FPS."
      ]
    }
  ],
  technicalCompetencies: [
    { category: "Languages", skills: "Python, C, C++, Java, Rust, JavaScript, TypeScript, SQL, Bash" },
    { category: "AI & ML", skills: "PyTorch, Scikit-learn, OpenCV, Graph Neural Networks, Anomaly Detection, NumPy, Pandas" },
    { category: "Security & Systems", skills: "Cybersecurity Threat Modeling, Network Security, SCADA Protocols, POSIX, Zero-Trust, Docker" },
    { category: "Web & APIs", skills: "FastAPI, WebSockets, RESTful Design, React, Node.js, Tailwind CSS, Three.js" }
  ]
};
