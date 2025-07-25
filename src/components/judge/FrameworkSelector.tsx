// 3-Step Implementation Plan:
// 1. Create framework selection with persona-based recommendations
// 2. Implement framework details with educational tooltips
// 3. Add custom framework creation for advanced users

import React, { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  HelpCircle,
  Plus,
  Star,
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  Zap,
  Brain
} from 'lucide-react'
import { JudgePersona } from '@/types/database'

interface Framework {
  id: string
  name: string
  description: string
  category: 'marketing' | 'design' | 'business' | 'content' | 'technical'
  steps: string[]
  useCases: string[]
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  timeToApply: string
  icon: string
  color: string
}

interface FrameworkSelectorProps {
  selectedPersona: JudgePersona | null
  selectedFramework: Framework | null
  onFrameworkSelect: (framework: Framework) => void
}

// Optimization: Comprehensive framework library for scalability
const FRAMEWORKS: Framework[] = [
  {
    id: 'aida',
    name: 'AIDA',
    description: 'Attention, Interest, Desire, Action - Classic marketing framework',
    category: 'marketing',
    steps: ['Attention', 'Interest', 'Desire', 'Action'],
    useCases: ['Sales copy', 'Email marketing', 'Ad campaigns', 'Landing pages'],
    difficulty: 'beginner',
    timeToApply: '5-10 minutes',
    icon: 'Target',
    color: 'bg-blue-500'
  },
  {
    id: 'pas',
    name: 'PAS',
    description: 'Problem, Agitate, Solution - Persuasive copywriting structure',
    category: 'marketing',
    steps: ['Problem identification', 'Pain agitation', 'Solution presentation'],
    useCases: ['Sales pages', 'Email sequences', 'Product descriptions'],
    difficulty: 'beginner',
    timeToApply: '10-15 minutes',
    icon: 'Zap',
    color: 'bg-red-500'
  },
  {
    id: 'before-after-bridge',
    name: 'Before-After-Bridge',
    description: 'Transformation-focused storytelling framework',
    category: 'marketing',
    steps: ['Current state', 'Desired outcome', 'Bridge solution'],
    useCases: ['Case studies', 'Success stories', 'Product demos'],
    difficulty: 'intermediate',
    timeToApply: '15-20 minutes',
    icon: 'TrendingUp',
    color: 'bg-green-500'
  },
  {
    id: 'heuristic-evaluation',
    name: 'Heuristic Evaluation',
    description: 'Nielsen\'s 10 usability principles for interface evaluation',
    category: 'design',
    steps: [
      'Visibility of system status',
      'Match between system and real world',
      'User control and freedom',
      'Consistency and standards',
      'Error prevention',
      'Recognition rather than recall',
      'Flexibility and efficiency',
      'Aesthetic and minimalist design',
      'Help users recognize errors',
      'Help and documentation'
    ],
    useCases: ['UI/UX audits', 'Usability testing', 'Design reviews'],
    difficulty: 'intermediate',
    timeToApply: '30-45 minutes',
    icon: 'CheckCircle',
    color: 'bg-purple-500'
  },
  {
    id: 'jobs-to-be-done',
    name: 'Jobs-to-be-Done',
    description: 'Customer outcome-driven innovation framework',
    category: 'business',
    steps: [
      'Job identification',
      'Outcome expectations',
      'Current solutions',
      'Innovation opportunities'
    ],
    useCases: ['Product development', 'Market research', 'Customer interviews'],
    difficulty: 'advanced',
    timeToApply: '45-60 minutes',
    icon: 'Users',
    color: 'bg-orange-500'
  },
  {
    id: 'swot',
    name: 'SWOT Analysis',
    description: 'Strengths, Weaknesses, Opportunities, Threats assessment',
    category: 'business',
    steps: ['Strengths', 'Weaknesses', 'Opportunities', 'Threats'],
    useCases: ['Strategic planning', 'Competitive analysis', 'Decision making'],
    difficulty: 'beginner',
    timeToApply: '20-30 minutes',
    icon: 'Brain',
    color: 'bg-indigo-500'
  },
  {
    id: 'inverted-pyramid',
    name: 'Inverted Pyramid',
    description: 'Journalism structure: most important info first',
    category: 'content',
    steps: ['Lead (key info)', 'Body (supporting details)', 'Tail (background)'],
    useCases: ['News articles', 'Press releases', 'Blog posts', 'Reports'],
    difficulty: 'beginner',
    timeToApply: '10-15 minutes',
    icon: 'Target',
    color: 'bg-teal-500'
  },
  {
    id: 'solid-principles',
    name: 'SOLID Principles',
    description: 'Five design principles for maintainable software',
    category: 'technical',
    steps: [
      'Single Responsibility',
      'Open/Closed',
      'Liskov Substitution',
      'Interface Segregation',
      'Dependency Inversion'
    ],
    useCases: ['Code review', 'Architecture design', 'Refactoring'],
    difficulty: 'advanced',
    timeToApply: '60+ minutes',
    icon: 'CheckCircle',
    color: 'bg-gray-500'
  }
]

const ICON_MAP = {
  Target,
  Users,
  TrendingUp,
  CheckCircle,
  Zap,
  Brain
}

export const FrameworkSelector: React.FC<FrameworkSelectorProps> = ({
  selectedPersona,
  selectedFramework,
  onFrameworkSelect
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newFramework, setNewFramework] = useState({
    name: '',
    description: '',
    steps: [''],
    category: 'business' as Framework['category']
  })

  // Dynamic synergy: Persona-based framework recommendations
  const recommendedFrameworks = useMemo(() => {
    if (!selectedPersona) return []
    
    const personaFrameworks = selectedPersona.frameworks
    return FRAMEWORKS.filter(framework => 
      personaFrameworks.includes(framework.name) ||
      personaFrameworks.some(pf => 
        framework.name.toLowerCase().includes(pf.toLowerCase()) ||
        pf.toLowerCase().includes(framework.name.toLowerCase())
      )
    )
  }, [selectedPersona])

  // Optimization: Category-based filtering
  const filteredFrameworks = useMemo(() => {
    if (selectedCategory === 'all') return FRAMEWORKS
    return FRAMEWORKS.filter(framework => framework.category === selectedCategory)
  }, [selectedCategory])

  const categories = [
    { id: 'all', name: 'All', count: FRAMEWORKS.length },
    { id: 'marketing', name: 'Marketing', count: FRAMEWORKS.filter(f => f.category === 'marketing').length },
    { id: 'design', name: 'Design', count: FRAMEWORKS.filter(f => f.category === 'design').length },
    { id: 'business', name: 'Business', count: FRAMEWORKS.filter(f => f.category === 'business').length },
    { id: 'content', name: 'Content', count: FRAMEWORKS.filter(f => f.category === 'content').length },
    { id: 'technical', name: 'Technical', count: FRAMEWORKS.filter(f => f.category === 'technical').length }
  ]

  const getDifficultyColor = (difficulty: Framework['difficulty']) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'advanced': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
    }
  }

  const handleCreateFramework = () => {
    if (!newFramework.name || !newFramework.description) return

    const customFramework: Framework = {
      id: `custom-${Date.now()}`,
      name: newFramework.name,
      description: newFramework.description,
      category: newFramework.category,
      steps: newFramework.steps.filter(step => step.trim()),
      useCases: ['Custom analysis'],
      difficulty: 'intermediate',
      timeToApply: '20-30 minutes',
      icon: 'Brain',
      color: 'bg-indigo-500'
    }

    onFrameworkSelect(customFramework)
    setIsCreateDialogOpen(false)
    setNewFramework({ name: '', description: '', steps: [''], category: 'business' })
  }

  const FrameworkCard: React.FC<{ framework: Framework; isRecommended?: boolean }> = ({ 
    framework, 
    isRecommended = false 
  }) => {
    const IconComponent = ICON_MAP[framework.icon as keyof typeof ICON_MAP] || Brain
    const isSelected = selectedFramework?.id === framework.id

    return (
      <TooltipProvider>
        <Card 
          className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
            isSelected ? 'ring-2 ring-primary shadow-lg' : ''
          } ${isRecommended ? 'border-primary/50' : ''}`}
          onClick={() => onFrameworkSelect(framework)}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${framework.color} text-white`}>
                  <IconComponent className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {framework.name}
                    {isRecommended && (
                      <Badge variant="secondary" className="text-xs">
                        <Star className="h-3 w-3 mr-1" />
                        Recommended
                      </Badge>
                    )}
                    <Tooltip>
                      <TooltipTrigger>
                        <HelpCircle className="h-4 w-4 text-muted-foreground" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <p>{framework.description}</p>
                      </TooltipContent>
                    </Tooltip>
                  </CardTitle>
                </div>
              </div>
            </div>
            <CardDescription className="text-sm leading-relaxed">
              {framework.description}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="pt-0 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <Badge className={getDifficultyColor(framework.difficulty)}>
                {framework.difficulty}
              </Badge>
              <span className="text-muted-foreground">{framework.timeToApply}</span>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Key Steps:</p>
              <div className="space-y-1">
                {framework.steps.slice(0, 3).map((step, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {step}
                  </div>
                ))}
                {framework.steps.length > 3 && (
                  <p className="text-xs text-muted-foreground">
                    +{framework.steps.length - 3} more steps
                  </p>
                )}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Best for:</p>
              <div className="flex flex-wrap gap-1">
                {framework.useCases.slice(0, 2).map((useCase) => (
                  <Badge key={useCase} variant="outline" className="text-xs">
                    {useCase}
                  </Badge>
                ))}
                {framework.useCases.length > 2 && (
                  <Badge variant="outline" className="text-xs">
                    +{framework.useCases.length - 2} more
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </TooltipProvider>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">Choose Analysis Framework</h3>
        <p className="text-muted-foreground">
          Select the evaluation method your chosen judge will use
        </p>
        {selectedPersona && (
          <p className="text-sm mt-2">
            <span className="font-medium">{selectedPersona.name}</span> recommends these frameworks
          </p>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
            className="flex items-center gap-2"
          >
            {category.name}
            <Badge variant="secondary" className="text-xs">
              {category.count}
            </Badge>
          </Button>
        ))}
      </div>

      <div className="flex justify-end">
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Create Custom Framework
            </Button>
          </DialogTrigger>
          
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Custom Framework</DialogTitle>
              <DialogDescription>
                Design your own evaluation framework with specific steps
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="framework-name">Framework Name</Label>
                  <Input
                    id="framework-name"
                    placeholder="e.g., Customer Journey Analysis"
                    value={newFramework.name}
                    onChange={(e) => setNewFramework(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                
                <div>
                  <Label htmlFor="framework-category">Category</Label>
                  <select
                    id="framework-category"
                    className="w-full px-3 py-2 border border-border rounded-md"
                    value={newFramework.category}
                    onChange={(e) => setNewFramework(prev => ({ 
                      ...prev, 
                      category: e.target.value as Framework['category']
                    }))}
                  >
                    <option value="business">Business</option>
                    <option value="marketing">Marketing</option>
                    <option value="design">Design</option>
                    <option value="content">Content</option>
                    <option value="technical">Technical</option>
                  </select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="framework-description">Description</Label>
                <Textarea
                  id="framework-description"
                  placeholder="Describe what this framework evaluates..."
                  value={newFramework.description}
                  onChange={(e) => setNewFramework(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              
              <div>
                <Label>Evaluation Steps</Label>
                {newFramework.steps.map((step, index) => (
                  <div key={index} className="flex gap-2 mt-2">
                    <Input
                      placeholder={`Step ${index + 1}`}
                      value={step}
                      onChange={(e) => {
                        const newSteps = [...newFramework.steps]
                        newSteps[index] = e.target.value
                        setNewFramework(prev => ({ ...prev, steps: newSteps }))
                      }}
                    />
                    {index === newFramework.steps.length - 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setNewFramework(prev => ({ 
                          ...prev, 
                          steps: [...prev.steps, ''] 
                        }))}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              
              <Button 
                onClick={handleCreateFramework}
                disabled={!newFramework.name || !newFramework.description}
                className="w-full"
              >
                Create Framework
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue={recommendedFrameworks.length > 0 ? "recommended" : "all"} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="recommended" disabled={recommendedFrameworks.length === 0}>
            Recommended ({recommendedFrameworks.length})
          </TabsTrigger>
          <TabsTrigger value="all">
            All Frameworks ({filteredFrameworks.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommended" className="space-y-4">
          {recommendedFrameworks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedFrameworks.map((framework) => (
                <FrameworkCard 
                  key={framework.id} 
                  framework={framework} 
                  isRecommended={true}
                />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                Select a judge persona to see recommended frameworks
              </p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFrameworks.map((framework) => (
              <FrameworkCard key={framework.id} framework={framework} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

// ✅ Framework selector complete with recommendations and custom creation
