
function Projects() {
  const projectList = [
    {
      number: "01",
      name: "Facebook Login Page Clone",
      category: "Frontend Project",
      description:
        "A Facebook-inspired login page created using HTML and CSS. Focused on layout, styling and form design.",
      technologies: ["HTML", "CSS"],
      icon: "📘",
      liveLink: "https://stately-naiad-f2c25f.netlify.app/"
    },
    {
      number: "02",
      name: "Blinkit UI Clone",
      category: "Frontend Project",
      description:
        "A Blinkit-inspired shopping interface built to practice web layouts, product sections and CSS styling.",
      technologies: ["HTML", "CSS"],
      icon: "🛒",
      liveLink: "https://funny-valkyrie-37c5d6.netlify.app/"
    },
    {
      number: "03",
      name: "YouTube UI Clone",
      category: "Frontend Project",
      description:
        "A YouTube-inspired interface created to practice page structure, navigation layout and video content cards.",
      technologies: ["HTML", "CSS"],
      icon: "▶️",
      liveLink:  "https://tangerine-kelpie-93975b.netlify.app/"
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-heading">
        <p>MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>
        <p className="projects-subtitle">
          Some of the projects I have created while learning web development.
        </p>
      </div>

      <div className="projects-grid">
        {projectList.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-preview">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-icon">
                {project.icon}
              </span>

              <h3>{project.name}</h3>
              <span className="project-category">
                {project.category}
              </span>
            </div>

            <div className="project-info">
              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-footer">
                <span>Frontend Development</span>
                <span className="project-status">
                  Completed
                </span>
              </div>

              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="live-demo-btn"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
