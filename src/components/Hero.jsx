import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Hi, I'm <span className="highlight">John Doe</span></h1>
          <h2 className="hero-subtitle">Frontend Developer</h2>
          <p className="hero-description">
            I build responsive, accessible, and performant web applications with modern JavaScript frameworks.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;