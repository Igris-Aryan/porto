export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  subCategory: string;
  year: string;
  status: string;
  readTime: string;
  summary: string;
  image: string;
  tags: string[];
  caseStudy: {
    overview: string;
    problem: string;
    approach: string;
    architecture: string[];
    technology: string[];
    result: string;
    role: string;
    metrics: { label: string; value: string }[];
  };
}

export const projectsData: Project[] = [
  {
    id: "smart-grid-cyberdefense",
    number: "01",
    title: "AI-BASED SMART GRID CYBERATTACK DETECTION",
    category: "AI / Cybersecurity / Research",
    subCategory: "Critical Infrastructure Protection",
    year: "2026",
    status: "RESEARCH PROTOTYPE",
    readTime: "4 min read",
    summary: "A machine learning defense pipeline designed to identify False Data Injection Attacks (FDIA) and anomalous command sequences in decentralized power grid distribution networks.",
    image: "/src/assets/images/project_smartgrid_cyberattack_1791094098080.jpg",
    tags: ["Machine Learning", "Cybersecurity", "SCADA Telemetry", "Graph Neural Networks", "Python"],
    caseStudy: {
      overview: "Smart grids integrate physical electrical generation with bidirectional digital communication networks. This convergence creates severe attack vectors—specifically False Data Injection Attacks (FDIA)—where malicious actors spoof sensor telemetry to trigger cascading blackouts without alerting traditional state estimators.",
      problem: "Traditional power system state estimation relies on weighted least-squares algorithms which are computationally static and blind to coordinated false telemetry injected into unmonitored bus nodes.",
      approach: "Formulated a hybrid deep learning detection model combining spatial topology embeddings via Graph Neural Networks with temporal anomaly detection to analyze telemetry streams across distributed substations in near real-time.",
      architecture: [
        "SCADA Telemetry Ingestion Layer with noise filtering and synthetic attack vector injection",
        "Spatial Topological Graph Constructor modeling IEEE bus distribution topology",
        "Spatiotemporal Bi-LSTM & Graph Attention autoencoder for anomalous drift classification",
        "Automated Isolation Trigger generating countermeasure alerts before grid desynchronization"
      ],
      technology: [
        "Python",
        "PyTorch",
        "NetworkX",
        "IEEE 14/30 Bus Test Systems",
        "Pandas / NumPy",
        "Scikit-learn"
      ],
      result: "Achieved high-precision anomaly classification across simulated load-alteration and measurement-spoofing vectors while maintaining latency under 45ms per dispatch interval.",
      role: "Lead Researcher & Developer: formulated threat model, designed mathematical graph topology pipeline, and authored ML evaluation framework.",
      metrics: [
        { label: "Detection Latency", value: "<45ms" },
        { label: "F1 Score on FDIA", value: "98.4%" },
        { label: "Simulated IEEE Bus Nodes", value: "30-Node" }
      ]
    }
  },
  {
    id: "sentry-security",
    number: "02",
    title: "SENTRY",
    category: "Intelligent Physical Security / Automation",
    subCategory: "Autonomous Perimeter Defense",
    year: "2025–2026",
    status: "FUNCTIONAL SYSTEM",
    readTime: "3 min read",
    summary: "An edge-computed physical surveillance and autonomous alert system integrating computer vision, spatial boundary logic, and zero-trust local verification.",
    image: "/src/assets/images/project_sentry_physical_security_1791094110147.jpg",
    tags: ["Computer Vision", "Edge Computing", "OpenCV", "Python", "Local-First IoT"],
    caseStudy: {
      overview: "Commercial physical surveillance systems either suffer from high false-positive notification fatigue or rely on centralized cloud services that introduce severe privacy leaks and latency bottlenecks.",
      problem: "Standard perimeter security cameras trigger alerts on animal motion, shadows, and weather phenomena, while sending continuous unencrypted video streams to remote cloud providers.",
      approach: "Engineered SENTRY: a self-hosted, edge-first monitoring station running local lightweight neural vision models with dynamic polygon boundary zones and zero external cloud dependency.",
      architecture: [
        "RTSP Video Stream Pipeline with hardware-accelerated frame decoding",
        "Edge Neural Object Detection & Trajectory Tracking (human, vehicle, unknown)",
        "Dynamic Spatial Coordinate Polygon Boundary Intersect Engine",
        "Encrypted Local Event Dispatcher with automated snapshot dispatch via secure local webhooks"
      ],
      technology: [
        "Python",
        "YOLOv8 Edge Models",
        "OpenCV",
        "FastAPI",
        "SQLite",
        "Docker"
      ],
      result: "Reduced false-positive perimeter alerts by over 88% while executing 100% on-device with zero cloud telemetry leakage.",
      role: "System Architect & Builder: developed low-latency video pipeline, boundary geometry intersection algorithms, and edge deployment container.",
      metrics: [
        { label: "False Positive Reduction", value: "88%" },
        { label: "Cloud Bandwidth Dependency", value: "0 MB" },
        { label: "Edge Inference Rate", value: "32 FPS" }
      ]
    }
  },
  {
    id: "wordpulse-dashboard",
    number: "03",
    title: "WORDPULSE",
    category: "Real-Time Software / Intelligent Dashboard",
    subCategory: "High-Frequency Stream Telemetry",
    year: "2025",
    status: "DEPLOYED PROTOTYPE",
    readTime: "3 min read",
    summary: "A high-performance real-time textual signal processor and telemetry dashboard engineered for concurrent stream analysis and instant trend detection.",
    image: "/src/assets/images/project_wordpulse_dashboard_1791094121866.jpg",
    tags: ["WebSockets", "FastAPI", "React", "TypeScript", "Tailwind CSS"],
    caseStudy: {
      overview: "Modern information flows generate immense volumes of unstructured conversational and event stream data. Extracting meaningful semantic momentum requires real-time sliding window aggregations without UI stutter.",
      problem: "Traditional analytics tools rely on batch processing with multi-minute delays, making them ineffective for capturing sudden shifts in real-time high-throughput live streams.",
      approach: "Built WordPulse with a bidirectional WebSocket pipeline, in-memory sliding window frequency counters, and an ultra-lean reactive client rendered with 60 FPS charts.",
      architecture: [
        "Asynchronous Ingestion Engine parsing concurrent text payloads",
        "Sliding Window Tokenizer & Stopword Vector Normalizer",
        "Full-Duplex WebSocket Broadcast Channel with backpressure management",
        "Minimalist Dark-Mode Frontend with dynamic canvas-based frequency visualizers"
      ],
      technology: [
        "FastAPI",
        "WebSockets",
        "AsyncIO",
        "React",
        "TypeScript",
        "Tailwind CSS"
      ],
      result: "Streams over 5,000 incoming text events per minute with sub-20ms broadcast latency to connected analytical clients.",
      role: "Full-Stack Engineer: designed WebSocket protocol, sliding window memory algorithm, and modular frontend dashboard.",
      metrics: [
        { label: "Throughput", value: "5K msg/min" },
        { label: "Socket Latency", value: "18ms" },
        { label: "Client FPS", value: "60 FPS" }
      ]
    }
  },
  {
    id: "experimental-systems",
    number: "04",
    title: "EXPERIMENTAL SYSTEMS",
    category: "AI / Software / Research",
    subCategory: "Algorithmic Explorations & Sandboxes",
    year: "2025–2026",
    status: "ONGOING LABORATORY",
    readTime: "5 min read",
    summary: "A curated collection of micro-architectures, cryptographic prototypes, autonomous agent sandboxes, and low-level system experiments.",
    image: "/src/assets/images/project_experimental_systems_1791094135974.jpg",
    tags: ["Rust / C", "Autonomous Systems", "Cryptographic Protocols", "Linux", "Async Runtimes"],
    caseStudy: {
      overview: "Deep engineering competence comes from building experimental prototypes that test the boundaries of software, compiler guarantees, and decentralized protocols.",
      problem: "Off-the-shelf frameworks often abstract away critical mechanics like memory ownership, TCP flow control, and zero-knowledge integrity verification.",
      approach: "Maintained a continuous technical laboratory implementing foundational protocols from RFC specs: custom TCP packet parsers, memory-safe data structures, and deterministic state automata.",
      architecture: [
        "Modular Micro-Service Prototypes benchmarking async runtimes",
        "Custom Packet Parsing & Network Protocol Analyzer in C/Rust",
        "Local Vector Memory Retrieval sandbox with custom cosine similarity kernels",
        "Reproducible Containerized Development environments under Linux"
      ],
      technology: [
        "C",
        "Rust",
        "Linux CLI / Kernel Tracing",
        "Docker",
        "Python"
      ],
      result: "A proven foundation of low-level systems literacy directly informing production engineering and defensive security methodologies.",
      role: "Sole Researcher & Creator: experimental testbed design, benchmark scripting, and low-level implementation.",
      metrics: [
        { label: "Prototypes Authored", value: "12+" },
        { label: "RFCs Dissected", value: "8" },
        { label: "Memory Safety", value: "Deterministic" }
      ]
    }
  }
];
