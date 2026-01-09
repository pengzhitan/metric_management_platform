import { create } from 'zustand';

interface Domain {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface User {
  name: string;
  email: string;
}

interface AppState {
  // 领域数据
  domains: Domain[];
  selectedDomain: string | null;
  
  // UI状态
  isLoading: boolean;
  
  // 用户状态
  user: User | null;
  
  // Actions
  setDomains: (domains: Domain[]) => void;
  setSelectedDomain: (domainId: string | null) => void;
  setLoading: (loading: boolean) => void;
  setUser: (user: User | null) => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial state
  domains: [
    {
      id: 'rd',
      title: '研发',
      description: '产品研发与技术创新领域，包含产品设计、技术研究、创新管理等核心知识体系',
      icon: 'Lightbulb',
      color: '#0066FF'
    },
    {
      id: 'manufacturing',
      title: '生产制造',
      description: '生产工艺与制造管理，涵盖生产计划、质量控制、设备管理等制造业核心流程',
      icon: 'Factory',
      color: '#00AA44'
    },
    {
      id: 'supply-chain',
      title: '供应链',
      description: '供应链管理与优化，包括采购管理、库存控制、物流配送、供应商管理等',
      icon: 'Truck',
      color: '#FF6600'
    },
    {
      id: 'marketing',
      title: '营销',
      description: '市场营销与品牌推广，涵盖市场分析、品牌建设、销售策略、客户关系管理',
      icon: 'TrendingUp',
      color: '#FF0066'
    },
    {
      id: 'finance',
      title: '财务',
      description: '财务管理与成本控制，包括财务分析、预算管理、成本核算、投资决策等',
      icon: 'DollarSign',
      color: '#9900CC'
    }
  ],
  selectedDomain: null,
  isLoading: false,
  user: null,
  
  // Actions
  setDomains: (domains) => set({ domains }),
  setSelectedDomain: (domainId) => set({ selectedDomain: domainId }),
  setLoading: (loading) => set({ isLoading: loading }),
  setUser: (user) => set({ user }),
}));
