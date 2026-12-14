
import { Canvas } from '@react-three/fiber'
import {
  Float,
  MeshDistortMaterial,
  OrbitControls,
  Stars,
  Torus,
} from '@react-three/drei'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2 } from 'lucide-react'

function FloatingSphere() {
  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.8}>
        <mesh>
          <icosahedronGeometry args={[1.3, 5]} />
          <MeshDistortMaterial
            color="#5310c9"
            roughness={0.2}
            metalness={0.8}
            distort={0.25}
            speed={2}
          />
        </mesh>

        <Torus args={[1.75, 0.012, 16, 120]}>
          <meshStandardMaterial
            color="#d18aff"
            emissive="#a855f7"
            emissiveIntensity={1.8}
          />
        </Torus>

        <Torus
          args={[1.95, 0.009, 16, 120]}
          rotation={[1.1, 0.4, 0.3]}
        >
          <meshStandardMaterial
            color="#c084fc"
            emissive="#9333ea"
            emissiveIntensity={2}
          />
        </Torus>
      </Float>
    </group>
  )
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 4, 5]} intensity={2.5} />
      <pointLight position={[-3, 2, 3]} color="#a855f7" intensity={35} />
      <pointLight position={[3, -2, 2]} color="#6d28d9" intensity={25} />

      <Stars radius={50} depth={30} count={1000} factor={3} fade />

      <FloatingSphere />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  )
}

export default function Hero() {
  return (
    <main className="portfolio">

      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          M<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* Hero */}
      <section id="home" className="hero-section">
        <div className="hero-container">

          {/* Left Content */}
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="availability">
              <span className="status-dot" />
              Open to Internship Opportunities
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1 className="hero-title">
              Mehak
              <span>Arora.</span>
            </h1>

            <h2 className="hero-subtitle">
              Aspiring Software Developer
            </h2>

            <p className="hero-description">
              I build practical web applications and explore the world
              of backend development, turning ideas into functional
              digital experiences through code.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
              <a
    href="/resume.pdf"
    download="Mehak-Arora-Resume.pdf"
    className="secondary-button"
  >
    Download Resume ↓
  </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/mehakaroraaa111"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/mehak-arora43382"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <span className="social-divider" />

              <span className="building-text">
                <Code2 size={16} /> Building with code
              </span>
            </div>
          </motion.div>

          {/* Right 3D Object */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1 }}
          >
            <div className="sphere-glow" />
            <Scene />
          </motion.div>

        </div>
      </section>

      <div className="scroll-indicator">
        <span />
        SCROLL TO EXPLORE
      </div>

    </main>
  )
}
