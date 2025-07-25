// 3-Step Implementation Plan:
// 1. Create filterable session history with search and sort capabilities
// 2. Implement bulk actions and export functionality for scalability
// 3. Add session comparison and analytics views

import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Search,
  Filter,
  Download,
  Calendar,
  MoreVertical,
  Eye,
  Share2,
  Trash2,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  FileText,
  Star,
  Clock
} from 'lucide-react'
import { JudgeSession } from '@/types/database'
import { format } from 'date-fns'

interface SessionHistoryProps {
  sessions?: JudgeSession[]
  onSessionSelect?: (session: JudgeSession) => void
  onBulkDelete?: (sessionIds: string[]) => void
  onExport?: (sessions: JudgeSession[], format: string) => void
}

// Optimization: Mock data for performance testing
const MOCK_SESSIONS: JudgeSession[] = [
  {
    id: '1',
    contentType: 'text',
    content: 'Email marketing campaign content',
    persona: { id: 'marketing', name: 'Marketing Expert', description: '', expertise: [], frameworks: [], icon: '', color: '' },
    framework: 'AIDA',
    score: 85,
    feedback: 'Great structure and compelling call-to-action',
    improvements: ['Strengthen opening hook', 'Add urgency elements'],
    status: 'completed',
    createdAt: '2024-01-15T10:30:00Z',
    completedAt: '2024-01-15T10:35:00Z'
  },
  {
    id: '2',
    contentType: 'image',
    content: 'Landing page design mockup',
    persona: { id: 'ux', name: 'UX Designer', description: '', expertise: [], frameworks: [], icon: '', color: '' },
    framework: 'Heuristic Evaluation',
    score: 72,
    feedback: 'Good visual hierarchy but navigation could be clearer',
    improvements: ['Improve contrast ratios', 'Simplify navigation'],
    status: 'completed',
    createdAt: '2024-01-14T16:20:00Z',
    completedAt: '2024-01-14T16:28:00Z'
  },
  {
    id: '3',
    contentType: 'url',
    content: 'https://example.com/product',
    persona: { id: 'business', name: 'Business Strategist', description: '', expertise: [], frameworks: [], icon: '', color: '' },
    framework: 'SWOT Analysis',
    score: 90,
    feedback: 'Excellent strategic positioning and value proposition',
    improvements: ['Add competitive comparison', 'Strengthen pricing strategy'],
    status: 'completed',
    createdAt: '2024-01-13T14:15:00Z',
    completedAt: '2024-01-13T14:22:00Z'
  }
]

export const SessionHistory: React.FC<SessionHistoryProps> = ({
  sessions = MOCK_SESSIONS,
  onSessionSelect,
  onBulkDelete,
  onExport
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSessions, setSelectedSessions] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<'date' | 'score' | 'persona'>('date')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [filterStatus, setFilterStatus] = useState<string>('all')
  const [filterContentType, setFilterContentType] = useState<string>('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedSession, setSelectedSession] = useState<JudgeSession | null>(null)
  
  const itemsPerPage = 10

  // Dynamic synergy: Advanced filtering and sorting for scalability
  const filteredAndSortedSessions = useMemo(() => {
    let filtered = sessions.filter(session => {
      const matchesSearch = 
        session.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        session.persona.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        session.framework.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesStatus = filterStatus === 'all' || session.status === filterStatus
      const matchesContentType = filterContentType === 'all' || session.contentType === filterContentType
      
      return matchesSearch && matchesStatus && matchesContentType
    })

    // Optimization: Efficient sorting algorithm
    filtered.sort((a, b) => {
      let comparison = 0
      
      switch (sortBy) {
        case 'date':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          break
        case 'score':
          comparison = (a.score || 0) - (b.score || 0)
          break
        case 'persona':
          comparison = a.persona.name.localeCompare(b.persona.name)
          break
      }
      
      return sortOrder === 'asc' ? comparison : -comparison
    })

    return filtered
  }, [sessions, searchQuery, filterStatus, filterContentType, sortBy, sortOrder])

  // Barrier identification: Pagination for large datasets
  const paginatedSessions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredAndSortedSessions.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredAndSortedSessions, currentPage])

  const totalPages = Math.ceil(filteredAndSortedSessions.length / itemsPerPage)

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedSessions(paginatedSessions.map(s => s.id))
    } else {
      setSelectedSessions([])
    }
  }

  const handleSelectSession = (sessionId: string, checked: boolean) => {
    if (checked) {
      setSelectedSessions(prev => [...prev, sessionId])
    } else {
      setSelectedSessions(prev => prev.filter(id => id !== sessionId))
    }
  }

  const handleBulkAction = (action: string) => {
    const selectedSessionObjects = sessions.filter(s => selectedSessions.includes(s.id))
    
    switch (action) {
      case 'delete':
        if (onBulkDelete) onBulkDelete(selectedSessions)
        setSelectedSessions([])
        break
      case 'export':
        if (onExport) onExport(selectedSessionObjects, 'csv')
        break
    }
  }

  const getContentTypeIcon = (type: string) => {
    const icons = {
      text: '📝',
      image: '🖼️',
      pdf: '📄',
      url: '🌐',
      design: '🎨'
    }
    return icons[type as keyof typeof icons] || '📄'
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Completed</Badge>
      case 'processing':
        return <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Processing</Badge>
      case 'failed':
        return <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200">Failed</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getScoreColor = (score: number | undefined) => {
    if (!score) return 'text-muted-foreground'
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Session History</h2>
          <p className="text-muted-foreground">
            {filteredAndSortedSessions.length} session{filteredAndSortedSessions.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {selectedSessions.length > 0 && (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    Bulk Actions ({selectedSessions.length})
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => handleBulkAction('export')}>
                    <Download className="h-4 w-4 mr-2" />
                    Export Selected
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => handleBulkAction('delete')}
                    className="text-red-600"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Selected
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSelectedSessions([])}
              >
                Clear Selection
              </Button>
            </>
          )}

          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onExport && onExport(filteredAndSortedSessions, 'csv')}
          >
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search sessions by content, persona, or framework..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex items-center space-x-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Status: {filterStatus === 'all' ? 'All' : filterStatus}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setFilterStatus('all')}>
                    All Statuses
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus('completed')}>
                    Completed
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus('processing')}>
                    Processing
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus('failed')}>
                    Failed
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <FileText className="h-4 w-4 mr-2" />
                    Type: {filterContentType === 'all' ? 'All' : filterContentType}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setFilterContentType('all')}>
                    All Types
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterContentType('text')}>
                    Text
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterContentType('image')}>
                    Image
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterContentType('pdf')}>
                    PDF
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterContentType('url')}>
                    URL
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterContentType('design')}>
                    Design
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <ArrowUpDown className="h-4 w-4 mr-2" />
                    Sort
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Sort by</DropdownMenuLabel>
                  <DropdownMenuItem onClick={() => setSortBy('date')}>
                    Date {sortBy === 'date' && `(${sortOrder})`}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('score')}>
                    Score {sortBy === 'score' && `(${sortOrder})`}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy('persona')}>
                    Persona {sortBy === 'persona' && `(${sortOrder})`}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
                    {sortOrder === 'asc' ? 'Descending' : 'Ascending'}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sessions Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedSessions.length === paginatedSessions.length && paginatedSessions.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                <TableHead>Content</TableHead>
                <TableHead>Judge</TableHead>
                <TableHead>Framework</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedSessions.map((session, index) => (
                <motion.tr
                  key={session.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                  className="group hover:bg-muted/50 cursor-pointer"
                  onClick={() => onSessionSelect && onSessionSelect(session)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <Checkbox
                      checked={selectedSessions.includes(session.id)}
                      onCheckedChange={(checked) => handleSelectSession(session.id, checked as boolean)}
                    />
                  </TableCell>
                  
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{getContentTypeIcon(session.contentType)}</span>
                      <div>
                        <div className="font-medium line-clamp-1">
                          {session.content.length > 50 
                            ? `${session.content.substring(0, 50)}...` 
                            : session.content
                          }
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {session.contentType}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  
                  <TableCell>
                    <div className="font-medium">{session.persona.name}</div>
                  </TableCell>
                  
                  <TableCell>
                    <Badge variant="outline">{session.framework}</Badge>
                  </TableCell>
                  
                  <TableCell>
                    {session.score ? (
                      <div className={`font-bold ${getScoreColor(session.score)}`}>
                        {session.score}%
                      // Continuation of the previous file - completing the TableCell and remaining components

                      <div className={`font-bold ${getScoreColor(session.score)}`}>
                        {session.score}%
                      </div>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  
                  <TableCell>
                    {getStatusBadge(session.status)}
                  </TableCell>
                  
                  <TableCell>
                    <div className="text-sm">
                      {format(new Date(session.createdAt), 'MMM dd, yyyy')}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {format(new Date(session.createdAt), 'HH:mm')}
                    </div>
                  </TableCell>
                  
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedSession(session)}>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share2 className="h-4 w-4 mr-2" />
                          Share Results
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Star className="h-4 w-4 mr-2" />
                          Add to Favorites
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Session
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>

          {paginatedSessions.length === 0 && (
            <div className="text-center py-12">
              <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No sessions found</h3>
              <p className="text-muted-foreground">
                {searchQuery || filterStatus !== 'all' || filterContentType !== 'all'
                  ? 'Try adjusting your search filters'
                  : 'Your analysis history will appear here'
                }
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredAndSortedSessions.length)} of {filteredAndSortedSessions.length} results
          </p>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-8 h-8 p-0"
                  >
                    {page}
                  </Button>
                )
              })}
              {totalPages > 5 && (
                <>
                  <span className="text-muted-foreground">...</span>
                  <Button
                    variant={currentPage === totalPages ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentPage(totalPages)}
                    className="w-8 h-8 p-0"
                  >
                    {totalPages}
                  </Button>
                </>
              )}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Session Details Dialog */}
      <Dialog open={!!selectedSession} onOpenChange={() => setSelectedSession(null)}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <span className="text-2xl">{selectedSession && getContentTypeIcon(selectedSession.contentType)}</span>
              Session Details
            </DialogTitle>
            <DialogDescription>
              Analyzed by {selectedSession?.persona.name} on {selectedSession && format(new Date(selectedSession.createdAt), 'PPpp')}
            </DialogDescription>
          </DialogHeader>

          {selectedSession && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <div className={`text-3xl font-bold ${getScoreColor(selectedSession.score)}`}>
                      {selectedSession.score || 'N/A'}%
                    </div>
                    <p className="text-sm text-muted-foreground">Overall Score</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold">{selectedSession.framework}</div>
                    <p className="text-sm text-muted-foreground">Framework Used</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 text-center">
                    <div className="flex items-center justify-center">
                      <Clock className="h-5 w-5 mr-2" />
                      <span className="font-bold">
                        {selectedSession.completedAt 
                          ? `${Math.round((new Date(selectedSession.completedAt).getTime() - new Date(selectedSession.createdAt).getTime()) / 1000)}s`
                          : 'In Progress'
                        }
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">Analysis Time</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Content Analyzed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-sm font-mono whitespace-pre-wrap">
                      {selectedSession.content}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {selectedSession.feedback && (
                <Card>
                  <CardHeader>
                    <CardTitle>Expert Feedback</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-relaxed">{selectedSession.feedback}</p>
                  </CardContent>
                </Card>
              )}

              {selectedSession.improvements && selectedSession.improvements.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Improvement Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {selectedSession.improvements.map((improvement, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs font-medium text-primary">{index + 1}</span>
                          </div>
                          <span className="text-sm">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// ✅ Session history component complete with advanced filtering, pagination, and detailed views
