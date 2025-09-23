
## 一 接口说明

| 接口名称  |  ### 过账发货通知单 |
| --- | --- |
| 接口说明  | 用来自动过账发货通知单，即上游系统基于发货通知单在本系统提供过账，过账时调用SCM系统，SCM自动生成出库单，自动过账，形成账务流SCM自动生成的出库单数量和发货通知单的过账数量保持一致**触发节点****TMS：**  1. 只有物流仓的发运时推SCM过账（推送发货仓库为物流仓的出库数据），工厂仓发货的是SCM手工过账；TMS手工单不管是否物流仓都不会推送SCM 2. 物流仓/经销商仓回传部分入库数据之后，且是入库数据，才会触发SCM过账入库 其他：  1. 在发运后TMS通知EBS创建销售出库单并且过账（销售出库） 2. 在发运后TMS通知EBS其他出库单以及调拨出库单过账（其他出库/调拨） **MES：**MES扫描明细，提交过账后，触发SCM过账 |
| 数据源系统  | SCM |
| 请求方式  | 开发补充 GET |
| 传输协议 | 开发补充 HTTP |
| function | 开发补充 |
| URL | TEST环境： |
| UAT环境开发补充 |
| PROD环境开发补充 |

传递主要接口字段：

|  | TMS参数名称 | TMS参数描述 | TMS必填 | 类型 | 长度 | 精度 | 默认值 | MES参数名称 | MES | MES参数描述 | 示例 | TMS备注 | MES备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | sourceDocCode  | 来源系统代码  | N  | String  |   |   |   | ——  | N  |   | OMS  | 必填，TMS上游来源系统代码，OMS  |   |
| 2 | sourceDocType  | 来源单据类型  | N  | String  |   |   |   | ——  | N  |   |   |   |   |
| 3 | sourceDocId | **来源单据ID** | Y | String |  |  |  | headerId | Y | 发货通知单头ID |  | 必填，TMS上游来源单据id，**发货通知单头ID** | 对应发货通知单头ID |
| 4 | sourceDocLineId | **来源单据行ID** | Y | String |  |  |  | lineId | Y | 发货通知单行ID |  | 必填, ，TMS上游来源单据行ID，如OMS单据行id，**发货通知单行ID** | 发货通知单行ID |
| 5 | postFlag | 过账标识 | Y | String |  |  |  | postFlag | Y | 自动过账标识 |  | Y/N | 自动过账标识 |
| 6 | transferFlag  | 调拨’标识  | Y  | String  |   |   |   | ——  |   |   |   | Y/N  |   |
| 7 | transferSubinv  | 调拨仓  | N  | String  |   |   |   | ——  |   |   |   | （调拨时必填)判断逻：”,目的仓时物料仓 ，取值=Y  |   |
| 8 | txnDate | 过账日期 | N | String |  |  |  | —— |  | 过账日期 |  | 日期格式:yyyy-MM-dd | **是否可传？** |
| 9 | txnQty | 过账数量 | N | String |  |  |  | schedShpQty | Y | 出库数量 |  |  | 出库数量 |
| 10 | origSourceCode  | 接口来源代码  | Y  | String  |   |   |   | Y  |   |   | TMS  | 必填，如TMS  |   |
| 11 | origSourceId | 接口来源ID | Y | String |  |  |  | Y |  |  |  | TMS单据唯一标识，**对应TMS发运单？** |  |

