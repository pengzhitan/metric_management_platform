
### 系统环境地址

| 系统 | fat | uat | prod |
| --- | --- | --- | --- |
| wip | https://wiptest.gz.cvte.cn | https://wipuat.gz.cvte.cn | https://wip.cvte.com |
| inv | https://invtest.gz.cvte.cn | https://invuat.gz.cvte.cn | https://inv.cvte.com |

### 1、配置项

**已经上线的功能**

| 模块 | 菜单 | 跳转页 | 外部系统 | 参考值配置 | 旧配置 | 新配置 | 处理人 | 处理时间 | 状态 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| WIP | 临时替代规则 | 详情页 | OA | https://wiptest.gz.cvte.cn/oa_redirect/sub_wip/%2Ftemporary%2Freplace/%2Flist%3FheaderId%3D?sysId=SCM-INV&modelId=invManagement&templateFormId=1600135928275&formInstanceId=05187bcc-b9a4-4a2e-b49e-eb7a3096bbaa&processId=1762235eb9068d045df256d418cabec8&flowTemplateId=1749ed4bc0c7499282b8410465f964ae | /pages/sub_wip/sub_wip_req_sub | /oa_redirect/sub_wip/%2Ftemporary%2Freplace/%2Flist%3FheaderId%3D |  |  |  |
|  | 配料任务 | 列表 | EBS | https://wiptest.gz.cvte.cn?m=sub_wip&r=/task/ckd&p=/list |  |  |  |  |  |
|  | 补料单 | 列表 | EBS | https://wiptest.gz.cvte.cn?m=sub_wip&r=/task/replenish/order&p=/list |  |  |  |  |  |
| INV | 其他出入库汇总 | 列表页 | OCS | https://invtest.gz.cvte.cn?m=inv_custsup&r=/inv/inout/manage&p=/list |  |  |  |  |  |
| 其他出入库汇总 | 详情页 | OA | https://wiptest.gz.cvte.cn/oa_redirect/inv_custsup/%2Finv%2Finout%2Fmanage/%2Flist%3FheaderId%3D?sysId=SCM-INV&modelId=invManagement&templateFormId=1600135928275&formInstanceId=2c2396576abc4f7d94ffb4f13b47c43e&processId=1762235eb9068d045df256d418cabec8&flowTemplateId=1749ed4bc0c7499282b8410465f964ae | /pages/inv_custsup/inv_custsup_inout_manage | /oa_redirect/inv_custsup/%2Finv%2Finout%2Fmanage/%2Flist%3FheaderId%3D |  |  |  |
| 报废申请申请 | 详情页 | OA | https://invtest.gz.cvte.cn/oa_redirect/inv_custsup/%2Finv%2Finout%2Fscrap/%2Flist%3FheaderId%3D?sysId=SCM-INV&modelId=invManagement&templateFormId=1600135928275&formInstanceId=cd2d25478207460ca64a5ac5b0535e69&processId=1762235eb9068d045df256d418cabec8&flowTemplateId=1749ed4bc0c7499282b8410465f964ae | /pages/inv_custsup/inv_custsup_inout_scrap | /oa_redirect/inv_custsup/%2Finv%2Finout%2Fscrap/%2Flist%3FheaderId%3D |  |  |  |
| 报废申请申请 | 列表页 | CPLM | https://invtest.gz.cvte.cn?m=inv_custsup&r=/inv/inout/scrap&p=/list |  |  |  |  |  |
| 报废申请申请 | 列表页 | CRM | https://invtest.gz.cvte.cn?m=inv_custsup&r=/inv/inout/scrap&p=/list |  |  |  |  |  |
| 工厂接收 | 列表页 | EBS | https://invtest.gz.cvte.cn?m=inv_custsup&r=/procurementReceiving&p=/list |  |  |  |  |  |
| 唛头与返工单 | 详情页 | OCS | https://wiptest.gz.cvte.cn/pages/home?m=sub_wip&r=/task/rework&p=/list?headerId={"sourceOrderId":"1059670", "sourceCode": "OCS", "type": "add"} |  |  |  |  | OCS代码分支：ltc_data_fix_20210515 |
| 历史数据 |  |  | OA | 修改OA已生成单据跳转至SCM的地址 |  |  |  |  |  |

**未上线的功能（LTC）**

| 模块 | 菜单 | 跳转页 | 外部系统 | 参考值配置 | 处理人 | 处理时间 | 状态 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WIP |  |  |  |  |  |  |  |
| 更改单 | 详情页 | OA | https://wiptest.gz.cvte.cn/oa_redirect/sub_wip/%2Fchange%2Fmodule%2Fbill/%2Flist%3FheaderId%3D?formInstanceId= {"wipCoHeaderSelDTO":{"coHeaderId":"c24c4aca95a249289148d5f1172beeac"}} |  |  |  |
| 更改单 | 详情页 | OMS,CPLM | https://wiptest.gz.cvte.cn?m=sub_wip&r=/change/module/bill&p=/list?headerId= {"wipCoHeaderSelDTO":{"requireUser":"aaa","ebsOrganizationCode":"SK"},"wipCoLinesSelDTO":[{"toItemCode":" 002.001.0006587 ","fromLotNumber":"CK-SKCBU2105008301"}],"wipCoItemDetailSelDTO":[{"fromLotNumber":"CK-SKCBU2105008301","itemCode":"004.040.0007240"}]} |  |  |  |

