import {
  Code2,
  Palette,
  Brain,
  Smartphone,
  Server,
  MessageSquare,
  Users,
  Lightbulb,
} from "lucide-react";

const Skills = () => {
  const skills = [
    {
      category: "Frontend Development",
      icon: Code2,
      items: ["React", "TypeScript", "Three.js", "Tailwind CSS", "HTML/CSS", "JavaScript"],
      color: "text-pastel-pink",
    },
    {
      category: "Web Design",
      icon: Palette,
      items: ["UI/UX Design", "Responsive Design", "Figma", "Animation", "CSS Grid/Flexbox"],
      color: "text-pastel-lavender",
    },
    {
      category: "AI/ML Integration",
      icon: Brain,
      items: ["Hugging Face", "OpenAI API", "Grok API", "LangChain", "Prompt Engineering"],
      color: "text-pastel-blue",
    },
    {
      category: "Mobile Development",
      icon: Smartphone,
      items: ["Kotlin", "React Native", "Android Studio", "Mobile UI"],
      color: "text-pastel-mint",
    },
    {
      category: "Backend & Tools",
      icon: Server,
      items: ["Python", "FastAPI", "Git", "Docker", "Node.js", "REST APIs", "IoT"],
      color: "text-primary",
    },
    {
      category: "Soft Skills",
      icon: Users,
      items: ["Communication", "Problem-Solving", "Team Collaboration", "Quick Learning"],
      color: "text-accent",
    },
  ];

  return (
    <section id="skills" className="section-container">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Skills & <span className="text-gradient">Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Technologies and tools I work with
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="card-project group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`p-3 rounded-xl bg-gradient-card ${skill.color} group-hover:scale-110 transition-transform`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{skill.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 text-sm rounded-full bg-muted text-foreground/70 hover:bg-primary-soft hover:text-primary transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tech Stack Showcase */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-8 text-center">
            <span className="text-gradient">Tech Stack</span> I Love
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "React", icon: "⚛️", description: "UI Library" },
              { name: "TypeScript", icon: "🔷", description: "Type Safety" },
              { name: "Three.js", icon: "🎮", description: "3D Graphics" },
              { name: "Tailwind", icon: "🎨", description: "Styling" },
              { name: "Python", icon: "🐍", description: "Backend" },
              { name: "FastAPI", icon: "⚡", description: "API Framework" },
              { name: "Kotlin", icon: "📱", description: "Android" },
              { name: "AI/ML", icon: "🤖", description: "Intelligence" },
            ].map((tech, index) => (
              <div
                key={index}
                className="group relative p-6 rounded-lg bg-background/50 border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">
                  {tech.icon}
                </div>
                <h4 className="font-semibold text-foreground mb-1">{tech.name}</h4>
                <p className="text-xs text-muted-foreground">{tech.description}</p>
                <div className="absolute inset-0 rounded-lg bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;