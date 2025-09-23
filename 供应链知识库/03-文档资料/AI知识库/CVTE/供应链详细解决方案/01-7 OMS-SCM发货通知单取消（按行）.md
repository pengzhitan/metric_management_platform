
## 基本信息

接口名称：发货通知单明细行取消创 建 人：[odengzhenyong](https://ityapi.gz.cvte.cn/user/profile/549)状  态：未完成更新时间：2021-04-14 17:53:04接口路径：POST/api/shipping/[interface](https://invtest-api.gz.cvte.cn/c/api/shipping/interface/cancel)/cancelMock地址：[http://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/cancel](http://itgw-test.cvte.com/env-101/scm/scminv/cscm/api/shipping/interface/cancel)

## 请求参数

### Headers：

| 参数名称 | 参数值 | 是否必须 | 示例 | 备注 |
| --- | --- | --- | --- | --- |
| Content-Type | application/json | 是 |  |  |

### Body:

| 名称 | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
|  | string [] | 非必须 |  | 数组 | item 类型: string |
|  | String | 非必须 |  | oms/aps发货通知单行ID | 备注: 行id |

## 返回数据

| 名称 | 类型 | 是否必须 | 默认值 | 备注 | 其他信息 |
| --- | --- | --- | --- | --- | --- |
| status | string | 非必须 |  | 返回结果状态码 |  |
| message | string | 非必须 |  | 返回结果备注说明 |  |
| data | boolean | 非必须 |  | 执行结果 |

