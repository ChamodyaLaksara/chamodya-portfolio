import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiInstagram, FiX } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const socialLinks = [
    { icon: <FiGithub />, url: 'https://github.com/ChamodyaL' },
    { icon: <FiLinkedin />, url: 'https://www.linkedin.com/in/chamodya-laksara-618aa8366?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
    { icon: <FiInstagram />, url: 'https://www.instagram.com/chamod_laksara?igsh=MWJlcmU5d3NvcWptbw==' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-text">Chamodya Laksara !</span>
            
          </div>
          <p className="footer-text">
            Creating future-ready websites with passion and creativity.
          </p>
          <div className="social-links">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                {social.icon}
              </a>
            ))}
          </div>
          <div className="copyright">
            &copy; {new Date().getFullYear()} Chamodya Laksara. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;