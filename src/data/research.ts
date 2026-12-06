export interface ResearchTopic {
  number: string;
  title: string;
  tagline: string;
  category: string;
  status: string;
  readTime: string;
  description: string;
  keyQuestions: string[];
  findingsOrMethodology: string;
  relatedDisciplines: string[];
}

export const researchArchive: ResearchTopic[] = [
  {
    number: "01",
    title: "AI × CYBERSECURITY",
    tagline: "Anomaly detection and False Data Injection mitigation in critical infrastructures",
    category: "Defensive Cyber-Physical Systems",
    status: "ACTIVE EXPERIMENTATION",
    readTime: "3 min read",
    description: "Investigating how graph attention networks and temporal autoencoders can detect coordinated telemetry spoofing attacks on decentralized power grids before cascading desynchronization occurs.",
    keyQuestions: [
      "Can graph neural networks isolate malicious bus node telemetry without historical attack labels?",
      "What is the mathematical threshold where spoofed state estimates bypass classic weighted least squares?",
      "How can inference latency be minimized to under 50ms for mission-critical edge substations?"
    ],
    findingsOrMethodology: "Combining spatial topology graphs with temporal sliding-window autoencoders yields significantly higher sensitivity to stealthy FDIA compared to standalone time-series predictors.",
    relatedDisciplines: ["Deep Learning", "Power Systems", "State Estimation", "SCADA Protocols"]
  },
  {
    number: "02",
    title: "INTELLIGENT AUTOMATION",
    tagline: "Autonomous edge vision nodes with zero-trust local verification",
    category: "Edge Compute & Spatial Vision",
    status: "PROTOTYPED & BENCHMARKED",
    readTime: "2 min read",
    description: "Designing decentralized physical security architectures that execute computer vision inference directly on embedded micro-stations, eliminating cloud telemetry leakage and alert fatigue.",
    keyQuestions: [
      "How to execute 30+ FPS spatial boundary polygon intersection calculations on low-power edge silicon?",
      "What is the optimal trajectory tracking heuristic to differentiate human intent from environmental noise?",
      "Can local-first event webhooks maintain 99.9% delivery reliability without public internet dependencies?"
    ],
    findingsOrMethodology: "Edge polygon containment checks combined with Kalman filter trajectory stabilization eliminated 88% of false alerts caused by foliage and animals.",
    relatedDisciplines: ["Computer Vision", "Edge IoT", "Concurrency", "Local-First Architecture"]
  },
  {
    number: "03",
    title: "SECURE SYSTEM DESIGN",
    tagline: "Formal boundaries, memory integrity, and resilient protocol parsing",
    category: "Systems & Defensive Engineering",
    status: "ONGOING INVESTIGATION",
    readTime: "3 min read",
    description: "Studying how memory-safe programming languages, compiler guarantees, and deterministic state automata prevent entire classes of buffer overflow, concurrency race, and protocol desynchronization bugs.",
    keyQuestions: [
      "What are the precise performance costs of zero-copy packet deserialization in memory-safe languages?",
      "How can zero-trust verification principles be integrated at the socket transport layer?",
      "Where do high-level abstractions introduce hidden security flaws in modern distributed architectures?"
    ],
    findingsOrMethodology: "Enforcing strict compile-time ownership invariants and deterministic state machines reduces runtime defensive checks while delivering predictable latency guarantees.",
    relatedDisciplines: ["Operating Systems", "Memory Safety", "Network Protocols", "Compiler Guarantees"]
  },
  {
    number: "04",
    title: "EXPERIMENTAL AI SYSTEMS",
    tagline: "Agentic sandboxes, streaming inference pipelines, and deterministic tools",
    category: "Artificial Intelligence & Tool Augmentation",
    status: "LABORATORY STAGE",
    readTime: "4 min read",
    description: "Exploring the boundaries of generative and predictive computational intelligence: integrating vector embeddings, deterministic execution sandboxes, and structured reasoning engines.",
    keyQuestions: [
      "How can deterministic verification barriers be placed around non-deterministic AI outputs?",
      "What streaming protocols best maintain sub-50ms token and signal throughput in client dashboards?",
      "Can autonomous tool execution be contained within strict capability-based security boundaries?"
    ],
    findingsOrMethodology: "Decoupling probabilistic generation from deterministic validation pipelines ensures system invariants remain unbroken even during unpredictable model drift.",
    relatedDisciplines: ["Machine Learning", "System Sandboxing", "Information Retrieval", "Streaming Systems"]
  }
];

export interface BuildingArea {
  status: string;
  title: string;
  focus: string;
  description: string;
  technologies: string[];
  metricsOrState: string;
}

export const currentlyBuildingList: BuildingArea[] = [
  {
    status: "ACTIVE",
    title: "AI SYSTEMS",
    focus: "Graph Topology & Threat Invariants",
    description: "Exploring intelligent systems that combine software, automation and practical problem solving. Currently refining spatiotemporal graph neural models for anomaly isolation.",
    technologies: ["PyTorch", "GNNs", "FastAPI", "Python"],
    metricsOrState: "IEEE 30-bus validation suite in progress"
  },
  {
    status: "ACTIVE",
    title: "SECURITY RESEARCH",
    focus: "Cyber-Physical Telemetry & Attack Surface Analysis",
    description: "Deepening literature review and threat vector modeling on decentralized energy grids, SCADA protocols, and stealthy sensor injection vectors.",
    technologies: ["SCADA Emulation", "Wireshark", "Network Protocols"],
    metricsOrState: "Threat model formulation & whitepaper drafting"
  },
  {
    status: "ACTIVE",
    title: "SOFTWARE EXPERIMENTS",
    focus: "Low-Latency Stream Architecture",
    description: "Testing concurrent WebSocket topologies, zero-copy packet serialization, and memory profiling on Unix socket connections.",
    technologies: ["Rust", "TypeScript", "WebSockets", "Docker"],
    metricsOrState: "Sub-20ms packet dispatch benchmarks"
  },
  {
    status: "ACTIVE",
    title: "INTELLIGENT AUTOMATION",
    focus: "Edge Vision & Spatial Containment",
    description: "Optimizing on-device video decoding pipelines and polygon intersect heuristics for ultra-low power physical perimeter surveillance.",
    technologies: ["OpenCV", "Edge Vision", "Linux POSIX"],
    metricsOrState: "32 FPS inference on local edge compute"
  }
];
