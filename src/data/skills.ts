export interface SkillDetail {
  id: string;
  name: string;
  category: "PROGRAMMING" | "AI" | "SECURITY" | "SOFTWARE";
  whatItIs: string;
  howIUseIt: string;
  relatedTechnologies: string[];
}

export const skillsCategories = [
  { id: "PROGRAMMING", label: "PROGRAMMING" },
  { id: "AI", label: "ARTIFICIAL INTELLIGENCE" },
  { id: "SECURITY", label: "CYBERSECURITY" },
  { id: "SOFTWARE", label: "SOFTWARE & SYSTEMS" }
] as const;

export const skillsData: SkillDetail[] = [
  // PROGRAMMING
  {
    id: "python",
    name: "Python",
    category: "PROGRAMMING",
    whatItIs: "High-level, expressive language with extensive scientific, security, and automation ecosystems.",
    howIUseIt: "Core language for ML research pipelines, threat detection models, network scripting, and rapid system prototyping.",
    relatedTechnologies: ["PyTorch", "NumPy", "FastAPI", "Scapy", "OpenCV"]
  },
  {
    id: "c",
    name: "C",
    category: "PROGRAMMING",
    whatItIs: "Low-level procedural language providing direct hardware access and manual memory governance.",
    howIUseIt: "Studying operating system fundamentals, memory layout analysis, buffer internals, and low-level protocol drivers.",
    relatedTechnologies: ["GDB", "Valgrind", "Makefiles", "Linux Kernel APIs"]
  },
  {
    id: "cpp",
    name: "C++",
    category: "PROGRAMMING",
    whatItIs: "Powerful compiled language balancing zero-cost abstractions with explicit memory and object lifetimes.",
    howIUseIt: "High-performance computing algorithms, data structures, competitive problem solving, and latency-critical logic.",
    relatedTechnologies: ["STL", "CMake", "Memory Profiling", "Data Structures"]
  },
  {
    id: "java",
    name: "Java",
    category: "PROGRAMMING",
    whatItIs: "Statically typed, object-oriented language renowned for robust enterprise systems and strict type safety.",
    howIUseIt: "Object-oriented design patterns, enterprise application foundations, multithreading paradigms, and backend services.",
    relatedTechnologies: ["JVM Internals", "Concurrency", "Design Patterns", "Spring Foundations"]
  },
  {
    id: "rust",
    name: "Rust",
    category: "PROGRAMMING",
    whatItIs: "Modern systems programming language guaranteeing memory and thread safety without a garbage collector.",
    howIUseIt: "Writing secure, crash-resilient command-line utilities, concurrent micro-benchmarks, and memory-safe network parsing.",
    relatedTechnologies: ["Cargo", "Tokio", "Zero-Cost Abstractions", "Ownership Model"]
  },
  {
    id: "typescript",
    name: "JavaScript / TypeScript",
    category: "PROGRAMMING",
    whatItIs: "Universal web language extended with rigorous static typing, interfaces, and expressive compiler checks.",
    howIUseIt: "Crafting reactive client interfaces, WebSocket visualization dashboards, and type-safe full-stack software.",
    relatedTechnologies: ["React", "Node.js", "Vite", "Tailwind CSS", "Three.js"]
  },

  // AI
  {
    id: "ml",
    name: "Machine Learning",
    category: "AI",
    whatItIs: "Algorithmic methods enabling machines to recognize empirical patterns and perform inductive inferences from data.",
    howIUseIt: "Formulating supervised and unsupervised anomaly detection models to flag malicious traffic and abnormal telemetry.",
    relatedTechnologies: ["Scikit-learn", "Supervised Learning", "Anomaly Detection", "Evaluation Metrics"]
  },
  {
    id: "ai-systems",
    name: "AI Systems",
    category: "AI",
    whatItIs: "End-to-end architectures integrating model inference into resilient software pipelines and automated workflows.",
    howIUseIt: "Connecting model outputs with event triggers, edge sensor streams, and defensive decision matrices.",
    relatedTechnologies: ["Model Deployment", "Inference Optimization", "Data Pipelines", "System Architecture"]
  },
  {
    id: "data-analysis",
    name: "Data Analysis",
    category: "AI",
    whatItIs: "Mathematical inspection, cleaning, transformation, and statistical modeling of complex multidimensional datasets.",
    howIUseIt: "Scrutinizing telemetry streams, validating IEEE power grid dataset distributions, and visualizing metric anomalies.",
    relatedTechnologies: ["Pandas", "NumPy", "Matplotlib / Seaborn", "Statistical Testing"]
  },
  {
    id: "computer-vision",
    name: "Computer Vision",
    category: "AI",
    whatItIs: "Computational interpretation of visual streams for spatial awareness, object detection, and tracking.",
    howIUseIt: "Building edge-based surveillance triggers in SENTRY with real-time bounding polygon intersection calculations.",
    relatedTechnologies: ["OpenCV", "YOLO Architecture", "Video Stream Processing", "Spatial Geometry"]
  },

  // SECURITY
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    category: "SECURITY",
    whatItIs: "The practice and methodology of safeguarding systems, networks, and data from unauthorized interception or disruption.",
    howIUseIt: "Threat modeling, designing defensive architectures, understanding attack surfaces, and applying zero-trust verification.",
    relatedTechnologies: ["Threat Modeling", "Zero-Trust", "Vulnerability Analysis", "Authentication Systems"]
  },
  {
    id: "network-security",
    name: "Network Security",
    category: "SECURITY",
    whatItIs: "Protocols and policies deployed to monitor and prevent unauthorized access or modification of computer networks.",
    howIUseIt: "Packet inspection, analyzing TCP/IP headers, detecting spoofing/injection patterns, and configuring firewall policies.",
    relatedTechnologies: ["Wireshark", "TCP/IP Stack", "Firewalls", "Encrypted Protocols"]
  },
  {
    id: "security-research",
    name: "Security Research",
    category: "SECURITY",
    whatItIs: "Methodological investigation into novel attack vectors, systemic vulnerabilities, and empirical mitigation strategies.",
    howIUseIt: "Researching False Data Injection Attacks (FDIA) on cyber-physical infrastructure and smart grid topologies.",
    relatedTechnologies: ["Threat Analysis", "Academic Literature", "Attack Vector Simulation", "SCADA Security"]
  },
  {
    id: "incident-response",
    name: "Incident Response",
    category: "SECURITY",
    whatItIs: "Structured methodology for detecting, containing, investigating, and recovering from security breaches or anomalies.",
    howIUseIt: "Architecting automated containment webhooks and telemetry audit trails that preserve diagnostic state under attack.",
    relatedTechnologies: ["Audit Logging", "Automated Containment", "Forensics Basics", "Triage Protocols"]
  },

  // SOFTWARE
  {
    id: "fastapi",
    name: "FastAPI",
    category: "SOFTWARE",
    whatItIs: "Modern, high-performance Python web framework built on Starlette, Pydantic, and native async concurrency.",
    howIUseIt: "Building ultra-lean, low-latency API gateways that interface telemetry sensors with machine learning inference workers.",
    relatedTechnologies: ["AsyncIO", "Pydantic", "Uvicorn", "OpenAPI"]
  },
  {
    id: "websockets",
    name: "WebSockets",
    category: "SOFTWARE",
    whatItIs: "Bidirectional, full-duplex communication channel over a single persistent TCP connection.",
    howIUseIt: "Streaming real-time metric updates, anomaly events, and live text signals to client dashboards without polling.",
    relatedTechnologies: ["Full-Duplex Streams", "Socket Protocols", "Backpressure", "Real-Time Sync"]
  },
  {
    id: "rest-apis",
    name: "REST APIs",
    category: "SOFTWARE",
    whatItIs: "Standard architectural style for distributed hypermedia systems using stateless HTTP operations.",
    howIUseIt: "Designing clean, decoupled service interfaces with deterministic HTTP status codes and strict schema validation.",
    relatedTechnologies: ["HTTP/1.1 & HTTP/2", "JSON Schemas", "Authentication Headers", "Rate Limiting"]
  },
  {
    id: "docker",
    name: "Docker",
    category: "SOFTWARE",
    whatItIs: "Containerization platform packaging applications and system dependencies into portable, isolated runtime images.",
    howIUseIt: "Ensuring 100% deterministic reproducibility for ML training pipelines, research testbeds, and edge deployments.",
    relatedTechnologies: ["Dockerfile", "Container Runtimes", "Multi-Stage Builds", "Networking Bridges"]
  },
  {
    id: "git",
    name: "Git",
    category: "SOFTWARE",
    whatItIs: "Distributed version control system providing cryptographic history tracking and branch reconciliation.",
    howIUseIt: "Atomic commits, deliberate branch topologies, peer reviews, and automated CI/CD validation hooks.",
    relatedTechnologies: ["GitHub", "Git Workflows", "Release Tagging", "Code Governance"]
  },
  {
    id: "linux",
    name: "Linux",
    category: "SOFTWARE",
    whatItIs: "Open-source Unix-like operating system kernel powering modern server infrastructure, clouds, and embedded hardware.",
    howIUseIt: "Daily primary environment: shell scripting, process orchestration, network socket diagnostics, and kernel tracing.",
    relatedTechnologies: ["Bash / Zsh", "Systemd", "Networking CLI (ip, netstat)", "Permissions & POSIX"]
  }
];

export interface EcosystemNode {
  id: string;
  name: string;
  group: string;
  description: string;
  connectedTo: string[];
}

export const ecosystemNodes: EcosystemNode[] = [
  {
    id: "aryan",
    name: "ARYAN",
    group: "CENTER",
    description: "The nexus of learning, prototyping, and systems engineering.",
    connectedTo: ["ai", "cybersecurity", "software", "systems", "research", "linux", "automation"]
  },
  {
    id: "ai",
    name: "AI & ML",
    group: "INTELLIGENCE",
    description: "Applying machine learning, graph neural networks, and computer vision to practical defensive tasks.",
    connectedTo: ["aryan", "cybersecurity", "systems", "research"]
  },
  {
    id: "cybersecurity",
    name: "CYBERSECURITY",
    group: "DEFENSE",
    description: "Analyzing threat topologies, protecting critical infrastructure, and architecting zero-trust guarantees.",
    connectedTo: ["aryan", "ai", "systems", "research"]
  },
  {
    id: "software",
    name: "SOFTWARE",
    group: "EXECUTION",
    description: "Crafting robust APIs, real-time WebSocket pipelines, and reactive client dashboards.",
    connectedTo: ["aryan", "systems", "automation", "linux"]
  },
  {
    id: "systems",
    name: "SYSTEMS",
    group: "FOUNDATION",
    description: "Understanding low-level memory layout, networking protocols, hardware interfaces, and concurrency.",
    connectedTo: ["aryan", "software", "cybersecurity", "linux"]
  },
  {
    id: "research",
    name: "RESEARCH",
    group: "METHODOLOGY",
    description: "Investigating cyber-physical attack vectors, reviewing technical literature, and formalizing hypotheses.",
    connectedTo: ["aryan", "ai", "cybersecurity"]
  },
  {
    id: "linux",
    name: "LINUX",
    group: "ENVIRONMENT",
    description: "Command-line precision, process lifecycle control, socket debugging, and container environments.",
    connectedTo: ["aryan", "systems", "software", "automation"]
  },
  {
    id: "automation",
    name: "AUTOMATION",
    group: "EFFICIENCY",
    description: "Designing self-triggering pipelines, autonomous physical security triggers, and automated telemetry.",
    connectedTo: ["aryan", "software", "ai", "linux"]
  }
];
