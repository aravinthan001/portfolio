import { Code2, Sparkles, Brain, Rocket } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Frontend Excellence",
      description: "Specialized in React & Three.js",
    },
    {
      icon: Brain,
      title: "AI Integration",
      description: "Building intelligent applications",
    },
    {
      icon: Sparkles,
      title: "Creative Coding",
      description: "Blending art with technology",
    },
    {
      icon: Rocket,
      title: "Mobile Development",
      description: "Cross-platform app expertise",
    },
  ];

  return (
    <section id="about" className="section-container">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Turning ideas into reality through code
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <p className="text-lg leading-relaxed text-foreground/80">
              Hello! I'm Aravinthan, a passionate developer on an exciting journey 
              from <span className="text-primary font-semibold">Physics graduate</span> to 
              <span className="text-primary font-semibold"> MCA student</span> and 
              <span className="text-primary font-semibold"> React Developer intern</span>.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/80">
              My unique background in physics gives me a strong analytical foundation, 
              while my current studies and internship at ThroughBit Technology fuel my 
              passion for creating innovative digital solutions.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/80">
              I specialize in building beautiful, performant web applications and have 
              a growing fascination with mobile app development and AI integration. 
              Every project is an opportunity to learn, grow, and push the boundaries 
              of what's possible.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="card-skill group hover:bg-gradient-card animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;