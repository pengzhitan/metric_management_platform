
# 接口说明

| 接口名称  | CSBP.INV.其他出入库单据确认/过账/取消接口 |
| --- | --- |
| 接口说明  | 提供其他出入库单据“确认”、“过账”、“取消”操作接口；输入状态的单据可以执行确认；确认状态的单据可以执行过账；输入状态的单据可以执行取消 |
| 数据源系统  | ERP(EBS) |
| 请求方式  | POST |
| 传输协议 | HTTP |
| function | inoutStockAction |
| URL | TEST： https://itapitest.gz.cvte.cn/csbp/inv/inoutstock/inoutStockActionUAT： https://itapiuat.gz.cvte.cn/csbp /inv/inoutstock/inoutStockAction |

# 接口参数

|  | 参数名称 | 参数描述 | 类型 | 默认值 | 必填 | 示例 | 备注 | SCM参数  | SCM描述  | 备注  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | headerId | 其他出入库头ID | String |  | Y |  | 创建接口返回的headerId，参考；状态是“输入”的单据可以执行确认操作 | headerId  | 其他出入库头ID  | ~~要么传来源ID+来源系统，要么~~传其他出入库头ID。行ID为空则过账、取消整个单据  |
| 2 | action | 操作 | String |  | Y |  | CONFIRMPOSTCANCELLCANCELL_LINE | wfStatus  | 审核状态{POSTED:过账;CANCELLED:已取消}  |   |
| 3 | lineId | 其他出入库行ID | String |  | N |  | CONFIRM 确认，按 headerId ，整单确认（无法按照行确认，只能按整单确认）POST 过账，按 headerId + lineId，行过账CANCELL 取消，按 headerId + lineId，行取消 | lineId  | 其他出入库行ID  |   |
| 4 | shipInfo | 发货备注（快递单号） | String |  | N |  | 过账时，如回传快递单号；非必须 |   |   | 跟泰生哥确认，SCM是否支持返回信息  |
| 5 | shipToContact | 收货信息（收货地址、收件人） | String |  | N |  | 过账时，如回传收货人；非必须 |   |   | 跟泰生哥确认，SCM是否支持返回信息  |

# CSBP参数示例：

{"headerId": "1456378","action": "POST","lineId": "","userName": "CVTE_INTERFACE","shipInfo": "TEST","shipToContact": "TEST"}

# 返回值

| 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| rtStatus | 状态 | String |  | S/ES=成功E=失败 |  |  |
| rtMessage | 消息 | String |  |  |  |  |

# 返回示例

{"status": "0","message": "success","data": {"rtMessage": null,"shipInfo": "TEST","shipToContact": "TEST","lineId": "","userName": "CVTE_INTERFACE","headerId": "1456378","rtStatus": "S"}}

