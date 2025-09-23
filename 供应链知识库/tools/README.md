# 供应链管理平台工具集

本文件夹包含了供应链管理平台项目中使用的各种Python工具脚本，用于文档处理、数据转换和分析等功能。

## 工具列表

### 1. 文档处理工具

#### document_comparison.py - 文档对比分析工具
**功能**：用于识别111.md中存在但2、供应链域术语.md中缺失的内容

**主要特性**：
- 从源文档中提取术语和章节
- 识别目标文档中已存在的术语
- 生成缺失内容分析报告
- 按照目标文档格式生成补充内容

**使用方法**：
```bash
python document_comparison.py
```

#### fix_document_issues.py - 文档问题修正脚本
**功能**：修正验证中发现的格式和内容问题

**主要特性**：
- 修正术语定义格式
- 修正元数据信息
- 更新应用场景映射表
- 统一术语格式规范

**使用方法**：
```bash
python fix_document_issues.py
```

#### supplement_terms.py - 供应链术语补充脚本
**功能**：将111.md中的缺失术语按照2、供应链域术语.md的格式规范进行补充

**主要特性**：
- 格式化新术语定义
- 按照目标文档格式生成内容
- 自动更新术语总数和版本信息
- 在指定位置插入新内容

**使用方法**：
```bash
python supplement_terms.py
```

#### update_metadata.py - 更新文档元数据脚本
**功能**：统计术语总数并更新版本信息

**主要特性**：
- 自动统计各类术语数量
- 更新文档版本号
- 更新最后修改时间
- 生成详细的统计报告

**使用方法**：
```bash
python update_metadata.py
```

#### verify_document.py - 文档验证脚本
**功能**：检查文档格式一致性和内容完整性

**主要特性**：
- 验证文档结构和编号连续性
- 检查内容格式规范
- 验证元数据准确性
- 检查交叉引用完整性

**使用方法**：
```bash
python verify_document.py
```

### 2. 数据处理工具

#### excel_to_markdown.py - Excel转Markdown工具
**功能**：将Excel文件转换为Markdown格式

**主要特性**：
- 支持多工作表转换
- 自动处理空值和特殊字符
- 生成标准Markdown表格格式
- 保持原有数据结构

**使用方法**：
```bash
python excel_to_markdown.py
```

**配置**：
- 修改脚本中的 `excel_file` 变量指定源Excel文件路径
- 修改脚本中的 `output_file` 变量指定输出Markdown文件路径

#### read_excel.py - Excel读取工具
**功能**：读取和分析Excel文件的基本信息

**主要特性**：
- 列出所有工作表
- 显示每个工作表的行列数
- 预览工作表内容
- 显示列名信息

**使用方法**：
```bash
python read_excel.py
```

**配置**：
- 修改脚本中的 `file_path` 变量指定要读取的Excel文件路径

## 环境要求

### Python版本
- Python 3.7+

### 依赖包
```bash
pip install pandas openpyxl
```

## 文件路径说明

**重要提示**：这些工具脚本中包含硬编码的文件路径，在使用前请根据实际情况修改：

### 需要修改路径的文件：
1. **document_comparison.py**：
   - `self.source_file`：源文档路径
   - `self.target_file`：目标文档路径
   - `output_file`：输出文件路径

2. **fix_document_issues.py**：
   - `target_file`：目标文档路径

3. **supplement_terms.py**：
   - `target_file`：目标文档路径

4. **update_metadata.py**：
   - `target_file`：目标文档路径

5. **verify_document.py**：
   - `target_file`：目标文档路径

6. **excel_to_markdown.py**：
   - `excel_file`：Excel源文件路径
   - `output_file`：Markdown输出文件路径

7. **read_excel.py**：
   - `file_path`：Excel文件路径

## 使用流程建议

### 文档处理流程：
1. 使用 `document_comparison.py` 分析文档差异
2. 使用 `supplement_terms.py` 补充缺失术语
3. 使用 `fix_document_issues.py` 修正格式问题
4. 使用 `update_metadata.py` 更新元数据
5. 使用 `verify_document.py` 验证最终结果

### Excel处理流程：
1. 使用 `read_excel.py` 预览Excel文件结构
2. 使用 `excel_to_markdown.py` 转换为Markdown格式

## 注意事项

1. **编码问题**：所有脚本都使用UTF-8编码，确保处理中文内容正常
2. **路径分隔符**：脚本中使用了Windows路径分隔符，在其他系统上使用时需要调整
3. **备份数据**：在运行修改类脚本前，建议备份原始文件
4. **权限检查**：确保脚本对目标文件和目录有读写权限

## 维护信息

- **创建时间**：2025-01-15
- **维护团队**：CVTE供应链管理部
- **最后更新**：2025-01-15
- **版本**：v1.0

## 联系方式

如有问题或建议，请联系项目维护团队。