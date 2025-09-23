import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Maximize2, Minimize2, RotateCcw,
  Target, Calendar, ShoppingCart, Users, Settings, Package,
  CheckCircle, Truck, Shield, BarChart3, Network, Monitor
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSupplyChainStore } from '@/store/supplyChainStore';

interface Node {
  id: string;
  name: string;
  category: string;
  x: number;
  y: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
}

interface Link {
  source: string;
  target: string;
  type: string;
  strength: number;
}

const KnowledgeMap: React.FC = () => {
  const { modules, relationships, categories } = useSupplyChainStore();
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [nodes, setNodes] = useState<Node[]>([]);
  const [links, setLinks] = useState<Link[]>([]);

  // 图标映射 - 根据供应链知识框架12个主题设计
  const iconMap = {
    strategy: Target,           // 战略管理 - 目标图标
    planning: Calendar,         // 计划管理 - 日历图标
    procurement: ShoppingCart,  // 采购管理 - 购物车图标
    supplier: Users,           // 供应商管理 - 用户群组图标
    production: Settings,       // 生产管理 - 设置齿轮图标
    inventory: Package,        // 库存管理 - 包裹图标
    quality: CheckCircle,      // 质量管理 - 检查圆圈图标
    logistics: Truck,          // 物流配送 - 卡车图标
    risk: Shield,              // 风险管理 - 盾牌图标
    performance: BarChart3,    // 绩效指标体系 - 柱状图图标
    organization: Network,     // 组织架构与流程 - 网络图标
    digital: Monitor          // 数字化平台 - 显示器图标
  };

  // 分类颜色映射 - 根据供应链知识框架12个主题设计
  const categoryColors = {
    strategy: '#8B5CF6',      // 战略管理 - 紫色系，代表高层决策
    planning: '#3B82F6',      // 计划管理 - 蓝色系，代表规划与预测
    procurement: '#10B981',   // 采购管理 - 绿色系，代表成长与获取
    supplier: '#F59E0B',     // 供应商管理 - 橙色系，代表合作伙伴
    production: '#EF4444',   // 生产管理 - 红色系，代表制造与执行
    inventory: '#06B6D4',    // 库存管理 - 青色系，代表流动与存储
    quality: '#84CC16',      // 质量管理 - lime绿，代表标准与控制
    logistics: '#F97316',    // 物流配送 - 深橙色，代表运输与配送
    risk: '#DC2626',         // 风险管理 - 深红色，代表警示与防范
    performance: '#EC4899',  // 绩效指标体系 - 粉色系，代表评估与优化
    organization: '#6366F1', // 组织架构与流程 - 靛蓝色，代表结构与协调
    digital: '#14B8A6'      // 数字化平台 - 青绿色，代表技术与创新
  };

  // 关系类型颜色映射
  const relationshipColors = {
    dependency: '#8B5CF6',    // 紫色
    influence: '#06B6D4',     // 青色
    collaboration: '#84CC16', // 绿色
    sequence: '#F97316',      // 橙色
    'cross-category': '#EC4899' // 粉色
  };

  // 检测文字标签碰撞的函数
  const detectLabelCollision = (nodes: Node[], currentNode: Node, labelY: number) => {
    const labelHeight = 20; // 文字标签高度
    const labelWidth = Math.max(60, currentNode.name.length * 8); // 根据文字长度估算宽度
    
    return nodes.some(otherNode => {
      if (otherNode.id === currentNode.id) return false;
      
      const otherLabelY = otherNode.y + 35;
      const otherLabelWidth = Math.max(60, otherNode.name.length * 8);
      
      // 检查水平和垂直重叠
      const horizontalOverlap = Math.abs(currentNode.x - otherNode.x) < (labelWidth + otherLabelWidth) / 2 + 10;
      const verticalOverlap = Math.abs(labelY - otherLabelY) < labelHeight + 5;
      
      return horizontalOverlap && verticalOverlap;
    });
  };

  // 计算最佳标签位置 - 始终基于所有节点计算，确保位置稳定
  const calculateLabelPosition = (allNodes: Node[], currentNode: Node) => {
    const positions = [
      { x: currentNode.x, y: currentNode.y + 35, anchor: 'middle' }, // 下方
      { x: currentNode.x, y: currentNode.y - 25, anchor: 'middle' }, // 上方
      { x: currentNode.x + 30, y: currentNode.y + 5, anchor: 'start' }, // 右侧
      { x: currentNode.x - 30, y: currentNode.y + 5, anchor: 'end' }   // 左侧
    ];
    
    // 使用所有节点进行碰撞检测，而不是过滤后的节点
    for (const pos of positions) {
      if (!detectLabelCollision(allNodes, currentNode, pos.y)) {
        return pos;
      }
    }
    
    // 如果都碰撞，返回默认位置但增加偏移
    return { 
      x: currentNode.x + (Math.random() - 0.5) * 40, 
      y: currentNode.y + 35 + (Math.random() - 0.5) * 20, 
      anchor: 'middle' 
    };
  };

  // 初始化节点和连接
  useEffect(() => {
    if (modules.length === 0 || relationships.length === 0) return;

    // 创建节点
    const nodeMap = new Map<string, Node>();
    const categoryPositions = {
      procurement: { centerX: 150, centerY: 120 },
      logistics: { centerX: 650, centerY: 120 },
      inventory: { centerX: 150, centerY: 480 },
      risk: { centerX: 650, centerY: 480 }
    };

    modules.forEach((module, index) => {
      const categoryPos = categoryPositions[module.categoryId as keyof typeof categoryPositions] || { centerX: 400, centerY: 300 };
      const categoryModules = modules.filter(m => m.categoryId === module.categoryId);
      const moduleIndex = categoryModules.indexOf(module);
      const angle = (moduleIndex * 2 * Math.PI) / Math.max(3, categoryModules.length);
      const radius = Math.max(100, categoryModules.length * 15); // 动态调整半径，避免节点过于密集

      // 添加随机偏移避免完全重叠
      const randomOffset = {
        x: (Math.random() - 0.5) * 20,
        y: (Math.random() - 0.5) * 20
      };

      nodeMap.set(module.id, {
        id: module.id,
        name: module.name,
        category: module.categoryId,
        x: categoryPos.centerX + Math.cos(angle) * radius + randomOffset.x,
        y: categoryPos.centerY + Math.sin(angle) * radius + randomOffset.y
      });
    });

    // 应用力导向布局优化，避免节点重叠
    const nodeArray = Array.from(nodeMap.values());
    const minDistance = 80; // 最小节点间距
    
    // 简单的排斥力算法
    for (let i = 0; i < 50; i++) { // 迭代50次
      nodeArray.forEach((node, index) => {
        let forceX = 0;
        let forceY = 0;
        
        nodeArray.forEach((otherNode, otherIndex) => {
          if (index === otherIndex) return;
          
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < minDistance && distance > 0) {
            const force = (minDistance - distance) / distance * 0.1;
            forceX += dx * force;
            forceY += dy * force;
          }
        });
        
        // 应用力并限制在画布范围内
        node.x = Math.max(50, Math.min(750, node.x + forceX));
        node.y = Math.max(50, Math.min(550, node.y + forceY));
      });
    }

    // 创建连接 - 连接所有有效的关系
    const linkArray: Link[] = relationships
      .filter(rel => {
        const sourceNode = nodeMap.get(rel.sourceId);
        const targetNode = nodeMap.get(rel.targetId);
        // 只要源节点和目标节点都存在就创建连接
        return sourceNode && targetNode;
      })
      .map(rel => ({
        source: rel.sourceId,
        target: rel.targetId,
        type: rel.type,
        strength: rel.strength >= 0.8 ? 3 : rel.strength >= 0.5 ? 2 : 1
      }));

    setNodes(nodeArray);
    setLinks(linkArray);
  }, [modules, relationships]);

  // 过滤节点
  const filteredNodes = nodes.filter(node => {
    const matchesCategory = filterCategory === 'all' || node.category === filterCategory;
    return matchesCategory;
  });

  // 过滤连接（只显示过滤后节点之间的连接）
  const filteredLinks = links.filter(link => {
    const sourceExists = filteredNodes.some(node => node.id === link.source);
    const targetExists = filteredNodes.some(node => node.id === link.target);
    return sourceExists && targetExists;
  });



  // 获取与选中节点相关的节点ID（同主题内的所有节点）
  const getRelatedNodeIds = (nodeId: string | null): Set<string> => {
    if (!nodeId) return new Set();
    
    const selectedNodeData = filteredNodes.find(n => n.id === nodeId);
    if (!selectedNodeData) return new Set([nodeId]);
    
    const relatedIds = new Set<string>();
    
    // 获取同主题下的所有节点
    filteredNodes.forEach(node => {
      if (node.category === selectedNodeData.category) {
        relatedIds.add(node.id);
      }
    });
    
    return relatedIds;
  };

  // 根据节点主题获取连接线渐变ID
  const getConnectionGradient = (sourceNode: Node, targetNode: Node): string => {
    const gradientMap: { [key: string]: string } = {
      strategy: 'strategyGradient',
      planning: 'planningGradient', 
      procurement: 'procurementGradient',
      supplier: 'supplierGradient',
      production: 'productionGradient',
      inventory: 'inventoryGradient',
      quality: 'qualityGradient',
      logistics: 'logisticsGradient',
      risk: 'riskGradient',
      performance: 'performanceGradient',
      organization: 'organizationGradient',
      digital: 'digitalGradient'
    };
    
    // 如果两个节点属于同一主题，使用该主题的渐变
    if (sourceNode.category === targetNode.category) {
      return gradientMap[sourceNode.category] || 'connectionGradient';
    }
    
    // 如果节点属于不同主题，使用默认渐变
    return 'connectionGradient';
  };

  const relatedNodeIds = getRelatedNodeIds(selectedNode);

  // 处理节点点击
  const handleNodeClick = (nodeId: string) => {
    setSelectedNode(selectedNode === nodeId ? null : nodeId);
  };

  // 重置视图
  const resetView = () => {
    setFilterCategory('all');
    setSelectedNode(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto px-4 py-6 sm:py-8">
        {/* 导航栏 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 space-y-4 sm:space-y-0"
        >
          <div className="flex items-center space-x-3 sm:space-x-4">
            <Link
              to="/supply-chain"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm sm:text-base">返回</span>
            </Link>
            <div className="h-6 w-px bg-gray-600"></div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">知识地图</h1>
              <p className="text-gray-300 mt-1 text-sm sm:text-base">可视化探索供应链知识模块间的关联关系</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto">
            <button
              onClick={resetView}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-700/50 hover:bg-gray-600/50 text-white rounded-lg transition-colors duration-200 text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">重置</span>
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="flex items-center space-x-2 px-3 py-2 bg-gray-700/50 hover:bg-gray-600/50 text-white rounded-lg transition-colors duration-200 text-sm"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
              <span className="hidden sm:inline">{isFullscreen ? '退出全屏' : '全屏'}</span>
            </button>
          </div>
        </motion.div>

        {/* 分类筛选 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 sm:p-6"
        >
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {/* 所有分类按钮 */}
            <button
              onClick={() => setFilterCategory('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filterCategory === 'all'
                  ? 'bg-blue-500/80 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 hover:text-white'
              }`}
            >
              所有分类
            </button>
            
            {/* 各主题分类按钮 */}
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setFilterCategory(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  filterCategory === category.id
                    ? `bg-${category.color}-500/80 text-white shadow-lg shadow-${category.color}-500/25`
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50 hover:text-white'
                }`}
                style={{
                  backgroundColor: filterCategory === category.id ? categoryColors[category.id] : undefined,
                  boxShadow: filterCategory === category.id ? `0 4px 14px 0 ${categoryColors[category.id]}40` : undefined
                }}
              >
                {category.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 知识地图 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl overflow-hidden"
        >
          <svg
            ref={svgRef}
            width="100%"
            height={isFullscreen ? "calc(100vh - 200px)" : window.innerWidth < 768 ? "400" : "600"}
            viewBox="0 0 800 600"
            className="w-full"
          >
            {/* 定义渐变效果 - 为每个主题创建专属渐变 */}
            <defs>
              {/* 战略管理渐变 */}
              <linearGradient id="strategyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.8)" />
                <stop offset="100%" stopColor="rgba(139, 92, 246, 0.4)" />
              </linearGradient>
              {/* 计划管理渐变 */}
              <linearGradient id="planningGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.8)" />
                <stop offset="100%" stopColor="rgba(59, 130, 246, 0.4)" />
              </linearGradient>
              {/* 采购管理渐变 */}
              <linearGradient id="procurementGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(16, 185, 129, 0.8)" />
                <stop offset="100%" stopColor="rgba(16, 185, 129, 0.4)" />
              </linearGradient>
              {/* 供应商管理渐变 */}
              <linearGradient id="supplierGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(245, 158, 11, 0.8)" />
                <stop offset="100%" stopColor="rgba(245, 158, 11, 0.4)" />
              </linearGradient>
              {/* 生产管理渐变 */}
              <linearGradient id="productionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(239, 68, 68, 0.8)" />
                <stop offset="100%" stopColor="rgba(239, 68, 68, 0.4)" />
              </linearGradient>
              {/* 库存管理渐变 */}
              <linearGradient id="inventoryGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(6, 182, 212, 0.8)" />
                <stop offset="100%" stopColor="rgba(6, 182, 212, 0.4)" />
              </linearGradient>
              {/* 质量管理渐变 */}
              <linearGradient id="qualityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(132, 204, 22, 0.8)" />
                <stop offset="100%" stopColor="rgba(132, 204, 22, 0.4)" />
              </linearGradient>
              {/* 物流配送渐变 */}
              <linearGradient id="logisticsGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(249, 115, 22, 0.8)" />
                <stop offset="100%" stopColor="rgba(249, 115, 22, 0.4)" />
              </linearGradient>
              {/* 风险管理渐变 */}
              <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(220, 38, 38, 0.8)" />
                <stop offset="100%" stopColor="rgba(220, 38, 38, 0.4)" />
              </linearGradient>
              {/* 绩效指标体系渐变 */}
              <linearGradient id="performanceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(236, 72, 153, 0.8)" />
                <stop offset="100%" stopColor="rgba(236, 72, 153, 0.4)" />
              </linearGradient>
              {/* 组织架构与流程渐变 */}
              <linearGradient id="organizationGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(99, 102, 241, 0.8)" />
                <stop offset="100%" stopColor="rgba(99, 102, 241, 0.4)" />
              </linearGradient>
              {/* 数字化平台渐变 */}
              <linearGradient id="digitalGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(20, 184, 166, 0.8)" />
                <stop offset="100%" stopColor="rgba(20, 184, 166, 0.4)" />
              </linearGradient>
              {/* 默认连接渐变 */}
              <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(139, 92, 246, 0.8)" />
                <stop offset="50%" stopColor="rgba(59, 130, 246, 0.6)" />
                <stop offset="100%" stopColor="rgba(16, 185, 129, 0.8)" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/> 
                </feMerge>
              </filter>
            </defs>
            
            {/* 连接线 */}
            {filteredLinks.map((link, index) => {
              const sourceNode = filteredNodes.find(n => n.id === link.source);
              const targetNode = filteredNodes.find(n => n.id === link.target);
              
              if (!sourceNode || !targetNode) return null;
              
              // 判断连接线是否与选中节点相关（同主题内的连接线）
              const isRelated = selectedNode ? 
                (relatedNodeIds.has(link.source) && relatedNodeIds.has(link.target)) : true;
              
              // 高亮显示：选中节点所在主题的所有连接线
              const isHighlighted = selectedNode && isRelated;
              
              // 获取连接线渐变
              const gradientId = getConnectionGradient(sourceNode, targetNode);
              
              // 计算曲线路径以增强有机连接感
              const dx = targetNode.x - sourceNode.x;
              const dy = targetNode.y - sourceNode.y;
              const distance = Math.sqrt(dx * dx + dy * dy);
              const curvature = Math.min(distance * 0.2, 50); // 控制曲线弯曲程度
              
              const midX = (sourceNode.x + targetNode.x) / 2;
              const midY = (sourceNode.y + targetNode.y) / 2;
              
              // 计算垂直于连线的偏移方向
              const offsetX = -dy / distance * curvature;
              const offsetY = dx / distance * curvature;
              
              const controlX = midX + offsetX;
              const controlY = midY + offsetY;
              
              const pathData = `M ${sourceNode.x} ${sourceNode.y} Q ${controlX} ${controlY} ${targetNode.x} ${targetNode.y}`;
              
              // 根据选中状态和主题关联性设置样式
              let strokeColor, strokeWidth, opacity;
              
              if (isHighlighted) {
                // 同主题内的连接线高亮显示
                strokeColor = `url(#${gradientId})`;
                strokeWidth = 3;
                opacity = 0.9;
              } else if (selectedNode && !isRelated) {
                // 其他主题的连接线大幅弱化
                strokeColor = "rgba(107, 114, 128, 0.15)";
                strokeWidth = 1;
                opacity = 0.15;
              } else {
                // 未选中任何节点时的默认状态
                strokeColor = `url(#${gradientId})`;
                strokeWidth = 1.5;
                opacity = 0.4;
              }
              
              return (
                <path
                  key={index}
                  d={pathData}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeOpacity={opacity}
                  fill="none"
                  filter={isHighlighted ? "url(#glow)" : "none"}
                  className={`transition-all duration-500 ${isHighlighted ? 'animate-pulse' : ''}`}
                  style={{
                    filter: isHighlighted ? 'drop-shadow(0 0 4px rgba(139, 92, 246, 0.5))' : 'none'
                  }}
                />
              );
            })}
            
            {/* 节点 */}
            {filteredNodes.map((node) => {
              const isSelected = selectedNode === node.id;
              const category = categories.find(c => c.id === node.category);
              const nodeColor = categoryColors[node.category as keyof typeof categoryColors] || '#6B7280';
              const IconComponent = iconMap[node.category as keyof typeof iconMap];
              const isRelated = selectedNode ? relatedNodeIds.has(node.id) : true;
              const isHighlighted = isSelected || (selectedNode && isRelated);
              
              // 计算节点的显示状态：选中节点最高亮，同主题节点保持正常，其他主题节点弱化
              const getNodeOpacity = () => {
                if (!selectedNode) return 1; // 未选中任何节点时，所有节点正常显示
                if (isSelected) return 1; // 选中节点保持完全不透明
                if (isRelated) return 0.8; // 同主题节点稍微降低透明度但保持可见
                return 0.2; // 其他主题节点大幅降低透明度
              };
              
              const nodeOpacity = getNodeOpacity();
              
              // 计算标签的最佳位置 - 使用所有节点确保位置稳定
              const labelPos = calculateLabelPosition(nodes, node);
              const displayName = node.name.length > 10 ? `${node.name.slice(0, 10)}...` : node.name;
              
              return (
                <g key={node.id} className="transition-all duration-500" style={{opacity: nodeOpacity}}>
                  {/* 选中节点的光环效果 */}
                  {isSelected && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={35}
                      fill="none"
                      stroke="rgba(59, 130, 246, 0.3)"
                      strokeWidth={2}
                      className="animate-ping"
                    />
                  )}
                  
                  {/* 节点圆圈 */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 28 : isHighlighted ? 24 : 20}
                    fill={nodeColor}
                    stroke={isSelected ? '#3B82F6' : isHighlighted ? '#10B981' : 'transparent'}
                    strokeWidth={isSelected ? 4 : isHighlighted ? 3 : 0}
                    className="cursor-pointer transition-all duration-300 hover:r-24"
                    onClick={() => handleNodeClick(node.id)}
                    filter={isHighlighted ? "url(#glow)" : "none"}
                    opacity={1}
                    style={{
                      transform: isSelected ? 'scale(1.2)' : 'scale(1)',
                      transformOrigin: `${node.x}px ${node.y}px`,
                      transition: 'all 0.3s ease-in-out'
                    }}
                  />
                  
                  {/* 节点图标 */}
                  {IconComponent && (
                    <foreignObject
                      x={node.x - (isSelected ? 10 : 8)}
                      y={node.y - (isSelected ? 10 : 8)}
                      width={isSelected ? "20" : "16"}
                      height={isSelected ? "20" : "16"}
                      className="pointer-events-none transition-all duration-300"
                      opacity={1}
                      style={{
                        transform: isSelected ? 'scale(1.2)' : 'scale(1)',
                        transformOrigin: `${node.x}px ${node.y}px`,
                        transition: 'all 0.3s ease-in-out'
                      }}
                    >
                      <IconComponent 
                        className={`${isSelected ? 'w-5 h-5' : 'w-4 h-4'} text-white transition-all duration-300 ${
                          isHighlighted ? 'filter brightness-110' : ''
                        }`}
                        style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))' }}
                      />
                    </foreignObject>
                  )}
                  
                  {/* 文字标签背景 */}
                  <rect
                    x={labelPos.x - (displayName.length * 4 + 8)}
                    y={labelPos.y - 12}
                    width={displayName.length * 8 + 16}
                    height={16}
                    fill={isHighlighted ? "rgba(0, 0, 0, 0.8)" : "rgba(0, 0, 0, 0.7)"}
                    rx="8"
                    ry="8"
                    className="pointer-events-none transition-all duration-300"
                  />
                  
                  {/* 节点标签 */}
                  <text
                    x={labelPos.x}
                    y={labelPos.y - 2}
                    textAnchor={labelPos.anchor as any}
                    className={`fill-white text-xs font-medium pointer-events-none transition-all duration-300 ${
                      isSelected ? 'font-bold' : isHighlighted ? 'font-semibold' : ''
                    }`}
                    opacity={1}
                    style={{ 
                      textShadow: isSelected ? '2px 2px 4px rgba(0,0,0,0.3)' : '0 1px 2px rgba(0,0,0,0.8)',
                      filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.5))',
                      transform: isSelected ? 'scale(1.1)' : 'scale(1)',
                      transformOrigin: `${labelPos.x}px ${labelPos.y}px`,
                      transition: 'all 0.3s ease-in-out'
                    }}
                  >
                    {displayName}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* 选中节点信息 */}
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mt-6 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6"
          >
            {(() => {
              const module = modules.find(m => m.id === selectedNode);
              if (!module) return null;
              
              return (
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{module.name}</h3>
                  <p className="text-gray-300 mb-4">{module.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                        {module.difficulty}
                      </span>
                      <span className="text-gray-400 text-sm">
                        预计时间: {module.estimatedTime}
                      </span>
                    </div>
                    
                    <Link
                      to={`/supply-chain/module/${module.id}`}
                      className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors duration-200"
                    >
                      查看详情
                    </Link>
                  </div>
                </div>
              );
            })()}
          </motion.div>
        )}

        {/* 图例 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 bg-gray-800/30 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 sm:p-6"
        >
          <h3 className="text-sm font-semibold text-white mb-3">主题分类图例</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#8B5CF6'}}></div>
              <span className="text-gray-300">战略管理</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#3B82F6'}}></div>
              <span className="text-gray-300">计划管理</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#10B981'}}></div>
              <span className="text-gray-300">采购管理</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#F59E0B'}}></div>
              <span className="text-gray-300">供应商管理</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#EF4444'}}></div>
              <span className="text-gray-300">生产管理</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#06B6D4'}}></div>
              <span className="text-gray-300">库存管理</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#84CC16'}}></div>
              <span className="text-gray-300">质量管理</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#F97316'}}></div>
              <span className="text-gray-300">物流配送</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#DC2626'}}></div>
              <span className="text-gray-300">风险管理</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#EC4899'}}></div>
              <span className="text-gray-300">绩效指标体系</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#6366F1'}}></div>
              <span className="text-gray-300">组织架构与流程</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: '#14B8A6'}}></div>
              <span className="text-gray-300">数字化平台</span>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-600/50">
            <div className="text-xs text-gray-400">
              <div className="flex items-center space-x-2 mb-1">
                <div className="w-2 h-0.5 bg-gradient-to-r from-purple-500 to-purple-300"></div>
                <span>主题内连接</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-0.5 bg-gradient-to-r from-blue-500 to-green-500"></div>
                <span>跨主题连接</span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default KnowledgeMap;