import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import TechBackground from '@/components/TechBackground';
import { 
  Target, 
  Lightbulb, 
  Layers, 
  Map, 
  Workflow, 
  Zap, 
  Rocket, 
  Users,
  CheckCircle,
  ArrowRight,
  Star,
  Award,
  TrendingUp,
  MessageCircle,
  Bot,
  Search,
  FileText,
  PenTool,
  Code,
  BookOpen,
  BarChart3,
  Info
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductIntroduction = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const features = [
    {
      title: "知识体系化",
      description: "将复杂的技术知识进行结构化整理",
      icon: <BookOpen className="w-6 h-6" />,
      color: "from-primary-400 to-primary-600"
    },
    {
      title: "可视化展示",
      description: "通过图表和动画直观展示数据",
      icon: <BarChart3 className="w-6 h-6" />,
      color: "from-secondary-400 to-secondary-600"
    },
    {
      title: "交互式学习",
      description: "提供丰富的交互体验和实时反馈",
      icon: <Users className="w-6 h-6" />,
      color: "from-tech-400 to-tech-600"
    },
    {
      title: "知识问答机器人",
      description: "智能问答系统，提供即时知识查询",
      icon: <MessageCircle className="w-6 h-6" />,
      color: "from-accent-400 to-accent-600"
    }
  ];

  const techHighlights = [
    {
      title: "智能知识图谱",
      description: "基于AI技术构建的知识关联网络",
      icon: <Star className="w-6 h-6" />,
      color: "from-primary-400 to-primary-600"
    },
    {
      title: "交互式学习",
      description: "丰富的动画和可视化展示",
      icon: <Zap className="w-6 h-6" />,
      color: "from-secondary-400 to-secondary-600"
    },
    {
      title: "响应式设计",
      description: "适配多种设备的现代化界面",
      icon: <Award className="w-6 h-6" />,
      color: "from-tech-400 to-tech-600"
    },
    {
      title: "爬虫MCP",
      description: "全面爬取、整理CVTE KB知识库",
      icon: <Search className="w-6 h-6" />,
      color: "from-accent-400 to-accent-600"
    },
    {
      title: "PDF转MD MCP",
      description: "外部电子书知识转换为Markdown格式",
      icon: <FileText className="w-6 h-6" />,
      color: "from-primary-400 to-primary-600"
    },
    {
      title: "DrawIO绘图MCP",
      description: "根据文字、图片提示绘制流程图",
      icon: <PenTool className="w-6 h-6" />,
      color: "from-secondary-400 to-secondary-600"
    },
    {
      title: "AI IDE",
      description: "产品开发智能化工具",
      icon: <Code className="w-6 h-6" />,
      color: "from-tech-400 to-tech-600"
    }
  ];

  const roadmapItems = [
    {
      phase: "第一阶段",
      title: "基础平台建设",
      description: "完善知识库和基础功能",
      timeline: "2025 Q1",
      color: "from-primary-400 to-primary-600",
      icon: <Layers className="w-6 h-6" />
    },
    {
      phase: "第二阶段",
      title: "AI助手集成",
      description: "个性化推荐",
      timeline: "2025 Q3",
      color: "from-secondary-400 to-secondary-600",
      icon: <Bot className="w-6 h-6" />
    },
    {
      phase: "第三阶段",
      title: "生态系统扩展",
      description: "构建完整的学习生态",
      timeline: "2026 Q1",
      color: "from-tech-400 to-tech-600",
      icon: <TrendingUp className="w-6 h-6" />
    }
  ];

  const teamMembers = [
    {
      name: "彭志谭",
      role: "产品经理",
      description: "负责产品规划和用户体验设计",
      color: "from-primary-400 to-primary-600"
    },
    {
      name: "夏仁良",
      role: "知识修订",
      description: "专业知识内容审核和优化",
      color: "from-secondary-400 to-secondary-600"
    },
    {
      name: "廖明楷",
      role: "知识问答",
      description: "智能问答系统开发和维护",
      color: "from-tech-400 to-tech-600"
    },
    {
      name: "詹楚江",
      role: "上线部署",
      description: "系统架构和运维保障",
      color: "from-accent-400 to-accent-600"
    }
  ];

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
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                产品
                <br />
                <span className="bg-gradient-to-r from-primary-400 via-secondary-400 to-tech-400 bg-clip-text text-transparent">
                  介绍
                </span>
              </motion.h1>
              
              <motion.p
                className="text-xl md:text-2xl text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                深入了解知识学习平台的设计理念、核心功能和技术特色
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* 产品背景 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
            >
              <div className="flex items-center justify-center mb-6">
                <Target className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">产品背景</h2>
              </div>
              <div className="max-w-4xl mx-auto">
                <motion.div
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-lg text-white/80 leading-relaxed mb-6">
                    在数字化转型的浪潮中，制造企业面临着知识管理分散、学习资源缺乏系统性、
                    员工技能提升路径不清晰等挑战。传统的培训方式已无法满足快速发展的业务需求。
                  </p>
                  <p className="text-lg text-white/80 leading-relaxed">
                    知识学习平台应运而生，致力于构建一个集知识管理、学习导航、实践应用于一体的
                    综合性学习生态系统，助力企业实现知识资产的有效管理和人才能力的持续提升。
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 产品价值 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
            >
              <div className="flex items-center justify-center mb-6">
                <Lightbulb className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">产品价值</h2>
              </div>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                  variants={fadeInUp}
                  whileHover={{ y: -10, scale: 1.05 }}
                >
                  <motion.div 
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/70">{feature.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 产品详细介绍 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
            >
              <div className="flex items-center justify-center mb-6">
                <Layers className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">产品详细介绍</h2>
              </div>
            </motion.div>

            {/* 功能框架 */}
            <motion.div className="mb-16" {...fadeInUp}>
              <h3 className="text-2xl font-bold text-white mb-8 text-center">功能框架</h3>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Map className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">知识地图</h4>
                    <p className="text-white/70 text-sm">可视化的知识结构导航</p>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Workflow className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">学习路径</h4>
                    <p className="text-white/70 text-sm">个性化的学习进度管理</p>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-tech-400 to-tech-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">实践应用</h4>
                    <p className="text-white/70 text-sm">结合实际场景的案例学习</p>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-accent-400 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">知识问答机器人</h4>
                    <p className="text-white/70 text-sm">智能问答和学习辅助</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 使用地图 */}
            <motion.div className="mb-16" {...fadeInUp}>
              <h3 className="text-2xl font-bold text-white mb-8 text-center">使用地图</h3>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-8">
                  <div className="flex-1 text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">1</span>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">选择领域</h4>
                    <p className="text-white/70 text-sm">从五大核心领域中选择感兴趣的方向</p>
                  </div>
                  <ArrowRight className="w-8 h-8 text-blue-400/60 hidden md:block" />
                  <div className="flex-1 text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">2</span>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">探索知识</h4>
                    <p className="text-white/70 text-sm">通过知识地图深入了解相关内容</p>
                  </div>
                  <ArrowRight className="w-8 h-8 text-blue-400/60 hidden md:block" />
                  <div className="flex-1 text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-tech-400 to-tech-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white font-bold text-xl">3</span>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">实践应用</h4>
                    <p className="text-white/70 text-sm">结合实际工作场景进行学习实践</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 操作流程 */}
            <motion.div {...fadeInUp}>
              <h3 className="text-2xl font-bold text-white mb-8 text-center">操作流程</h3>
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary-400 to-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">访问平台首页</h4>
                      <p className="text-white/70">通过导航栏选择感兴趣的学习领域</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-secondary-400 to-secondary-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">浏览知识地图</h4>
                      <p className="text-white/70">查看完整的知识结构和学习路径</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-tech-400 to-tech-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">深入学习模块</h4>
                      <p className="text-white/70">点击具体模块查看详细内容和案例</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-accent-400 to-accent-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white font-bold text-sm">4</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-1">实践应用</h4>
                      <p className="text-white/70">结合工作实际，应用所学知识解决问题</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 场景与角色适配（项目化） */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div className="text-center mb-16" {...fadeInUp}>
              <div className="flex items-center justify-center mb-6">
                <Users className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">场景与角色适配</h2>
              </div>
              <p className="text-white/80 max-w-4xl mx-auto">结合CVTE制造供应链特点，围绕不同角色提供定制化学习与资料聚合入口</p>
            </motion.div>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={staggerContainer} initial="initial" animate="animate">
              {[ 
                { title: '供应计划员', desc: '需求预测、库存计划、供需平衡方法论与实操指引', doc: '/documents/three-lines-of-defense' },
                { title: '采购经理', desc: '采购策略、供应商管理、成本优...' },
                { title: '仓储与物流', desc: '入库出库、周转效率、库容优化与异常处理', doc: '/documents/high-cost-inventory-solutions' },
                { title: '供应商开发', desc: '供应商评估、导入流程与协同改进机制', doc: '/documents/heavy-to-light-assets' },
                { title: '数据分析师', desc: '指标口径、数据质量校验与可视化呈现最佳实践', doc: '/documents/demand-forecasting-inventory-planning' },
                { title: '业务负责人', desc: '目标拆解、经营看板、滚动评审与例会机制', doc: '/knowledge' }
              ].map((item, idx) => (
                <motion.div key={idx} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300" variants={fadeInUp} whileHover={{ y: -6 }}>
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center text-white mr-3">
                      <Users className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  </div>
                  <p className="text-white/70 mb-4">{item.desc}</p>
                  <div className="flex gap-3">
                    <Link to={item.doc} className="inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition-all">
                      <FileText className="w-4 h-4 mr-2" />
                      查看示例
                    </Link>
                    <Link to="/knowledge" className="inline-flex items-center px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all">
                      <Search className="w-4 h-4 mr-2" />
                      去知识库
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 技术亮点 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
            >
              <div className="flex items-center justify-center mb-6">
                <Zap className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">技术亮点</h2>
              </div>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {techHighlights.map((tech, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                  variants={fadeInUp}
                  whileHover={{ y: -10, scale: 1.05 }}
                >
                  <motion.div 
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${tech.color} flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {tech.icon}
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white mb-4">{tech.title}</h3>
                  <p className="text-white/70">{tech.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 实现过程 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div className="text-center mb-16" {...fadeInUp}>
              <div className="flex items-center justify-center mb-6">
                <Zap className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">实现过程</h2>
              </div>
              <p className="text-white/80 max-w-4xl mx-auto">从需求分析到技术实现，完整的项目开发流程</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* 需求分析与规划 */}
              <motion.div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10" variants={fadeInUp}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white mr-4">
                    <FileText className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">需求分析与规划</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-400 text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">需求文档编写</h4>
                      <p className="text-white/70">详细记录功能需求、非功能需求和约束条件</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-blue-400 text-xs font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">功能清单梳理</h4>
                      <p className="text-white/70">系统化整理功能点，明确优先级和依赖关系</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 系统架构设计 */}
              <motion.div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10" variants={fadeInUp}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center text-white mr-4">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">系统架构设计</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-purple-400 text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">架构设计文档编制</h4>
                      <p className="text-white/70">绘制系统架构图，定义模块和接口</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-purple-400 text-xs font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">技术方案评审</h4>
                      <p className="text-white/70">多角度评估技术选型，确保方案可行性</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 知识库构建 */}
              <motion.div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10" variants={fadeInUp}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center text-white mr-4">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">知识库构建</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-400 text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">内部知识汇总</h4>
                      <p className="text-white/70">使用KB爬取MCP工具收集内部知识</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-400 text-xs font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">外部知识处理</h4>
                      <p className="text-white/70">通过PDF转MD程序处理外部文档</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-400 text-xs font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">知识沉淀</h4>
                      <p className="text-white/70">使用知识归纳总结Python程序处理知识</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-400 text-xs font-bold">4</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">可视化呈现</h4>
                      <p className="text-white/70">利用drawio流程图绘制MCP工具创建图表</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-400 text-xs font-bold">5</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">智能问答系统</h4>
                      <p className="text-white/70">集成dify问答机器人实现智能交互</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* 核心技术实现 */}
              <motion.div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10" variants={fadeInUp}>
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center text-white mr-4">
                    <Code className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">核心技术实现</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-orange-400 text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium text-white mb-1">Trae AI IDE开发</h4>
                      <p className="text-white/70">集成智能代码生成功能，提升开发效率</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 开发团队 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
            >
              <div className="flex items-center justify-center mb-6">
                <Users className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">开发团队</h2>
              </div>
              <p className="text-white/80 max-w-4xl mx-auto">专业的技术团队，为您提供优质的服务</p>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                  variants={fadeInUp}
                  whileHover={{ y: -10, scale: 1.05 }}
                >
                  <motion.div 
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${member.color} flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Users className="w-8 h-8" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                  <p className="text-white/70 text-sm mb-3">{member.role}</p>
                  <p className="text-white/60 text-xs">{member.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">知识学习平台</h3>
              <p className="text-white/70 mb-6">专注于制造企业数字化转型知识分享</p>
              <div className="flex justify-center space-x-6">
                <Link to="/knowledge" className="text-white/60 hover:text-white transition-colors">
                  知识库
                </Link>
                <Link to="/documents" className="text-white/60 hover:text-white transition-colors">
                  文档
                </Link>
                <Link to="/" className="text-white/60 hover:text-white transition-colors">
                  首页
                </Link>
              </div>
              <p className="text-xs text-white/40 mt-8">专注于制造企业数字化转型知识分享</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default ProductIntroduction;