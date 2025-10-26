'use client'

import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from 'react-icons/fa'

export default function Footer() {
  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/vibhor121', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/vibhor-mahajan-946036283', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:mahajanvibhor8@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="py-12 px-6 border-t border-accent border-opacity-20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex space-x-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-textSecondary hover:text-accent transition-colors duration-300 text-2xl"
                aria-label={link.label}
              >
                <link.icon />
              </a>
            ))}
          </div>
          
          <div className="text-center text-textSecondary">
            <p className="flex items-center justify-center space-x-2">
              <span>Built with</span>
              <FaHeart className="text-accent animate-pulse" />
              <span>by Vibhor Mahajan</span>
            </p>
            <p className="text-sm mt-2">© 2025 All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

