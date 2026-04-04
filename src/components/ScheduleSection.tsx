const ScheduleSection = () => {
  return (
    <section id="schedule" className="py-20 md:py-28 bg-background">
      <div className="container max-w-5xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl text-center mb-4">
          Class <span className="text-primary">Schedule</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg max-w-2xl mx-auto">
          View our live schedule and book your spot instantly through MindBody.
        </p>
        <div className="rounded-xl overflow-hidden border bg-card shadow-sm">
          <div className="relative w-full" style={{ paddingBottom: "75%" }}>
            <iframe
              src="https://widgets.mindbodyonline.com/widgets/schedules/REPLACE_WITH_STUDIO_ID"
              className="absolute inset-0 w-full h-full border-0"
              title="MindBody Class Schedule"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
            />
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6">
          Powered by{" "}
          <a
            href="https://www.mindbodyonline.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-medium"
          >
            MindBody
          </a>
          {" "}— Book classes, manage memberships, and more.
        </p>
      </div>
    </section>
  );
};

export default ScheduleSection;
