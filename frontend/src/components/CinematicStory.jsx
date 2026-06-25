import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import TensorCube from './TensorCube';
import './CinematicStory.css';

const CinematicStory = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll progress for physics-based feel
  const smoothProgress = useSpring(scrollYProgress, { damping: 20, stiffness: 100, mass: 0.2 });

  // SCENE 1: "What if machines could learn?"
  const opacityScene1 = useTransform(smoothProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const scaleScene1 = useTransform(smoothProgress, [0, 0.25], [0.9, 1.2]);
  const blurScene1 = useTransform(smoothProgress, [0.2, 0.25], ["blur(0px)", "blur(20px)"]);
  
  // SCENE 2: "What is a Tensor?"
  const opacityScene2 = useTransform(smoothProgress, [0.2, 0.3, 0.45, 0.55], [0, 1, 1, 0]);
  const yScene2 = useTransform(smoothProgress, [0.2, 0.3], [100, 0]);
  
  // SCENE 3: "Learning"
  const opacityScene3 = useTransform(smoothProgress, [0.5, 0.6, 0.8, 0.9], [0, 1, 1, 0]);
  
  // Custom Particle Generation for Scene 1 Background
  const canvasRef = useRef(null);
  const progressRef = useRef(0);
  
  useEffect(() => {
    return smoothProgress.onChange(v => {
      progressRef.current = v;
    });
  }, [smoothProgress]);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();
    
    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2 + 50; 
        this.vx = (Math.random() - 0.5) * 5;
        this.vy = (Math.random() - 0.5) * 5;
        this.size = Math.random() * 2 + 0.5;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.005;
      }
      update(progress) {
        if (progress < 0.05) return;
        
        // Explosion speed tied to scroll progress
        const speedMultiplier = progress * 20;
        
        this.x += this.vx * speedMultiplier;
        this.y += this.vy * speedMultiplier;
        this.life -= this.decay;
        
        if (this.life <= 0) {
          this.reset();
        }
      }
      draw() {
        if (this.life <= 0 || progressRef.current < 0.05) return;
        ctx.fillStyle = `rgba(218, 255, 251, ${this.life})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    const particles = Array.from({ length: 300 }, () => new Particle());
    
    const render = () => {
      // Trail effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update(progressRef.current);
        p.draw();
      });
      
      animationFrameId = requestAnimationFrame(render);
    };
    render();
    
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="cinematic-container">
      <div className="sticky-viewport">
        
        {/* Background Canvas for Scene 1 explosion */}
        <canvas ref={canvasRef} className="particles-canvas" />
        
        {/* SCENE 1: Emotion & Particles */}
        <motion.div 
          className="scene scene-1" 
          style={{ opacity: opacityScene1, scale: scaleScene1, filter: blurScene1 }}
        >
          <h1 className="cinematic-heading">What if machines could learn?</h1>
          <div className="center-glow-particle" />
        </motion.div>

        {/* SCENE 2: What is a Tensor */}
        <motion.div 
          className="scene scene-2" 
          style={{ opacity: opacityScene2, y: yScene2 }}
        >
          <div className="scene-content">
            <h1 className="cinematic-heading text-left">What is a Tensor?</h1>
            <p className="cinematic-desc">The universal language of multidimensional data.<br/><br/>0D Scalar.<br/>1D Vector.<br/>2D Matrix.<br/>3D Tensor.</p>
          </div>
          <div className="visualization-area">
            <TensorCube />
          </div>
        </motion.div>
        
        {/* SCENE 3 Placeholder */}
        <motion.div className="scene scene-3" style={{ opacity: opacityScene3 }}>
          <h1 className="cinematic-heading">Learning begins.</h1>
        </motion.div>

      </div>
    </div>
  );
};

export default CinematicStory;
