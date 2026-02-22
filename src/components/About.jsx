import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiClock, FiUsers, FiHeart } from 'react-icons/fi';
import './About.css';

const About = () => {
  const stats = [
    { icon: <FiAward />, value: '10+', label: 'Projects Completed' },
    { icon: <FiClock />, value: '3+', label: 'Years Experience' },
    { icon: <FiUsers />, value: '10+', label: 'Happy Clients' },
    { icon: <FiHeart />, value: '100%', label: 'Satisfaction' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <div className="about-content">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>I'm Chamodya Laksara,</h3>
            <p>
              A passionate web developer with over 3 years of experience creating 
              beautiful, functional, and future-ready websites. I believe in writing 
              clean code and creating amazing user experiences that help businesses grow.
            </p>
            <p>
              My approach combines creativity with technical expertise to deliver 
              solutions that not only look great but also perform exceptionally well.
            </p>
            <div className="about-features">
              <div className="feature">
                <span className="feature-bullet"></span>
                <span>Modern React Development</span>
              </div>
              <div className="feature">
                <span className="feature-bullet"></span>
                <span>Responsive Design</span>
              </div>
              <div className="feature">
                <span className="feature-bullet"></span>
                <span>Performance Optimization</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;