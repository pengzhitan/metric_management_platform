export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  moduleIds: string[];
}

export interface Module {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  keyPoints: string[];
  bestPractices: string[];
  relatedModules: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
}

export interface Relationship {
  id: string;
  sourceId: string;
  targetId: string;
  type: 'dependency' | 'influence' | 'collaboration' | 'sequence' | 'cross-category' | 'guidance' | 'framework' | 'foundation' | 'implementation' | 'constraint' | 'coordination' | 'objective' | 'input' | 'guides';
  strength: number;
  description: string;
}

export interface UserProgress {
  moduleId: string;
  status: 'not-started' | 'in-progress' | 'completed';
  progress: number; // 0-100
  lastAccessed: Date;
  timeSpent: number; // in minutes
}

export interface SearchResult {
  id: string;
  type: 'module' | 'keyPoint' | 'bestPractice';
  moduleId: string;
  title: string;
  content: string;
  relevanceScore: number;
}

export interface UIState {
  selectedCategory: string | null;
  selectedModule: string | null;
  searchQuery: string;
  searchFilters: {
    categories: string[];
    difficulty: string[];
  };
  isLoading: boolean;
  error: string | null;
}

export interface KnowledgeMapNode {
  id: string;
  name: string;
  categoryId: string;
  x: number;
  y: number;
  isActive: boolean;
  connections: string[];
}

export interface KnowledgeMapEdge {
  id: string;
  source: string;
  target: string;
  type: string;
  strength: number;
}