import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import { 
  SiReact, SiTypescript, SiJavascript, SiHtml5, SiCss, SiNextdotjs,
  SiNodedotjs, SiExpress, SiPython, SiPostgresql, SiMongodb, 
  SiGit, SiDocker, SiFigma, SiLinux
} from 'react-icons/si';
import { FaServer, FaAws } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import './Skills.css';

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React", icon: <SiReact color="#61DAFB" /> },
      { name: "TypeScript", icon: <SiTypescript color="#3178C6" /> },
      { name: "JavaScript", icon: <SiJavascript color="#F7DF1E" /> },
      { name: "Next.js", icon: <SiNextdotjs color="#ffffff" /> },
      { name: "HTML5", icon: <SiHtml5 color="#E34F26" /> },
      { name: "CSS3", icon: <SiCss color="#1572B6" /> },
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <SiNodedotjs color="#339933" /> },
      { name: "Express", icon: <SiExpress color="#ffffff" /> },
      { name: "Python", icon: <SiPython color="#3776AB" /> },
      { name: "PostgreSQL", icon: <SiPostgresql color="#4169E1" /> },
      { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
      { name: "REST APIs", icon: <FaServer color="#8b5cf6" /> },
    ]
  },
  {
    title: "Tools & DevOps",
    skills: [
      { name: "Git", icon: <SiGit color="#F05032" /> },
      { name: "Docker", icon: <SiDocker color="#2496ED" /> },
      { name: "AWS", icon: <FaAws color="#FF9900" /> },
      { name: "Figma", icon: <SiFigma color="#F24E1E" /> },
      { name: "VS Code", icon: <VscVscode color="#007ACC" /> },
      { name: "Linux", icon: <SiLinux color="#FCC624" /> },
    ]
  }
];

export default function Skills() {
  const { ref, isIntersecting } = useIntersectionObserver();

  return (
    <section id="skills" className="section-container">
      <div ref={ref} className={`animate-on-scroll ${isIntersecting ? 'is-visible' : ''}`}>
        <h2 className="section-title">
          <span>My Skills</span>
        </h2>

        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div 
              key={category.title} 
              className="skill-card"
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <div className="skill-card-top-border"></div>
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map(skill => (
                  <div key={skill.name} className="skill-tag">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
