import React from 'react';
import { Menu, Search, ArrowRight } from 'lucide-react';
import './App.css';

const NetworkBackground = () => (
  <div className="network-bg">
    <img src="/nn.png" className="nn-left" alt="Network Graphic" />
    <img src="/nn.png" className="nn-right" alt="Network Graphic" />
  </div>
);

const Logo = () => (
  <div className="logo">
    <img src="/TensorLabs (W).png" alt="TensorLabs Logo" className="logo-image" />
  </div>
);

function App() {
  return (
    <div className="hero-container">
      <NetworkBackground />
      
      <Logo />

      <div className="navbar-wrapper">
        <div className="navbar">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
          <button className="nav-btn btn-join">Join Us</button>
        </div>
      </div>

      <div className="hero-content">
        <div className="title-container">
          <div className="title-tensor">
            TENSOR
          </div>
          <div className="title-labs">
            <span>L</span><span>A</span><span>B</span><span>S</span>
          </div>
        </div>
        
        <img 
          src="/bust.png?v=3" 
          alt="Iridescent Metallic Bust" 
          className="bust-image" 
        />
      </div>

      <div className="presentation-btn-wrapper">
        <button className="btn-presentation">START PRESENTATION NOW</button>
        <button className="btn-icon">
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

export default App;
