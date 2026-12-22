import React from "react";
import {
  FaCode,
  FaDatabase,
  FaTools,
  FaMobileAlt,
  FaBrain,
  FaNetworkWired,
  FaCheckCircle,
} from "react-icons/fa";

import { useTheme } from "../Context/ThemeContext";

function Skills() {
  const { bg } = useTheme() || { bg: false };

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <FaCode className="text-success fs-3" />,
      description: "Responsive, accessible web applications and modern user interfaces.",
      skills: ["React.js","JavaScript (ES6+)","HTML5 & CSS3","Tailwind CSS","Bootstrap","Vite","Responsive Design","React Router"],
    },
    {
      title: "Backend & Databases",
      icon: <FaDatabase className="text-success fs-3" />,
      description: "REST APIs, real-time communication, data storage and server-side debugging.",
      skills: ["Node.js / Express.js","Python / FastAPI","REST API Integration","Socket.IO / WebSockets","MongoDB","SQLite","Firebase","API Debugging"],
    },
    {
      title: "Mobile Development",
      icon: <FaMobileAlt className="text-success fs-3" />,
      description: "Cross-platform applications with device integration and local data handling.",
      skills: ["Flutter","Dart","Android Development","Firebase Integration","Riverpod","SMS Parsing","Local Data Storage","ADB"],
    },
    {
      title: "AI, ML & Data Science",
      icon: <FaBrain className="text-success fs-3" />,
      description: "Applied machine learning, computer vision, semantic search and data analysis.",
      skills: ["Python","PyTorch / CNNs / MNIST","YOLO / CLIP","LangChain / LLM Integration","Semantic Embeddings / Cosine Similarity","R / Data Analysis","ONNX","Data Visualization"],
    },
    {
      title: "Networking & SDN",
      icon: <FaNetworkWired className="text-success fs-3" />,
      description: "Software-defined networks, network simulation, remote configuration and telemetry.",
      skills: ["Mininet / MiniEdit","Open vSwitch (OVS)","OpenFlow","Ryu Controller","SDN","TCP/IP & Subnetting","Remote Switch & DHCP Configuration","Network Auditing & Telemetry"],
    },
    {
      title: "Development & Deployment",
      icon: <FaTools className="text-success fs-3" />,
      description: "Version control, deployment, automation, troubleshooting and development environments.",
      skills: ["Git / GitHub","GitHub Actions / Pages","Vercel / Render","Linux / Ubuntu","Java","Unity / NavMesh","Electron","Bug Fixing & Debugging","Software Testing"],
    }
  ];

  return (
    <section
      id="skills"
      className={`py-5 min-vh-100 d-flex align-items-center ${
        bg ? "bg-dark text-white" : "bg-light text-dark"
      }`}
      style={{
        transition:
          "background-color 0.3s ease, color 0.3s ease",
      }}
    >
      <div className="container-fluid container-xl px-4">

        {/* SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-5">

          <span
            className="text-success fw-bold text-uppercase tracking-wider d-block mb-2"
            style={{
              fontSize: "14px",
              letterSpacing: "1px",
            }}
          >
            My Expertise
          </span>

          <h2 className="display-5 fw-extrabold mb-3">
            Technical Skills & Tools
          </h2>

          <div
            className="bg-success mx-auto rounded-pill mb-4"
            style={{
              width: "60px",
              height: "4px",
            }}
          ></div>

          <p
            className={`lead ${
              bg ? "text-white-50" : "text-muted"
            }`}
            style={{
              maxWidth: "720px",
              margin: "0 auto",
              lineHeight: "1.8",
            }}
          >
            Technologies I use across full-stack development, mobile applications, artificial intelligence, data science, networking and deployment.
          </p>

        </div>

        {/* SKILLS GRID */}
        <div className="row g-4 justify-content-center">

          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="col-12 col-md-6 col-lg-4"
            >

              <div
                className="card border-0 rounded-4 p-4 h-100 shadow-sm position-relative overflow-hidden"
                style={{
                  backgroundColor: bg
                    ? "#1a1d20"
                    : "#ffffff",

                  border: bg
                    ? "1px solid #2d3238"
                    : "1px solid #e9ecef",

                  transition:
                    "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 12px 30px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform =
                    "translateY(0)";
                  e.currentTarget.style.boxShadow = "";
                }}
              >

                {/* SOFT GREEN GLOW */}
                <div
                  className="position-absolute top-0 end-0"
                  style={{
                    width: "120px",
                    height: "120px",
                    background:
                      "radial-gradient(circle, rgba(25,135,84,0.12) 0%, transparent 70%)",
                    zIndex: 0,
                  }}
                ></div>

                {/* CARD HEADER */}
                <div className="d-flex align-items-center gap-3 mb-3 position-relative">

                  <div
                    className={`p-3 rounded-4 d-flex align-items-center justify-content-center ${
                      bg ? "bg-dark" : "bg-light"
                    }`}
                    style={{
                      width: "60px",
                      height: "60px",
                    }}
                  >
                    {category.icon}
                  </div>

                  <div>
                    <h3
                      className={`h5 fw-bold mb-1 ${
                        bg ? "text-white" : "text-dark"
                      }`}
                    >
                      {category.title}
                    </h3>

                    <small
                      className={
                        bg
                          ? "text-white-50"
                          : "text-muted"
                      }
                    >
                      Professional Toolkit
                    </small>
                  </div>

                </div>

                {/* DESCRIPTION */}
                <p
                  className={`small mb-4 ${
                    bg ? "text-white-50" : "text-muted"
                  }`}
                  style={{
                    lineHeight: "1.7",
                  }}
                >
                  {category.description}
                </p>

                {/* SKILL ITEMS */}
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {category.skills.map((skill) => (
                    <li key={skill} className={`fw-semibold small d-flex align-items-start gap-2 ${bg ? "text-white" : "text-dark"}`}>
                      <FaCheckCircle size={13} className="text-success flex-shrink-0 mt-1" aria-hidden="true" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;