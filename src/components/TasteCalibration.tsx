import { Button } from "@/components/ui/button";
import { Upload, ArrowRight, ThumbsUp, ThumbsDown } from "lucide-react";

export const TasteCalibration = () => {
  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Calibrate Your <span className="bg-gradient-primary bg-clip-text text-transparent">Taste</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Train FixIt to understand your preferences and standards through personalized onboarding
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Upload Section */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Step 1: Upload Your Examples</h3>
              <p className="text-muted-foreground mb-6">
                Share examples of content you consider perfect. This helps FixIt understand your taste and standards.
              </p>
              
              <div className="bg-card border border-dashed border-primary/40 rounded-xl p-8 text-center hover:border-primary/60 transition-all duration-300 cursor-pointer">
                <Upload className="w-12 h-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold mb-2">Drop your best work</h4>
                <p className="text-sm text-muted-foreground">Presentations, designs, documents you're proud of</p>
              </div>
            </div>
          </div>
          
          {/* Swipe Quiz Section */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Step 2: Swipe Quiz</h3>
              <p className="text-muted-foreground mb-6">
                Rate curated examples to fine-tune FixIt's understanding of quality and style preferences.
              </p>
              
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="aspect-video bg-muted/50 rounded-lg mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <ArrowRight className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold mb-2">Sample Content</h4>
                    <p className="text-sm text-muted-foreground">Rate this design's effectiveness</p>
                  </div>
                </div>
                
                <div className="flex justify-center space-x-4">
                  <Button variant="outline" size="lg" className="w-24">
                    <ThumbsDown className="w-5 h-5" />
                  </Button>
                  <Button variant="neon" size="lg" className="w-24">
                    <ThumbsUp className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 rounded-full px-6 py-3 mb-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium text-primary">Personalization takes 3-5 minutes</span>
          </div>
          <div>
            <Button variant="hero" size="lg">
              Start Calibration
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};