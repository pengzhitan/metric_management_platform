import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Users, Star, ChevronRight, Target, Lightbulb, TrendingUp, Network, DollarSign, Workflow, GitBranch, BarChart3, Settings, CheckCircle, Activity, Zap, RefreshCw, Award, TrendingDown, Cpu } from 'lucide-react';
import { useSupplyChainStore } from '@/store/supplyChainStore';



const ModuleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const basename = import.meta.env.BASE_URL;
  const { modules, getModuleById, getRelatedModules, setSelectedModule } = useSupplyChainStore();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const module = id ? getModuleById(id) : null;
  const relatedModules = id ? getRelatedModules(id) : [];

  useEffect(() => {
    if (id) {
      setSelectedModule(id);
    }
  }, [id, setSelectedModule]);

  if (!module) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">模块未找到</h2>
          <Link to="/supply-chain" className="text-blue-400 hover:text-blue-300">
            返回供应链知识库
          </Link>
        </div>
      </div>
    );
  }

  const difficultyMap = {
    '初级': { color: 'text-green-400', bg: 'bg-green-500/20' },
    '中级': { color: 'text-yellow-400', bg: 'bg-yellow-500/20' },
    '高级': { color: 'text-red-400', bg: 'bg-red-500/20' }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"
    >
      {/* 导航栏 */}
      <nav className="bg-gradient-to-r from-blue-600 to-blue-700 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <button
                onClick={() => {
                  navigate('/supply-chain');
                  // 延迟执行滚动到对应主题卡片位置
                  setTimeout(() => {
                    if (module) {
                      // 根据模块的categoryId找到对应的主题卡片
                      const categoryElement = document.querySelector(`[data-category-id="${module.categoryId}"]`);
                      if (categoryElement) {
                        // 滚动到主题卡片位置并居中显示
                        categoryElement.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center',
                          inline: 'nearest'
                        });
                      } else {
                        // 如果找不到对应的主题卡片，则滚动到顶部
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    } else {
                      // 如果没有模块信息，则滚动到顶部
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }, 100);
                }}
                className="flex items-center space-x-1 sm:space-x-2 text-white hover:text-blue-200 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm sm:text-base">返回</span>
              </button>
              <div className="text-white text-base sm:text-lg font-semibold">
                供应链知识库
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* 主要内容区域和右侧边栏 */}
        <div className="flex gap-6">
          {/* 主要内容区域 */}
          <div className="flex-1">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 sm:p-6 lg:p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <BookOpen className="h-8 w-8 text-blue-400" />
                  <div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-2">
                      {module.name}
                    </h1>
                    <p className="text-base sm:text-lg lg:text-xl text-gray-300">
                      {module.description}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className={`${difficultyMap[module.difficulty as keyof typeof difficultyMap]?.bg || ''} ${difficultyMap[module.difficulty as keyof typeof difficultyMap]?.color || ''} px-4 py-2 rounded-lg font-semibold`}>
                    {module.difficulty}
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Clock className="mr-1 sm:mr-2" size={16} />
                    <span className="text-sm sm:text-base">{module.estimatedTime}</span>
                  </div>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  这里将显示模块的详细内容，包括核心概念、案例分析等。
                </p>

                {/* 核心要点 */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-6 sm:mb-8"
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                    <Target className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                    核心要点
                  </h2>
                  <div className="flex flex-wrap gap-4 sm:gap-6">
                    {module.keyPoints?.map((point, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.1 * index }}
                        className="flex items-start flex-1 min-w-0 sm:min-w-[200px]"
                      >
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                        <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                          {point}
                        </p>
                      </motion.div>
                    )) || (
                        <div className="flex flex-wrap gap-4 sm:gap-6 w-full">
                          <div className="flex items-start flex-1 min-w-0 sm:min-w-[200px]">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">要点一：详细说明</p>
                          </div>
                          <div className="flex items-start flex-1 min-w-0 sm:min-w-[200px]">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">要点二：详细说明</p>
                          </div>
                          <div className="flex items-start flex-1 min-w-0 sm:min-w-[200px]">
                            <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">要点三：详细说明</p>
                          </div>
                        </div>
                      )}
                  </div>
                </motion.div>

                {module?.id === 'master-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/04-主计划.svg`} 
                          alt="主计划流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="主计划流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'master-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-orange-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-4 sm:p-6 rounded-xl border border-cyan-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">战略规划制定</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>制定企业中长期发展战略和总体规划</p>
                          <p><strong>关键流程：</strong>环境分析→目标设定→策略制定→资源配置</p>
                          <p><strong>痛点：</strong>市场变化快、战略执行难、资源配置不合理</p>
                          <p><strong>解决方案：</strong>建立动态战略调整机制，强化执行监控</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">跨部门协调</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>统筹协调各部门资源，确保规划有效执行</p>
                          <p><strong>关键流程：</strong>需求收集→资源评估→协调方案→执行监督</p>
                          <p><strong>痛点：</strong>部门壁垒、沟通不畅、协调效率低</p>
                          <p><strong>解决方案：</strong>建立协同工作机制，优化沟通流程</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">风险管控</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>识别和管控规划执行过程中的各类风险</p>
                          <p><strong>关键流程：</strong>风险识别→评估分析→应对策略→监控预警</p>
                          <p><strong>痛点：</strong>风险预警不及时、应对措施不到位</p>
                          <p><strong>解决方案：</strong>建立风险预警体系，制定应急预案</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'master-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">规划执行完成率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量总体规划的执行效果和落地程度</p>
                          <p><strong>定义：</strong>按计划完成的规划项目占总规划项目的比例</p>
                          <p><strong>计算公式：</strong>已完成规划项目数 / 总规划项目数 × 100%</p>
                          <p><strong>目标值：</strong>≥90%（年度）</p>
                          <p><strong>数据来源：</strong>项目管理系统、规划执行系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">资源配置效率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估资源统筹配置的合理性和有效性</p>
                          <p><strong>定义：</strong>资源实际产出与计划产出的比值</p>
                          <p><strong>计算公式：</strong>实际产出价值 / 投入资源成本 × 100%</p>
                          <p><strong>目标值：</strong>≥120%（季度）</p>
                          <p><strong>数据来源：</strong>资源管理系统、成本核算系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">跨部门协同指数</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量各部门在总体规划中的协作效果</p>
                          <p><strong>定义：</strong>跨部门协作项目的成功率和满意度综合评分</p>
                          <p><strong>计算公式：</strong>协作成功项目数 / 总协作项目数 × 权重系数</p>
                          <p><strong>目标值：</strong>≥8.5分（满分10分）</p>
                          <p><strong>数据来源：</strong>协作管理系统、满意度调研</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-amber-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">规划偏差控制率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估规划执行过程中的风险控制能力</p>
                          <p><strong>定义：</strong>实际执行与计划目标的偏差控制在可接受范围内的比例</p>
                          <p><strong>计算公式：</strong>偏差可控项目数 / 总监控项目数 × 100%</p>
                          <p><strong>目标值：</strong>≥95%（月度）</p>
                          <p><strong>数据来源：</strong>监控系统、风险管理系统</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'strategy-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/01-供应链战略规划.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'goal-setting' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/02-目标设定.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'development-direction' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/03-发展方向.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'production-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/05-生产计划.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'production-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-orange-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-4 sm:p-6 rounded-xl border border-cyan-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">生产计划制定</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>根据市场需求和资源状况制定生产计划</p>
                          <p><strong>关键流程：</strong>需求预测→产能评估→计划制定→资源配置</p>
                          <p><strong>痛点：</strong>需求波动大、产能不匹配、计划调整频繁</p>
                          <p><strong>解决方案：</strong>建立需求预测模型，实现柔性生产计划</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">产能优化配置</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>合理配置生产资源，提高产能利用率</p>
                          <p><strong>关键流程：</strong>产能分析→瓶颈识别→优化方案→效果评估</p>
                          <p><strong>痛点：</strong>产能瓶颈、资源浪费、效率低下</p>
                          <p><strong>解决方案：</strong>建立产能优化模型，实现智能排产</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-violet-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">生产协调管理</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>协调各生产环节，确保生产计划顺利执行</p>
                          <p><strong>关键流程：</strong>进度监控→异常处理→协调沟通→持续改进</p>
                          <p><strong>痛点：</strong>协调困难、信息滞后、响应速度慢</p>
                          <p><strong>解决方案：</strong>建立协调管理平台，实现实时沟通协调</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'supplier-classification' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/10-供应商分类.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'supplier-classification' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商分类体系建立</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-purple-400 font-medium">背景：</span>
                            <span>建立科学的供应商分类体系，实现差异化管理策略</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">关键流程：</span>
                            <span>分类标准制定 → 评估维度设计 → 分类模型构建 → 动态调整机制</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">痛点：</span>
                            <span>分类标准不统一，缺乏动态调整机制，管理策略单一</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">解决方案：</span>
                            <span>建立多维度分类体系，实施ABC分类法，制定差异化管理策略</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">战略供应商识别</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-blue-400 font-medium">背景：</span>
                            <span>识别和培养战略合作伙伴，建立长期稳定的供应关系</span>
                          </div>
                          <div>
                            <span className="text-blue-400 font-medium">关键流程：</span>
                            <span>战略价值评估 → 合作潜力分析 → 风险评估 → 战略伙伴认定</span>
                          </div>
                          <div>
                            <span className="text-blue-400 font-medium">痛点：</span>
                            <span>缺乏战略视角，供应商关系管理浅层化，合作深度不够</span>
                          </div>
                          <div>
                            <span className="text-blue-400 font-medium">解决方案：</span>
                            <span>建立战略供应商评估模型，制定伙伴关系发展路径</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商细分管理</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-green-400 font-medium">背景：</span>
                            <span>根据供应商特点实施精细化管理，提升供应链效率</span>
                          </div>
                          <div>
                            <span className="text-green-400 font-medium">关键流程：</span>
                            <span>细分标准制定 → 供应商画像 → 管理策略匹配 → 绩效监控</span>
                          </div>
                          <div>
                            <span className="text-green-400 font-medium">痛点：</span>
                            <span>管理方式粗放，资源配置不合理，供应商潜力未充分挖掘</span>
                          </div>
                          <div>
                            <span className="text-green-400 font-medium">解决方案：</span>
                            <span>建立供应商细分模型，制定差异化管理策略和激励机制</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'supplier-evaluation' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/11-供应商评估.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'supplier-evaluation' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商准入评估</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-indigo-400 font-medium">背景：</span>
                            <span>建立严格的供应商准入标准，确保供应商质量</span>
                          </div>
                          <div>
                            <span className="text-indigo-400 font-medium">关键流程：</span>
                            <span>资质审查 → 现场审核 → 样品测试 → 综合评分 → 准入决策</span>
                          </div>
                          <div>
                            <span className="text-indigo-400 font-medium">痛点：</span>
                            <span>评估标准不统一，审核流程冗长，缺乏客观评价体系</span>
                          </div>
                          <div>
                            <span className="text-indigo-400 font-medium">解决方案：</span>
                            <span>建立标准化评估体系，优化审核流程，引入第三方认证</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">定期绩效评估</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-teal-400 font-medium">背景：</span>
                            <span>持续监控供应商表现，及时发现和解决问题</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">关键流程：</span>
                            <span>数据收集 → 指标计算 → 绩效分析 → 评级更新 → 改进建议</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">痛点：</span>
                            <span>评估频率不合理，指标体系不完善，缺乏有效反馈机制</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">解决方案：</span>
                            <span>建立动态评估机制，完善KPI体系，强化双向沟通</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">风险评估管理</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-amber-400 font-medium">背景：</span>
                            <span>识别和管控供应商风险，保障供应链稳定性</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">关键流程：</span>
                            <span>风险识别 → 风险评估 → 风险分级 → 应对策略 → 监控预警</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">痛点：</span>
                            <span>风险识别不全面，预警机制滞后，应急响应能力不足</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">解决方案：</span>
                            <span>建立风险评估模型，完善预警系统，制定应急预案</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'procurement-strategy' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/07-采购策略.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* 主要场景板块 - 根据不同模块显示不同场景 */}
                {module?.id === 'strategy-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-orange-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">战略目标制定</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>企业需要制定清晰的中长期发展战略目标</p>
                          <p><strong>关键流程：</strong>环境分析→目标设定→策略制定→资源配置</p>
                          <p><strong>痛点：</strong>目标模糊、缺乏量化指标、执行路径不清晰</p>
                          <p><strong>解决方案：</strong>建立SMART目标体系，制定详细实施路线图</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">资源配置优化</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>有限资源需要在多个战略方向间合理分配</p>
                          <p><strong>关键流程：</strong>需求评估→优先级排序→资源分配→效果监控</p>
                          <p><strong>痛点：</strong>资源分散、配置不当、投入产出比低</p>
                          <p><strong>解决方案：</strong>建立资源配置模型，实施动态调整机制</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">竞争策略分析</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>市场竞争激烈，需要制定差异化竞争策略</p>
                          <p><strong>关键流程：</strong>竞争分析→优势识别→策略制定→执行跟踪</p>
                          <p><strong>痛点：</strong>竞争信息不足、策略同质化、响应速度慢</p>
                          <p><strong>解决方案：</strong>建立竞争情报系统，制定敏捷响应机制</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'goal-setting' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-orange-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">SMART目标制定</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>企业需要制定具体、可衡量、可实现的目标体系</p>
                          <p><strong>关键流程：</strong>目标分析→SMART化→指标设定→责任分配</p>
                          <p><strong>痛点：</strong>目标模糊、缺乏量化、时间节点不明确</p>
                          <p><strong>解决方案：</strong>建立SMART目标框架，确保目标的可执行性</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">目标分解与对齐</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>战略目标需要层层分解到各部门和个人</p>
                          <p><strong>关键流程：</strong>目标拆解→层级对齐→权重分配→协同机制</p>
                          <p><strong>痛点：</strong>目标不一致、权责不清、协同困难</p>
                          <p><strong>解决方案：</strong>建立目标分解体系，确保上下级目标对齐</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">目标跟踪与评估</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>需要实时监控目标执行进度和效果</p>
                          <p><strong>关键流程：</strong>进度监控→偏差分析→调整优化→结果评估</p>
                          <p><strong>痛点：</strong>缺乏实时数据、调整滞后、评估不客观</p>
                          <p><strong>解决方案：</strong>建立目标监控仪表板，实现动态跟踪评估</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'development-direction' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-orange-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">发展方向规划</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>企业需要明确未来发展方向和重点领域</p>
                          <p><strong>关键流程：</strong>趋势分析→机会识别→方向选择→路径规划</p>
                          <p><strong>痛点：</strong>方向不明确、机会把握不准、路径选择困难</p>
                          <p><strong>解决方案：</strong>建立趋势分析体系，制定发展路线图</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">创新驱动发展</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>通过技术创新和模式创新推动企业发展</p>
                          <p><strong>关键流程：</strong>创新需求→研发投入→成果转化→价值实现</p>
                          <p><strong>痛点：</strong>创新投入不足、转化率低、价值难以量化</p>
                          <p><strong>解决方案：</strong>建立创新管理体系，完善激励机制</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-violet-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">可持续发展</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>平衡经济效益与社会责任，实现可持续发展</p>
                          <p><strong>关键流程：</strong>ESG评估→目标设定→措施实施→效果评价</p>
                          <p><strong>痛点：</strong>短期利益与长期发展冲突、ESG标准不清晰</p>
                          <p><strong>解决方案：</strong>建立ESG管理框架，制定可持续发展战略</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'procurement-strategy' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-orange-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商选择策略</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>新产品导入或现有供应商无法满足需求</p>
                          <p><strong>关键流程：</strong>市场调研→供应商识别→能力评估→商务谈判</p>
                          <p><strong>痛点：</strong>供应商信息不透明，评估标准不统一</p>
                          <p><strong>解决方案：</strong>建立供应商数据库，制定标准化评估体系</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">成本控制策略</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>成本压力增大，需要降本增效</p>
                          <p><strong>关键流程：</strong>成本分析→降本目标设定→策略制定→执行监控</p>
                          <p><strong>痛点：</strong>成本结构不清晰，降本措施缺乏系统性</p>
                          <p><strong>解决方案：</strong>建立成本模型，实施分类降本策略</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">风险管控策略</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>供应链风险增加，需要提升抗风险能力</p>
                          <p><strong>关键流程：</strong>风险识别→风险评估→应对策略→监控预警</p>
                          <p><strong>痛点：</strong>风险预警不及时，应急响应能力不足</p>
                          <p><strong>解决方案：</strong>建立风险预警机制，制定应急预案</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'development-direction' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">发展目标达成率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量发展方向规划的执行效果和目标实现程度</p>
                          <p><strong>定义：</strong>已完成发展目标数量占总目标数量的比例</p>
                          <p><strong>计算公式：</strong>已达成目标数 / 总目标数 × 100%</p>
                          <p><strong>目标值：</strong>≥80%（年度）</p>
                          <p><strong>数据来源：</strong>发展规划系统、绩效考核系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">创新投入比例</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估企业对未来发展的投资力度</p>
                          <p><strong>定义：</strong>创新研发投入占总收入的比例</p>
                          <p><strong>计算公式：</strong>创新投入金额 / 总收入 × 100%</p>
                          <p><strong>目标值：</strong>≥5%（年度）</p>
                          <p><strong>数据来源：</strong>财务系统、研发管理系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">市场拓展速度</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>监控市场扩张和业务发展的速度</p>
                          <p><strong>定义：</strong>新市场、新产品的拓展进度</p>
                          <p><strong>计算公式：</strong>新增市场数 / 计划拓展市场数 × 100%</p>
                          <p><strong>目标值：</strong>≥90%（季度）</p>
                          <p><strong>数据来源：</strong>市场拓展系统、销售管理系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-amber-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">可持续发展指数</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估企业长期发展的可持续性</p>
                          <p><strong>定义：</strong>综合环境、社会、治理等因素的发展指数</p>
                          <p><strong>计算公式：</strong>ESG各维度得分的加权平均</p>
                          <p><strong>目标值：</strong>≥75分（年度）</p>
                          <p><strong>数据来源：</strong>ESG评估系统、可持续发展报告</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'cost-reduction' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/08-降本措施.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'cost-reduction' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-orange-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">成本分析策略</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>成本结构复杂，需要精准识别降本机会</p>
                          <p><strong>关键流程：</strong>成本拆解→基准对比→机会识别→优先级排序</p>
                          <p><strong>痛点：</strong>成本数据不准确，分析维度单一</p>
                          <p><strong>解决方案：</strong>建立成本模型，多维度成本分析</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商谈判策略</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>供应商议价能力强，谈判空间有限</p>
                          <p><strong>关键流程：</strong>谈判准备→策略制定→谈判执行→结果评估</p>
                          <p><strong>痛点：</strong>谈判筹码不足，缺乏专业技巧</p>
                          <p><strong>解决方案：</strong>建立谈判工具包，培养谈判能力</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">流程优化策略</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>背景：</strong>采购流程冗长，效率低下</p>
                          <p><strong>关键流程：</strong>流程梳理→瓶颈识别→优化设计→效果验证</p>
                          <p><strong>痛点：</strong>流程复杂，审批环节多</p>
                          <p><strong>解决方案：</strong>简化流程，数字化改造</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'procurement-process' && (
                  <>
                    {/* 业务流程模块 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                        业务流程
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/09-采购流程.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    </motion.div>

                    {/* 主要业务场景模块 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-blue-400" size={20} />
                        主要业务场景
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                        <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                          <h3 className="text-lg font-semibold text-white mb-3">需求管理流程</h3>
                          <div className="space-y-2 text-sm text-gray-300">
                            <p><strong>背景：</strong>需求不规范，采购计划性差</p>
                            <p><strong>关键流程：</strong>需求收集→需求审核→需求整合→采购计划</p>
                            <p><strong>痛点：</strong>需求变更频繁，缺乏统一标准</p>
                            <p><strong>解决方案：</strong>建立需求管理体系，规范需求流程</p>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20">
                          <h3 className="text-lg font-semibold text-white mb-3">供应商管理流程</h3>
                          <div className="space-y-2 text-sm text-gray-300">
                            <p><strong>背景：</strong>供应商管理分散，缺乏统一标准</p>
                            <p><strong>关键流程：</strong>供应商准入→绩效评估→关系维护→退出管理</p>
                            <p><strong>痛点：</strong>评估标准不一，管理效率低</p>
                            <p><strong>解决方案：</strong>建立供应商管理平台，标准化管理</p>
                          </div>
                        </div>
                        <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                          <h3 className="text-lg font-semibold text-white mb-3">合同管理流程</h3>
                          <div className="space-y-2 text-sm text-gray-300">
                            <p><strong>背景：</strong>合同管理不规范，风险控制不足</p>
                            <p><strong>关键流程：</strong>合同起草→审核审批→执行监控→变更管理</p>
                            <p><strong>痛点：</strong>合同条款不完善，执行监控缺失</p>
                            <p><strong>解决方案：</strong>建立合同模板库，完善监控机制</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}

                {/* 数据指标板块 - 根据不同模块显示不同指标 */}
                {module?.id === 'strategy-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">战略目标达成率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量战略规划执行效果和目标实现程度</p>
                          <p><strong>定义：</strong>已完成战略目标数量占总目标数量的比例</p>
                          <p><strong>计算公式：</strong>已达成目标数 / 总目标数 × 100%</p>
                          <p><strong>目标值：</strong>≥85%（季度）</p>
                          <p><strong>数据来源：</strong>战略管理系统、绩效考核系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">资源配置效率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估资源分配的合理性和使用效率</p>
                          <p><strong>定义：</strong>资源投入产出比和配置优化程度</p>
                          <p><strong>计算公式：</strong>实际产出 / 资源投入 × 权重系数</p>
                          <p><strong>目标值：</strong>≥1.2（季度）</p>
                          <p><strong>数据来源：</strong>资源管理系统、财务系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">战略执行进度</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>监控战略实施的时间进度和里程碑完成情况</p>
                          <p><strong>定义：</strong>战略项目按计划完成的进度百分比</p>
                          <p><strong>计算公式：</strong>已完成里程碑数 / 计划里程碑数 × 100%</p>
                          <p><strong>目标值：</strong>≥90%（月度）</p>
                          <p><strong>数据来源：</strong>项目管理系统、进度跟踪系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-amber-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">市场竞争力指数</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估企业在市场中的竞争地位和优势</p>
                          <p><strong>定义：</strong>综合市场份额、品牌影响力等因素的指数</p>
                          <p><strong>计算公式：</strong>市场份额×0.4 + 品牌价值×0.3 + 创新能力×0.3</p>
                          <p><strong>目标值：</strong>≥75分（年度）</p>
                          <p><strong>数据来源：</strong>市场调研、品牌评估、创新统计</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'goal-setting' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">目标达成率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量目标设定和执行的有效性</p>
                          <p><strong>定义：</strong>在规定时间内完成的目标占总目标的比例</p>
                          <p><strong>计算公式：</strong>已完成目标数 / 总目标数 × 100%</p>
                          <p><strong>目标值：</strong>≥90%（季度）</p>
                          <p><strong>数据来源：</strong>目标管理系统、绩效考核系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">目标对齐度</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估各层级目标的一致性和协同性</p>
                          <p><strong>定义：</strong>下级目标与上级目标匹配程度的评分</p>
                          <p><strong>计算公式：</strong>对齐目标数 / 总目标数 × 权重系数</p>
                          <p><strong>目标值：</strong>≥8.5分（满分10分）</p>
                          <p><strong>数据来源：</strong>目标管理系统、组织架构系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">目标执行进度</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>监控目标执行的时间进度和里程碑完成情况</p>
                          <p><strong>定义：</strong>目标按计划完成的进度百分比</p>
                          <p><strong>计算公式：</strong>已完成里程碑数 / 计划里程碑数 × 100%</p>
                          <p><strong>目标值：</strong>≥85%（月度）</p>
                          <p><strong>数据来源：</strong>项目管理系统、进度跟踪系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">目标质量评分</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估目标设定的SMART程度和可执行性</p>
                          <p><strong>定义：</strong>目标在具体性、可衡量性等维度的综合评分</p>
                          <p><strong>计算公式：</strong>SMART各维度得分的加权平均</p>
                          <p><strong>目标值：</strong>≥8.0分（满分10分）</p>
                          <p><strong>数据来源：</strong>目标评估系统、质量管理系统</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'procurement-strategy' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">采购成本节约率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量采购策略的成本控制效果</p>
                          <p><strong>定义：</strong>通过采购策略实现的成本节约比例</p>
                          <p><strong>计算公式：</strong>(预算成本 - 实际成本) / 预算成本 × 100%</p>
                          <p><strong>目标值：</strong>≥3%（季度）</p>
                          <p><strong>数据来源：</strong>采购系统、财务系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商响应及时率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估供应商配合度和市场响应能力</p>
                          <p><strong>定义：</strong>供应商在规定时间内响应询价的比例</p>
                          <p><strong>计算公式：</strong>及时响应供应商数 / 询价供应商总数 × 100%</p>
                          <p><strong>目标值：</strong>≥95%（月度）</p>
                          <p><strong>数据来源：</strong>采购管理系统、供应商门户</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商集中度</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估供应链风险分散程度</p>
                          <p><strong>定义：</strong>主要供应商采购额占总采购额的比例</p>
                          <p><strong>计算公式：</strong>前5大供应商采购额 / 总采购额 × 100%</p>
                          <p><strong>目标值：</strong>60-80%（季度）</p>
                          <p><strong>数据来源：</strong>采购系统、供应商管理系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-amber-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">采购ROI</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量采购投入产出效率</p>
                          <p><strong>定义：</strong>采购活动带来的投资回报率</p>
                          <p><strong>计算公式：</strong>(采购节约金额 - 采购成本) / 采购成本 × 100%</p>
                          <p><strong>目标值：</strong>≥15%（年度）</p>
                          <p><strong>数据来源：</strong>财务系统、成本核算系统</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'cost-reduction' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">成本节约率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量成本降低策略的实际效果</p>
                          <p><strong>定义：</strong>通过成本降低措施实现的节约比例</p>
                          <p><strong>计算公式：</strong>(基准成本 - 实际成本) / 基准成本 × 100%</p>
                          <p><strong>目标值：</strong>≥5%（季度）</p>
                          <p><strong>数据来源：</strong>成本核算系统、财务系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">采购效率提升率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估流程优化对效率的改善程度</p>
                          <p><strong>定义：</strong>采购流程效率相比基准期的提升比例</p>
                          <p><strong>计算公式：</strong>(当前效率 - 基准效率) / 基准效率 × 100%</p>
                          <p><strong>目标值：</strong>≥20%（年度）</p>
                          <p><strong>数据来源：</strong>采购管理系统、流程监控系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商成本竞争力</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估供应商在成本方面的竞争优势</p>
                          <p><strong>定义：</strong>供应商成本水平相对市场基准的竞争力评分</p>
                          <p><strong>计算公式：</strong>综合成本评分（价格、质量、服务等维度）</p>
                          <p><strong>目标值：</strong>≥8.5分（满分10分）</p>
                          <p><strong>数据来源：</strong>供应商评估系统、市场调研数据</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-amber-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">总体拥有成本TCO</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>全面衡量采购决策的长期成本影响</p>
                          <p><strong>定义：</strong>包含采购、使用、维护等全生命周期成本</p>
                          <p><strong>计算公式：</strong>采购成本 + 运营成本 + 维护成本 + 处置成本</p>
                          <p><strong>目标值：</strong>较预算节省≥10%</p>
                          <p><strong>数据来源：</strong>ERP系统、成本管理系统</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'procurement-process' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">采购周期时间</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量采购流程的执行效率</p>
                          <p><strong>定义：</strong>从需求提出到采购完成的平均时间</p>
                          <p><strong>计算公式：</strong>总采购周期时间 / 采购订单数量</p>
                          <p><strong>目标值：</strong>≤15天（平均）</p>
                          <p><strong>数据来源：</strong>采购管理系统、工作流系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">流程合规率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>确保采购活动符合规范要求</p>
                          <p><strong>定义：</strong>按标准流程执行的采购活动比例</p>
                          <p><strong>计算公式：</strong>合规采购订单数 / 总采购订单数 × 100%</p>
                          <p><strong>目标值：</strong>≥95%（月度）</p>
                          <p><strong>数据来源：</strong>流程监控系统、审计系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">采购订单准确率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估采购订单信息的准确性</p>
                          <p><strong>定义：</strong>无错误采购订单占总订单的比例</p>
                          <p><strong>计算公式：</strong>准确订单数 / 总订单数 × 100%</p>
                          <p><strong>目标值：</strong>≥98%（月度）</p>
                          <p><strong>数据来源：</strong>采购系统、质量管理系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-amber-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商交付及时率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估供应商履约能力和流程协同效果</p>
                          <p><strong>定义：</strong>按时交付的采购订单比例</p>
                          <p><strong>计算公式：</strong>按时交付订单数 / 总订单数 × 100%</p>
                          <p><strong>目标值：</strong>≥92%（月度）</p>
                          <p><strong>数据来源：</strong>供应商管理系统、物流系统</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'production-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">生产计划达成率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量生产计划制定和执行的准确性</p>
                          <p><strong>定义：</strong>按计划完成的生产任务占总计划任务的比例</p>
                          <p><strong>计算公式：</strong>实际完成产量 / 计划产量 × 100%</p>
                          <p><strong>目标值：</strong>≥95%（月度）</p>
                          <p><strong>数据来源：</strong>生产管理系统、MES系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">产能利用率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估生产资源的有效利用程度</p>
                          <p><strong>定义：</strong>实际产能使用量与可用产能的比率</p>
                          <p><strong>计算公式：</strong>实际产出 / 最大产能 × 100%</p>
                          <p><strong>目标值：</strong>80-90%（月度）</p>
                          <p><strong>数据来源：</strong>产能管理系统、设备监控系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">生产周期时间</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量生产效率和响应速度</p>
                          <p><strong>定义：</strong>从生产开始到产品完成的平均时间</p>
                          <p><strong>计算公式：</strong>总生产时间 / 生产批次数</p>
                          <p><strong>目标值：</strong>≤标准周期×1.1（批次）</p>
                          <p><strong>数据来源：</strong>生产执行系统、工艺管理系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-amber-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">计划变更频率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估生产计划的稳定性和预测准确性</p>
                          <p><strong>定义：</strong>生产计划变更次数与总计划数的比率</p>
                          <p><strong>计算公式：</strong>计划变更次数 / 总计划数 × 100%</p>
                          <p><strong>目标值：</strong>≤15%（月度）</p>
                          <p><strong>数据来源：</strong>计划管理系统、变更管理系统</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'demand-forecasting' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/06-需求预测.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'demand-forecasting' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">季节性需求预测</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">背景：</span>
                            <span className="text-gray-300">产品需求存在明显季节性波动，传统预测方法难以准确把握</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">季节性分析→趋势分解→模式识别→预测调整</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">痛点：</span>
                            <span className="text-gray-300">季节性因素复杂，预测偏差大，库存积压或缺货</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">运用时间序列分解和季节性调整算法提升预测精度</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">新产品需求预测</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-amber-300 font-medium">背景：</span>
                            <span className="text-gray-300">新产品缺乏历史数据，需求预测困难，影响上市策略</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">市场调研→类比分析→专家判断→模型预测</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">痛点：</span>
                            <span className="text-gray-300">数据不足，预测不确定性高，决策风险大</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">结合市场调研、类比产品和专家经验的混合预测方法</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-violet-500/20 hover:border-violet-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">异常需求识别</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-violet-300 font-medium">背景：</span>
                            <span className="text-gray-300">市场突发事件导致需求异常波动，影响预测准确性</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">异常检测→原因分析→影响评估→预测调整</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">痛点：</span>
                            <span className="text-gray-300">异常识别滞后，应对措施不及时，损失扩大</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立实时监控和预警机制，快速识别和响应异常需求</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'demand-forecasting' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">预测准确率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量需求预测模型的准确性和可靠性</p>
                          <p><strong>定义：</strong>预测值与实际需求值的偏差在可接受范围内的比例</p>
                          <p><strong>计算公式：</strong>|预测值-实际值|/实际值≤10%的预测次数/总预测次数×100%</p>
                          <p><strong>目标值：</strong>≥85%（月度）</p>
                          <p><strong>数据来源：</strong>预测系统、销售系统、库存系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">预测偏差率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估预测结果与实际需求的偏离程度</p>
                          <p><strong>定义：</strong>预测值与实际值的平均绝对偏差率</p>
                          <p><strong>计算公式：</strong>Σ|预测值-实际值|/实际值/预测次数×100%</p>
                          <p><strong>目标值：</strong>≤15%（月度）</p>
                          <p><strong>数据来源：</strong>需求预测系统、实际销售数据</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">预测响应时间</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>衡量预测系统的响应速度和时效性</p>
                          <p><strong>定义：</strong>从数据输入到生成预测结果的平均时间</p>
                          <p><strong>计算公式：</strong>总预测处理时间/预测任务数量</p>
                          <p><strong>目标值：</strong>≤2小时（单次）</p>
                          <p><strong>数据来源：</strong>预测系统日志、性能监控系统</p>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-rose-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-rose-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">季节性识别率</h3>
                        <div className="space-y-2 text-sm text-gray-300">
                          <p><strong>业务价值：</strong>评估模型识别和处理季节性需求变化的能力</p>
                          <p><strong>定义：</strong>正确识别季节性模式的产品占总分析产品的比例</p>
                          <p><strong>计算公式：</strong>正确识别季节性产品数/总分析产品数×100%</p>
                          <p><strong>目标值：</strong>≥90%（季度）</p>
                          <p><strong>数据来源：</strong>历史销售数据、季节性分析系统</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'supplier-classification' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商分类覆盖率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-blue-400 font-medium">业务价值：</span>
                            <span>衡量供应商分类体系的完整性和覆盖程度</span>
                          </div>
                          <div>
                            <span className="text-blue-400 font-medium">定义：</span>
                            <span>已分类供应商数量占总供应商数量的比例</span>
                          </div>
                          <div>
                            <span className="text-blue-400 font-medium">计算公式：</span>
                            <span>已分类供应商数 / 总供应商数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-blue-400 font-medium">目标值：</span>
                            <span>&ge; 95%</span>
                          </div>
                          <div>
                            <span className="text-blue-400 font-medium">数据来源：</span>
                            <span>供应商管理系统、分类管理模块</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">战略供应商占比</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-purple-400 font-medium">业务价值：</span>
                            <span>反映供应商结构优化程度和战略合作深度</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">定义：</span>
                            <span>战略供应商数量占总供应商数量的比例</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">计算公式：</span>
                            <span>战略供应商数 / 总供应商数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">目标值：</span>
                            <span>15-25%</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">数据来源：</span>
                            <span>供应商评估系统、战略合作管理模块</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">分类准确率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-green-400 font-medium">业务价值：</span>
                            <span>评估供应商分类的准确性和科学性</span>
                          </div>
                          <div>
                            <span className="text-green-400 font-medium">定义：</span>
                            <span>正确分类的供应商数量占已分类供应商总数的比例</span>
                          </div>
                          <div>
                            <span className="text-green-400 font-medium">计算公式：</span>
                            <span>正确分类供应商数 / 已分类供应商总数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-green-400 font-medium">目标值：</span>
                            <span>&ge; 90%</span>
                          </div>
                          <div>
                            <span className="text-green-400 font-medium">数据来源：</span>
                            <span>分类审核系统、质量管理模块</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">分类调整频率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-orange-400 font-medium">业务价值：</span>
                            <span>反映供应商分类体系的动态管理能力</span>
                          </div>
                          <div>
                            <span className="text-orange-400 font-medium">定义：</span>
                            <span>单位时间内供应商分类调整的次数</span>
                          </div>
                          <div>
                            <span className="text-orange-400 font-medium">计算公式：</span>
                            <span>分类调整次数 / 统计周期（月）</span>
                          </div>
                          <div>
                            <span className="text-orange-400 font-medium">目标值：</span>
                            <span>2-5次/月</span>
                          </div>
                          <div>
                            <span className="text-orange-400 font-medium">数据来源：</span>
                            <span>分类变更记录、动态管理系统</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'supplier-evaluation' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商评估覆盖率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-indigo-400 font-medium">业务价值：</span>
                            <span>衡量供应商评估工作的全面性和系统性</span>
                          </div>
                          <div>
                            <span className="text-indigo-400 font-medium">定义：</span>
                            <span>已完成评估的供应商数量占总供应商数量的比例</span>
                          </div>
                          <div>
                            <span className="text-indigo-400 font-medium">计算公式：</span>
                            <span>已评估供应商数 / 总供应商数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-indigo-400 font-medium">目标值：</span>
                            <span>&ge; 98%</span>
                          </div>
                          <div>
                            <span className="text-indigo-400 font-medium">数据来源：</span>
                            <span>供应商评估系统、评估记录数据库</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">供应商平均评分</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-teal-400 font-medium">业务价值：</span>
                            <span>反映供应商整体质量水平和管理成效</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">定义：</span>
                            <span>所有供应商评估得分的加权平均值</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">计算公式：</span>
                            <span>Σ(供应商评分 × 权重) / 供应商总数</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">目标值：</span>
                            <span>&ge; 80分</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">数据来源：</span>
                            <span>评估打分系统、绩效管理平台</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">评估及时率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-amber-400 font-medium">业务价值：</span>
                            <span>衡量评估工作的时效性和执行效率</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">定义：</span>
                            <span>按时完成评估的供应商数量占应评估供应商总数的比例</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">计算公式：</span>
                            <span>按时完成评估数 / 应评估供应商总数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">目标值：</span>
                            <span>&ge; 95%</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">数据来源：</span>
                            <span>评估计划系统、时间管理模块</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-rose-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-rose-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">高风险供应商比例</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-rose-400 font-medium">业务价值：</span>
                            <span>识别供应链风险集中度，指导风险管控策略</span>
                          </div>
                          <div>
                            <span className="text-rose-400 font-medium">定义：</span>
                            <span>被评定为高风险等级的供应商数量占总供应商数量的比例</span>
                          </div>
                          <div>
                            <span className="text-rose-400 font-medium">计算公式：</span>
                            <span>高风险供应商数 / 总供应商数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-rose-400 font-medium">目标值：</span>
                            <span>&le; 10%</span>
                          </div>
                          <div>
                            <span className="text-rose-400 font-medium">数据来源：</span>
                            <span>风险评估系统、供应商风险档案</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'manufacturing-process' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/13-制造流程.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {module?.id === 'process-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/14-工艺管控.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'process-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">实时过程监控</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-indigo-300 font-medium">背景：</span>
                            <span className="text-gray-300">生产过程参数波动，质量稳定性差</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">参数采集→实时监控→趋势分析→预警处理</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">痛点：</span>
                            <span className="text-gray-300">过程数据不透明，异常发现滞后</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">部署SPC系统，建立实时监控看板</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">自动化控制优化</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-teal-300 font-medium">背景：</span>
                            <span className="text-gray-300">人工控制精度低，响应速度慢</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">参数设定→自动调节→反馈控制→优化调整</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">痛点：</span>
                            <span className="text-gray-300">控制算法不优化，系统稳定性差</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">升级PLC系统，优化控制算法</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-rose-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-rose-500/20 hover:border-rose-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">质量控制管理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-rose-300 font-medium">背景：</span>
                            <span className="text-gray-300">质量控制点分散，标准执行不一致</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">质量计划→过程检验→数据分析→改进措施</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">痛点：</span>
                            <span className="text-gray-300">检验标准不统一，质量追溯困难</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立QMS系统，标准化质量流程</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'process-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">过程能力指数(Cpk)</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估过程稳定性和质量控制能力</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">过程输出满足规格要求的能力指标</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">Cpk = min(Cpu, Cpl)</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥1.33</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">SPC系统、质量检测数据</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">控制图异常率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-green-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">监控过程稳定性，及时发现异常</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">定义：</span>
                            <span className="text-gray-300">控制图中超出控制限的点数占比</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">异常点数/总测量点数×100%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤3%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">SPC控制图、过程监控系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">自动化控制率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">提升控制精度，降低人工干预</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">自动控制参数占总控制参数比例</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">自动控制参数数/总参数数×100%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥85%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">PLC系统、DCS系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">过程响应时间</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估控制系统响应速度和效率</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">定义：</span>
                            <span className="text-gray-300">从参数偏差到控制动作的平均时间</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">Σ(控制响应时间)/控制次数</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤30秒</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">控制系统日志、SCADA系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'capacity-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/15-产能规划.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'capacity-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-4 sm:p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">产能需求预测</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-cyan-300 font-medium">背景：</span>
                            <span className="text-gray-300">市场需求波动大，产能规划缺乏科学依据</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">需求收集→数据分析→模型预测→方案制定</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">痛点：</span>
                            <span className="text-gray-300">预测准确性低，产能配置不合理</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立需求预测模型，优化产能配置</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">瓶颈识别优化</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">背景：</span>
                            <span className="text-gray-300">生产瓶颈制约整体产能提升</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">瓶颈识别→原因分析→改善方案→效果验证</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">痛点：</span>
                            <span className="text-gray-300">瓶颈点不明确，改善效果不显著</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">应用TOC理论，系统性消除瓶颈</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">设备投资决策</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-amber-300 font-medium">背景：</span>
                            <span className="text-gray-300">设备投资决策缺乏量化分析支撑</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">需求评估→方案比较→投资分析→决策执行</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">痛点：</span>
                            <span className="text-gray-300">投资回报率不明确，决策风险高</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立投资评估模型，量化决策依据</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'capacity-planning' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">产能利用率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量设备和人员的有效利用程度</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">实际产出与最大产能的比值</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">实际产量 ÷ 设计产能 × 100%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥85%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">生产管理系统、设备监控系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">产能缺口率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">识别产能不足的程度和风险</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">定义：</span>
                            <span className="text-gray-300">需求产能与现有产能的差值比例</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">(需求产能 - 现有产能) ÷ 需求产能 × 100%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤10%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">需求预测系统、产能管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">产能扩展周期</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估产能扩展的响应速度</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">从决策到产能投产的平均时间</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">Σ(投产日期 - 决策日期) ÷ 项目数量</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤6个月</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">项目管理系统、投资管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-amber-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">产能投资回报率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-amber-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量产能投资的经济效益</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">定义：</span>
                            <span className="text-gray-300">产能投资带来的年化收益率</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">(年净收益 - 年投资成本) ÷ 总投资额 × 100%</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥15%</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">财务系统、成本核算系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'inventory-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/16-库存控制.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'inventory-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">智能补货管理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-indigo-300 font-medium">背景：</span>
                            <span className="text-gray-300">传统补货依赖人工经验，缺乏科学依据</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">需求预测→安全库存→补货点计算→自动补货</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">痛点：</span>
                            <span className="text-gray-300">库存积压或缺货，资金占用过高</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立智能补货算法，优化库存水平</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">呆滞库存处理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-teal-300 font-medium">背景：</span>
                            <span className="text-gray-300">呆滞库存占用大量资金，影响现金流</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">呆滞识别→原因分析→处理策略→执行跟踪</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">痛点：</span>
                            <span className="text-gray-300">呆滞库存难以及时发现和处理</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立呆滞预警机制，制定处理策略</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-rose-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-rose-500/20 hover:border-rose-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">库存成本优化</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-rose-300 font-medium">背景：</span>
                            <span className="text-gray-300">库存成本居高不下，影响企业盈利</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">成本分析→优化方案→实施执行→效果评估</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">痛点：</span>
                            <span className="text-gray-300">库存成本构成不清晰，优化方向不明</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">精细化成本核算，系统性成本优化</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'inventory-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">库存周转率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量库存管理效率和资金利用率</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">一定期间内库存周转的次数</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">销售成本 ÷ 平均库存价值</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥12次/年</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">ERP系统、财务系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">库存准确率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-green-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">确保库存数据的真实性和可靠性</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">定义：</span>
                            <span className="text-gray-300">系统库存与实际库存的一致程度</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">准确库存SKU数 ÷ 总SKU数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥99%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">WMS系统、盘点记录</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">呆滞库存率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">识别资金占用风险，优化库存结构</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">超过设定期限未动用库存的比例</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">呆滞库存金额 ÷ 总库存金额 × 100%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤5%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">库存管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">缺货率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">保障供应连续性，提升客户满意度</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">定义：</span>
                            <span className="text-gray-300">发生缺货的SKU占总SKU的比例</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">缺货SKU数 ÷ 总SKU数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤2%</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">销售系统、库存系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'material-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/17-物料管理.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'material-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">物料主数据管理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">背景：</span>
                            <span className="text-gray-300">物料信息不统一，影响采购和生产效率</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">物料编码→属性定义→数据维护→质量审核</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">痛点：</span>
                            <span className="text-gray-300">一物多码、信息不准确、维护困难</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立统一物料编码体系和数据标准</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">物料需求预测</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-amber-300 font-medium">背景：</span>
                            <span className="text-gray-300">需求预测不准确，导致库存失衡</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">历史分析→趋势预测→需求计算→计划调整</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">痛点：</span>
                            <span className="text-gray-300">预测精度低，缺乏科学方法</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">运用统计模型和AI算法提升预测精度</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-violet-500/20 hover:border-violet-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">替代物料管理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-violet-300 font-medium">背景：</span>
                            <span className="text-gray-300">主要物料缺货时缺乏替代方案</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">替代识别→技术验证→成本评估→方案确认</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">痛点：</span>
                            <span className="text-gray-300">替代关系不清晰，应急响应慢</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立替代物料库和快速切换机制</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'material-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">物料数据准确率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">确保物料信息准确性，提升运营效率</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">物料主数据信息准确的比例</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">准确物料数 / 总物料数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥98%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">物料主数据系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">物料标准化率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">减少物料种类，降低管理复杂度</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">定义：</span>
                            <span className="text-gray-300">标准化物料占总物料的比例</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">标准化物料数 / 总物料数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥85%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">物料分类管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">需求预测精度</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-amber-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">提高计划准确性，优化库存水平</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">定义：</span>
                            <span className="text-gray-300">预测需求与实际需求的匹配程度</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">(1 - |预测值-实际值|/实际值) × 100%</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥80%</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">需求预测系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-violet-500/20 hover:border-violet-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">替代物料覆盖率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-violet-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">提升供应链韧性，降低断供风险</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">定义：</span>
                            <span className="text-gray-300">有替代方案的物料占关键物料的比例</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">有替代方案物料数 / 关键物料数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥90%</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">替代物料管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'turnover-optimization' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/18-周转优化.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'turnover-optimization' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-4 sm:p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">库存周转优化</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-cyan-300 font-medium">背景：</span>
                            <span className="text-gray-300">库存积压严重，资金占用过多</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">库存分析→ABC分类→周转策略→执行监控</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">痛点：</span>
                            <span className="text-gray-300">呆滞库存多，周转率低，成本高</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立动态库存管理和快速周转机制</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-rose-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-rose-500/20 hover:border-rose-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">应收账款管理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-rose-300 font-medium">背景：</span>
                            <span className="text-gray-300">应收账款回收周期长，影响现金流</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">账龄分析→催收策略→风险评估→回收执行</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">痛点：</span>
                            <span className="text-gray-300">回收效率低，坏账风险高</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立智能催收体系和信用管理机制</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">固定资产周转</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-indigo-300 font-medium">背景：</span>
                            <span className="text-gray-300">设备利用率不高，投资回报率低</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">利用率分析→产能优化→设备调配→效益评估</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">痛点：</span>
                            <span className="text-gray-300">设备闲置，维护成本高</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">实施设备共享和柔性生产模式</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'turnover-optimization' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">库存周转率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量库存管理效率和资金利用率</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">定义：</span>
                            <span className="text-gray-300">一定期间内库存周转的次数</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">销售成本÷平均库存金额</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥12次/年</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">ERP系统、财务系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">应收账款周转率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">反映应收账款回收速度和质量</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">销售收入与平均应收账款的比率</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">销售收入÷平均应收账款</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥8次/年</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">财务系统、CRM系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">固定资产周转率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估固定资产利用效率和投资回报</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">销售收入与平均固定资产净值的比率</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">销售收入÷平均固定资产净值</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥2.5次/年</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">财务系统、资产管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">总资产周转率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">综合反映企业资产运营效率</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">定义：</span>
                            <span className="text-gray-300">销售收入与平均总资产的比率</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">销售收入÷平均总资产</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥1.2次/年</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">财务系统、会计报表</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'quality-standards' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/19-质量体系.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'quality-standards' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">产品质量标准制定</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">背景：</span>
                            <span className="text-gray-300">产品质量要求不明确，缺乏统一标准</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">需求调研→标准设计→专家评审→标准发布</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">痛点：</span>
                            <span className="text-gray-300">标准缺失，质量不稳定，客户投诉多</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立完善的产品质量标准体系</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-violet-500/20 hover:border-violet-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">服务质量标准管理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-violet-300 font-medium">背景：</span>
                            <span className="text-gray-300">服务质量参差不齐，客户满意度低</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">服务分析→标准制定→培训实施→质量监控</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">痛点：</span>
                            <span className="text-gray-300">服务不规范，响应时间长，处理效率低</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">制定服务标准和SLA管理体系</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">质量体系认证</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-amber-300 font-medium">背景：</span>
                            <span className="text-gray-300">需要通过ISO等质量体系认证</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">体系建设→文件编制→内审培训→外审认证</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">痛点：</span>
                            <span className="text-gray-300">认证要求复杂，文件繁多，维护困难</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立标准化质量管理体系和认证流程</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'quality-standards' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">质量标准覆盖率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量质量标准体系完整性</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">已制定标准的产品/服务占比</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">已制定标准数量/总产品服务数量×100%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥95%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">质量管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">标准执行合规率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估标准执行效果</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">定义：</span>
                            <span className="text-gray-300">符合质量标准的产品/服务比例</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">合规产品数量/检测产品总数×100%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥98%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">质检系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">标准更新及时率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">确保标准与时俱进</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">按时更新的标准占比</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">按时更新标准数/应更新标准数×100%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥90%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">标准管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20 hover:border-amber-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">质量认证通过率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-amber-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">体现质量体系成熟度</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">定义：</span>
                            <span className="text-gray-300">通过认证的体系占比</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">通过认证数量/申请认证数量×100%</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥95%</span>
                          </div>
                          <div>
                            <span className="text-amber-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">认证机构</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'testing-process' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/20-检验标准.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'testing-process' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-4 sm:p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">功能测试管理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-cyan-300 font-medium">背景：</span>
                            <span className="text-gray-300">产品功能复杂，需要全面测试验证</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">用例设计→环境搭建→执行测试→结果分析</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">痛点：</span>
                            <span className="text-gray-300">测试覆盖不全，缺陷发现滞后，回归测试耗时</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立完善的功能测试体系和自动化框架</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">性能测试优化</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-indigo-300 font-medium">背景：</span>
                            <span className="text-gray-300">系统性能要求高，需要压力测试验证</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">场景建模→负载设计→压测执行→性能调优</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">痛点：</span>
                            <span className="text-gray-300">性能瓶颈难定位，测试环境不真实</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">构建性能测试平台和监控体系</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-rose-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-rose-500/20 hover:border-rose-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">自动化测试建设</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-rose-300 font-medium">背景：</span>
                            <span className="text-gray-300">手工测试效率低，重复工作多</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">工具选型→脚本开发→平台集成→持续优化</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">痛点：</span>
                            <span className="text-gray-300">自动化覆盖率低，维护成本高</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立分层自动化测试体系</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'testing-process' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">测试覆盖率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量测试完整性和质量保障程度</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">定义：</span>
                            <span className="text-gray-300">已测试功能点占总功能点的比例</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">已测试功能点数 / 总功能点数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥95%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">测试管理系统、需求管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">缺陷发现率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估测试有效性和质量控制能力</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">测试阶段发现的缺陷占总缺陷的比例</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">测试发现缺陷数 / 总缺陷数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥85%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">缺陷管理系统、生产监控系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">自动化测试率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">提升测试效率和回归测试能力</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">自动化测试用例占总测试用例的比例</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">自动化用例数 / 总用例数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥70%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">自动化测试平台、测试管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">测试执行效率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">优化测试资源配置和项目进度</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">定义：</span>
                            <span className="text-gray-300">单位时间内完成的测试用例数量</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">执行用例数 / 测试总时间</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥20用例/人日</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">测试执行记录、工时统计系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'quality-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/21-持续改进.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'quality-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">进料质量控制</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">背景：</span>
                            <span className="text-gray-300">原材料质量直接影响产品质量</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">供应商评估→进料检验→质量判定→入库放行</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">痛点：</span>
                            <span className="text-gray-300">检验标准不统一，供应商质量不稳定</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立标准化检验体系和供应商质量管理</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">生产过程控制</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">背景：</span>
                            <span className="text-gray-300">生产过程质量波动影响产品一致性</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">工艺监控→在线检测→异常处理→数据记录</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">痛点：</span>
                            <span className="text-gray-300">过程参数难控制，质量问题发现滞后</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">实施SPC统计过程控制和实时监控</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">成品质量检验</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">背景：</span>
                            <span className="text-gray-300">成品质量是客户满意度的关键因素</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">抽样检验→性能测试→外观检查→合格判定</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">痛点：</span>
                            <span className="text-gray-300">检验效率低，漏检风险高</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">优化检验流程和引入自动化检测设备</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'quality-control' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-red-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-red-500/20 hover:border-red-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">质量合格率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-red-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">反映产品质量水平</span>
                          </div>
                          <div>
                            <span className="text-red-300 font-medium">定义：</span>
                            <span className="text-gray-300">合格产品数量占总产品数量的比例</span>
                          </div>
                          <div>
                            <span className="text-red-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">合格产品数/总产品数×100%</span>
                          </div>
                          <div>
                            <span className="text-red-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥99.5%</span>
                          </div>
                          <div>
                            <span className="text-red-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">质量检验系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">客户投诉率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-green-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量客户满意度</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">定义：</span>
                            <span className="text-gray-300">客户投诉数量占销售数量的比例</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">投诉数量/销售数量×100%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤0.1%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">客服系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">返工返修率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估质量控制效果</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">需要返工返修的产品占总产品的比例</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">返工返修数量/总产品数×100%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤2%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">生产管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">质量成本率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">控制质量相关成本</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">质量成本占销售收入的比例</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">质量成本/销售收入×100%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤3%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">财务系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'logistics-network' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/22-配送网络.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'logistics-network' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-4 sm:p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">全国配送网络</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-cyan-300 font-medium">背景：</span>
                            <span className="text-gray-300">覆盖全国市场的配送需求</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">区域划分→节点布局→路径优化→服务覆盖</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">痛点：</span>
                            <span className="text-gray-300">配送成本高，偏远地区覆盖难</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立分层配送网络和合作伙伴体系</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-teal-900/30 to-green-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">跨境物流网络</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-teal-300 font-medium">背景：</span>
                            <span className="text-gray-300">国际贸易和跨境电商发展</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">海外仓布局→清关服务→国际运输→本地配送</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">痛点：</span>
                            <span className="text-gray-300">清关复杂，时效不稳定</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立海外仓网络和专业清关团队</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">应急物流网络</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">背景：</span>
                            <span className="text-gray-300">突发事件和紧急需求响应</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">预警监测→应急启动→资源调配→快速响应</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">痛点：</span>
                            <span className="text-gray-300">响应速度慢，资源调配困难</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立应急预案和快速响应机制</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'logistics-network' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">网络覆盖率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量物流网络的市场覆盖能力</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">已覆盖区域占目标市场的比例</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">已覆盖区域数/目标区域总数×100%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥95%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">网络规划系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">网络利用率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-green-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估物流网络资源使用效率</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">定义：</span>
                            <span className="text-gray-300">实际处理量占网络总容量的比例</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">实际处理量/网络总容量×100%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">目标值：</span>
                            <span className="text-gray-300">75%-85%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">运营管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">网络成本效率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量物流网络的成本控制水平</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">单位货物的网络运营成本</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">网络总成本/处理货物总量</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">同比下降5%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">财务管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">网络响应时间</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">评估物流网络的服务响应能力</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">定义：</span>
                            <span className="text-gray-300">从订单下达到开始配送的平均时间</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">总响应时间/订单总数</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤2小时</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">订单管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'distribution-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/23-运输管理.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'distribution-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-indigo-500/20 hover:border-indigo-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">城市配送网络</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-indigo-300 font-medium">背景：</span>
                            <span className="text-gray-300">城市内高频次、小批量配送需求</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">订单汇集→路径优化→分拣配载→末端配送</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">痛点：</span>
                            <span className="text-gray-300">交通拥堵，配送成本高</span>
                          </div>
                          <div>
                            <span className="text-indigo-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立城市配送中心和智能调度系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">电商配送服务</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">背景：</span>
                            <span className="text-gray-300">电商平台快速发展的配送需求</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">订单接收→库存分配→打包发货→跟踪配送</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">痛点：</span>
                            <span className="text-gray-300">时效要求高，退换货复杂</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立前置仓和逆向物流体系</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-rose-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-rose-500/20 hover:border-rose-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">冷链配送管理</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-rose-300 font-medium">背景：</span>
                            <span className="text-gray-300">生鲜食品和医药产品的温控配送</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">温控预冷→冷链运输→温度监控→交付验收</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">痛点：</span>
                            <span className="text-gray-300">温控要求严格，成本高昂</span>
                          </div>
                          <div>
                            <span className="text-rose-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立全程温控监测和预警系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'distribution-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">配送及时率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量配送服务质量和客户满意度</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">按时配送订单占总订单的比例</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">按时配送订单数 / 总配送订单数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥95%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">配送管理系统、GPS跟踪</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">配送成本率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">控制配送成本，提升盈利能力</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">定义：</span>
                            <span className="text-gray-300">配送成本占销售收入的比例</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">配送总成本 / 销售收入 × 100%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤8%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">财务系统、成本核算</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">配送完好率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">保障货物质量，减少损失和投诉</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">完好配送货物占总配送货物的比例</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">完好配送货物数 / 总配送货物数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥99%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">质检记录、客户反馈</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">车辆利用率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">优化运力配置，提高资源效率</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">定义：</span>
                            <span className="text-gray-300">车辆实际运行时间占可用时间的比例</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">实际运行时间 / 可用时间 × 100%</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥80%</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">车辆管理系统、GPS数据</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'transportation-optimization' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/24-仓储优化.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'transportation-optimization' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-4 sm:p-6 rounded-xl border border-cyan-500/20 hover:border-cyan-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">长途干线运输</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-cyan-300 font-medium">背景：</span>
                            <span className="text-gray-300">跨区域大批量货物运输需求</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">路线规划→运力调配→装载优化→运输执行</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">痛点：</span>
                            <span className="text-gray-300">运输成本高，空载率高</span>
                          </div>
                          <div>
                            <span className="text-cyan-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立干线运输网络和货源整合平台</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-teal-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20 hover:border-teal-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">多式联运优化</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-teal-300 font-medium">背景：</span>
                            <span className="text-gray-300">结合公路、铁路、水运等多种运输方式</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">方式选择→衔接设计→协调调度→全程跟踪</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">痛点：</span>
                            <span className="text-gray-300">衔接复杂，协调困难</span>
                          </div>
                          <div>
                            <span className="text-teal-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">建立一体化运输协调平台</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-violet-500/20 hover:border-violet-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">智能调度系统</h3>
                        <div className="space-y-3 text-sm">
                          <div>
                            <span className="text-violet-300 font-medium">背景：</span>
                            <span className="text-gray-300">复杂运输网络的智能化调度需求</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">关键流程：</span>
                            <span className="text-gray-300">数据采集→智能分析→自动调度→实时优化</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">痛点：</span>
                            <span className="text-gray-300">调度复杂，响应滞后</span>
                          </div>
                          <div>
                            <span className="text-violet-300 font-medium">解决方案：</span>
                            <span className="text-gray-300">部署AI驱动的智能调度算法</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'transportation-optimization' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">运输成本率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量运输成本控制效果</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">运输成本占销售收入的比例</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">运输成本/销售收入×100%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">&lt;8%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">财务系统、运输管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20 hover:border-emerald-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">车辆满载率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-emerald-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">反映运输资源利用效率</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">定义：</span>
                            <span className="text-gray-300">实际装载量与车辆载重的比例</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">实际装载量/车辆额定载重×100%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">目标值：</span>
                            <span className="text-gray-300">&gt;85%</span>
                          </div>
                          <div>
                            <span className="text-emerald-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">车辆管理系统、GPS系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">运输准时率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量运输服务质量水平</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">按时到达的运输任务比例</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">准时到达次数/总运输次数×100%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">&gt;95%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">运输跟踪系统、客户反馈</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">路线优化率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">反映运输路线规划效果</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">定义：</span>
                            <span className="text-gray-300">优化后路线与原路线的改善程度</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">(原路线成本-优化路线成本)/原路线成本×100%</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">目标值：</span>
                            <span className="text-gray-300">&gt;15%</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">路线规划系统、成本核算</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'risk-identification' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/25-风险识别.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'risk-identification' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-red-900/20 to-red-800/20 p-4 sm:p-6 rounded-xl border border-red-500/30 hover:border-red-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">供应商风险识别</h3>
                        <div className="space-y-4 text-sm text-gray-300">
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-2">场景背景：</p>
                            <p>供应商作为供应链的重要节点，其经营状况、财务健康度、合规性等直接影响供应链稳定性。需要建立全面的供应商风险识别体系。</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-2">关键流程：</p>
                            <ul className="list-disc list-inside space-y-1">
                              <li>供应商资质审查</li>
                              <li>财务状况分析</li>
                              <li>生产能力评估</li>
                              <li>合规风险检查</li>
                            </ul>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-2">主要痛点：</p>
                            <p>信息不对称、评估标准不统一、动态监测困难</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-2">解决方案：</p>
                            <p>建立供应商风险评级体系，实施分级管理和动态监测机制</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 p-4 sm:p-6 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">市场环境风险</h3>
                        <div className="space-y-4 text-sm text-gray-300">
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-2">场景背景：</p>
                            <p>全球经济环境变化、政策调整、汇率波动、贸易摩擦等外部因素对供应链造成不确定性影响，需要及时识别和应对。</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-2">关键流程：</p>
                            <ul className="list-disc list-inside space-y-1">
                              <li>宏观环境监测</li>
                              <li>政策影响分析</li>
                              <li>市场趋势预判</li>
                              <li>风险传导评估</li>
                            </ul>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-2">主要痛点：</p>
                            <p>信息获取滞后、影响评估复杂、应对措施不及时</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-2">解决方案：</p>
                            <p>建立外部环境监测预警系统，制定情景应对预案</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">运营风险识别</h3>
                        <div className="space-y-4 text-sm text-gray-300">
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-2">场景背景：</p>
                            <p>供应链运营过程中的质量问题、交付延误、库存积压、系统故障等内部风险，直接影响运营效率和客户满意度。</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-2">关键流程：</p>
                            <ul className="list-disc list-inside space-y-1">
                              <li>流程风险梳理</li>
                              <li>关键节点识别</li>
                              <li>异常模式分析</li>
                              <li>影响程度评估</li>
                            </ul>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-2">主要痛点：</p>
                            <p>风险点分散、识别不全面、预防措施不足</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-2">解决方案：</p>
                            <p>构建全流程风险地图，实施预防性风险控制措施</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'risk-identification' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-red-900/20 to-red-800/20 p-4 sm:p-6 rounded-xl border border-red-500/30 hover:border-red-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">风险识别覆盖率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">业务价值：</p>
                            <p>衡量风险识别工作的全面性和系统性</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">定义：</p>
                            <p>已识别风险点数量占潜在风险点总数的比例</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">计算公式：</p>
                            <p>已识别风险点数 ÷ 潜在风险点总数 × 100%</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">目标值：</p>
                            <p>&ge; 90%</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">数据来源：</p>
                            <p>风险管理系统、业务流程分析</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 p-4 sm:p-6 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">风险预警准确率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">业务价值：</p>
                            <p>评估风险预警系统的有效性和可靠性</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">定义：</p>
                            <p>准确预警的风险事件数占总预警次数的比例</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">计算公式：</p>
                            <p>准确预警次数 ÷ 总预警次数 × 100%</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">目标值：</p>
                            <p>&ge; 85%</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">数据来源：</p>
                            <p>预警系统、风险事件记录</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">风险评估及时性</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">业务价值：</p>
                            <p>衡量风险识别和评估的响应速度</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">定义：</p>
                            <p>从风险发现到完成评估的平均时间</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">计算公式：</p>
                            <p>总评估时间 ÷ 风险评估次数</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">目标值：</p>
                            <p>&le; 24小时</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">数据来源：</p>
                            <p>风险管理系统、工作流记录</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-indigo-900/20 to-indigo-800/20 p-4 sm:p-6 rounded-xl border border-indigo-500/30 hover:border-indigo-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">高风险事件占比</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="bg-indigo-900/30 p-3 rounded-lg">
                            <p className="font-medium text-indigo-300 mb-1">业务价值：</p>
                            <p>反映供应链整体风险水平和控制效果</p>
                          </div>
                          <div className="bg-indigo-900/30 p-3 rounded-lg">
                            <p className="font-medium text-indigo-300 mb-1">定义：</p>
                            <p>高风险等级事件数量占总风险事件的比例</p>
                          </div>
                          <div className="bg-indigo-900/30 p-3 rounded-lg">
                            <p className="font-medium text-indigo-300 mb-1">计算公式：</p>
                            <p>高风险事件数 ÷ 总风险事件数 × 100%</p>
                          </div>
                          <div className="bg-indigo-900/30 p-3 rounded-lg">
                            <p className="font-medium text-indigo-300 mb-1">目标值：</p>
                            <p>&le; 15%</p>
                          </div>
                          <div className="bg-indigo-900/30 p-3 rounded-lg">
                            <p className="font-medium text-indigo-300 mb-1">数据来源：</p>
                            <p>风险评估报告、事件分级记录</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'response-strategy' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/26-应急预案.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'response-strategy' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-red-900/20 to-red-800/20 p-4 sm:p-6 rounded-xl border border-red-500/30 hover:border-red-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">供应中断应急响应</h3>
                        <div className="space-y-4 text-sm text-gray-300">
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-2">场景背景：</p>
                            <p>关键供应商突发停产、自然灾害或政策变化导致供应链中断，需要快速启动应急预案确保生产连续性。</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-2">关键流程：</p>
                            <ul className="list-disc list-inside space-y-1">
                              <li>供应中断风险评估</li>
                              <li>备用供应商快速激活</li>
                              <li>库存调配与优化</li>
                              <li>生产计划紧急调整</li>
                            </ul>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-2">主要痛点：</p>
                            <p>备用供应商准备不足、库存缓冲不够、信息传递滞后、决策响应缓慢</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-2">解决方案：</p>
                            <p>建立多层级供应商网络、设置安全库存、部署实时监控系统、制定标准化应急流程</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 p-4 sm:p-6 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">质量危机处理</h3>
                        <div className="space-y-4 text-sm text-gray-300">
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-2">场景背景：</p>
                            <p>产品质量问题被发现或客户投诉激增，需要快速响应以控制影响范围，保护品牌声誉。</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-2">关键流程：</p>
                            <ul className="list-disc list-inside space-y-1">
                              <li>问题产品快速追溯</li>
                              <li>影响范围评估分析</li>
                              <li>召回或停产决策</li>
                              <li>客户沟通与补偿</li>
                            </ul>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-2">主要痛点：</p>
                            <p>追溯体系不完善、响应机制不健全、沟通协调困难、品牌形象受损</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-2">解决方案：</p>
                            <p>完善产品追溯系统、建立质量危机预案、加强内外部沟通、制定品牌保护策略</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">市场波动应对</h3>
                        <div className="space-y-4 text-sm text-gray-300">
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-2">场景背景：</p>
                            <p>原材料价格剧烈波动、汇率变化或政策调整对供应链成本和运营产生重大影响。</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-2">关键流程：</p>
                            <ul className="list-disc list-inside space-y-1">
                              <li>市场趋势分析预测</li>
                              <li>成本影响评估</li>
                              <li>采购策略调整</li>
                              <li>价格传导机制启动</li>
                            </ul>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-2">主要痛点：</p>
                            <p>市场预测不准确、应对策略单一、成本传导滞后、风险承受能力有限</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-2">解决方案：</p>
                            <p>建立市场监测体系、制定多元化策略、优化定价机制、增强风险缓冲能力</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'response-strategy' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-red-900/20 to-red-800/20 p-4 sm:p-6 rounded-xl border border-red-500/30 hover:border-red-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">应急响应时间</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">业务价值：</p>
                            <p>衡量企业对突发事件的快速反应能力，直接影响损失控制效果和业务连续性</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">定义：</p>
                            <p>从风险事件发生到启动应急响应措施的时间间隔</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">计算公式：</p>
                            <p>应急响应时间 = 应急措施启动时间 - 风险事件发生时间</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">目标值：</p>
                            <p>&lt; 2小时（高风险事件）、&lt; 4小时（中风险事件）</p>
                          </div>
                          <div className="bg-red-900/30 p-3 rounded-lg">
                            <p className="font-medium text-red-300 mb-1">数据来源：</p>
                            <p>风险监控系统、应急管理平台、事件记录系统</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 p-4 sm:p-6 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">危机处理成功率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">业务价值：</p>
                            <p>评估危机处理能力和应急预案有效性，指导应急管理体系优化</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">定义：</p>
                            <p>成功处理的危机事件数量占总危机事件数量的比例</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">计算公式：</p>
                            <p>危机处理成功率 = 成功处理危机数 / 总危机事件数 × 100%</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">目标值：</p>
                            <p>&gt; 90%（整体目标）、&gt; 95%（关键业务）</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <p className="font-medium text-orange-300 mb-1">数据来源：</p>
                            <p>危机管理系统、事件处理记录、业务恢复报告</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">业务恢复时间</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">业务价值：</p>
                            <p>衡量业务连续性管理效果，评估应急响应对业务影响的控制能力</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">定义：</p>
                            <p>从业务中断到完全恢复正常运营的时间长度</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">计算公式：</p>
                            <p>业务恢复时间 = 业务完全恢复时间 - 业务中断开始时间</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">目标值：</p>
                            <p>&lt; 24小时（关键业务）、&lt; 72小时（一般业务）</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <p className="font-medium text-purple-300 mb-1">数据来源：</p>
                            <p>业务监控系统、生产管理系统、服务恢复记录</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4">应急成本控制率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <p className="font-medium text-blue-300 mb-1">业务价值：</p>
                            <p>评估应急响应的经济效益，优化应急资源配置和成本管理</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <p className="font-medium text-blue-300 mb-1">定义：</p>
                            <p>实际应急处理成本与预算成本的控制比例</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <p className="font-medium text-blue-300 mb-1">计算公式：</p>
                            <p>应急成本控制率 = (预算成本 - 实际成本) / 预算成本 × 100%</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <p className="font-medium text-blue-300 mb-1">目标值：</p>
                            <p>&gt; 85%（成本控制目标）、&lt; 110%（成本上限）</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <p className="font-medium text-blue-300 mb-1">数据来源：</p>
                            <p>财务管理系统、应急支出记录、成本核算报告</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'prevention-measures' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/27-业务连续性.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'prevention-measures' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                          预防措施覆盖率
                        </h3>
                        <div className="space-y-3 text-sm">
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-1">业务价值</h4>
                            <p className="text-gray-300">衡量风险预防措施的全面性，确保关键风险点都有相应的预防措施</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-1">定义</h4>
                            <p className="text-gray-300">已实施预防措施的风险点数量占识别风险点总数的比例</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 font-mono text-xs">已覆盖风险点数 ÷ 识别风险点总数 × 100%</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-1">目标值</h4>
                            <p className="text-gray-300">&ge; 95%</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-1">数据来源</h4>
                            <p className="text-gray-300">风险管理系统、预防措施台账</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/20 to-green-800/20 p-4 sm:p-6 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                          预防措施有效性
                        </h3>
                        <div className="space-y-3 text-sm">
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-1">业务价值</h4>
                            <p className="text-gray-300">评估预防措施的实际效果，确保预防投入产生预期收益</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-1">定义</h4>
                            <p className="text-gray-300">通过预防措施成功避免的风险事件数量占预期风险事件的比例</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 font-mono text-xs">避免风险事件数 ÷ 预期风险事件数 × 100%</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-1">目标值</h4>
                            <p className="text-gray-300">&ge; 85%</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-1">数据来源</h4>
                            <p className="text-gray-300">风险事件记录、预防效果评估报告</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                          预防成本效益比
                        </h3>
                        <div className="space-y-3 text-sm">
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-1">业务价值</h4>
                            <p className="text-gray-300">评估预防投入的经济效益，优化预防资源配置</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-1">定义</h4>
                            <p className="text-gray-300">通过预防措施避免的潜在损失与预防措施投入成本的比值</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 font-mono text-xs">避免损失金额 ÷ 预防措施成本</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-1">目标值</h4>
                            <p className="text-gray-300">&ge; 3:1</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-1">数据来源</h4>
                            <p className="text-gray-300">财务系统、成本核算、损失评估报告</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 p-4 sm:p-6 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-orange-400 rounded-full mr-2"></div>
                          预防措施执行率
                        </h3>
                        <div className="space-y-3 text-sm">
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-1">业务价值</h4>
                            <p className="text-gray-300">监控预防措施的执行情况，确保预防计划有效落地</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-1">定义</h4>
                            <p className="text-gray-300">按计划执行的预防措施数量占计划预防措施总数的比例</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 font-mono text-xs">已执行措施数 ÷ 计划措施总数 × 100%</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-1">目标值</h4>
                            <p className="text-gray-300">&ge; 98%</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-1">数据来源</h4>
                            <p className="text-gray-300">执行跟踪系统、任务管理平台</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'kpi-indicators' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/28-KPI设计.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'kpi-indicators' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                          供应链绩效监控
                        </h3>
                        <div className="space-y-4 text-sm">
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">业务背景</h4>
                            <p className="text-gray-300">企业需要实时监控供应链各环节的绩效表现，及时发现问题并采取改进措施，确保供应链高效运转。</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">关键流程</h4>
                            <p className="text-gray-300">指标定义 → 数据采集 → 实时计算 → 异常预警 → 分析报告 → 改进建议</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">核心痛点</h4>
                            <p className="text-gray-300">数据孤岛导致指标不统一，缺乏实时性，预警机制不完善，难以快速定位问题根源。</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">解决方案</h4>
                            <p className="text-gray-300">建立统一的KPI指标体系，实现数据实时采集和计算，设置智能预警阈值，提供可视化分析界面。</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-green-900/20 to-green-800/20 p-4 sm:p-6 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                          成本效益分析
                        </h3>
                        <div className="space-y-4 text-sm">
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">业务背景</h4>
                            <p className="text-gray-300">企业需要通过KPI指标量化分析各项投入的成本效益，优化资源配置，提升整体运营效率。</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">关键流程</h4>
                            <p className="text-gray-300">成本归集 → 效益测算 → ROI计算 → 对比分析 → 优化建议 → 决策支持</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">核心痛点</h4>
                            <p className="text-gray-300">成本核算不准确，效益难以量化，缺乏标准化的分析模型，投资决策缺乏数据支撑。</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">解决方案</h4>
                            <p className="text-gray-300">建立精确的成本核算体系，设计科学的效益评估模型，提供多维度的ROI分析工具。</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                          战略目标跟踪
                        </h3>
                        <div className="space-y-4 text-sm">
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">业务背景</h4>
                            <p className="text-gray-300">企业需要将战略目标分解为可量化的KPI指标，实时跟踪目标达成情况，确保战略执行到位。</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">关键流程</h4>
                            <p className="text-gray-300">目标分解 → 指标设定 → 进度跟踪 → 偏差分析 → 纠偏措施 → 目标调整</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">核心痛点</h4>
                            <p className="text-gray-300">战略目标与KPI脱节，缺乏有效的跟踪机制，偏差发现滞后，调整措施不及时。</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">解决方案</h4>
                            <p className="text-gray-300">建立战略-KPI映射体系，设计动态跟踪仪表板，实现自动化偏差预警和纠偏建议。</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'kpi-indicators' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                          指标完成率
                        </h3>
                        <div className="space-y-3 text-sm">
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">业务价值</h4>
                            <p className="text-gray-300">衡量各项KPI指标的达成情况，反映企业战略目标的执行效果和管理水平。</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">定义</h4>
                            <p className="text-gray-300">在特定时期内，实际完成的KPI指标数量占总设定指标数量的百分比。</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">计算公式</h4>
                            <p className="text-gray-300">指标完成率 = (已完成指标数 / 总指标数) × 100%</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">目标值</h4>
                            <p className="text-gray-300">≥ 85%</p>
                          </div>
                          <div className="bg-blue-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-blue-300 mb-2">数据来源</h4>
                            <p className="text-gray-300">KPI管理系统、业务系统数据、绩效考核记录</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/20 to-green-800/20 p-4 sm:p-6 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                          数据准确性
                        </h3>
                        <div className="space-y-3 text-sm">
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">业务价值</h4>
                            <p className="text-gray-300">确保KPI指标计算的准确性和可靠性，为管理决策提供可信的数据支撑。</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">定义</h4>
                            <p className="text-gray-300">KPI指标计算结果与实际业务数据的一致性程度，反映数据质量水平。</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">计算公式</h4>
                            <p className="text-gray-300">数据准确性 = (准确数据条数 / 总数据条数) × 100%</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">目标值</h4>
                            <p className="text-gray-300">≥ 98%</p>
                          </div>
                          <div className="bg-green-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-green-300 mb-2">数据来源</h4>
                            <p className="text-gray-300">数据质量检查系统、人工抽样验证、业务系统对账</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                          报告及时性
                        </h3>
                        <div className="space-y-3 text-sm">
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">业务价值</h4>
                            <p className="text-gray-300">确保KPI报告按时生成和发布，支持管理层及时了解业务状况并做出决策。</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">定义</h4>
                            <p className="text-gray-300">KPI报告在规定时间内完成生成和发布的比例，反映报告系统的效率。</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">计算公式</h4>
                            <p className="text-gray-300">报告及时性 = (按时发布报告数 / 总报告数) × 100%</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">目标值</h4>
                            <p className="text-gray-300">≥ 95%</p>
                          </div>
                          <div className="bg-purple-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-purple-300 mb-2">数据来源</h4>
                            <p className="text-gray-300">报告系统日志、发布时间记录、用户访问统计</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 p-4 sm:p-6 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-orange-400 rounded-full mr-2"></div>
                          用户满意度
                        </h3>
                        <div className="space-y-3 text-sm">
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-2">业务价值</h4>
                            <p className="text-gray-300">评估KPI系统的用户体验和实用性，指导系统优化和功能改进方向。</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-2">定义</h4>
                            <p className="text-gray-300">用户对KPI指标系统功能、界面、性能等方面的满意程度评价。</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-2">计算公式</h4>
                            <p className="text-gray-300">用户满意度 = Σ(满意度评分 × 权重) / 总权重</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-2">目标值</h4>
                            <p className="text-gray-300">≥ 4.0分(5分制)</p>
                          </div>
                          <div className="bg-orange-900/30 p-3 rounded-lg">
                            <h4 className="font-medium text-orange-300 mb-2">数据来源</h4>
                            <p className="text-gray-300">用户满意度调研、系统使用反馈、客服投诉记录</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'assessment-standards' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/29-绩效评估.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'assessment-standards' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                          供应商评估标准
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              建立全面的供应商评估标准体系，涵盖质量能力、交付能力、成本竞争力、技术创新、可持续发展等多个维度，为供应商选择和管理提供科学依据。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">关键流程</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              标准制定 → 权重设置 → 评分规则 → 审核验证 → 标准发布 → 培训推广 → 应用实施 → 效果评估
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">核心痛点</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              标准不统一、评估主观性强、缺乏量化指标、更新不及时、执行不到位
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">解决方案</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              建立标准化评估体系，制定量化评分标准，实施动态更新机制，加强培训和监督
                            </p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-green-900/20 to-green-800/20 p-4 sm:p-6 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                          绩效评估标准
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              制定科学的绩效评估标准，建立多层次、多维度的评估指标体系，为员工绩效管理、薪酬激励和职业发展提供客观公正的评价依据。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">关键流程</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              目标设定 → 指标设计 → 权重分配 → 评分标准 → 流程规范 → 系统支持 → 培训实施 → 持续改进
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">核心痛点</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              评估标准模糊、指标设置不合理、评估过程不透明、结果应用不充分、员工认同度低
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">解决方案</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              建立SMART目标体系，设计平衡计分卡，实施360度评估，加强沟通反馈
                            </p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                          质量评估标准
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              建立完善的质量评估标准体系，涵盖产品质量、服务质量、过程质量等各个方面，确保质量管理的标准化、规范化和持续改进。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">关键流程</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              需求分析 → 标准制定 → 检测方法 → 评估流程 → 判定标准 → 改进措施 → 标准更新 → 效果验证
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">核心痛点</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              标准不够细化、检测手段落后、评估周期长、改进措施不及时、标准更新滞后
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">解决方案</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              制定详细质量标准，引入先进检测技术，建立快速响应机制，实施持续改进
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'assessment-standards' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                          标准覆盖率
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-xs font-medium text-blue-300 mb-1">业务价值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              衡量评估标准体系的完整性和全面性，确保所有关键业务领域都有相应的评估标准。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-blue-300 mb-1">定义</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              已制定评估标准的业务领域数量占应制定标准的业务领域总数的比例。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-blue-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              (已制定标准数量 / 应制定标准总数) × 100%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-blue-300 mb-1">目标值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              ≥95%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-blue-300 mb-1">数据来源</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              标准管理系统、业务需求清单
                            </p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/20 to-green-800/20 p-4 sm:p-6 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                          标准执行率
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-xs font-medium text-green-300 mb-1">业务价值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              反映评估标准在实际业务中的执行情况，确保标准得到有效落实和应用。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-green-300 mb-1">定义</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              按照既定标准执行评估的次数占应执行评估总次数的比例。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-green-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              (实际执行次数 / 应执行总次数) × 100%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-green-300 mb-1">目标值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              ≥98%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-green-300 mb-1">数据来源</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              评估执行记录、业务流程系统
                            </p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                          标准有效性
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-xs font-medium text-purple-300 mb-1">业务价值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              评估标准对业务改进的实际效果，确保标准能够真正促进业务质量提升。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-purple-300 mb-1">定义</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              通过标准执行后实现业务改进目标的评估项目占总评估项目的比例。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-purple-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              (达成改进目标项目数 / 总评估项目数) × 100%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-purple-300 mb-1">目标值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              ≥85%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-purple-300 mb-1">数据来源</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              评估结果报告、改进效果跟踪
                            </p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 p-4 sm:p-6 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-orange-400 rounded-full mr-2"></div>
                          标准更新及时性
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-xs font-medium text-orange-300 mb-1">业务价值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              确保评估标准与业务发展和市场变化保持同步，维持标准的时效性和适用性。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-orange-300 mb-1">定义</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              在规定时间内完成标准更新的次数占应更新标准总次数的比例。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-orange-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              (及时更新次数 / 应更新总次数) × 100%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-orange-300 mb-1">目标值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              ≥90%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-orange-300 mb-1">数据来源</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              标准更新记录、版本管理系统
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'data-analysis' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/30-数据分析.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'data-analysis' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                          供应链绩效分析
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              企业需要全面了解供应链各环节的运营效率和成本结构，识别瓶颈和优化机会，提升整体供应链绩效。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">关键流程</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 多维度数据采集与整合</li>
                              <li>• 绩效指标体系构建</li>
                              <li>• 趋势分析与对标评估</li>
                              <li>• 改进建议与行动计划</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">核心痛点</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 数据孤岛导致信息不完整</li>
                              <li>• 缺乏统一的绩效评价标准</li>
                              <li>• 分析结果难以转化为行动</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">解决方案</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 建立数据集成平台</li>
                              <li>• 设计标准化指标体系</li>
                              <li>• 提供可视化分析工具</li>
                              <li>• 建立闭环改进机制</li>
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-green-900/20 to-green-800/20 p-4 sm:p-6 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                          需求预测分析
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              准确的需求预测是供应链优化的基础，通过历史数据分析和市场趋势预判，提高库存周转率和客户满意度。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">关键流程</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 历史销售数据分析</li>
                              <li>• 市场因素影响评估</li>
                              <li>• 预测模型构建与验证</li>
                              <li>• 预测结果应用与调整</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">核心痛点</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 预测准确率不高</li>
                              <li>• 外部因素难以量化</li>
                              <li>• 模型更新不及时</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">解决方案</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 采用机器学习算法</li>
                              <li>• 整合多源数据输入</li>
                              <li>• 建立模型自动更新机制</li>
                              <li>• 提供预测置信区间</li>
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                          风险监控预警
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              通过实时数据监控和智能分析，及早发现供应链中的潜在风险，为企业提供预警信息和应对建议。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">关键流程</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 风险指标体系建立</li>
                              <li>• 实时数据监控分析</li>
                              <li>• 异常检测与预警</li>
                              <li>• 风险评估与应对建议</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">核心痛点</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 风险识别滞后</li>
                              <li>• 预警准确性不足</li>
                              <li>• 应对措施不及时</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">解决方案</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 建立实时监控系统</li>
                              <li>• 采用智能预警算法</li>
                              <li>• 制定标准应对流程</li>
                              <li>• 建立风险知识库</li>
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'data-analysis' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                          数据质量指数
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-1">业务价值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              衡量数据的完整性、准确性和及时性，确保分析结果的可靠性和决策的有效性。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-1">定义</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              综合评估数据完整度、准确度、一致性和时效性的综合指标。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 text-xs font-mono bg-blue-900/30 p-2 rounded">
                              (完整度×0.3 + 准确度×0.4 + 一致性×0.2 + 时效性×0.1) × 100%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-1">目标值</h4>
                            <p className="text-gray-300 text-xs">≥95%</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-1">数据来源</h4>
                            <p className="text-gray-300 text-xs">数据质量监控系统、ETL日志</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/20 to-green-800/20 p-4 sm:p-6 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                          分析模型准确率
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-1">业务价值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              评估预测模型和分析算法的准确性，提升业务决策的科学性和有效性。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-1">定义</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              模型预测结果与实际结果的匹配程度，反映模型的可靠性。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 text-xs font-mono bg-green-900/30 p-2 rounded">
                              (正确预测数量 ÷ 总预测数量) × 100%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-1">目标值</h4>
                            <p className="text-gray-300 text-xs">≥85%</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-1">数据来源</h4>
                            <p className="text-gray-300 text-xs">模型验证系统、业务实际数据</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                          报告生成效率
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-1">业务价值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              衡量分析报告的生成速度和自动化程度，提升决策响应速度和工作效率。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-1">定义</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              从数据输入到报告输出的平均处理时间，反映系统处理能力。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 text-xs font-mono bg-purple-900/30 p-2 rounded">
                              总处理时间 ÷ 报告生成数量 (分钟/报告)
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-1">目标值</h4>
                            <p className="text-gray-300 text-xs">≤30分钟/报告</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-1">数据来源</h4>
                            <p className="text-gray-300 text-xs">系统日志、任务调度系统</p>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                        className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 p-4 sm:p-6 rounded-xl border border-orange-500/30 hover:border-orange-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-orange-400 rounded-full mr-2"></div>
                          洞察应用率
                        </h3>
                        <div className="space-y-3">
                          <div>
                            <h4 className="text-sm font-medium text-orange-300 mb-1">业务价值</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              评估分析洞察转化为实际业务行动的比例，衡量数据分析的实际价值创造。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-orange-300 mb-1">定义</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              基于分析结果采取行动的建议数量占总建议数量的比例。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-orange-300 mb-1">计算公式</h4>
                            <p className="text-gray-300 text-xs font-mono bg-orange-900/30 p-2 rounded">
                              (已执行建议数 ÷ 总建议数) × 100%
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-orange-300 mb-1">目标值</h4>
                            <p className="text-gray-300 text-xs">≥70%</p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-orange-300 mb-1">数据来源</h4>
                            <p className="text-gray-300 text-xs">业务执行系统、项目管理系统</p>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'partnership-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Workflow className="mr-2 sm:mr-3 text-blue-400" size={20} />
                      业务流程
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/12-合作伙伴关系.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'partnership-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-purple-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">战略合作伙伴识别</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-purple-400 font-medium">背景：</span>
                            <span>企业需要识别和筛选具有战略价值的合作伙伴，建立长期稳定的合作关系</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">关键流程：</span>
                            <span>市场调研 → 伙伴画像 → 匹配度分析 → 初步接触</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">痛点：</span>
                            <span>信息不对称、评估标准不统一、决策周期长</span>
                          </div>
                          <div>
                            <span className="text-purple-400 font-medium">解决方案：</span>
                            <span>建立合作伙伴数据库，制定标准化评估体系，优化决策流程</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-teal-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-teal-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">合作关系维护</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-teal-400 font-medium">背景：</span>
                            <span>维护现有合作伙伴关系，提升合作效果和满意度</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">关键流程：</span>
                            <span>定期沟通 → 绩效评估 → 问题解决 → 关系优化</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">痛点：</span>
                            <span>沟通不及时、绩效监控不到位、冲突处理机制不完善</span>
                          </div>
                          <div>
                            <span className="text-teal-400 font-medium">解决方案：</span>
                            <span>建立定期沟通机制，实施动态绩效管理，完善冲突解决流程</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 p-4 sm:p-6 rounded-xl border border-amber-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">合作协议管理</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-amber-400 font-medium">背景：</span>
                            <span>规范合作协议的签署、执行和管理，确保合作权益</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">关键流程：</span>
                            <span>协议起草 → 条款谈判 → 合同签署 → 执行监控</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">痛点：</span>
                            <span>条款不明确、执行监控困难、变更管理复杂</span>
                          </div>
                          <div>
                            <span className="text-amber-400 font-medium">解决方案：</span>
                            <span>标准化协议模板，建立执行监控体系，完善变更管理流程</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'partnership-management' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                      <div className="bg-gradient-to-br from-violet-900/30 to-purple-900/30 p-4 sm:p-6 rounded-xl border border-violet-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">合作伙伴满意度</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-violet-400 font-medium">业务价值：</span>
                            <span>衡量合作伙伴对合作关系的满意程度和忠诚度</span>
                          </div>
                          <div>
                            <span className="text-violet-400 font-medium">定义：</span>
                            <span>通过调研问卷获得的合作伙伴满意度评分</span>
                          </div>
                          <div>
                            <span className="text-violet-400 font-medium">计算公式：</span>
                            <span>Σ(满意度评分 × 权重) / 调研伙伴总数</span>
                          </div>
                          <div>
                            <span className="text-violet-400 font-medium">目标值：</span>
                            <span>&ge; 85分</span>
                          </div>
                          <div>
                            <span className="text-violet-400 font-medium">数据来源：</span>
                            <span>满意度调研系统、合作伙伴反馈平台</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 p-4 sm:p-6 rounded-xl border border-emerald-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">战略合作伙伴占比</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-emerald-400 font-medium">业务价值：</span>
                            <span>反映企业战略合作伙伴的集中度和质量</span>
                          </div>
                          <div>
                            <span className="text-emerald-400 font-medium">定义：</span>
                            <span>战略级合作伙伴数量占总合作伙伴数量的比例</span>
                          </div>
                          <div>
                            <span className="text-emerald-400 font-medium">计算公式：</span>
                            <span>战略合作伙伴数 / 总合作伙伴数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-emerald-400 font-medium">目标值：</span>
                            <span>&ge; 30%</span>
                          </div>
                          <div>
                            <span className="text-emerald-400 font-medium">数据来源：</span>
                            <span>合作伙伴分级系统、战略管理平台</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-sky-900/30 to-blue-900/30 p-4 sm:p-6 rounded-xl border border-sky-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">合作协议履约率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-sky-400 font-medium">业务价值：</span>
                            <span>衡量合作协议的执行效果和合规性</span>
                          </div>
                          <div>
                            <span className="text-sky-400 font-medium">定义：</span>
                            <span>按时按质完成的协议条款占总协议条款的比例</span>
                          </div>
                          <div>
                            <span className="text-sky-400 font-medium">计算公式：</span>
                            <span>履约完成条款数 / 总协议条款数 × 100%</span>
                          </div>
                          <div>
                            <span className="text-sky-400 font-medium">目标值：</span>
                            <span>&ge; 95%</span>
                          </div>
                          <div>
                            <span className="text-sky-400 font-medium">数据来源：</span>
                            <span>合同管理系统、履约监控平台</span>
                          </div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20">
                        <h3 className="text-lg font-semibold text-white mb-3">合作价值创造率</h3>
                        <div className="space-y-3 text-sm text-gray-300">
                          <div>
                            <span className="text-orange-400 font-medium">业务价值：</span>
                            <span>评估合作伙伴关系带来的实际商业价值</span>
                          </div>
                          <div>
                            <span className="text-orange-400 font-medium">定义：</span>
                            <span>通过合作创造的增量价值占总投入成本的比例</span>
                          </div>
                          <div>
                            <span className="text-orange-400 font-medium">计算公式：</span>
                            <span>(合作创造价值 - 合作投入成本) / 合作投入成本 × 100%</span>
                          </div>
                          <div>
                            <span className="text-orange-400 font-medium">目标值：</span>
                            <span>&ge; 20%</span>
                          </div>
                          <div>
                            <span className="text-orange-400 font-medium">数据来源：</span>
                            <span>财务管理系统、价值评估平台</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'manufacturing-process' && (
                  <div></div>
                )}
                {module?.id === 'manufacturing-process' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                      主要业务场景
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="bg-gradient-to-br from-blue-900/20 to-blue-800/20 p-4 sm:p-6 rounded-xl border border-blue-500/30 hover:border-blue-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-blue-400 rounded-full mr-2"></div>
                          精益生产管理
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              通过消除浪费、持续改进，实现高效率、低成本的制造过程，提升整体竞争力。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">关键流程</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 价值流分析与映射</li>
                              <li>• 浪费识别与消除</li>
                              <li>• 标准化作业建立</li>
                              <li>• 持续改进推进</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">核心痛点</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 生产浪费难以识别</li>
                              <li>• 改进措施执行不到位</li>
                              <li>• 员工参与度不高</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-blue-300 mb-2">解决方案</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 建立精益管理体系</li>
                              <li>• 推行5S现场管理</li>
                              <li>• 实施TPM全员维护</li>
                              <li>• 建立改善提案制度</li>
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-green-900/20 to-green-800/20 p-4 sm:p-6 rounded-xl border border-green-500/30 hover:border-green-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
                          智能制造转型
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              运用物联网、大数据、人工智能等技术，实现制造过程的数字化、网络化、智能化。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">关键流程</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 设备数字化改造</li>
                              <li>• 数据采集与分析</li>
                              <li>• 智能决策支持</li>
                              <li>• 自动化控制优化</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">核心痛点</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 技术投入成本高</li>
                              <li>• 系统集成复杂</li>
                              <li>• 人员技能转型难</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-green-300 mb-2">解决方案</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 分阶段实施策略</li>
                              <li>• 建立数字化平台</li>
                              <li>• 加强人才培养</li>
                              <li>• 构建生态合作</li>
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 p-4 sm:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                          <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
                          柔性制造系统
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">业务背景</h4>
                            <p className="text-gray-300 text-xs leading-relaxed">
                              构建快速响应市场需求变化的柔性制造能力，实现多品种、小批量的高效生产。
                            </p>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">关键流程</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 模块化设备配置</li>
                              <li>• 快速换线切换</li>
                              <li>• 动态调度优化</li>
                              <li>• 质量实时监控</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">核心痛点</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 换线时间长</li>
                              <li>• 调度复杂度高</li>
                              <li>• 质量一致性难保证</li>
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-sm font-medium text-purple-300 mb-2">解决方案</h4>
                            <ul className="text-gray-300 text-xs space-y-1">
                              <li>• 实施SMED快速换线</li>
                              <li>• 建立智能调度系统</li>
                              <li>• 标准化工艺参数</li>
                              <li>• 强化过程控制</li>
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
                {module?.id === 'manufacturing-process' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mb-6 sm:mb-8"
                  >
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                      <TrendingUp className="mr-2 sm:mr-3 text-green-400" size={20} />
                      核心数据指标
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">设备综合效率(OEE)</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-blue-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量设备利用效率和生产能力</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">定义：</span>
                            <span className="text-gray-300">设备可用率×性能效率×质量合格率</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">OEE = (实际运行时间/计划运行时间) × (实际产量/理论产量) × (合格品数量/总产量)</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥85%</span>
                          </div>
                          <div>
                            <span className="text-blue-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">MES系统、设备监控系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.7 }}
                        className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">生产计划达成率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-purple-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">反映生产执行与计划的匹配度</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">定义：</span>
                            <span className="text-gray-300">实际完成产量与计划产量的比率</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">达成率 = (实际完成产量/计划产量) × 100%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥95%</span>
                          </div>
                          <div>
                            <span className="text-purple-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">生产管理系统、ERP系统</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">首次通过率</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-green-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">衡量制造过程质量稳定性</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">定义：</span>
                            <span className="text-gray-300">首次检验合格产品数量占总产量比例</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">首次通过率 = (首次合格品数量/总产量) × 100%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≥98%</span>
                          </div>
                          <div>
                            <span className="text-green-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">质量管理系统、检测设备</span>
                          </div>
                        </div>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.9 }}
                        className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                      >
                        <h3 className="text-lg font-semibold text-white mb-3">制造周期时间</h3>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-orange-300 font-medium">业务价值：</span>
                            <span className="text-gray-300">反映制造效率和响应速度</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">定义：</span>
                            <span className="text-gray-300">从原材料投入到成品产出的时间</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">计算公式：</span>
                            <span className="text-gray-300">周期时间 = 成品完成时间 - 原材料投入时间</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">目标值：</span>
                            <span className="text-gray-300">≤标准周期时间</span>
                          </div>
                          <div>
                            <span className="text-orange-300 font-medium">数据来源：</span>
                            <span className="text-gray-300">MES系统、工艺管理系统</span>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}

                {/* department-responsibilities 模块扩写 */}
                {module?.id === 'department-responsibilities' && (
                  <>
                    {/* 业务流程 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                        业务流程
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/31-组织设计.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    </motion.div>

                    {/* 主要业务场景 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                        主要业务场景
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">职责矩阵设计</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">组织架构复杂，部门间职责边界模糊</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">职责识别→权责划分→矩阵构建→审核确认</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">职责重叠、推诿扯皮、效率低下</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立RACI矩阵，明确责任主体和协作关系</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">跨部门协作</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">供应链涉及多部门协同作业</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">需求识别→协作机制→沟通渠道→绩效评估</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">信息孤岛、协作效率低、目标不一致</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立跨部门工作小组和协调机制</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">绩效考核体系</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">需要建立与职责匹配的考核机制</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">指标设计→权重分配→数据收集→结果应用</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">考核指标不合理、激励机制缺失</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">构建多维度KPI体系和激励约束机制</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* 核心数据指标 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                        核心数据指标
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">职责清晰度</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量组织职责划分的明确程度</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">定义：</span>
                              <span className="text-gray-300">明确定义职责的岗位占总岗位比例</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">清晰度 = (明确职责岗位数/总岗位数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥95%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">组织架构系统、岗位说明书</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">协作效率指数</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">评估跨部门协作的有效性</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">定义：</span>
                              <span className="text-gray-300">跨部门项目按时完成率的综合评分</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">效率指数 = (按时完成项目数/总项目数) × 质量权重</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥85分</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">项目管理系统、协作平台</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.7 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">职责履行率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">反映各部门职责执行的到位程度</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">定义：</span>
                              <span className="text-gray-300">实际完成职责任务占应完成任务比例</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">履行率 = (实际完成任务数/应完成任务数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥90%</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">绩效管理系统、任务跟踪系统</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                          className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">组织敏捷度</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-orange-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量组织对变化的响应速度</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">定义：</span>
                              <span className="text-gray-300">组织调整响应时间与标准时间的比值</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">敏捷度 = 标准响应时间/实际响应时间</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥1.2</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">变更管理系统、时间记录系统</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </>
                )}

                {/* business-process 模块扩写 */}
                {module?.id === 'business-process' && (
                  <>
                    {/* 业务流程 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                        业务流程
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/32-流程优化.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    </motion.div>

                    {/* 主要业务场景 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                        主要业务场景
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">流程标准化</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">业务流程缺乏统一标准，执行不一致</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">现状梳理→标准制定→流程优化→推广实施</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">流程混乱、效率低下、质量不稳定</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立标准作业程序(SOP)和流程管控体系</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">流程自动化</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">人工操作多，重复性工作占比高</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">需求分析→系统设计→开发部署→运维优化</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">人力成本高、错误率高、响应速度慢</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">引入RPA和工作流引擎实现流程自动化</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">流程监控优化</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">缺乏流程执行监控和持续改进机制</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">数据采集→分析诊断→改进方案→效果验证</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">流程黑盒、问题发现滞后、改进缺乏依据</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立流程挖掘和持续改进管理体系</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* 核心数据指标 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                        核心数据指标
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">流程标准化率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量业务流程规范化程度</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">定义：</span>
                              <span className="text-gray-300">已标准化流程数占总流程数的比例</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">标准化率 = (标准化流程数/总流程数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥90%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">流程管理系统、SOP文档库</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">流程自动化率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">反映流程数字化转型进展</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">定义：</span>
                              <span className="text-gray-300">自动化处理的流程环节占总环节比例</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">自动化率 = (自动化环节数/总环节数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥70%</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">RPA系统、工作流引擎</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.7 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">流程执行效率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">评估流程运行的整体效率水平</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">定义：</span>
                              <span className="text-gray-300">实际处理时间与标准时间的比值</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">效率 = 标准处理时间/实际处理时间</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥1.2</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">流程监控系统、时间记录系统</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                          className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">流程合规率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-orange-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">确保流程执行符合规范要求</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">定义：</span>
                              <span className="text-gray-300">按标准流程执行的业务占总业务比例</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">合规率 = (合规执行次数/总执行次数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥95%</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">审计系统、合规检查记录</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </>
                )}

                {/* collaboration-mechanism 模块扩写 */}
                {module?.id === 'collaboration-mechanism' && (
                  <>
                    {/* 业务流程 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                        业务流程
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/33-职责分工.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    </motion.div>

                    {/* 主要业务场景 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                        主要业务场景
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">内部协作机制</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">部门间信息孤岛，协作效率低下</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">需求对接→资源协调→执行监控→结果反馈</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">沟通不畅、责任不清、协调成本高</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立跨部门协作平台和沟通机制</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">供应商协作</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">供应商管理分散，协作深度不够</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">合作建立→信息共享→联合改进→绩效评估</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">信息不透明、响应滞后、质量不稳定</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">构建供应商协作平台和伙伴关系</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">客户协作</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">客户需求变化快，协作响应不及时</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">需求收集→方案制定→协同执行→满意度评估</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">需求理解偏差、交付不及时、服务体验差</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立客户协作门户和服务响应机制</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* 核心数据指标 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                        核心数据指标
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">协作响应时间</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量协作机制的响应效率</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">定义：</span>
                              <span className="text-gray-300">从协作请求发起到响应完成的平均时间</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">响应时间 = Σ(响应完成时间-请求时间)/请求总数</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≤4小时</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">协作平台、工单系统</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">协作满意度</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">评估协作质量和合作伙伴关系</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">定义：</span>
                              <span className="text-gray-300">协作各方对协作效果的满意程度评分</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">满意度 = Σ满意度评分/评价总数</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥4.5分(5分制)</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">满意度调研、反馈系统</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.7 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">信息共享率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">反映协作透明度和信息流通效率</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">定义：</span>
                              <span className="text-gray-300">实际共享信息量占应共享信息量比例</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">共享率 = (实际共享信息量/应共享信息量) × 100%</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥85%</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">信息系统、共享平台</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                          className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">协作成功率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-orange-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量协作机制的有效性和成果</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">定义：</span>
                              <span className="text-gray-300">成功完成的协作项目占总协作项目比例</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">成功率 = (成功项目数/总项目数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥90%</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">项目管理系统、协作记录</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </>
                )}

                {/* system-construction 模块扩写 */}
                {module?.id === 'system-construction' && (
                  <>
                    {/* 业务流程 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                        业务流程
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/34-系统集成.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    </motion.div>

                    {/* 主要业务场景 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                        主要业务场景
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">系统架构设计</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">系统分散、数据孤岛、集成困难</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">需求分析→架构设计→技术选型→系统集成</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">架构复杂、扩展性差、维护成本高</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">采用微服务架构和统一数据平台</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">数据集成管理</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">数据分散、格式不统一、实时性差</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">数据采集→清洗转换→集成存储→实时同步</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">数据质量差、同步延迟、一致性问题</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立数据中台和实时数据管道</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">智能化升级</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">人工决策多、响应速度慢、预测能力弱</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">算法开发→模型训练→系统部署→效果优化</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">算法复杂、数据要求高、投入成本大</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">引入AI/ML技术和智能决策引擎</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* 核心数据指标 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                        核心数据指标
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">系统可用性</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量系统稳定性和服务质量</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">定义：</span>
                              <span className="text-gray-300">系统正常运行时间占总时间的比例</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">可用性 = (总时间-故障时间)/总时间 × 100%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥99.5%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">监控系统、运维平台</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">数据集成度</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">反映系统间数据互通和整合程度</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">定义：</span>
                              <span className="text-gray-300">已集成系统数量占总系统数量比例</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">集成度 = (已集成系统数/总系统数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥80%</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">系统清单、集成平台</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.7 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">系统响应时间</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量系统性能和用户体验</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">定义：</span>
                              <span className="text-gray-300">系统处理请求的平均响应时间</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">响应时间 = Σ请求处理时间/请求总数</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≤2秒</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">性能监控、日志分析</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                          className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">自动化覆盖率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-orange-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">反映业务流程自动化程度</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">定义：</span>
                              <span className="text-gray-300">自动化处理的业务流程占总流程比例</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">覆盖率 = (自动化流程数/总流程数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥70%</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">流程管理系统、自动化平台</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </>
                )}

                {/* technology-application 模块扩写 */}
                {module?.id === 'technology-application' && (
                  <>
                    {/* 业务流程 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                        业务流程
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/35-数据治理.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    </motion.div>

                    {/* 主要业务场景 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                        主要业务场景
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">物联网应用</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">设备监控难、数据采集慢、预警不及时</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">传感器部署→数据采集→实时监控→智能预警</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">设备成本高、网络稳定性、数据安全性</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立IoT平台和边缘计算架构</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">大数据分析</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">数据量大、分析复杂、洞察不足</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">数据收集→清洗处理→模型分析→可视化展示</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">技术门槛高、计算资源需求大、人才稀缺</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">构建数据湖和分析平台</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">人工智能优化</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">决策依赖经验、优化效果有限、响应滞后</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">算法设计→模型训练→系统集成→持续优化</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">算法复杂度高、数据质量要求严格</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">部署机器学习和深度学习模型</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* 核心数据指标 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                        核心数据指标
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">技术应用覆盖率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量新技术在供应链中的应用程度</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">定义：</span>
                              <span className="text-gray-300">已应用新技术的业务环节占总环节比例</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">覆盖率 = (技术应用环节数/总业务环节数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥60%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">技术应用清单、业务流程图</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">数据处理效率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">反映大数据技术的处理能力</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">定义：</span>
                              <span className="text-gray-300">单位时间内处理的数据量</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">效率 = 处理数据量(GB)/处理时间(小时)</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥100GB/小时</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">数据处理平台、监控系统</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.7 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">AI模型准确率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量人工智能应用的效果</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">定义：</span>
                              <span className="text-gray-300">AI模型预测正确的比例</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">准确率 = (正确预测数/总预测数) × 100%</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥85%</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">模型训练平台、验证数据集</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                          className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">技术投资回报率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-orange-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">评估技术投资的经济效益</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">定义：</span>
                              <span className="text-gray-300">技术应用带来的收益与投资成本比</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">ROI = (收益-投资成本)/投资成本 × 100%</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥150%</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">财务系统、项目管理平台</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </>
                )}

                {/* platform-management 模块扩写 */}
                {module?.id === 'platform-management' && (
                  <>
                    {/* 业务流程 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Workflow className="mr-2 sm:mr-3 text-purple-400" size={20} />
                        业务流程
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 sm:gap-6">
                      <div className="bg-white p-6 rounded-xl border border-blue-500/20 flex items-center justify-center min-h-[600px] relative group">
                        <img 
                          src={`${basename}svgs/36-智能化应用.svg`} 
                          alt="流程图" 
                          className="max-w-full max-h-full object-contain"
                        />
                        <button 
                          onClick={() => {
                            const img = document.querySelector('img[alt="流程图"]') as HTMLImageElement;
                            if (img) {
                              const fullscreenDiv = document.createElement('div');
                              fullscreenDiv.className = 'fixed inset-0 bg-white flex items-center justify-center z-50';
                              fullscreenDiv.innerHTML = `
                                <div class="relative max-w-full max-h-full p-4">
                                  <img src="${img.src}" alt="${img.alt}" class="max-w-full max-h-full object-contain" />
                                  <button class="absolute top-4 right-4 text-black bg-gray-200 bg-opacity-80 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-100 transition-all" onclick="this.parentElement.parentElement.remove()">
                                    ✕
                                  </button>
                                </div>
                              `;
                              document.body.appendChild(fullscreenDiv);
                            }
                          }}
                          className="absolute top-2 right-2 bg-blue-500 text-white p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-600"
                          title="全屏预览"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    </motion.div>

                    {/* 主要业务场景 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.35 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <Star className="mr-2 sm:mr-3 text-yellow-400" size={20} />
                        主要业务场景
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.4 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">平台运维管理</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">系统复杂、故障频发、运维成本高</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">监控预警→故障诊断→快速修复→性能优化</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">人工运维效率低、故障定位困难</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立自动化运维和智能监控体系</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">用户权限管理</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">用户众多、权限复杂、安全要求高</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">身份认证→权限分配→访问控制→审计追踪</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">权限管理繁琐、安全风险控制难</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">实施统一身份认证和RBAC权限模型</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">数据治理管理</h3>
                          <div className="space-y-3 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务背景：</span>
                              <span className="text-gray-300">数据孤岛、质量不一、标准缺失</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">关键流程：</span>
                              <span className="text-gray-300">标准制定→质量监控→清洗整合→价值挖掘</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">核心痛点：</span>
                              <span className="text-gray-300">数据标准不统一、治理工具缺乏</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">解决方案：</span>
                              <span className="text-gray-300">建立数据治理框架和质量管控体系</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* 核心数据指标 */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="mb-6 sm:mb-8"
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4 flex items-center">
                        <TrendingUp className="mr-2 sm:mr-3 text-blue-400" size={20} />
                        核心数据指标
                      </h2>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.5 }}
                          className="bg-gradient-to-br from-blue-900/30 to-indigo-900/30 p-4 sm:p-6 rounded-xl border border-blue-500/20 hover:border-blue-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">系统可用性</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-blue-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量平台服务的稳定性和可靠性</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">定义：</span>
                              <span className="text-gray-300">系统正常运行时间占总时间比例</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">可用性 = (总时间-故障时间)/总时间 × 100%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥99.5%</span>
                            </div>
                            <div>
                              <span className="text-blue-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">监控系统、运维日志</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.6 }}
                          className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 p-4 sm:p-6 rounded-xl border border-green-500/20 hover:border-green-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">用户满意度</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-green-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">反映平台用户体验和服务质量</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">定义：</span>
                              <span className="text-gray-300">用户对平台服务的满意程度评分</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">满意度 = 满意用户数/总调研用户数 × 100%</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥85%</span>
                            </div>
                            <div>
                              <span className="text-green-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">用户调研、反馈系统</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.7 }}
                          className="bg-gradient-to-br from-purple-900/30 to-violet-900/30 p-4 sm:p-6 rounded-xl border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">数据质量指数</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-purple-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">衡量平台数据的准确性和完整性</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">定义：</span>
                              <span className="text-gray-300">数据准确性、完整性、一致性综合评分</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">质量指数 = (准确性×0.4+完整性×0.3+一致性×0.3)</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≥90分</span>
                            </div>
                            <div>
                              <span className="text-purple-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">数据质量监控工具、审计报告</span>
                            </div>
                          </div>
                        </motion.div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5, delay: 0.8 }}
                          className="bg-gradient-to-br from-orange-900/30 to-red-900/30 p-4 sm:p-6 rounded-xl border border-orange-500/20 hover:border-orange-400/40 transition-all duration-300"
                        >
                          <h3 className="text-lg font-semibold text-white mb-3">安全事件率</h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-orange-300 font-medium">业务价值：</span>
                              <span className="text-gray-300">评估平台安全防护能力</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">定义：</span>
                              <span className="text-gray-300">单位时间内发生的安全事件数量</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">计算公式：</span>
                              <span className="text-gray-300">事件率 = 安全事件数/统计周期(月)</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">目标值：</span>
                              <span className="text-gray-300">≤2次/月</span>
                            </div>
                            <div>
                              <span className="text-orange-300 font-medium">数据来源：</span>
                              <span className="text-gray-300">安全监控系统、事件管理平台</span>
                            </div>
                          </div>
                        </motion.div>
                      </div>
                    </motion.div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* 右侧边栏 - 相关模块和学习进度 */}
          {!isFullscreen && (
            <div className="w-80 space-y-6">
              {/* 相关模块推荐 */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Users className="h-4 w-4 text-purple-400" />
                  <h3 className="text-base font-semibold text-white">相关模块</h3>
                </div>

                <div className="space-y-2">
                  {relatedModules.map((relatedModule, index) => (
                    <motion.div
                      key={relatedModule.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: 0.1 * index }}
                      onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        navigate(`/supply-chain/module/${relatedModule.id}`);
                      }}
                      className="block bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-2 transition-all duration-200 hover:scale-105 cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="text-white font-medium text-sm truncate">
                            {relatedModule.name}
                          </div>
                          <div className="text-gray-400 text-xs mt-1 line-clamp-1">
                            {relatedModule.description}
                          </div>
                          <div className="mt-1 flex items-center space-x-1">
                            <span className={`px-1.5 py-0.5 rounded-full text-xs font-medium ${difficultyMap[relatedModule.difficulty as keyof typeof difficultyMap]?.bg
                              } ${difficultyMap[relatedModule.difficulty as keyof typeof difficultyMap]?.color
                              }`}>
                              {relatedModule.difficulty}
                            </span>
                            <span className="text-xs text-gray-400">{relatedModule.estimatedTime}</span>
                          </div>
                        </div>
                        <ChevronRight className="h-3 w-3 text-gray-400 ml-2" />
                      </div>
                    </motion.div>
                  ))}
                  {relatedModules.length === 0 && (
                    <div className="text-center py-3">
                      <p className="text-gray-400 text-xs">暂无相关模块</p>
                    </div>
                  )}
                </div>
              </div>

              {/* 学习进度 */}
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4">
                <h3 className="text-base font-semibold text-white mb-3">学习进度</h3>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs text-gray-300 mb-1">
                      <span>完成度</span>
                      <span>75%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                      <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ModuleDetail;