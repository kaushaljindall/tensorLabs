import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Sparkles, Line, Grid, TorusKnot, Html, Box, Float } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import './DevelopmentProcess.css';

const steps = [
  {
    tag: '01 — INTENT',
    headline: 'Describe your idea.',
    lead: 'Start with a simple idea, not code.',
    body: 'Describe the AI system you want to build in natural language. TensorLabs understands your intent, picks the right architecture, and prepares an intelligent workspace.',
    seeing: 'A command bar appears in the void. The AI is parsing your description in real-time before selecting an architecture.'
  },
  {
    tag: '02 — REASONING',
    headline: 'Watch AI think.',
    lead: 'TensorLabs evaluates hundreds of architectures in seconds.',
    body: 'It explains every decision — why EfficientNet over ResNet, why a CNN over a Transformer — before you place a single layer.',
    seeing: 'Three ghost architectures rotate as candidates. The glowing wireframe sphere is the AI\'s recommended backbone, selected with 96% confidence.'
  },
  {
    tag: '03 — BUILD',
    headline: 'Architecture grows.',
    lead: 'Watch your neural network assemble itself.',
    body: 'Input layers, convolutions, pooling, residual blocks, and classifiers physically connect like living neural fibers. The AI performs the engineering. You perform the thinking.',
    seeing: 'Each glowing sphere is a neuron. The connecting lines are learned weight pathways forming in real-time.'
  },
  {
    tag: '04 — INSPECT',
    headline: 'Dive inside a layer.',
    lead: 'No more black boxes.',
    body: 'Zoom directly inside any layer to visually inspect weights, kernel sizes, and activation functions in a fully immersive 3D environment. Changing parameters physically reshapes the neural universe.',
    seeing: 'You are now inside a single neuron. The Torus Knot represents the mathematical transformations happening in one layer.'
  },
  {
    tag: '05 — TRAIN',
    headline: 'Watch intelligence emerge.',
    lead: 'Training is not a progress bar.',
    body: 'Millions of data particles continuously enter the architecture. Correct predictions strengthen glowing pathways. Incorrect ones dissolve. You watch intelligence form — not metrics.',
    seeing: 'Orange particles are training samples. Brighter connections are stronger learned pathways. The network is converging.'
  },
  {
    tag: '06 — OPTIMIZE',
    headline: 'AI copilot optimizes.',
    lead: 'Your dedicated AI engineer never stops watching.',
    body: 'It monitors the training loop, detects bottlenecks, and gently suggests architectural improvements with estimated accuracy gains — teaching engineering while building.',
    seeing: 'The Copilot card detected overfitting and proposed a Dropout layer after Layer 6. Accepting this will gain +3.2% accuracy.'
  },
  {
    tag: '07 — COMPETE',
    headline: 'Battle other engineers.',
    lead: 'TensorLabs is the first competitive AI engineering platform.',
    body: 'Challenge other engineers to live model battles. Both architectures train simultaneously. The AI explains in real-time why one model outperforms the other.',
    seeing: 'Orange (your model) vs Cyan (opponent). The model with brighter, more defined pathways is converging faster.'
  },
  {
    tag: '08 — EXPLAIN',
    headline: 'Understanding the model.',
    lead: null,
    body: null,
    seeing: 'Attention maps bloom over the network. Each label is a visual feature the model independently learned — edges, textures, lung tissue, abnormalities.',
    explainLines: [
      'A trained neural network doesn\'t memorize images.',
      'It gradually learns visual patterns.',
      'From simple edges and textures...',
      'to complex anatomical structures...',
      'until it can recognize abnormalities with confidence.',
      'Hover any neuron to explore what the model has learned.'
    ]
  },
  {
    tag: '09 — DEPLOY',
    headline: 'Deploy anywhere.',
    lead: 'One click. Production-ready intelligence.',
    body: 'The architecture compresses into pure mathematical light. Export to PyTorch, TensorFlow, ONNX, CoreML, Docker, Cloud, or Edge — without writing a single line of integration code.',
    seeing: 'The model collapses into a singularity — pure compressed intelligence — then explodes across deployment targets worldwide.'
  }
];

const lerp = (start, end, t) => start + (end - start) * t;

const STATUS_MESSAGES = [
  'Understanding your request...',
  'Identifying task type...',
  'Searching architecture space...',
  'Selecting optimal model...',
  'Preparing visual workspace...'
];

const AgentStatusTicker = () => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const cycle = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setMsgIndex(i => (i + 1) % STATUS_MESSAGES.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(cycle);
  }, []);

  return (
    <div className="ep-agent-status">
      <div className="ep-agent-row">
        <span className="ep-pulse-dot" />
        <span className="ep-agent-label">AI AGENT ACTIVE</span>
      </div>
      <motion.p
        key={msgIndex}
        className="ep-status-msg"
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
      >
        {STATUS_MESSAGES[msgIndex]}
      </motion.p>
    </div>
  );
};

const Typewriter = ({ text }) => {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      setDisplayed(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, [text]);
  return <>{displayed}</>;
};

const CinematicUniverse = ({ activeStep }) => {
  const universeGroup = useRef();
  
  const ghostNodes = useRef();
  const mainNetwork = useRef();
  const enemyNetwork = useRef();
  const innerCognition = useRef();
  const singularity = useRef();

  const networkPointsA = useMemo(() => {
    return Array.from({length: 28}).map(() => new THREE.Vector3(
      (Math.random()-0.5)*7, 
      (Math.random()-0.5)*5, 
      (Math.random()-0.5)*7
    ));
  }, []);

  const networkPointsB = useMemo(() => {
    return Array.from({length: 28}).map(() => new THREE.Vector3(
      (Math.random()-0.5)*7, 
      (Math.random()-0.5)*5, 
      (Math.random()-0.5)*7
    ));
  }, []);

  useFrame((state, delta) => {
    const t = delta * 2;
    const time = state.clock.elapsedTime;
    
    // Cinematic Deakins Camera
    let targetCameraPos = new THREE.Vector3(Math.sin(time * 0.05) * 1.5, Math.cos(time * 0.05) * 1, 10);
    let lookTarget = new THREE.Vector3(0, 0, 0);

    if (activeStep === 0) {
      targetCameraPos = new THREE.Vector3(0, 1, 12);
    } else if (activeStep === 3) {
      targetCameraPos = new THREE.Vector3(0, 0, 1.5);
    } else if (activeStep === 6) {
      targetCameraPos = new THREE.Vector3(0, 2, 18);
    } else if (activeStep === 8) {
      targetCameraPos = new THREE.Vector3(0, 0, 20);
    } else if (activeStep === 9) {
      targetCameraPos = new THREE.Vector3(0, 0, 14);
    }

    state.camera.position.lerp(targetCameraPos, delta * 1.8);
    state.camera.lookAt(lookTarget);

    // Step 1: Ghost Possibilities
    if (ghostNodes.current) {
      const targetScale = activeStep === 1 ? 1 : 0;
      const s = lerp(ghostNodes.current.scale.x, targetScale, delta * 4);
      ghostNodes.current.scale.set(s,s,s);
      ghostNodes.current.rotation.y += delta * 0.3;
    }

    // Step 2-7: Main Model Evolution
    if (mainNetwork.current) {
      const targetScale = (activeStep >= 2 && activeStep <= 7 && activeStep !== 3) ? 1 : 0;
      const targetPosX = activeStep === 6 ? -6 : 0; 
      const s = lerp(mainNetwork.current.scale.x, targetScale, t);
      
      mainNetwork.current.scale.set(s,s,s);
      mainNetwork.current.position.lerp(new THREE.Vector3(targetPosX, Math.sin(time * 0.4) * 0.8, 0), delta * 2.5);
      mainNetwork.current.rotation.y -= delta * 0.08;
    }

    // Step 6: Enemy Organic Network (Battle Mode)
    if (enemyNetwork.current) {
      const targetScale = activeStep === 6 ? 1 : 0;
      const s = lerp(enemyNetwork.current.scale.x, targetScale, t);
      enemyNetwork.current.scale.set(s,s,s);
      enemyNetwork.current.position.lerp(new THREE.Vector3(6, Math.cos(time * 0.4) * 0.8, 0), delta * 2.5);
      enemyNetwork.current.rotation.y += delta * 0.1;
    }

    // Step 3: Cognition Dive
    if (innerCognition.current) {
      const targetScale = activeStep === 3 ? 1 : 0;
      const s = lerp(innerCognition.current.scale.x, targetScale, t);
      innerCognition.current.scale.set(s,s,s);
      innerCognition.current.rotation.x += delta * 0.15;
      innerCognition.current.rotation.z += delta * 0.2;
    }

    // Step 8: Singularity
    if (singularity.current) {
      const targetScale = activeStep === 8 ? 1 : 0;
      const s = lerp(singularity.current.scale.x, targetScale, delta * 2);
      singularity.current.scale.set(s,s,s);
      singularity.current.rotation.y += delta * 6; 
    }
  });

  return (
    <group ref={universeGroup}>
      
      {/* Volumetric Fog */}
      <fog attach="fog" args={['#000000', 5, 45]} />

      {/* The Breathing Grid */}
      <Grid 
        position={[0, -6, 0]} 
        args={[200, 200]} 
        cellSize={1.5} 
        cellThickness={0.5} 
        cellColor={activeStep >= 1 ? "#dafffb" : "#111"} 
        sectionSize={15}
        sectionThickness={1}
        sectionColor={activeStep >= 4 ? "#ff6f00" : (activeStep >= 1 ? "#dafffb" : "#050505")}
        fadeDistance={70}
        visible={activeStep < 9}
      />

      {/* Step 0: Command Bar Floating */}
      {activeStep === 0 && (
        <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
          <Html center position={[0, 0, 0]}>
            <motion.div className="os-command-bar" initial={{scale: 0.9, opacity: 0}} animate={{scale: 1, opacity: 1}} transition={{duration: 1}}>
              <span className="os-prompt">
                <Typewriter text="Create a CNN to detect pneumonia from chest X-rays." />
              </span>
              <span className="os-cursor">|</span>
            </motion.div>
          </Html>
        </Float>
      )}

      {/* Step 1: Reasoning Timeline & Ghost Models */}
      <group ref={ghostNodes}>
        <Box args={[2.5, 2.5, 2.5]} position={[-5, 0, 0]}>
          <meshBasicMaterial color="#dafffb" wireframe transparent opacity={0.15} />
        </Box>
        <Sphere args={[2, 16, 16]} position={[0, 0, 0]}>
          <meshBasicMaterial color="#ff6f00" wireframe transparent opacity={0.5} />
        </Sphere>
        <Html position={[0, -3.5, 0]} center style={{ opacity: activeStep === 1 ? 1 : 0, transition: '0.5s', pointerEvents: 'none' }}>
          <div className="os-ghost-label">CNN Backbone — Confidence 96%</div>
        </Html>
        <Box args={[2, 2, 2]} position={[5, 0, 0]}>
          <meshBasicMaterial color="#dafffb" wireframe transparent opacity={0.15} />
        </Box>

        {activeStep === 1 && (
          <Html position={[-8, 4, 0]} center>
            <div className="os-reasoning-timeline">
              <motion.p initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} transition={{delay:0.2}}>Understanding objective...</motion.p>
              <motion.p initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} transition={{delay:1.0}}>Searching architecture space...</motion.p>
              <motion.p initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} transition={{delay:1.8}}>Selecting suitable backbone...</motion.p>
              <motion.p initial={{opacity:0, x:-10}} animate={{opacity:1, x:0}} transition={{delay:2.6}}>Preparing training pipeline...</motion.p>
            </div>
          </Html>
        )}
      </group>

      {/* Step 2-7: Main Model Evolution */}
      <group ref={mainNetwork}>
        {networkPointsA.map((p, i) => (
          <Sphere key={i} args={[0.1, 12, 12]} position={p}>
            <meshPhysicalMaterial 
               color={activeStep >= 4 ? '#ff6f00' : '#333'} 
               emissive={activeStep >= 4 ? '#ff6f00' : '#000'}
               emissiveIntensity={activeStep >= 4 ? 1.2 : 0}
               metalness={0.6} roughness={0.3} transparent opacity={0.9}
            />
          </Sphere>
        ))}
        {networkPointsA.map((p1, i) => (
          networkPointsA.slice(i+1, i+3).map((p2, j) => {
            const isStrong = (i + j) % 3 === 0;
            return (
              <Line 
                 key={`${i}-${j}`} points={[p1, p2]} 
                 color={activeStep >= 4 ? (isStrong ? '#ff6f00' : '#ff9a00') : '#dafffb'} 
                 lineWidth={activeStep >= 4 ? (isStrong ? 2 : 0.5) : 0.5} 
                 transparent 
                 opacity={activeStep >= 4 ? (isStrong ? 0.8 : 0.15) : 0.12} 
              />
            )
          })
        ))}

        {/* Training particles — toned down */}
        {activeStep >= 4 && activeStep <= 6 && (
          <Sparkles count={800} scale={15} size={2} speed={3} color="#ff6f00" noise={5} />
        )}

        {/* Step 5: AI Copilot — minimal card */}
        {activeStep === 5 && (
          <Html position={[3.5, 2.5, 0]} center zIndexRange={[100, 0]}>
            <motion.div className="os-copilot-card" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
              <div className="os-copilot-header">
                <span className="dot pulse"></span> AI COPILOT
              </div>
              <h4>Overfitting detected.</h4>
              <p>Add Dropout after Layer 6.</p>
              <div className="os-gain">+3.2% accuracy</div>
            </motion.div>
          </Html>
        )}

        {/* Step 7: Explainability Maps */}
        {activeStep === 7 && (
          <Html position={[0, 4, 0]} center>
            <div className="os-explain-cards">
              <motion.div className="explain-card" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.1}}>Lungs</motion.div>
              <motion.div className="explain-card" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.3}}>Edges</motion.div>
              <motion.div className="explain-card" initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} transition={{delay:0.5}}>Abnormalities</motion.div>
            </div>
          </Html>
        )}
      </group>

      {/* Step 6: Enemy Model (Live Battle) */}
      <group ref={enemyNetwork}>
        {networkPointsB.map((p, i) => (
          <Sphere key={i} args={[0.1, 12, 12]} position={p}>
            <meshPhysicalMaterial color="#000" emissive="#dafffb" emissiveIntensity={1.5} metalness={0.6} roughness={0.3} transparent opacity={0.85} />
          </Sphere>
        ))}
        {networkPointsB.map((p1, i) => (
          networkPointsB.slice(i+1, i+3).map((p2, j) => {
            const isStrong = (i + j) % 4 === 0;
            return (
              <Line 
                 key={`${i}-${j}`} points={[p1, p2]} 
                 color={isStrong ? "#dafffb" : "#447777"} 
                 lineWidth={isStrong ? 1.5 : 0.5} 
                 transparent 
                 opacity={isStrong ? 0.6 : 0.15} 
              />
            )
          })
        ))}
        <Sparkles count={500} scale={15} size={2} speed={5} color="#dafffb" noise={10} />

        {activeStep === 6 && (
          <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
            <Html position={[-6, 10, 0]} center>
               <motion.div className="os-battle-hud" initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}}>
                  <div className="hud-side orange">Model A (You): 98.4%</div>
                  <div className="hud-vs">LIVE BATTLE</div>
                  <div className="hud-side cyan">Model B (Engineer X): 92.1%</div>
               </motion.div>
            </Html>
          </Float>
        )}
      </group>

      {/* Step 3: Cognition Dive */}
      <group ref={innerCognition}>
        <TorusKnot args={[3, 0.6, 256, 32]}>
          <meshPhysicalMaterial color="#000" emissive="#dafffb" emissiveIntensity={1} wireframe transparent opacity={0.15} />
        </TorusKnot>
        <Sparkles count={1500} scale={12} size={2} speed={0.5} color="#dafffb" />
        <Sparkles count={300} scale={12} size={4} speed={2} color="#ff6f00" />
      </group>

      {/* Step 8: Singularity Export */}
      <group ref={singularity}>
        <Sphere args={[2.5, 128, 128]}>
          <meshPhysicalMaterial color="#ffffff" metalness={1} roughness={0} clearcoat={1} />
        </Sphere>
        <Sphere args={[3, 64, 64]}>
          <meshBasicMaterial color="#ff6f00" wireframe transparent opacity={0.5} />
        </Sphere>
        {activeStep === 8 && (
          <Html position={[0, -5, 0]} center>
            <motion.div className="os-export-tags" initial={{opacity:0, y:20}} animate={{opacity:1, y:0}}>
               <span>Hospital AI</span>
               <span>Cloud Network</span>
               <span>WebAssembly</span>
               <span>Robotics OS</span>
            </motion.div>
          </Html>
        )}
      </group>

      {/* Constant Premium Dust */}
      <Sparkles count={2000} scale={50} size={1} speed={0.1} color="#ffffff" opacity={0.15} />

    </group>
  );
};

const DevelopmentProcess = () => {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveStep(Number(entry.target.dataset.step));
        }
      });
    }, { rootMargin: '-40% 0px -40% 0px' });

    const triggers = containerRef.current?.querySelectorAll('.os-scroll-trigger') || [];
    triggers.forEach(el => observer.observe(el));
    return () => triggers.forEach(el => observer.unobserve(el));
  }, []);

  const editorial = (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeStep}
        className="ep-editorial"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -14 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {activeStep === 9 ? (
          <div className="ep-finale">
            <p className="ep-finale-line">Describe Intelligence.</p>
            <p className="ep-finale-line">Watch It Think.</p>
            <p className="ep-finale-line">Build Together.</p>
            <p className="ep-finale-line">Deploy Anywhere.</p>
            <h1 className="ep-finale-title">TENSORLABS</h1>
            <button className="os-start-btn" style={{ pointerEvents: 'auto' }}>Start Building</button>
          </div>
        ) : (
          <>
            <p className="ep-eyebrow">{steps[activeStep].tag}</p>
            <h1 className="ep-display">
              {steps[activeStep].headline.replace(/\.$/, '')}
              <span className="ep-amber-period">.</span>
            </h1>

            {steps[activeStep].explainLines ? (
              <div className="ep-explain-block">
                {steps[activeStep].explainLines.map((line, i) => (
                  <motion.p
                    key={i}
                    className="ep-explain-line"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.25, duration: 0.7, ease: 'easeOut' }}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            ) : (
              <>
                {steps[activeStep].lead && (
                  <p className="ep-body ep-body--lead">{steps[activeStep].lead}</p>
                )}
                {steps[activeStep].body && (
                  <p className="ep-body">{steps[activeStep].body}</p>
                )}
              </>
            )}

            <div className="ep-divider" />
            <div className="ep-seeing-block">
              <p className="ep-seeing-label">↳ What you're seeing</p>
              <p className="ep-seeing-text">{steps[activeStep].seeing}</p>
            </div>
            <AgentStatusTicker />
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );

  return (
    <section className="os-cinematic-wrapper" ref={containerRef}>

      {/* LEFT column: sticky panel FIRST, scroll triggers after */}
      <div className="os-left-timeline">
        {/* Sticky editorial panel — sticks while triggers scroll beneath */}
        <div className="ep-sticky-panel">
          {editorial}
          <div className="ep-edge-divider">
            <div className="ep-edge-node" />
          </div>
        </div>

        {/* Invisible scroll triggers that drive IntersectionObserver */}
        {steps.map((_, i) => (
          <div key={i} className="os-scroll-trigger" data-step={i}></div>
        ))}
        <div className="os-scroll-trigger" data-step={9}></div>
      </div>

      {/* RIGHT: 3D canvas */}
      <div className="os-right-workspace">
        <div className="os-sticky-canvas">
          <Canvas camera={{ position: [0, 3, 12], fov: 45 }} gl={{ antialias: true, alpha: false }}>
            <color attach="background" args={['#000000']} />
            <ambientLight intensity={0.2} />
            <directionalLight position={[15, 15, 15]} intensity={2.5} color="#dafffb" />
            <directionalLight position={[-15, -15, -15]} intensity={1.5} color="#ff6f00" />
            <CinematicUniverse activeStep={activeStep} />
          </Canvas>
          <div className="os-vignette"></div>
        </div>
      </div>

    </section>
  );
};

export default DevelopmentProcess;
