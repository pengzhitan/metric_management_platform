import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Map, BookOpen, Users, TrendingUp, ShoppingCart, Truck, Package, Shield, Target, Calendar, Settings, CheckCircle, BarChart3, Network, Monitor, Maximize2, X } from 'lucide-react';
import { useSupplyChainStore } from '@/store/supplyChainStore';

const iconMap = {
  Target,
  Calendar,
  ShoppingCart,
  Users,
  Settings,
  Package,
  CheckCircle,
  Truck,
  Shield,
  BarChart3,
  Network,
  Monitor
};

const SupplyChainHome: React.FC = () => {
  const { categories, modules, searchModules, setActiveCategory, getModulesByCategory, setSelectedCategory } = useSupplyChainStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const navigate = useNavigate();

  // 处理搜索
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    
    setIsSearching(true);
    try {
      await searchModules(searchTerm);
      navigate(`/supply-chain/search?q=${encodeURIComponent(searchTerm)}`);
    } catch (error) {
      console.error('搜索失败:', error);
    } finally {
      setIsSearching(false);
    }
  };

  // 处理分类点击
  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    navigate(`/supply-chain/category/${categoryId}`);
  };

  // 处理页面跳转并滚动到顶部
  const handleNavigateWithScrollTop = (path: string) => {
    navigate(path);
    // 延迟执行滚动，确保页面已经跳转
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  // 处理分类详情查看 - 跳转到该主题第一个元素的详情页面
  const handleCategoryDetail = (categoryId: string) => {
    const categoryModules = getModulesByCategory(categoryId);
    if (categoryModules.length > 0) {
      const firstModuleId = categoryModules[0].id;
      handleNavigateWithScrollTop(`/supply-chain/module/${firstModuleId}`);
    } else {
      // 如果没有模块，则跳转到分类页面
      setSelectedCategory(categoryId);
      handleNavigateWithScrollTop(`/supply-chain/category/${categoryId}`);
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
    >
      {/* 导航栏 */}
      <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-4 sm:py-0 sm:h-16 space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <Link
                to="/"
                className="flex items-center space-x-2 text-white hover:text-blue-200 transition-colors"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <ArrowLeft className="h-5 w-5" />
                <span className="hidden sm:inline">返回首页</span>
              </Link>
              <div className="text-white text-lg font-semibold">
                供应链知识库
              </div>
            </div>
            <div className="flex items-center space-x-4 w-full sm:w-auto">
              <form onSubmit={handleSearch} className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="搜索知识内容..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-64"
                />
              </form>
            </div>
          </div>
        </div>
      </nav>

        {/* 主要内容区域 */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {/* 页面标题 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12"
          >
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
              供应链知识库
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              掌握现代供应链管理的核心知识，提升企业运营效率与竞争优势
            </p>
          </motion.div>

          {/* 知识地图入口 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8 sm:mb-12"
          >
            <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-2xl p-4 sm:p-6 lg:p-8 border border-indigo-500/20">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
                <div className="flex-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 flex items-center">
                    <Map className="mr-2 sm:mr-3 text-indigo-400" size={24} />
                    知识地图
                  </h2>
                  <p className="text-gray-300 text-sm sm:text-base lg:text-lg">
                    可视化探索供应链知识体系，发现模块间的关联关系
                  </p>
                </div>
                <Link
                  to="/supply-chain/knowledge-map"
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-sm sm:text-base w-full sm:w-auto text-center"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  探索地图
                </Link>
              </div>
            </div>
          </motion.div>

          {/* 模块分类展示 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-6 sm:mb-8 text-center">知识模块分类</h2>
            
            {/* 图片展示容器 */}
            <div className="bg-white p-6 rounded-xl border border-blue-500/20 min-h-[600px] relative group mb-6 sm:mb-8">
              {/* 页签导航 */}
              <div className="flex flex-wrap border-b border-gray-200 mb-6">
                {[
                  { name: '系统架构图', image: '/svgs/00-供应链系统架构图.svg' },
                  { name: '应用架构图', image: '/svgs/00-LTC 供应链应用架构图.svg' },
                  { name: '执行流程图', image: '/svgs/00-供应链执行流程图.svg' }
                ].map((tab, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={`px-4 py-2 mr-2 mb-2 rounded-t-lg font-medium transition-colors duration-200 ${
                      activeTab === index
                        ? 'bg-blue-500 text-white border-b-2 border-blue-500'
                        : 'text-gray-600 hover:text-blue-500 hover:bg-gray-50'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
              
              {/* 图片展示区域 */}
              <div className="flex items-center justify-center relative">
                <img
                  src={[
                    '/svgs/00-供应链系统架构图.svg',
                    '/svgs/00-LTC 供应链应用架构图.svg',
                    '/svgs/00-供应链执行流程图.svg'
                  ][activeTab]}
                  alt={[
                    '供应链系统架构图',
                    'LTC 供应链应用架构图',
                    '供应链执行流程图'
                  ][activeTab]}
                  className="max-w-full max-h-[500px] object-contain rounded-lg shadow-lg"
                />
                
                {/* 全屏预览按钮 */}
                <button
                  onClick={() => setIsFullscreen(true)}
                  className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-lg transition-colors duration-200"
                  title="全屏预览"
                >
                  <Maximize2 size={20} />
                </button>
              </div>
            </div>
            
            {/* 全屏预览模态框 */}
            {isFullscreen && (
              <div className="fixed inset-0 bg-white z-50 flex items-center justify-center p-4">
                <button
                  onClick={() => setIsFullscreen(false)}
                  className="absolute top-4 right-4 bg-gray-800 hover:bg-gray-900 text-white p-2 rounded-lg transition-colors duration-200 z-10"
                  title="关闭全屏"
                >
                  <X size={24} />
                </button>
                <img
                  src={[
                    '/svgs/00-供应链系统架构图.svg',
                    '/svgs/00-LTC 供应链应用架构图.svg',
                    '/svgs/00-供应链执行流程图.svg'
                  ][activeTab]}
                  alt={[
                    '供应链系统架构图',
                    'LTC 供应链应用架构图',
                    '供应链执行流程图'
                  ][activeTab]}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            )}
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
              {categories.map((category, index) => {
                const IconComponent = iconMap[category.icon as keyof typeof iconMap] || BookOpen;
                const categoryModules = getModulesByCategory(category.id);
                
                return (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className="group"
                    data-category-id={category.id}
                  >
                    <div className={`bg-gradient-to-br ${category.color} p-1 rounded-2xl`}>
                      <div className="bg-gray-900/90 rounded-2xl p-4 sm:p-6 lg:p-8 h-full transition-all duration-300 group-hover:bg-gray-900/70">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center mb-4 sm:mb-6">
                          <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-3 sm:mb-0 sm:mr-4`}>
                            <IconComponent className="text-white" size={24} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-2">{category.name}</h3>
                            <p className="text-gray-300 text-sm sm:text-base">{category.description}</p>
                          </div>
                        </div>
                        
                        <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                          <h4 className="text-base sm:text-lg font-semibold text-white mb-2 sm:mb-3">包含模块：</h4>
                          {categoryModules.map((module, moduleIndex) => (
                            <Link
                              key={module.id}
                              to={`/supply-chain/module/${module.id}`}
                              className="flex items-center text-gray-300 hover:text-white transition-colors duration-200 group/module text-sm sm:text-base"
                              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            >
                              <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mr-3 group-hover/module:scale-125 transition-transform duration-200 flex-shrink-0"></div>
                              <span className="group-hover/module:translate-x-1 transition-transform duration-200">{module.name}</span>
                            </Link>
                          ))}
                        </div>
                        
                        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                          <button
                            onClick={() => handleCategoryDetail(category.id)}
                            className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-xl font-semibold text-center transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                          >查看详情</button>
                          <Link
                            to="/supply-chain/search"
                            className="bg-gray-700 hover:bg-gray-600 text-white py-2 sm:py-3 px-4 sm:px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center text-sm sm:text-base"
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                          >
                            <Search size={16} className="sm:w-5 sm:h-5" />
                            <span className="ml-2 sm:hidden">搜索</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </main>
    </motion.div>
  );
};

export default SupplyChainHome;