
# 一概述

背景:MPS计算收集供应包括库存现有量，因产成品为批次管控，因此需收集产品编码及批号；

现状:MRP业务数据收集会收集库存现有量，存储表inv_qty；但目前只有SYU会要求收集批号；其他组织不收集批号；

- MRP 库存表INV_qty 收集库存现有量时，**子库【状态】=有效；**

**说明：开发按组织配置是否收集批号；未配置的则默认不收集批号；**

QS上线版本：SK、QS组织会收集批号；

# 二 技术实现

具体见KB

## 2.1 同步方式

请求集同步

| 请求集 | 请求 | 频率 |
| --- | --- | --- |
| SYNC_INV_QTY【同步主库存数据】 | 请求编号名称备注IMPORT_INVQTY_V3导入库存数据_考虑预计调拨**待改进为增量同步的方式**P_CAL_MRP_SUPPLY_LOTMRP供应收集计算_含批次管控P_IMPORT_MRP_SUPPLY_LOT导入MRP供应_含批次管控 | 请求编号 | 名称 | 备注 | IMPORT_INVQTY_V3 | 导入库存数据_考虑预计调拨 | **待改进为增量同步的方式** | P_CAL_MRP_SUPPLY_LOT | MRP供应收集计算_含批次管控 |  | P_IMPORT_MRP_SUPPLY_LOT | 导入MRP供应_含批次管控 |  |
| 请求编号 | 名称 | 备注 |
| IMPORT_INVQTY_V3 | 导入库存数据_考虑预计调拨 | **待改进为增量同步的方式** |
| P_CAL_MRP_SUPPLY_LOT | MRP供应收集计算_含批次管控 |  |
| P_IMPORT_MRP_SUPPLY_LOT | 导入MRP供应_含批次管控 |  |

