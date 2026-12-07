
import React from "react";

function Home() {
  return (
    <section className="home" id="home">

      <div className="home-content">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Ajay Kumar</span>
        </h1>

        <h2>Aspiring Frontend Developer</h2>

        <p className="description">
          I am a BTech CS-IT student and aspiring frontend developer.
          I enjoy creating responsive and user-friendly websites
          using HTML, CSS, JavaScript and React.
          Currently, I am learning Backend Development.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="primary-btn">
            View My Projects
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="home-image">
        <div className="profile-circle">
          AK
        </div>
      </div>

    </section>
  );
}

export default Home;
