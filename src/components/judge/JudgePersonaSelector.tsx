// 3-Step Implementation Plan:
// 1. Create dynamic persona selection with visual optimization
// 2. Implement custom judge creation for scalability
// 3. Add expertise matching system with barrier identification

import React, { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Search,
  Plus,
  Star,
  Briefcase,
  Palette,
  Code,
  TrendingUp,
  Users,
  Zap,
  Brain,
  Target,
  Filter
} from 'lucide-react'
import { JudgePersona } from '@/types/database'

interface JudgePersonaSelectorProps {
  selectedPersona: JudgePersona | null
  onPersonaSelect: (persona: JudgePersona) => void
  contentType?: string
}

// Optimization: Pre-defined personas for performance and user experience
const DEFAULT_PERSONAS: JudgePersona[] = [
  {
    id: 'marketing-expert',
    name: 'Marketing Expert',
    description: 'Seasoned marketing professional with 15+ years in conversion optimization',
    expertise: ['Copywriting', 'Conversion Rate', 'Brand Voice', 'Customer Psychology'],
    frameworks: ['AIDA', 'PAS', 'Before-After-Bridge', 'Jobs-to-be-Done'],
    icon: 'TrendingUp',
    color: 'bg-blue-500'
  },
  {
    id: 'ux-designer',
    name: 'UX Designer',
    description: 'User experience expert specializing in human-centered design',
    expertise: ['User Interface', 'Information Architecture', 'Accessibility', 'Usability'],
    frameworks: ['Design Thinking', 'Heuristic Evaluation', 'WCAG', 'Material Design'],
    icon: 'Palette',
    color: 'bg-purple-500'
  },
  {
    id: 'tech-lead',
    name: 'Tech Lead',
    description: 'Senior engineer with expertise in code quality and architecture',
    expertise: ['Code Review', 'Architecture', 'Performance', 'Security'],
    frameworks: ['SOLID', 'Clean Code', 'DRY', 'KISS'],
    icon: 'Code',
    color: 'bg-green-500'
  },
  {
    id: 'business-strategist',
    name: 'Business Strategist',
    description: 'Strategic consultant focused on business model innovation',
    expertise: ['Strategy', 'Market Analysis', 'Competitive Intelligence', 'ROI'],
    frameworks: ['Porter\'s 5 Forces', 'SWOT', 'Blue Ocean', 'Lean Canvas'],
    icon: 'Briefcase',
    color: 'bg-orange-500'
  },
  {
    id: 'content-creator',
    name: 'Content Creator',
    description: 'Professional writer and content strategist with viral content expertise',
    expertise: ['Storytelling', 'SEO', 'Social Media', 'Brand Voice'],
    frameworks: ['Hero\'s Journey', 'Inverted Pyramid', 'SCAMPER', 'Content Pillar'],
    icon: 'Users',
    color: 'bg-pink-500'
  },
  {
    id: 'startup-advisor',
    name: 'Startup Advisor',
    description: 'Serial entrepreneur and advisor to 50+ startups',
    expertise: ['Product-Market Fit', 'Fundraising', 'Growth Hacking', 'Pivot Strategy'],
    frameworks: ['Lean Startup', 'Design Sprint', 'OKRs', 'AARRR'],
    icon: 'Zap',
    color: 'bg-yellow-500'
  }
]

const ICON_MAP = {
  TrendingUp,
  Palette,
  Code,
  Briefcase,
  Users,
  Zap,
  Brain,
  Target
}

export const JudgePersonaSelector: React.FC<JudgePersonaSelectorProps> = ({
  selectedPersona,
  onPersonaSelect,
  contentType
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([])
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newPersona, setNewPersona] = useState({
    name: '',
    description: '',
    expertise: [] as string[],
    frameworks: [] as string[]
  })

  // Dynamic synergy: Content-based persona recommendations
  const recommendedPersonas = useMemo(() => {
    if (!contentType) return DEFAULT_PERSONAS.slice(0, 3)
    
    const recommendations = {
      text: ['marketing-expert', 'content-creator'],
      image: ['ux-designer', 'marketing-expert'],
      pdf: ['business-strategist', 'content-creator'],
      url: ['ux-designer', 'marketing-expert', 'tech-lead'],
      design: ['ux-designer', 'marketing-expert']
    }
    
    const recommended = recommendations[contentType as keyof typeof recommendations] || []
    return DEFAULT_PERSONAS.filter(p => recommended.includes(p.id))
  }, [contentType])

  // Optimization: Filtered personas based on search and expertise
  const filteredPersonas = useMemo(() => {
    let personas = DEFAULT_PERSONAS

    if (searchQuery) {
      personas = personas.filter(persona =>
        persona.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        persona.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        persona.expertise.some(exp => 
          exp.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    }

    if (selectedExpertise.length > 0) {
      personas = personas.filter(persona =>
        selectedExpertise.some(expertise =>
          persona.expertise.includes(expertise)
        )
      )
    }

    return personas
  }, [searchQuery, selectedExpertise])

  // Get all unique expertise areas for filtering
  const allExpertise = useMemo(() => {
    const expertise = new Set<string>()
    DEFAULT_PERSONAS.forEach(persona => {
      persona.expertise.forEach(exp => expertise.add(exp))
    })
    return Array.from(expertise).sort()
  }, [])

  const handleExpertiseToggle = (expertise: string) => {
    setSelectedExpertise(prev =>
      prev.includes(expertise)
        ? prev.filter(e => e !== expertise)
        : [...prev, expertise]
    )
  }

  const handleCreatePersona = () => {
    if (!newPersona.name || !newPersona.description) return

    const customPersona: JudgePersona = {
      id: `custom-${Date.now()}`,
      name: newPersona.name,
      description: newPersona.description,
      expertise: newPersona.expertise,
      frameworks: newPersona.frameworks,
      icon: 'Brain',
      color: 'bg-indigo-500'
    }

    onPersonaSelect(customPersona)
    setIsCreateDialogOpen(false)
    setNewPersona({ name: '', description: '', expertise: [], frameworks: [] })
  }

  const PersonaCard: React.FC<{ persona: JudgePersona; isRecommended?: boolean }> = ({ 
    persona, 
    isRecommended = false 
  }) => {
    const IconComponent = ICON_MAP[persona.icon as keyof typeof ICON_MAP] || Brain
    const isSelected = selectedPersona?.id === persona.id

    return (
      <Card 
        className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
          isSelected ? 'ring-2 ring-primary shadow-lg' : ''
        } ${isRecommended ? 'border-primary/50' : ''}`}
        onClick={() => onPersonaSelect(persona)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${persona.color} text-white`}>
                <IconComponent className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg flex items-center gap-2">
                  {persona.name}
                  {isRecommended && (
                    <Badge variant="secondary" className="text-xs">
                      <Star className="h-3 w-3 mr-1" />
                      Recommended
                    </Badge>
                  )}
                </CardTitle>
              </div>
            </div>
          </div>
          <CardDescription className="text-sm leading-relaxed">
            {persona.description}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pt-0 space-y-3">
          <div>
            <p className="text-sm font-medium mb-2">Expertise:</p>
            <div className="flex flex-wrap gap-1">
              {persona.expertise.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="outline" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {persona.expertise.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{persona.expertise.length - 3} more
                </Badge>
              )}
            </div>
          </div>
          
          <div>
            <p className="text-sm font-medium mb-2">Frameworks:</p>
            <div className="flex flex-wrap gap-1">
              {persona.frameworks.slice(0, 2).map((framework) => (
                <Badge key={framework} variant="secondary" className="text-xs">
                  {framework}
                </Badge>
              ))}
              {persona.frameworks.length > 2 && (
                <Badge variant="secondary" className="text-xs">
                  +{persona.frameworks.length - 2} more
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold mb-2">Choose Your Judge</h3>
        <p className="text-muted-foreground">
          Select an expert persona to analyze your content with their expertise
        </p>
      </div>

      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search judges by name or expertise..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="default">
              <Filter className="h-4 w-4 mr-2" />
              Filter
              {selectedExpertise.length > 0 && (
                <Badge className="ml-2">{selectedExpertise.length}</Badge>
              )}
            </Button>
          </DialogTrigger>
          
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Filter by Expertise</DialogTitle>
              <DialogDescription>
                Select expertise areas to filter judges
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
              {allExpertise.map((expertise) => (
                <div key={expertise} className="flex items-center space-x-2">
                  <Checkbox
                    id={expertise}
                    checked={selectedExpertise.includes(expertise)}
                    onCheckedChange={() => handleExpertiseToggle(expertise)}
                  />
                  <Label htmlFor={expertise} className="text-sm">
                    {expertise}
                  </Label>
                </div>
              ))}
            </div>
            
            {selectedExpertise.length > 0 && (
              <Button 
                variant="outline" 
                onClick={() => setSelectedExpertise([])}
                className="w-full"
              >
                Clear All Filters
              </Button>
            )}
          </DialogContent>
        </Dialog>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Create Custom
            </Button>
          </DialogTrigger>
          
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Create Custom Judge</DialogTitle>
              <DialogDescription>
                Design your own expert persona with specific expertise
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="persona-name">Judge Name</Label>
                <Input
                  id="persona-name"
                  placeholder="e.g., SEO Specialist"
                  value={newPersona.name}
                  onChange={(e) => setNewPersona(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              
              <div>
                <Label htmlFor="persona-description">Description</Label>
                <Textarea
                  id="persona-description"
                  placeholder="Describe their background and expertise..."
                  value={newPersona.description}
                  onChange={(e) => setNewPersona(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              
              <Button 
                onClick={handleCreatePersona}
                disabled={!newPersona.name || !newPersona.description}
                className="w-full"
              >
                Create Judge
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="recommended" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="recommended">Recommended</TabsTrigger>
          <TabsTrigger value="all">All Judges</TabsTrigger>
        </TabsList>

        <TabsContent value="recommended" className="space-y-4">
          {recommendedPersonas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedPersonas.map((persona) => (
                <PersonaCard 
                  key={persona.id} 
                  persona={persona} 
                  isRecommended={true}
                />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                No specific recommendations for this content type. 
                Check out all available judges.
              </p>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          {filteredPersonas.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPersonas.map((persona) => (
                <PersonaCard key={persona.id} persona={persona} />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">
                No judges match your search criteria. Try adjusting your filters.
              </p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

// ✅ Judge persona selector complete with filtering and custom creation
