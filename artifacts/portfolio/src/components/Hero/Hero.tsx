import { useState, useEffect } from 'react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import './Hero.css';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["Full Stack Developer", "UI/UX Enthusiast", "Problem Solver"];
  const { ref, isIntersecting } = useIntersectionObserver();

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="hero-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      
      <div ref={ref} className={`hero-content ${isIntersecting ? 'animate-in' : ''}`}>
        <p className="hero-greeting">Hi, I'm</p>
        <h1 className="hero-name">Your <span className="gradient-text">Name</span></h1>
        
        <div className="hero-tagline-container">
          <p className="hero-tagline">
            I am a <span className="role-text" key={roleIndex}>{roles[roleIndex]}</span>
          </p>
        </div>
        
        <p className="hero-intro">
          I build beautiful, functional web experiences that make an impact.
        </p>
        
        <div className="hero-cta">
          <a href="#contact" className="btn btn-primary">Get in Touch</a>
          <a href="#projects" className="btn btn-outline">View My Work</a>
        </div>
        
        <div className="hero-stats">
          <div className="stat-item">
            <h3 className="gradient-text">20+</h3>
            <p>Projects</p>
          </div>
          <div className="stat-item">
            <h3 className="gradient-text">15+</h3>
            <p>Technologies</p>
          </div>
          <div className="stat-item">
            <h3 className="gradient-text">3+</h3>
            <p>Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}
