import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import darkHeroBg from "@/assets/dark-hero-bg.jpg";
import neonShapes from "@/assets/neon-shapes.png";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${darkHeroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.7,
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero z-0" />
      
      {/* Floating Neon Shapes */}
      <img
        src={neonShapes}
        alt="Neon shapes"
        className="absolute right-10 top-20 w-64 h-64 animate-float opacity-70 hidden lg:block"
      />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className="text-primary drop-shadow-[0_0_30px_hsl(120_100%_50%/0.5)]">Aravinthan M</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-primary/80 mb-8 font-medium drop-shadow-[0_0_20px_hsl(120_100%_50%/0.3)]">
            Front-End Developer | Mobile Apps | AI Enthusiast
          </p>
          
          <p className="text-lg text-foreground/70 mb-12 max-w-2xl mx-auto">
            Passionate about creating beautiful, intuitive digital experiences 
            that blend cutting-edge technology with thoughtful design
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              variant="hero"
              size="lg"
              onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-primary/50" />
      </div>
    </section>
  );
};

export default Hero;