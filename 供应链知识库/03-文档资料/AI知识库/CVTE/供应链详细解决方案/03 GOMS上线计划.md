
## 一 文档说明

用于梳理GOMS项目上线前前相关配置项

历史项目资料参考：

SCM发货涉及到需求方案参考：

参考历史开发项拆解任务参考：

## 二 上线功能Checklist

**特殊说明：**

- GOMS通过克隆SIT环境来做发布，正式环境的数据会在克隆完成后，做批量清空
- GOMS预计发布时间：周四（9月14日）上午，预计周四晚上清理完数据
- 研发和HCM发布时间：周三（9月13日）上午发布，主数据也在周三发布完成
- 项目总体时间节点参考：

| 功能 | 功能说明 | 涉及开发 | 相关链接 | 完成进度 | 发布时间 |
| --- | --- | --- | --- | --- | --- |
| 寄售相关 | 1 complete 1.寄售退货账务调整 2 complete 2.寄售退货对接OMS接口调整 3 complete 3.寄售异常卡控逻辑调整 | 曾巩锢 |  | 4 incomplete 已完成 |  |
| 翻译相关 | 5 complete 1.子系统翻译 6 complete 2.菜单翻译 7 complete 2.视图翻译（视图高级操作功能、各个模块的默认视图） 8 complete 3.字典翻译 9 complete 4.报错翻译 10 complete 5.按钮翻译 11 complete 6.SCM中英文切换功能 | 曾巩锢，詹楚江 | https://cvte.kdocs.cn/l/ckgJtPtCZ6z6 | 12 incomplete 已完成 |  |
| 对接外部系统 | 13 complete 1.GOMS链接跳转 14 complete 2.EBS链接跳转 15 complete 3.主数据相关翻译对接（物料基础信息、组织基础信息） | 詹楚江 |  | 16 incomplete 已完成 |  |
| **关联项目-辅料小数点调整**  | **业务对象数量支持小数点调整：** 66 incomplete 发货申请 67 incomplete 发货通知单 68 incomplete 出库单 69 incomplete 过账单  | 叶勤东，曾巩锢，詹楚江  |   |  83 incomplete 已完成  |   |
| **内部交易接口支持小数点调整：** 70 incomplete 创建SO 71 incomplete 创建PO 72 incomplete 创建ASN 73 incomplete 创建AR 74 incomplete 创建AP 75 incomplete SO发运 76 incomplete PO接收 77 incomplete RMA 接收 78 incomplete PO退货  | 叶勤东，曾巩锢  |   |  84 incomplete 已完成  |   |
| **外部接口和视图调整：** 79 incomplete 过账接口 80 incomplete 外部系统查询接口 81 incomplete 外部工厂查询接口 82 incomplete 工单领料转卖相关接口  | 叶勤东，曾巩锢  |   |  85 incomplete 已完成  |   |

## 三 上线基础配置

| 序号  | 配置 | 说明 | 跟进人 | 完成进度 | 预计完成时间 | 备注 |
| --- | --- | --- | --- | --- | --- | --- |
| 1  | EUR订单头类型 | EUR法人的订单头类型 | 李唐 | 17 complete 已完成 |  |  |
| 2  | 订单行类型 | EUR法人的订单行类型 | 李唐 | 18 complete 已完成 |  |  |
| 3  | 订单行类型映射 | EUR法人的订单行类型映射 | 李唐 | 19 complete 已完成 |  |  |
| 4  | 事务类型订单行类型 | EUR法人的事务类型订单行类型 | 李唐 | 20 complete 已完成 |  |  |
| 5  | SCM结算路径 | 结算路径 | 李唐 | 21 complete 已完成 |  |  |
| 6  | 内部交易邮箱配置 | 内部交易邮箱配置 | 李唐 | 22 complete 已完成 |  |  |
| 7  | 客户收单收货地址 | 客户收单收货地址 | 莫兰钦 | 23 complete 已完成 |  |  |
| 8  | 采购基础参数 | EUR采购基础参数 | 苏纳丽 | 24 complete 已完成 |  |  |
| 9  | 工厂仓库 | EUR工厂和仓库，工厂仓库相关翻译校准 | 黄活乐 | 25 incomplete 已完成 |  | 根据业务的需求进度进行灵活调整 |
| 10  | SCM英文视图权限配置 | SCM英文视图绑定角色 | 李唐 | 26 complete 已完成 |  |  |
| 11  | SCM英文模块和按钮配置 | SCM英文模块功能绑定角色 | 李唐 | 27 complete 已完成 |  |  |
| 12  | EUR的在途仓自动接收配置 | EUR-在途仓自动接收 | 李唐 | 28 complete 已完成 |  |  |
| 13  | EBS的职责 | EUR法人的基础职责 | 刘金鑫 | 29 complete 已完成 |  |  |
| 14  | EBS的功能菜单快链到SCM | EUR法人职责功能模块配置的菜单 | 黄活乐，詹楚江 | 30 incomplete 已完成 |  |  |
| 15  | EBS结算路径配置 | EBS下EUR法人的来料接收结算路径配置 | 黄活乐 | 65 incomplete 已完成 |  |  |

## 四  上线初始化权限清单

| 序号  | 系统 | 功能 | 账号 | 中文账号 | 法人组织 | 绑定的角色 | 跟进人 | 是否已配置 | 预计完成时间 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1  | SCM | 寄售仓配置 | wanghongyi | 王虹谊 | MUS | 关务_海外 | 李唐 | 31 complete 已配置 |  |
| 2  | SN绑定关系 | chenyinghao | 陈颖灏 | MUS | 关务_海外 | 李唐 | 32 complete 已配置 |  |
| 3  | SN放行 | chenyinghao | 陈颖灏 | MUS | 关务_海外 | 李唐 | 33 complete 已配置 |  |
| 4  | yerongyin | 叶荣茵 | MUS | 关务_海外 | 李唐 | 34 complete 已配置 |  |
| 5  | 放行记录查看 | chenyinghao | 陈颖灏 | MUS | 关务_海外 | 李唐 | 35 complete 已配置 |  |
| 6  | yerongyin | 叶荣茵 | MUS | 关务_海外 | 李唐 | 36 complete 已配置 |  |
| 7  | wanghongyi | 王虹谊 | MUS | 关务_海外 | 李唐 | 37 complete 已配置 |  |
| 8  | 销售出库-查看（英文） | wanghongyi | 王虹谊 | MUS | 财务BP | 李雪怡 | 38 complete 已配置 |  |
| 9  | liujing12390 | 刘靖 | IND | 财务BP | 李雪怡 | 39 complete 已配置 |  |
| 10  | wangyanfei | 王燕飞 | EUR | 财务BP | 李雪怡 | 40 complete 已配置 |  |
| 11  | 销售退货-查看（英文） | wanghongyi | 王虹谊 | MUS | 财务BP | 李雪怡 | 41 complete 已配置 |  |
| 12  | liujing12390 | 刘靖 | IND | 财务BP | 李雪怡 | 42 complete 已配置 |  |
| 13  | wangyanfei | 王燕飞 | EUR | 财务BP | 李雪怡 | 43 complete 已配置 |  |
| 14  | 可用量查看（英文） | xupeixuan | 徐佩宣 | MUS、EUR | 整机销管 | 李雪怡 | 44 complete 已配置 |  |
| 15  | fengmin | 冯敏 | MUS | 整机销管 | 李雪怡 | 45 complete 已配置 |  |
| 16  | zhanglianxiao | 张莲晓 | EUR | 整机销管 | 李雪怡 | 46 complete 已配置 |  |
| 17  | caoying | 曹莹 | MUS、EUR、IND | 整机销管 | 李雪怡 | 47 complete 已配置 |  |
| 18  | 销售出库-过账（英文） | MUS-INV001 | MUS-INV001 | MUS | 工厂仓库 | 李雪怡 | 48 complete 已配置 |  |
| 19  | IND-INV001 | IND-INV001 | IND | 工厂仓库 | 李雪怡 | 49 complete 已配置 |  |
| 20  | EUR-INV001 | EUR-INV001 | EUR | 工厂仓库 | 李雪怡 | 50 complete 已配置 |  |
| 21  | chenyinghao | 陈颖灏 | MUS、EUR、IND | 关务_海外 | 李雪怡 | 51 complete 已配置 |  |
| 22  | 销售出退货-过账（英文） | MUS-INV001 | MUS-INV001 | MUS | 工厂仓库 | 李雪怡 | 52 complete 已配置 |  |
| 23  | IND-INV001 | IND-INV001 | IND | 工厂仓库 | 李雪怡 | 53 complete 已配置 |  |
| 24  | EUR-INV001 | EUR-INV001 | EUR | 工厂仓库 | 李雪怡 | 54 complete 已配置 |  |
| 25  | chenyinghao | 陈颖灏 | MUS、EUR、IND | 关务_海外 | 李雪怡 | 55 complete 已配置 |  |
| 26  | EBS | 来料接收 | MUS-INV001 | MUS-INV001 | MUS | 工厂仓库 | 刘金鑫 | 56 complete 已配置 |  |
| 27  | IND-INV001 | IND-INV001 | IND | 工厂仓库 | 刘金鑫 | 57 complete 已配置 |  |
| 28  | EUR-INV001 | EUR-INV001 | EUR | 工厂仓库 | 刘金鑫 | 58 complete 已配置 |  |
| 29  | 采购入库 | MUS-INV001 | MUS-INV001 | MUS | 工厂仓库 | 刘金鑫 | 59 complete 已配置 |  |
| 30  | IND-INV001 | IND-INV001 | IND | 工厂仓库 | 刘金鑫 | 60 complete 已配置 |  |
| 31  | EUR-INV001 | EUR-INV001 | EUR | 工厂仓库 | 刘金鑫 | 61 complete 已配置 |  |
| 32  | 销售出库-OMS | MUS-INV001 | MUS-INV001 | MUS | 工厂仓库 | 刘金鑫 | 62 complete 已配置 |  |
| 33  | IND-INV001 | IND-INV001 | IND | 工厂仓库 | 刘金鑫 | 63 complete 已配置 |  |
| 34  | EUR-INV001 | EUR-INV001 | EUR | 工厂仓库 | 刘金鑫 | 64 complete 已配置 |  |

## 五  EBS相关链接调整

链接跳转梳理如下：

| EBS功能 | EBS参考截图 | 对应SCM的功能截图 |
| --- | --- | --- |
| 收发货通知单-SCM |  |  |
| 其他出入库申请-SCM暂未做国际化 |  |  |
| 发货通知单-OMS |  |  |
| 收货通知单-SCM |  |  |

