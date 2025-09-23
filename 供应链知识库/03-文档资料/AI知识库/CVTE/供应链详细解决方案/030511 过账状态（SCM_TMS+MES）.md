
# 一 接口说明

| 接口名称  | 过账状态查询 |
| --- | --- |
| 接口说明  | **过账状态回传**SCM过账后，将过账的结果推送给TMS，调用TMS的接口MES是否需要？ |
| 数据源系统  | SCM |
| 请求方式  |  |
| 传输协议 |  |
| function |  |
| URL |  |

主要字段名称

| TMS字段名 | TMS字段描述 | 类型 | 长度 | 必填 | 说明 |
| --- | --- | --- | --- | --- | --- |
| relatedNumber1 | 上游单号1 | string |  | Y | **发货通知单号-头号？** |
| relatedNumber2 | 上游单号2 | string |  | N | **发货通知单号-行号？** |
| orderHeadLineId | 地址行ID | string |  | N | **发货通知单行ID？** |
| autorunFlag | 过账状态 | string |  | Y | EBS是否已完成过账 |

