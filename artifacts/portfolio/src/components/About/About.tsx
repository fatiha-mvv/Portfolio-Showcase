import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { FaUserCircle, FaRocket, FaCoffee, FaGamepad } from 'react-icons/fa';
import './About.css';

export default function About() {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <section id="about" className="section-container">
      <div className={`animate-on-scroll ${isIntersecting ? 'is-visible' : ''}`} ref={ref}>
        <h2 className="section-title">
          <span>About Me</span>
        </h2>
        
        <div className="about-content">
          <div className="about-image-wrapper">
            <div className="about-image-box">
              <FaUserCircle className="about-placeholder-icon" />
            </div>
            <div className="about-experience-badge">
              <span className="years">3+</span>
              <span className="text">Years of<br/>Success</span>
            </div>
          </div>
          
          <div className="about-text-content">
            <h3 className="about-subtitle">Bringing ideas to life through code.</h3>
            <p className="about-bio">
              I am a passionate software developer dedicated to building impactful digital solutions. 
              My journey began with a curiosity about how things work on the internet, which quickly 
              evolved into a career of solving complex problems with clean, scalable code.
            </p>
            <p className="about-bio">
              I thrive in collaborative environments and am constantly learning new technologies 
              to stay at the forefront of the industry. Whether it's crafting an intuitive user 
              interface or designing a robust backend architecture, I bring creativity and precision 
              to every project.
            </p>
            
            <div className="about-facts">
              <div className="fact-item">
                <span className="fact-icon"><FaRocket /></span>
                <span className="fact-text">Always experimenting with new tech</span>
              </div>
              <div className="fact-item">
                <span className="fact-icon"><FaCoffee /></span>
                <span className="fact-text">Fueled by specialty coffee</span>
              </div>
              <div className="fact-item">
                <span className="fact-icon"><FaGamepad /></span>
                <span className="fact-text">Avid gamer and problem solver</span>
              </div>
            </div>
            
            <a href="#cv" className="btn btn-outline about-cv-btn">Download CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}
