import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Section1.css';

const nodes = [
  { id: 1, title: "Computer Vision", desc: "Process and analyze visual data in real-time.", x: -250, y: -150 },
  { id: 2, title: "NLP", desc: "Understand and generate human language.", x: 250, y: -150 },
  { id: 3, title: "Robotics", desc: "Power autonomous systems and agents.", x: -350, y: 50 },
  { id: 4, title: "Generative AI", desc: "Create text, images, and audio from scratch.", x: 350, y: 50 },
  { id: 5, title: "Healthcare", desc: "Predictive analytics and medical imaging.", x: -200, y: 220 },
  { id: 6, title: "Recommendations", desc: "Personalized content delivery engines.", x: 200, y: 220 }
];

const Section1 = () => {
  const [hoveredNode, setHoveredNode] = useState(null);
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={containerRef} className="section-1-container">
      <div className="section-header">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-title"
        >
          What is TensorFlow?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="section-subtitle"
        >
          An open-source ecosystem to build, train, and deploy machine learning models everywhere.
        </motion.p>
      </div>

      <div className="visualization-container">
        {/* Draw lines */}
        <svg className="connections-svg">
          {nodes.map((node) => (
            <line 
              key={`line-${node.id}`}
              x1="50%" y1="50%" 
              x2={`calc(50% + ${node.x}px)`} y2={`calc(50% + ${node.y}px)`}
              className={`neural-line ${hoveredNode === node.id ? 'active' : ''}`}
            />
          ))}
        </svg>

        {/* Center TF Logo */}
        <motion.div 
          className="tf-center-node"
          animate={{ 
            scale: [1, 1.05, 1], 
            boxShadow: [
              "0 0 20px rgba(218, 255, 251, 0.2)", 
              "0 0 50px rgba(218, 255, 251, 0.6)", 
              "0 0 20px rgba(218, 255, 251, 0.2)"
            ] 
          }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        >
          <img src="/TensorLabs (W).png" alt="TF Core" className="tf-logo-small" />
        </motion.div>

        {/* Orbiting Nodes */}
        {nodes.map((node) => (
          <motion.div
            key={node.id}
            className="ai-node"
            style={{ left: `calc(50% + ${node.x}px)`, top: `calc(50% + ${node.y}px)` }}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
            animate={{
              scale: hoveredNode === node.id ? 1.15 : 1,
              zIndex: hoveredNode === node.id ? 10 : 1,
              boxShadow: hoveredNode === node.id 
                ? "0 0 40px rgba(218, 255, 251, 0.3)" 
                : "0 0 0px rgba(218, 255, 251, 0)"
            }}
          >
            {hoveredNode === node.id && (
              <motion.div className="node-ripple" 
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
            <div className="node-content">
              <h3>{node.title}</h3>
              {hoveredNode === node.id && (
                <motion.p 
                  initial={{ opacity: 0, height: 0, marginTop: 0 }} 
                  animate={{ opacity: 1, height: 'auto', marginTop: '8px' }}
                  className="node-desc"
                >
                  {node.desc}
                </motion.p>
              )}
            </div>
          </motion.div>
        ))}

        {/* Cursor reacting particle overlay */}
        <motion.div 
          className="cursor-light"
          animate={{ x: mousePos.x - 200, y: mousePos.y - 200 }}
          transition={{ type: "spring", damping: 40, stiffness: 300, mass: 0.5 }}
        />
      </div>
    </section>
  );
};

export default Section1;
