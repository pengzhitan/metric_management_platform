#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
供应链术语文档对比分析工具
用于识别111.md中存在但2、供应链域术语.md中缺失的内容
"""

import re
from typing import List, Dict, Set, Tuple
from pathlib import Path

class SupplyChainTermAnalyzer:
    def __init__(self):
        self.source_file = "d:/my-project/CVTE/metric_management_platform/供应链/03-文档资料/AI知识库/111.md"
        self.target_file = "d:/my-project/CVTE/metric_management_platform/供应链/03-文档资料/AI知识库/2、供应链域术语.md"
        
    def read_file(self, file_path: str) -> str:
        """读取文件内容"""
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                return f.read()
        except Exception as e:
            print(f"读取文件失败: {e}")
            return ""
    
    def extract_terms_from_source(self, content: str) -> Dict[str, List[str]]:
        """从111.md中提取术语和章节"""
        terms = {
            "生产模式与业务类型": [],
            "产品结构与物料管理": [],
            "计划管理": [],
            "供应商管理": [],
            "交易管理": [],
            "质量管理术语": [],
            "制造术语": [],
            "其他术语": []
        }
        
        # 提取各章节内容
        sections = content.split('##')
        
        for section in sections:
            section = section.strip()
            if not section:
                continue
                
            # 识别章节标题
            lines = section.split('\n')
            if not lines:
                continue
                
            title = lines[0].strip()
            
            # 根据标题分类
            if "生产模式" in title or "业务类型" in title:
                terms["生产模式与业务类型"].extend(self.extract_term_definitions(section))
            elif "产品结构" in title or "物料管理" in title:
                terms["产品结构与物料管理"].extend(self.extract_term_definitions(section))
            elif "计划管理" in title:
                terms["计划管理"].extend(self.extract_term_definitions(section))
            elif "供应商管理" in title:
                terms["供应商管理"].extend(self.extract_term_definitions(section))
            elif "交易管理" in title:
                terms["交易管理"].extend(self.extract_term_definitions(section))
            elif "质量管理" in title:
                terms["质量管理术语"].extend(self.extract_term_definitions(section))
            elif "制造" in title:
                terms["制造术语"].extend(self.extract_term_definitions(section))
            else:
                terms["其他术语"].extend(self.extract_term_definitions(section))
        
        return terms
    
    def extract_term_definitions(self, section_content: str) -> List[Dict[str, str]]:
        """从章节内容中提取术语定义"""
        terms = []
        lines = section_content.split('\n')
        
        current_term = None
        current_definition = []
        
        for line in lines:
            line = line.strip()
            if not line:
                continue
                
            # 检测术语标题（通常以数字编号开始或者是粗体）
            if re.match(r'^\d+\.\s*\*\*(.+?)\*\*', line) or re.match(r'^\*\*(.+?)\*\*', line):
                # 保存前一个术语
                if current_term and current_definition:
                    terms.append({
                        'term': current_term,
                        'definition': '\n'.join(current_definition)
                    })
                
                # 开始新术语
                match = re.search(r'\*\*(.+?)\*\*', line)
                if match:
                    current_term = match.group(1).strip()
                    current_definition = []
                    # 如果同一行还有定义内容
                    remaining = line.split('**', 2)
                    if len(remaining) > 2 and remaining[2].strip():
                        current_definition.append(remaining[2].strip())
            elif current_term:
                # 继续收集定义内容
                current_definition.append(line)
        
        # 保存最后一个术语
        if current_term and current_definition:
            terms.append({
                'term': current_term,
                'definition': '\n'.join(current_definition)
            })
        
        return terms
    
    def extract_existing_terms(self, content: str) -> Set[str]:
        """从目标文档中提取已存在的术语"""
        existing_terms = set()
        
        # 提取所有粗体术语
        pattern = r'\*\*(.+?)\*\*'
        matches = re.findall(pattern, content)
        
        for match in matches:
            # 清理术语名称
            term = match.strip()
            # 移除编号和特殊字符
            term = re.sub(r'^\d+\.\d+\s*', '', term)
            term = re.sub(r'^\d+\.\s*', '', term)
            existing_terms.add(term)
        
        return existing_terms
    
    def find_missing_content(self) -> Dict[str, List[Dict[str, str]]]:
        """找出缺失的内容"""
        print("正在分析文档差异...")
        
        # 读取文件
        source_content = self.read_file(self.source_file)
        target_content = self.read_file(self.target_file)
        
        if not source_content or not target_content:
            print("文件读取失败")
            return {}
        
        # 提取术语
        source_terms = self.extract_terms_from_source(source_content)
        existing_terms = self.extract_existing_terms(target_content)
        
        print(f"目标文档中已存在 {len(existing_terms)} 个术语")
        
        # 找出缺失的术语
        missing_content = {}
        
        for category, terms in source_terms.items():
            missing_terms = []
            for term_info in terms:
                term_name = term_info['term']
                # 检查是否已存在（模糊匹配）
                is_existing = any(term_name in existing or existing in term_name 
                                for existing in existing_terms)
                
                if not is_existing:
                    missing_terms.append(term_info)
            
            if missing_terms:
                missing_content[category] = missing_terms
                print(f"{category}: 发现 {len(missing_terms)} 个缺失术语")
        
        return missing_content
    
    def generate_formatted_content(self, missing_content: Dict[str, List[Dict[str, str]]]) -> str:
        """生成格式化的补充内容"""
        formatted_content = []
        
        # 按照目标文档的格式生成内容
        section_counter = 1
        
        for category, terms in missing_content.items():
            if not terms:
                continue
                
            # 生成章节标题
            formatted_content.append(f"\n## {section_counter}. {category}\n")
            
            term_counter = 1
            for term_info in terms:
                term_name = term_info['term']
                definition = term_info['definition']
                
                # 格式化术语定义
                formatted_content.append(f"### {section_counter}.{term_counter} {term_name}\n")
                formatted_content.append(f"{definition}\n")
                
                term_counter += 1
            
            section_counter += 1
        
        return '\n'.join(formatted_content)
    
    def analyze_and_report(self):
        """执行分析并生成报告"""
        print("开始供应链术语文档对比分析...")
        
        missing_content = self.find_missing_content()
        
        if not missing_content:
            print("未发现缺失内容")
            return
        
        print("\n=== 缺失内容分析报告 ===")
        total_missing = sum(len(terms) for terms in missing_content.values())
        print(f"总计发现 {total_missing} 个缺失术语，分布在 {len(missing_content)} 个类别中")
        
        for category, terms in missing_content.items():
            print(f"\n【{category}】- {len(terms)} 个术语:")
            for i, term_info in enumerate(terms, 1):
                print(f"  {i}. {term_info['term']}")
        
        # 生成格式化内容
        formatted_content = self.generate_formatted_content(missing_content)
        
        # 保存到文件
        output_file = "d:/my-project/CVTE/metric_management_platform/供应链/03-文档资料/AI知识库/missing_content.md"
        try:
            with open(output_file, 'w', encoding='utf-8') as f:
                f.write("# 需要补充到目标文档的内容\n")
                f.write("\n> 以下内容来自111.md，需要按照2、供应链域术语.md的格式规范进行整合\n")
                f.write(formatted_content)
            print(f"\n格式化内容已保存到: {output_file}")
        except Exception as e:
            print(f"保存文件失败: {e}")
        
        return missing_content, formatted_content

if __name__ == "__main__":
    analyzer = SupplyChainTermAnalyzer()
    analyzer.analyze_and_report()