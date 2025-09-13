import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingButton = () => {
  const handleClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Button
      variant="floating"
      size="default"
      onClick={handleClick}
      className="btn-float flex items-center gap-2"
      aria-label="Let's Connect"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">Let's Connect</span>
    </Button>
  );
};

export default FloatingButton;