#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
供应链术语补充脚本
将111.md中的缺失术语按照2、供应链域术语.md的格式规范进行补充
"""

import re

def read_file(file_path):
    """读取文件内容"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()
    except Exception as e:
        print(f"读取文件失败: {e}")
        return None

def write_file(file_path, content):
    """写入文件内容"""
    try:
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        return True
    except Exception as e:
        print(f"写入文件失败: {e}")
        return False

def format_new_terms():
    """格式化新术语，按照目标文档的格式规范"""
    new_terms = {
        "供应链复杂度": {
            "definition": "供应链网络中供应商数量、层级结构和关系复杂程度的综合度量。",
            "elements": "供应商数量、层级深度、关系类型、地理分布",
            "measurement": "复杂度指数、网络密度、管理难度、风险暴露",
            "management": "分层管理、标准化流程、可视化工具、风险控制"
        },
        "供应链可视化": {
            "definition": "通过信息技术手段实现供应链全流程透明化管理的方法。",
            "content": "库存状态、订单进度、供应商绩效、物流跟踪",
            "technology": "ERP系统、物联网、大数据分析、移动应用",
            "value": "提高响应速度、降低运营风险、优化决策质量"
        },
        "供应商关系层次": {
            "definition": "基于合作深度和战略重要性对供应商关系的分类管理体系。",
            "levels": "交易型、合作型、战略型、一体化",
            "characteristics": "合作深度、信息共享、风险分担、价值创造",
            "evolution": "关系升级、能力提升、互利共赢、长期发展"
        },
        "供应链协同机制": {
            "definition": "实现供应链各环节有效协作的组织制度和运作机制。",
            "content": "需求预测协同、计划协同、执行协同、绩效协同",
            "mechanism": "信息平台、标准流程、激励机制、文化建设",
            "value": "降低总成本、提高响应速度、增强竞争优势"
        }
    }
    return new_terms

def generate_formatted_content():
    """生成格式化的补充内容"""
    new_terms = format_new_terms()
    content = []
    
    # 按照目标文档格式生成内容
    term_number = 38  # 从0.38开始编号
    
    for term_name, details in new_terms.items():
        formatted_term = f"### 0.{term_number} {term_name}\n\n"
        formatted_term += f"{details['definition']}\n\n"
        
        # 添加详细说明
        if 'elements' in details:
            formatted_term += f"**核心要素**：{details['elements']}\n"
        if 'content' in details:
            formatted_term += f"**可视化内容**：{details['content']}\n"
        if 'technology' in details:
            formatted_term += f"**技术手段**：{details['technology']}\n"
        if 'value' in details:
            formatted_term += f"**管理价值**：{details['value']}\n"
        if 'levels' in details:
            formatted_term += f"**关系层次**：{details['levels']}\n"
        if 'characteristics' in details:
            formatted_term += f"**层次特征**：{details['characteristics']}\n"
        if 'evolution' in details:
            formatted_term += f"**演进路径**：{details['evolution']}\n"
        if 'measurement' in details:
            formatted_term += f"**衡量指标**：{details['measurement']}\n"
        if 'management' in details:
            formatted_term += f"**管理策略**：{details['management']}\n"
        if 'mechanism' in details:
            formatted_term += f"**协同机制**：{details['mechanism']}\n"
        
        content.append(formatted_term)
        term_number += 1
    
    return "\n".join(content)

def supplement_target_document():
    """补充目标文档"""
    target_file = "d:\\my-project\\CVTE\\metric_management_platform\\供应链\\03-文档资料\\AI知识库\\2、供应链域术语.md"
    
    # 读取目标文档
    content = read_file(target_file)
    if not content:
        return False
    
    # 生成补充内容
    supplement_content = generate_formatted_content()
    
    # 找到精益供应链章节的位置，在其后插入新内容
    lean_supply_chain_pattern = r'(### 0\.37 精益供应链 \(Lean Supply Chain\).*?(?=\n# 🔧 第二部分：管理方法与工具))'
    
    match = re.search(lean_supply_chain_pattern, content, re.DOTALL)
    if match:
        # 在精益供应链章节后插入新内容
        insert_position = match.end()
        new_content = content[:insert_position] + "\n\n" + supplement_content + "\n" + content[insert_position:]
        
        # 更新术语总数
        # 查找当前术语总数
        term_count_pattern = r'术语总数：(\d+)个'
        term_count_match = re.search(term_count_pattern, new_content)
        if term_count_match:
            current_count = int(term_count_match.group(1))
            new_count = current_count + 4  # 添加了4个主要术语
            new_content = re.sub(term_count_pattern, f'术语总数：{new_count}个', new_content)
        
        # 更新版本信息
        import datetime
        current_time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
        version_pattern = r'最后更新：[\d-]+ [\d:]+'
        new_content = re.sub(version_pattern, f'最后更新：{current_time}', new_content)
        
        # 写入更新后的内容
        if write_file(target_file, new_content):
            print("✅ 成功补充术语到目标文档")
            print(f"📊 新增术语数量：4个")
            print(f"🕒 更新时间：{current_time}")
            return True
        else:
            print("❌ 写入文件失败")
            return False
    else:
        print("❌ 未找到插入位置")
        return False

if __name__ == "__main__":
    print("🚀 开始补充供应链术语...")
    success = supplement_target_document()
    if success:
        print("✅ 术语补充完成！")
    else:
        print("❌ 术语补充失败！")