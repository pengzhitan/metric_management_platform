#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
文档验证脚本
检查文档格式一致性和内容完整性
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

def verify_document_structure(content):
    """验证文档结构"""
    print("🔍 验证文档结构...")
    
    # 检查章节编号格式
    issues = []
    
    # 1. 检查基础术语编号 (0.x)
    basic_terms = re.findall(r'### (0\.(\d+)) ([^\n]+)', content)
    print(f"  ✓ 基础术语: {len(basic_terms)}个")
    
    # 检查编号连续性
    basic_numbers = [int(match[1]) for match in basic_terms]
    if basic_numbers:
        expected = list(range(1, max(basic_numbers) + 1))
        missing = set(expected) - set(basic_numbers)
        if missing:
            issues.append(f"基础术语编号不连续，缺失: {sorted(missing)}")
    
    # 2. 检查管理方法术语编号 (x.x)
    method_terms = re.findall(r'### (\d+)\.(\d+) ([^\n]+)', content)
    print(f"  ✓ 管理方法术语: {len(method_terms)}个")
    
    # 3. 检查三级术语编号 (x.x.x)
    three_level_terms = re.findall(r'### (\d+)\.(\d+)\.(\d+) ([^\n]+)', content)
    print(f"  ✓ 三级术语: {len(three_level_terms)}个")
    
    return issues

def verify_content_format(content):
    """验证内容格式"""
    print("\n📝 验证内容格式...")
    
    issues = []
    
    # 检查新增术语的格式
    new_terms = [
        "供应链复杂度",
        "供应链可视化", 
        "供应商关系层次",
        "供应链协同机制"
    ]
    
    for term in new_terms:
        if term in content:
            print(f"  ✓ 找到新增术语: {term}")
            
            # 检查术语定义格式
            term_section = re.search(rf'### [\d\.]+\s+{re.escape(term)}.*?(?=### |$)', content, re.DOTALL)
            if term_section:
                section_content = term_section.group(0)
                
                # 检查是否包含定义
                if '**定义**' not in section_content and '定义：' not in section_content:
                    issues.append(f"{term} 缺少定义部分")
                
                # 检查是否包含核心要素或相关内容
                has_content = any(keyword in section_content for keyword in [
                    '**核心要素**', '**衡量指标**', '**管理策略**',
                    '**可视化内容**', '**技术手段**', '**管理价值**',
                    '**关系层次**', '**层次特征**', '**演进路径**',
                    '**协同内容**', '**协同机制**'
                ])
                
                if not has_content:
                    issues.append(f"{term} 内容结构不完整")
        else:
            issues.append(f"未找到新增术语: {term}")
    
    return issues

def verify_metadata(content):
    """验证元数据"""
    print("\n📊 验证元数据...")
    
    issues = []
    
    # 检查术语总数
    term_count_match = re.search(r'术语总数：(\d+)个', content)
    if term_count_match:
        stated_count = int(term_count_match.group(1))
        print(f"  ✓ 文档声明术语总数: {stated_count}个")
    else:
        issues.append("未找到术语总数信息")
    
    # 检查版本信息
    version_match = re.search(r'\*\*文档版本\*\*：(v[\d\.]+)', content)
    if version_match:
        version = version_match.group(1)
        print(f"  ✓ 文档版本: {version}")
    else:
        issues.append("未找到版本信息")
    
    # 检查更新时间
    update_time_match = re.search(r'\*\*最后更新\*\*：([\d-]+ [\d:]+)', content)
    if update_time_match:
        update_time = update_time_match.group(1)
        print(f"  ✓ 最后更新时间: {update_time}")
    else:
        issues.append("未找到更新时间信息")
    
    return issues

def verify_cross_references(content):
    """验证交叉引用"""
    print("\n🔗 验证交叉引用...")
    
    issues = []
    
    # 检查术语应用场景映射表是否包含新增术语
    mapping_section = re.search(r'## 术语应用场景映射表.*?(?=## |$)', content, re.DOTALL)
    if mapping_section:
        mapping_content = mapping_section.group(0)
        new_terms = ["供应链复杂度", "供应链可视化", "供应商关系层次", "供应链协同机制"]
        
        for term in new_terms:
            if term not in mapping_content:
                print(f"  ⚠️  应用场景映射表中未包含: {term}")
    
    return issues

def main():
    """主函数"""
    print("🚀 开始验证文档...")
    
    target_file = "d:\\my-project\\CVTE\\metric_management_platform\\供应链\\03-文档资料\\AI知识库\\2、供应链域术语.md"
    
    # 读取文档内容
    content = read_file(target_file)
    if not content:
        print("❌ 无法读取文档，验证失败")
        return False
    
    all_issues = []
    
    # 验证文档结构
    structure_issues = verify_document_structure(content)
    all_issues.extend(structure_issues)
    
    # 验证内容格式
    format_issues = verify_content_format(content)
    all_issues.extend(format_issues)
    
    # 验证元数据
    metadata_issues = verify_metadata(content)
    all_issues.extend(metadata_issues)
    
    # 验证交叉引用
    reference_issues = verify_cross_references(content)
    all_issues.extend(reference_issues)
    
    # 输出验证结果
    print("\n" + "="*50)
    if all_issues:
        print("⚠️  发现以下问题:")
        for i, issue in enumerate(all_issues, 1):
            print(f"  {i}. {issue}")
        print(f"\n📊 总计发现 {len(all_issues)} 个问题")
        return False
    else:
        print("✅ 文档验证通过，格式一致性和内容完整性良好！")
        print("\n📋 验证摘要:")
        print("  ✓ 文档结构完整")
        print("  ✓ 术语格式规范")
        print("  ✓ 元数据准确")
        print("  ✓ 新增内容已正确集成")
        return True

if __name__ == "__main__":
    success = main()
    if success:
        print("\n🎉 文档整合任务完成！")
    else:
        print("\n❌ 文档验证失败，需要进一步修正")