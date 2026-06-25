import React from 'react';
import { motion } from 'framer-motion';
import './AgencyExperience.css';

const capabilities = [
  { id: 'cv', title: 'Computer Vision', desc: 'Real-time image & video processing.' },
  { id: 'genai', title: 'Generative AI', desc: 'Custom LLMs and diffusion models.' },
  { id: 'agents', title: 'AI Agents', desc: 'Autonomous reasoning systems.' },
  { id: 'ml', title: 'ML Solutions', desc: 'Predictive analytics & forecasting.' },
  { id: 'data', title: 'Data Intelligence', desc: 'Big data pipelines & insights.' },
  { id: 'mlops', title: 'MLOps & Deployment', desc: 'Scalable cloud infrastructure.' },
];

const solutions = [
  "Medical Diagnosis AI", "Smart Surveillance", 
  "Autonomous Robotics", "AI Chatbots", 
  "Recommendation Systems", "Predictive Analytics",
  "OCR & Document Intelligence", "Voice AI"
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 15 }
  }
};

const AgencyExperience = () => {
  return (
    <div className="agency-container">
      
      {/* SECTION 1: Our Capabilities */}
      <section className="agency-section section-capabilities">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-supertitle">OUR CAPABILITIES</h2>
          <h1 className="cinematic-heading">Engineering the Next<br/>Generation of AI</h1>
        </motion.div>

        <motion.div 
          className="modules-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {capabilities.map((cap) => (
            <motion.div 
              key={cap.id}
              className="command-module"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.03, 
                y: -10,
                boxShadow: "0 20px 40px rgba(255, 111, 0, 0.15), inset 0 0 0 1px rgba(255, 111, 0, 0.5)"
              }}
            >
              <div className="module-glow"></div>
              <div className="module-content">
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* SECTION 2: AI Solutions */}
      <section className="agency-section section-solutions">
        <motion.div 
          className="section-header align-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-supertitle">AI SOLUTIONS WE BUILD</h2>
          <h1 className="cinematic-heading text-left">Real-world impact.</h1>
        </motion.div>

        <motion.div 
          className="solutions-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {solutions.map((solution, i) => (
            <motion.div 
              key={i} 
              className="solution-panel"
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
            >
              <div className="panel-ui">
                <div className="ui-header">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
                <div className="ui-body">
                  <h3>{solution}</h3>
                  <div className="mock-data-bars">
                    <motion.div className="bar b1" initial={{ width: 0 }} whileInView={{ width: "85%" }} transition={{ duration: 1, delay: 0.2 }} />
                    <motion.div className="bar b2" initial={{ width: 0 }} whileInView={{ width: "60%" }} transition={{ duration: 1, delay: 0.4 }} />
                    <motion.div className="bar b3" initial={{ width: 0 }} whileInView={{ width: "95%" }} transition={{ duration: 1, delay: 0.6 }} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

    </div>
  );
};

export default AgencyExperience;
