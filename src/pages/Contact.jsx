import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({});

  return (
    <section className="section">

      <div className="container">
        <h2>Contact Me</h2>

        <form className="contact-form">
          <input placeholder="Name" />
          <input placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button>Send Message</button>
        </form>
      </div>

    </section>
  );
}

export default Contact;