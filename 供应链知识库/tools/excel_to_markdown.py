import pandas as pd
import sys
import os

# 设置输出编码
sys.stdout.reconfigure(encoding='utf-8')

def excel_to_markdown(excel_path, output_path):
    """
    将Excel文件转换为Markdown格式
    """
    try:
        # 读取Excel文件
        xl = pd.ExcelFile(excel_path)
        
        markdown_content = []
        markdown_content.append("# 指标清单\n")
        markdown_content.append("本文档由Excel文件自动转换生成\n")
        markdown_content.append(f"原文件：{os.path.basename(excel_path)}\n")
        markdown_content.append(f"转换时间：{pd.Timestamp.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
        
        # 遍历所有工作表
        for sheet_name in xl.sheet_names:
            print(f"正在处理工作表: {sheet_name}")
            
            # 读取工作表数据
            df = pd.read_excel(excel_path, sheet_name=sheet_name)
            
            # 添加工作表标题
            markdown_content.append(f"\n## {sheet_name}\n")
            markdown_content.append(f"数据行数：{len(df)} 行\n")
            markdown_content.append(f"数据列数：{len(df.columns)} 列\n")
            
            # 处理空值
            df = df.fillna('')
            
            # 转换为Markdown表格
            markdown_table = df_to_markdown_table(df)
            markdown_content.append(markdown_table)
            markdown_content.append("\n")
        
        # 写入Markdown文件
        with open(output_path, 'w', encoding='utf-8') as f:
            f.write(''.join(markdown_content))
        
        print(f"转换完成！Markdown文件已保存到: {output_path}")
        return True
        
    except Exception as e:
        print(f"转换过程中出错: {e}")
        return False

def df_to_markdown_table(df):
    """
    将DataFrame转换为Markdown表格格式
    """
    # 获取列名
    headers = list(df.columns)
    
    # 构建表头
    header_row = "| " + " | ".join(str(h) for h in headers) + " |\n"
    separator_row = "| " + " | ".join(["---"] * len(headers)) + " |\n"
    
    # 构建数据行
    data_rows = []
    for _, row in df.iterrows():
        # 处理每个单元格的内容，转义特殊字符
        cells = []
        for cell in row:
            cell_str = str(cell)
            # 转义Markdown特殊字符
            cell_str = cell_str.replace('|', '\\|')
            cell_str = cell_str.replace('\n', '<br>')
            cell_str = cell_str.replace('\r', '')
            cells.append(cell_str)
        
        data_row = "| " + " | ".join(cells) + " |\n"
        data_rows.append(data_row)
    
    # 组合完整表格
    table = header_row + separator_row + ''.join(data_rows)
    return table

if __name__ == "__main__":
    # 文件路径
    excel_file = r'd:\my-project\CVTE\metric_management_platform\供应链\04-数据文件\指标清单_.xlsx'
    output_file = r'd:\my-project\CVTE\metric_management_platform\供应链\04-数据文件\指标清单.md'
    
    # 执行转换
    success = excel_to_markdown(excel_file, output_file)
    
    if success:
        print("\n转换成功完成！")
    else:
        print("\n转换失败！")