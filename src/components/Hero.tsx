import { Button } from "@/components/ui/button";
import { Upload, ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-mesh" />
      
      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="space-y-8">
          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Perfect
            </span>
            <br />
            <span className="text-foreground">Everything</span>
          </h1>
          
          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The world's first AI Perfection Judge. Drop any content and get brutal, 
            structured feedback to make it a perfect 10/10.
          </p>
          
          {/* Dropzone CTA */}
          <div className="flex flex-col items-center space-y-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-primary rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-300" />
              <div className="relative bg-card border border-primary/20 rounded-xl p-12 hover:border-primary/40 transition-all duration-300 cursor-pointer backdrop-blur-sm">
                <div className="flex flex-col items-center space-y-4">
                  <Upload className="w-16 h-16 text-primary" />
                  <div className="text-center">
                    <h3 className="text-xl font-semibold mb-2">Drop anything to judge</h3>
                    <p className="text-muted-foreground">Text • Design • Link • PDF • Image</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg">
                Fix Something Now
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg">
                Train Your Judge
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2" />
        </div>
      </div>
    </section>
  );
};