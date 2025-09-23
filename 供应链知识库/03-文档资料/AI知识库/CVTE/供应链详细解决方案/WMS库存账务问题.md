问题背景：目前WMS库存异常，在发货过账中，占比很大，仅拉出此报错，做数据原因的分析

过账报错单据如下：

报错时间：2023年30日，总计30条

| 发货单号 | 错误消息 | 原因 | 处理方式 | 处理进度 |
| --- | --- | --- | --- | --- |
| WMSSEND-CF-HFY-20230322000019 | Error when submit MMT [LINE]=>广州视琨/004.002.0000200/CF-01：事务处理处理器错误不允许负余量groupId[3685912] |  |  |  |
| WMSHEG-SK-CLTL-202303250770 | Error when submit MMT [LINE]=>广州视琨/004.002.0000971/HEG-06：事务处理处理器错误不允许负余量groupId[3685917] |  |  |  |
| WMSAIT-HFY-CLTL-202301150005 | Error when submit MMT [LINE]=>合肥视研/004.007.0052636/AIT-05：事务处理处理器错误不允许负余量groupId[3685920] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000210 | Error when submit MMT [LINE]=>广州视琨/004.003.0000518/SYKJ-05：事务处理处理器错误不允许负余量groupId[3685945] |  |  |  |
| WMSSEND-CF-HFY-20230322000028 | Error when submit MMT [LINE]=>广州视琨/004.002.0000108/CF-01：事务处理处理器错误不允许负余量groupId[3685952] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000221 | Error when submit MMT [LINE]=>广州视琨/004.003.0000755/SYKJ-05：事务处理处理器错误不允许负余量groupId[3685961] |  |  |  |
| WMSSEND-HEG-SK-1216-20230329000052 | Error when submit MMT [LINE]=>广州视琨/004.004.0000110/HEG-01：事务处理处理器错误不允许负余量groupId[3685971] |  |  |  |
| WMSSEND-SYKJ-SK-20230323000222 | Error when submit MMT [LINE]=>广州视琨/004.005.0000597/SYKJ-05：事务处理处理器错误不允许负余量groupId[3685985] |  |  |  |
| WMSSEND-CF-HFY-20230306000010 | Error when submit MMT [LINE]=>广州视琨/004.002.0000620/CF-01：事务处理处理器错误不允许负余量groupId[3685993] |  |  |  |
| WMSSEND-SYKJ-SK-20230324000219 | Error when submit MMT [LINE]=>广州视琨/004.004.0002705/SYKJ-05：事务处理处理器错误不允许负余量groupId[3685995] |  |  |  |
| WMSSEND-SYKJ-SK-20230328000057 | Error when submit MMT [LINE]=>广州视琨/004.003.0000671/SYKJ-05：事务处理处理器错误不允许负余量groupId[3685996] |  |  |  |
| WMSSEND-HEG-SK-1216-20230330000022 | Error when submit MMT [LINE]=>广州视琨/004.007.0000452/HEG-01：事务处理处理器错误不允许负余量groupId[3685999] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000133 | Error when submit MMT [LINE]=>广州视琨/004.036.0054641/SYKJ-05：事务处理处理器错误不允许负余量groupId[3685998] |  |  |  |
| WMSSEND-CF-HFY-20230321000037 | Error when submit MMT [LINE]=>广州视琨/004.003.0000890/CF-01：事务处理处理器错误不允许负余量groupId[3686006] |  |  |  |
| WMSSEND-CF-HFY-20230227000001 | Error when submit MMT [LINE]=>广州视琨/004.003.0000557/CF-01：事务处理处理器错误不允许负余量groupId[3686007] |  |  |  |
| WMSHEG-SK-CLTL-202303220185 | Error when submit MMT [LINE]=>广州视琨/004.002.0001174/HEG-06：事务处理处理器错误不允许负余量groupId[3686008] |  |  |  |
| WMSSEND-SYKJ-SK-20230324000217 | Error when submit MMT [LINE]=>广州视琨/004.005.0000661/SYKJ-05：事务处理处理器错误不允许负余量groupId[3686011] |  |  |  |
| WMSSEND-CF-HFY-20230326000036 | Error when submit MMT [LINE]=>广州视琨/004.002.0000101/CF-01：事务处理处理器错误不允许负余量groupId[3685933] |  |  |  |
| WMSHEG-SK-CLTL-202303220003 | Error when submit MMT [LINE]=>广州视琨/004.007.0000520/HEG-06：事务处理处理器错误不允许负余量groupId[3686012] |  |  |  |
| WMSSYKJ-SK-CLTL-202302280032 | Error when submit MMT [LINE]=>广州视琨/004.021.0000077/SYKJ-29：事务处理处理器错误不允许负余量groupId[3686014] |  |  |  |
| WMSSEND-CF-HFY-20230321000023 | Error when submit MMT [LINE]=>广州视琨/004.006.0000010/CF-01：事务处理处理器错误不允许负余量groupId[3686017] |  |  |  |
| WMSAIT-HFY-CNDB-202301290005 | Error when submit MMT [LINE]=>合肥视研/004.002.0000090/AIT-05：事务处理处理器错误不允许负余量groupId[3685924] |  |  |  |
| WMSAIT-HFY-CNDB-202301290005 | Error when submit MMT [LINE]=>合肥视研/004.002.0000090/AIT-05：事务处理处理器错误不允许负余量groupId[3685924] |  |  |  |
| WMSAIT-HFY-CNDB-202301290005 | Error when submit MMT [LINE]=>合肥视研/004.002.0000090/AIT-05：事务处理处理器错误不允许负余量groupId[3685924] |  |  |  |
| WMSAIT-HFY-CNDB-202301290005 | Error when submit MMT [LINE]=>合肥视研/004.002.0000090/AIT-05：事务处理处理器错误不允许负余量groupId[3685924] |  |  |  |
| WMSCF-SK-CLTL-202303240022 | Error when submit MMT [LINE]=>广州视琨/004.003.0000520/CF-05：事务处理处理器错误不允许负余量groupId[3685907] |  |  |  |
| WMSSEND-CF-HFY-20230326000011 | Error when submit MMT [LINE]=>合肥视研/004.062.0053057/CF-01：事务处理处理器错误不允许负余量groupId[3685935] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000161 | Error when submit MMT [LINE]=>广州视琨/004.010.0053465/SYKJ-05：事务处理处理器错误不允许负余量groupId[3686018] |  |  |  |
| WMSSEND-SYKJ-SK-20230319000167 | Error when submit MMT [LINE]=>广州视琨/004.036.0050059/SYKJ-05：事务处理处理器错误不允许负余量groupId[3686009] |  |  |  |

### 2023年3月31日

| 发货单号 | 错误消息 | 原因 | 处理方式 | 处理进度 |
| --- | --- | --- | --- | --- |
| WMSCF-HFY-CLTL-1985-202303300012 | Error when submit MMT [LINE]=>广州视琨/004.003.0002427/CF-05：事务处理处理器错误不允许负余量groupId[3741699] |  |  |  |
| WMSSEND-SYKJ-SK-20230323000222 | Error when submit MMT [LINE]=>广州视琨/004.005.0000597/SYKJ-05：事务处理处理器错误不允许负余量groupId[3741701] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000221 | Error when submit MMT [LINE]=>广州视琨/004.003.0000755/SYKJ-05：事务处理处理器错误不允许负余量groupId[3741707] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000133 | Error when submit MMT [LINE]=>广州视琨/004.036.0054641/SYKJ-05：事务处理处理器错误不允许负余量groupId[3741702] |  |  |  |
| WMSHEG-SK-CLTL-202303220003 | Error when submit MMT [LINE]=>广州视琨/004.007.0000520/HEG-06：事务处理处理器错误不允许负余量groupId[3741705] |  |  |  |
| WMSSEND-SA-SK-20230327000755 | Error when submit MMT [LINE]=>广州视琨/004.036.0002320/SA-01：事务处理处理器错误不允许负余量groupId[3741711] |  |  |  |
| WMSSEND-CF-HFY-20230326000036 | Error when submit MMT [LINE]=>广州视琨/004.002.0000101/CF-01：事务处理处理器错误不允许负余量groupId[3689992] |  |  |  |
| WMSAIT-HFY-CLTL-202301150005 | Error when submit MMT [LINE]=>合肥视研/004.007.0052636/AIT-05：事务处理处理器错误不允许负余量groupId[3689969] |  |  |  |
| WMSHEG-SK-CLTL-202303250770 | Error when submit MMT [LINE]=>广州视琨/004.002.0000971/HEG-06：事务处理处理器错误不允许负余量groupId[3689968] |  |  |  |
| WMSSEND-SYKJ-SK-20230330000021 | Error when submit MMT [LINE]=>广州视琨/004.002.0002353/SYKJ-05：事务处理处理器错误不允许负余量groupId[3689987] |  |  |  |
| WMSSEND-SYKJ-SK-20230324000217 | Error when submit MMT [LINE]=>广州视琨/004.005.0000661/SYKJ-05：事务处理处理器错误不允许负余量groupId[3689991] |  |  |  |
| WMSCF-SK-CLTL-202303240022 | Error when submit MMT [LINE]=>广州视琨/004.003.0000520/CF-05：事务处理处理器错误不允许负余量groupId[3689999] |  |  |  |
| WMSSEND-CF-HFY-20230306000010 | Error when submit MMT [LINE]=>广州视琨/004.002.0000620/CF-01：事务处理处理器错误不允许负余量groupId[3689982] |  |  |  |
| WMSSEND-SA-SK-20230319000314 | Error when submit MMT [LINE]=>广州视琨/004.016.0000859/SA-01：事务处理处理器错误不允许负余量groupId[3689971] |  |  |  |
| WMSSEND-CF-HFY-20230326000011 | Error when submit MMT [LINE]=>合肥视研/004.062.0053057/CF-01：事务处理处理器错误不允许负余量groupId[3690001] |  |  |  |
| WMSSYKJ-SK-CLTL-202302280032 | Error when submit MMT [LINE]=>广州视琨/004.021.0000077/SYKJ-29：事务处理处理器错误不允许负余量groupId[3689994] |  |  |  |
| WMSSEND-CF-HFY-20230321000023 | Error when submit MMT [LINE]=>广州视琨/004.006.0000010/CF-01：事务处理处理器错误不允许负余量groupId[3689995] |  |  |  |
| WMSSEND-SYKJ-SK-20230319000167 | Error when submit MMT [LINE]=>广州视琨/004.036.0050059/SYKJ-05：事务处理处理器错误不允许负余量groupId[3690003] |  |  |  |
| WMSAIT-HFY-CNDB-202301290005 | Error when submit MMT [LINE]=>合肥视研/004.002.0000090/AIT-05：事务处理处理器错误不允许负余量groupId[3689996] |  |  |  |
| WMSAIT-HFY-CNDB-202301290005 | Error when submit MMT [LINE]=>合肥视研/004.002.0000090/AIT-05：事务处理处理器错误不允许负余量groupId[3689996] |  |  |  |
| WMSAIT-HFY-CNDB-202301290005 | Error when submit MMT [LINE]=>合肥视研/004.002.0000090/AIT-05：事务处理处理器错误不允许负余量groupId[3689996] |  |  |  |
| WMSAIT-HFY-CNDB-202301290005 | Error when submit MMT [LINE]=>合肥视研/004.002.0000090/AIT-05：事务处理处理器错误不允许负余量groupId[3689996] |  |  |  |
| WMSSEND-HEG-SK-1216-20230331000138 | Error when submit MMT [LINE]=>广州视琨/004.002.0053803/HEG-01：事务处理处理器错误不允许负余量groupId[3731992] |  |  |  |
| WMSSEND-HEG-SK-1216-20230330000199 | Error when submit MMT [LINE]=>广州视琨/004.002.0002582/HEG-01：事务处理处理器错误不允许负余量groupId[3693309] |  |  |  |
| WMSSEND-SYKJ-SK-1213-20230331000026 | Error when submit MMT [LINE]=>广州视琨/004.004.0050333/SYKJ-05：事务处理处理器错误不允许负余量groupId[3735230] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000208 | Error when submit MMT [LINE]=>广州视琨/004.002.0000105/SYKJ-05：事务处理处理器错误不允许负余量groupId[3716953] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000156 | Error when submit MMT [LINE]=>广州视琨/004.003.0000091/SYKJ-05：事务处理处理器错误不允许负余量groupId[3716951] |  |  |  |
| WMSSEND-SYKJ-SK-20230329000156 | Error when submit MMT [LINE]=>广州视琨/004.002.0000558/SYKJ-05：事务处理处理器错误不允许负余量groupId[3717410] |  |  |  |
| WMSSA-SK-CLTL-1015-202303290227 | Error when submit MMT [LINE]=>广州视琨/004.007.0052644/SA-05：事务处理处理器错误不允许负余量groupId[3717965] |  |  |  |
| WMSSEND-CF-HFY-20230327000013 | Error when submit MMT [LINE]=>广州视琨/004.002.0000049/CF-01：事务处理处理器错误不允许负余量groupId[3738435] |  |  |  |
| WMSSEND-CF-HFY-20230312000001 | Error when submit MMT [LINE]=>广州视琨/004.002.0050412/CF-01：事务处理处理器错误不允许负余量groupId[3738241] |  |  |  |
| WMSSEND-SYKJ-SK-20230330000003 | Error when submit MMT [LINE]=>广州视琨/004.002.0000636/SYKJ-05：事务处理处理器错误不允许负余量groupId[3737792] |  |  |  |
| WMSSEND-CF-HFY-20230327000013 | Error when submit MMT [LINE]=>广州视琨/004.003.0000048/CF-01：事务处理处理器错误不允许负余量groupId[3738429] |  |  |  |
| WMSSEND-CF-HFY-20230327000013 | Error when submit MMT [LINE]=>广州视琨/004.002.0000202/CF-01：事务处理处理器错误不允许负余量groupId[3738433] |  |  |  |
| WMSSEND-CF-HFY-20230326000030 | Error when submit MMT [LINE]=>广州视琨/004.003.0000046/CF-01：事务处理处理器错误不允许负余量groupId[3738422] |  |  |  |
| WMSSEND-CF-HFY-20230327000013 | Error when submit MMT [LINE]=>广州视琨/004.002.0000166/CF-01：事务处理处理器错误不允许负余量groupId[3738434] |  |  |  |
| WMSSEND-CF-HFY-1985-20230330000045 | Error when submit MMT [LINE]=>广州视琨/004.002.0000090/CF-01：事务处理处理器错误不允许负余量groupId[3738506] |  |  |  |
| WMSSEND-CF-HFY-1985-20230330000045 | Error when submit MMT [LINE]=>广州视琨/004.003.0000054/CF-01：事务处理处理器错误不允许负余量groupId[3738507] |  |  |  |
| WMSSEND-CF-HFY-20230329000018 | Error when submit MMT [LINE]=>广州视琨/004.003.0000629/CF-01：事务处理处理器错误不允许负余量groupId[3738502] |  |  |  |

