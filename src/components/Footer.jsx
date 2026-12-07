
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <h2>Ajay<span>.</span></h2>

        <p>
          Frontend Developer | 
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Ajay Kumar.
          All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
