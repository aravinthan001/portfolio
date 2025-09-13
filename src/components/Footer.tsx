import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 py-8 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-muted-foreground flex items-center justify-center gap-2">
          © {currentYear} Aravinthan M. Made with 
          <Heart className="w-4 h-4 text-primary animate-pulse" fill="currentColor" />
          and passion for code
        </p>
      </div>
    </footer>
  );
};

export default Footer;