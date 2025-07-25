import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AuthDialog } from '@/components/auth/AuthDialog';
import { ArrowRight, Sparkles, Zap, Target, Shield, Users, TrendingUp } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useNavigate } from 'react-router-dom';

export const Hero = () => {
  // 3-Step Hero Implementation:
  // Step 1: Dynamic authentication state management with real-time updates
  // Step 2: Interactive hero content with animated elements and social proof
  // Step 3: Seamless navigation flow from marketing to dashboard interface

  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('signup');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Stats for social proof (these would normally come from your backend)
  const [stats] = useState({
    users: '25,000+',
    judgments: '500,000+',
    improvement: '87%',
    satisfaction: '4.9/5'
  });

  useEffect(() => {
    // TODO: optimization - Implement session restoration with loading states
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getInitialSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setUser(session?.user ?? null);
        
        if (event === 'SIGNED_IN' && session?.user) {
          // Redirect to dashboard after successful authentication
          navigate('/dashboard');
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleAuthSuccess = (userData: any) => {
    setUser(userData);
    // Navigation will be handled by the auth state change listener
  };

  const openAuthDialog = (tab: 'login' | 'signup') => {
    setAuthTab(tab);
    setAuthDialogOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <>
      <div className="relative min-h-screen bg-gradient-to-br from-background via-background to-muted/20 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        {/* Navigation Header */}
        <header className="relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <nav className="flex items-center justify-between py-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold">FixIt</span>
              </div>

              {user ? (
                <div className="flex items-center space-x-4">
                  <Badge variant="secondary" className="px-3 py-1">
                    Welcome back, {user.user_metadata?.full_name || user.email}
                  </Badge>
                  <Button 
                    onClick={() => navigate('/dashboard')}
                    className="bg-primary hover:bg-primary/90"
                  >
                    Go to Dashboard
                  </Button>
                </div>
              ) : (
                <div className="flex items-center space-x-3">
                  <Button 
                    variant="ghost" 
                    onClick={() => openAuthDialog('login')}
                    className="text-foreground hover:text-primary"
                  >
                    Sign In
                  </Button>
                  <Button 
                    onClick={() => openAuthDialog('signup')}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </nav>
          </div>
        </header>

        {/* Main Hero Content */}
        <main className="relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
              
              {/* Left Column - Content */}
              <div className="space-y-8">
                {/* Badge */}
                <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                  <Sparkles className="w-4 h-4 mr-2" />
                  World's First AI Perfection Judge
                </Badge>

                {/* Headline */}
                <div className="space-y-4">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                    Make Your Content
                    <span className="block bg-gradient-to-r from-primary via-primary to-primary/80 bg-clip-text text-transparent">
                      Absolutely Perfect
                    </span>
                  </h1>
                  
                  <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                    Drop any content and get brutal, structured feedback from our AI judges. 
                    Transform mediocre into magnificent with personalized improvement suggestions.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    onClick={() => openAuthDialog('signup')}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 group"
                  >
                    Start Judging for Free
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  
                  <Button 
                    size="lg" 
                    variant="outline"
                    onClick={() => {
                      document.getElementById('how-it-works')?.scrollIntoView({ 
                        behavior: 'smooth' 
                      });
                    }}
                    className="px-8 py-6 text-lg font-semibold border-2 hover:bg-muted/50"
                  >
                    See How It Works
                  </Button>
                </div>

                {/* Social Proof Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border/50">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{stats.users}</div>
                    <div className="text-sm text-muted-foreground">Active Users</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{stats.judgments}</div>
                    <div className="text-sm text-muted-foreground">Judgments Made</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{stats.improvement}</div>
                    <div className="text-sm text-muted-foreground">Improvement Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{stats.satisfaction}</div>
                    <div className="text-sm text-muted-foreground">User Rating</div>
                  </div>
                </div>
              </div>

              {/* Right Column - Visual Elements */}
              <div className="relative">
                {/* Main Feature Card */}
                <div className="relative bg-card border border-border rounded-2xl p-8 shadow-2xl backdrop-blur-sm">
                  <div className="space-y-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Target className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">AI Judge Analysis</h3>
                        <p className="text-sm text-muted-foreground">Real-time content evaluation</p>
                      </div>
                    </div>

                    {/* Mock judgment interface */}
                    <div className="space-y-4">
                      <div className="bg-muted/50 rounded-lg p-4">
                        <div className="text-sm font-medium mb-2">Content Score</div>
                        <div className="flex items-center space-x-3">
                          <div className="flex-1 bg-background rounded-full h-2">
                            <div className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-2 rounded-full w-3/4"></div>
                          </div>
                          <span className="text-lg font-bold text-primary">7.4/10</span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                          <div className="text-sm">
                            <span className="font-medium">Critical:</span> Headline lacks emotional impact
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                          <div className="text-sm">
                            <span className="font-medium">Improvement:</span> Add power words and urgency
                          </div>
                        </div>
                        <div className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                          <div className="text-sm">
                            <span className="font-medium">Strength:</span> Clear value proposition
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating feature badges */}
                  <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-medium shadow-lg">
                    <Zap className="w-3 h-3 inline mr-1" />
                    Real-time
                  </div>
                </div>

                {/* Additional floating elements */}
                <div className="absolute -top-8 -left-8 bg-card border border-border rounded-xl p-4 shadow-lg backdrop-blur-sm">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-green-500" />
                    <span className="text-sm font-medium">100% Privacy Protected</span>
                  </div>
                </div>

                <div className="absolute -bottom-8 -right-8 bg-card border border-border rounded-xl p-4 shadow-lg backdrop-blur-sm">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-medium">87% Improvement Rate</span>
                  </div>
                </div>

                <div className="absolute top-1/2 -left-12 bg-card border border-border rounded-xl p-4 shadow-lg backdrop-blur-sm">
                  <div className="flex items-center space-x-2">
                    <Users className="w-5 h-5 text-purple-500" />
                    <span className="text-sm font-medium">25K+ Users</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Authentication Dialog */}
      <AuthDialog
        open={authDialogOpen}
        onOpenChange={setAuthDialogOpen}
        defaultTab={authTab}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
}; // ✅

// TODO: scalability - Implement A/B testing for different hero variations
// TODO: optimization - Add intersection observer for scroll-triggered animations  
// TODO: barrier identification - Monitor conversion rates from hero to signup
// TODO: dynamic synergy - Integrate with analytics for real-time performance tracking
