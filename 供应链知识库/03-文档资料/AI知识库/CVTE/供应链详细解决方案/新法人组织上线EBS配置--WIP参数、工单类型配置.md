
# 一、WIP设置-参数-物料

参数：

默认勾选项：包括组件产出率

供应子库：任意配置该法人下的有效供应子库，默认01仓

供应货位：供应子库对应的供应货位

批次选择方法：接收日期

批次验证：全部

1
complete
发放倒冲组件

2
complete
允许在倒冲过程中更改数量

# 二 、WIP_工单类型

在AUTORUN中跑请求

**注：工单类型调整为使用以上请求批量复制，无需执行以下操作**

2.1 工单分类默认需要配置的类型：

| WIP_工单类型 | 类型 |
| --- | --- |
| 量产 | 标准离散 |
| 试产 | 标准离散 |
| 样品 | 标准离散 |
| 改版 | 非标准资产 |

2.2 账户

| 项 | 估价 | 差异 |
| --- | --- | --- |
| 物料 | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010101Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010301Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA |
| 物料间接费用 | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010102Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA | / |
| 资源 | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010103Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010302Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA |
| 外协加工 | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010104Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010303Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA |
| 制造费用 | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010105Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA | Company：变量，获取逻辑select * from Xxagile.Md_Org_Legal_Rep_Org t可按法人名称或库存组织获取BU:00 NADept：000000 NAAccount：50010304Product：000 NAIntercompany：00 NAOffice：00 NAReserve2:00 NA |

2.3 成本计算

| 完成成本来源 | 系统选项 |
| --- | --- |
| 系统计算 | 使用实际资源 |

# 三、库存会计期间启用

四、自动化维护工单参数、工单类型

4.1 WIP设置-参数==>手工维护

4.2 WIP-工单类型==>ebs请求运行自动维护

