SCM其他出入库创建：[https://ityapi.gz.cvte.cn/project/290/interface/api/13803](https://ityapi.gz.cvte.cn/project/290/interface/api/13803)

SCM其他出入库更新：[https://ityapi.gz.cvte.cn/project/290/interface/api/13821](https://ityapi.gz.cvte.cn/project/290/interface/api/13821)

CSBP其他出入库创建创建：

**接口说明**

| 接口名称  | CSBP.INV.其他出入库单据创建接口 |
| --- | --- |
| 接口说明  | 创建其他出入库单，包括并不限厂内调拨，跨厂调拨 |
| 数据源系统  | n/a |
| 数据目标系统 | EBS |
| 请求方式  | POST |
| 传输协议 | HTTP |
| function | inoutStockImport |
| URL | 测试环境：https://itapitest.cvte.com/csbp/inv/inoutstock/inoutStockImport |

importHdrJson说明

|   | CSBP参数名称  | 参数描述  | 类型  | 默认值  | 必填  | 示例  | 备注  | SCM参数  | SCM描述  | 备注  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | interfaceOrigSource | 来源系统 | String |  | Y |  | 可以不传，默认：CSBP | sourceSystem  | 来源系统，固定传：EBS  |   |
| 2 | interfaceOrigSourceId | 来源系统ID | String |  | Y | SRSD+流水码：如：SRSD123456 | 必须唯一 | sourceRefId  | 来源ID  |   |
| 3 | sourceBillNo | 来源单号 | String |  | N |  |  | sourceRef  | 来源单据号  |   |
| ~~4~~ | ~~sourceBillNo2~~ | ~~来源单号2~~ | ~~String~~ |  | ~~N~~ |  |  |   |   | ~~无~~  |
| 5 | interfaceAction | 导入类型 | String | INSERT | Y | INSERT或UPDATE | 声明数据操作是插入还是更新 |   |   | 插入：调用创建更新：调用更新  |
| 6 | ticketNo | 单据号 | String |  | N/Y |  | 创建：固定空，传入无效更新：必填 |   |   | 更新时传入单据编号  |
| 7 | organizationName | 库存组织 | String |  | Y | INV_SY |  | orgName/ebsOrganizationCode  | 业务实体名称(orgName或ebsOrganizationCode 任意传一个)  |   |
| ~~8~~ | ~~toOrganizationName~~ | ~~目标库存组织~~ | ~~String~~ |  | ~~N~~ |  |  |   |   | ~~跨组织 SCM不支持~~  |
| 9 | txnSourceTypeName | 事务处理来源类型 | String |  | Y | 库存 | 固定“库存” |   |   |   |
| 10 | transactionTypeName | 事务处理类型 | String |  | Y | 厂内调拨 |  | transactionTypeName  | 事务处理类名称  |   |
| 11 | customerNumber | 客户 | String |  | N |  |  | custAccountNumber  | EBS客户编码  |   |
| 12 | transferReasonName | 调拨原因 | String |  | N |  |  | transferReason  | 调拨原因【字典：INV_INOUTSTOCK_TRANSFER_REASON】  |   |
| 13 | shipToLocation | 客户地址 | String |  | N |  |  |   |   | 同收货人详细地址  |
| 14 | buName | 事业部 | String |  | Y | 商用显示事业部 |  | feeDeptOrgOidrequireDeptOrgOid  | 费用部门oid申请部门oid  | ？  |
| 15 | deptName | 部门 | String |  | Y | 整机-商用显示事业部 |  |   |   | 同上  |
| 16 | relatedTicketNo | 关联单据号 | String |  | N |  |  | relatedTicketNo  | 关联单据编号  |   |
| 17 | financeRemark | 财务备注 | String |  | N |  |  |   |   | 无  |
| 18 | shipInfo | 发运单号 | String |  | N |  |  | shipNumber  | 发运单号  |   |
| 19 | description | 备注 | String |  | N |  |  | remark  | 备注  |   |
| 20 | giftsSource | 赠品来源 | String |  | N |  |  | giftsSource  | 赠品来源  |   |
| 21 | reqEmployeeNum | 申请者 | String |  | Y | 张三 | 申请者中文名 | requireUser  | 申请人  |   |
| 22 | subinventory | 子库 | String |  | N |  |  | subCode  | 仓库  |   |
| 23 | locatorCode | 货位 | String |  | N |  |  |   |   | 无  |
| 24 | toSubinventory | 目标子库 | String |  | N |  |  | toSubCode  | 目的仓库  |   |
| 25 | toLocatorCode | 目标货位 | String |  | N |  |  |   |   | 无  |
| 26 | shippingAddress | 发运地址 | String |  | N |  |  |   |   | 同发货人详细地址  |
| 27 | shipDate | 发运日期 | String |  | N |  |  | shipDate  | 发货日期  |   |
| 30 | shipFromContact | 发货联系人 | String |  | N | 张三 |  | shipFromContact  | 发货联系人  |   |
| 31 | shipFromContactInfo | 发货人联系方式 | String |  | N | 138XXXXXXX |  | shipFromContactInfo  | 发货人联系方式  |   |
| 32 | shipFromProvinceDesc | 发货人-省 | String |  | N | 广东省 |  | shipFromProvinceName  | 发货人-省  |   |
| 33 | shipFromCityDesc | 发货人-市 | String |  | N | 广州市 |  | shipFromCityName  | 发货人-市  |   |
| 34 | shipFromDistrictDesc | 发货人-区 | String |  | N | 黄埔区 |  | shipFromDistrictName  | 发货人-区  |   |
| 35 | shipFromAddress | 发货人详细地址 | String |  | N | 兴瑞路2号XXXXXXX |  | shipFromAddress  | 发货人详细地址  |   |
| 36 | shipToContact | 收货联系人 | String |  | N | 李四 |  | shipToContact  | 收货联系人  |   |
| 37 | shipToContactInfo | 收货人联系方式 | String |  | N | 138XXXXXXX |  | shipToContactInfo  | 收货人联系方式  |   |
| 38 | shipToProvinceDesc | 收货人-省 | String |  | N | 广东省 |  | shipToProvinceName  | 收货人-省  |   |
| 39 | shipToCityDesc | 收货人-市 | String |  | N | 广州市 |  | shipToCityName  | 收货人-市  |   |
| 40 | shipToDistrictDesc | 收货人-区 | String |  | N | 白云区 |  | shipToDistrictName  | 收货人-区  |   |
| 41 | shipToAddress | 收货人详细地址 | String |  | N | 嘉禾望岗XXXXXXX |  | shipToAddress  | 收货人详细地址  |   |
| 42 | volumnSum | 总体积(m3) | String |  | N | 100 |  |   |   | 无  |
| 43 | weightSum | 总重量(KG) | String |  | N | 100 |  |   |   | 无  |
| 44 | boxQuantitySum | 总件数 | String |  | N | 10 |  |   |   | 无  |
| 45 | serviceProductDesc | 发货方式 | String |  | N | 专车 |  1. 专车 2. 客户自提 3. 工厂送货 4. 快递 5. 空运 6. 零担 | shipMethod  | 发货方式【字典：INV_INOUTSTOCK_DELIVERY_METHOD】  | 专车：55027客户自提：22030工厂送货：55028快递：19027空运：55029 零担：57027  |
| 46 | serviceProductDisp | 服务产品 | String |  | N | 嘉里自提 |  | serviceProduct  | 服务产品  | SCM是哪个字段？界面上没有看到  |
| 47 | paymentMethodDesc | 付款方式 | String |  | N | 月结 |  1. 月结 2. 到付 | paymentMethod  | 付款方式【字典：INV_INOUTSTOCK_PAYMENT_METHOD】  | 月结：MONTH_PAYMENT货到付款 ：ARRIVAL_PAYMENT  |
| 48 | logisticsVendorDesc | 承运商 | String |  | N |  |  | shipVendorName  | 承运商名称  |   |
| 49 | requireDate | 需求日期 | String |  | N | 2019-10-01 00:00:00 |  | receiveDate  | 需求到货日期  |   |
| 50 | bookFlag | 提交标识 | String |  | N |  | Y：提交，N：不提交 |   |   | 提交？ 调用审核？  |
| 51 | postFlag | 过账标识 | String |  | N |  | Y：过账，N：不过账 | postFlag  | 是否过账Y/N  |   |
| 52 | importLnJson | 导入参数行json串 | String |  | Y | (如下) |  |   |   |   |

importLnJson说明

|   | 参数名称  | 参数描述  | 类型  | 默认值  | 必填  | 示例  | 备注  | SCM参数  | SCM描述  | 备注  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | interfaceOrigSource | 来源系统 | String |  | Y |  | 可以不传，默认：CSBP | sourceSystem  | 来源系统，固定传：EBS  |   |
| 2 | interfaceOrigSourceId | 来源系统行ID | String |  | Y | SRSD+流水码：如：SRSD123456 | 必须唯一 | sourceRefId  | 来源ID  |   |
| 2.5 | interfaceAction | 导入类型 | String | INSERT | Y | INSERT或UPDATE | 声明数据操作是插入还是更新 |   |   | UPDATE调用更新接口  |
| 3 | ticketNo | 单据号 | String |  | N/Y |  | 同单据头的单据号，创建：固定空，传入无效更新：必填 |   |   | 同上  |
| 4 | lineNo | 行号 | String |  | Y | 1 |  | lineNo  | 行号  |   |
| 5 | itemNo | 物料编码 | String |  | Y | 004.047.0001476 |  | itemCode  | 物料编码  |   |
| 6 | transferReasonName | 调拨原因 | String |  | N |  |  |   |   | 无  |
| 7 | subinventory | 仓库 | String |  | Y | CY-03 |  | subCode  | 子库  |   |
| 8 | toSubinventory | 目的仓库 | String |  | N |  |  | toSubCode  | 目的子库  |   |
| 9 | locatorCode | 货位 | String |  | Y | CY-03.CY-SR. |  |   |   | 无  |
| 10 | toLocatorCode | 目的货位 | String |  | N |  |  |   |   | 无  |
| 11 | planQty | 计划数量 | String |  | Y | 5 |  | planQty  | 申请数量  |   |
| 12 | actualQty | 实际数量 | String |  | Y | 5 |  |   |   | 无  |
| 13 | vendorNumber | 供应商编码 | String |  | N |  |  | badVendorName  | 不良供应商名称  | 需转换为名称  |
| 14 | projectName | 工厂 | String |  | N |  |  |   |   | SCM仅有头工厂，无行工厂  |
| 15 | lotNumber | 批次 | String |  | N |  |  | lotNumber  |   | 批次  |
| 16 | comments | 备注 | String |  | N |  |  | remark  |   | 备注  |
| 17 | badReason | 不良原因 | String |  | N |  |  | badReason  |   | 不良原因  |
| 18 | rawMtlItemCode | 原始物料 | String |  | N |  |  |   |   | 无  |

importLnJson说明

|   | 参数名称  | 参数描述  | 类型  | 长度  | 精度  | 默认值  | 必填  | 示例  | 备注  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | interfaceOrigSource | 来源系统 | String |  |  |  | Y |  | 可以不传，默认：CSBP |
| 2 | interfaceOrigSourceId | 来源系统行ID | String |  |  |  | Y | SRSD+流水码：如：SRSD123456 | 必须唯一 |
| 2.5 | interfaceAction | 导入类型 | String |  |  | INSERT | Y | INSERT或UPDATE | 声明数据操作是插入还是更新 |
| 3 | ticketNo | 单据号 | String |  |  |  | N/Y |  | 同单据头的单据号，创建：固定空，传入无效更新：必填 |
| 4 | lineNo | 行号 | String |  |  |  | Y | 1 |  |
| 5 | itemNo | 物料编码 | String |  |  |  | Y | 004.047.0001476 |  |
| 6 | transferReasonName | 调拨原因 | String |  |  |  | N |  |  |
| 7 | subinventory | 仓库 | String |  |  |  | Y | CY-03 |  |
| 8 | toSubinventory | 目的仓库 | String |  |  |  | N |  |  |
| 9 | locatorCode | 货位 | String |  |  |  | Y | CY-03.CY-SR. |  |
| 10 | toLocatorCode | 目的货位 | String |  |  |  | N |  |  |
| 11 | planQty | 计划数量 | String |  |  |  | Y | 5 |  |
| 12 | actualQty | 实际数量 | String |  |  |  | Y | 5 |  |
| 13 | vendorNumber | 供应商编码 | String |  |  |  | N |  |  |
| 14 | projectName | 工厂 | String |  |  |  | N |  |  |
| 15 | lotNumber | 批次 | String |  |  |  | N |  |  |
| 16 | comments | 备注 | String |  |  |  | N |  |  |
| 17 | badReason | 不良原因 | String |  |  |  | N |  |  |
| 18 | rawMtlItemCode | 原始物料 | String |  |  |  | N |  |  |
| ~~20~~ | ~~userName~~ | ~~用户名~~ | ~~String~~ |  |  |  | ~~Y~~ | ~~ZHANGSAN~~ | ~~传入域账号，大写~~ |

# SCM其他出入库申请单

# 通知单

