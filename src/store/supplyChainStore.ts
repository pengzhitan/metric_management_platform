import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { 
  Category, 
  Module, 
  Relationship, 
  UserProgress, 
  SearchResult, 
  UIState,
  KnowledgeMapNode,
  KnowledgeMapEdge
} from '@/types/supplyChain';

// Import static data
import categoriesData from '@/data/categories.json';
import modulesData from '@/data/modules.json';
import relationshipsData from '@/data/relationships.json';

interface SupplyChainStore {
  // Data
  categories: Category[];
  modules: Module[];
  relationships: Relationship[];
  userProgress: UserProgress[];
  knowledgeMapNodes: KnowledgeMapNode[];
  knowledgeMapEdges: KnowledgeMapEdge[];
  
  // UI State
  uiState: UIState;
  
  // Actions
  initializeData: () => void;
  setSelectedCategory: (categoryId: string | null) => void;
  setSelectedModule: (moduleId: string | null) => void;
  setActiveCategory: (categoryId: string | null) => void;
  setSearchQuery: (query: string) => void;
  setSearchFilters: (filters: Partial<UIState['searchFilters']>) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // Module actions
  getModuleById: (id: string) => Module | undefined;
  getModulesByCategory: (categoryId: string) => Module[];
  getRelatedModules: (moduleId: string) => Module[];
  
  // Progress actions
  updateUserProgress: (moduleId: string, progress: Partial<UserProgress>) => void;
  getUserProgress: (moduleId: string) => UserProgress | undefined;
  
  // Search actions
  searchModules: (query: string, filters?: UIState['searchFilters']) => SearchResult[];
  
  // Knowledge map actions
  generateKnowledgeMap: () => void;
  setActiveNode: (nodeId: string | null) => void;
}

export const useSupplyChainStore = create<SupplyChainStore>()(devtools(
  (set, get) => ({
    // Initial state
    categories: [],
    modules: [],
    relationships: [],
    userProgress: [],
    knowledgeMapNodes: [],
    knowledgeMapEdges: [],
    
    uiState: {
      selectedCategory: null,
      selectedModule: null,
      searchQuery: '',
      searchFilters: {
        categories: [],
        difficulty: []
      },
      isLoading: false,
      error: null
    },
    
    // Actions
    initializeData: () => {
      set((state) => ({
        categories: categoriesData as Category[],
        modules: modulesData as Module[],
        relationships: relationshipsData as Relationship[]
      }));
      
      // Generate knowledge map after data initialization
      get().generateKnowledgeMap();
    },
    
    setSelectedCategory: (categoryId) => {
      set((state) => ({
        uiState: {
          ...state.uiState,
          selectedCategory: categoryId
        }
      }));
    },

    setSelectedModule: (moduleId) => {
      set((state) => ({
        uiState: {
          ...state.uiState,
          selectedModule: moduleId
        }
      }));
    },

    setActiveCategory: (categoryId) => {
      set((state) => ({
        uiState: {
          ...state.uiState,
          selectedCategory: categoryId
        }
      }));
    },
    
    setSearchQuery: (query) => {
      set((state) => ({
        uiState: {
          ...state.uiState,
          searchQuery: query
        }
      }));
    },
    
    setSearchFilters: (filters) => {
      set((state) => ({
        uiState: {
          ...state.uiState,
          searchFilters: {
            ...state.uiState.searchFilters,
            ...filters
          }
        }
      }));
    },
    
    setLoading: (loading) => {
      set((state) => ({
        uiState: {
          ...state.uiState,
          isLoading: loading
        }
      }));
    },
    
    setError: (error) => {
      set((state) => ({
        uiState: {
          ...state.uiState,
          error
        }
      }));
    },
    
    // Module actions
    getModuleById: (id) => {
      return get().modules.find(module => module.id === id);
    },
    
    getModulesByCategory: (categoryId) => {
      return get().modules.filter(module => module.categoryId === categoryId);
    },
    
    getRelatedModules: (moduleId) => {
      const { modules, relationships } = get();
      const relatedIds = new Set<string>();
      
      // Find direct relationships
      relationships.forEach(rel => {
        if (rel.sourceId === moduleId) {
          relatedIds.add(rel.targetId);
        } else if (rel.targetId === moduleId) {
          relatedIds.add(rel.sourceId);
        }
      });
      
      // Also include modules mentioned in relatedModules array
      const currentModule = modules.find(m => m.id === moduleId);
      if (currentModule) {
        currentModule.relatedModules.forEach(id => relatedIds.add(id));
      }
      
      return modules.filter(module => relatedIds.has(module.id));
    },
    
    // Progress actions
    updateUserProgress: (moduleId, progress) => {
      set((state) => {
        const existingIndex = state.userProgress.findIndex(p => p.moduleId === moduleId);
        const updatedProgress = {
          moduleId,
          status: 'not-started' as const,
          progress: 0,
          lastAccessed: new Date(),
          timeSpent: 0,
          ...progress
        };
        
        if (existingIndex >= 0) {
          const newUserProgress = [...state.userProgress];
          newUserProgress[existingIndex] = { ...newUserProgress[existingIndex], ...updatedProgress };
          return { userProgress: newUserProgress };
        } else {
          return { userProgress: [...state.userProgress, updatedProgress] };
        }
      });
    },
    
    getUserProgress: (moduleId) => {
      return get().userProgress.find(p => p.moduleId === moduleId);
    },
    
    // Search actions
    searchModules: (query, filters) => {
      const { modules, categories } = get();
      const searchFilters = filters || get().uiState.searchFilters;
      const results: SearchResult[] = [];
      
      if (!query.trim()) return results;
      
      const queryLower = query.toLowerCase();
      
      modules.forEach(module => {
        // Apply category filter
        if (searchFilters.categories.length > 0 && !searchFilters.categories.includes(module.categoryId)) {
          return;
        }
        
        // Apply difficulty filter
        if (searchFilters.difficulty.length > 0 && !searchFilters.difficulty.includes(module.difficulty)) {
          return;
        }
        
        // Search in module name and description
        if (module.name.toLowerCase().includes(queryLower) || 
            module.description.toLowerCase().includes(queryLower)) {
          results.push({
            id: `${module.id}-main`,
            type: 'module',
            moduleId: module.id,
            title: module.name,
            content: module.description,
            relevanceScore: module.name.toLowerCase().includes(queryLower) ? 1.0 : 0.8
          });
        }
        
        // Search in key points
        module.keyPoints.forEach((point, index) => {
          if (point.toLowerCase().includes(queryLower)) {
            results.push({
              id: `${module.id}-keypoint-${index}`,
              type: 'keyPoint',
              moduleId: module.id,
              title: `${module.name} - 核心要点`,
              content: point,
              relevanceScore: 0.7
            });
          }
        });
        
        // Search in best practices
        module.bestPractices.forEach((practice, index) => {
          if (practice.toLowerCase().includes(queryLower)) {
            results.push({
              id: `${module.id}-practice-${index}`,
              type: 'bestPractice',
              moduleId: module.id,
              title: `${module.name} - 最佳实践`,
              content: practice,
              relevanceScore: 0.6
            });
          }
        });
      });
      
      // Sort by relevance score
      return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
    },
    
    // Knowledge map actions
    generateKnowledgeMap: () => {
      const { modules, relationships, categories } = get();
      
      // Generate nodes with positions
      const nodes: KnowledgeMapNode[] = [];
      const categoryPositions = {
        'procurement': { centerX: 200, centerY: 150 },
        'logistics': { centerX: 600, centerY: 150 },
        'inventory': { centerX: 200, centerY: 400 },
        'risk': { centerX: 600, centerY: 400 }
      };
      
      modules.forEach((module, index) => {
        const categoryPos = categoryPositions[module.categoryId as keyof typeof categoryPositions] || { centerX: 400, centerY: 300 };
        const moduleIndex = modules.filter(m => m.categoryId === module.categoryId).indexOf(module);
        const angle = (moduleIndex * 2 * Math.PI) / Math.max(3, modules.filter(m => m.categoryId === module.categoryId).length);
        const radius = 80;
        
        nodes.push({
          id: module.id,
          name: module.name,
          categoryId: module.categoryId,
          x: categoryPos.centerX + Math.cos(angle) * radius,
          y: categoryPos.centerY + Math.sin(angle) * radius,
          isActive: false,
          connections: relationships
            .filter(rel => rel.sourceId === module.id || rel.targetId === module.id)
            .map(rel => rel.sourceId === module.id ? rel.targetId : rel.sourceId)
        });
      });
      
      // Generate edges
      const edges: KnowledgeMapEdge[] = relationships.map(rel => ({
        id: rel.id,
        source: rel.sourceId,
        target: rel.targetId,
        type: rel.type,
        strength: rel.strength
      }));
      
      set({ knowledgeMapNodes: nodes, knowledgeMapEdges: edges });
    },
    
    setActiveNode: (nodeId) => {
      set((state) => ({
        knowledgeMapNodes: state.knowledgeMapNodes.map(node => ({
          ...node,
          isActive: nodeId ? node.id === nodeId : false
        }))
      }));
    }
  }),
  {
    name: 'supply-chain-store'
  }
));

// Initialize data when store is created
if (typeof window !== 'undefined') {
  useSupplyChainStore.getState().initializeData();
}