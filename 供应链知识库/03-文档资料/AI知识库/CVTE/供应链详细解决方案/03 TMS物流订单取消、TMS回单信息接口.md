
# TMS取消接口

## 1 交互方式

| 应用场景 | 上游发起取消后联动取消物流计划&物流订单 | 接口名称 | 取消订单 |
| --- | --- | --- | --- |
| 接口编码 | ALL16 | 数据格式 | json |
| 接口方向 | 上游系统-TMS |  |  |
| 请求方式 | POST |  |  |
| API URL | 测试：https://tmstest.cvte.com/order/v1/cancelOrder正式：https://tms.cvte.com/order/v1/cancelOrder |  |  |

## 2 接口参数

### 2.1 数据头[header]

| 字段名 | 字段描述 | 类型 | 长度 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
| sn | 时间戳 | string |  | Y |  |
| sourceSystem | 来源系统 | string |  |  |  |
| interfaceCode | 组织编码 | string |  | Y | GNZJ:国内整机GNBJ:国内部件JKZJ:进口整机JKBJ:进口整机CKZJ:出口整机CKBJ:出口整机 |
| messageBody | 请求内容 | Json Object |  | Y |  |

### 2.2 数据行[lineList]

| 字段名 | 字段描述 | 类型 | 长度 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
| fromSys | 来源系统 | string |  | N |  |
| relatedNumber1 | 相关单号1 | string |  | Y |  |
| relatedNumber2 | 相关单号2 | string |  | N |  |
| lineNo | 上游行号 | list |  | N | 上游行 ID |

# TMS回单信息调用SCM接口

fat:[https://itapi-test-portal.cvte.com/apisource/501/8334201/document](https://itapi-test-portal.cvte.com/apisource/501/8334201/document)保存或更新TMS订单物流单号状态[https://itapi-test-portal.cvte.com/apisource/501/8334101/document](https://itapi-test-portal.cvte.com/apisource/501/8334101/document)保存或更新TMS订单物流调度单信息sit:[https://itapi-sit-portal.cvte.com/apisource/101/2118601/document](https://itapi-sit-portal.cvte.com/apisource/101/2118601/document)保存或更新TMS订单物流单号状态[https://itapi-sit-portal.cvte.com/apisource/101/2118701/document](https://itapi-sit-portal.cvte.com/apisource/101/2118701/document)保存或更新TMS订单物流调度单信息uat:[https://itapi-uat-portal.cvte.com/apisource/1301/1572801/document](https://itapi-uat-portal.cvte.com/apisource/1301/1572801/document)保存或更新TMS订单物流单号状态[https://itapi-uat-portal.cvte.com/apisource/1301/1572901/document](https://itapi-uat-portal.cvte.com/apisource/1301/1572901/document)保存或更新TMS订单物流调度单信息

