import { Briefcase, GraduationCap, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export const JudgePersonas = () => {
  const personas = [
    {
      icon: Briefcase,
      name: "VC Judge",
      style: "Ruthless investor mindset",
      description: "Evaluates like a top-tier venture capitalist. Focuses on market potential, scalability, and ROI.",
      preview: "\"Your pitch deck lacks urgency. Page 3 buries the market size. Lead with the $50B opportunity.\""
    },
    {
      icon: GraduationCap,
      name: "Professor",
      style: "Academic rigor",
      description: "Applies scholarly standards and evidence-based analysis. Demands citations and logical structure.",
      preview: "\"Argument needs stronger evidence. Cite primary sources. Methodology section requires clarification.\""
    },
    {
      icon: Shield,
      name: "Military",
      style: "Mission-critical precision",
      description: "Evaluates with tactical precision. Focuses on clarity, efficiency, and actionable outcomes.",
      preview: "\"Briefing too verbose. Cut 40%. Lead with objective. Timeline unclear - specify deadlines.\""
    },
    {
      icon: Heart,
      name: "Friend",
      style: "Supportive but honest",
      description: "Gives constructive feedback with empathy. Helps you improve while maintaining encouragement.",
      preview: "\"Love the concept! The intro could be stronger - maybe start with your personal story?\""
    }
  ];

  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your <span className="bg-gradient-primary bg-clip-text text-transparent">Judge</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each AI persona brings unique expertise and perspective to perfect your content
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {personas.map((persona, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-primary rounded-xl blur opacity-0 group-hover:opacity-20 transition duration-300" />
                <div className="relative bg-card border border-border rounded-xl p-8 h-full hover:border-primary/40 transition-all duration-300">
                  <div className="flex items-start space-x-4 mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <persona.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{persona.name}</h3>
                      <p className="text-primary text-sm font-medium">{persona.style}</p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {persona.description}
                  </p>
                  
                  <div className="bg-muted/50 rounded-lg p-4 border-l-4 border-primary">
                    <p className="text-sm italic text-muted-foreground">
                      {persona.preview}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            See All Judge Types
          </Button>
        </div>
      </div>
    </section>
  );
};