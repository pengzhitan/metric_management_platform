import React, { useState, useEffect, useMemo, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { motion } from 'framer-motion';
import { FileText, AlertCircle, Loader2, List } from 'lucide-react';
import 'highlight.js/styles/atom-one-dark.css';
import mermaid from 'mermaid';

interface MarkdownViewerProps {
  filePath: string;
  title: string;
}

interface TocItem {
  id: string;
  text: string;
  level: number;
}

// 生成唯一的锚点ID
const generateId = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // 移除特殊字符
    .replace(/\s+/g, '-') // 空格替换为连字符
    .trim();
};

// 解析markdown内容，提取标题
const extractHeadings = (content: string): TocItem[] => {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const headings: TocItem[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = generateId(text);
    headings.push({ id, text, level });
  }

  return headings;
};

// 渲染 mermaid 流程图的组件
const MermaidChart: React.FC<{ code: string }> = ({ code }) => {
  const [svg, setSvg] = useState<string>('');
  const idRef = useRef(`mermaid-${Math.random().toString(36).slice(2)}`);

  useEffect(() => {
    let canceled = false;
    try {
      mermaid.initialize({ startOnLoad: false, securityLevel: 'loose', theme: 'neutral' });
      (async () => {
        try {
          const { svg } = await mermaid.render(idRef.current, code);
          if (!canceled) setSvg(svg);
        } catch (err: any) {
          if (!canceled) {
            setSvg(`<pre class="bg-red-50 text-red-700 p-3 rounded">Mermaid 渲染失败: ${err?.message || String(err)}</pre>`);
          }
        }
      })();
    } catch (err: any) {
      if (!canceled) {
        setSvg(`<pre class="bg-red-50 text-red-700 p-3 rounded">Mermaid 初始化失败: ${err?.message || String(err)}</pre>`);
      }
    }
    return () => { canceled = true; };
  }, [code]);

  return (
    <div className="my-4 overflow-x-auto" dangerouslySetInnerHTML={{ __html: svg || '<div class="text-gray-500">正在渲染流程图...</div>' }} />
  );
};

const MarkdownViewer: React.FC<MarkdownViewerProps> = ({ filePath, title }) => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showToc, setShowToc] = useState<boolean>(true);

  // 提取目录
  const tocItems = useMemo(() => {
    return extractHeadings(content);
  }, [content]);

  // 滚动到指定章节
  const scrollToHeading = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }
  };

  useEffect(() => {
    const loadMarkdownFile = async () => {
      let actualFileName: string | undefined;
      let fileUrl: string | undefined;
      try {
        setLoading(true);
        setError(null);
        
        console.log('正在加载文档:', filePath);
        
        // 文件名映射：将DocumentViewer传递的路径映射到public/documents中的实际文件
        const getActualFileName = (inputPath: string): string => {
          const fileName = inputPath.split('\\').pop() || inputPath.split('/').pop() || '';
          
          // 根据文件名模式匹配实际文件
          const fileNameMappings: Record<string, string> = {
            '供应链的三道防线：需求预测、库存计划、供应链执行.md': '供应链的三道防线：需求预测、库存计划、供应链执行.md',
            '采购与供应链管理：一个实践者的角度（第3版）.md': '采购与供应链管理：一个实践者的角度（第3版）.md',
            '供应链管理：高成本、高库存、重资产的解决方案.md': '供应链管理：高成本、高库存、重资产的解决方案.md',
            '供应链管理：实践者的专家之路 (刘宝红).md': '供应链管理：实践者的专家之路 (刘宝红).md',
            '供应链管理：重资产到轻资产的解决方案 (刘宝红).md': '供应链管理：重资产到轻资产的解决方案 (刘宝红).md',
            '需求预测和库存计划：一个实践者的角度.md': '需求预测和库存计划：一个实践者的角度.md',
            '行业供应链领域知识库.md': '行业供应链领域知识库.md',
            'CVTE供应链管理知识库.md': 'CVTE供应链管理知识库.md',
            '供应链域术语.md': '供应链域术语.md'
          };
          
          // 直接匹配文件名
          if (fileNameMappings[fileName]) {
            return fileNameMappings[fileName];
          }
          
          // 模糊匹配：去除特殊字符和时间戳后缀
          const cleanFileName = fileName.replace(/[（）()：:]/g, '').replace(/\s+/g, '');
          for (const [key, value] of Object.entries(fileNameMappings)) {
            const cleanKey = key.replace(/[（）()：:]/g, '').replace(/\s+/g, '');
            if (cleanFileName.includes(cleanKey.substring(0, 10)) || cleanKey.includes(cleanFileName.substring(0, 10))) {
              return value;
            }
          }
          
          // 如果没有匹配，返回原文件名
          return fileName;
        };
        
        actualFileName = getActualFileName(filePath);
        fileUrl = `/documents/${actualFileName}`;
        
        console.log('映射后的文件名:', actualFileName);
        console.log('请求URL:', fileUrl);
        
        const response = await fetch(fileUrl);
        
        if (!response.ok) {
          throw new Error(`无法加载文档: ${response.status} ${response.statusText}`);
        }
        
        const markdownContent = await response.text();
        setContent(markdownContent);
        
      } catch (err) {
        console.error('加载Markdown文件失败:', err);
        console.error('原始文件路径:', filePath);
        console.error('尝试的URL:', fileUrl ?? '未定义');
        
        const errorMessage = err instanceof Error ? err.message : '加载文档时发生未知错误';
        setError(errorMessage);
        
        // 提供更详细的错误信息和解决建议
        const fileName = filePath.split('\\').pop() || filePath.split('/').pop() || 'unknown';
        setContent(`# 文档加载失败

**原始文件路径:** ${filePath}

**提取的文件名:** ${fileName}

**映射后的文件名:** ${actualFileName ?? '未定义'}

**请求URL:** ${fileUrl ?? '未定义'}

**错误信息:** ${errorMessage}

## 可能的解决方案

1. **检查文件是否存在**: 确认文件已正确放置在 \`public/documents/\` 目录下
2. **检查文件名映射**: 验证文件名映射配置是否正确
3. **检查网络连接**: 确认浏览器能够访问静态资源
4. **查看控制台**: 检查浏览器开发者工具中的网络请求详情

如果问题持续存在，请联系管理员。`);
      } finally {
        setLoading(false);
      }
    };

    loadMarkdownFile();
  }, [filePath, title]);

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center py-12"
      >
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-blue-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-300">正在加载文档...</p>
        </div>
      </motion.div>
    );
  }



  return (
    <div className="relative">
      {/* 主内容区域 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gray-800/50 backdrop-blur-md rounded-xl shadow-md border border-gray-700/50 overflow-hidden"
      >
        <div className="p-8 bg-white">
          {/* 目录 */}
          {tocItems.length > 0 && (
            <div className="mb-8 p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center mb-4">
                <List className="w-5 h-5 mr-2" />
                目录
              </h3>
              <div className="space-y-1">
                {tocItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToHeading(item.id)}
                    className={`w-full text-left p-2 rounded-md transition-colors duration-200 hover:bg-gray-200 text-gray-700 hover:text-gray-900 block ${
                      item.level === 1 ? 'font-semibold text-base' :
                      item.level === 2 ? 'ml-4 text-sm' :
                      item.level === 3 ? 'ml-8 text-sm' :
                      'ml-12 text-xs'
                    }`}
                  >
                    {item.text}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-code:text-blue-600 prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-gray-100 prose-pre:text-gray-900 prose-a:text-blue-600 prose-a:hover:text-blue-800 prose-li:text-gray-700 prose-ul:text-gray-700 prose-ol:text-gray-700">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight]}
            components={{
              // 自定义组件样式，添加锚点ID支持
              h1: ({ children }) => {
                const text = React.Children.toArray(children).join('');
                const id = generateId(text);
                return (
                  <h1 id={id} className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-300 scroll-mt-4">
                    {children}
                  </h1>
                );
              },
              h2: ({ children }) => {
                const text = React.Children.toArray(children).join('');
                const id = generateId(text);
                return (
                  <h2 id={id} className="text-2xl font-semibold text-gray-900 mt-8 mb-4 scroll-mt-4">
                    {children}
                  </h2>
                );
              },
              h3: ({ children }) => {
                const text = React.Children.toArray(children).join('');
                const id = generateId(text);
                return (
                  <h3 id={id} className="text-xl font-semibold text-gray-900 mt-6 mb-3 scroll-mt-4">
                    {children}
                  </h3>
                );
              },
              h4: ({ children }) => {
                const text = React.Children.toArray(children).join('');
                const id = generateId(text);
                return (
                  <h4 id={id} className="text-lg font-semibold text-gray-900 mt-4 mb-2 scroll-mt-4">
                    {children}
                  </h4>
                );
              },
              h5: ({ children }) => {
                const text = React.Children.toArray(children).join('');
                const id = generateId(text);
                return (
                  <h5 id={id} className="text-base font-semibold text-gray-900 mt-3 mb-2 scroll-mt-4">
                    {children}
                  </h5>
                );
              },
              h6: ({ children }) => {
                const text = React.Children.toArray(children).join('');
                const id = generateId(text);
                return (
                  <h6 id={id} className="text-sm font-semibold text-gray-900 mt-2 mb-1 scroll-mt-4">
                    {children}
                  </h6>
                );
              },
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-blue-500 pl-4 py-2 my-4 bg-blue-50 text-blue-800 italic">
                  {children}
                </blockquote>
              ),
              table: ({ children }) => (
                <div className="overflow-x-auto my-6">
                  <table className="min-w-full divide-y divide-gray-300 border border-gray-300 rounded-lg">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-gray-100">{children}</thead>
              ),
              th: ({ children }) => (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-300">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 border-b border-gray-300">
                  {children}
                </td>
              ),
              code: ({ node, inline, className, children, ...props }: any) => {
                const txt = String(children).replace(/\n$/, '');
                // 识别 mermaid 代码块并渲染为流程图
                if (!inline && /language-mermaid/.test(className || '')) {
                  return <MermaidChart code={txt} />;
                }
                if (inline) {
                  return (
                    <code className="bg-gray-100 text-blue-600 px-1 py-0.5 rounded text-sm font-mono">
                      {children}
                    </code>
                  );
                }
                return (
                  <code className="block bg-gray-100 text-gray-900 p-4 rounded-lg overflow-x-auto">
                    {children}
                  </code>
                );
              }
            }}
          >
            {content}
          </ReactMarkdown>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MarkdownViewer;