
function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">

        <div className="about-card">
          <h3>Who Am I?</h3>

          <p>
            Hello! I am Ajay Kumar, a BTech CS-IT student
            from Faridabad, Haryana. I am an aspiring
            Frontend Developer interested in creating
            modern and responsive websites.
          </p>

          <p>
            I have learned HTML, CSS, JavaScript,
            React and Bootstrap. I enjoy learning
            new technologies and building projects.
            Currently, I am exploring Backend
            Development.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-box">
            <h4>Name</h4>
            <p>Ajay Kumar</p>
          </div>

          <div className="detail-box">
            <h4>Education</h4>
            <p>BTech (CSE/IT)</p>
          </div>

          <div className="detail-box">
            <h4>College</h4>
            <p>PTLR College of Technology</p>
          </div>

          <div className="detail-box">
            <h4>Location</h4>
            <p>Faridabad, Haryana</p>
          </div>

          <div className="detail-box">
            <h4>Experience</h4>
            <p>Fresher</p>
          </div>

          <div className="detail-box">
            <h4>Career Interest</h4>
            <p>Frontend Development</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
