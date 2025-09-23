一、背景

研发调整方案：[https://kb.cvte.com/pages/viewpage.action?pageId=301409880](https://kb.cvte.com/pages/viewpage.action?pageId=301409880)scm调整内容：以前研发BT面、位号的获取是从ebs获取的，数据流cnpd-》ebs-〉scm；现在重构功能，数据流cplm-》scm

二、需求分析

1.SCM通过产品代码和产品全称，获取002对应的位号、BT面信息

2.SCM通过BOM获取，004、位号、BT面信息

3.根据1和2的映射关系，把BT面信息展示在投料单的004上

变更点：对应SCM来说，只是变更了BT面信息的取值来源

三、测试
