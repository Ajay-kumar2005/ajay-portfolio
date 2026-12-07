
function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailtoLink =
      `mailto:ajaysingh02022005@gmail.com` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;

    window.location.href = mailtoLink;
  };

  return (
    <section className="contact" id="contact">

      <div className="contact-heading">
        <p className="contact-subtitle">GET IN TOUCH</p>

        <h2>
          Contact <span>Me</span>
        </h2>

        <p className="contact-description">
          Have a project in mind or looking for a developer?
          Feel free to contact me for internships,
          opportunities or collaboration.
        </p>
      </div>

      <div className="contact-container">

        {/* Left Side - Contact Information */}
        <div className="contact-info">

          <h3>Let's Connect!</h3>

          <p className="contact-info-text">
            I am currently looking for opportunities
            to learn, grow and start my professional journey.
          </p>

          <div className="contact-item">
            <div className="contact-icon">📧</div>

            <div>
              <h4>Email</h4>
              <a href="mailto:ajaysingh02022005@gmail.com">
                ajaysingh02022005@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">📍</div>

            <div>
              <h4>Location</h4>
              <p>Faridabad, Haryana, India</p>
            </div>
          </div>

          <div className="contact-message">
            <h4>Let's Build Something Together!</h4>
            <p>
              Open to learning, internships and
              exciting opportunities.
            </p>
          </div>

        </div>

        {/* Right Side - Contact Form */}
        <div className="contact-form">

          <h3>Send Me a Message</h3>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
            />

            <textarea
              name="message"
              placeholder="Write Your Message..."
              rows="5"
              required
            />

            <button type="submit">
              Send Message ↗
            </button>

          </form>

          <p className="form-note">
            Your email application will open with your
            message details filled in.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Contact;
