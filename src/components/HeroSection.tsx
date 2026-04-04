import heroImage from "@/assets/hero-owner.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-secondary">
      <div className="container max-w-6xl mx-auto px-4 pt-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Headline + CTA */}
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-secondary-foreground leading-[1.1]">
              Your Best Self{" "}
              <span className="text-primary">Starts Here.</span>
            </h1>
            <a
              href="#classes"
              className="inline-block bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-lg text-lg hover:opacity-90 transition-opacity"
            >
              Explore Classes
            </a>
          </div>

          {/* Right: Owner image */}
          <div className="flex justify-center md:justify-end">
            <img
              src={heroImage}
              alt="FitStudio owner"
              className="max-h-[75vh] object-contain drop-shadow-2xl"
              width={768}
              height={1024}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
