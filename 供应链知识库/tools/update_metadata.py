#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
更新文档元数据脚本
统计术语总数并更新版本信息
"""

import re
import datetime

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

def count_terms(content):
    """统计术语数量"""
    # 匹配所有编号术语 (如 ### 0.1, ### 1.1.1 等)
    term_patterns = [
        r'### 0\.(\d+)',  # 基础术语 0.1, 0.2, ...
        r'### (\d+)\.(\d+)\.(\d+)',  # 三级术语 1.1.1, 1.1.2, ...
        r'### (\d+)\.(\d+)',  # 二级术语 1.1, 1.2, ...
    ]
    
    total_terms = 0
    term_details = {}
    
    # 统计基础术语 (0.x)
    basic_terms = re.findall(r'### 0\.(\d+)', content)
    basic_count = len(basic_terms)
    total_terms += basic_count
    term_details['基础术语'] = basic_count
    
    # 统计管理方法与工具术语
    method_terms = re.findall(r'### (\d+)\.(\d+)', content)
    # 过滤掉三级术语已经包含的部分
    three_level_terms = re.findall(r'### (\d+)\.(\d+)\.(\d+)', content)
    three_level_count = len(three_level_terms)
    
    # 二级术语数量 = 总的二级术语 - 三级术语的父级
    method_count = len(method_terms)
    total_terms += method_count + three_level_count
    term_details['方法工具术语'] = method_count + three_level_count
    
    print(f"📊 术语统计详情:")
    print(f"  - 基础术语 (0.x): {basic_count}个")
    print(f"  - 方法工具术语: {method_count + three_level_count}个")
    print(f"  - 总计: {total_terms}个")
    
    return total_terms, term_details

def update_document_metadata():
    """更新文档元数据"""
    target_file = "d:\\my-project\\CVTE\\metric_management_platform\\供应链\\03-文档资料\\AI知识库\\2、供应链域术语.md"
    
    # 读取文档内容
    content = read_file(target_file)
    if not content:
        return False
    
    # 统计术语数量
    total_terms, term_details = count_terms(content)
    
    # 更新术语总数
    term_count_pattern = r'术语总数：\d+\+?个'
    new_content = re.sub(term_count_pattern, f'术语总数：{total_terms}个', content)
    
    # 更新版本号 (从v2.0.0升级到v2.1.0)
    version_pattern = r'\*\*文档版本\*\*：v[\d\.]+'
    new_content = re.sub(version_pattern, '**文档版本**：v2.1.0', new_content)
    
    # 更新最后更新时间
    current_time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
    update_time_pattern = r'\*\*最后更新\*\*：[\d-]+ [\d:]+'
    new_content = re.sub(update_time_pattern, f'**最后更新**：{current_time}', new_content)
    
    # 更新文档创建和更新时间（文档末尾）
    doc_time_pattern = r'\*最后更新时间：[\d-]+\*'
    new_content = re.sub(doc_time_pattern, f'*最后更新时间：{datetime.datetime.now().strftime("%Y-%m-%d")}*', new_content)
    
    # 更新版本信息（文档末尾）
    doc_version_pattern = r'\*版本：v[\d\.]+\*'
    new_content = re.sub(doc_version_pattern, '*版本：v2.1*', new_content)
    
    # 写入更新后的内容
    if write_file(target_file, new_content):
        print("✅ 文档元数据更新成功")
        print(f"📊 术语总数：{total_terms}个")
        print(f"📅 更新时间：{current_time}")
        print(f"🔖 版本号：v2.1.0")
        return True
    else:
        print("❌ 文档元数据更新失败")
        return False

if __name__ == "__main__":
    print("🚀 开始更新文档元数据...")
    success = update_document_metadata()
    if success:
        print("✅ 元数据更新完成！")
    else:
        print("❌ 元数据更新失败！")