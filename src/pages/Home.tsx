import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { message } from 'antd';
import Navbar from '@/components/Navbar';
import TechBackground from '@/components/TechBackground';
import DomainsSection from '@/components/DomainsSection';

const MotionLink = motion.create(Link);

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Tech Background */}
      <TechBackground />
      
      {/* Navigation */}
      <Navbar />
      
      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                科技驱动
                <br />
                <span className="bg-gradient-to-r from-primary-400 via-secondary-400 to-tech-400 bg-clip-text text-transparent">
                  知识学习
                </span>
              </motion.h1>
              
              <motion.p
                className="text-xl md:text-2xl text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                探索制造企业五大核心领域，构建系统化知识体系，
                <br className="hidden sm:block" />
                助力企业数字化转型和智能化升级
              </motion.p>
              
              <motion.div
                className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.button
                  className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg shadow-tech hover:shadow-tech-hover transition-all duration-300 hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => message.info('功能开发中')}
                >开始学习</motion.button>
                
                <motion.button
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => navigate('/product')}
                >
                  了解更多
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </section>
        
        {/* Domains Section */}
        <DomainsSection />
        
        {/* Footer */}
        <footer className="relative z-10 py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="container mx-auto">
            <motion.div
              className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-white/60"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* 左侧：版权信息和产品说明 */}
              <div className="text-center lg:text-left">
                <p className="text-sm mb-2">© 2025 知识学习平台</p>
                <p className="text-xs text-white/40 mb-4">专注于制造企业数字化转型知识分享</p>
                <div className="space-y-2">
                  <MotionLink
                    to="/supply-chain"
                    className="block text-xs text-primary-400 hover:text-primary-300 transition-colors duration-200"
                    whileHover={{ x: 4 }}
                  >
                    → 供应链知识库
                  </MotionLink>
                  <MotionLink
                    to="/knowledge"
                    className="block text-xs text-primary-400 hover:text-primary-300 transition-colors duration-200"
                    whileHover={{ x: 4 }}
                  >
                    → 知识地图
                  </MotionLink>
                </div>
              </div>

              {/* 中间：特别鸣谢和联系方式 */}
              <div className="text-center">
                <div className="mb-4">
                  <p className="text-sm font-medium text-white/80 mb-2">特别鸣谢</p>
                  <p className="text-xs text-secondary-400">CVTE整机数字化中心</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-white/80 mb-2">联系我们</p>
                  <motion.a
                    href="mailto:pengzhitan@cvte.com"
                    className="text-xs text-tech-400 hover:text-tech-300 transition-colors duration-200"
                    whileHover={{ scale: 1.05 }}
                  >
                    pengzhitan@cvte.com
                  </motion.a>
                </div>
              </div>

              {/* 右侧：产品团队信息 */}
              <div className="text-center lg:text-right">
                <p className="text-sm font-medium text-white/80 mb-3">产品团队</p>
                <div className="space-y-1 text-xs">
                  <motion.div
                    className="flex justify-center lg:justify-end items-center space-x-2"
                    whileHover={{ x: -2 }}
                  >
                    <span className="text-white/40">产品经理:</span>
                    <span className="text-primary-400">彭志谭</span>
                  </motion.div>
                  <motion.div
                    className="flex justify-center lg:justify-end items-center space-x-2"
                    whileHover={{ x: -2 }}
                  >
                    <span className="text-white/40">知识修订:</span>
                    <span className="text-secondary-400">夏仁良</span>
                  </motion.div>
                  <motion.div
                    className="flex justify-center lg:justify-end items-center space-x-2"
                    whileHover={{ x: -2 }}
                  >
                    <span className="text-white/40">知识问答:</span>
                    <span className="text-tech-400">廖明楷</span>
                  </motion.div>
                  <motion.div
                    className="flex justify-center lg:justify-end items-center space-x-2"
                    whileHover={{ x: -2 }}
                  >
                    <span className="text-white/40">上线部署:</span>
                    <span className="text-accent-400">詹楚江</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </footer>
      </main>
    </div>
  );
}