
# 接口说明

| 接口名称  | SCM获取整机CKD配料清单接口 |
| --- | --- |
| 接口说明  | 获取整机CKD配料清单 |
| 数据源系统  |  |
| 请求方式  | 开发补充 GET |
| 传输协议 | 开发补充 HTTP |
| function | 开发补充 api/shipping/interface/query |
| URL | TEST环境：https://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/query开发补充 |
| UAT环境开发补充 |
| PROD环境开发补充 |

# 传入接口参数

|  | 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 默认值 | 必填 | 示例 | 备注 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 |  | 开始时间 | String |  | YYYY-MM-DD HH24:MI:SS |  | Y |  |  |
| 2 | lastUpdate | 结束时间（取最后更新时间） | String |  | YYYY-MM-DD HH24:MI:SS |  | Y |  |  |

# 返回值

|  | 参数名称 | 参数描述 | 类型 | 长度 | 精度 | 示例 | 备注 | 上游确认 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 |  | 配料任务号 | String |  |  |  |  |  |
| 2 |  | 销售订单号 | String |  |  |  |  |  |
| 3 |  | 审核状态 | String |  |  |  |  |  |
| 4 |  | 配料完成状态 | String |  |  |  |  |
| 7 |  | 齐套日期 | String |  |  |  |  |  |
| 8 |  | 客户 | String |  |  |  |  |  |
| 9 |  | 工厂 | date |  |  |  |  |  |
| 10 |  | 销管 | String |  |  |  |  |  |
| 11 |  | 物料编码 | String |  |  |  |  |  |
| 12 |  | 元器件分类 | String |  |  |  |  |  |
| 13 |  | 数量 | String |  |  |  |  |  |
| 14 |  | 最后更新时间 | String |  |  |  |  |  |

