import React from "react";
import { motion } from "framer-motion";
import "./Portfolio.css";

const Portfolio = () => {
  const projects = [
    {
      title: "Photography Website",
      category: "",
      url: "https://www.dilanmunasinghaphotography.com/",
    },
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Featured Project
        </motion.h2>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="portfolio-item"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="portfolio-image">
                <div className="iframe-wrapper">
                  <iframe
                    src={project.url}
                    title={project.title}
                    className="portfolio-iframe"
                    loading="lazy"
                  />
                </div>

                <div className="portfolio-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                  <a href={project.url} target="_blank" rel="noreferrer">
                    <button className="btn btn-primary">View Project</button>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
