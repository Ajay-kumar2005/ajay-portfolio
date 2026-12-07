
function Skills() {
  const frontendSkills = [
    { name: "HTML5", icon: "🌐", desc: "Website Structure" },
    { name: "CSS3", icon: "🎨", desc: "Website Styling" },
    { name: "JavaScript", icon: "⚡", desc: "Website Functionality" },
    { name: "React.js", icon: "⚛️", desc: "Frontend Development" },
    { name: "Bootstrap", icon: "🅱️", desc: "Responsive Design" }
  ];

  const learningSkills = [
    { name: "Node.js", desc: "Backend Development" },
    { name: "Express.js", desc: "Backend Framework" }
  ];

  return (
    <section className="skills" id="skills">

      <div className="skills-heading">
        <p>MY TECHNICAL KNOWLEDGE</p>
        <h2>My <span>Skills</span></h2>
        <p className="skills-subtitle">
          Technologies I have learned and currently exploring.
        </p>
      </div>

      <h3 className="skill-category">Frontend Technologies</h3>

      <div className="skills-grid">
        {frontendSkills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <p>{skill.desc}</p>
          </div>
        ))}
      </div>

      <h3 className="skill-category learning-title">
        Currently Learning
      </h3>

      <div className="skills-grid learning-grid">
        {learningSkills.map((skill, index) => (
          <div className="skill-card learning-card" key={index}>
            <div className="skill-icon">📚</div>
            <h3>{skill.name}</h3>
            <p>{skill.desc}</p>
            <span className="learning-badge">In Progress</span>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
