import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const classes = [
  { title: "HIIT Blast", instructor: "Sarah Mitchell", description: "A high-intensity interval training class that torches calories and builds endurance through explosive cardio and strength moves." },
  { title: "Power Yoga", instructor: "Emma Chen", description: "A dynamic yoga flow that builds strength and flexibility while calming the mind through breathwork and meditation." },
  { title: "Spin & Sweat", instructor: "Jake Torres", description: "An exhilarating indoor cycling class set to high-energy music, designed to improve cardiovascular fitness and leg strength." },
  { title: "Boxing Bootcamp", instructor: "Sarah Mitchell", description: "Combine boxing techniques with bootcamp-style conditioning for a total-body workout that builds power and agility." },
  { title: "Barre Burn", instructor: "Emma Chen", description: "A low-impact, high-intensity class blending ballet, Pilates, and strength training to sculpt lean muscle." },
  { title: "Core Crusher", instructor: "Jake Torres", description: "A focused 30-minute class dedicated to strengthening your core, improving posture, and building abdominal definition." },
  { title: "Strength Circuit", instructor: "Sarah Mitchell", description: "Rotate through strength-training stations targeting every major muscle group for a full-body toning experience." },
  { title: "Zumba Party", instructor: "Emma Chen", description: "Dance your way to fitness with Latin-inspired moves and infectious beats in this fun, calorie-burning class." },
  { title: "TRX Suspension", instructor: "Jake Torres", description: "Leverage your bodyweight with TRX suspension straps to build functional strength, balance, and flexibility." },
  { title: "Stretch & Recover", instructor: "Emma Chen", description: "A gentle recovery class focused on deep stretching, foam rolling, and mobility work to keep your body moving freely." },
];

const ClassesSection = () => {
  return (
    <section id="classes" className="py-20 md:py-28 bg-background">
      <div className="container max-w-3xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl text-center mb-4">
          Our <span className="text-primary">Classes</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Click any class to learn more about what to expect.
        </p>
        <Accordion type="single" collapsible className="w-full space-y-2">
          {classes.map((cls, i) => (
            <AccordionItem
              key={i}
              value={`class-${i}`}
              className="border rounded-lg px-4 bg-card"
            >
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                {cls.title}
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                <p className="text-sm font-medium text-primary mb-1">
                  Instructor: {cls.instructor}
                </p>
                <p className="text-muted-foreground">{cls.description}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default ClassesSection;
