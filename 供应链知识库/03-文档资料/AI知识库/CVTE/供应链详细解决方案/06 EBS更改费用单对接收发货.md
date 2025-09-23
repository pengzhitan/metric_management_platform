**来源：https://kb.cvte.com/pages/viewpage.action?pageId=339422152**

**部件更改单费用单计提时点创建SCM收发货通知单**

范围：SK组织下，且工厂为RCBJ-SK，且更改类型=【其他需求】的异常费用单

创建时间点：财务计提成功后，批量创建收发货（计提请求：XXGL:间接制造费用自动调整）

# 一、接口说明

| 接口名称  | 创建收发货通知单 |
| --- | --- |
| 接口说明  | 创建/更新收发货通知单【批量】 |
| 数据源系统  | SCM |
| 请求方式  | POST |
| 传输协议 | HTTP |
| function | /shipping/interface/import |
| URL | ~~ https://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/import~~https://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/import |
| 蜂巢地址 | https://itapi-test-portal.cvte.com/apisource/501/3873401/document |

## 二 接口关键字段梳理

### 2.1 表头

| 参数名称 | 参数描述 | 类型 | 必填 | 可更新 | 取值说明 | EBS入参  | 示例  |
| --- | --- | --- | --- | --- | --- | --- | --- |
| origSourceCode | 来源系统 | String | Y | N | 对应来源系统：标准工单：默认WIP非标工单：默认EBS | EBS  | EBS  |
| origSourceHeaderId | 来源头ID | String | Y | N | 发货通知单头ID | 更改需求单号对应的ID（费用单号ID）  | SKGG20 2211150240-02 对应的ID  |
| finalOrganizationId | 接单法人ID | String | Y |  | 对应组织为RC | RC的ID  |   |
| shipCusCode | 收货客户CUS_CODE | String | Y |  | 对应组织为委托组织，举例 RC>YCX,YCX为收货客户 | 当前组织的客户code  |   |
| billCusCode | 收单客户CUS_CODE，无特殊要求同shipCusCode | String | Y |  | 对应组织为委托组织，举例 RC>YCX,YCX为收单客户 | 当前组织的客户code  |   |
| finalCusCode | 终端客户CUS_CODE | String | N |  |  |   |   |
| shippingNum | 单据编号（收发货单号） | String | Y | N | 对应上游发货单行号 | 费用单行号  | SKGG202211150240-02  |
| billType | 单据类型(10正向,20逆向) | String | N | N | 10正向单据20根据行上的来源单据做反向单据默认为：10 | 10  | 10  |
| sourceType | 来源单据类型 | String | Y |  | SO | SO  | SO  |
| eoriFlag | 内外销标识 | String | Y |  | I/EI内销，E外销SCM内部自行转换：I外销，A内销SO/REQ.为空默认A内销 | /  | /  |
| currencyCode | 币种 | String | Y |  | 为空默认为CNY | /  | 计提单币种  |
| remarks | 头备注 | String | N |  |  | RC受托加工—部件更改单异常费用单  | RC受托加工—部件更改单异常费用单  |
| crtBillName | 创建人名称 | String | Y |  |  | 系统账号  | 计提单创建人名称  |
| crtBillUser | 创建人域账号 | String | Y |  |  | 系统账号  | 计提单创建人域账号  |
| crtBillTime | 创建时间 | String | Y |  |  | 创建时间  | 计提单立账日期  |
| transactionTypeId | 事务处理类型 | String | N | N | SO/REQ.10默认33（销售订单发放），20默认15(RMA接收) | 33（销售订单发放）  | 33  |
| transferReason | 调拨原因 | String | N |  | 不传 |   |   |
| shipVendorName | 承运商名称 | String | N |  | 不传 |   |   |
| feeDeptOid | 费用部门OID | String | N |  | 不传 |   |   |
| requireDeptOid | 申请部门OID | String | N |  | 不传 |   |   |
| tradeTerm | 贸易术语 | String | N |  | 不传 |   |   |
| isFinalFactorySame | 终端工厂是否一致 | String | N |  | 不传 |   |   |
| isAutoTransferIn | 是否自动创建跨厂调拨入/直接接收至目的仓 | String | N |  | 不传 |   |   |
| poSoType | po-so模式类型 | String | N |  | 不传 |   |   |
| source_sub_type | 来源单据子类型 | String | Y |  | 来源子类型（订单行类型需匹配）委托加工场景必填取值参考字典：STANDARD_MO–标准工单NONSTANDARD_MO--非标工单 | NONSTANDARD_MO  | NONSTANDARD_MO  |
|  |  |  |  |  |  |  |  |

### 2.2 表行

|  | 参数名称 | 参数描述 | 类型 | 必填 | 备注 | EBS入参 | 示例 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | invOrganizationId | 发货法人组织ID | String | Y | md_org_legal_rep_org.legal_rep_oid发货时，为库存发出的业务实体退货时，为库存接收的业务实体eg：  - 对于发货结算路径 SR->SZ->客户 - 发货时，当前字段传入SR - 退货到SZ，则当前字段传入SZ，结算路径：客户->SZ - 退货到SR，则当前字段传入SR，结算路径：客户->SZ→SR 全结算路径为：发货法人-->出口法人-->接单法人-->客户 | RC的HCMOID  |   |
| 2 | exportOrganizationId | 出口法人组织ID | String | N | 不填 | /  |   |
| 3 |  | ~~出口库存组织ID~~ |  | ~~N~~ | ~~不填~~ |  |  |
| 4 | finalOrganizationId | 接单法人组织ID | String | Y | md_org_legal_rep_org.legal_rep_oid发货时为接单法人组织ID退货时传入正向的接单法人组织即可这里还是RC | RC HCMOID  |   |
| 5 |  | 收单客户 |  |  | 这里默认是委托加工组织的收单客户全称举例：YCX委托RC加工，收单客户是YCX的客户主数据全称 | SK的客户主数据全称 |  |
| 6 |  | 收货客户 |  |  | 这里默认是委托加工组织的收货客户全称（一般和收单客户是一样的）举例：YCX委托RC加工，收单客户是YCX的客户主数据全称 | SK的客户主数据全称 |  |
| 7 | lineNo | 单据行号 | String | Y |  | 费用单行号  |   |
| 8 | origSourceLineId | 上游单据行id | String | Y | 追溯、编辑接口，取消接口 使用 | 费用单行ID  |   |
| 9 | origSourceShipHeaderId | 退货来源头id（当前行由哪个单退货的） | String | N | 退货时传入该id为发货通知头的origSourceHeaderId字段 | /  |   |
| 10 | origSourceShipLineId | 退货来源行id（当前行由哪个发货单退货的） | String | N | 退货时传入该id为发货通知行的origSourceLineId字段 | /  |   |
| 11 | schedShipQty | 计划发货数量 | Double | Y |  | 更改单数量  | p=1230:41  |
| 12 | planShipDate | 发货日期 | Date | N | 时间戳非必填，部件本身就是非必填，且对接物流才需要，线下物流不需要必填——李荣荣 | /  |   |
| 13 | arrivalDate | 到货日期 | Date | N | 时间戳非必填，整机一般不填写此字段——李荣荣 | /  |   |
| 14 | factoryCode | 工厂编码 | String | Y | RC的库存加工厂 | RC通过更改单号找工厂编码，如  | ~~SYRC-RC~~按查询的受托批次，取【受托工厂编码】p=1520:6  |
| 15 | subinventoryCode | 仓库代码 | String | Y | RC的库存子库 | 工厂编码对应EBS的24仓  | ~~SYRC-24~~取【受托工厂编码】的24仓  |
| 16 | ~~locatorCode ~~ | ~~货位代码~~ | ~~String~~ | ~~N~~  |  | /  |   |
| 17 | finalFactoryCode | 目的工厂编码 | String | N | 不填 | /  |   |
| 18 | finalSubinvCode | 目的子库 | String | N | 不填 | /  |   |
| 19 | ~~finalLocatorCode ~~ | ~~目的货位~~ | ~~String~~ | ~~N~~ |  | /  |   |
| 20 | receiveFactoryCode | 接收工厂 | String | N | 不填 | /  |   |
| 21 | receiveSubinvCode | 接收子库 | String | N | 不填 | /  |   |
| 22 | consigneeAddress | 收货人地址 | String | N | 默认委托组织的工厂地址举例RC>YCX，为YCX的工厂收货地址 | 委托组织的工厂地址RCBJ-SK的地址  |   |
| 23 | consigneeProvince | 收货人：省 | String | N |  | /  |   |
| 24 | consigneeCity | 收货人：市 | String | N |  | /  |   |
| 25 | consigneeDistrict | 收货人：区 | String | N |  | /  |   |
| 26 | consigneeName | 收货人名称 | String | N |  | /  |   |
| 27 | consigneePhone | 收货人：联系电话 | String | N |  | /  |   |
| 28 | consigneeEmail | 收货人：电子邮箱 | String | N |  | /  |   |
| 29 | consignorAddress | 发货人地址 | String | N | 受托加工工厂的省、市、区、地址、名称、电话举例RC>YCX，为RC的工厂发货地址 | RC法人的工厂地址SYRC-RC的地址  |   |
| 30 | consignorProvince | 发货人：省 | String | N |  | /  |   |
| 31 | consignorCity | 发货人：市 | String | N |  | /  |   |
| 32 | consignorDistrict | 发货人：区 | String | N |  | /  |   |
| 33 | consignorName | 发货人名称 | String | N |  | /  |   |
| 34 | consignorPhone | 发货人：联系电话 | String | N |  | /  |   |
| 35 | consignorEmail | 发货人：电子邮箱 | String | N |  | /  |   |
| 36 | logisticsCode | 发货方式 | String | N |  | /  |   |
| 37 | logisticsRemarks | 物流备注 | String | N |  | /  |   |
| 38 | facRemarks | 工厂备注 | String | N |  | /  |   |
| 39 | itemCode | 物料编码 | String | Y |  | 通过更改号查询物料编码  | 改后产品编码  |
| 40 | lotNumber | 生产批次 | String | N | 对应委托加工的生产批次 | 改后批次  |   |
| 41 | price | 含税单价 | Double | Y  | 标准工单：对应加工费报价单价非标工单：对应计提单价 | 更改单单价  | 更改单单价  |
| 42 | totalAmount | 总金额 | Double | Y  | 含税单价*计划发货数量 | 含税总金额  | 更改单费用  |
| 43 | rbtAmount | 返利总金额 | String | N | 无返利场景可不填 | /  |   |
| 44 | taxCode | 税项 | String | Y  | (ebs叫税码)必填，没有填空字符 | 销项  | 销项  |
| 45 | taxRate | 税率 | Double | Y |  | 13% | 13% |
| 46 | returnReason | 退货原因 | String | N | 退货通知单必填 | /  |   |
| 47 | cusPoNo | 客户PO号 | String | N | 不填 | /  |   |
| 48 | cusModel | 建议增加客户机型，部件业务字段，非必填 | String | N | 不填 | /  |   |
| 49 | cusLotNumber | 建议增加客户批号，部件业务字段，非必填 | String | N | 不填 | /  |   |
| 50 | finalItemCode | 客户物料编码 | String | Y | 和itemCode保持一致 | 和itemCode保持一致  | 改后产品编码  |
| 51 | remark | 行备注 | String | N | 不填 | 异常费备注（单据头备注）  |   |
| 52  | refShippingNum  | 关联单据编号(退货的来源发货单)  | String  | N  | SCM的单号SCM的单号= origSourceCode + shippingNum  | /  |   |
| 53 | buOid | 事业部编码 | String | N |  | ~~费用单头事业部HCMOID~~传默认事业部  | 传默认值：配置表带出  |
| 54 | deptOid | 部门编码 | String | N |  | ~~费用单头部门HCMOID~~传默认部门  |   |
| 55 | salesUser | 销售名称 | String | N  | 默认为admin | /  |   |
| 56 | assistantUser | 销管名称 | String | N  | 默认为admin | /  |   |
| 57 | approvedStatus | 上游单据审核状态 | String | N | 参考0310 发货通知单详细开发方案#0310%上游状态 | /  |   |
| 58 | isFree | 是否免费 | String | N | 默认为否 | /  |   |
| 59 | isOnlineDeclareCustoms | 是否线上报关 | String | N | 默认为否 | /  |   |
| 60 | isCorpExport | 是否接单方境外业务 | String | Y | 委托加工场景下为固定值： 0 | /  | 传：0  |
| 61 | businessType | 整部件标识 | String | N | 根据整机和部件场景取值 | /  |   |
| 62 | isSampleTransfer | 是否发样转销 | String | N | 默认为否 | /  |   |
| 63 | proCommandNum | 项目令号 | String | N | 不填 | /  |   |
| 64 | spProCommandNum | 专项项目令号 | String | N | 不填 | /  |   |
| 65  | tradeUse  | 内部交易用途  | String  | Y  | 购买方自用，取值T002  | T002  |   |
| 66 | origSourceParentLineId | 父行ID | String | N |  | / |  |
| 67  | soType  | 订单类型  | String  | Y  | 固定值，SALE  | SALE  |   |
| 68 | salesUserAccount | 销售域账号 | String | N |  | / |  |
| 69 | assistantUserAccount | 销管域账号 | String | N |  | / |  |
| 70 | supervisionMode | 监管方式 | String | NbizType | sourceType=SO且isOnlineDeclareCustoms！='Y'，必填，例如0110（一般贸易） | / |  |
| 71 | isLogistic | 是否推TMS | String | N | 值集 1/0，默认为0 | 0 |  |
| 72 | bizType | 订单目的 | String | Y | 固定值，BT001 | BT001 | 默认：BT001 |
| 73 | soDate | 接单日期 | String | Y | 标准工单：完工日期非标工单：提供计提的日期 | 提供计提的日期 | 默认：计提的立账日期 |

传参示例

返回示例

