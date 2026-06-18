import React from 'react';
import { Menu, Search, ArrowRight } from 'lucide-react';
import './App.css';

const NetworkBackground = () => (
  <svg className="network-bg" viewBox="0 0 100 100" preserveAspectRatio="none">
    {/* Top Right Constellation */}
    <g stroke="rgba(255,255,255,0.15)" strokeWidth="0.1" fill="rgba(255,255,255,0.3)">
      <line x1="75" y1="5" x2="85" y2="25" />
      <line x1="85" y1="25" x2="98" y2="18" />
      <line x1="85" y1="25" x2="90" y2="40" />
      <line x1="98" y1="18" x2="105" y2="35" />
      <line x1="90" y1="40" x2="105" y2="35" />
      <line x1="90" y1="40" x2="82" y2="55" />
      <line x1="85" y1="25" x2="70" y2="15" />
      <line x1="70" y1="15" x2="65" y2="0" />
      
      <circle cx="75" cy="5" r="0.5" />
      <circle cx="85" cy="25" r="1.2" fill="rgba(255,255,255,0.6)" />
      <circle cx="98" cy="18" r="0.8" />
      <circle cx="90" cy="40" r="1.5" fill="rgba(255,255,255,0.7)" />
      <circle cx="105" cy="35" r="0.6" />
      <circle cx="82" cy="55" r="0.7" />
      <circle cx="70" cy="15" r="0.9" />
    </g>

    {/* Bottom Left Constellation */}
    <g stroke="rgba(255,255,255,0.15)" strokeWidth="0.1" fill="rgba(255,255,255,0.3)">
      <line x1="0" y1="65" x2="15" y2="60" />
      <line x1="15" y1="60" x2="25" y2="75" />
      <line x1="25" y1="75" x2="12" y2="90" />
      <line x1="12" y1="90" x2="0" y2="82" />
      <line x1="15" y1="60" x2="8" y2="45" />
      <line x1="25" y1="75" x2="38" y2="88" />
      <line x1="12" y1="90" x2="20" y2="105" />
      
      <circle cx="0" cy="65" r="0.6" />
      <circle cx="15" cy="60" r="1.3" fill="rgba(255,255,255,0.5)" />
      <circle cx="25" cy="75" r="1.6" fill="rgba(255,255,255,0.8)" />
      <circle cx="12" cy="90" r="1.0" />
      <circle cx="0" cy="82" r="0.5" />
      <circle cx="8" cy="45" r="0.7" />
      <circle cx="38" cy="88" r="0.8" />
    </g>
  </svg>
);

const Logo = () => (
  <div className="logo">
    <svg width="28" height="38" viewBox="0 0 28 38" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 2 L24 2 L12 18 L24 34 L4 34" stroke="white" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter"/>
      <line x1="4" y1="2" x2="4" y2="34" stroke="white" strokeWidth="3" />
    </svg>
    <div className="logo-text">
      <span>ENSOR</span>
      <span>ABS</span>
    </div>
  </div>
);

function App() {
  return (
    <div className="hero-container">
      <NetworkBackground />
      
      <Logo />

      <div className="navbar-wrapper">
        <div className="navbar">
          <Menu className="nav-icon" size={24} />
          <button className="nav-btn btn-intro">Introduction</button>
          
          <div className="search-bar">
            <Search size={16} />
            <input type="text" placeholder="Search" className="search-input" />
          </div>
          
          <button className="nav-btn btn-join">Join Us</button>
        </div>
      </div>

      <div className="hero-content">
        <div className="title-container">
          <div className="title-tensor">
            <span>T</span><span>E</span><span>N</span><span>S</span><span>O</span><span>R</span>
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
