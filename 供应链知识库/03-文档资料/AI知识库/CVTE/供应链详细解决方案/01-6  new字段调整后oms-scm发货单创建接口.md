
## 基本信息

接口名称：OMS-SCM发货通知单创建接口创 建 人：[odengzhenyong](https://ityapi.gz.cvte.cn/user/profile/549)状  态：已完成更新时间：2021-04-12 16:25:16接口路径：POST/api/shipping/interface/importMock地址：[https://ityapi.gz.cvte.cn/mock/290/api/shipping/interface/import](https://ityapi.gz.cvte.cn/mock/290/api/shipping/interface/import)

## 请求参数

### Headers：

| 参数名称 | 参数值 | 是否必须 | 示例 | 备注 |
| --- | --- | --- | --- | --- |
| Content-Type | application/json | 是 |  |  |

### Body:

| 名称 | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
|  | object [] | 非必须 |  | 多个发货单（数组） | item 类型: object |
| header | object | 必须 |  | 头 | 备注: 头 |
| billCustomerId | string | 必须 |  | 收单客户IDd | mock: 传id |
| billType | string | 必须 |  | 发货通知单类型 | mock: 单据类型(10发货,20退货) |
| crtBillName | string | 非必须 |  | oms/aps发货通知单创建人 | mock: oms必填，APS非必填 |
| crtBillTime | string | 非必须 |  | oms/aps发货通知单创建时间 | mock: oms必填，APS非必填 |
| crtBillUser | string | 非必须 |  | oms/aps发货通知单创建人域账号 | mock: oms必填，APS非必填 |
| currencyCode | string | 必须 |  | 币种 | mock: 传字典编码 |
| eoriFlag | string | 必须 |  | 内外销标识(I外销，A内销) | mock: I/A，oms:I内销，E外销 |
| finalOrganizationId | string | 必须 |  | 接收库存组织ID | mock: 传id |
| isInnerOrderFlag | string | 必须 |  | 内部交易单据标识(Y/N) | mock: Y/N |
| organizationId | string | 必须 |  | 组织ID | mock: 传id |
| origSourceCode | string | 必须 |  | 来源系统 | mock: OMS/APS |
| performanceRelatedBu | string | 非必须 |  | 业绩所属BU | mock: aps不用填，oms选填 |
| performanceRelatedOrg | string | 非必须 |  | 业绩所属OU | mock: aps不用填，oms选填 |
| remarks | string | 非必须 |  | 备注 | mock: 文本 |
| salesArea | string | 非必须 |  | 销往区域 |  |
| shipCustomerId | string | 必须 |  | 收货客户ID |  |
| shippingNum | string | 非必须 |  | 发货通知单号 | mock: OMS系统必填/APS选填 |
| spFromHeaderId | string | 非必须 |  | 软件对应的产品发货通知单ID | mock: 没有就填空 |
| statusCode | string | 非必须 |  | 发货通知单状态 | mock: 传中文描述 |
| lineList | object [] | 必须 |  | 行（数组） | item 类型: object |
| airTransReason | string | 非必须 |  | 空运原因 |  |
| amount | number | 必须 |  | 金额 | mock: 含税金额 |
| arrivalDate | string | 必须 |  | 到货日期 |  |
| asnBillNo | string | 非必须 |  | 客户ASN单号 |  |
| asnLineNo | string | 非必须 |  | 客户ASN行号 |  |
| assistantUser | string | 必须 |  | 销管 |  |
| buCode | string | 必须 |  | 事业部编码 | mock: 填名称 |
| capitalHandleMethod | string | 非必须 |  | 资金处理方式 | mock: 没有就填空 |
| consigneeAddress | string | 必须 |  | 收货人地址 | mock: 必填 |
| consigneeArea | string | 必须 |  | 收货人：区 | mock: 必须填写 |
| consigneeCity | string | 必须 |  | 收货人：市 | mock: 必须填写 |
| consigneeName | string | 必须 |  | 收货人名称 | mock: 必须填写 |
| consigneePhone | string | 必须 |  | 收货人联系电话 | mock: 必须填写 |
| consigneeProvince | string | 必须 |  | 收货人：省 | mock: 必须填写 |
| contractNum | string | 非必须 |  | 合同号 | mock: 没有就填空 |
| cusLotNumber | string | 非必须 |  | 客户批次 | mock: 没有就填空 |
| cusPoNo | string | 非必须 |  | 客户PO号 | mock: 没有就填空 |
| deptCode | string | 必须 |  | 部门编码 |  |
| dlvyFinalUser | string | 非必须 |  | 出库明细接收人 | mock: 没有就填空 |
| exportEntrustmentLetter | string | 非必须 |  | 出口委托函 | mock: 没有就填空 |
| exportType | string | 非必须 |  | 出口类型(10一般贸易/20进料加工) | mock: 没有就填空 |
| facRemarks | string | 非必须 |  | 工厂备注 | mock: 没有就填空 |
| finalCusCode | string | 非必须 |  | 终端客户 | mock: 没有就填空 |
| finalFactoryId | string | 非必须 |  | 接收工厂ID | mock: oms非必填，APS必填 |
| finalItemCode | string | 非必须 |  | 客户物料编码 | mock: 没有就填空 |
| finalItemId | string | 非必须 |  | 客户物料编码id |  |
| finalLocatorCode | string | 非必须 |  | 接收货位 | mock: oms非必填，APS必填 |
| finalOrganizationId | string | 必须 |  | 接收库存组织ID | mock: 对应接单组织，传递HCMOID，需转换 |
| finalSubinvCode | string | 非必须 |  | 接收子库 | mock: oms非必填，APS必填 |
| includeFreightFlag | string | 非必须 |  | 是否含运费 | mock: 没有就填空 |
| isGiftFlag | string | 必须 |  | 是否赠品 | mock: 根据销售订单行的业务目的判断：赠品/协议备品=Y |
| isLogistic | string | 非必须 |  | 是否推国内物流 | mock: 没有就填空 |
| isMatchingFlag | string | 非必须 |  | 整机配套标识 | mock: 没有就填空 |
| isMergeBox | string | 非必须 |  | 是否可合装一箱 |  |
| lastShipDate | string | 非必须 |  | 尾数最晚出齐时间 |  |
| lineNo | string | 必须 |  | 单据行号 |  |
| linesStatus | string | 非必须 |  | 行状态 |  |
| locatorCode | string | 必须 |  | 货位代码 | mock: 必填 |
| logisticsCode | string | 非必须 |  | 发货方式 |  |
| logisticsRemarks | string | 非必须 |  | 物流备注 |  |
| lotNumber | string | 非必须 |  | 生产批次 | mock: aps必填 |
| mcTaskNo | string | 非必须 |  | 配料任务号 |  |
| omsHeaderId | string | 非必须 |  | 销售订单头ID | mock: 退货无来源时不传有来源时，取对应销售订单头ID |
| omsLineId | string | 非必须 |  | 销售订单行ID | mock: 退货无来源时不传有来源时，取对应销售订单头ID |
| omsOrderLineNumber | string | 非必须 |  | 销售订单行编码 | mock: 退货无来源时不传有来源时，取对应销售订单头ID |
| omsOrderNumber | string | 非必须 |  | 销售订单号 | mock: 退货无来源时不传有来源时，取对应销售订单头ID |
| omsParentLineId | string | 非必须 |  | 销售订单父行ID | mock: 同上 |
| organizationId | string | 必须 |  | 库存组织ID | mock: 必填 |
| origSourceLineId | string | 必须 |  | oms/aps发货单行id，必填，编辑接口，取消接口，追溯，需要用到 | mock: 必填 |
| overdueReason | string | 非必须 |  | 超期原因 |  |
| piLineNumber | string | 非必须 |  | PI行编码 |  |
| planShipDate | string | 必须 |  | 发货日期 | mock: 必填 |
| price | number | 必须 |  | 价格 | mock: 必填 |
| productCode | string | 必须 |  | 产品编码 | mock: 必填 |
| rbtAmount | number | 非必须 |  | 返利分配金额 | mock: 发货单行的返利金额 |
| recCusCode | string | 必须 |  | 收货客户 | mock: 取值逻辑：根据下单客户编码取客户主数据表读取到EBS编码 |
| refShippingNum | string | 非必须 |  | 关联单据编号(退货的来源发货单) | mock: 退货才需要，发货单不需要传 |
| remarks | string | 非必须 |  | 行备注 |  |
| returnReason | string | 非必须 |  | 退货原因 | mock: 退货单必填 |
| returnType | string | 非必须 |  | 退货类型 |  |
| salesUser | string | 必须 |  | 销售人员 | mock: 域账号，SCM取消合法性校验 |
| schedShpQty | number | 必须 |  | 计划发货数量 | mock: 必填 |
| subinventoryCode | string | 必须 |  | 仓库代码 | mock: 必填 |
| taxCode | string | 非必须 |  | 税项 | mock: oms必填 |
| unitRbtAmount | number | 非必须 |  | 单位返利分配金额(=总返利金额/销售订单行数量) | mock: oms必填 |

## 返回数据

| 名称 | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
| status | string | 非必须 |  |  |  |
| message | string | 非必须 |  |  |  |
| data | object [] | 非必须 |  |  | item 类型: object |
| origSourceLineId | string | 必须 |  | 来源行id（oms/aps 发货通知单行id） |  |
| scmShippingNoticeLineId | string | 必须 |  | scm发货通知单行id |  |
| shippingNum | string | 必须 |  | scm发货通知单号 |

