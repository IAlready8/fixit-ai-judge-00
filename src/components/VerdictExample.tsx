import { CheckCircle, XCircle, AlertCircle } from "lucide-react";
import analysisPattern from "@/assets/analysis-pattern.jpg";

export const VerdictExample = () => {
  const fixes = [
    { type: "critical", text: "Replace weak opening with compelling hook", impact: "High" },
    { type: "improvement", text: "Add specific metrics and data points", impact: "Medium" },
    { type: "polish", text: "Improve visual hierarchy with better spacing", impact: "Low" }
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The <span className="bg-gradient-primary bg-clip-text text-transparent">Verdict</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get detailed analysis with actionable improvements ranked by impact
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Score Display */}
          <div className="relative">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5 rounded-xl"
              style={{ backgroundImage: `url(${analysisPattern})` }}
            />
            <div className="relative bg-card border border-border rounded-xl p-8">
              <div className="text-center mb-8">
                <div className="relative inline-block">
                  <div className="w-32 h-32 rounded-full border-8 border-muted flex items-center justify-center mx-auto mb-4 relative">
                    <div className="absolute inset-0 rounded-full border-8 border-transparent border-t-primary border-r-primary animate-pulse" />
                    <span className="text-4xl font-bold text-primary">6.2</span>
                  </div>
                  <p className="text-xl font-semibold mb-2">Current Score</p>
                  <p className="text-sm text-muted-foreground">Out of 10.0</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-sm">Content Quality</span>
                  <span className="text-sm font-medium text-primary">7.5/10</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-sm">Structure</span>
                  <span className="text-sm font-medium text-primary">5.8/10</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                  <span className="text-sm">Impact</span>
                  <span className="text-sm font-medium text-primary">5.3/10</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Fixes List */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-6">Priority Fixes</h3>
              <div className="space-y-4">
                {fixes.map((fix, index) => (
                  <div key={index} className="bg-card border border-border rounded-lg p-6 hover:border-primary/40 transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="flex-shrink-0">
                        {fix.type === 'critical' && <XCircle className="w-6 h-6 text-red-500" />}
                        {fix.type === 'improvement' && <AlertCircle className="w-6 h-6 text-yellow-500" />}
                        {fix.type === 'polish' && <CheckCircle className="w-6 h-6 text-green-500" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium mb-1">{fix.text}</p>
                        <div className="flex items-center space-x-4">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            fix.impact === 'High' ? 'bg-red-500/20 text-red-400' :
                            fix.impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-green-500/20 text-green-400'
                          }`}>
                            {fix.impact} Impact
                          </span>
                          <span className="text-xs text-muted-foreground">+1.2 points</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
              <h4 className="font-semibold text-primary mb-2">Potential Score</h4>
              <p className="text-2xl font-bold text-primary">8.9/10</p>
              <p className="text-sm text-muted-foreground mt-1">After implementing all fixes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};