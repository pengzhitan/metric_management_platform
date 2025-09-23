
## 基本信息

接口名称：OMS-SCM发货通知单更新接口创 建 人：[odengzhenyong](https://ityapi.gz.cvte.cn/user/profile/549)状  态：未完成更新时间：2021-04-12 21:55:40接口路径：POST/api/shipping/interface/modifyMock地址：[http://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/modify](http://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/cancel)

请求参数

### Headers：

| 参数名称 | 参数值 | 是否必须 | 示例 | 备注 |
| --- | --- | --- | --- | --- |
| Content-Type | application/json | 是 |  |  |

**接口参数**

**数据头:数据行 = 1:N**

| 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 默认值 | 必填 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| header | 导入参数json串 | String |  |  |  | N |  |  |
| lineList | 导入参数json串 | String |  |  |  | Y |  |  |
|  |  |  |  |  |  |  |  |  |

**数据头**

| 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 默认值 | 必填 | 示例 | 备注 |
| organizationId | 组织ID | String |  |  |  | N |  |  |
| shippingNum | 单据编号 | String |  |  |  | N |  |  |
| billType | 单据类型(10发货,20退货) | String |  |  |  | N |  |  |
| statusCode | 单据状态 | String |  |  |  | N |  |  |
| billCustomerId | 收单客户ID | String |  |  |  | N |  |  |
|  |
| shipCustomerId | 收货客户ID | String |  |  |  | N |  |  |
|  |
| finalOrganizationId | 接收库存组织ID | String |  |  |  | N |  |  |
|  |
| eoriFlag | 内外销标识(I外销，A内销) | String |  |  |  | N |  |  |
|  |
|  |
|  |
| isInnerOrderFlag | 内部交易单据标识(Y/N) | String |  |  |  | N |  |  |
|  |
| currencyCode | 币种 | String |  |  |  | N |  |  |
| origSourceCode | 来源系统 | String |  |  |  | Y |  |  |
| spFromHeaderId | 软件对应的产品发货通知单ID | String |  |  |  | N |  |  |
| performanceRelatedBu | 业绩所属BU | String |  |  |  | N |  |  |
| performanceRelatedOrg | 业绩所属OU | String |  |  |  | N |  |  |
| remarks | 头备注 | String |  |  |  | N |  |  |
| salesArea | 建议增加销往区域字段 | String |  |  |  | N |  |  |
| crtBillName | 创建人名称 | String |  |  |  | N |  |  |
|  |
| crtBillUser | 创建人域账号 | String |  |  |  | N |  |  |
|  |
| crtBillTime | 创建时间 | String |  |  |  | N |  |  |
|  |

| lineList说明 |  |  |  |  |  |  |  |  |
| 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 默认值 | 必填 | 示例 | 备注 |
| organizationId | 库存组织ID | String |  |  |  | N |  |  |
| organizationCode | 库存组织编码 | String |  |  |  | N |  |  |
| lineNo | 单据行号 | String |  |  |  | N |  |  |
| origSourceLineId | oms/aps发货通知单行id | String |  |  |  | Y |  |  |
| origSourceShipLineId | oms/aps退货来源行id（即当前的行是从那个发货行退货的） | String |  |  |  | N |  |  |
| schedShpQty | 计划发货数量 | Double |  |  |  | N |  |  |
| planShipDate | 发货日期 | Date |  |  |  | N |  |  |
| arrivalDate | 到货日期 | Date |  |  |  | N |  |  |
| subinventoryCode | 仓库代码 | String |  |  |  | N |  |  |
| locatorCode | 货位代码 | String |  |  |  | N |  |  |
| factoryCode | 工厂编码 | String |  |  |  | N |  |  |
| recCusCode | 收货客户 | String |  |  |  | N |  |  |
|  |
| consigneeAddress | 收货人地址 | String |  |  |  | N |  |  |
|  |
|  |
|  |
|  |
|  |
|  |
|  |
| consigneeProvince | 收货人：省 | String |  |  |  | N |  |  |
| consigneeCity | 收货人：市 | String |  |  |  | N |  |  |
| consigneeState | 收货人：区 | String |  |  |  | N |  |  |
| consigneeName | 收货人名称 | String |  |  |  | N |  |  |
| consigneePhone | 联系电话 | String |  |  |  | N |  |  |
| logisticsCode | 发货方式 | String |  |  |  | N |  |  |
| logisticsRemarks | 物流备注 | String |  |  |  | N |  |  |
| facRemarks | 工厂备注 | String |  |  |  | N |  |  |
| finalOrganization_id | 接收库存组织ID | String |  |  |  | N |  |  |
| finalSubinvCode | 接收子库 | String |  |  |  | N |  |  |
|  |
| finalLocatorCode | 接收货位 | String |  |  |  | N |  |  |
|  |
| finalFactoryId | 接收工厂ID | String |  |  |  | N |  |  |
|  |
| exportType | 出口类型(10一般贸易/20进料加工) | String |  |  |  | N |  |  |
| isMatchingFlag | 整机配套标识 | String |  |  |  | N |  |  |
| mcTaskNo | 配料任务号 | String |  |  |  | N |  |  |
| unitRbtAmount | 返利单价(=总返利金额/销售订单行数量) | Double |  |  |  | N |  |  |
|  |
| linesStatus | 行状态 | String |  |  |  | N |  |  |
| omsHeaderId | 销售订单头ID | String |  |  |  | N |  |  |
|  |
| omsLineId | 销售订单行ID | String |  |  |  | N |  |  |
|  |
| omsParentLineId | 销售订单父行ID | String |  |  |  | N |  |  |
|  |
| omsOrderNumber | 销售订单号 | String |  |  |  | N |  |  |
| omsOrderLineNumber | 销售订单行编码 | String |  |  |  | N |  |  |
| piLineNumber | PI行编码 | String |  |  |  | N |  |  |
| productCode | 产品编码 | String |  |  |  | N |  |  |
| isGiftFlag | 是否赠品 | String |  |  |  | N |  |  |
|  |
|  |
| lotNumber | 生产批次 | String |  |  |  | N |  |  |
| price | 单价 | Double |  |  |  | N |  |  |
| amount | 金额 | Double |  |  |  | N |  |  |
| includeFreightFlag | 是否含运费 | String |  |  |  | N |  |  |
| rbtAmount | 返利分配金额 | String |  |  |  | N |  |  |
| taxCode | 税项 | String |  |  |  | N |  |  |
| returnReason | 退货原因 | String |  |  |  | N |  |  |
| finalCusCode | 终端客户 | String |  |  |  | N |  |  |
|  |
| cusPoNo | 客户PO号 | String |  |  |  | N |  |  |
| cusModel | 建议增加客户机型，部件业务字段，非必填 | String |  |  |  | N |  |  |
| cusItemCode | 建议增加客户批号，部件业务字段，非必填 | String |  |  |  | N |  |  |
| finalItemCode | 客户物料编码 | String |  |  |  | N |  |  |
| finalItemId | 客户物料编码id | String |  |  |  | N |  |  |
| exportEntrustmentLetter | 出口委托函 | String |  |  |  | N |  |  |
| remark | 行备注 | String |  |  |  | N |  |  |
|  |
| lastShipDate | 建议增加尾数最晚出齐时间，部件业务字段，非必填 | String |  |  |  | N |  |  |
| dlvyFinalUser | 建议增加出库明细接收人，部件业务字段，非必填 | String |  |  |  | N |  |  |
| overdueReason | 建议增加超期原因，部件业务字段，非必填 | String |  |  |  | N |  |  |
| airTransReason | 建议增加空运原因，部件业务字段，非必填 | String |  |  |  | N |  |  |
| asnBillNo | 建议增加客户ASN单号，部件业务字段，非必填 | String |  |  |  | N |  |  |
| asnLineNo | 建议增加客户ASN行号，部件业务字段，非必填 | String |  |  |  | N |  |  |
| isMergeBox | 建议增加是否可合装一箱，部件业务字段，非必填 | String |  |  |  | N |  |  |
| lastShipDate | 建议增加尾数最晚出齐时间，部件业务字段，非必填 | String |  |  |  | N |  |  |
| returnType | 建议增加退货类型 | String |  |  |  | N |  |  |
| returnReason | 建议增加退货原因 | String |  |  |  | N |  |  |
| capitalHandleMethod | 建议增加资金处理方式 | String |  |  |  | N |  |  |
| isLogistic | 建议增加是否推国内物流 | String |  |  |  | N |  |  |
| refShippingNum | 关联单据编号(退货的来源发货单) | String |  |  |  | N |  |  |
| buCode | 事业部编码 | String |  |  |  | N |  |  |
| deptCode | 部门编码 | String |  |  |  | N |  |  |
| contractNum | 合同号 | String |  |  |  | N |  |  |
| salesUser | 销售 | String |  |  |  | N |  |  |
| assistantUser | 销管 | String |  |  |  | N |  |  |
| approvedStatus | 审核状态 | String |  |  |  | N |  |  |

示例

[{"header":{"origSourceCode":"OMS"},"lineList":[{"origSourceLineId":"4599b4530c004bb9bbfe88ffcd97c0341","schedShpQty":50}]}]

## 返回数据

|  | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
| status | string | 非必须 |  | 状态码 |  |
| message | string | 非必须 |  | 提示 |  |
| data | Boolean | 非必须 |  | 结果 | 备注: 结果 |

