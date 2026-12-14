
import React from 'react'

const projects = [
  {
    number: '01',
    title: 'Expense Tracker',
    category: 'Full-Stack Development',
    description:
      'A full-stack expense management application with secure authentication, JWT-protected routes and expense CRUD operations.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/mehakaroraaa111/nodejs-expense-tracker',
    demo: 'https://expense-tracker-pi-silk-32.vercel.app/',
    image: '/images/expense-tracker.png',
  },
  {
    number: '02',
    title: 'StreetBites',
    category: 'Frontend Development',
    description:
      'A restaurant discovery platform where users can explore restaurants, browse categories and discover ratings and reviews.',
    tech: ['React', 'Tailwind CSS', 'React Router', 'Vite'],
    github: 'https://github.com/mehakaroraaa111/StreetBites-react',
    demo: 'https://street-bites-react-dm50qeo5e-mehakmehak11.vercel.app/',
    image: '/images/streetbites.home.png',
  },
  {
    number: '03',
    title: 'GeoNex / SatQuery',
    category: 'Hackathon Project',
    description:
      'A Smart India Hackathon 2026 concept exploring natural-language queries over remote-sensing data and change detection.',
    tech: ['Python', 'AI Concept', 'Remote Sensing'],
    github: 'https://github.com/mehakaroraaa111',
    demo: '',
    image: null,
  },
]

function Projects() {
  return (
    <section className="projects-section" id="projects">

      <div className="section-heading">
        <p className="section-eyebrow">MY RECENT WORK</p>

        <h2>
          Featured <span>Projects.</span>
        </h2>

        <p className="section-subtitle">
          Things I've built while learning, experimenting and growing.
        </p>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            {/* Project Image */}
            {project.image && (
              <div className="project-image">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                />
              </div>
            )}

            <div className="project-content">

              {/* Project Number and Category */}
              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              {/* Project Information */}
              <h3>{project.title}</h3>

              <p className="project-description">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>

              {/* Project Links */}
              <div className="project-links">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}

              </div>
            </div>
          </article>
        ))}

      </div>
    </section>
  )
}

export default Projects
