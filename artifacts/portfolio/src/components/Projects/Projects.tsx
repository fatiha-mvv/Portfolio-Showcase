import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import './Projects.css';

const projectsData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-featured online store with payment integration, user authentication, and an admin dashboard for inventory management.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "AI Task Manager",
    description: "A smart productivity app that uses AI to categorize and prioritize daily tasks based on user habits and deadlines.",
    tags: ["Next.js", "TypeScript", "OpenAI API", "Tailwind"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Real-time Chat App",
    description: "A messaging application supporting direct messages, group chats, and file sharing with end-to-end encryption.",
    tags: ["React", "Firebase", "WebSockets", "Zustand"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 4,
    title: "Financial Dashboard",
    description: "A data visualization tool for tracking personal expenses, investments, and generating custom financial reports.",
    tags: ["Vue.js", "Python", "Chart.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

export default function Projects() {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <section id="projects" className="section-container">
      <div ref={ref} className={`animate-on-scroll ${isIntersecting ? 'is-visible' : ''}`}>
        <h2 className="section-title">
          <span>Featured Projects</span>
        </h2>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image-container">
                <div className="project-image-placeholder">
                  <span className="project-placeholder-text">{project.title} Preview</span>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.liveUrl} className="project-icon-link" aria-label="Live Demo">
                      <FaExternalLinkAlt />
                    </a>
                    <a href={project.githubUrl} className="project-icon-link" aria-label="GitHub Repository">
                      <FaGithub />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="projects-view-more">
          <a href="#" className="btn btn-outline">View All Projects</a>
        </div>
      </div>
    </section>
  );
}
