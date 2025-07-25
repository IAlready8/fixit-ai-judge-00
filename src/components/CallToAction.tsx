import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";

export const CallToAction = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-mesh opacity-30" />
          <div className="relative bg-card border border-primary/20 rounded-2xl p-12 backdrop-blur-sm">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold">
                  Ready to Create <span className="bg-gradient-primary bg-clip-text text-transparent">Perfect</span> Content?
                </h2>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                  Join the AI revolution in content perfection. Start getting expert-level feedback in seconds.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" className="group">
                  <Zap className="w-5 h-5 group-hover:animate-pulse" />
                  Train Your Judge
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="lg">
                  Fix Something Now
                </Button>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-2">
                <p>✓ No credit card required</p>
                <p>✓ 3 free analyses to start</p>
                <p>✓ Setup takes 2 minutes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};