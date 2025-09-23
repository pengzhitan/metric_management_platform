import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface DomainVisualProps {
  domainId: string;
  isHovered: boolean;
  className?: string;
}

const DomainVisual: React.FC<DomainVisualProps> = ({ domainId, isHovered, className = '' }) => {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // 生成随机粒子位置
    const newParticles = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);
  }, []);

  const renderRDVisual = () => (
    <div className={`relative w-20 h-20 ${className}`}>
      {/* 主电路板背景 */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 rounded-xl shadow-2xl"
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? 5 : 0,
        }}
        transition={{ duration: 0.4 }}
      >
        {/* 电路线条 */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 80 80">
          <motion.path
            d="M10 20 L30 20 L30 40 L50 40 L50 60 L70 60"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.7 }}
            transition={{ duration: 1 }}
          />
          <motion.path
            d="M20 10 L20 30 L40 30 L40 50 L60 50 L60 70"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1.5"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.5 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          />
        </svg>
        
        {/* 芯片元素 */}
        <motion.div
          className="absolute top-3 left-3 w-4 h-4 bg-white/20 rounded border border-white/40"
          animate={{
            scale: isHovered ? 1.2 : 1,
            opacity: isHovered ? 1 : 0.8,
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute bottom-3 right-3 w-3 h-3 bg-white/30 rounded-full"
          animate={{
            scale: isHovered ? 1.3 : 1,
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      
      {/* 发光效果 */}
      <motion.div
        className="absolute inset-0 bg-blue-400/30 rounded-xl blur-md"
        animate={{
          opacity: isHovered ? 0.8 : 0.3,
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );

  const renderManufacturingVisual = () => (
    <div className={`relative w-20 h-20 ${className}`}>
      {/* 工厂背景 */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-green-400 via-green-500 to-green-600 rounded-xl shadow-2xl"
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? -3 : 0,
        }}
        transition={{ duration: 0.4 }}
      >
        {/* 齿轮动画 */}
        <motion.div
          className="absolute top-2 left-2 w-8 h-8 border-4 border-white/60 rounded-full"
          animate={{
            rotate: isHovered ? 360 : 0,
          }}
          transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
        >
          <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-white/80 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute top-0 left-1/2 w-1 h-2 bg-white/60 transform -translate-x-1/2" />
          <div className="absolute bottom-0 left-1/2 w-1 h-2 bg-white/60 transform -translate-x-1/2" />
          <div className="absolute left-0 top-1/2 w-2 h-1 bg-white/60 transform -translate-y-1/2" />
          <div className="absolute right-0 top-1/2 w-2 h-1 bg-white/60 transform -translate-y-1/2" />
        </motion.div>
        
        {/* 小齿轮 */}
        <motion.div
          className="absolute bottom-2 right-2 w-6 h-6 border-3 border-white/40 rounded-full"
          animate={{
            rotate: isHovered ? -360 : 0,
          }}
          transition={{ duration: 1.5, ease: "linear", repeat: isHovered ? Infinity : 0 }}
        >
          <div className="absolute top-1/2 left-1/2 w-1 h-1 bg-white/60 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
        </motion.div>
        
        {/* 工厂建筑轮廓 */}
        <div className="absolute bottom-1 left-1 right-1 h-3 bg-white/20 rounded-b-lg" />
        <div className="absolute bottom-4 left-3 w-2 h-2 bg-white/30 rounded" />
        <div className="absolute bottom-4 right-3 w-2 h-2 bg-white/30 rounded" />
      </motion.div>
      
      {/* 发光效果 */}
      <motion.div
        className="absolute inset-0 bg-green-400/30 rounded-xl blur-md"
        animate={{
          opacity: isHovered ? 0.8 : 0.3,
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );

  const renderSupplyChainVisual = () => (
    <div className={`relative w-20 h-20 ${className}`}>
      {/* 供应链网络背景 */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-purple-400 via-purple-500 to-purple-600 rounded-xl shadow-2xl"
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? 2 : 0,
        }}
        transition={{ duration: 0.4 }}
      >
        {/* 网络节点 */}
        <motion.div
          className="absolute top-2 left-2 w-3 h-3 bg-white/80 rounded-full"
          animate={{
            scale: isHovered ? 1.3 : 1,
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-2 right-2 w-2 h-2 bg-white/60 rounded-full"
          animate={{
            scale: isHovered ? 1.4 : 1,
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{ duration: 1.8, repeat: Infinity, delay: 0.3 }}
        />
        <motion.div
          className="absolute bottom-2 left-3 w-2.5 h-2.5 bg-white/70 rounded-full"
          animate={{
            scale: isHovered ? 1.2 : 1,
            opacity: [0.5, 0.9, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
        />
        <motion.div
          className="absolute bottom-2 right-2 w-2 h-2 bg-white/50 rounded-full"
          animate={{
            scale: isHovered ? 1.5 : 1,
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{ duration: 1.2, repeat: Infinity, delay: 0.9 }}
        />
        
        {/* 连接线 */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 80 80">
          <motion.line
            x1="14" y1="14" x2="66" y2="14"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.6 }}
            transition={{ duration: 1 }}
          />
          <motion.line
            x1="14" y1="14" x2="24" y2="66"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.4 }}
            transition={{ duration: 1.2, delay: 0.2 }}
          />
          <motion.line
            x1="66" y1="14" x2="66" y2="66"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.7 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />
          <motion.line
            x1="24" y1="66" x2="66" y2="66"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.5 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          />
        </svg>
        
        {/* 流动粒子 */}
        {particles.slice(0, 4).map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-1 h-1 bg-white/60 rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              opacity: isHovered ? [0, 1, 0] : [0, 0.3, 0],
              scale: isHovered ? [0.5, 1.2, 0.5] : [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </motion.div>
      
      {/* 发光效果 */}
      <motion.div
        className="absolute inset-0 bg-purple-400/30 rounded-xl blur-md"
        animate={{
          opacity: isHovered ? 0.8 : 0.3,
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );

  const renderMarketingVisual = () => (
    <div className={`relative w-20 h-20 ${className}`}>
      {/* 营销数据背景 */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-orange-400 via-orange-500 to-orange-600 rounded-xl shadow-2xl"
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? -2 : 0,
        }}
        transition={{ duration: 0.4 }}
      >
        {/* 数据图表 */}
        <svg className="absolute inset-0 w-full h-full p-2" viewBox="0 0 76 76">
          {/* 柱状图 */}
          <motion.rect
            x="10" y="50" width="8" height="16"
            fill="rgba(255,255,255,0.7)"
            initial={{ height: 0, y: 66 }}
            animate={{ height: isHovered ? 20 : 16, y: isHovered ? 46 : 50 }}
            transition={{ duration: 0.6 }}
          />
          <motion.rect
            x="22" y="40" width="8" height="26"
            fill="rgba(255,255,255,0.8)"
            initial={{ height: 0, y: 66 }}
            animate={{ height: isHovered ? 30 : 26, y: isHovered ? 36 : 40 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          />
          <motion.rect
            x="34" y="30" width="8" height="36"
            fill="rgba(255,255,255,0.9)"
            initial={{ height: 0, y: 66 }}
            animate={{ height: isHovered ? 40 : 36, y: isHovered ? 26 : 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <motion.rect
            x="46" y="35" width="8" height="31"
            fill="rgba(255,255,255,0.7)"
            initial={{ height: 0, y: 66 }}
            animate={{ height: isHovered ? 35 : 31, y: isHovered ? 31 : 35 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          />
          <motion.rect
            x="58" y="25" width="8" height="41"
            fill="rgba(255,255,255,0.8)"
            initial={{ height: 0, y: 66 }}
            animate={{ height: isHovered ? 45 : 41, y: isHovered ? 21 : 25 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          />
          
          {/* 趋势线 */}
          <motion.path
            d="M14 54 L26 44 L38 34 L50 39 L62 29"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.8 }}
            transition={{ duration: 1 }}
          />
          
          {/* 数据点 */}
          <motion.circle
            cx="14" cy="54" r="2"
            fill="rgba(255,255,255,1)"
            animate={{
              scale: isHovered ? 1.5 : 1,
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <motion.circle
            cx="62" cy="29" r="2"
            fill="rgba(255,255,255,1)"
            animate={{
              scale: isHovered ? 1.5 : 1,
              opacity: [0.7, 1, 0.7],
            }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          />
        </svg>
        
        {/* 增长箭头 */}
        <motion.div
          className="absolute top-2 right-2 w-4 h-4"
          animate={{
            scale: isHovered ? 1.2 : 1,
            rotate: isHovered ? 10 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <svg viewBox="0 0 16 16" fill="rgba(255,255,255,0.8)">
            <path d="M8 2l6 6-6 6V8H2V6h6V2z" />
          </svg>
        </motion.div>
      </motion.div>
      
      {/* 发光效果 */}
      <motion.div
        className="absolute inset-0 bg-orange-400/30 rounded-xl blur-md"
        animate={{
          opacity: isHovered ? 0.8 : 0.3,
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );

  const renderFinanceVisual = () => (
    <div className={`relative w-20 h-20 ${className}`}>
      {/* 财务背景 */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-red-400 via-red-500 to-red-600 rounded-xl shadow-2xl"
        animate={{
          scale: isHovered ? 1.1 : 1,
          rotate: isHovered ? 3 : 0,
        }}
        transition={{ duration: 0.4 }}
      >
        {/* 货币符号 */}
        <motion.div
          className="absolute top-2 left-2 text-white/80 text-lg font-bold"
          animate={{
            scale: isHovered ? 1.3 : 1,
            rotate: isHovered ? 15 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          ¥
        </motion.div>
        
        {/* 金融图表 */}
        <svg className="absolute inset-2 w-16 h-16" viewBox="0 0 64 64">
          {/* 饼图 */}
          <motion.circle
            cx="32" cy="32" r="12"
            fill="none"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="4"
            strokeDasharray="25 50"
            initial={{ rotate: 0 }}
            animate={{ rotate: isHovered ? 360 : 0 }}
            transition={{ duration: 2, repeat: isHovered ? Infinity : 0 }}
          />
          <motion.circle
            cx="32" cy="32" r="12"
            fill="none"
            stroke="rgba(255,255,255,0.8)"
            strokeWidth="3"
            strokeDasharray="15 60"
            initial={{ rotate: 120 }}
            animate={{ rotate: isHovered ? 480 : 120 }}
            transition={{ duration: 1.5, repeat: isHovered ? Infinity : 0 }}
          />
          
          {/* 数据线 */}
          <motion.path
            d="M8 48 Q16 40 24 44 T40 36 T56 32"
            stroke="rgba(255,255,255,0.7)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: isHovered ? 1 : 0.7 }}
            transition={{ duration: 1.2 }}
          />
        </svg>
        
        {/* 金币动画 */}
        <motion.div
          className="absolute bottom-2 right-2 w-3 h-3 bg-yellow-300/80 rounded-full"
          animate={{
            scale: isHovered ? [1, 1.4, 1] : [1, 1.1, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        
        {/* 数字流动效果 */}
        {particles.slice(0, 3).map((particle) => (
          <motion.div
            key={`finance-${particle.id}`}
            className="absolute text-white/40 text-xs font-mono"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{
              opacity: isHovered ? [0, 0.8, 0] : [0, 0.3, 0],
              y: isHovered ? [-10, -20, -10] : [-5, -10, -5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: particle.delay,
            }}
          >
            {Math.floor(Math.random() * 9)}
          </motion.div>
        ))}
      </motion.div>
      
      {/* 发光效果 */}
      <motion.div
        className="absolute inset-0 bg-red-400/30 rounded-xl blur-md"
        animate={{
          opacity: isHovered ? 0.8 : 0.3,
          scale: isHovered ? 1.2 : 1,
        }}
        transition={{ duration: 0.4 }}
      />
    </div>
  );

  const visualMap = {
    'rd': renderRDVisual,
    'manufacturing': renderManufacturingVisual,
    'supply-chain': renderSupplyChainVisual,
    'marketing': renderMarketingVisual,
    'finance': renderFinanceVisual,
  };

  const renderVisual = visualMap[domainId as keyof typeof visualMap];
  
  return renderVisual ? renderVisual() : null;
};

export default DomainVisual;