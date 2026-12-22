export const skillCategories = [
    {
      title: "Frontend Development",
      icon: "FaCode",
      description: "Responsive, accessible web applications and modern user interfaces.",
      skills: ["React.js","JavaScript (ES6+)","HTML5 & CSS3","Tailwind CSS","Bootstrap","Vite","Responsive Design","React Router"],
    },
    {
      title: "Backend & Databases",
      icon: "FaDatabase",
      description: "REST APIs, real-time communication, data storage and server-side debugging.",
      skills: ["Node.js / Express.js","Python / FastAPI","REST API Integration","Socket.IO / WebSockets","MongoDB","SQLite","Firebase","API Debugging"],
    },
    {
      title: "Mobile Development",
      icon: "FaMobileAlt",
      description: "Cross-platform applications with device integration and local data handling.",
      skills: ["Flutter","Dart","Android Development","Firebase Integration","Riverpod","SMS Parsing","Local Data Storage","ADB"],
    },
    {
      title: "AI, ML & Data Science",
      icon: "FaBrain",
      description: "Applied machine learning, computer vision, semantic search and data analysis.",
      skills: ["Python","PyTorch / CNNs / MNIST","YOLO / CLIP","LangChain / LLM Integration","Semantic Embeddings / Cosine Similarity","R / Data Analysis","ONNX","Data Visualization"],
    },
    {
      title: "Networking & SDN",
      icon: "FaNetworkWired",
      description: "Software-defined networks, network simulation, remote configuration and telemetry.",
      skills: ["Mininet / MiniEdit","Open vSwitch (OVS)","OpenFlow","Ryu Controller","SDN","TCP/IP & Subnetting","Remote Switch & DHCP Configuration","Network Auditing & Telemetry"],
    },
    {
      title: "Development & Deployment",
      icon: "FaTools",
      description: "Version control, deployment, automation, troubleshooting and development environments.",
      skills: ["Git / GitHub","GitHub Actions / Pages","Vercel / Render","Linux / Ubuntu","Java","Unity / NavMesh","Electron","Bug Fixing & Debugging","Software Testing"],
    }
  ];

export const projects = [
    {
      id: 1,
      title: "Web Interaction System",
      category: "Real-Time Full Stack App",
      shortDesc:
        "Low-latency real-time chat system built using Socket.io and modern web stack.",
      longDesc:
        "Web Interaction System is a real-time messaging platform designed for speed, reliability, and scalability. It uses Socket.io to enable instant communication, secure message delivery, and smooth UI updates. The project demonstrates full-stack architecture including frontend, backend, and WebSocket communication.",
      liveLink: "https://kwick-web-interaction.vercel.app/",
      githubLink: "https://github.com/IKRAM-ULLAH-4/Web-Interaction-System.git",
      stack: ["React", "Node.js", "Socket.io", "Express", "Tailwind CSS"],
    },
    {
      id: 2,
      title: "Crypto Infinity",
      category: "Web3 Marketing Platform",
      shortDesc:
        "Professional crypto marketing agency website built to generate leads and build Web3 trust.",
      longDesc:
        "Crypto Infinity is a modern Web3 marketing agency platform created to help blockchain startups grow. It includes conversion-optimized layouts, branding, service pages, and SEO-friendly structure. The platform is designed to build authority, capture leads, and turn crypto projects into paying clients.",
      liveLink: "https://cryptoinfinity.space",
      githubLink: "https://github.com/IKRAM-ULLAH-4/crypto-infinity0.git",
      stack: ["React", "Vite", "Tailwind CSS", "Vercel", "SEO"],
    },
    {
      id: 3,
      title: "MNIST Digit Recognition",
      category: "AI / Machine Learning",
      shortDesc:
        "Handwritten digit recognition using a PyTorch CNN trained on the MNIST dataset.",
      longDesc:
        "An AI-powered handwritten digit recognition system built with React, PyTorch, FastAPI, and a CNN trained on the MNIST dataset. Users can draw a digit and receive the predicted digit with confidence probabilities.",
      liveLink: "https://reallikram.github.io/MNIST-Digit-Recognition/",
      githubLink: "https://github.com/ReallIkram/MNIST-Digit-Recognition",
      stack: ["React", "Vite", "PyTorch", "FastAPI", "CNN", "MNIST"],
    },
  ];

export const slug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const entries = [
  { title: "Home", subtitle: "Portfolio", id: "home", path: "", keywords: "ikram ullah software engineer" },
  { title: "Skills", subtitle: "Technical Skills & Tools", id: "skills", keywords: "expertise technologies" },
  { title: "Projects", subtitle: "Selected Works", id: "projects", keywords: "portfolio case study" },
  { title: "Contact Me", subtitle: "Get in touch", id: "contact", keywords: "email whatsapp hire freelance" },
  { title: "About Me", subtitle: "Education and experience", path: "aboutme", keywords: "bio background education experience" },
  ...projects.map(p => ({ title: p.title, subtitle: "Project · " + p.category, id: "project-" + p.id, keywords: [p.shortDesc, p.longDesc, ...p.stack].join(" ") })),
  ...skillCategories.flatMap(c => [
    { title: c.title, subtitle: "Skill category", id: "category-" + slug(c.title), keywords: c.description },
    ...c.skills.map(s => ({ title: s, subtitle: "Skill · " + c.title, id: "skill-" + slug(s), keywords: c.title }))
  ])
];
const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
export function searchPortfolio(query) {
  const q = normalize(query);
  if (!q) return [];
  const terms = q.split(/\s+/);
  return entries.map(item => {
    const title = normalize(item.title);
    const haystack = normalize([item.title, item.subtitle, item.keywords].join(" "));
    if (!terms.every(term => haystack.includes(term))) return null;
    const score = title === q ? 100 : title.startsWith(q) ? 75 : title.includes(q) ? 60 : terms.every(term => title.includes(term)) ? 50 : 10;
    return { ...item, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 12);
}
