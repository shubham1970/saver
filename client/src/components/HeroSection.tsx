import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from '@assets/generated_images/Timeline_archive_hero_background_8a1bacc2.png';

interface HeroSectionProps {
  onGetStarted: () => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <div className="relative min-h-[70vh] w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-black/70" />
      </div>
      
      <div className="relative z-10 flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Your Time-Stamped Archive
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/90 sm:text-xl">
          Save files and text entries with automatic timestamps. Browse your archive
          chronologically and access everything by date and time.
        </p>
        <div className="mt-10 flex items-center gap-4">
          <Button
            size="lg"
            onClick={onGetStarted}
            data-testid="button-get-started"
            className="gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20"
          >
            <span>Get Started</span>
            <ArrowRight className="h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onGetStarted}
            data-testid="button-learn-more"
            className="gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20"
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}
