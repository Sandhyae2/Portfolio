
import { useState, useRef, useEffect } from "react";

import NeuralTexture from "./components/NeuralTexture";
import NeuralBrain from "./components/Neuralbrain";
import MindFiles from "./components/MindFiles";

import "./App.css";
import { Mail } from "lucide-react";

// PROJECT DATA
const projects = [
  {
    id: "pd",
    number: "01",
    category: "COMPUTATIONAL NEUROSCIENCE",
    title: "Electrophysiology of Parkinson's Disease",
    description:
      "Investigating the influence of alpha-synuclein aggregation on the electrophysiology of dopaminergic neurons in Parkinson's disease.",
    tools: ["Python", "MATLAB", "NumPy", "SciPy", "Matplotlib"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Sandhyae2/Electrophysiology-of-PD",
      },
    ],
    status: "ONGOING",
  },
  {
    id: "eeg",
    number: "02",
    category: "NEURAL DATA ANALYSIS",
    title: "EEG-Based Fatigue Detection",
    description:
      "An EEG signal-processing and machine-learning pipeline to distinguish between normal and fatigue states.",
    tools: ["Python", "MNE-Python", "Scikit-learn", "Streamlit"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Sandhyae2/EEG-Fatigue-Detection",
      },
      {
        label: "Website",
        url: "https://eeg-fatigue-detection.streamlit.app/",
      },
    ],
    status: "June 2026",
  },
  {
    id: "reform",
    number: "03",
    category: "BIOINFORMATICS",
    title: "ReForm — The Science of Becoming Whole Again",
    description:
      "An interactive exploration of regeneration-associated genes and biological pathways using human and axolotl data.",
    tools: ["R", "Shiny", "GO", "KEGG", "Reactome"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Sandhyae2/ReForm_axolotl",
      },
      {
        label: "Website",
        url: "https://sandhyae.shinyapps.io/rna_analysis/",
      },
    ],
    status: "November 2026",
  },
  {
    id: "microbial",
    number: "04",
    category: "MICROBIAL BIOINFORMATICS",
    title: "GraintoGut",
    description:
      "Exploring the functional potential of millet-derived lactic acid bacteria using 16S rRNA sequence, pathway analysis.",
    tools: ["PICRUSt2", "Python", "Pandas", "Streamlit"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/Sandhyae2/GraintoGut",
      },
      {
        label: "Website",
        url: "https://graintogut.streamlit.app/",
      },
    ],
    status: "Aug – Oct 2025",
  },
];

function App() {
  const [activeProject, setActiveProject] = useState(0);

  // SCROLL-BASED SECTION TRANSITIONS
  useEffect(() => {
    const sections = document.querySelectorAll(".scroll-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: "-15% 0px -15% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // DRAG INTERACTION
  const dragStartX = useRef(0);
  const dragMoved = useRef(false);
  const isDragging = useRef(false);

  const handlePointerDown = (event) => {
    if (event.target.closest("a, button")) return;

    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragStartX.current = event.clientX;
    dragMoved.current = false;
    isDragging.current = true;

    event.currentTarget.setPointerCapture(event.pointerId);

    event.preventDefault();
    window.getSelection()?.removeAllRanges();
  };

  const handlePointerMove = (event) => {
    if (!isDragging.current) return;

    const distance = event.clientX - dragStartX.current;

    if (Math.abs(distance) > 8) {
      dragMoved.current = true;
    }
  };

  const handlePointerUp = (event) => {
    if (!isDragging.current) return;

    const distance = event.clientX - dragStartX.current;

    isDragging.current = false;

    if (Math.abs(distance) > 50) {
      dragMoved.current = true;

      setActiveProject((current) => {
        const direction = distance < 0 ? 1 : -1;

        return (
          (current + direction + projects.length) % projects.length
        );
      });
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handlePointerCancel = () => {
    isDragging.current = false;
    dragMoved.current = false;
  };

  // DETERMINE OVERLAPPING 3D CARD POSITIONS
  const getPosition = (index) => {
    const offset =
      (index - activeProject + projects.length) % projects.length;

    if (offset === 0) return "active";
    if (offset === 1) return "right";

    return "left";
  };

  // HANDLE CARD CLICK
  const handleCardClick = (index) => {
    if (dragMoved.current) {
      dragMoved.current = false;
      return;
    }

    if (getPosition(index) !== "active") {
      setActiveProject(index);
    }
  };

  return (
    <main className="portfolio">
      <NeuralTexture />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-name">Sandhya Elumalai</p>

          <p className="eyebrow">
            NEUROSCIENCE · BIOINFORMATICS · COMPUTATIONAL BIOLOGY
          </p>

          <h1>Exploring the complexity of life</h1>

          <div className="hero-status">
            <p>
              Research Intern · Computational Neuroscience ·
              Azim Premji University
            </p>
          </div>

          {/* SOCIAL AND CV LINKS */}
          <div className="hero-links">
            <a
              href="https://www.linkedin.com/in/sandhya-bioinformatics/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM8 19H5V9h3v10ZM6.5 7.73a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.27-1.87 2.57V19h-3V9h2.88v1.37h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.61 2 3.61 4.6V19Z"
                />
              </svg>
            </a>

            <a
              href="https://github.com/Sandhyae2"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.12-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3.01 0 4.28-2.62 5.22-5.12 5.5.4.35.76 1.02.76 2.06v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
                />
              </svg>
            </a>

            <a
              href="/cv/sandhyaelumalai_cv.pdf"
              target="_blank"
              rel="noreferrer"
              aria-label="CV"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 2v6h6M8 13h8M8 17h8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* EXISTING ROTATING BRAIN */}
        <div className="brain-container">
          <NeuralBrain />
        </div>
      </section>

      {/* JOURNEY + MIND FILES */}
      <section className="story-row">
        <div className="where-it-began">
          <p className="story-eyebrow">
            A LITTLE ABOUT THE JOURNEY
          </p>

          <p className="story-quote">
            "It started with a simple curiosity of how does something as
            complex as life actually work?"
          </p>
          <p className="story-quote">
            "From Biotechnology to Bioinformatics, my journey gradually moved towards
            understanding biological systems through computation. Exploration of different areas 
            led to neuroscience, where I was drawn to computational modelling, neural activity
            and the science behind it."
          </p>
        </div>

        <div className="mind-files-column">
          <MindFiles />
        </div>
      </section>

      {/* RESEARCH EXPERIENCE */}
      <section className="research-experience scroll-reveal">
        <div className="research-heading">
          <h2>Experience</h2>
        </div>

        <article className="research-entry">
          <div className="research-entry-label">
            <span>01</span>
            <span className="research-current">PRESENT</span>
          </div>

          <div className="research-entry-content">
            <h3>Research Intern</h3>
            <h4>Azim Premji University, Bengaluru</h4>

            <p className="research-domain">
              Computational Neuroscience
            </p>

            <p className="research-description">
              Continuing my MSc dissertation research investigating
              the influence of alpha-synuclein aggregation on the
              electrophysiology of dopaminergic neurons in
              Parkinson's disease.
            </p>

            <div className="research-tools">
              <span>· Python</span>
              <span>· MATLAB</span>
              <span>· NumPy</span>
            </div>
          </div>
        </article>

        <article className="research-entry">
          <div className="research-entry-label">
            <span>02</span>
            <span>Aug – Oct 2025</span>
          </div>

          <div className="research-entry-content">
            <h3>Research Intern</h3>

            <h4>
              JSS Academy of Higher Education and Research, Mysuru
            </h4>

            <p className="research-domain">
              Bioinformatics
            </p>

            <p className="research-description">
              Worked on functional prediction of millet-derived
              lactic acid bacteria using 16S rRNA data, including
              pathway analysis and development of an interactive
              application for visualising functional profiles.
            </p>

            <p className="research-tools">
              · PICRUSt2 · KEGG · Streamlit
            </p>
          </div>
        </article>
      </section>

      {/* PROJECT CAROUSEL */}
      <section className="projects-section scroll-reveal">
        <div className="projects-heading">
          <h2>Research & Projects</h2>
          <p>
            Exploring questions across neuroscience and bioinformatics.
          </p>
        </div>

        <div className="project-carousel">
          <div
            className="carousel-stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >
            {projects.map((project, index) => (
              <article
                key={project.id}
                className={`carousel-card ${getPosition(index)}`}
                onClick={() => handleCardClick(index)}
                role="button"
                tabIndex={0}
                aria-label={`Select ${project.title}`}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();

                    if (getPosition(index) !== "active") {
                      setActiveProject(index);
                    }
                  }
                }}
              >
                {/* PD BACKGROUND IMAGE */}
                {project.id === "pd" && (
                  <img
                    src="/images/pd_neuron_network.png"
                    className="pd-neuron-art"
                    alt=""
                    aria-hidden="true"
                  />
                )}

                {/* EEG BACKGROUND IMAGE */}
                {project.id === "eeg" && (
                  <img
                    src="/images/eeg_brain.png"
                    className="eeg-brain-art"
                    alt=""
                    aria-hidden="true"
                  />
                )}

                <div className="carousel-card-content">
                  <div className="carousel-card-top">
                    <span className="carousel-number">
                      {project.number}
                    </span>

                    {project.status && (
                      <span className="carousel-status">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <p className="carousel-category">
                    {project.category}
                  </p>

                  <h3>{project.title}</h3>

                  <p className="carousel-description">
                    {project.description}
                  </p>

                  <div className="carousel-tools">
                    {project.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>

                  {/* PROJECT LINKS */}
                  {project.links.length > 0 && (
                    <div className="carousel-links">
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onPointerDown={(event) => event.stopPropagation()}
                          onClick={(event) => event.stopPropagation()}
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HACKATHONS */}
      <section className="research-experience hackathons-section scroll-reveal">
        <div className="research-heading">
          <h2>Hackathons</h2>
        </div>

        {/* HACKATHON 01 — IIT GUWAHATI */}
        <article className="research-entry">
          <div className="research-entry-label">
            <span>01</span>
            <span className="hackathon-award">1ST PRIZE</span>
          </div>

          <div className="research-entry-content">
            <h3>BioHackathon</h3>

            <h4>IIT Guwahati</h4>

            <p className="research-domain">
              Multi-Omics · Cancer Biomarker Discovery
            </p>

            <p className="research-description">
              Worked on biomarker discovery for lung adenocarcinoma
              using the CPTAC-LUAD multi-omics dataset. The project
              explored molecular signatures associated with lung
              adenocarcinoma through integrated omics analysis.
            </p>

            <p className="research-tools hackathon-link">
              <a
                href="https://github.com/Sandhyae2/Hackathon"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </p>
          </div>
        </article>

        {/* HACKATHON 02 — IBAB */}
        <article className="research-entry">
          <div className="research-entry-label">
            <span>02</span>
            <span>TEAM ALPHA BENDERS</span>
          </div>

          <div className="research-entry-content">
            <h3>ML for Protein Engineering Hackathon</h3>

            <h4>IBAB × Locksmith Bio</h4>

            <p className="research-domain">
              Challenge 02 · De novo Antibody Design
            </p>

            <p className="research-description">
              Worked on a computational antibody-design challenge
              targeting PD-1, exploring antibody variable-region
              modelling, structural prediction and evaluation of
              protein–protein interactions.
            </p>

            <p className="research-tools">
              ABodyBuilder · AlphaFold2-Multimer · PyMOL · PRODIGY
            </p>

            <p className="research-tools hackathon-link">
              <a
                href="https://github.com/Sandhyae2/IBAB_Hackathon"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </p>
          </div>
        </article>

        {/* HACKATHON 03 — BOLTZMANN */}
        <article className="research-entry">
          <div className="research-entry-label">
            <span>03</span>
            <span>COMPUTATIONAL STRUCTURAL BIOLOGY</span>
          </div>

          <div className="research-entry-content">
            <h3>Boltzmann AI Research Agent Hackathon</h3>

            <h4>
              AI-Assisted Protein Design and Structural Analysis
            </h4>

            <p className="research-domain">
              De novo Protein Candidate Design
            </p>

            <p className="research-description">
              Explored de novo protein candidates designed to mimic
              the regulatory interface of 6S RNA with the sigma-70
              subunit of RNA polymerase, followed by computational
              docking and protein–protein interaction analysis.
            </p>

            <p className="research-tools">
              MegaDock · PRODIGY · Protein Structure Analysis
            </p>

            <p className="research-tools hackathon-link">
              <a
                href="https://github.com/Sandhyae2/Boltzmann_Hackathon"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </p>
          </div>
        </article>
      </section>

      {/* PUBLICATIONS SECTION */}
      <section className="research-experience publications-section scroll-reveal">
        <div className="research-heading">
          <h2>Publication</h2>
        </div>

        <div className="research-entry">
          <div className="research-entry-label">
            <span className="research-domain">PUBLISHED · 2026</span>
          </div>

          <div className="research-entry-content">
            <h3>
              Biomarker Discovery for Lung Adenocarcinoma Using CPTAC-LUAD
              Multi-Omics Dataset
            </h3>

            <h4>
              Sandhya Elumalai, Aishwarya M, S. Varsha
            </h4>

            <p className="research-description">
              American Journal of Applied Bio-Technology Research, 5, 26–39, 2026.
            </p>

            <p className="research-tools">
              DOI: 10.15864/ajabtr.514
            </p>

            <div className="publication-link">
              <a
                href="https://ajabtr.smartsociety.org/wp-content/uploads/2026/07/Paper-4.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                READ PUBLICATION ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="research-experience skills-section scroll-reveal">
        <div className="research-heading">
          <h2>Skills</h2>
        </div>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Programming </h3>
            <p>
              · Python · MATLAB · R · C
            </p>
          </div>

          <div className="skill-card">
            <h3>Libraries</h3>
            <p>
              · NumPy · Pandas · Matplotlib · SciPy
            </p>
          </div>

          <div className="skill-card">
            <h3>Bioinformatics</h3>
            <p>
              · Cytoscape · AutoDock · PyMOL
            </p>
          </div>

          <div className="skill-card skill-card-wide">
            <h3>Machine Learning</h3>
            <p>
              · Scikit-learn · MNE-Python
            </p>
          </div>
            
          <div className="skill-card">
            <h3>Web Applications</h3>
            <p>
              · Streamlit · Shiny
            </p>
           </div>

          <div className="skill-card">
            <h3>Transcriptomics</h3>
            <p>
              · DESeq2 · ggplot2 · Plotly 
            </p>
              
          </div>
        </div> 
      </section>

      {/* EDUCATION SECTION */}
      <section className="research-experience education-section scroll-reveal">
        <div className="research-heading">
          <h2>Education</h2>
        </div>

        <div className="research-entry">
          <div className="research-entry-label">
            <span className="research-domain">POSTGRADUATE</span>
          </div>

          <div className="research-entry-content">
            <h3>MSc Bioinformatics</h3>
            <h4>JSS Academy of Higher Education & Research, Mysuru</h4>
          </div>
        </div>

        <div className="research-entry">
          <div className="research-entry-label">
            <span className="research-domain">UNDERGRADUATE</span>
          </div>

          <div className="research-entry-content">
            <h3>BSc Biotechnology & Chemistry</h3>
            <h4>Mount Carmel College, Bengaluru</h4>
          </div>
        </div>
      </section>

      {/* CLOSING SIGN-OFF */}
      <section className="closing-section">
        <h2>WELL, THAT'S A WRAP. OR IS IT?</h2>
        <div className="closing-signoff">
          <a
            href="mailto:sandhyaelumalai76@gmail.com"
            aria-label="Send me an email"
          >
            <Mail size={18} />
          </a>
          <p>Stay curious. Keep exploring..... Hope our paths cross!✨ </p>
        </div>
      </section>
    </main>
  );
}

export default App;
