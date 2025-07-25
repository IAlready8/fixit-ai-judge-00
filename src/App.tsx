// 3-Step Implementation Plan:
// 1. Create main application router with authentication guards
// 2. Implement React Query provider for data management optimization
// 3. Add error boundaries and loading states for scalability

import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { Toaster } from '@/components/ui/sonner'
import { AuthProvider, useAuth } from '@/components/auth/AuthProvider'
import { Header } from '@/components/layout/Header'
import { Loader2 } from 'lucide-react'

// Optimization: Lazy loading for performance
const HomePage = React.lazy(() => import('@/pages/HomePage'))
const JudgePage = React.lazy(() => import('@/pages/JudgePage'))
const DashboardPage = React.lazy(() => import('@/pages/DashboardPage'))
const SessionHistory = React.lazy(() => import('@/components/dashboard/SessionHistory'))

// Dynamic synergy: React Query configuration for optimal caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: (failureCount, error: any) => {
        // Barrier identification: Smart retry logic
        if (error?.status === 404 || error?.status === 403) return false
        return failureCount < 3
      },
    },
    mutations: {
      retry: 1,
    },
  },
})

// Loading component for Suspense fallback
const LoadingSpinner: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="text-center space-y-4">
      <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
      <p className="text-muted-foreground">Loading FixIt AI Judge...</p>
    </div>
  </div>
)

// Protected Route Component - Optimization for auth checks
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  if (!user) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

// Error Boundary Component for scalability
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Application error:', error, errorInfo)
    // TODO: Send error to monitoring service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="text-center space-y-4 max-w-md">
            <div className="text-6xl">⚠️</div>
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="text-muted-foreground">
              We apologize for the inconvenience. Please refresh the page or try again later.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

// Public Route Component for non-authenticated pages
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingSpinner />
  }

  // Redirect authenticated users to dashboard
  if (user) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <Router>
            <div className="min-h-screen bg-background text-foreground">
              <Routes>
                {/* Public Routes */}
                <Route
                  path="/"
                  element={
                    <PublicRoute>
                      <Header />
                      <Suspense fallback={<LoadingSpinner />}>
                        <HomePage />
                      </Suspense>
                    </PublicRoute>
                  }
                />

                {/* Protected Routes */}
                <Route
                  path="/judge"
                  element={
                    <ProtectedRoute>
                      <Suspense fallback={<LoadingSpinner />}>
                        <JudgePage />
                      </Suspense>
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/dashboard/*"
                  element={
                    <ProtectedRoute>
                      <Suspense fallback={<LoadingSpinner />}>
                        <DashboardPage />
                      </Suspense>
                    </ProtectedRoute>
                  }
                >
                  <Route path="history" element={
                    <Suspense fallback={<LoadingSpinner />}>
                      <SessionHistory />
                    </Suspense>
                  } />
                  {/* Add other dashboard sub-routes here */}
                </Route>

                {/* Fallback Route */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>

              {/* Global Components */}
              <Toaster />
            </div>
          </Router>
        </AuthProvider>

        {/* Development Tools - Optimization for debugging */}
        {process.env.NODE_ENV === 'development' && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}
      </QueryClientProvider>
    </ErrorBoundary>
  )
}

export default App

// ✅ App component complete with routing, error boundaries, and performance optimization
