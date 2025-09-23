import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, Filter, SortAsc, SortDesc, Clock, Target, Lightbulb, ChevronRight } from 'lucide-react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useSupplyChainStore } from '@/store/supplyChainStore';
import { Module } from '@/types/supplyChain';

interface SearchResult {
  module: Module;
  matchType: 'name' | 'description' | 'keyPoints' | 'bestPractices';
  matchText: string;
  relevanceScore: number;
}

type SortOption = 'relevance' | 'name' | 'difficulty' | 'time';
type SortOrder = 'asc' | 'desc';

const SearchResults: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { modules, categories } = useSupplyChainStore();
  
  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [filterCategory, setFilterCategory] = useState(searchParams.get('category') || 'all');
  const [filterDifficulty, setFilterDifficulty] = useState(searchParams.get('difficulty') || 'all');
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [showFilters, setShowFilters] = useState(false);

  // 更新URL参数
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchTerm) params.set('q', searchTerm);
    if (filterCategory !== 'all') params.set('category', filterCategory);
    if (filterDifficulty !== 'all') params.set('difficulty', filterDifficulty);
    setSearchParams(params);
  }, [searchTerm, filterCategory, filterDifficulty, setSearchParams]);

  // 搜索和筛选逻辑
  const searchResults = useMemo(() => {
    if (!searchTerm.trim()) return [];

    const results: SearchResult[] = [];
    const term = searchTerm.toLowerCase();

    modules.forEach(module => {
      // 分类筛选
      if (filterCategory !== 'all' && module.categoryId !== filterCategory) return;
      
      // 难度筛选
      if (filterDifficulty !== 'all' && module.difficulty !== filterDifficulty) return;

      let relevanceScore = 0;
      const matches: { type: SearchResult['matchType']; text: string; score: number }[] = [];

      // 模块名称匹配
      if (module.name.toLowerCase().includes(term)) {
        const score = module.name.toLowerCase() === term ? 100 : 80;
        matches.push({ type: 'name', text: module.name, score });
        relevanceScore += score;
      }

      // 描述匹配
      if (module.description.toLowerCase().includes(term)) {
        matches.push({ type: 'description', text: module.description, score: 60 });
        relevanceScore += 60;
      }

      // 核心要点匹配
      module.keyPoints.forEach(point => {
        if (point.toLowerCase().includes(term)) {
          matches.push({ type: 'keyPoints', text: point, score: 40 });
          relevanceScore += 40;
        }
      });

      // 经验总结匹配
      module.bestPractices.forEach(practice => {
        if (practice.toLowerCase().includes(term)) {
          matches.push({ type: 'bestPractices', text: practice, score: 30 });
          relevanceScore += 30;
        }
      });

      // 如果有匹配，添加到结果中
      if (matches.length > 0) {
        const bestMatch = matches.reduce((best, current) => 
          current.score > best.score ? current : best
        );
        
        results.push({
          module,
          matchType: bestMatch.type,
          matchText: bestMatch.text,
          relevanceScore
        });
      }
    });

    // 排序
    return results.sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'relevance':
          comparison = b.relevanceScore - a.relevanceScore;
          break;
        case 'name':
          comparison = a.module.name.localeCompare(b.module.name);
          break;
        case 'difficulty':
          const difficultyOrder = { '初级': 1, '中级': 2, '高级': 3 };
          comparison = (difficultyOrder[a.module.difficulty as keyof typeof difficultyOrder] || 0) - 
                      (difficultyOrder[b.module.difficulty as keyof typeof difficultyOrder] || 0);
          break;
        case 'time':
          const timeA = parseInt(a.module.estimatedTime.replace(/\D/g, '')) || 0;
          const timeB = parseInt(b.module.estimatedTime.replace(/\D/g, '')) || 0;
          comparison = timeA - timeB;
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }, [searchTerm, filterCategory, filterDifficulty, sortBy, sortOrder, modules]);

  // 高亮搜索词
  const highlightText = (text: string, term: string) => {
    if (!term.trim()) return text;
    
    const regex = new RegExp(`(${term})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <mark key={index} className="bg-yellow-400/30 text-yellow-200 px-1 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  // 获取匹配类型标签
  const getMatchTypeLabel = (type: SearchResult['matchType']) => {
    const labels = {
      name: '模块名称',
      description: '模块描述',
      keyPoints: '核心要点',
      bestPractices: '经验总结'
    };
    return labels[type];
  };

  // 难度映射
  const difficultyMap = {
    '初级': { className: 'bg-green-600 text-green-100', label: '初级' },
    '中级': { className: 'bg-yellow-600 text-yellow-100', label: '中级' },
    '高级': { className: 'bg-red-600 text-red-100', label: '高级' }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* 头部 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 space-y-3 sm:space-y-0"
        >
          <div className="flex items-center">
            <Link
              to="/supply-chain"
              className="mr-3 sm:mr-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors duration-200"
            >
              <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">搜索结果</h1>
              <p className="text-sm sm:text-base text-gray-300 mt-1">
                {searchTerm ? `搜索 "${searchTerm}" 的结果` : '请输入搜索关键词'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* 搜索栏 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6"
        >
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            {/* 搜索输入 */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索模块、要点、实践..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 bg-gray-700/50 border border-gray-600/50 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent text-sm sm:text-base"
              />
            </div>
            
            {/* 筛选按钮 */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 ${
                showFilters 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
              }`}
            >
              <Filter className="h-4 w-4" />
              <span className="text-sm sm:text-base">筛选</span>
            </button>
          </div>
          
          {/* 筛选面板 */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-4 pt-4 border-t border-gray-600/50"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {/* 分类筛选 */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">分类</label>
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="w-full bg-gray-700/50 border border-gray-600/50 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm sm:text-base"
                    >
                      <option value="all">所有分类</option>
                      {categories.map(category => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  {/* 难度筛选 */}
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">难度</label>
                    <select
                      value={filterDifficulty}
                      onChange={(e) => setFilterDifficulty(e.target.value)}
                      className="w-full bg-gray-700/50 border border-gray-600/50 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm sm:text-base"
                    >
                      <option value="all">所有难度</option>
                      <option value="初级">初级</option>
                      <option value="中级">中级</option>
                      <option value="高级">高级</option>
                    </select>
                  </div>
                  
                  {/* 排序 */}
                  <div className="sm:col-span-2 lg:col-span-1">
                    <label className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">排序</label>
                    <div className="flex space-x-2">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as SortOption)}
                        className="flex-1 bg-gray-700/50 border border-gray-600/50 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm sm:text-base"
                      >
                        <option value="relevance">相关性</option>
                        <option value="name">名称</option>
                        <option value="difficulty">难度</option>
                        <option value="time">时间</option>
                      </select>
                      <button
                        onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                        className="px-3 py-2 bg-gray-700/50 border border-gray-600/50 rounded-lg text-gray-300 hover:bg-gray-600/50 transition-colors duration-200"
                      >
                        {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* 搜索结果 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* 结果统计 */}
          {searchTerm && (
            <div className="mb-3 sm:mb-4">
              <p className="text-sm sm:text-base text-gray-300">
                找到 <span className="text-white font-semibold">{searchResults.length}</span> 个相关结果
              </p>
            </div>
          )}

          {/* 结果列表 */}
          <div className="space-y-3 sm:space-y-4">
            <AnimatePresence>
              {searchResults.map((result, index) => {
                const category = categories.find(c => c.id === result.module.categoryId);
                
                return (
                  <motion.div
                    key={result.module.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-4 sm:p-6 hover:border-gray-600/50 transition-colors duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        {/* 模块标题和分类 */}
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 mb-2">
                          <Link
                            to={`/supply-chain/module/${result.module.id}`}
                            className="text-lg sm:text-xl font-bold text-white hover:text-blue-400 transition-colors duration-200"
                          >
                            {highlightText(result.module.name, searchTerm)}
                          </Link>
                          <div className="flex items-center space-x-2">
                            <span className="px-2 py-1 bg-blue-600/20 text-blue-300 text-xs rounded-full">
                              {category?.name}
                            </span>
                            <span className="px-2 py-1 bg-purple-600/20 text-purple-300 text-xs rounded-full">
                              {getMatchTypeLabel(result.matchType)}
                            </span>
                          </div>
                        </div>
                        
                        {/* 模块描述 */}
                        <p className="text-sm sm:text-base text-gray-300 mb-3 line-clamp-2">
                          {result.matchType === 'description' 
                            ? highlightText(result.module.description, searchTerm)
                            : result.module.description
                          }
                        </p>
                        
                        {/* 匹配内容 */}
                        {result.matchType !== 'name' && result.matchType !== 'description' && (
                          <div className="bg-gray-700/30 border border-gray-600/30 rounded-lg p-2 sm:p-3 mb-3">
                            <div className="text-xs sm:text-sm text-gray-400 mb-1">
                              匹配内容 ({getMatchTypeLabel(result.matchType)}):
                            </div>
                            <p className="text-gray-300 text-xs sm:text-sm">
                              {highlightText(result.matchText, searchTerm)}
                            </p>
                          </div>
                        )}
                        
                        {/* 模块信息 */}
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium self-start ${
                            difficultyMap[result.module.difficulty as keyof typeof difficultyMap]?.className || 'bg-gray-600 text-gray-200'
                          }`}>
                            {result.module.difficulty}
                          </span>
                          <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4">
                            <div className="flex items-center text-gray-400 text-xs sm:text-sm">
                              <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                              {result.module.estimatedTime}
                            </div>
                            <div className="flex items-center text-gray-400 text-xs sm:text-sm">
                              <Target className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                              相关度: {Math.round((result.relevanceScore / 100) * 100)}%
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* 查看详情按钮 */}
                      <Link
                        to={`/supply-chain/module/${result.module.id}`}
                        className="ml-0 sm:ml-4 mt-3 sm:mt-0 p-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors duration-200 flex items-center justify-center sm:justify-start space-x-2 self-start"
                      >
                        <span className="text-sm sm:text-base">查看详情</span>
                        <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* 无结果提示 */}
          {searchTerm && searchResults.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-8 sm:py-12"
            >
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 sm:p-8">
                <Search className="h-12 w-12 sm:h-16 sm:w-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">未找到相关结果</h3>
                <p className="text-sm sm:text-base text-gray-400 mb-4">
                  没有找到与 "{searchTerm}" 相关的内容
                </p>
                <div className="text-xs sm:text-sm text-gray-500">
                  <p>建议：</p>
                  <ul className="mt-2 space-y-1">
                    <li>• 检查搜索词的拼写</li>
                    <li>• 尝试使用更通用的关键词</li>
                    <li>• 调整筛选条件</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {/* 空搜索提示 */}
          {!searchTerm && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-8 sm:py-12"
            >
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6 sm:p-8">
                <Search className="h-12 w-12 sm:h-16 sm:w-16 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">开始搜索</h3>
                <p className="text-sm sm:text-base text-gray-400 mb-4">
                  输入关键词搜索供应链知识模块
                </p>
                <div className="text-xs sm:text-sm text-gray-500">
                  <p>您可以搜索：</p>
                  <ul className="mt-2 space-y-1">
                    <li>• 模块名称</li>
                    <li>• 模块描述</li>
                    <li>• 核心要点</li>
                    <li>• 经验总结</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SearchResults;