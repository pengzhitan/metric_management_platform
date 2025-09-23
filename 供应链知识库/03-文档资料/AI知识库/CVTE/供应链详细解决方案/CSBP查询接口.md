
# 接口说明

| 接口名称  | CSBP.INV.其他出入库单据查询接口 |
| --- | --- |
| 接口说明  | 提供其他出入库查询列表 |
| 数据源系统  | ERP(EBS) |
| 请求方式  | GET |
| 传输协议 | HTTP |
| function | inoutStock |
| URL | https://itapitest.cvte.com/csbp/inv/inoutstock/inoutStock?organizationId=86&lastUpdateDateFr=2019-01-01&lastUpdateDateTo=2019-01-03 |

# 接口参数

|  | 参数名称 | 参数描述 | 类型 | 精度 | 必填 | 示例 | 备注 | SCM参数  | SCM描述  | 备注  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | organizationId | 库存组织ID | String |  | N | 86 | 每次只能查询单个库存组织的数据 | ebsOrganizationCode  | 库存组织编码  | 需转换  |
| 2 | lastUpdateDateFr | 最后更新时间从 | String | YYYY-MM-DD HH24:MI:SS | N | 2019-01-01 | 查询大于等于lastUpdateDateFr的数据 | lastUpdateDate  | 最后更新时间  | SCM只有一个最后更新时间，需要跟泰生哥确认，是截止？还是起始？  |
| 3 | lastUpdateDateTo | 最后更新时间到 | String | YYYY-MM-DD HH24:MI:SS | N | 2019-01-31 | 查询小于等于lastUpdateDateTo的数据 |   |   |   |
| 4 | status | 状态编码 | String |  | N | BOOKED | BOOKED 已确认POSTED 已过账ENTER 录入CANCELLED 取消 | headerStatusList  | 状态(多个用逗号分隔)EBS--对应SCM状态BOOKED—APPROVEDPOSTED–APPROVEDENTER–NEWCANCELLED–CANCELLED  | EBS的已确认、已过账都对应SCM的已审核----待跟活乐确认 未审核的单据是什么状态？  |
| 5 | ticketNoList | 单据号 | String |  | N |  | 可以查询多个单号，以（英文）逗号隔开,如果单号为空，则库存组织ID、最后更新时间从、最后更新时间到必填 | ticketNoList  | 单据编号  | 单据编号(多个用逗号分隔)  |
| 6 | transactionTypeId | 单据类型ID | String |  | N |  |  | transactionTypeName  | 事务处理名称  | 需转换  |
| 7 | itemId | 物料ID | Long |  | N |  | 2020-10-12 新增 |   |   | 无，SCM接口配合调整  |
| 8 | batchNumber | 物料批号 | String |  | N |  | 2020-10-12 新增 可以查询多个单号，以（英文）逗号隔开,如果物料和批号为空，则库存组织ID、最后更新时间从、最后更新时间到必填 |   |   | 无，SCM接口配合调整  |

# 返回值

| ** 序号** | **参数名称** | **类型** | **参数描述** | **长度** | **精度** | **示例一（GC）** | **备注二（GCA）** | **备注** | SCM参数  | SCM描述  | 备注  |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | headerId | Long | 单据头ID |  |  | 650076 | 1455547 |  | sourceRefId  | 头来源ID  |   |
| 2 | ticketNo | String | 单据编号 |  |  | INVSR201705050092 | INVSR201907040009 |  | ticketNo  | 单据号  |   |
| 3 | status | String | 头状态编码 |  |  | POSTED | POSTED |  | headerStatus  | 头状态  |   |
| 4 | statusName | String | 头状态名称 |  |  | 已过账 | 已过账 |  | 无  |   | SCM无，接口增加头状态名称是否字典值，是否需要和EBS保持一致？  |
| 5 | transactionTypeId | Long | 类型ID |  |  | 67 | 107 |  | 无  |   | EBS需转换（根据下面的类型名称转换）  |
| 6 | transactionTypeName | String | 类型名称 |  |  | 跨厂调拨出库(项目转移) | 研发领用 |  | transactionTypeName  | 事务处理类型  |   |
| 7 | transactionActionName | String | —— |  |  | Subinventory transfer | Issue from stores |  | ？  |   |   |
| 8 | organizationId | Long | 库存组织ID |  |  | 514 | 514 |  | ebsOrgId  | EBS组织ID  |   |
| 9 | organizationCode | String | 库存组织编码 |  |  | SR | SR |  | ebsOrganizationCode  | EBS库存组织编码  |   |
| 10 | organizationName | String | 库存组织名称 |  |  | INV_SR | INV_SR |  | 无  |   | EBS需转换  |
| 11 | transactionSourceTypeId | Long | 来源类型ID |  |  | 13 | 13 |  | 无  |   | SCM需提供  |
| 12 | transactionSourceTypeName | String | 来源类型名称 |  |  | 公司间逻辑接收/退货 | 公司间逻辑接收/退货 |  | 无  |   | SCM需提供  |
| 13 | customerNumber | String | 客户编码 |  |  |  |  |  | custName  | EBS客户  | 需转换  |
| 14 | transferReasonCode | String | 调拨原因编码 |  |  | 13 |  |  |   |   | EBS按照调拨原因名称转换  |
| 15 | transferReasonName | String | 调拨原因名称 |  |  | 其他 |  |  | transferReasonName  | 调拨原因  |   |
| 16 | shipToLocation | String | 客户地址 |  |  |  |  |  | 无  |   |   |
| 17 | buCode | String | 事业部编码 |  |  | 33 | 51 |  |   |   | EBS需转换  |
| 18 | buName | String | 事业部名称 |  |  | 多媒体事业部 | 商用显示事业部 |  | feeDeptName  | 费用部门  | EBS需转换  |
| 19 | deptCode | String | 部门编码 |  |  | 330201 | 510600 |  |   | 费用部门  | EBS需转换  |
| 20 | deptName | String | 部门名称 |  |  | 视睿样机管理部 | 整机-商用显示事业部-研发中心 |  |   | 费用部门  | EBS需转换  |
| 21 | relatedTicketNo | String | 关联单号 |  |  |  |  |  | relatedTicketNo  | 关联单据编号  |   |
| 22 | financeRemark | String | 财务备注 |  |  |  |  |  | 无  |   |   |
| 23 | descriptionH | String | 头备注 |  |  | 王超SZSPO-201705050002 |  |  | remark  | 备注  | 头备注  |
| 24 | giftsSource | String | 赠品来源 |  |  |  |  |  | 无  |   |   |
| 25 | subinventoryH | String | 头子库 |  |  | GC-03 | GCA-03 |  | 无  |   | SCM需提供  |
| 26 | toSubinventoryH | String | 头目的子库 |  |  | GZYJ-07 |  |  | 无  |   | SCM需提供  |
| 27 | locatorIdH | Long | 头货位ID |  |  | 6111 | 13507 |  | 无  |   | SCM需提供  |
| 28 | locatorCodeH | String | 头货位编码 |  |  | GC-03.GC-SR. | GCA-03.GCA-SR. |  | 无  |   | SCM需提供  |
| 29 | toLocatorIdH | Long | 头目的货位ID |  |  | 6251 |  |  | 无  |   | SCM需提供  |
| 30 | toLocatorCodeH | String | 头目的货位编码 |  |  | GZYJ-07.GZYJ-SR. |  |  | 无  |   | SCM需提供  |
| 31 | vendorNumber | String | 供应商编码 |  |  |  |  |  | vendorName  | 供应商名称  | 需转换  |
| 32 | reqPersonId | Long | 单据申请人ID |  |  | 788 | 13505 |  | 无  |   | EBS根据申请人转换  |
| 33 | requestorName | String | 单据申请人名称 |  |  | 陈雪贞, | 梁玉兴, |  | requireUser  | 申请人  |   |
| 34 | requestorEmployeeNum | String | 单据申请人编码 |  |  | chenxuezhen | liangyuxing |  | 无  |   | EBS根据申请人转换  |
| 35 | creationNameH | String | 头创建人名称 |  |  | CHENXUEZHEN | LIANGYUXING |  | requireUser  | 申请人  |   |
| 36 | bookedBy | String | 确认人ID |  |  | 12746 | 2027 |  | 无  |   | SCM需提供最终审核人名称？EBS做转换？  |
| 37 | bookedDate | String | 确认时间 |  |  | 2017-5-5 11:50 | 2019-7-4 19:46 |  | 无  |   | SCM提供审核时间  |
| 38 | cancelledDate | String | 取消时间 |  |  |  |  |  | 无  |   | SCM提供取消时间  |
| 39 | requireDate | String | 需求到货日期 |  |  |  |  |  | 无  |   | SCM需提供  |
| 40 | shippingAddress | String | 收发货地址 |  |  | 棠东横岭三路博雅小学西100米 |  |  |   |   | 收货还是发货地址？？？  |
| 41 | shipInfo | String | 发运单号 |  |  | 无 | 无 |  | shipNumber  | 发运单号  |   |
| 42 | shipToContact | String | 收货信息 |  |  |  |  |  |   |   | SCM需提供 收货人联系信息？  |
| 43 | shipDate | String | 发货日期 |  |  | 2017-5-5 0:00 | 2019-7-4 19:14 |  | 无  |   | SCM需提供发货日期？  |
| 44 | customerSource | String | 客供来源 |  |  |  |  |  | 无  |   | SCM需提供客供来源，EBS确认对应关系  |
| 45 | lineId | Long | 行ID |  |  | 8678898 | 18877485 |  | 无  |   | SCM提供行ID  |
| 46 | lineNo | String | 行号 |  |  | 1 | 1 |  | lineNo  | 行号  |   |
| 47 | itemId | Long | 物料ID |  |  | 442128 | 529889 |  | 无  |   | EBS根据物料编码转换  |
| 48 | itemNumber | String | 物料编码 |  |  | 001.601.0000076 | 001.524.0000006 |  | itemCode  | 物料编码  |   |
| 49 | itemDesc | String | 物料描述 |  |  | C65MJ-GA6310A-M,<208077>,AUO,65,3840x2160,国内,MAXHUB,PC65MJ,兼容MT21;兼容SA05 | SDB-LW2360U,SDB-LW2360U-E,超短焦DLP投影机,SDB-LW2360U,ALPD激光光源,1280X800,3600lm,35000:1,16:10/16:9/4:3,0.233投射比,GF |  | itemDesc  | 物料描述  |   |
| 50 | subinventoryL | String | 行子库 |  |  | GC-03 | GCA-03 |  | subCode  | 子库  | EBS确认code和仓库代码是否需要转换  |
| 51 | toSubinventoryL | String | 行目的子库 |  |  | GZYJ-07 |  |  | toSubCode  | 目的子库  |   |
| 52 | locatorIdL | Long | 行货位ID |  |  | 6111 | 13507 |  | 无  |   | SCM需提供  |
| 53 | toLocatorIdL | Long | 行目的货位ID |  |  | 6251 |  |  | 无  |   | SCM需提供  |
| 54 | locatorCodeL | String | 行货位编码 |  |  | GC-03.GC-SR. | GCA-03.GCA-SR. |  | 无  |   | SCM需提供  |
| 55 | toLocatorCodeL | String | 行目的货位编码 |  |  | GZYJ-07.GZYJ-SR. |  |  | 无  |   | SCM需提供  |
| 56 | projectId | Long | 工厂ID |  |  | 50037 | 137034 |  | 无  |   | 根据SCM提供的工厂编码，EBS转换  |
| 57 | projectNumber | String | 工厂编码 |  |  | GC-SR | GCA-SR |  | 无  |   | SCM需提供  |
| 58 | projectName | String | 工厂名称 |  |  | GC高创 | GCA高创新厂 |  | 无  |   | 根据SCM提供的工厂编码，EBS转换  |
| 59 | toProjectId | Long | 目的工厂ID |  |  | 50040 |  |  | 无  |   | 根据SCM提供的目的工厂编码，EBS转换  |
| 60 | toProjectNumber | String | 目的工厂编码 |  |  | GZYJ-SR |  |  | 无  |   | SCM需提供  |
| 61 | toProjectName | String | 目的工厂名称 |  |  | GZYJ视睿样机 |  |  | 无  |   | 根据SCM提供的目的工厂编码，EBS转换  |
| 62 | lot | String | 批次 |  |  | SRCBUGC17030786001 |  | 对应物料批号 | lotNumber  | 批次  |   |
| 63 | planQty | Double | 数量 |  |  | 1 | 2 |  | planQty  | 申请数量  |   |
| 64 | badReason | String | 不良原因 |  |  |  |  |  | 无  |   | SCM需提供  |
| 65 | rawMtlItemId | Long | 原材料编码 |  |  |  |  |  | 无  |   | SCM需提供  |
| 66 | rawMtlItemCode | String | 原材料ID |  |  |  |  |  | 无  |   | EBS根据SCM提供的原材料编码转换  |
| 67 | actualQty | Double | 实际过账数量 |  |  | 1 | 2 |  | 无postQty  | 实际过账数量  |   |
| 68 | comments | String | 备注 |  |  | 打木箱，送货上楼 |  |  | remark  | 备注  | 行备注  |
| 69 | postedFlag | String | 是否过账 |  |  | Y | Y | 值集Y：N | 无  |   | SCM提供行是否已过账  |
| 70 | cancelledFlag | String | 是否取消 |  |  |  | N | 值集Y：N | 无  |   | SCM提供行是否已取消  |
| 71 | postedDate | String | 过账时间 |  |  | 2017-5-6 9:51 | 2019-7-4 19:47 |  | 无  |   | SCM需提供  |
| 72 | postedBy | String | 过账人ID |  |  | 12508 | 2027 |  | 无  |   | SCM需提供  |
| 73 | creationDate | String | 行创建时间 |  |  | 2017-5-5 11:48 | 2019-7-4 19:16 |  | 无  |   | SCM需提供  |
| 74 | lastUpdateDate | String | 最后更新时间 |  |  | 2017-5-6 9:51 | 2019-7-4 19:47 |  | lastUpdateDate  | 最后更新时间  | SCM需提供--头时间  |
| 75 | logisticsCode | String | 发货方式 |  |  | 顺丰陆运 | 顺丰陆运 |  | 无  |   | SCM需提供，EBS做转换  |
| 76 | origSysReference | String | 来源参考 |  |  | CRM | CRM | CRM单据都有物流信息 | sourceSystem  | 头来源系统  |   |
| 77 | origSysSourceId | String | 来源参考ID |  |  | 8a9592ab6c2e6d82016c475f5f3e7a4a | 8a9592ab6c2e6d82016c475f5f3e7a4a | 根据此字段关联MES数据接口里的物流信息ID | sourceRefId  | 头来源ID  |   |
| 78 | IsPrintTag | String | 是否打印标贴 |  |  | Y | N | Y/N |   |   | ？？  |
| 79 | transQaResult | String | 检验结果 |  |  |  |  |  | 无  |   | 检验结果？？  |
| 80 | needScanCode | String | 是否需发货扫码 |  |  | Y |  |  | 无  |   | ？？  |
| 81 | transferReasonCodeLine | String | 行调拨原因编码 |  |  | 13 |  |  | 无  |   | ？？  |
| 82 | transferReasonNameLine | String | 行调拨原因名称 |  |  | 其他 |  |  | 无  |   | ？？  |
| 83 | errorMessage | String | 错误原因 |  |  |  |  |  | 无  |   | ？？  |

返回示例：

