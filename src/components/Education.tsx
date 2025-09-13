import { GraduationCap, Award, Calendar, Building } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "University Name",
      period: "2023 - 2025",
      status: "Currently Pursuing",
      highlights: ["CGPA: 8.5/10", "Focus: Software Development & AI"],
    },
    {
      degree: "B.Sc. Physics",
      institution: "University Name",
      period: "2020 - 2023",
      status: "Completed",
      highlights: ["CGPA: 8.2/10", "Minor: Mathematics & Electronics"],
    },
  ];

  const certifications = [
    {
      title: "Building LLM Apps with Python & Ollama",
      issuer: "Certification Platform",
      date: "2024",
      category: "AI/ML",
    },
    {
      title: "Power BI Data Analytics",
      issuer: "Microsoft",
      date: "2024",
      category: "Data Analytics",
    },
    {
      title: "Azure IoT Hub Fundamentals",
      issuer: "Microsoft Azure",
      date: "2023",
      category: "Cloud & IoT",
    },
    {
      title: "Tableau Desktop Specialist",
      issuer: "Tableau",
      date: "2023",
      category: "Data Visualization",
    },
  ];

  return (
    <section id="education" className="section-container bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Education & <span className="text-gradient-secondary">Certifications</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Continuous learning and growth
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Section */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold">Academic Background</h3>
            </div>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="card-project border-l-4 border-primary animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="mb-3">
                    <h4 className="text-xl font-semibold">{edu.degree}</h4>
                    <div className="flex items-center gap-4 text-muted-foreground mt-2">
                      <span className="flex items-center gap-1">
                        <Building className="w-4 h-4" />
                        {edu.institution}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {edu.period}
                      </span>
                    </div>
                  </div>
                  
                  <span className="inline-block px-3 py-1 text-sm rounded-full bg-primary-soft text-primary mb-3">
                    {edu.status}
                  </span>
                  
                  <ul className="space-y-1">
                    {edu.highlights.map((highlight, i) => (
                      <li key={i} className="text-foreground/80 text-sm">
                        • {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Section */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Award className="w-6 h-6 text-accent" />
              <h3 className="text-2xl font-bold">Professional Certifications</h3>
            </div>
            
            <div className="grid gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="card-skill group animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {cert.issuer} • {cert.date}
                      </p>
                    </div>
                    <span className="px-2 py-1 text-xs rounded-full bg-accent-soft text-accent">
                      {cert.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Achievements */}
        <div className="mt-12 p-6 rounded-lg bg-card border border-border text-center">
          <h3 className="text-xl font-semibold mb-4 text-foreground">Key Achievements</h3>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="px-4 py-2 rounded-lg bg-background border border-primary/20">
              <span className="text-2xl font-bold text-primary">4+</span>
              <p className="text-sm text-muted-foreground">Certifications</p>
            </div>
            <div className="px-4 py-2 rounded-lg bg-background border border-primary/20">
              <span className="text-2xl font-bold text-primary">8.5</span>
              <p className="text-sm text-muted-foreground">Current CGPA</p>
            </div>
            <div className="px-4 py-2 rounded-lg bg-background border border-primary/20">
              <span className="text-2xl font-bold text-primary">2</span>
              <p className="text-sm text-muted-foreground">Degrees</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;