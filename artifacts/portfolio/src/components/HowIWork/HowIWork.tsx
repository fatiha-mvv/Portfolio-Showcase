import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { FaSearch, FaPencilRuler, FaCode, FaRocket } from 'react-icons/fa';
import './HowIWork.css';

const processSteps = [
  {
    id: 1,
    title: "Discovery",
    description: "Understanding the problem, user needs, and business goals through active listening and research.",
    icon: <FaSearch />
  },
  {
    id: 2,
    title: "Planning",
    description: "Architecting the solution, defining the tech stack, and mapping out the user journey and UI/UX flow.",
    icon: <FaPencilRuler />
  },
  {
    id: 3,
    title: "Development",
    description: "Writing clean, scalable, and maintainable code with regular check-ins and agile methodologies.",
    icon: <FaCode />
  },
  {
    id: 4,
    title: "Delivery",
    description: "Testing, optimization, deployment, and ongoing support to ensure a seamless launch and performance.",
    icon: <FaRocket />
  }
];

export default function HowIWork() {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <section id="process" className="section-container">
      <div ref={ref} className={`animate-on-scroll ${isIntersecting ? 'is-visible' : ''}`}>
        <h2 className="section-title">
          <span>How I Work</span>
        </h2>

        <div className="process-timeline">
          <div className="timeline-line"></div>
          
          <div className="process-steps">
            {processSteps.map((step, index) => (
              <div 
                key={step.id} 
                className="process-step"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="step-icon-container">
                  <div className="step-number">{step.id}</div>
                  <div className="step-icon">{step.icon}</div>
                </div>
                
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
