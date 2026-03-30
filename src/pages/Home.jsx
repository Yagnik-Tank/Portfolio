function Home() {
  return (
    <section className="hero">

      <div className="hero-left">
        <h1>
          Hi, I'm <span>Yagnik</span>
        </h1>

        <p>
          MERN Stack Developer building modern, scalable web applications.
        </p>

        <div className="buttons">
          <button className="btn primary">Hire Me</button>
          <button className="btn secondary">Download CV</button>
        </div>
      </div>

      <div className="hero-right">
        <img
          src="https://via.placeholder.com/300"
          alt="profile"
        />
      </div>

    </section>
  );
}

export default Home;