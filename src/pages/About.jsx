function About() {
  return (
    <section className="about section">

      <div className="container about-grid">

        <img src="https://via.placeholder.com/300" alt="about" />

        <div>
          <h2>About Me</h2>
          <p>
            I am a MERN Stack Developer passionate about building efficient and
            user-friendly applications. I enjoy solving real-world problems.
          </p>

          <h3>Skills</h3>
          <div className="skills">
            <span>React</span>
            <span>Node.js</span>
            <span>MongoDB</span>
            <span>JavaScript</span>
            <span>CSS</span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default About;