# Draw.io 集成评估 - 系统架构设计

## 1. 整体架构图

```mermaid
graph TB
    subgraph "用户界面层"
        A[ProcurementFlowChart 主组件]
        B[ModeToggle 模式切换]
        C[Toolbar 工具栏]
        D[FullscreenButton 全屏按钮]
    end
    
    subgraph "视图层"
        E[StaticFlowView 静态视图]
        F[EditableFlowView 可编辑视图]
        G[CustomNode 自定义节点]
        H[CustomEdge 自定义连接线]
    end
    
    subgraph "逻辑层"
        I[FlowDataManager 数据管理器]
        J[FlowDataConverter 数据转换器]
        K[StyleManager 样式管理器]
        L[EventHandler 事件处理器]
    end
    
    subgraph "数据层"
        M[FlowData 流程图数据]
        N[NodeData 节点数据]
        O[EdgeData 连接线数据]
        P[StyleConfig 样式配置]
    end
    
    subgraph "外部依赖"
        Q[React Flow 核心库]
        R[Antd 组件库]
        S[Tailwind CSS]
    end
    
    A --> B
    A --> C
    A --> D
    A --> E
    A --> F
    E --> G
    E --> H
    F --> G
    F --> H
    F --> I
    I --> J
    I --> K
    I --> L
    J --> M
    M --> N
    M --> O
    K --> P
    F --> Q
    G --> Q
    H --> Q
    A --> R
    G --> S
    H --> S
```

## 2. 核心组件设计

### 2.1 主组件 - ProcurementFlowChart

```typescript
interface ProcurementFlowChartProps {
  /** 是否可编辑 */
  editable?: boolean;
  /** 数据变更回调 */
  onDataChange?: (data: FlowData) => void;
  /** 初始数据 */
  initialData?: FlowData;
  /** 组件高度 */
  height?: string | number;
  /** 是否显示工具栏 */
  showToolbar?: boolean;
}

const ProcurementFlowChart: React.FC<ProcurementFlowChartProps> = ({
  editable = false,
  onDataChange,
  initialData,
  height = '600px',
  showToolbar = true
}) => {
  // 状态管理
  const [mode, setMode] = useState<'view' | 'edit'>('view');
  const [flowData, setFlowData] = useState<FlowData>(() => 
    initialData || FlowDataConverter.getDefaultData()
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // 数据变更处理
  const handleDataChange = useCallback((newData: FlowData) => {
    setFlowData(newData);
    onDataChange?.(newData);
  }, [onDataChange]);
  
  // 模式切换处理
  const handleModeChange = useCallback((newMode: 'view' | 'edit') => {
    setMode(newMode);
  }, []);
  
  return (
    <div className={`procurement-flowchart ${isFullscreen ? 'fullscreen' : ''}`}>
      {showToolbar && (
        <FlowChartToolbar 
          mode={mode}
          onModeChange={handleModeChange}
          editable={editable}
          onFullscreen={() => setIsFullscreen(!isFullscreen)}
          isFullscreen={isFullscreen}
        />
      )}
      
      <div className="flowchart-container" style={{ height }}>
        {mode === 'view' ? (
          <StaticFlowView 
            data={flowData}
            isFullscreen={isFullscreen}
          />
        ) : (
          <EditableFlowView 
            data={flowData}
            onChange={handleDataChange}
            isFullscreen={isFullscreen}
          />
        )}
      </div>
    </div>
  );
};
```

### 2.2 静态视图组件 - StaticFlowView

```typescript
interface StaticFlowViewProps {
  data: FlowData;
  isFullscreen: boolean;
}

const StaticFlowView: React.FC<StaticFlowViewProps> = ({ data, isFullscreen }) => {
  const nodeTypes = useMemo(() => ({
    start: CustomStartNode,
    process: CustomProcessNode,
    decision: CustomDecisionNode,
    end: CustomEndNode,
    database: CustomDatabaseNode,
    input: CustomInputNode,
    validation: CustomValidationNode
  }), []);
  
  const edgeTypes = useMemo(() => ({
    default: CustomEdge
  }), []);
  
  return (
    <ReactFlow
      nodes={data.nodes}
      edges={data.edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      fitView
      attributionPosition="bottom-left"
      nodesDraggable={false}
      nodesConnectable={false}
      elementsSelectable={false}
      panOnDrag={true}
      zoomOnScroll={true}
      zoomOnPinch={true}
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
        borderRadius: isFullscreen ? '0' : '8px'
      }}
      defaultEdgeOptions={{
        style: { stroke: '#ffffff', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff' }
      }}
    >
      <Background color="#1e293b" gap={20} />
      <Controls className="react-flow-controls" />
    </ReactFlow>
  );
};
```

### 2.3 可编辑视图组件 - EditableFlowView

```typescript
interface EditableFlowViewProps {
  data: FlowData;
  onChange: (data: FlowData) => void;
  isFullscreen: boolean;
}

const EditableFlowView: React.FC<EditableFlowViewProps> = ({ 
  data, 
  onChange, 
  isFullscreen 
}) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(data.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(data.edges);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [selectedEdge, setSelectedEdge] = useState<string | null>(null);
  
  // 节点类型定义
  const nodeTypes = useMemo(() => ({
    start: EditableStartNode,
    process: EditableProcessNode,
    decision: EditableDecisionNode,
    end: EditableEndNode,
    database: EditableDatabaseNode,
    input: EditableInputNode,
    validation: EditableValidationNode
  }), []);
  
  // 连接处理
  const onConnect = useCallback((params: Connection) => {
    const newEdge: Edge = {
      ...params,
      id: `${params.source}-${params.target}-${Date.now()}`,
      type: 'default',
      style: { stroke: '#ffffff', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff' }
    };
    setEdges((eds) => addEdge(newEdge, eds));
  }, [setEdges]);
  
  // 数据同步
  useEffect(() => {
    const newData: FlowData = {
      nodes,
      edges,
      viewport: data.viewport
    };
    onChange(newData);
  }, [nodes, edges, onChange, data.viewport]);
  
  // 节点选择处理
  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    setSelectedNode(node.id);
    setSelectedEdge(null);
  }, []);
  
  // 连接线选择处理
  const onEdgeClick = useCallback((event: React.MouseEvent, edge: Edge) => {
    setSelectedEdge(edge.id);
    setSelectedNode(null);
  }, []);
  
  return (
    <div className="editable-flow-container">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onEdgeClick={onEdgeClick}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
        style={{
          background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
          borderRadius: isFullscreen ? '0' : '8px'
        }}
        defaultEdgeOptions={{
          style: { stroke: '#ffffff', strokeWidth: 2 },
          markerEnd: { type: MarkerType.ArrowClosed, color: '#ffffff' }
        }}
        connectionLineStyle={{ stroke: '#ffffff', strokeWidth: 2 }}
      >
        <Background color="#1e293b" gap={20} />
        <Controls className="react-flow-controls" />
        <MiniMap 
          className="react-flow-minimap"
          nodeColor="#ffffff"
          maskColor="rgba(0, 0, 0, 0.2)"
        />
      </ReactFlow>
      
      {/* 属性编辑面板 */}
      {selectedNode && (
        <NodeEditPanel 
          nodeId={selectedNode}
          nodes={nodes}
          onNodeUpdate={(nodeId, updates) => {
            setNodes((nds) => 
              nds.map((node) => 
                node.id === nodeId ? { ...node, ...updates } : node
              )
            );
          }}
          onClose={() => setSelectedNode(null)}
        />
      )}
      
      {selectedEdge && (
        <EdgeEditPanel 
          edgeId={selectedEdge}
          edges={edges}
          onEdgeUpdate={(edgeId, updates) => {
            setEdges((eds) => 
              eds.map((edge) => 
                edge.id === edgeId ? { ...edge, ...updates } : edge
              )
            );
          }}
          onClose={() => setSelectedEdge(null)}
        />
      )}
    </div>
  );
};
```

## 3. 数据模型设计

### 3.1 核心数据接口

```typescript
// 基础节点数据
interface BaseNodeData {
  label: string;
  description?: string;
  style?: {
    backgroundColor?: string;
    borderColor?: string;
    borderWidth?: number;
    fontSize?: number;
    fontColor?: string;
    borderRadius?: number;
  };
}

// React Flow 节点
interface ReactFlowNode extends Node {
  id: string;
  type: 'start' | 'process' | 'decision' | 'end' | 'database' | 'input' | 'validation';
  position: { x: number; y: number };
  data: BaseNodeData;
  style?: React.CSSProperties;
  draggable?: boolean;
  selectable?: boolean;
  deletable?: boolean;
}

// React Flow 连接线
interface ReactFlowEdge extends Edge {
  id: string;
  source: string;
  target: string;
  type?: 'default' | 'straight' | 'step' | 'smoothstep';
  label?: string;
  style?: {
    stroke?: string;
    strokeWidth?: number;
    strokeDasharray?: string;
  };
  markerEnd?: {
    type: MarkerType;
    color?: string;
  };
  animated?: boolean;
  deletable?: boolean;
}

// 完整流程图数据
interface FlowData {
  nodes: ReactFlowNode[];
  edges: ReactFlowEdge[];
  viewport?: {
    x: number;
    y: number;
    zoom: number;
  };
  metadata?: {
    version: string;
    createdAt: string;
    updatedAt: string;
    author?: string;
  };
}
```

### 3.2 样式配置

```typescript
// 节点样式配置
interface NodeStyleConfig {
  [key: string]: {
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
    borderRadius: number;
    fontSize: number;
    fontColor: string;
    fontWeight: number;
    padding: string;
    minWidth: number;
    minHeight: number;
    boxShadow: string;
  };
}

const NODE_STYLES: NodeStyleConfig = {
  start: {
    backgroundColor: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 25,
    fontSize: 12,
    fontColor: '#ffffff',
    fontWeight: 600,
    padding: '8px 16px',
    minWidth: 140,
    minHeight: 50,
    boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
  },
  process: {
    backgroundColor: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 12,
    fontColor: '#ffffff',
    fontWeight: 600,
    padding: '8px 16px',
    minWidth: 140,
    minHeight: 50,
    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
  },
  decision: {
    backgroundColor: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 4,
    fontSize: 12,
    fontColor: '#ffffff',
    fontWeight: 600,
    padding: '8px 16px',
    minWidth: 140,
    minHeight: 50,
    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
  },
  end: {
    backgroundColor: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 25,
    fontSize: 12,
    fontColor: '#ffffff',
    fontWeight: 600,
    padding: '8px 16px',
    minWidth: 140,
    minHeight: 50,
    boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
  },
  database: {
    backgroundColor: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 12,
    fontSize: 12,
    fontColor: '#ffffff',
    fontWeight: 600,
    padding: '8px 16px',
    minWidth: 140,
    minHeight: 50,
    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.3)'
  },
  input: {
    backgroundColor: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 6,
    fontSize: 12,
    fontColor: '#ffffff',
    fontWeight: 600,
    padding: '8px 16px',
    minWidth: 140,
    minHeight: 50,
    boxShadow: '0 4px 12px rgba(6, 182, 212, 0.3)'
  },
  validation: {
    backgroundColor: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 10,
    fontSize: 12,
    fontColor: '#ffffff',
    fontWeight: 600,
    padding: '8px 16px',
    minWidth: 140,
    minHeight: 50,
    boxShadow: '0 4px 12px rgba(236, 72, 153, 0.3)'
  }
};
```

## 4. 数据转换器设计

### 4.1 数据转换逻辑

```typescript
class FlowDataConverter {
  /**
   * 将现有数据格式转换为React Flow格式
   */
  static toReactFlow(nodes: FlowNode[], connections: FlowConnection[]): FlowData {
    const reactFlowNodes: ReactFlowNode[] = nodes.map((node, index) => ({
      id: node.id,
      type: node.type,
      position: { 
        x: node.x || index * 200, 
        y: node.y || Math.floor(index / 3) * 100 
      },
      data: {
        label: node.label,
        description: node.description,
        style: this.getNodeCustomStyle(node.type)
      },
      style: this.getReactFlowNodeStyle(node.type),
      draggable: true,
      selectable: true,
      deletable: true
    }));

    const reactFlowEdges: ReactFlowEdge[] = connections.map((conn, index) => ({
      id: conn.id || `${conn.from}-${conn.to}-${index}`,
      source: conn.from,
      target: conn.to,
      type: conn.type || 'default',
      label: conn.label,
      style: {
        stroke: '#ffffff',
        strokeWidth: 2,
        strokeDasharray: conn.dashed ? '5,5' : undefined
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#ffffff'
      },
      animated: conn.animated || false,
      deletable: true
    }));

    return {
      nodes: reactFlowNodes,
      edges: reactFlowEdges,
      metadata: {
        version: '1.0.0',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    };
  }

  /**
   * 将React Flow格式转换回原有数据格式
   */
  static fromReactFlow(flowData: FlowData): { nodes: FlowNode[], connections: FlowConnection[] } {
    const nodes: FlowNode[] = flowData.nodes.map(node => ({
      id: node.id,
      label: node.data.label,
      description: node.data.description,
      x: node.position.x,
      y: node.position.y,
      type: node.type as FlowNode['type']
    }));

    const connections: FlowConnection[] = flowData.edges.map(edge => ({
      id: edge.id,
      from: edge.source,
      to: edge.target,
      label: edge.label,
      type: edge.type,
      dashed: edge.style?.strokeDasharray ? true : false,
      animated: edge.animated || false
    }));

    return { nodes, connections };
  }

  /**
   * 获取默认流程图数据
   */
  static getDefaultData(): FlowData {
    const defaultNodes: FlowNode[] = [
      { id: '1', label: '开始', x: 100, y: 50, type: 'start' },
      { id: '2', label: '需求识别', x: 100, y: 150, type: 'process' },
      { id: '3', label: '供应商评估', x: 100, y: 250, type: 'decision' },
      { id: '4', label: '采购执行', x: 100, y: 350, type: 'process' },
      { id: '5', label: '结束', x: 100, y: 450, type: 'end' }
    ];

    const defaultConnections: FlowConnection[] = [
      { from: '1', to: '2', label: '' },
      { from: '2', to: '3', label: '' },
      { from: '3', to: '4', label: '通过' },
      { from: '4', to: '5', label: '' }
    ];

    return this.toReactFlow(defaultNodes, defaultConnections);
  }

  /**
   * 获取节点自定义样式
   */
  private static getNodeCustomStyle(type: string) {
    return NODE_STYLES[type] || NODE_STYLES.process;
  }

  /**
   * 获取React Flow节点样式
   */
  private static getReactFlowNodeStyle(type: string): React.CSSProperties {
    const config = NODE_STYLES[type] || NODE_STYLES.process;
    return {
      background: config.backgroundColor,
      border: `${config.borderWidth}px solid ${config.borderColor}`,
      borderRadius: `${config.borderRadius}px`,
      color: config.fontColor,
      fontSize: `${config.fontSize}px`,
      fontWeight: config.fontWeight,
      padding: config.padding,
      minWidth: `${config.minWidth}px`,
      minHeight: `${config.minHeight}px`,
      boxShadow: config.boxShadow,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      cursor: 'pointer',
      transition: 'all 0.2s ease-in-out'
    };
  }
}
```

## 5. 事件处理设计

### 5.1 节点事件处理

```typescript
class NodeEventHandler {
  /**
   * 处理节点双击编辑
   */
  static handleNodeDoubleClick = (event: React.MouseEvent, node: Node) => {
    event.stopPropagation();
    // 触发节点编辑模式
    const editEvent = new CustomEvent('node-edit', {
      detail: { nodeId: node.id, node }
    });
    window.dispatchEvent(editEvent);
  };

  /**
   * 处理节点右键菜单
   */
  static handleNodeContextMenu = (event: React.MouseEvent, node: Node) => {
    event.preventDefault();
    event.stopPropagation();
    
    const contextMenuEvent = new CustomEvent('node-context-menu', {
      detail: {
        nodeId: node.id,
        node,
        position: { x: event.clientX, y: event.clientY }
      }
    });
    window.dispatchEvent(contextMenuEvent);
  };

  /**
   * 处理节点拖拽结束
   */
  static handleNodeDragStop = (event: React.MouseEvent, node: Node) => {
    const dragEndEvent = new CustomEvent('node-drag-end', {
      detail: { nodeId: node.id, node, position: node.position }
    });
    window.dispatchEvent(dragEndEvent);
  };
}
```

### 5.2 连接线事件处理

```typescript
class EdgeEventHandler {
  /**
   * 处理连接线双击编辑
   */
  static handleEdgeDoubleClick = (event: React.MouseEvent, edge: Edge) => {
    event.stopPropagation();
    const editEvent = new CustomEvent('edge-edit', {
      detail: { edgeId: edge.id, edge }
    });
    window.dispatchEvent(editEvent);
  };

  /**
   * 处理连接线右键菜单
   */
  static handleEdgeContextMenu = (event: React.MouseEvent, edge: Edge) => {
    event.preventDefault();
    event.stopPropagation();
    
    const contextMenuEvent = new CustomEvent('edge-context-menu', {
      detail: {
        edgeId: edge.id,
        edge,
        position: { x: event.clientX, y: event.clientY }
      }
    });
    window.dispatchEvent(contextMenuEvent);
  };

  /**
   * 验证连接是否有效
   */
  static isValidConnection = (connection: Connection): boolean => {
    // 防止自连接
    if (connection.source === connection.target) {
      return false;
    }
    
    // 防止重复连接
    // 这里需要访问当前的edges状态，实际实现时需要通过context或props传入
    return true;
  };
}
```

## 6. 性能优化策略

### 6.1 组件优化

```typescript
// 使用React.memo优化节点组件
const CustomNode = React.memo<NodeProps>(({ data, selected }) => {
  const nodeStyle = useMemo(() => 
    StyleManager.getNodeStyle(data.type), 
    [data.type]
  );
  
  return (
    <div 
      className={`custom-node ${selected ? 'selected' : ''}`}
      style={nodeStyle}
    >
      {data.label}
    </div>
  );
});

// 使用useCallback优化事件处理
const EditableFlowView = ({ data, onChange }) => {
  const onNodesChange = useCallback((changes: NodeChange[]) => {
    // 批量处理节点变更
    const updatedNodes = applyNodeChanges(changes, data.nodes);
    onChange({ ...data, nodes: updatedNodes });
  }, [data, onChange]);
  
  const onEdgesChange = useCallback((changes: EdgeChange[]) => {
    // 批量处理连接线变更
    const updatedEdges = applyEdgeChanges(changes, data.edges);
    onChange({ ...data, edges: updatedEdges });
  }, [data, onChange]);
  
  // ...
};
```

### 6.2 数据优化

```typescript
// 使用虚拟化处理大量节点
const VirtualizedFlowView = ({ data }) => {
  const visibleNodes = useMemo(() => {
    // 根据视口计算可见节点
    return data.nodes.filter(node => isNodeVisible(node, viewport));
  }, [data.nodes, viewport]);
  
  return (
    <ReactFlow
      nodes={visibleNodes}
      // ...
    />
  );
};

// 防抖处理数据变更
const useDebounceDataChange = (onChange: (data: FlowData) => void, delay = 300) => {
  const debouncedOnChange = useMemo(
    () => debounce(onChange, delay),
    [onChange, delay]
  );
  
  return debouncedOnChange;
};
```

## 7. 接口契约定义

### 7.1 组件接口

```typescript
// 主组件接口
interface IProcurementFlowChart {
  // 属性
  editable: boolean;
  initialData: FlowData;
  height: string | number;
  showToolbar: boolean;
  
  // 事件
  onDataChange: (data: FlowData) => void;
  onModeChange: (mode: 'view' | 'edit') => void;
  onFullscreen: (isFullscreen: boolean) => void;
  
  // 方法
  exportData: () => FlowData;
  importData: (data: FlowData) => void;
  resetToDefault: () => void;
  validateData: () => boolean;
}

// 数据管理器接口
interface IFlowDataManager {
  // 数据操作
  getData: () => FlowData;
  setData: (data: FlowData) => void;
  updateNode: (nodeId: string, updates: Partial<ReactFlowNode>) => void;
  updateEdge: (edgeId: string, updates: Partial<ReactFlowEdge>) => void;
  addNode: (node: ReactFlowNode) => void;
  removeNode: (nodeId: string) => void;
  addEdge: (edge: ReactFlowEdge) => void;
  removeEdge: (edgeId: string) => void;
  
  // 数据验证
  validateData: (data: FlowData) => ValidationResult;
  
  // 数据转换
  exportToFormat: (format: 'json' | 'xml' | 'svg') => string;
  importFromFormat: (data: string, format: 'json' | 'xml') => FlowData;
}
```

### 7.2 事件接口

```typescript
// 事件类型定义
type FlowChartEvent = 
  | 'node-select'
  | 'node-deselect'
  | 'node-edit'
  | 'node-delete'
  | 'edge-select'
  | 'edge-deselect'
  | 'edge-edit'
  | 'edge-delete'
  | 'data-change'
  | 'mode-change';

// 事件处理器接口
interface IEventHandler {
  addEventListener: (event: FlowChartEvent, handler: Function) => void;
  removeEventListener: (event: FlowChartEvent, handler: Function) => void;
  dispatchEvent: (event: FlowChartEvent, data: any) => void;
}
```

## 8. 异常处理策略

### 8.1 数据异常处理

```typescript
class FlowDataValidator {
  /**
   * 验证流程图数据完整性
   */
  static validateFlowData(data: FlowData): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];
    
    // 验证节点
    if (!data.nodes || data.nodes.length === 0) {
      errors.push('流程图必须包含至少一个节点');
    }
    
    data.nodes?.forEach((node, index) => {
      if (!node.id) {
        errors.push(`节点 ${index} 缺少ID`);
      }
      if (!node.data?.label) {
        warnings.push(`节点 ${node.id} 缺少标签`);
      }
    });
    
    // 验证连接线
    data.edges?.forEach((edge, index) => {
      if (!edge.source || !edge.target) {
        errors.push(`连接线 ${index} 缺少源节点或目标节点`);
      }
      
      const sourceExists = data.nodes.some(node => node.id === edge.source);
      const targetExists = data.nodes.some(node => node.id === edge.target);
      
      if (!sourceExists) {
        errors.push(`连接线 ${edge.id} 的源节点 ${edge.source} 不存在`);
      }
      if (!targetExists) {
        errors.push(`连接线 ${edge.id} 的目标节点 ${edge.target} 不存在`);
      }
    });
    
    return {
      isValid: errors.length === 0,
      errors,
      warnings
    };
  }
}

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}
```

### 8.2 错误边界处理

```typescript
class FlowChartErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error?: Error }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('FlowChart Error:', error, errorInfo);
    // 可以在这里上报错误到监控系统
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flowchart-error">
          <h3>流程图渲染出错</h3>
          <p>请刷新页面重试，或联系技术支持。</p>
          <details>
            <summary>错误详情</summary>
            <pre>{this.state.error?.stack}</pre>
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}
```

## 9. 总结

本架构设计提供了一个完整的、可扩展的流程图编辑解决方案，主要特点包括：

1. **模块化设计**: 清晰的分层架构，便于维护和扩展
2. **数据驱动**: 完整的数据模型和转换机制
3. **用户体验**: 直观的编辑界面和流畅的交互
4. **性能优化**: 多种优化策略确保良好性能
5. **错误处理**: 完善的异常处理和数据验证
6. **可扩展性**: 预留扩展接口，支持未来功能增强

通过这个架构，我们可以在保持现有视觉风格的基础上，为用户提供强大的流程图编辑功能。