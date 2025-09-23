——请验证：总条数、字段取值 是否跟旧数据一致

1.工厂

| 字段 | 说明 | 示例数据 | 备注 |
| --- | --- | --- | --- |
| id | 主键 | b350bdd9e35c48f995be1f68156a77e767034 |  |
| project_id | EBS工厂ID | 67034 |  |
| project_number | 工厂代码 | GZ-BJSY |  |
| project_name | 工厂名称 | 广州-北京视源 |  |
| org_id | EBS业务实体ID | 734 |  |
| org_code | EBS业务实体编码 | OU_BJS |  |
| org_name | EBS业务实体名称 | 北京视源 |  |
| organization_id | 库存组织ID | 735 |  |
| organization_code | 库存组织编码 | BJS |  |
| source_of_goods | 境内货源地 | 44139 | 工厂：CY-YCXoms有值，scm没有值 |
| vendor_code | 供应商代码 | 110325 | 少了这个字段 |
| vendor_name | 供应商 | 北京视源创新科技有限公司 |  |
| pc_manger | 生管负责人 | WANGJIMIN | OMS:LIXIANGLINSCM:lixianglin |
| address | 工厂地址 | 北京市市辖区大兴区北京市北京经济技术开发区科创十三街31号院二区15号楼101室 | 工厂：CY-YCXoms：广东省广州市黄埔区黄埔街道经济技术开发区东区北片果园一路2号，scm：广东省广州市黄埔区 经济技术开发区东区北片果园一路2号 |
| scm_factory_id | scm工厂ID | a67fb30dda864875be1175b6a0ebc9ba |  |
| scm_org_id | SCM库存组织ID | f99ed75e7ea14c73903c79f40f5c0843 |  |
| scm_org_name | SCM业务实体名称 | 广州视臻信息科技有限公司 |  |
| contacts | 工厂物料仓有效的联系人+称谓+手机号 | 吴乐女士15062675075, | 工厂：CY_YCXoms：程健先生15818859786,梁银林先生13533715483,scm：梁银林MR13533715483 |
| email_address | 联系信息 | 051@xs-ks.com;201@xs-ks.com | 工厂：CY_YCXoms：fang.huang@gz.coretronic.com;jw.jiang@gz.coretronic.com;HUI.ZHOU@gz.coretronic.com;liangxing.xie@gz.coretronic.com;dingding.dgz@gz.coretronic.com;lanzhen.liang@gz.coretronic.com;elaine.li@gz.coretronic.com;cherry.zhu@gz.coretronic.com;jingjing.li@gz.coretronic.com;Bruce.cai@gz.coretronic.com;taotao.zhang@gz.coretronic.com;kunhong.luo@gz.coretronic.com;xb.wen@gz.coretronic.com;rui.zhang@gz.coretronic.com;zhuoli.huang@gz.coretronic.com;cheng.xu@gz.coretronic.com;liangxing.xie@gz.coretronic.com;heng.jiang@gz.coretronic.com;jw.jiang@gz.coretronic.comscm：jian.cheng@gz.coretronic.com;lina.zhu@gz.coretronic.com |
| warehouse_type | 仓库类型（传TMS） | 01 |  |
| warehouse_type_name | 仓库类型名称 |  |  |
| sub_inventory_code | 子库编号 | XSGD-01 |  |
| location_id | 工厂地址ID | 306933 | 工厂：CY_YCXoms：221391scm：f43c24441b6f678de0536726150a34c0 |
| country_code | 国家编码 | 100 |  |
| country_name | 国家名称 | 中国 |  |
| province_code | 省份编码 | 10032 |  |
| province_name | 省份名称 | 江苏省 |  |
| city_code | 市编码 | 1003205 |  |
| city_name | 市名称 | 苏州市 |  |
| area_code | 区编码 | 100320583 |  |
| area_name | 区名称 | 昆山市 |  |
| street_code | 街道编码 | 100441900118 |  |
| street_name | 街道名称 | 大岭山镇 |  |

| create view INV.Inv_Factory_OMS_v asSELECT Ifi.Factory_Id id ,Ifi.Ebs_Factory_Id project_id ,Ifi.Factory_Code project_number ,Ifi.Factory_Name project_name ,Ifi.Ebs_Org_Id org_id ,'OU_' \|\| Soov.Ebs_Organization_Code org_code ,Soov.Abbr_Name org_name ,Ifi.Ebs_Organization_Id organization_id ,Soov.Ebs_Organization_Code organization_code ,Ili.Source_Goods source_of_goods ,Ifi.Vendor_Name ,Ifi.Pc_Auditor pc_manger ,Ili.Full_Address address ,Ifi.Factory_Id scm_factory_id ,Ifi.Org_Id scm_org_id ,Soov.Org_Name scm_org_name ,Coalesce(Ici.Contact_Person, '') \|\| Coalesce(Ici.Contact_Appellation, '') \|\| Coalesce(Ici.Mobile_Phone_Number, '') contacts ,Ici.Email email_address ,Ifi.Warehouse_Type warehouse_type ,((SELECT "name" FROM Scm.Dictionary_Item Di WHERE Di.Is_Deleted = '0' AND Di.Is_Enabled = '1' AND Di.Dictionary_Type_Code = 'INV_FND_WAREHOUSE_TYPE' AND Item_Value = Ifi.Warehouse_Type)) warehouse_type_name ,(SELECT s.Sub_Code FROM Inv_Secondary_Inventory s WHERE s.Factory_Id = Ifi.Factory_Id AND s.Sub_Code LIKE '%-01' AND Coalesce(s.Disable_Date ::TIMESTAMP WITH TIME ZONE, Now()) >= Now()) AS sub_inventory_code ,Ili.Location_Id ,Ili.Country_Code ,Ili.Country_Name ,Ili.Province_Code ,Ili.Province_Name ,Ili.City_Code ,Ili.City_Name ,Ili.Area_Code ,Ili.Area_Name ,Ili.Street_Code ,Ili.Street_Name FROM Inv.Inv_Factory_Info Ifi INNER JOIN Scm.Sys_Org_Organization_v Soov ON Soov.Org_Id = Ifi.Org_Id LEFT JOIN Inv.Inv_Location_Info Ili ON Ili.Location_Id = Ifi.Location_Id AND Ili.Location_Type = 'GC' LEFT JOIN Inv.Inv_Contact_Info Ici ON Ici.Contact_Type = 'GC' AND Ici.Source_Id = Ili.Location_Id AND Ici.Source_Table = 'inv_location_info' AND Ici.Contact_Role = 'MTL' AND Ici.Is_Enabled = '1' |
| --- |

2.子库

| 字段 | 说明 | 示例数据 | 备注 | 回复 |
| --- | --- | --- | --- | --- |
| id | 主健 | 690f47c1ee4e4277b346773be502a3f4 |  |  |
| sub_inventory_code | 子库编码 | SGPSGP-01 |  |  |
| sub_inventory_name | 子库名称 | 物料仓(新加坡视源) |  |  |
| organization_id | 库存组织ID | 1435 |  |  |
| ebs_org_id | 业务实体ID | 1434 |  |  |
| ebs_factory_id | 工厂ID | 209034 |  |  |
| ebs_organization_code | 库存组织编码 | SGP |  |  |
| factory_code | 工厂编码 | SGP-SGP |  |  |
| factory_name | 工厂名称 | 新加坡-新加坡 |  |  |
| project_number | 工厂代码 | 209034 | 缺少此字段 | EBS和SCM没有此字段，目测等于：ebs_factory_idOMS请自行验证(有四条记录不一致) |
| status_id | 子库状态 | 1 |  |  |
| status_name | 子库状态说明 | 有效 |  | OMS:有效SCM：NULL |
| bonded_tax | 是否保税仓 | N |  |  |
| in_transit | 是否在途仓 | N |  |  |
| inactive_stock | 参与供应链报表计算 | Y |  |  |
| good_inventory | 是否计算可用量 | Y |  |  |
| issuing_bay | 是否发货仓 | Y |  |  |
| sub_inventory_property | 分类(计提跌价用) | 001 |  |  |
| sub_inventory_property_name | 分类名称(计提跌价用) |  |  |  |
| sub_class | 仓库分类(管理分析用) | 037 |  |  |
| sub_class_name | 分类名称(计提跌价用) |  |  |  |
| sub_class_h | 仓库分类-大类(管理分析用) | 30 |  |  |
| sub_class_h_name | 仓库分类-大类名称(管理分析用) |  |  |  |

| create view INV.Inv_SUB_OMS_v asSELECT Isi.Sub_Id Id ,Isi.Sub_Code Sub_Inventory_Code ,Isi.Sub_Name Sub_Inventory_Name ,Isi.Ebs_Organization_Id Organization_Id ,Isi.Ebs_Org_Id Ebs_Org_Id ,Ifi.Ebs_Factory_Id Ebs_Factory_Id ,Soov.Ebs_Organization_Code Ebs_Organization_Code ,Ifi.Factory_Code ,Ifi.Factory_Name ,(CASE WHEN Coalesce(Isi.Disable_Date ::TIMESTAMP WITH TIME ZONE, Now()) >= Now() THEN '1' ::Text ELSE '21' ::Text END) AS Status_Id ,(CASE WHEN Coalesce(Isi.Disable_Date ::TIMESTAMP WITH TIME ZONE, Now()) >= Now() THEN NULL ::Text ELSE '失效' ::Text END) AS Status_Name ,Decode(Isi.Is_Bonded, '1' ::CHARACTER VARYING, 'Y' ::Text, 'N' ::Text) Bonded_Tax ,Decode(Isi.Is_Intransit, '1' ::CHARACTER VARYING, 'Y' ::Text, 'N' ::Text) In_Transit ,Decode(Isi.Is_Stock, '1' ::CHARACTER VARYING, 'Y' ::Text, 'N' ::Text) Inactive_Stock --参与供应链报表计算 ,Decode(Isi.Is_Ava, '1' ::CHARACTER VARYING, 'Y' ::Text, 'N' ::Text) Good_Inventory --参与可用量计算 ,Decode(Isi.Is_Issuing, '1' ::CHARACTER VARYING, 'Y' ::Text, 'N' ::Text) Issuing_Bay --是否发货仓 ,Isi.Pfd_Class Sub_Inventory_Property --分类-计提 ,((SELECT "name" FROM Scm.Dictionary_Item Di WHERE Di.Is_Deleted = '0' AND Di.Is_Enabled = '1' AND Di.Dictionary_Type_Code = 'INV_FND_SUBINVENTORY_PROPERTY' AND Item_Value = Isi.Pfd_Class)) Sub_Inventory_Property_Name ,Isi.Sub_Class Sub_Class --分类-管理分析 ,((SELECT "name" FROM Scm.Dictionary_Item Di WHERE Di.Is_Deleted = '0' AND Di.Is_Enabled = '1' AND Di.Dictionary_Type_Code = 'INV_FND_CATEGORY' AND Item_Value = Isi.Sub_Class)) sub_class_name ,Isi.Sub_Class_h sub_class_h ,((SELECT "name" FROM Scm.Dictionary_Item Di WHERE Di.Is_Deleted = '0' AND Di.Is_Enabled = '1' AND Di.Dictionary_Type_Code = 'INV_FND_CATEGORY_H' AND Item_Value = Isi.Sub_Class_h)) sub_class_h_name FROM Inv.Inv_Secondary_Inventory Isi INNER JOIN Inv.Inv_Factory_Info Ifi ON Ifi.Factory_Id = Isi.Factory_Id INNER JOIN Scm.Sys_Org_Organization_v Soov ON Soov.Org_Id = Isi.Org_Id; |
| --- |

