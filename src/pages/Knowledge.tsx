import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Book, FileText, Target, TrendingUp, BarChart3, Users, Database, ArrowLeft, Home, Share2, X } from 'lucide-react';

interface Document {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: React.ReactNode;
  path: string;
  tags: string[];
  svgPath?: string;
}

const documents: Document[] = [
  {
    id: '10',
    title: '华为数字化转型之道',
    description: '华为企业架构与变革管理部著作，系统阐述华为数字化转型的战略选择、框架方法、实践经验和平台能力建设。',
    category: '数字化转型',
    icon: <Database className="w-6 h-6" />,
    path: 'huawei-digital-transformation',
    tags: ['数字化转型', '企业架构', '变革管理', '华为实践'],
    svgPath: `${import.meta.env.BASE_URL}svgs/华为数字化转型之道-思维导图.svg`
  },
  {
    id: '7',
    title: '供应链领域知识库',
    description: '供应链管理领域的综合知识库，涵盖理论基础、实践方法和行业应用。',
    category: '知识库',
    icon: <Database className="w-6 h-6" />,
    path: 'supply-chain-knowledge-base',
    tags: ['知识库', '理论基础', '行业应用']
  },
  {
    id: '8',
    title: 'CVTE供应链管理知识库',
    description: 'CVTE企业供应链管理实践知识库，结合显示设备制造业特色的管理体系和方法。',
    category: 'CVTE实践',
    icon: <FileText className="w-6 h-6" />,
    path: 'cvte-supply-chain-knowledge',
    tags: ['CVTE', '企业实践', '制造业']
  },
  {
    id: '9',
    title: '供应链域术语',
    description: '供应链管理领域的标准术语和概念定义，为专业交流和学习提供统一的语言基础。',
    category: '术语标准',
    icon: <Book className="w-6 h-6" />,
    path: 'supply-chain-terminology',
    tags: ['术语', '标准', '概念定义']
  },
  {
    id: '1',
    title: '采购与供应链管理：一个实践者的角度（第3版）',
    description: '刘宝红供应链管理经典著作，从实践者角度深入解析采购与供应链管理的核心理念和方法论。',
    category: '核心理论',
    icon: <Book className="w-6 h-6" />,
    path: 'procurement-supply-chain-management-3rd',
    tags: ['采购管理', '供应链理论', '实践指南']
  },
  {
    id: '2',
    title: '供应链的三道防线：需求预测、库存计划、供应链执行',
    description: '系统阐述供应链管理的三道防线理论，提供需求预测、库存计划和执行管理的完整解决方案。',
    category: '核心理论',
    icon: <Target className="w-6 h-6" />,
    path: 'three-lines-of-defense',
    tags: ['需求预测', '库存计划', '执行管理']
  },
  {
    id: '3',
    title: '供应链管理：高成本、高库存、重资产的解决方案',
    description: '针对企业面临的高成本、高库存、重资产问题，提供系统性的供应链优化解决方案。',
    category: '解决方案',
    icon: <TrendingUp className="w-6 h-6" />,
    path: 'high-cost-inventory-solutions',
    tags: ['成本控制', '库存优化', '资产管理']
  },
  {
    id: '4',
    title: '供应链管理：实践者的专家之路',
    description: '供应链管理职业发展指南，从初学者到专家的成长路径和能力建设体系。',
    category: '职业发展',
    icon: <Users className="w-6 h-6" />,
    path: 'practitioner-expert-path',
    tags: ['职业发展', '能力建设', '专家成长']
  },
  {
    id: '5',
    title: '供应链管理：重资产到轻资产的解决方案',
    description: '探讨企业从重资产向轻资产转型的策略和方法，提升投资回报率和运营效率。',
    category: '解决方案',
    icon: <BarChart3 className="w-6 h-6" />,
    path: 'heavy-to-light-assets',
    tags: ['资产转型', '轻资产', '运营优化']
  },
  {
    id: '6',
    title: '需求预测和库存计划：一个实践者的角度',
    description: '深入解析需求预测和库存计划的技术方法和管理实践，提供可操作的实施指南。',
    category: '技术方法',
    icon: <BarChart3 className="w-6 h-6" />,
    path: 'demand-forecasting-inventory-planning',
    tags: ['需求预测', '库存计划', '技术方法']
  }
];

const categories = ['全部', '数字化转型', '核心理论', '解决方案', '职业发展', '技术方法', '知识库', 'CVTE实践', '术语标准'];

const Knowledge: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [previewSvg, setPreviewSvg] = useState<string | null>(null);


  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === '全部' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <div className="bg-gray-800/50 backdrop-blur-sm shadow-sm border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Back to Home Button */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6"
            >
              <Link
                to="/"
                className="inline-flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors duration-200 group"
              >
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" />
                <Home className="w-5 h-5" />
                <span className="font-medium">返回首页</span>
              </Link>
            </motion.div>
            
            <h1 className="text-4xl font-bold text-white mb-4">
              供应链知识库
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl">
              基于刘宝红供应链管理理论体系，为CVTE指标管理平台项目提供完整的供应链领域理论基础和实践指导
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          {/* Search Box */}
          <div className="relative mb-6">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="搜索文档、标签或内容..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-600 rounded-lg leading-5 bg-gray-800/50 backdrop-blur-sm text-white placeholder-gray-400 focus:outline-none focus:placeholder-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-800/50 backdrop-blur-sm text-gray-300 hover:bg-gray-700/50 border border-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Documents Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredDocuments.map((doc, index) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl border border-gray-700/50 transition-all duration-300 overflow-hidden group"
            >
              <div className="p-6">
                {/* Icon and Category */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 group-hover:bg-blue-500/30 transition-colors duration-200">
                      {doc.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-400 bg-gray-700/50 px-2 py-1 rounded-full">
                      {doc.category}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-3 line-clamp-2 group-hover:text-blue-400 transition-colors duration-200">
                  {doc.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                  {doc.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {doc.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-4">
                  <Link
                    to={`/documents/${doc.path}`}
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-medium"
                  >
                    <FileText className="w-4 h-4" />
                    <span>查看文档</span>
                  </Link>
                  {doc.svgPath && (
                    <button
                      onClick={() => setPreviewSvg(doc.svgPath!)}
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-gray-600 to-gray-700 text-white px-4 py-2 rounded-lg hover:from-gray-700 hover:to-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-medium"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>思维导图</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* No Results */}
        {filteredDocuments.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-gray-500 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">未找到相关文档</h3>
            <p className="text-gray-400">请尝试调整搜索关键词或筛选条件</p>
          </motion.div>
        )}

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-md border border-gray-700/50 p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">知识库统计</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-400">{documents.length}</div>
              <div className="text-sm text-gray-400">总文档数</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{categories.length - 1}</div>
              <div className="text-sm text-gray-400">分类数量</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">{filteredDocuments.length}</div>
              <div className="text-sm text-gray-400">当前显示</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">100%</div>
              <div className="text-sm text-gray-400">覆盖率</div>
            </div>
          </div>
        </motion.div>


      </div>

      {/* SVG Preview Modal */}
      {previewSvg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setPreviewSvg(null)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative w-full h-full p-4 md:p-8 lg:p-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewSvg(null)}
              className="absolute top-4 right-4 text-white bg-gray-800/50 rounded-full p-2 hover:bg-gray-700/70 transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-full h-full flex items-center justify-center">
              <motion.img
                src={previewSvg}
                alt="Mind Map Preview"
                className="max-w-full max-h-full object-contain bg-white"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Knowledge;
