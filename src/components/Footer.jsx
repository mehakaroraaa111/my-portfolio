
import React from 'react'
import { ArrowUp } from 'lucide-react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <a href="#home" className="footer-logo">
          M<span>.</span>
        </a>

        <p>
          Designed & built with care by Mehak Arora.
        </p>

        <div className="footer-links">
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

          <a href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Mehak Arora. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
