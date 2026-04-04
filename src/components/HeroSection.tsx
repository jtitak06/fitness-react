import heroImage from "@/assets/hero-owner.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <img
        src={heroImage}
        alt="FitStudio owner in the gym"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-extrabold text-primary-foreground mb-6 leading-tight">
          Stronger <span className="text-primary">Together</span>
        </h1>
        <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-2xl mx-auto">
          Expert-led group fitness classes designed to push your limits and build a community that lifts you up.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
