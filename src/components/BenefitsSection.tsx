import { Users, Flame, Heart, Trophy, Clock, Sparkles } from "lucide-react";

const benefits = [
  {
    icon: Users,
    title: "Community-Driven",
    description:
      "Train alongside people who motivate you. Our classes build friendships that keep you coming back.",
  },
  {
    icon: Flame,
    title: "Expert Coaching",
    description:
      "Every class is led by certified instructors who tailor movements to your level — beginner to advanced.",
  },
  {
    icon: Heart,
    title: "Total-Body Wellness",
    description:
      "From high-intensity cardio to restorative yoga, we cover every dimension of fitness under one roof.",
  },
  {
    icon: Trophy,
    title: "Real Results",
    description:
      "Structured programming and accountability mean you'll see measurable progress, not just sweat.",
  },
  {
    icon: Clock,
    title: "Flexible Scheduling",
    description:
      "Morning, midday, or evening — we offer 40+ classes per week so fitness fits your life, not the other way around.",
  },
  {
    icon: Sparkles,
    title: "Welcoming Atmosphere",
    description:
      "No egos, no judgment. Just a clean, energizing space designed to help everyone thrive.",
  },
];

const BenefitsSection = () => {
  return (
    <section className="py-20 bg-background" id="benefits">
      <div className="container max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Why <span className="text-primary">FitStudio</span>?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We're more than a gym — we're the reason you look forward to working out.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="group p-6 rounded-xl border bg-card hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4">
                <b.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-card-foreground mb-2">
                {b.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {b.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
