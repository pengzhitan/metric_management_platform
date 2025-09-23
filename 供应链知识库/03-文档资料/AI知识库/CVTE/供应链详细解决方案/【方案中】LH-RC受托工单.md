
# 一、背景

此前已上线集团内公司委托RC加工，现在体外公司LH委托RC受托加工，需要支持此模式，明确LH-RC订单流、数据流；

# 二、场景分析

| LH工单类型 | LH生产事务类型 | ebs单据分类（工单类型）classCode | ebs工单类型loadType | 备注 |
| --- | --- | --- | --- | --- |
| 量产工单 | 标准生产 | 量产 | 标准工单 |  |
| 研发工单 | 标准生产 | 试产 | 标准工单 |  |
| CKD工单 | 标准生产 | - | 标准工单 | 此场景不委托给RC生产 |
| SKD工单 | 标准生产 | - | 标准工单 | 此场景不委托给RC生产 |
| 样品工单 | 标准生产 | 样品 | 标准工单 |  |
| 改版工单 | 返工生产 | 改版 | 非标工单 |  |

单据分类值集：

工单类型：

1标准工单

4非标工单

LH前装业务无散料业务，仅后装业务有散料业务，但后装不会委托给RC生产，所以RC受托加工不存在散件业务

LH工单数据结构：工单“小批次=1:1

# 三、待办：

1. LH的工单类型和RC的工单类型需要映射--艳春、清涛

2. 辅料需要展示在LH的组件清单，RC的投料=LH的工厂自供料--艳春、清涛

3. LH的工单是否要经过SCM–》EBS（张树彬、张泰生、陈艳春沟通决策2023-5-18）

| 方案 | 优势 | 劣势 | 方案决策 |
| --- | --- | --- | --- |
| 方案1：不生成SCM工单LH的苍穹ERP，或MES完工入库，直接调用EBS接口生成RC的工单 |  - 流程链路短，开发工作量小、复杂度低，后续运维工作量小 |  - SCM数据完整性会缺失RC受托加工的部分数据，但目前评估无影响 | 选择方案1 |
| 方案2：生成SCM工单LH苍穹ERP对接SCM生成RC工单，再同步EBS |  - SCM工单数据相对完整（实际集团内法人受托的工单也不在SCM） - 未来有类似的场景可能适用其他体外或外部客户 |  - SCM工单开立、更新跟上下游有联动，需要隔离RC受托的工单，开发会比较复杂，后续运维的链路也比较长 - SCM RC受托工单目前没有消费的场景 |  |

# 四、LH委托RC加工方案

1.非标工单如何触发RC销售出库？现状标准工单、非标工单，RC销售出库的订单行类型不一致

标准工单–-mes报工触发RC入库，自动触发RC销售出库

非标工单--线下对账处理

2.LH工单类型和EBS工单类型映射--完成，按第二点映射关系

3. 【LH工厂自供料- RC外购件】MES触发WMS RC生产领料触发，WMS调用ebs领退料接口–-清涛、攀龙

4.MES需要记录委托工单和受托工单的关系，给财务消费---清涛

字段：委托组织、SCM委托工单ID、委托工单号、委托生产批次、SCM委托小批次ID、委托小批次号、委托工单工厂编码、受托组织、EBS受托工单ID、受托工单号、受托生产批次、受托小批次号、受托工厂编码、受托加工类型

# 五、EBS接口

| 场景 | 接口 | 字段 | 调用方 |
| --- | --- | --- | --- |
| EBS领退料接口、字段 |  | / | wms |
| EBS的工单&投料创建、更新接口 | https://itapi-test-portal.cvte.com/apisource/501/10647301/document | https://ityapi.gz.cvte.cn/project/24/interface/api/38021 | mes |

ebs工单、投料接口

|   | 字段名称  |   | 必填/非必填  | 备注  | 字段名称  |   |
| 7-12已核对 | adjWipClassCode | string | Y | 与classCode保持一致 | 工单分类-调整 |  |
|  | allowExplosion | string | Y | 默认为Y | 允许展开BOM |  |
|  | approveStatus | string | Y | 生管已审核 PC_APPROVED新建 WAIT_FOR_PC默认：工厂已确认 FACTORY_APPROVED | 工单审核状态 |  |
|  | barcodeRequirements | string | N |  | 工厂条码要求 |  |
|  | bomRevision | string | Y | 字符串3位，左边用0填充，示例001 | BOM版本 |  |
|  | bomRevisionDate | string | Y | 默认当前时间 | BOM版本日期 | format: date-time |
|  | checkInStockFlag | string | N |  | 是否校验入库子库 |  |
|  | classCode | string | Y | 改版试产量产按照LH工单和EBS工单的映射关系 | 工单类型（单据分类） |  |
|  | coTypeCode | string | N |  | 更改批次状态 |  |
|  | custAccountsName | string | N |  | 客户名称 |  |
|  | entrustFactoryCode | string | Y | 默认：RCBJ- RCmes可配置表实现 | 受托工厂编码 |  |
|  | entrustOrgCode | string | N | RC | 受托组织编码 |  |
|  | entrustProcessType | string | Y | 合作公司受托加工逻辑：委托法人组织账号类型=外部，且公司体系类型=体外，受托法人组织属于内部组织==》客户主数据 | 受托加工类型 |  |
|  | firstInStockDate | string | N |  | 工单首次入库时间 |  |
|  | interfaceAction | string | Y | INSERT/UPDATE | 接口执行方式：INSERT=>创建;UPDATE=>更新 |  |
|  | isIndependent | string | N |  | 是否独立需求 |  |
|  | isNeedSoftware | string | N |  | 需要软件 |  |
|  | issuingStatus | string | Y | 工单创建默认：已发放 | 工单发放状态 |  |
|  | lhms | string | N |  | 老化模式 |  |
|  | lineList | object [] | N |  |  | item 类型: object |
|  | bu | string | N |  | 事业部 |  |
|  | custBillNumber | string | N |  | 客户单号 |  |
|  | custItemCode | string | N |  | 客户料号 |  |
|  | custLotNumber | string | N |  | 客户批号 |  |
|  | custModel | string | N |  | 客户机型 |  |
|  | dept | string | N |  | 部门 |  |
|  | detailList | object [] | N |  |  | item 类型: object |
|  | interfaceAction | string | Y | INSERT/UPDATE | 接口执行方式：INSERT=>创建;UPDATE=>更新 |  |
|  | isEnable | string | Y |  | 是否有效 |  |
|  | littleLotNum | string | Y | 批次同LH的批次号 | 小批次 |  |
|  | marketArea | string | N |  | 销售区域 |  |
|  | omEmployeeName | string | N |  | 订单内勤域账号 |  |
|  | omHeaderId | string | N |  | 销售订单ID |  |
|  | omHeaderNum | string | N |  | 销售订单号 |  |
|  | omLineId | string | N |  | 销售订单行ID |  |
|  | omLineNum | string | N |  | 销售订单行号 |  |
|  | omUserName | string | N |  | 订单内勤名称 |  |
|  | packageType | string | N |  | 包装方式 |  |
|  | planDocId | string | N |  | 计划单ID |  |
|  | planDocNum | string | N |  | 计划单号 |  |
|  | poDate | string | N |  | 下采购日期 | format: date-time |
|  | produceLossQuantity | string | N |  | 生产备损数-实际备损数量 |  |
|  | productName | string | N |  | 产品名称 |  |
|  | productionRemark | string | N |  | 生产备注 |  |
|  | quantity | number | Y | 同LH工单数量 | 数量 | format: double |
|  | recCusName | string | N |  | 下单客户 |  |
|  | salerUserName | string | N |  | 销售名称 |  |
|  | scheduledShippingDate | string | N |  | 计划发运日期 | format: date-time |
|  | shippingMarkTemplate | string | N |  | 唛头模板名称 |  |
|  | shippingMarkTemplateId | string | N |  | 唛头模板id |  |
|  | sourceCode | string | N |  | 源系统代码，追溯字段，默认=当前Node |  |
|  | sourceLineId | string | Y | 工单头ID | 源系统行ID，追溯字段，默认=本表ID |  |
|  | sourceReference | string | Y | 传LH工单号 | 源系统参考，显示在界面供用户看 |  |
|  | suggestLossQuantity | string | N |  | 建议备损数 |  |
|  | userName | string | Y | 默认：CVTE_接口用户 | 用户名 |  |
|  | loadType | number | Y | 1 标准工单 4 非标按照LH工单和EBS工单的映射关系 | 工单类型 | format: double |
|  | lotNumber | string | Y | 批次同LH的批次 | 批次号 |  |
|  | moMode | string | Y | 默认：BJ产品大类：002 BJ产品大类：001、016 ZJ苍穹工单提供 | 工单模式 |  |
|  | onlineDate | string | N |  | 上线时间 | format: date-time |
|  | orderArea | string | N |  | 订单区域 |  |
|  | organizationCode | string | Y | RC | 组织编码 | 2选1 |
|  | organizationName | string | Y | 广州视源睿创电子科技有限公司 | 组织名称 |
|  | pcbaNumber | string | N |  | PCB拼接板数 |  |
|  | planMode | string | N |  | 产品计划分类 |  |
|  | poDate | string | N |  | 下采购日期 |  |
|  | primaryItemCode | string | Y |  | 成品物料编码 |  |
|  | projectCode | string | Y | RCBJ-RC | 工厂编码 |  |
|  | routingRevision | string | N |  | 工艺路线版本 |  |
|  | routingRevisionDate | string | N |  | 工艺路线版本日期 | format: date-time |
|  | scheduledCompletionDate | string | N | 默认当前日期 | 完工日期 | format: date-time |
|  | scheduledShippingDate | string | N | 默认当前日期 | 计划发运日期 | format: date-time |
|  | scheduledStartDate | string | N | 默认当前日期 | 齐套日期 | format: date-time |
|  | softwareFlag | string | N |  | 是否上传软件 |  |
|  | softwareNumber | string | N |  | 软件编码 |  |
|  | sourceCode | string | N |  | 源系统代码，追溯字段，默认=当前Node |  |
|  | sourceDemandMax | string | N |  | 来源需求大类 |  |
|  | sourceDemandMin | string | N |  | 来源需求小类 |  |
|  | sourceLineId | string | Y | LH工单头ID | 源系统行ID，追溯字段，默认=本表ID |  |
|  | sourceOrderType | string | N | 销售订单计划单 | 来源单据类型 |  |
|  | sourceReference | string | Y | LH工单号 | 源系统参考，显示在界面供用户看 |  |
|  | sourceType | string | N | 更改单拆分计划单创建工单拆分更改单 | 工单来源类型 |  |
|  | startQuantity | number | Y |  | 工单数量 | format: double |
|  | statusType | string | Y | 15 关闭失败 4 完成 5 完成 - 不计费 11 导入工艺路线失败 9 导入清单失败 12 已关闭 3 已发放 7 已取消 13 待定 - 成批装入 16 待定计划 17 拟定 6 暂挂 1 未发放 14 等待关闭 10 等待装入工艺路线 8 等待装入清单工单创建、更新：3已发放工单取消：7已取消 | 状态编码 |  |
|  | userName | string | Y | 默认：CVTE_INTERFACE | 用户名 |  |
|  | wipSupplyType | number | N |  | 供应类型 | format: double |
|  | wroApprovedBy | string | N |  | 投料单审批人 |  |
|  | wroApprovedDate | string | N |  | 投料单审批时间 |  |
|  | xg | string | N |  | 锡膏 |  |
|  |  |  |  |  |  |  |
| 7-13新增 | designators | string | N |  | 位号 |  |
|  | firstUnitCompletionDate | string | N |  | 第一个装配件的完工日期 | format: date-time |
|  | firstUnitStartDate | string | N |  | 第一个装配件的起始日期 | format: date-time |
|  | interfaceAction | string | Y |  | 接口执行方式：INSERT=>创建;UPDATE=>更新 |  |
|  | inventoryItemCodeNew | string | Y |  | 改后物料编码 |  |
|  | inventoryItemIdNew | number | N |  | 改后物料ID | format: double |
|  | lastUnitCompletionDate | string | N |  | 最后一个装配件的完工日期 | format: date-time |
|  | lastUnitStartDate | string | N |  | 最后一个装配件的起始日期 | format: date-time |
|  | locatorCode | string | N |  | 货位编码 |  |
|  | locatorId | number | N |  | 批次号对应的货位ID | format: double |
|  | lotNumber | string | N |  | 批次号 |  |
|  | mrpNetFlag | string | N |  | 勾选MRP净值 |  |
|  | operationSeqNum | string | Y |  | 工序 |  |
|  | quantityPerAssembly | number | Y |  | 单位用量 | format: double |
|  | requiredQuantity | number | Y |  | 数量 | format: double |
|  | sourceCode | string | N |  | 源系统代码，追溯字段，默认=当前Node |  |
|  | sourceLineId | string | Y | LH工单头ID | 源系统行ID，追溯字段，默认=本表ID |  |
|  | sourceReference | string | Y | LH工单号 | 源系统参考，显示在界面供用户看 |  |
|  | userName | string | Y | CVTE_INTERFACE | 用户名 |  |

# 六、项目计划

| 项目节点 | 开始时间 | 完成时间 | 状态 |
| --- | --- | --- | --- |
| 需求评审 |  |  |  |
| 开发对接 |  |  |  |
| IT联调 |  |  |  |
| 上线 |  |  |  |

七、需要测试的场景

| LH工单 | RC工单 | RC投料 |
| --- | --- | --- |
| 工单数量增加 |  |  |
| 工单数量减少 |  |  |
| 工单取消 |  |  |
| 工单投料变更 |  |  |

