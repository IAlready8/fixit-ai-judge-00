import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
  accessCount: number;
  lastAccessed: number;
  priority: 'low' | 'medium' | 'high';
  size: number;
}

interface CacheStats {
  hitRate: number;
  missRate: number;
  totalRequests: number;
  totalHits: number;
  totalMisses: number;
  memoryUsage: number;
  entriesCount: number;
}

interface AdvancedCacheStore {
  cache: Map<string, CacheEntry<any>>;
  stats: CacheStats;
  maxSize: number;
  maxMemory: number;
  
  // Core cache operations
  get: <T>(key: string) => T | null;
  set: <T>(key: string, data: T, ttl?: number, priority?: 'low' | 'medium' | 'high') => void;
  delete: (key: string) => boolean;
  clear: () => void;
  
  // Advanced operations
  getMultiple: (keys: string[]) => Record<string, any>;
  setMultiple: (entries: Record<string, any>, ttl?: number) => void;
  invalidatePattern: (pattern: RegExp) => number;
  preload: (keys: string[], fetcher: (key: string) => Promise<any>) => Promise<void>;
  
  // Cache management
  cleanup: () => number;
  getStats: () => CacheStats;
  optimizeMemory: () => void;
  exportCache: () => string;
  importCache: (data: string) => void;
}

// 3-Step Cache Architecture:
// Step 1: Intelligent eviction with LRU + priority-based algorithms
// Step 2: Memory-aware caching with size tracking and limits
// Step 3: Advanced analytics and optimization features

export const useAdvancedCache = create<AdvancedCacheStore>()(
  persist(
    (set, get) => ({
      cache: new Map(),
      maxSize: 1000,
      maxMemory: 50 * 1024 * 1024, // 50MB
      stats: {
        hitRate: 0,
        missRate: 0,
        totalRequests: 0,
        totalHits: 0,
        totalMisses: 0,
        memoryUsage: 0,
        entriesCount: 0
      },

      get: <T>(key: string): T | null => {
        const state = get();
        const entry = state.cache.get(key);
        
        // Update stats
        const newStats = {
          ...state.stats,
          totalRequests: state.stats.totalRequests + 1
        };

        if (!entry) {
          newStats.totalMisses += 1;
          newStats.missRate = newStats.totalMisses / newStats.totalRequests;
          set({ stats: newStats });
          return null;
        }

        // Check TTL
        if (Date.now() - entry.timestamp > entry.ttl) {
          state.cache.delete(key);
          newStats.totalMisses += 1;
          newStats.missRate = newStats.totalMisses / newStats.totalRequests;
          set({ 
            cache: new Map(state.cache),
            stats: newStats 
          });
          return null;
        }

        // Update access patterns
        entry.accessCount += 1;
        entry.lastAccessed = Date.now();
        
        newStats.totalHits += 1;
        newStats.hitRate = newStats.totalHits / newStats.totalRequests;
        
        set({ 
          cache: new Map(state.cache),
          stats: newStats 
        });
        
        return entry.data as T;
      },

      set: <T>(key: string, data: T, ttl = 3600000, priority = 'medium' as const) => {
        const state = get();
        const dataSize = JSON.stringify(data).length;
        
        // TODO: optimization - Implement smart eviction based on access patterns
        if (state.cache.size >= state.maxSize || 
            state.stats.memoryUsage + dataSize > state.maxMemory) {
          get().optimizeMemory();
        }

        const entry: CacheEntry<T> = {
          data,
          timestamp: Date.now(),
          ttl,
          accessCount: 0,
          lastAccessed: Date.now(),
          priority,
          size: dataSize
        };

        state.cache.set(key, entry);
        
        set({
          cache: new Map(state.cache),
          stats: {
            ...state.stats,
            memoryUsage: state.stats.memoryUsage + dataSize,
            entriesCount: state.cache.size
          }
        });
      },

      delete: (key: string): boolean => {
        const state = get();
        const entry = state.cache.get(key);
        
        if (!entry) return false;
        
        state.cache.delete(key);
        set({
          cache: new Map(state.cache),
          stats: {
            ...state.stats,
            memoryUsage: Math.max(0, state.stats.memoryUsage - entry.size),
            entriesCount: state.cache.size
          }
        });
        
        return true;
      },

      clear: () => {
        set({
          cache: new Map(),
          stats: {
            hitRate: 0,
            missRate: 0,
            totalRequests: 0,
            totalHits: 0,
            totalMisses: 0,
            memoryUsage: 0,
            entriesCount: 0
          }
        });
      },

      getMultiple: (keys: string[]) => {
        const result: Record<string, any> = {};
        keys.forEach(key => {
          const value = get().get(key);
          if (value !== null) {
            result[key] = value;
          }
        });
        return result;
      },

      setMultiple: (entries: Record<string, any>, ttl = 3600000) => {
        Object.entries(entries).forEach(([key, value]) => {
          get().set(key, value, ttl);
        });
      },

      invalidatePattern: (pattern: RegExp): number => {
        const state = get();
        let deletedCount = 0;
        
        for (const key of state.cache.keys()) {
          if (pattern.test(key)) {
            get().delete(key);
            deletedCount++;
          }
        }
        
        return deletedCount;
      },

      preload: async (keys: string[], fetcher: (key: string) => Promise<any>) => {
        const promises = keys.map(async (key) => {
          if (!get().get(key)) {
            try {
              const data = await fetcher(key);
              get().set(key, data);
            } catch (error) {
              console.error(`Failed to preload ${key}:`, error);
            }
          }
        });
        
        await Promise.all(promises);
      },

      cleanup: (): number => {
        const state = get();
        const now = Date.now();
        let cleanedCount = 0;
        
        for (const [key, entry] of state.cache.entries()) {
          if (now - entry.timestamp > entry.ttl) {
            get().delete(key);
            cleanedCount++;
          }
        }
        
        return cleanedCount;
      },

      getStats: () => get().stats,

      optimizeMemory: () => {
        const state = get();
        
        // TODO: scalability - Implement advanced LRU with priority weighting
        const entries = Array.from(state.cache.entries())
          .map(([key, entry]) => ({ key, entry }))
          .sort((a, b) => {
            // Sort by priority first, then by access patterns
            const priorityOrder = { low: 1, medium: 2, high: 3 };
            const priorityDiff = priorityOrder[a.entry.priority] - priorityOrder[b.entry.priority];
            
            if (priorityDiff !== 0) return priorityDiff;
            
            // Then by least recently used
            return a.entry.lastAccessed - b.entry.lastAccessed;
          });
        
        // Remove bottom 25% of entries
        const toRemove = Math.floor(entries.length * 0.25);
        for (let i = 0; i < toRemove; i++) {
          get().delete(entries[i].key);
        }
      },

      exportCache: (): string => {
        const state = get();
        const exportData = {
          cache: Array.from(state.cache.entries()),
          stats: state.stats,
          timestamp: Date.now()
        };
        return JSON.stringify(exportData);
      },

      importCache: (data: string) => {
        try {
          const importData = JSON.parse(data);
          const cache = new Map(importData.cache);
          
          set({
            cache,
            stats: importData.stats || get().stats
          });
        } catch (error) {
          console.error('Failed to import cache:', error);
        }
      }
    }),
    {
      name: 'fixit-advanced-cache',
      storage: createJSONStorage(() => localStorage),
      serialize: (state) => JSON.stringify({
        ...state,
        cache: Array.from(state.cache.entries())
      }),
      deserialize: (str) => {
        const parsed = JSON.parse(str);
        return {
          ...parsed,
          cache: new Map(parsed.cache || [])
        };
      }
    }
  )
); // ✅
