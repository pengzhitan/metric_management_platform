
# 一、创建发货通知单接口

## 1 接口说明

| 接口名称  | 创建收发货通知单 |
| --- | --- |
| 接口说明  | 创建/更新收发货通知单【批量】 |
| 数据源系统  | SCM |
| 请求方式  | POST |
| 传输协议 | HTTP |
| function | /shipping/interface/import |
| URL | ~~ https://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/import~~https://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/import |
| 蜂巢地址 | https://itapi-test-portal.cvte.com/apisource/501/3873401/document |

## 2 接口参数

**数据头:数据行 = 1:N**

| 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 默认值 | 必填 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| header | 导入参数json串 | String |  |  |  | Y |  |  |
| lineList | 导入参数json串 | String |  |  |  | Y |  |  |

单据状态=已审核时，调用收发货通知单创建接口

### 2.1 数据头[header]

| 参数名称 | 参数描述 | 类型 | 必填 | 可更新 | 其他出入库INV  | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| origSourceCode | 来源系统 | String | Y | N | SD-WMS  |  |
| origSourceHeaderId | 来源头ID | String | Y | N | 其他出入库头ID  |  |
| finalOrganizationId | 接单法人ID | String | N |  | 业务组织  |  |
| shipCusCode | 收货客户CUS_CODE | String | N |  | 接单法人对应的客户 CusCod（可不传，发货自动转换）  |  |
| shippingNum | 单据编号（收发货单号） | String | Y | N | SD系统的其他出入库单号  |  |
| billType | 单据类型(10正向,20逆向) | String | N | N | 10  |  |
| sourceType | 来源单据类型 | String | N |  | INV  |  |
| remarks | 头备注 | String | N |  | 头备注  |  |
| crtBillName | 创建人名称 | String | Y |  | sd-inv001  |  |
| crtBillUser | 创建人域账号 | String | Y |  | sd-inv001  |  |
| crtBillTime | 创建时间 | String | Y |  | 其他出入库创建时间  | 时间戳，例如1644997092232 |
| transactionTypeId | 事务处理类型 | String | N | N | 事务处理类型ID厂内调拨=109  |  |
| transferReason | 调拨原因 | String | N |  | 调拨原因  |  |
| feeDeptOid | 费用部门OID | String | Y |  | 费用部门OID  | 待SD工厂确认ID后，CVTE提供对应部门的OID |
| requireDeptOid | 申请部门OID | String | Y |  | 申请部门OID  | 待SD工厂确认ID后，CVTE提供对应部门的OID |

### 2.2 数据行[lineList]

| 参数名称 | 参数描述 | 类型 | 必填 | 其他出入库 | 示例 | 说明 |
| --- | --- | --- | --- | --- | --- | --- |
| invOrganizationId | 发货法人ID | String | N | 库存法人HCMOID--- | YK：SK： |  |
| finalOrganizationId | 接收库存组织ID | String | N | 库存法人HCMOID | YK：SK： |  |
| lineNo | 单据行号 | String | Y | 单据行号 |  |  |
| origSourceLineId | 上游单据行id | String | Y | SD的其他出入库行ID |  |  |
| schedShipQty | 计划发货数量 | Double | Y | 行申请数量 |  |  |
| planShipDate | 发货日期 | Date | N | 头-发货日期 |  |  |
| arrivalDate | 到货日期 | Date | N | 头-需求到货日期 |  |  |
| factoryCode | 工厂编码 | String | Y | 工厂编码 | SD-SK |  |
| subinventoryCode | 仓库代码 | String | Y | 仓库代码 |  |  |
| finalSubinvCode | 目的子库 | String | N | 目的子库 |  |  |
| consigneeAddress | 收货人地址 | String | Y | 同字段描述 |  |  |
| consigneeProvince | 收货人：省 | String | N | 同字段描述 |  |  |
| consigneeCity | 收货人：市 | String | N | 同字段描述 |  |  |
| consigneeDistrict | 收货人：区 | String | N | 同字段描述 |  |  |
| consigneeName | 收货人名称 | String | N | 同字段描述 |  |  |
| consigneePhone | 收货人：联系电话 | String | N | 同字段描述 |  |  |
| consigneeEmail | 收货人：电子邮箱 | String | N | 同字段描述 |  |  |
| consignorAddress | 发货人地址 | String | N | 同字段描述 |  |  |
| consignorProvince | 发货人：省 | String | N | 同字段描述 |  |  |
| consignorCity | 发货人：市 | String | N | 同字段描述 |  |  |
| consignorDistrict | 发货人：区 | String | N | 同字段描述 |  |  |
| consignorName | 发货人名称 | String | N | 同字段描述 |  |  |
| consignorPhone | 发货人：联系电话 | String | N | 同字段描述 |  |  |
| consignorEmail | 发货人：电子邮箱 | String | N | 同字段描述 |  |  |
| itemCode | 物料编码 | String | Y | 同字段描述 |  |  |
| lotNumber | 生产批次 | String | N | 同字段描述 |  |  |
| approvedStatus | 上游单据审核状态 | String | N | 已审核传：C004 |  |  |
| badVendorCode | 不良供应商编码 | String | N | 103652（广州视源电子科技股份有限公司） |  |  |
| badVendorName | 不良供应商名称 | String | N | 广州视源电子科技股份有限公司 |  |  |
| badReason | 不良原因 | String | N | 文本 |  |  |
| rawItemCode | 原物料编码 | String | N | 主数据物料编码 |  |  |
| scrapReason | 报废原因 | String | N | 文本，长度小于100 |  |  |

# 二、取消发货通知单接口

## 1 接口说明

| 接口名称  | 收发货通知单取消_按行 |
| --- | --- |
| 接口说明  | 收发货通知单取消_按行 |
| 数据源系统  | SCM |
| 请求方式  | POST |
| 传输协议 | HTTP |
| function | /api/shipping/interface/cancel |
| URL | http://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/cancel |

## 2  接口参数

### Body:

| 名称 | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
| shipLineIdList | string [] | 非必须 |  | 数组，上游单据行ID |  |

## 返回数据

| 名称 | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
| status | string | 非必须 |  | 返回结果状态码 |  |
| message | string | 非必须 |  | 返回结果备注说明 |  |
| data | boolean | 非必须 |  | 执行结果 |

# 三、查询接口

## 1 接口说明

| 接口名称  | SCM发货（退货）通知单数据查询接口 |
| --- | --- |
| 接口说明  | 提供发货（退货）通知数据查询 |
| 数据源系统  | SCM |
| 请求方式  | POST |
| 传输协议 | HTTP |
| function |  |
| URL | TEST环境：https://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/query |
| UAT环境 |
|  |

## 2传入接口参数

### 2.1 入参

|  | 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 默认值 | 必填 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | orgId | 业务实体 | String |  |  |  | Y |  | 每次只能查询单个业务实体的数据 |
| 2 | lastUpdateDateFr | 最后更新时间从 | String |  | YYYY-MM-DD HH24:MI:SS |  | Y |  | 查询大于等于lastUpdateDateFr的数据 |
| 3 | lastUpdateDateTo | 最后更新时间到 | String |  | YYYY-MM-DD HH24:MI:SS |  | Y |  | 查询小于等于lastUpdateDateTo的数据 |
| 4 | noticeNumber | 发货通知单号 | String |  |  |  | N |  | scm发货通知单号 |
| 5 | lotNumber | 批次 | String |  |  |  | N |  |  |
| 6 | noticeLineId | 发货通知行ID | String |  |  |  | N |  |  |
| 7 | custLotNumber | 客户批号 | String |  |  |  | N |  |  |
| 8 | sourceType  | 单据类型  | String  |   |   |   | N  | INV  | 仅查询其他出入库类型单据（当前接口不支持仅查询INV类型单据，需增加）  |

### 2.2返回值

**头信息**

|  | 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | headerId | 发货通知头标识 |  | String |  | 626653 | 创建出库单需要使用这个ID |
| 2 | shippingNum | 发货通知单号 |  | String |  | SCMINV230100001 |  |
| 3 | statusCode | 发货通知单状态编码 |  | String |  | APPROVED | 编码对应中文描述待提供 |
| 4 | organizationId | 组织id |  | String |  | 275 |  |
| 5 | **organizationCode** | 组织编码 |  | String |  | SK |  |
| 6 | updTime | 最后更新时间 |  | date |  | 2019-08-13 11:54:31 | 发货通知单头，行的最大最新日期 |
| 7 | billType | 单据类型(10发货,20退货) |  | String |  | 10 |  |
| 11 | finalOrganizationId | 接收库存组织ID |  | String |  |  |  |
|  | **finalOrganizationCode** | 接收库存组织编码 |  | String |  |  |  |
| 12 | eoriFlag | 内外销标识(I外销，A内销) |  | String |  |  |  |
| 13 | isInnerOrderFlag | 内部交易单据标识(Y/N) |  | String |  |  |  |
| 14 | origSourceCode | 来源系统 |  | String |  |  |  |
| 15 | ~~spFromHeaderId~~ | ~~软件对应的产品发货通知单ID~~ |  | ~~String~~ |  |  |  |
| 16 | remarks | 头备注 |  | String |  |  |  |
| 17 | salesArea | 销往区域 |  | String |  |  |  |
| 18 | crtBillName | 创建人名称 |  | String |  |  |  |
| 19 | crtBillTime | 创建人时间 |  | date |  |  |  |

**行信息**

|  | 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | headerId | 发货通知头标识 | String |  |  | 626653 | 创建出库单需要使用这个ID |
| 2 | lineId | 发货通知单行标识 | String |  |  | 1110853 |  |
|  | lineNo | 单据行号 | String |  |  |  |  |
| 3 | **lineSoId** | 发货通知单明细行标识 | String |  |  | 1216806 |  |
|  |  | 发货单父行ID | String |  |  |  |  |
|  |  | 订单类型 | String |  |  |  |  |
| 4 | ~~origSourceShipLineId~~ | ~~oms/aps退货来源行id~~ | ~~String~~ |  |  |  |  |
| 6 | productCode | 物料/产品编码 | String |  |  | 004.038.0000353 |  |
| 7 | lotNumber | 生产批次 | String |  |  | YJDZ-SK19070472 |  |
| 8 | schedShpQty | 计划发货数量 | int |  |  | 100 |  |
| 10 | factoryCode | 工厂编码 | String |  |  | QXA-SK |  |
| 11 | finalFactoryId | 接收工厂ID | String |  |  | 56034 |  |
| 12 |  | 接收工厂编码 | String |  |  | SA-SK |  |
| 13 | organizationId | 组织id | String |  |  | 275 |  |
| 14 | organizationCode | 组织编码 | String |  |  | SK |  |
|  |  | 出口组织id | String |  |  |  |  |
|  |  | 出口组织编码 | String |  |  |  |  |
| 15 | subinventoryCode | 仓库代码 | String |  |  | QXA-03 |  |
| 16 | finalSubinvCode | 接收子库 | String |  |  | SA-03 |  |
| 17 | locatorCode | 货位代码 | String |  |  | QXA-03.QXA-SK. |  |
| 18 | finalLocatorCode | 接收货位 | String |  |  | SA-03.SA-SK. |  |
| 19 | updTime | 最后更新时间 | date |  |  | 2019-08-13 11:54:31 | 发货通知单头，行的最大最新日期 |
| 20 | **linesStatus** | 行状态 | String |  |  |  |  |
|  |  | 收单客户ID | String |  |  |  |  |
|  |  | 收货客户ID | String |  |  |  |  |
| 21 | recCusCode | 收货客户 | String |  |  |  |  |
| 22 | consigneeAddress | 收货人地址 | String |  |  |  |  |
| 23 | consigneeName | 收货人名称 | String |  |  |  |  |
| 24 | consigneePhone | 联系电话 | String |  |  |  |  |
|  |  | 收货人：电子邮箱 | String |  |  |  |  |
| 25 | planShipDate | 发货日期 | date |  |  | 2019-08-13 16:00:00 |  |
| 26 | arrivalDate | 到货日期 | date |  |  | 2019-08-13 16:00:00 |  |
| 27 | logisticsCode | 发货方式 | String |  |  |  |  |
| 28 | consigneeProvince | 收货人：省 | String |  |  |  |  |
| 29 | consigneeCity | 收货人：市 | String |  |  |  |  |
| 30 | consigneeState | 收货人：区 | String |  |  |  |  |
| 31 | logisticsRemarks | 物流备注 | String |  |  |  |  |
| 32 | facRemarks | 工厂备注 | String |  |  |  |  |
| 33 | finalOrganizationId | 接收库存组织ID | String |  |  |  |  |
|  |  | 内部交易用途 | String |  |  |  |  |
|  |  | 服务整机行ID | String |  |  |  |  |
| 36 | mcTaskNo | 配料任务号 | String |  |  |  |  |
| 37 | omsHeaderId | 销售订单头ID | String |  |  |  |  |
| 38 | omsLineId | 销售订单行ID | String |  |  |  |  |
| 39 | omsParentLineId | 销售订单父行ID | String |  |  |  |  |
| 40 | omsOrderNumber | 销售订单号 | String |  |  |  |  |
| 41 | omsOrderLineNumber | 销售订单行编码 | String |  |  |  |  |
| 42 | ~~piLineNumber~~ | ~~PI行编码~~ | ~~String~~ |  |  |  |  |
| 43 | isGiftFlag | 是否赠品 | String |  |  |  |  |
|  |  | 是否免费 | String |  |  |  |  |
|  |  | 是否备品 | String |  |  |  |  |
|  |  | 是否线上报关 | String |  |  |  |  |
| 45 | finalCusCode | 终端客户 | String |  |  |  |  |
| 46 | cusPoNo | 客户PO号 | String |  |  |  |  |
| 47 | cusModel | 客户机型 | String |  |  |  |  |
| 48 | cusLotNumber | 客户批号 | String |  |  |  |  |
| 49 | finalItemCode | 客户物料编码 | String |  |  |  |  |
| 50 | finalItemId | 客户物料编码id | String |  |  |  |  |
| 51 | remarks | 行备注 | String |  |  |  |  |
| 52 | lastShipDate | 尾数最晚出齐时间 | String |  |  |  |  |
| 53 | dlvyFinalUser | 出库明细接收人 | String |  |  |  |  |
|  |  | 出库明细接收人电子邮箱 | String |  |  |  |  |
| 54 | overdueReason | 超期原因 | String |  |  |  |  |
| 55 | airTransReason | 空运原因 | String |  |  |  |  |
| 56 | asnBillNo | 客户ASN单号 | String |  |  |  |  |
| 57 | asnLineNo | 客户ASN行号 | String |  |  |  |  |
| 58 | isMergeBox | 是否可合装一箱 | String |  |  |  |  |
| 59 | returnType | 退货类型 | String |  |  |  |  |
| 60 | returnReason | 退货原因 | String |  |  |  |  |
| 61 | isLogistic | 是否推国内物流 | String |  |  |  |  |
| 62 | refShippingNum | 关联单据编号 | String |  |  |  |  |
|  |  | 退货来源头ID | String |  |  |  |  |
|  |  | 退货来源行ID | String |  |  |  |  |
| 63 | buCode | 事业部编码 | String |  |  |  |  |
| 64 | deptCode | 部门编码 | String |  |  |  |  |
| 65 | salesUser | 销售 | String |  |  |  |  |
| 66 | assistantUser | 销管 | String |  |  |  |  |
| 67 | approvedStatus | 审核状态 | String |  |  |  |  |
| 68 | dlvyQty | 出库数量 | int |  |  |  |  |
| 69 | postedQty | 过账数量 | int |  |  |  |  |

# 四、创建出库单

## 1 接口说明

| 接口名称  | SCM销售出库单创建接口 |
| --- | --- |
| 接口说明  | 根据SCM发货通知创建销售出库单 |
| 数据源系统  | SCM |
| 请求方式  |  |
| 传输协议 |  |
| function |  |
| URL | https://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/delivery/interface/create |
| 蜂巢文档 | https://itapi-test-portal.cvte.com/apisource/501/4566201/document |

## 2 接口参数

头：

| 参数名称 | 参数描述 | 类型 | 默认值 | 必填 | SCM其他出入库  | 示例 |
| --- | --- | --- | --- | --- | --- | --- |
| txnId | 创出库单事务ID，保证幂等性 | String |  | Y | 其他出入库单ID  |  |
| autorunFlag | 自动过账标识 | String |  | Y | Y  |  |
| origSystem | 来源系统 | String |  | Y | SD-WMS  | SCM |
| isFinalFactorySame | 终端工厂是否一致 | String |  | N | 不传  |  |
| transactionFlag | 事务一致标识，值集Y/N，为Y时创建、提交过账有错误回滚创建单据 | String |  | N | Y（过账失败不建单）  |  |
| lineList | 行数据 | List |  | Y |   |  |

行：

| 参数名称 | 参数描述 | 类型 | 必填 | SCM其他出入库  | 示例 |
| --- | --- | --- | --- | --- | --- |
| headerId | SCM 收发货通知单头 ID | String | N  | 二选一  | headerId origSourceHeaderId 三选一必填 |
| lineId | SCM 收发货通知单头 ID | String | N  | 二选一  | lineId origSourceLineId 三选一必填 |
| origSourceHeaderId | 上游单据头ID | String | N | 其他出入库单据头ID  |  |
| origSourceLineId | 上游单据行ID | String | N | 其他出入库单据行ID  |  |
| dlvyQty | 出入库数量 | Integer | N | 申请数量  | 若传入了，则必须大于0若不传入，则默认取发货通知单行的所有可出库数量 |

# 五、取消出库单

## 5.1 接口说明

使用场景：取消发货通知单时报错：已创建出库单，不可取消

| 接口名称  | 出入库单取消接口 |
| --- | --- |
| 接口说明  | 出入库单取消接口 |
| 数据源系统  | SCM |
| 请求方式  | POST |
| 传输协议 | https |
| function |  |
| URL | test: https://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/delivery/interface/cancel |

# 接口参数

| 参数名称 | 变更类型 | 参数描述 | 类型 | 必填 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| dlvyHeaderId |  | 出库单头id | String | N |  | 出库单头id、行id、发货通知单行来源行ID不可同时为空 |
| dlvyLineIdList |  | 出库单行id集合 | List<String> | N |  | 出库单头id、行id、发货通知单行来源行ID不可同时为空 |
| origSourceCode |  | 发货通知单来源系统 | List<String> | N |  | 指定发货通知单来源行id时，发货通知单来源系统不可为空 |
| origSourceLineIdList |  | 发货通知单行来源行ID | List<String> | N |  | 出库单头id、行id、发货通知单行来源行ID不可同时为空 |

# 接口返回值

| 参数名称 | 变更类型 | 参数描述 | 类型 | 长度 | 精度 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| status |  | 状态 | String |  |  |  | status = 0 ： 成功status <>0 ：错误 |
| message |  | 消息 | String |  |  |  | 消息 |
| data |  | 返回数据 | String |  |  |  | 具体数据 |

