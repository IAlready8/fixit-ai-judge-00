// 3-Step Implementation Plan:
// 1. Create compelling landing page with hero section and feature highlights
// 2. Implement responsive design and smooth animations for optimization
// 3. Add call-to-action sections and social proof for conversion

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowRight, 
  Star, 
  Users, 
  Zap, 
  Shield, 
  CheckCircle,
  Play,
  Quote
} from 'lucide-react'
import { HowItWorks } from '@/components/HowItWorks'
import { AuthModal } from '@/components/auth/AuthModal'

export const HomePage: React.FC = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authModalTab, setAuthModalTab] = useState<'signin' | 'signup'>('signup')

  const openAuthModal = (tab: 'signin' | 'signup') => {
    setAuthModalTab(tab)
    setIsAuthModalOpen(true)
  }

  // Optimization: Performance metrics and social proof data
  const stats = [
    { label: 'Content Analyzed', value: '50K+', icon: Zap },
    { label: 'Happy Users', value: '2.5K+', icon: Users },
    { label: 'Average Score Improvement', value: '23%', icon: Star },
    { label: 'Enterprise Clients', value: '100+', icon: Shield }
  ]

  const features = [
    {
      title: 'AI-Powered Analysis',
      description: 'Advanced AI evaluates your content using proven frameworks and expert personas',
      icon: '🧠',
      benefits: ['Expert-level feedback', 'Multiple frameworks', 'Instant results']
    },
    {
      title: 'Custom Judge Personas',
      description: 'Choose from marketing experts, UX designers, and business strategists',
      icon: '👨‍💼',
      benefits: ['Industry expertise', 'Specialized knowledge', 'Personalized feedback']
    },
    {
      title: 'Actionable Improvements',
      description: 'Get specific, prioritized recommendations to make your content perfect',
      icon: '🎯',
      benefits: ['Clear action items', 'Priority ranking', 'Step-by-step guidance']
    },
    {
      title: 'Multi-Format Support',
      description: 'Analyze text, images, PDFs, websites, and design mockups',
      icon: '📁',
      benefits: ['Universal compatibility', 'Drag & drop upload', 'Bulk processing']
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Marketing Director',
      company: 'TechFlow',
      content: 'FixIt transformed our email campaigns. Our open rates increased by 40% after implementing the AI recommendations.',
      rating: 5,
      avatar: '👩‍💻'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'UX Designer',
      company: 'DesignCorp',
      content: 'The UX analysis is incredibly detailed. It caught usability issues we completely missed and provided actionable solutions.',
      rating: 5,
      avatar: '👨‍🎨'
    },
    {
      name: 'Emily Foster',
      role: 'Content Strategist',
      company: 'ContentFirst',
      content: 'Best investment for our content team. The AI feedback is as good as hiring a senior copywriter.',
      rating: 5,
      avatar: '✍️'
    }
  ]

  const pricingPlans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for trying out FixIt',
      features: [
        '5 analyses per month',
        'Basic judge personas',
        'Standard frameworks',
        'Email support'
      ],
      cta: 'Get Started Free',
      popular: false
    },
    {
      name: 'Pro',
      price: '$29/mo',
      description: 'For professionals and teams',
      features: [
        '100 analyses per month',
        'All judge personas',
        'Custom frameworks',
        'Priority support',
        'Export reports',
        'Team collaboration'
      ],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: [
        'Unlimited analyses',
        'Custom judge personas',
        'API access',
        'Dedicated support',
        'SSO integration',
        'Custom deployment'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted/20 py-20 sm:py-32">
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              🚀 Now with Custom AI Judges
            </Badge>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              The World's First{' '}
              <span className="bg-gradient-to-r from-primary via-primary to-blue-600 bg-clip-text text-transparent">
                AI Perfection Judge
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Drop any content and get brutal, structured feedback to make it perfect. 
              Powered by expert AI personas and proven frameworks.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button 
                size="lg" 
                className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 shadow-lg"
                onClick={() => openAuthModal('signup')}
              >
                Start Judging for Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-6 group"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl font-bold text-primary mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Background Decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 w-80 h-80 rounded-full bg-blue-500/5 blur-3xl" />
        </div>
      </section>

      {/* How It Works */}
      <HowItWorks />

      {/* Features Section */}
      <section className="py-24 px-6 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Everything You Need to{' '}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Perfect Your Content
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive AI analysis with expert-level feedback across all content types
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-3xl">{feature.icon}</span>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Loved by{' '}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Professionals
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              See what content creators and marketers say about FixIt
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    
                    <Quote className="h-8 w-8 text-muted-foreground mb-4" />
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{testimonial.avatar}</span>
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role} at {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 px-6 bg-muted/20" id="pricing">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Simple{' '}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Pricing
              </span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Choose the plan that fits your content analysis needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className={`h-full relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">
                      Most Popular
                    </Badge>
                  )}
                  
                  <CardHeader className="text-center">
                    <CardTitle className="text-xl mb-2">{plan.name}</CardTitle>
                    <div className="text-3xl font-bold mb-2">{plan.price}</div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
