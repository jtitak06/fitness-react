import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import ClassesSection from "@/components/ClassesSection";
import InstructorsSection from "@/components/InstructorsSection";
import ScheduleSection from "@/components/ScheduleSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="text-xl font-bold">
            Fit<span className="text-primary">Studio</span>
          </a>
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#classes" className="text-muted-foreground hover:text-foreground transition-colors">Classes</a>
            <a href="#instructors" className="text-muted-foreground hover:text-foreground transition-colors">Instructors</a>
            <a href="#schedule" className="text-muted-foreground hover:text-foreground transition-colors">Schedule</a>
          </div>
        </div>
      </nav>

      <HeroSection />
      <BenefitsSection />
      <ClassesSection />
      <InstructorsSection />
      <ScheduleSection />

      {/* Footer */}
      <footer className="bg-secondary py-10">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <p className="text-secondary-foreground/70 text-sm">
            © {new Date().getFullYear()} FitStudio. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
