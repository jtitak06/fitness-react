import instructor1 from "@/assets/instructor-1.jpg";
import instructor2 from "@/assets/instructor-2.jpg";
import instructor3 from "@/assets/instructor-3.jpg";

const instructors = [
  {
    name: "Sarah Mitchell",
    role: "Head Trainer & HIIT Specialist",
    image: instructor1,
    description: "With 10+ years of experience in group fitness, Sarah brings unmatched energy and expertise to every class. Her passion is helping people discover their inner athlete.",
  },
  {
    name: "Jake Torres",
    role: "Cycling & Strength Coach",
    image: instructor2,
    description: "A certified personal trainer and former competitive cyclist, Jake designs workouts that challenge your body and elevate your performance to the next level.",
  },
  {
    name: "Emma Chen",
    role: "Yoga & Barre Instructor",
    image: instructor3,
    description: "Emma's holistic approach to fitness blends mindful movement with strength training, creating classes that nourish both body and soul.",
  },
];

const InstructorsSection = () => {
  return (
    <section id="instructors" className="py-20 md:py-28 bg-muted/50">
      <div className="container max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl text-center mb-4">
          Meet the <span className="text-primary">Team</span>
        </h2>
        <p className="text-center text-muted-foreground mb-14 text-lg">
          Our certified instructors are here to guide and motivate you.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {instructors.map((inst, i) => (
            <div
              key={i}
              className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={inst.image}
                  alt={inst.name}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1">{inst.name}</h3>
                <p className="text-primary text-sm font-medium mb-3">{inst.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{inst.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstructorsSection;
