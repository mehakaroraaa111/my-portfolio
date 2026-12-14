
import { motion } from 'framer-motion'
import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  Database,
  Globe,
  Server,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: Globe,
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'React Router'],
  },
  {
    title: 'Backend Development',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Mongoose'],
  },
  {
    title: 'Database & Tools',
    icon: Database,
    skills: ['MongoDB', 'SQL', 'Git', 'GitHub', 'VS Code', 'Vercel'],
  },
  {
    title: 'Programming',
    icon: Code2,
    skills: ['Java', 'C++', 'Data Structures', 'OOP'],
  },
]

export default function About() {
  return (
    <section className="about-section" id="about">

      {/* Section heading */}
      <div className="section-heading">
        <p className="section-eyebrow">GET TO KNOW ME</p>
        <h2>About <span>Me.</span></h2>
        <p className="section-subtitle">
          A little about my journey, interests and the technologies I work with.
        </p>
      </div>

      {/* About content */}
      <div className="about-grid">

        <motion.div
          className="about-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="card-icon">
            <Code2 size={25} />
          </div>

          <h3>Who I Am</h3>

          <p>
            I'm a Computer Science undergraduate interested in software
            development and building practical web applications.
            I enjoy understanding how applications work behind the scenes,
            especially APIs, backend logic and database interactions.
          </p>

          <p>
            I believe in learning by building, experimenting with code
            and improving through real-world projects.
          </p>

          <div className="about-tags">
            <span>Problem Solving</span>
            <span>Full-Stack Development</span>
            <span>Continuous Learning</span>
          </div>
        </motion.div>

        <motion.div
          className="about-card experience-card"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="card-icon">
            <BriefcaseBusiness size={25} />
          </div>

          <p className="card-label">INTERNSHIP EXPERIENCE</p>
          <h3>Web Development Intern</h3>
          <h4>The Fineworks</h4>
          <p className="experience-date">June 2026 – August 2026</p>

          <p>
            Worked on responsive web interfaces and client-facing projects,
            including Prashant Mobile Solutions and Destinova.
            Contributed to UI improvements, debugging and development
            workflows using Git and GitHub.
          </p>
        </motion.div>

      </div>

      {/* Education */}
      <motion.div
        className="education-card"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="education-icon">
          <GraduationCap size={30} />
        </div>

        <div>
          <p className="card-label">EDUCATION</p>
          <h3>Bachelor of Science in Computer Science</h3>
          <p>NIMS University, Rajasthan</p>
          <span className="education-date">
            Expected Graduation: April 2028
          </span>
        </div>
      </motion.div>

      {/* Skills */}
      <div className="skills-area" id="skills">

        <div className="section-heading skills-heading">
          <p className="section-eyebrow">MY TECH STACK</p>
          <h2>Technical <span>Skills.</span></h2>
          <p className="section-subtitle">
            Technologies and tools I use while building applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon

            return (
              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-card-heading">
                  <Icon size={23} />
                  <h3>{group.title}</h3>
                </div>

                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

    </section>
  )
}
