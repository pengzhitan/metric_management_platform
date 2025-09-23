
|   | 接口 | 完成情况 | 接口文档（附链接） |
| --- | --- | --- | --- |
| 1  | 创建PO | 1 创建PO接口 |  |
| 2  | 创建OM | 1 创建SO接口 |  |
| 3  | PO自动创建ASN |  |  |
| 4  | 软件类：创建其他出入库单据 |  |  |
| 5  | OM：销售发货 | 4 SO发运接口 |  |
| 6  | PO：自动接收入库 | 6 PO接收接口 |  |
| 7  | 生成AR | 9 SO创建AR接口 |  |
| 8  | 生成AP | 10 PO创建AP接口 |  |
| 9  | RMA接收 |  |  |
| 10  | 取消PO | 2 取消SO接口 |  |
| 11  | 取消OM | 3 取消PO接口 |  |

- 1 创建SO接口
- 1 创建PO接口
- 2 取消SO接口
- 3 取消PO接口
- 4 SO发运接口
- 5 SO退货接口
- 6 PO接收接口
- 7 PO退货接口
- 8 PO发运接口
- 9 SO创建AR接口
- 10 PO创建AP接口
- 11 过账状态查询接口

# 1 创建SO接口

## 1.1接口说明

| **接口名称** | 创建SO |
| **接口说明** | 创建SO |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | importSo |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/importSo |

## 1.2接口参数

### 1.2.1 订单头

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | orderBatchId | 创建批次ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 2 | interfaceOrigSource | 来源代码 | String |  |  |  | Y |  | 系统代码如OMS |
| 3 | interfaceOrigSourceId | 来源行id | String |  |  |  | Y |  |  |
| 4 | origSysDocumentRef | 来源单号 | String |  |  |  | Y |  | 填出库单号 |
| 5 | orderSource | 订单来源 | String |  |  |  | Y |  | 固定OMS |
| 6 | orgName | 业务实体 | String |  |  |  | Y |  | 广州视源 |
| 6 | orderType | 订单头类型 | String |  |  |  | Y |  |  |
| 7 | orderedDate | 订单日期 | String |  |  |  | Y |  | YYYY/MM/DD |
| 8 | shipToCustomer | 收货客户编码 | String |  |  |  | Y |  |  |
| 9 | shipToLocationCode | 收货客户地点 | String |  |  |  | Y |  |  |
| 10 | invoiceToCustomer | 收单客户 | String |  |  |  | Y |  |  |
| 11 | invoiceToLocationCode | 收单客户地点 | String |  |  |  | Y |  |  |
| 12 | transactionalCurrCode | 币种 | String |  |  |  | Y |  |  |
| 13 | salesrep | 销售 | String |  |  |  | Y |  | 内部交易固定用No Sales Credit |
| 14 | custPoNumber | 客户PO | String |  |  |  | N |  | 客户PO |
| 15 | oeHeaderAttribute1 | 合同号 | String |  |  |  | N |  |  |
| 16 | OeHeaderAttribute2 | 负责内勤 | String |  |  |  | Y |  |  |
| 17 | OeHeaderAttribute3 | 销售区域 | String |  |  |  | N |  |  |
| 18 | OeHeaderAttribute4 | 终端客户（品牌） | String |  |  |  | N |  |  |
| 19 | OeHeaderAttribute5 | 客户回签确认书已上传 | String |  |  |  | N |  |  |
| 20 | OeHeaderAttribute6 | 客户回签合同已上传 | String |  |  |  | N |  |  |
| 21 | OeHeaderAttribute7 | CKD标识 | String |  |  |  | N |  |  |
| 22 | OeHeaderAttribute8 | OCS识别号 | String |  |  |  | N |  |  |
| 23 | OeHeaderAttribute9 | 核料 | String |  |  |  | N |  |  |
| 24 | oeHeaderAttribute10 | 是否有效订单 | String |  |  |  | N |  |  |
| 25 | oeHeaderAttribute11 | 订单类别 | String |  |  |  | N |  |  |
| 25 | oeHeaderAttribute12 | 来源ID(采购订单行ID) | String |  |  |  | N |  |  |
| 26 | oeHeaderAttribute13 | 赠品发货 | String |  |  |  | N |  |  |
| 27 | oeHeaderAttribute14 | 合同检查状态 | String |  |  |  | N |  |  |
| 28 | oeHeaderAttribute15 | 事业部 | String |  |  |  | N |  |  |

### 1.2.2 订单行

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | interfaceOrigSourceId | 来源行ID | String |  |  |  | Y |  |  |
| 2 | interfaceOrigSource | 来源代码 | String |  |  |  | Y |  | OMS |
| 3 | lineType | 订单行类型 | String |  |  |  | Y |  |  |
| 4 | origSysLineRef | 来源参考 | String |  |  |  | Y |  |  |
| 5 | inventoryItem | 物料代码 | String |  |  |  | Y |  |  |
| 6 | orderedItem | 客户物料 | String |  |  |  | Y |  |  |
| 7 | projectNumber | 工厂编码 | String |  |  |  | Y |  |  |
| 8 | taxCode | 税码 | String |  |  |  | Y |  |  |
| 9 | unitSellingPrice | 单价 | String |  |  |  | Y |  |  |
| 10 | orderedQuantity | 数量 | String |  |  |  | Y |  |  |
| 11 | requestDate | 请求日期 | String |  |  |  | Y |  |  |
| 12 | scheduleShipDate | 计划发运日期 | String |  |  |  | Y |  |  |

## 1.3 参数示例：

| { "orderBatchId": "key202103170001_1", "interfaceOrigSource": "OMS", "interfaceOrigSourceId": "JOFJfak{Kfoekfaopskfasodfn", "origSysDocumentRef": "key202103170001", "orderSource": "OMS", "orgName": "广州视睿", "orderType": "SR-教育", "orderedDate": "2021/3/17", "shipToCustomer": "21180", "shipToLocationCode": "客户指定地址", "invoiceToCustomer": "21180", "invoiceToLocationCode": "北京视源", "transactionalCurrCode": "CNY", "salesrep": "No Sales Credit", "custPoNumber": "", "oeHeaderAttribute1": "", "oeHeaderAttribute2": "刘睿颖", "oeHeaderAttribute3": "", "oeHeaderAttribute4": "", "oeHeaderAttribute5": "", "oeHeaderAttribute6": "", "oeHeaderAttribute7": "", "oeHeaderAttribute8": "", "oeHeaderAttribute9": "", "oeHeaderAttribute10": "", "oeHeaderAttribute11": "", "oeHeaderAttribute12": "", "oeHeaderAttribute13": "", "oeHeaderAttribute14": "", "oeHeaderAttribute15": "", "orderLines": [{ "interfaceOrigSourceId": "ghklhjkkHHFVTEYfadfdafdafa", "interfaceOrigSource": "OMS", "lineType": "SR-国内一般销售-销售", "origSysLineRef": "key202103170001", "inventoryItem": "006.001.0000220", "orderedItem": "", "projectNumber": "GZYJ-SR", "subinventoryCode": "", "lotNumber": "", "locatorName": "", "taxCode": "销项税13%", "unitSellingPrice": "1", "orderedQuantity": "1", "requestDate": "2021/3/17", "scheduleShipDate": "2021/3/17", "oeLineAttribute1": "", "oeLineAttribute2": "", "oeLineAttribute3": "", "oeLineAttribute4": "", "oeLineAttribute5": "", "oeLineAttribute6": "", "oeLineAttribute7": "", "oeLineAttribute8": "", "oeLineAttribute9": "", "oeLineAttribute10": "", "oeLineAttribute11": "", "oeLineAttribute12": "", "oeLineAttribute13": "", "oeLineAttribute14": "", "oeLineAttribute15": "", "returnReason": "", "returnContext": "", "returnAttribute1": "", "returnAttribute2": "" }]} |

## 1.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 1.5 返回示例

| { "status": "0", "message": "", "data": [ { "orderLineId": "10009", "orderBatchId": "key202103170001_1", "orderType": "SO", "sourceCode": "OMS", "sourceDocNum": "key202103170001", "sourceLineId": "ghklhjkkHHFVTEYfadfdafdafa", "orgId": "494", "organizationId": "514", "itemId": "458595", "orderItemId": **null**, "price": "1", "orderQty": "1", "taxCode": "销项税13%", "intfHeaderId": "533593", "intfLineId": "1277011", "soHeaderId": "2011374", "soLineId": "3183271", "poHeaderId": **null**, "poLineId": **null**, "poNumber": **null**, "poLineNum": **null**, "orderNumber": "1300367655", "soLineNum": "1.1" } ]} |

# 1 创建PO接口

## 1.1接口说明

| **接口名称** | 创建PO |
| **接口说明** | 创建PO |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | importPo |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/importPo |

## 1.2接口参数

### 1.2.1 订单头

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | orderBatchId | 创建批次ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 2 | interfaceOrigSource | 来源代码 | String |  |  |  | Y |  | 系统代码如OMS |
| 3 | interfaceOrigSourceId | 来源行id | String |  |  |  | Y |  |  |
| 4 | origSysDocumentRef | 来源单号 | String |  |  |  | Y |  | 填出库单号 |
| 5 | orgName | 业务实体 | String |  |  |  | Y |  | 广州视源 |
| 6 | vendorName | 供应商名称 | String |  |  |  | Y |  |  |
| 7 | vendorSiteCode | 供应商地点 | String |  |  |  | Y |  |  |
| 8 | agentName | 采购员 | String |  |  |  | Y |  | 内部交易默认1991/6/3 |
| 9 | manualApprovalFlag | 手工审批 | String |  |  |  | N |  |  |
| 10 | comments | 备注 | String |  |  |  | N |  | 货款转押金Y |

### 1.2.2 订单行

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | interfaceOrigSource | 来源代码 | String |  |  |  | Y |  | 系统代码如OMS |
| 2 | interfaceOrigSourceId | 来源行id | String |  |  |  | Y |  |  |
| 3 | itemNumber | 来源行id | String |  |  |  | Y |  |  |
| 4 | unitPrice | 单价 | String |  |  |  | Y |  |  |
| 5 | quantity | 数量 | String |  |  |  | Y |  |  |
| 6 | project | 工厂 | String |  |  |  | Y |  |  |
| 7 | promisedDate | 承诺日期 | String |  |  |  | Y |  |  |
| 8 | taxCode | 税码 | String |  |  |  | Y |  |  |
| 9 | poLineAttribute4 | 内部备注 | String |  |  |  | Y |  |  |

## 1.3 参数示例：

| { "interfaceOrigSource": "OMS", "interfaceOrigSourceId": "jkfadkjlHhfalfadklYufadi", "currencyCode": "CNY", "orderBatchId": "key20210317001_2", "origSysDocumentRef": "key20210317", "orgName": "广州视睿", "vendorName": "苏州源控电子科技有限公司", "vendorSiteCode": "苏州", "agentName": "1991/6/3", "manualApprovalFlag": "", "comments": "", "orderLines": [{ "interfaceOrigSource": "OMS", "interfaceOrigSourceId": "dafdafkjafdoafkmfhUu", "itemNumber": "001.502.0002979", "unitPrice": "1", "quantity": "1", "poLineAttribute4": "", "project": "GZYJ-SR", "promisedDate": "2021/01/04", "taxCode": "进项税13%" }]} |

## 1.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 1.5 返回示例

| { "status": "0", "message": "", "data": [ { "orderLineId": "10008", "orderBatchId": "key20210317001_2", "orderType": "PO", "sourceCode": "OMS", "sourceDocNum": "key20210317", "sourceLineId": "dafdafkjafdoafkmfhUu", "orgId": "494", "organizationId": "514", "itemId": "763399", "orderItemId": **null**, "price": "1", "orderQty": "1", "taxCode": "进项税13%", "intfHeaderId": "161894", "intfLineId": "642443", "soHeaderId": **null**, "soLineId": **null**, "poHeaderId": "1363917", "poLineId": "4097246", "poNumber": "20130074532", "poLineNum": "1", "orderNumber": **null**, "soLineNum": "." } ]} |

# 2 取消SO接口

## 2.1接口说明

| **接口名称** | 取消SO |
| **接口说明** | 取消SO |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | cancelSo |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/cancelSo?soHeaderId=10267 |

## 2.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | soHeaderId | 订单头ID | String |  |  |  | Y |  |  |

## 2.3 参数示例：

|  |

## 2.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 2.5 返回示例

| { "status": "1", "message": "SO订单不是有效的", "data": **null**} |

# 3 取消PO接口

## 3.1接口说明

| **接口名称** | 取消PO |
| **接口说明** | 取消PO |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | cancelPo |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/cancelPo?poHeaderId=10267 |

## 3.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | poHeaderId | 订单头ID | String |  |  |  | Y |  |  |

## 3.3 参数示例：

|  |

## 3.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 3.5 返回示例

| { "status": "1", "message": "PO订单不是有效的", "data": **null**} |

# 4SO发运接口

## 4.1接口说明

| **接口名称** | SO发运 |
| **接口说明** | SO发运 |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | insertTxn |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/insertTxn |

## 4.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | txnType | 事务处理类型 | String |  |  |  | Y |  | SO_DELIVERY |
| 2 | txnBatchId | 事务处理ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 3 | sourceDocNum | 来源单号 | String |  |  |  | Y |  |  |
| 4 | sourceCode | 来源代码 | String |  |  |  | Y |  | OMS |
| 5 | sourceLineId | 来源行ID | String |  |  |  | Y |  |  |
| 6 | soHeaderId | 订单头ID | String |  |  |  | Y |  |  |
| 6 | soLineId | 订单行ID | String |  |  |  | Y |  |  |
| 6 | orgId | 业务实体ID | String |  |  |  | Y |  |  |
| 6 | organizationId | 库存组织ID | String |  |  |  | Y |  |  |
| 6 | subinvCode | 子库存 | String |  |  |  | Y |  |  |
| 6 | projectId | 工厂ID | String |  |  |  | Y |  |  |
| 6 | lotNumber | 批次 | String |  |  |  | Y |  |  |
| 6 | itemId | 物料ID | String |  |  |  | Y |  |  |
| 6 | txnQty | 数量 | String |  |  |  | Y |  |  |
| 6 | locatorId | 货位id | String |  |  |  | Y |  |  |
| 6 | txnDate | 过账日期 | String |  |  |  | Y |  | YYYY/MM/DD HH24:MI:SS |

## 4.3 参数示例：

| [{ "txnBatchId": "key202103170001_4", "txnType": "SO_DELIVERY", "sourceDocNum": "key202103170001", "sourceCode": "OMS", "sourceLineId": "JOFJfak{Kfoekfaopskfasodfn", "soHeaderId": "1", "soLineId": "1", "orgId": "494", "organizationId": "514", "subinvCode": "SA-01", "projectId": "1", "lotNumber": "1234567890", "itemId": "1", "txnQty": "1", "locatorId": "1", "txnDate": "2021/03/18"}] |

## 4.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 4.5 返回示例

| { "status": "0", "message": "", "data": **null**} |

# 5SO退货接口

## 5.1接口说明

| **接口名称** | SO退货 |
| **接口说明** | SO退货 |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | insertTxn |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/insertTxn |

## 5.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | txnType | 事务处理类型 | String |  |  |  | Y |  | SO_RMA |
| 2 | txnBatchId | 事务处理ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 3 | sourceDocNum | 来源单号 | String |  |  |  | Y |  |  |
| 4 | sourceCode | 来源代码 | String |  |  |  | Y |  | OMS |
| 5 | sourceLineId | 来源行ID | String |  |  |  | Y |  |  |
| 6 | soHeaderId | 订单头ID | String |  |  |  | Y |  |  |
| 6 | soLineId | 订单行ID | String |  |  |  | Y |  |  |
| 6 | orgId | 业务实体ID | String |  |  |  | Y |  |  |
| 6 | organizationId | 库存组织ID | String |  |  |  | Y |  |  |
| 6 | subinvCode | 子库存 | String |  |  |  | Y |  |  |
| 6 | projectId | 工厂ID | String |  |  |  | Y |  |  |
| 6 | lotNumber | 批次 | String |  |  |  | Y |  |  |
| 6 | itemId | 物料ID | String |  |  |  | Y |  |  |
| 6 | txnQty | 数量 | String |  |  |  | Y |  |  |
| 6 | locatorId | 货位id | String |  |  |  | Y |  |  |
| 6 | txnDate | 过账日期 | String |  |  |  | Y |  | YYYY/MM/DD HH24:MI:SS |

## 5.3 参数示例：

| [{ "txnBatchId": "key202103170001_4", "txnType": "SO_RMA", "sourceDocNum": "key202103170001", "sourceCode": "OMS", "sourceLineId": "JOFJfak{Kfoekfaopskfasodfn", "soHeaderId": "1", "soLineId": "1", "orgId": "494", "organizationId": "514", "subinvCode": "SA-01", "projectId": "1", "lotNumber": "1234567890", "itemId": "1", "txnQty": "1", "locatorId": "1", "txnDate": "2021/03/18"}] |

## 5.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 5.5 返回示例

| { "status": "0", "message": "", "data": **null**} |

# 6PO接收接口

## 6.1接口说明

| **接口名称** | PO接收 |
| **接口说明** | PO接收 |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | insertTxn |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/insertTxn |

## 6.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | txnType | 事务处理类型 | String |  |  |  | Y |  | PO_RECEIVE |
| 2 | txnBatchId | 事务处理ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 3 | sourceDocNum | 来源单号 | String |  |  |  | Y |  |  |
| 4 | sourceCode | 来源代码 | String |  |  |  | Y |  | OMS |
| 5 | sourceLineId | 来源行ID | String |  |  |  | Y |  |  |
| 6 | poHeaderId | 订单头ID | String |  |  |  | Y |  |  |
| 6 | poLineId | 订单行ID | String |  |  |  | Y |  |  |
| 6 | orgId | 业务实体ID | String |  |  |  | Y |  |  |
| 6 | organizationId | 库存组织ID | String |  |  |  | Y |  |  |
| 6 | subinvCode | 子库存 | String |  |  |  | Y |  |  |
| 6 | projectId | 工厂ID | String |  |  |  | Y |  |  |
| 6 | lotNumber | 批次 | String |  |  |  | Y |  |  |
| 6 | itemId | 物料ID | String |  |  |  | Y |  |  |
| 6 | txnQty | 数量 | String |  |  |  | Y |  |  |
| 6 | locatorId | 货位id | String |  |  |  | Y |  |  |
| 6 | txnDate | 过账日期 | String |  |  |  | Y |  | YYYY/MM/DD HH24:MI:SS |

## 6.3 参数示例：

| [{ "txnBatchId": "key202103170001_5", "txnType": "PO_RECEIVE", "sourceDocNum": "key202103170001", "sourceCode": "OMS", "sourceLineId": "JOFJfak{Kfoekfaopskfasodfn", "poHeaderId": "1", "poLineId": "1", "orgId": "494", "organizationId": "514", "subinvCode": "SA-01", "projectId": "1", "lotNumber": "1234567890", "itemId": "1", "txnQty": "1", "locatorId": "1", "txnDate": "2021/03/18"}] |

## 6.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 6.5 返回示例

| { "status": "0", "message": "", "data": **null**} |

# 7PO退货接口

## 7.1接口说明

| **接口名称** | PO退货 |
| **接口说明** | PO退货 |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | insertTxn |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/insertTxn |

## 7.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | txnType | 事务处理类型 | String |  |  |  | Y |  | PO_RETURN |
| 2 | txnBatchId | 事务处理ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 3 | sourceDocNum | 来源单号 | String |  |  |  | Y |  |  |
| 4 | sourceCode | 来源代码 | String |  |  |  | Y |  | OMS |
| 5 | sourceLineId | 来源行ID | String |  |  |  | Y |  |  |
| 6 | poHeaderId | 订单头ID | String |  |  |  | Y |  |  |
| 6 | poLineId | 订单行ID | String |  |  |  | Y |  |  |
| 6 | orgId | 业务实体ID | String |  |  |  | Y |  |  |
| 6 | organizationId | 库存组织ID | String |  |  |  | Y |  |  |
| 6 | subinvCode | 子库存 | String |  |  |  | Y |  |  |
| 6 | projectId | 工厂ID | String |  |  |  | Y |  |  |
| 6 | lotNumber | 批次 | String |  |  |  | Y |  |  |
| 6 | itemId | 物料ID | String |  |  |  | Y |  |  |
| 6 | txnQty | 数量 | String |  |  |  | Y |  |  |
| 6 | locatorId | 货位id | String |  |  |  | Y |  |  |
| 6 | txnDate | 过账日期 | String |  |  |  | Y |  | YYYY/MM/DD HH24:MI:SS |

## 7.3 参数示例：

| [{ "txnBatchId": "key202103170001_5", "txnType": "PO_RETURN", "sourceDocNum": "key202103170001", "sourceCode": "OMS", "sourceLineId": "JOFJfak{Kfoekfaopskfasodfn", "poHeaderId": "1", "poLineId": "1", "orgId": "494", "organizationId": "514", "subinvCode": "SA-01", "projectId": "1", "lotNumber": "1234567890", "itemId": "1", "txnQty": "1", "locatorId": "1", "txnDate": "2021/03/18"}] |

## 7.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 7.5 返回示例

| { "status": "0", "message": "", "data": **null**} |

# 8PO发运接口

## 8.1接口说明

| **接口名称** | PO发运 |
| **接口说明** | PO发运 |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | insertTxn |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/insertTxn |

## 8.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | txnType | 事务处理类型 | String |  |  |  | Y |  | PO_RETURN |
| 2 | txnBatchId | 事务处理ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 3 | sourceDocNum | 来源单号 | String |  |  |  | Y |  |  |
| 4 | sourceCode | 来源代码 | String |  |  |  | Y |  | OMS |
| 5 | sourceLineId | 来源行ID | String |  |  |  | Y |  |  |
| 6 | poHeaderId | 订单头ID | String |  |  |  | Y |  |  |
| 6 | poLineId | 订单行ID | String |  |  |  | Y |  |  |
| 6 | orgId | 业务实体ID | String |  |  |  | Y |  |  |
| 6 | subinvCode | 子库存 | String |  |  |  | Y |  |  |
| 6 | projectId | 工厂ID | String |  |  |  | Y |  |  |
| 6 | lotNumber | 批次 | String |  |  |  | Y |  |  |
| 6 | itemId | 物料ID | String |  |  |  | Y |  |  |
| 6 | txnQty | 数量 | String |  |  |  | Y |  |  |
| 6 | locatorId | 货位id | String |  |  |  | Y |  |  |
| 6 | expReceiptDate | 预计送货日期 | String |  |  |  | Y |  | 要大于系统时间 |
| 6 | shipmentNum | ASN单号 | String |  |  |  | Y |  |  |
| 6 | txnDate | 过账日期 | String |  |  |  | Y |  | YYYY/MM/DD HH24:MI:SS |

## 8.3 参数示例：

| [{ "txnBatchId": "key202103170001_5", "txnType": "PO_RETURN", "sourceDocNum": "key202103170001", "sourceCode": "OMS", "sourceLineId": "JOFJfak{Kfoekfaopskfasodfn", "poHeaderId": "1", "poLineId": "1", "orgId": "494", "organizationId": "514", "subinvCode": "SA-01", "projectId": "1", "lotNumber": "1234567890", "itemId": "1", "txnQty": "1", "locatorId": "1","expReceiptDate": "2021/3/21", "shipmentNum": "ASN出库单号", "txnDate": "2021/03/18"}] |

## 8.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 8.5 返回示例

| { "status": "0", "message": "", "data": **null**} |

# 9SO创建AR接口

## 9.1接口说明

| **接口名称** | SO创建AR |
| **接口说明** | SO创建AR |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | insertTxn |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/insertTxn |

## 9.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | txnType | 事务处理类型 | String |  |  |  | Y |  | AR |
| 2 | txnBatchId | 事务处理ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 3 | sourceDocNum | 来源单号 | String |  |  |  | Y |  |  |
| 4 | sourceCode | 来源代码 | String |  |  |  | Y |  | OMS |
| 5 | sourceLineId | 来源行ID | String |  |  |  | Y |  |  |
| 6 | soHeaderId | 订单头ID | String |  |  |  | Y |  |  |
| 6 | soLineId | 订单行ID | String |  |  |  | Y |  |  |
| 6 | orgId | 业务实体ID | String |  |  |  | Y |  |  |
| 6 | txnDate | 过账日期 | String |  |  |  | Y |  | YYYY/MM/DD HH24:MI:SS |

## 9.3 参数示例：

| [{ "txnBatchId": "key202103170001_7", "txnType": "AR", "sourceDocNum": "key202103170001", "sourceCode": "OMS", "sourceLineId": "JOFJfak{Kfoekfaopskfasodfn", "soHeaderId": "1", "soLineId": "1", "orgId": "494", "organizationId": "514", "txnDate": "2021/03/18"}] |

## 9.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 9.5 返回示例

| { "status": "0", "message": "", "data": **null**} |

# 10PO创建AP接口

## 10.1接口说明

| **接口名称** | PO创建AP |
| **接口说明** | PO创建AP |
| **数据目标系统** | EBS |
| **请求方式** | POST |
| **传输协议** | HTTP |
| **function** | insertTxn |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/insertTxn |

## 10.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | txnType | 事务处理类型 | String |  |  |  | Y |  | AR |
| 2 | txnBatchId | 事务处理ID | String |  |  |  | Y |  | 建议用出库单+流程编号标识 |
| 3 | sourceDocNum | 来源单号 | String |  |  |  | Y |  |  |
| 4 | sourceCode | 来源代码 | String |  |  |  | Y |  | OMS |
| 5 | sourceLineId | 来源行ID | String |  |  |  | Y |  |  |
| 6 | poHeaderId | 订单头ID | String |  |  |  | Y |  |  |
| 6 | poLineId | 订单行ID | String |  |  |  | Y |  |  |
| 6 | orgId | 业务实体ID | String |  |  |  | Y |  |  |
| 6 | poRcvTransactionId | 接收事务处理ID |  |  |  |  |  |  |  |
| 6 | txnDate | 过账日期 | String |  |  |  | Y |  | YYYY/MM/DD HH24:MI:SS |

## 10.3 参数示例：

| [{ "txnBatchId": "key202103170001_7", "txnType": "AP", "sourceDocNum": "key202103170001", "sourceCode": "OMS", "sourceLineId": "JOFJfak{Kfoekfaopskfasodfn", "poHeaderId": "1", "poLineId": "1","poRcvTransactionId": "123", "orgId": "494", "organizationId": "514", "txnDate": "2021/03/18"}] |

## 10.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 10.5 返回示例

| { "status": "0", "message": "", "data": **null**} |

# 11 过账状态查询接口

## 11.1接口说明

| **接口名称** | 过账状态查询 |
| **接口说明** | 过账状态查询 |
| **数据目标系统** | EBS |
| **请求方式** | GET |
| **传输协议** | HTTP |
| **function** | getTxnLines |
| **URL** | 测试环境：https://itapitest.gz.cvte.cn/csbp/om/omsTxn/getTxnLines?txnBatchId=key202103170001_4 |

## 11.2接口参数

|  | **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **默认值** | **必填** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | txnBatchId | 事务处理批次ID | String |  |  |  | Y |  |  |

## 11.3 参数示例：

|  |

## 11.4返回值

| **参数名称** | **参数描述** | **类型** | **长度** | **精度** | **示例** | **备注** |
| --- | --- | --- | --- | --- | --- | --- |
| status | 状态 | String |  |  |  |  |
| message | 消息 | String |  |  |  |  |
| data | 数据 | String |  |  |  |  |

## 11.5 返回示例

| { "status": "0", "message": "success", "data": [ { "txnBatchId": "key202103170001_4", "txnDate": "2021/03/18", "txnType": "SO_DELIVERY", "poHeaderId": **null**, "poLineId": **null**, "poRcvTransactionId": **null**, "sourceCode": "OMS", "sourceDocNum": "key202103170001", "sourceLineId": "JOFJfak{Kfoekfaopskfasodfn", "soHeaderId": "1", "soLineId": "1", "interfaceStatus": "ENTER", "interfaceMessage": **null**, "poNumber": **null**, "poLineNum": **null**, "orderNumber": **null**, "soLineNum": ".", "customerTrxId": **null**, "customerTrxLineId": **null**, "invoiceId": **null**, "invoiceLineNum": **null**, "trxNumber": **null**, "invoiceNum": **null** } ]} |

