import { ExternalLink, Github, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Experience = () => {
  const experiences = [
    {
      title: "React Developer Intern",
      company: "ThroughBit Technology",
      period: "Current",
      location: "Remote",
      description:
        "Building modern web applications using React, TypeScript, and cutting-edge frontend technologies. Collaborating with cross-functional teams to deliver high-quality solutions.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Git"],
    },
  ];

  const projects = [
    {
      title: "3D Interactive Game",
      description:
        "Developed an immersive 3D game using React and Three.js, featuring dynamic environments, real-time interactions, and smooth animations.",
      technologies: ["React", "Three.js", "WebGL", "JavaScript"],
      links: {
        github: "#",
        demo: "#",
      },
    },
    {
      title: "AI Model Integration Platform",
      description:
        "Built a FastAPI backend integrated with Hugging Face models for natural language processing and computer vision tasks.",
      technologies: ["FastAPI", "Python", "Hugging Face", "Docker"],
      links: {
        github: "#",
      },
    },
    {
      title: "AI Chatbot Assistant",
      description:
        "Created an intelligent chatbot using Grok API for contextual conversations and natural language understanding.",
      technologies: ["Grok API", "Node.js", "React", "WebSocket"],
      links: {
        github: "#",
        demo: "#",
      },
    },
  ];

  return (
    <section id="experience" className="section-container bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Experience & <span className="text-gradient-secondary">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Building the future, one project at a time
          </p>
        </div>

        {/* Work Experience */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 text-center">Work Experience</h3>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="card-project mb-6 border-l-4 border-primary animate-fade-in"
            >
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h4 className="text-xl font-semibold">{exp.title}</h4>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </span>
                </div>
              </div>
              <p className="text-foreground/80 mb-4">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="badge-tech">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div>
          <h3 className="text-2xl font-bold mb-8 text-center">Featured Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="card-project flex flex-col animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <h4 className="text-xl font-semibold mb-3">{project.title}</h4>
                <p className="text-foreground/80 mb-4 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="badge-tech text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  {project.links.github && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="w-4 h-4" />
                        Code
                      </a>
                    </Button>
                  )}
                  {project.links.demo && (
                    <Button variant="secondary" size="sm" asChild>
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Demo
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;