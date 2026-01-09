import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { useNavigate } from 'react-router-dom';
import { message } from 'antd';
import DomainCard from './DomainCard';
import {
  Code,
  Factory,
  Truck,
  TrendingUp,
  DollarSign,
} from 'lucide-react';

const DomainsSection = () => {
  const { domains } = useAppStore();
  const navigate = useNavigate();

  // 图标映射
  const iconMap = {
    'rd': Code,
    'manufacturing': Factory,
    'supply-chain': Truck,
    'marketing': TrendingUp,
    'finance': DollarSign,
  };

  // 颜色映射
  const colorMap = {
    'rd': 'bg-gradient-to-br from-blue-500 to-blue-600',
    'manufacturing': 'bg-gradient-to-br from-green-500 to-green-600',
    'supply-chain': 'bg-gradient-to-br from-purple-500 to-purple-600',
    'marketing': 'bg-gradient-to-br from-orange-500 to-orange-600',
    'finance': 'bg-gradient-to-br from-red-500 to-red-600',
  };

  // 背景渐变映射
  const gradientMap = {
    'rd': 'bg-gradient-to-br from-blue-500/20 to-blue-600/20',
    'manufacturing': 'bg-gradient-to-br from-green-500/20 to-green-600/20',
    'supply-chain': 'bg-gradient-to-br from-purple-500/20 to-purple-600/20',
    'marketing': 'bg-gradient-to-br from-orange-500/20 to-orange-600/20',
    'finance': 'bg-gradient-to-br from-red-500/20 to-red-600/20',
  };

  const handleCardClick = (domainId: string) => {
    console.log(`Clicked domain: ${domainId}`);
    
    // 滚动到页面顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // 根据不同的领域ID进行路由跳转
    switch (domainId) {
      case 'supply-chain':
        navigate('/supply-chain');
        break;
      case 'rd':
        // 研发领域的跳转逻辑（暂时保留，未来可扩展）
        message.info('功能开发中');
        break;
      case 'manufacturing':
        // 制造领域的跳转逻辑（暂时保留，未来可扩展）
        message.info('功能开发中');
        break;
      case 'marketing':
        // 营销领域的跳转逻辑（暂时保留，未来可扩展）
        message.info('功能开发中');
        break;
      case 'finance':
        // 财务领域的跳转逻辑（暂时保留，未来可扩展）
        message.info('功能开发中');
        break;
      default:
        console.log(`未知领域: ${domainId}`);
    }
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            五大核心领域
          </motion.h2>
          <motion.p
            className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            深入了解制造企业的核心业务领域，掌握关键知识点，
            <br className="hidden sm:block" />
            提升专业技能和管理水平
          </motion.p>
        </motion.div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 lg:gap-8">
          {domains.map((domain, index) => {
            const IconComponent = iconMap[domain.id as keyof typeof iconMap];
            const color = colorMap[domain.id as keyof typeof colorMap];
            const gradient = gradientMap[domain.id as keyof typeof gradientMap];

            return (
              <DomainCard
                key={domain.id}
                id={domain.id}
                title={domain.title}
                description={domain.description}
                icon={IconComponent}
                color={color}
                gradient={gradient}
                index={index}
                onClick={() => handleCardClick(domain.id)}
              />
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center space-x-4 text-white/60 text-sm"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <span>点击卡片探索更多内容</span>
            <div className="w-8 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-2 h-2 bg-primary-400/30 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
    
          }}
        />
        <motion.div
          className="absolute top-1/3 right-20 w-1 h-1 bg-secondary-400/40 rounded-full"
          animate={{
            y: [0, -15, 0],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
    
            delay: 1,
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-tech-400/30 rounded-full"
          animate={{
            y: [0, -25, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
    
            delay: 2,
          }}
        />
      </div>
    </section>
  );
};

export default DomainsSection;