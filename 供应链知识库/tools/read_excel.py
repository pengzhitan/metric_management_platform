import pandas as pd
import sys

# 设置输出编码
sys.stdout.reconfigure(encoding='utf-8')

# Excel文件路径
file_path = r'd:\my-project\CVTE\metric_management_platform\供应链\04-数据文件\指标清单_.xlsx'

try:
    # 读取Excel文件
    xl = pd.ExcelFile(file_path)
    
    print('工作表列表:')
    for sheet in xl.sheet_names:
        print(f'- {sheet}')
    
    print('\n各工作表基本信息:')
    for sheet in xl.sheet_names:
        df = pd.read_excel(file_path, sheet_name=sheet)
        print(f'工作表 "{sheet}" 有 {df.shape[0]} 行, {df.shape[1]} 列')
        
        # 显示前几行数据预览
        print(f'\n工作表 "{sheet}" 列名:')
        for i, col in enumerate(df.columns):
            print(f'  {i+1}. {col}')
        
        print(f'\n工作表 "{sheet}" 前3行数据预览:')
        print(df.head(3).to_string(index=False))
        print('\n' + '='*80 + '\n')
        
except Exception as e:
    print(f'读取Excel文件时出错: {e}')