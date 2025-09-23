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
  BarChart3
} from 'lucide-react';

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

        {/* 后续发展规划 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
            >
              <div className="flex items-center justify-center mb-6">
                <Rocket className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">后续发展规划</h2>
              </div>
            </motion.div>
            
            <motion.div
              className="space-y-8"
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              {roadmapItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 group"
                  variants={fadeInUp}
                  whileHover={{ x: 10 }}
                >
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-4">
                        <motion.div 
                          className={`bg-gradient-to-r ${item.color} p-2 rounded-lg mr-4 group-hover:scale-110 transition-transform duration-300`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <div className="text-white">
                            {item.icon}
                          </div>
                        </motion.div>
                        <span className="bg-gradient-to-r from-primary-400 to-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium mr-4">
                          {item.phase}
                        </span>
                        <span className="text-white/60 text-sm">{item.timeline}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                      <p className="text-white/70">{item.description}</p>
                    </div>
                    <ArrowRight className="w-6 h-6 text-blue-400 mt-4 md:mt-0 md:ml-4" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 作者团队 */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <motion.div
              className="text-center mb-16"
              {...fadeInUp}
            >
              <div className="flex items-center justify-center mb-6">
                <Users className="w-12 h-12 text-blue-400 mr-4" />
                <h2 className="text-4xl md:text-5xl font-bold text-white">作者团队</h2>
              </div>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                专业的团队，专注的态度，为您提供优质的学习体验
              </p>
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
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 text-center"
                  variants={fadeInUp}
                  whileHover={{ y: -10, scale: 1.05 }}
                >
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${member.color} flex items-center justify-center mx-auto mb-4`}>
                    <span className="text-white font-bold text-2xl">{member.name.charAt(0)}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                  <p className="text-primary-400 font-medium mb-3">{member.role}</p>
                  <p className="text-white/70 text-sm">{member.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative z-10 py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
          <div className="container mx-auto text-center">
            <motion.div
              className="text-white/60"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <p className="text-sm mb-2">© 2025 知识学习平台</p>
              <p className="text-xs text-white/40">专注于制造企业数字化转型知识分享</p>
            </motion.div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default ProductIntroduction;