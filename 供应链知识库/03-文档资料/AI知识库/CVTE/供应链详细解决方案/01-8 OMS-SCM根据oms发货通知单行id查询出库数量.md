
## 基本信息

接口名称：OMS-SCM根据oms发货行id查询出库数量创 建 人：[odengzhenyong](https://ityapi.gz.cvte.cn/user/profile/549)状  态：已完成更新时间：2021-04-15 17:12:50接口路径：[https://invtest-api.gz.cvte.cn/c/api/delivery/interface/queryDlvyQty](https://invtest-api.gz.cvte.cn/c/api/delivery/interface/queryDlvyQty)Mock地址：[https://invtest-api.gz.cvte.cn/c/api/delivery/interface/queryDlvyQty](https://ityapi.gz.cvte.cn/mock/290https://invtest-api.gz.cvte.cn/c/api/delivery/interface/queryDlvyQty)

## 请求参数

### Headers：

| 参数名称 | 参数值 | 是否必须 | 示例 | 备注 |
| --- | --- | --- | --- | --- |
| Content-Type | application/json | 是 |  |  |

### Body:

| 名称 | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
|  | string [] | 非必须 |  | 数据 | item 类型: string |
|  |  | 非必须 |  | aps/oms发货通知单行id | 备注: aps/oms发货通知单行id |

## 返回数据

| 名称 | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
| status | string | 非必须 |  | 状态码 |  |
| message | string | 非必须 |  | 提示 |  |
| data | object [] | 非必须 |  | 结果 | item 类型: object |
| shiplineid | string | 必须 |  | aps/oms发货通知单行id |  |
| actualqty | number | 必须 |  | 出库数量 |

## 备注

参数实列["28388f58456149799cacb20d0285c07d","2bbd8efa4de848c8a81a1bf01d2c2d2c"]

返回实列：{"status": "0","message": "success","data": [{"shiplineid": "28388f58456149799cacb20d0285c07d","actualqty": 4},{"shiplineid": "2bbd8efa4de848c8a81a1bf01d2c2d2c","actualqty": 0}]}

