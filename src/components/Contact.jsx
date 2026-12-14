
import React from 'react'

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-heading">
        <p className="section-eyebrow">GET IN TOUCH</p>
        <h2>Let's Work <span>Together.</span></h2>
        <p className="section-subtitle">
          Have an opportunity or an interesting project? I'd love to hear from you.
        </p>
      </div>

      <div className="contact-card">
        <h3>Let's connect!</h3>
        <p>
          I'm open to internship opportunities, collaborations and
          meaningful projects.
        </p>

        <a
          className="contact-email"
          href="mailto:mehakaroraaa111@gmail.com"
        >
          mehakaroraaa111@gmail.com ↗
        </a>

        <div className="contact-links">
          <a href="https://github.com/mehakaroraaa111" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
