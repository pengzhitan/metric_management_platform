
# 一 接口说明

| 接口编码 | ALL01 | 接口名称 | （整）部件订单下发 |
| --- | --- | --- | --- |
| 接口方向 | 上游系统→TMS | 数据格式 | json |
| 请求方式 | POST | path | /order/v1/pushOrder |
| API URL | 测试地址：/order/v1/pushOrder |

| 字段名 | 字段描述 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| sn | 时间戳 | string | Y |  |
| sourceSystem | 来源系统 | string | Y | WIP |
| interfaceCode | 接口编号 | string | Y | GNZJ:国内整机GNBJ:国内部件JKZJ:进口整机JKBJ:进口整机CKZJ:出口整机CKBJ:出口整机同EBS传输逻辑 |
| messageBody | 请求内容 | Json Object | Y |  |

| messageBody数据结构 |
| --- |
| 字段名 | 字段描述 | 类型 | 长度 | 必填 | SCM入参  | 说明 |
| fromSystem | 来源系统 | string |  | Y | SCM  | CRM/EBS/CSM/DMS/SRM/OCS |
| organizationCode | 平台组织 | string |  | Y | 默认GNZJSK、HFY、HK 传GZBJ  | GNZJ:国内整机GNBJ:国内部件JKZJ:进口整机JKBJ:进口整机CKZJ:出口整机CKBJ:出口整机同EBS传输逻辑 |
| invOrgCode | 库存组织 | string |  | N | 发货组织编码  |  |
| legalCode | 法人 | string |  | Y | 业务组织  | HCMOID 下单法人 |
| departmentCode | 事业部 | string |  | N | 申请事业部  | HCMOID 必填条件:部件进出口没有是事业部，非必填 |
| businessCode | 费用部门 | string |  | N | 费用产生事业部  | HCMOID-组织架构 |
| relatedNumber | 上游单号 | string |  | Y | 其他出库单号  | 必填的上游单号，唯一值 |
| creatorName | 制单人名称 | string |  | N | 制单人  |  |
| creatorAccount | 制单人域账号 | string |  | N | 制单人域账号  |  |
| deliveryWarehouseCode | 发货仓库 | string |  | Y | 行-子库编码  |  |
| locatorCode | 货位 | string |  | Y | 行-子库货位  |  |
| receivingCustomer | 收货客户 | string |  | N | 不传  |  |
| deliveryType | 发货计划类型 | string |  | N | 不传  | TMS 数据字典：OBOT：一大一尾 WO：整单发货 MB：整箱发货 BTH：有货就发 MAN：手动发货 不填写，默认手动发货。 |
| orderType | 订单类型 | string |  | Y | C02  | ConsignorSource |
| orderTime | 下单时间 | datetime |  | Y | 当前时间  | 日期格式: yyyy-MM-dd HH:mm:ss |
| requiredDepartureTime | 要求出发时间 | datetime |  | Y | 发货日期  | 日期格式: yyyy-MM-dd HH:mm:ss 必须早于当前下推时间 |
| requiredArrivalTime | 要求到达时间 | datetime |  | Y | 需求到货日期  | 日期格式:yyyy-MM-dd HH:mm:ss 必须晚于要求发货时间 |
| consignorSource | 发货人来源 | string |  | N | 不传  | EBS来源必填 |
| consignorCode | 发货人编码 | string |  | N | 不传  | TMS收发货方编码 发出单位: 工厂/经销商/终端客户/法人 |
| consignor | 发货人 | string |  | N | 同单据描述  | 如TMS未维护时，收发货人自动创建时使用 |
| consignorAddress | 发货人地址 | string |  | Y | 同单据描述  | 提货地址 |
| departureProvinceName | 发货地-省份 | string |  | N | 同单据描述  | 用于行政区域、出发地设置, 以省市区级别设置，以最小级别为准 |
| departureCityName | 发货地-城市 | string |  | N | 同单据描述  | 用于行政区域、出发地设置, 以省市区级别设置，以最小级别为准 |
| departureDistrictName | 发货地-区/县 | string |  | N | 同单据描述  | 用于行政区域、出发地设置, 以省市区级别设置，以最小级别为准 |
| consignorContactNumber | 发货人联系方式 | string |  | Y | 同单据描述  | 发货人联系电话 |
| consigneeSource | 收货人来源 | string |  | N | 不传  | EBS来源必填 |
| consigneeCode | 收货人编码 | string |  | N | 不传  | TMS收发货方编码 |
| consignee | 收货人 | string |  | N | 同单据描述  | 如TMS未维护时，收发货人自动创建时使用 |
| consigneeContactNumber | 收货人联系方式 | string |  | Y | 同单据描述  | 收货人联系电话 |
| consigneeAddress | 收货人地址 | string |  | Y | 同单据描述  | 收货地址 |
| arrivalProvinceName | 收货地-省份 | string |  | N | 同单据描述  | 上游实际传的是名称 用于行政区域、目的地设置, 以省市区级别设置，以最小级别为准 |
| arrivalCityName | 收货地-城市 | string |  | N | 同单据描述  | 上游实际传的是名称 用于行政区域、目的地设置, 以省市区级别设置，以最小级别为准 |
| arrivalDistrictName | 收货地-区/县 | string |  | N | 同单据描述  | 上游实际传的是名称 用于行政区域、目的地设置, 以省市区级别设置，以最小级别为准 |
| remarks | 备注 | string |  | N | 行备注  |  |
| paymentMode | 付款方式 | string |  | N | 付款方式  | C:现金, M:月结, D:货到付款 R：代付 若填写，则必须保证满足上面的字典值（保持兼容），否则报错 |
| serviceProduct | 服务产品 | string |  | N | 不传  | 若填写，则必须保证 TMS 存在此服务产品，否则报错 |
| transportMode | 运输方式 | string |  | N | 不传SCM发货方式字典值超过TMS运输方式  | A：空运、L：零担、F：专车、E：快递、S：拼车 若填写，则必须保证满足上面的字典值（保持兼容），否则报错 |
| originalLineId | 上游行Id | string |  | Y | 其他出入库行ID  |  |
| goodsCode | 货品编号 | string |  | Y | 物料编号  | 对应上游系统物料编号 |
| lotNumber | 批次号 | string |  | N | 批次号  |  |
| quantity | 计划发货数量 | integer |  | Y | 数量  | 必须大于 0 |
| ~~box~~GrossWeight | 整箱毛重 | double |  | N | 总重量  | 默认0 |
| volume | 体积 | double |  | N | 总体积  | 默认0 |
| cartonsQty | 件数 | integer |  | N | 总件数  | 默认空 |
| receivingWarehouseCode | 收货仓库编码 | string |  | N | 目的仓库  |  |
| allocationType | 调拨类型 | string |  | N |  | 默认：INV |

