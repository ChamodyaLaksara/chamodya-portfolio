import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiSmartphone, FiTrendingUp, FiPenTool } from 'react-icons/fi';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FiCode />,
      title: 'Web Development',
      description: 'Modern, responsive websites built with React and latest technologies',
      color: '#ff6b6b'
    },
    {
      icon: <FiSmartphone />,
      title: 'Mobile First',
      description: 'Fully responsive designs that work perfectly on all devices',
      color: '#4ecdc4'
    },
    {
      icon: <FiTrendingUp />,
      title: 'SEO Optimization',
      description: 'Boost your online presence with optimized code and structure',
      color: '#ffe66d'
    },
    {
      icon: <FiPenTool />,
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces that users love to interact with',
      color: '#9b59b6'
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Services I Offer
        </motion.h2>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10,
                boxShadow: `0 20px 30px ${service.color}40`
              }}
            >
              <div className="service-icon" style={{ backgroundColor: service.color }}>
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;