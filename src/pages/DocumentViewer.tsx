import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Download, Share2, ChevronUp } from 'lucide-react';
import MarkdownViewer from '@/components/MarkdownViewer';

interface DocumentInfo {
  id: string;
  title: string;
  description: string;
  filePath: string;
  category: string;
  tags: string[];
}

const documentMap: Record<string, DocumentInfo> = {
  'procurement-supply-chain-management-3rd': {
    id: 'procurement-supply-chain-management-3rd',
    title: '采购与供应链管理：一个实践者的角度（第3版）',
    description: '刘宝红供应链管理经典著作，从实践者角度深入解析采购与供应链管理的核心理念和方法论。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\MD\\采购与供应链管理：一个实践者的角度（第3版）.md',
    category: '核心理论',
    tags: ['采购管理', '供应链理论', '实践指南']
  },
  'three-lines-of-defense': {
    id: 'three-lines-of-defense',
    title: '供应链的三道防线：需求预测、库存计划、供应链执行',
    description: '系统阐述供应链管理的三道防线理论，提供需求预测、库存计划和执行管理的完整解决方案。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\MD\\供应链的三道防线：需求预测、库存计划、供应链执行.md',
    category: '核心理论',
    tags: ['需求预测', '库存计划', '执行管理']
  },
  'high-cost-inventory-solutions': {
    id: 'high-cost-inventory-solutions',
    title: '供应链管理：高成本、高库存、重资产的解决方案',
    description: '针对企业面临的高成本、高库存、重资产问题，提供系统性的供应链优化解决方案。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\MD\\供应链管理：高成本、高库存、重资产的解决方案.md',
    category: '解决方案',
    tags: ['成本控制', '库存优化', '资产管理']
  },
  'practitioner-expert-path': {
    id: 'practitioner-expert-path',
    title: '供应链管理：实践者的专家之路',
    description: '供应链管理职业发展指南，从初学者到专家的成长路径和能力建设体系。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\MD\\供应链管理：实践者的专家之路 (刘宝红).md',
    category: '职业发展',
    tags: ['职业发展', '能力建设', '专家成长']
  },
  'heavy-to-light-assets': {
    id: 'heavy-to-light-assets',
    title: '供应链管理：重资产到轻资产的解决方案',
    description: '探讨企业从重资产向轻资产转型的策略和方法，提升投资回报率和运营效率。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\MD\\供应链管理：重资产到轻资产的解决方案 (刘宝红).md',
    category: '解决方案',
    tags: ['资产转型', '轻资产', '运营优化']
  },
  'demand-forecasting-inventory-planning': {
    id: 'demand-forecasting-inventory-planning',
    title: '需求预测和库存计划：一个实践者的角度',
    description: '深入解析需求预测和库存计划的技术方法和管理实践，提供可操作的实施指南。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\MD\\需求预测和库存计划：一个实践者的角度.md',
    category: '技术方法',
    tags: ['需求预测', '库存计划', '技术方法']
  },
  'supply-chain-knowledge-base': {
    id: 'supply-chain-knowledge-base',
    title: '行业供应链领域知识库',
    description: '供应链管理领域的综合知识库，涵盖理论基础、实践方法和行业应用。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\行业供应链领域知识库.md',
    category: '知识库',
    tags: ['知识库', '理论基础', '行业应用']
  },
  'cvte-supply-chain-knowledge': {
    id: 'cvte-supply-chain-knowledge',
    title: 'CVTE供应链管理知识库',
    description: 'CVTE企业供应链管理实践知识库，结合显示设备制造业特色的管理体系和方法。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\CVTE供应链管理知识库.md',
    category: 'CVTE实践',
    tags: ['CVTE', '企业实践', '制造业']
  },
  'supply-chain-terminology': {
    id: 'supply-chain-terminology',
    title: '供应链域术语',
    description: '供应链管理领域的标准术语和概念定义，为专业交流和学习提供统一的语言基础。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识\\供应链域术语.md',
    category: '术语标准',
    tags: ['术语', '标准', '概念定义']
  },
  'huawei-digital-transformation': {
    id: 'huawei-digital-transformation',
    title: '华为数字化转型之道',
    description: '华为公司数字化转型的方法论和实践经验，涵盖转型框架、实施路径和关键成功要素。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\public\\documents\\华为数字化转型之道.md',
    category: '数字化转型',
    tags: ['华为', '数字化转型', '方法论', '实践']
  },
  'huawei-digital-transformation-summary': {
    id: 'huawei-digital-transformation-summary',
    title: '华为数字化转型之道（总结版）',
    description: '总结版文档，整合各章节核心要点，新增概述与使用指南以便快速阅览与检索。',
    filePath: 'd:\\my-project\\CVTE\\metric_management_platform\\public\\documents\\华为数字化转型之道-总结版.md',
    category: '数字化转型（摘要）',
    tags: ['华为', '数字化转型', '摘要', '实践要点']
  }
};

// 动态文档发现函数
const findDocumentByPath = async (pathId: string): Promise<DocumentInfo | null> => {
  // 首先检查静态映射
  if (documentMap[pathId]) {
    return documentMap[pathId];
  }

  // 动态查找逻辑
  const basePath = 'd:\\my-project\\CVTE\\metric_management_platform\\供应链知识库\\03-文档资料\\AI知识库\\行业知识';
  
  // 根据路径ID生成可能的文档标题
  const titleMappings: Record<string, { title: string; description: string; category: string; tags: string[] }> = {
    'procurement-supply-chain-management-3rd': {
      title: '采购与供应链管理：一个实践者的角度（第3版）',
      description: '刘宝红供应链管理经典著作，从实践者角度深入解析采购与供应链管理的核心理念和方法论。',
      category: '核心理论',
      tags: ['采购管理', '供应链理论', '实践指南']
    },
    'high-cost-inventory-solutions': {
      title: '供应链管理：高成本、高库存、重资产的解决方案',
      description: '针对企业面临的高成本、高库存、重资产问题，提供系统性的供应链优化解决方案。',
      category: '解决方案',
      tags: ['成本控制', '库存优化', '资产管理']
    },
    'three-lines-of-defense': {
      title: '供应链的三道防线：需求预测、库存计划、供应链执行',
      description: '系统阐述供应链管理的三道防线理论，提供需求预测、库存计划和执行管理的完整解决方案。',
      category: '核心理论',
      tags: ['需求预测', '库存计划', '执行管理']
    },
    'practitioner-expert-path': {
      title: '供应链管理：实践者的专家之路',
      description: '供应链管理职业发展指南，从初学者到专家的成长路径和能力建设体系。',
      category: '职业发展',
      tags: ['职业发展', '能力建设', '专家成长']
    },
    'heavy-to-light-assets': {
      title: '供应链管理：重资产到轻资产的解决方案',
      description: '探讨企业从重资产向轻资产转型的策略和方法，提升投资回报率和运营效率。',
      category: '解决方案',
      tags: ['资产转型', '轻资产', '运营优化']
    },
    'demand-forecasting-inventory-planning': {
      title: '需求预测和库存计划：一个实践者的角度',
      description: '深入解析需求预测和库存计划的技术方法和管理实践，提供可操作的实施指南。',
      category: '技术方法',
      tags: ['需求预测', '库存计划', '技术方法']
    }
  };

  const mapping = titleMappings[pathId];
  if (mapping) {
    // 尝试查找对应的MD文件
    const possiblePaths = [
      `${basePath}\\MD\\${mapping.title.split('：')[0]}*.md`,
      `${basePath}\\${mapping.title}.md`,
      `${basePath}\\行业供应链领域知识库.md`,
      `${basePath}\\CVTE供应链管理知识库.md`
    ];

    // 根据标题匹配文件
    let filePath = '';
    if (pathId === 'procurement-supply-chain-management-3rd') {
      filePath = `${basePath}\\MD\\采购与供应链管理：一个实践者的角度（第3版）.md`;
    } else if (pathId === 'high-cost-inventory-solutions') {
      filePath = `${basePath}\\MD\\供应链管理：高成本、高库存、重资产的解决方案.md`;
    } else if (pathId === 'three-lines-of-defense') {
      filePath = `${basePath}\\MD\\供应链的三道防线：需求预测、库存计划、供应链执行.md`;
    } else if (pathId === 'practitioner-expert-path') {
      filePath = `${basePath}\\MD\\供应链管理：实践者的专家之路 (刘宝红).md`;
    } else if (pathId === 'heavy-to-light-assets') {
      filePath = `${basePath}\\MD\\供应链管理：重资产到轻资产的解决方案 (刘宝红).md`;
    } else if (pathId === 'demand-forecasting-inventory-planning') {
      filePath = `${basePath}\\MD\\需求预测和库存计划：一个实践者的角度.md`;
    } else if (pathId === 'supply-chain-knowledge-base') {
      filePath = `${basePath}\\行业供应链领域知识库.md`;
    } else if (pathId === 'cvte-supply-chain-knowledge') {
      filePath = `${basePath}\\CVTE供应链管理知识库.md`;
    } else if (pathId === 'supply-chain-terminology') {
      filePath = `${basePath}\\供应链域术语.md`;
    }

    if (filePath) {
      return {
        id: pathId,
        title: mapping.title,
        description: mapping.description,
        filePath: filePath,
        category: mapping.category,
        tags: mapping.tags
      };
    }
  }

  return null;
};

const DocumentViewer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [document, setDocument] = useState<DocumentInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [showScrollToTop, setShowScrollToTop] = useState(false);

  useEffect(() => {
    const loadDocument = async () => {
      if (!id) {
        setLoading(false);
        return;
      }

      try {
        const foundDocument = await findDocumentByPath(id);
        setDocument(foundDocument);
      } catch (error) {
        console.error('加载文档失败:', error);
        setDocument(null);
      } finally {
        setLoading(false);
      }
    };

    loadDocument();
  }, [id]);

  // 滚动事件监听器
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || window.document.documentElement.scrollTop;
      setShowScrollToTop(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 平滑滚动到顶部
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-gray-300">正在加载文档...</p>
        </div>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
        <div className="text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">文档未找到</h2>
          <p className="text-gray-300 mb-6">请检查文档链接是否正确</p>
          <Link
            to="/knowledge"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回知识库</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* Header */}
      <div className="bg-gray-800/50 backdrop-blur-md shadow-sm border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Navigation */}
            <div className="flex items-center space-x-6 mb-4">
              <Link
                to="/knowledge"
                className="inline-flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors group"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
                <FileText className="w-4 h-4" />
                <span>返回知识库</span>
              </Link>
            </div>

            {/* Document Info */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <span className="text-sm font-medium text-gray-300 bg-gray-700/50 px-2 py-1 rounded-full">
                    {document.category}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {document.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  {document.title}
                </h1>
                <p className="text-lg text-gray-300">
                  {document.description}
                </p>
              </div>

              {/* Actions */}
              <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                <button className="inline-flex items-center space-x-2 bg-gray-700/50 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-600/50 transition-colors">
                  <Download className="w-4 h-4" />
                  <span>下载</span>
                </button>
                <button className="inline-flex items-center space-x-2 bg-gray-700/50 text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-600/50 transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>分享</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MarkdownViewer 
          filePath={document.filePath}
          title={document.title}
        />
        
        {/* Document Metadata */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-8 bg-gray-800/50 backdrop-blur-md rounded-xl shadow-md border border-gray-700/50 p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">文档信息</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">分类</p>
              <span className="inline-block bg-gray-700/50 text-gray-200 px-3 py-1 rounded-full text-sm font-medium">
                {document.category}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">标签</p>
              <div className="flex flex-wrap gap-2">
                {document.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 回到顶部按钮 */}
      {showScrollToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
          aria-label="回到顶部"
        >
          <ChevronUp className="w-6 h-6" />
        </motion.button>
      )}
    </div>
  );
};

export default DocumentViewer;