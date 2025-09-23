import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}

const TechBackground = () => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);

    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (dimensions.width === 0) return;

    const generateParticles = () => {
      const newParticles: Particle[] = [];
      const particleCount = Math.floor((dimensions.width * dimensions.height) / 15000);

      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * dimensions.width,
          y: Math.random() * dimensions.height,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.5 + 0.1,
          speed: Math.random() * 0.5 + 0.1,
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, [dimensions]);

  useEffect(() => {
    const animateParticles = () => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: particle.y - particle.speed,
          x: particle.x + Math.sin(particle.y * 0.01) * 0.5,
          // 重置到底部当粒子移出屏幕
          ...(particle.y < -10 ? {
            y: dimensions.height + 10,
            x: Math.random() * dimensions.width,
          } : {}),
        }))
      );
    };

    const interval = setInterval(animateParticles, 50);
    return () => clearInterval(interval);
  }, [dimensions.height, dimensions.width]);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* 渐变背景 */}
      <div className="absolute inset-0 bg-gradient-to-br from-tech-bg via-tech-bg-light to-primary-900" />
      
      {/* 几何图形背景 */}
      <div className="absolute inset-0">
        {/* 大圆形 */}
        <motion.div
          className="absolute w-96 h-96 rounded-full border border-primary-500/20"
          style={{ top: '10%', right: '10%' }}
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity },
            scale: { duration: 8, repeat: Infinity },
          }}
        />
        
        {/* 中等圆形 */}
        <motion.div
          className="absolute w-64 h-64 rounded-full border border-secondary-light/30"
          style={{ bottom: '20%', left: '15%' }}
          animate={{
            rotate: -360,
            scale: [1, 0.8, 1],
          }}
          transition={{
            rotate: { duration: 15, repeat: Infinity },
            scale: { duration: 6, repeat: Infinity },
          }}
        />
        
        {/* 小圆形 */}
        <motion.div
          className="absolute w-32 h-32 rounded-full border border-primary-300/40"
          style={{ top: '60%', right: '30%' }}
          animate={{
            rotate: 360,
            x: [0, 20, 0],
            y: [0, -20, 0],
          }}
          transition={{
            rotate: { duration: 10, repeat: Infinity },
            x: { duration: 4, repeat: Infinity },
            y: { duration: 4, repeat: Infinity },
          }}
        />
        
        {/* 六边形 */}
        <motion.div
          className="absolute w-24 h-24"
          style={{ 
            top: '30%', 
            left: '70%',
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            background: 'linear-gradient(45deg, rgba(0, 102, 255, 0.1), rgba(102, 179, 255, 0.1))'
          }}
          animate={{
            rotate: [0, 120, 240, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            rotate: { duration: 12, repeat: Infinity },
            scale: { duration: 3, repeat: Infinity },
          }}
        />
      </div>
      
      {/* 粒子系统 */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-primary-400"
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              opacity: particle.opacity,
            }}
            animate={{
              opacity: [particle.opacity, particle.opacity * 0.3, particle.opacity],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
      
            }}
          />
        ))}
      </div>
      
      {/* 网格线条 */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#0066FF" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      {/* 光晕效果 */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(0, 102, 255, 0.1) 0%, transparent 70%)',
            top: '20%',
            left: '10%',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
    
          }}
        />
        
        <motion.div
          className="absolute w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(102, 179, 255, 0.15) 0%, transparent 70%)',
            bottom: '10%',
            right: '20%',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
    
            delay: 2,
          }}
        />
      </div>
    </div>
  );
};

export default TechBackground;