// 流程图数据结构
export interface FlowNode {
  id: string;
  label: string;
  x: number;
  y: number;
  type: 'start' | 'process' | 'decision' | 'end' | 'database' | 'input' | 'validation';
}

export interface FlowConnection {
  from: string;
  to: string;
  points?: { x: number; y: number }[];
  label?: string;
}

// 完整的流程图数据
export interface FlowData {
  nodes: FlowNode[];
  connections: FlowConnection[];
}

// 样式配置
export const NODE_STYLES = {
  start: {
    background: '#3a3d87',
    borderRadius: '100px',
    width: 140,
    height: 50,
    color: '#ffffff',
    border: '1px solid #ffffff'
  },
  end: {
    background: '#1cb273',
    borderRadius: '100px',
    width: 140,
    height: 50,
    color: '#ffffff',
    border: '1px solid #ffffff'
  },
  process: {
    background: '#db973029',
    borderRadius: '6px',
    width: 140,
    height: 50,
    color: '#ffffff',
    border: '1px solid #ffffff'
  },
  decision: {
    background: '#4a5568',
    borderRadius: '6px',
    width: 140,
    height: 50,
    color: '#ffffff',
    border: '2px solid #ffffff'
  },
  validation: {
    background: '#888dff24',
    borderRadius: '6px',
    width: 140,
    height: 50,
    color: '#ffffff',
    border: '1px solid #ffffff'
  },
  database: {
    background: '#30c68724',
    borderRadius: '6px',
    width: 140,
    height: 50,
    color: '#ffffff',
    border: '1px solid #ffffff'
  },
  input: {
    background: '#db973029',
    borderRadius: '6px',
    width: 140,
    height: 50,
    color: '#ffffff',
    border: '1px solid #ffffff'
  }
} as const;

export const EDGE_STYLES = {
  default: {
    stroke: '#ffffff',
    strokeWidth: 2
  },
  animated: {
    stroke: '#ffffff',
    strokeWidth: 2,
    strokeDasharray: '5,5'
  }
} as const;

// 连接点计算辅助类型
export interface ConnectionPoint {
  x: number;
  y: number;
}

export type ConnectionDirection = 'out' | 'in';