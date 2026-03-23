const words = [
  // Level 1: Objects (物品) - 建议用户手动放入 images 文件夹以保证最高质量
  { en: "ball", cn: "球", category: "object", pinyin: "qiu", img: "images/qiu_1.png" },
  { en: "book", cn: "书", category: "object", pinyin: "shu", img: "images/shu_2.png" },
  { en: "cup", cn: "杯子", category: "object", pinyin: "beizi", img: "images/beizi_3.png" },
  { en: "chair", cn: "椅子", category: "object", pinyin: "yizi", img: "images/yizi_4.png" },
  { en: "table", cn: "桌子", category: "object", pinyin: "zhuozi", img: "images/zhuozi_5.png" },
  { en: "bed", cn: "床", category: "object", pinyin: "chuang", img: "images/chuang_6.png" },
  { en: "apple", cn: "苹果", category: "object", pinyin: "pingguo", img: "images/pingguo_7.png" },
  { en: "banana", cn: "香蕉", category: "object", pinyin: "xiangjiao", img: "images/xiangjiao_8.png" },

  // Level 2: Objects (物品)
  { en: "milk", cn: "牛奶", category: "object", pinyin: "niunai", img: "images/niunai_9.png" },
  { en: "water", cn: "水", category: "object", pinyin: "shui", img: "images/shui_10.png" },
  { en: "bread", cn: "面包", category: "object", pinyin: "mianbao", img: "images/mianbao_11.png" },
  { en: "egg", cn: "鸡蛋", category: "object", pinyin: "jidan", img: "images/jidan_12.png" },
  { en: "shoe", cn: "鞋子", category: "object", pinyin: "xiezi", img: "images/xiezi_13.png" },
  { en: "hat", cn: "帽子", category: "object", pinyin: "maozi", img: "images/maozi_14.png" },
  { en: "toy", cn: "玩具", category: "object", pinyin: "wanju", img: "images/wanju_15.png" },
  { en: "box", cn: "盒子", category: "object", pinyin: "hezi", img: "images/hezi_16.png" },

  // Level 3: Objects (物品) + Animals (动物)
  { en: "pen", cn: "钢笔", category: "object", pinyin: "gangbi", img: "images/gangbi_17.png" },
  { en: "bag", cn: "书包", category: "object", pinyin: "shubao", img: "images/shubao_18.png" },
  { en: "sun", cn: "太阳", category: "object", pinyin: "taiyang", img: "images/taiyang_19.png" },
  { en: "moon", cn: "月亮", category: "object", pinyin: "yueliang", img: "images/yueliang_20.png" },
  { en: "cat", cn: "猫", category: "animal", pinyin: "mao", img: "images/mao_21.png" },
  { en: "dog", cn: "狗", category: "animal", pinyin: "gou", img: "images/gou_22.png" },
  { en: "bird", cn: "鸟", category: "animal", pinyin: "niao", img: "images/niao_23.png" },
  { en: "fish", cn: "鱼", category: "animal", pinyin: "yu", img: "images/yu_24.png" },

  // Level 4: Animals (动物)
  { en: "pig", cn: "猪", category: "animal", pinyin: "zhu", img: "images/zhu_25.png" },
  { en: "cow", cn: "奶牛", category: "animal", pinyin: "nainiu", img: "images/nainiu_26.png" },
  { en: "horse", cn: "马", category: "animal", pinyin: "ma", img: "images/ma_27.png" },
  { en: "duck", cn: "鸭子", category: "animal", pinyin: "yazi", img: "images/yazi_28.png" },
  { en: "bear", cn: "熊", category: "animal", pinyin: "xiong", img: "images/xiong_29.png" },
  { en: "lion", cn: "狮子", category: "animal", pinyin: "shizi", img: "images/shizi_30.png" },
  { en: "tiger", cn: "老虎", category: "animal", pinyin: "laohu", img: "images/laohu_31.png" },
  { en: "monkey", cn: "猴子", category: "animal", pinyin: "houzi", img: "images/houzi_32.png" },

  // Level 5: Animals (动物)
  { en: "elephant", cn: "大象", category: "animal", pinyin: "daxiang", img: "images/daxiang_33.png" },
  { en: "rabbit", cn: "兔子", category: "animal", pinyin: "tuzi", img: "images/tuzi_34.png" },
  { en: "sheep", cn: "绵羊", category: "animal", pinyin: "mianyang", img: "images/mianyang_35.png" },
  { en: "frog", cn: "青蛙", category: "animal", pinyin: "qingwa", img: "images/qingwa_36.png" },
  { en: "snake", cn: "蛇", category: "animal", pinyin: "she", img: "images/she_37.png" },
  { en: "bee", cn: "蜜蜂", category: "animal", pinyin: "mifeng", img: "images/mifeng_38.png" },
  { en: "ant", cn: "蚂蚁", category: "animal", pinyin: "mayi", img: "images/mayi_39.png" },
  { en: "owl", cn: "猫头鹰", category: "animal", pinyin: "maotouying", img: "images/maotouying_40.png" },

  // Level 6: Transportation (交通工具)
  { en: "car", cn: "小汽车", category: "transport", pinyin: "xiaoqiche", img: "images/xiaoqiche_41.png" },
  { en: "bus", cn: "公共汽车", category: "transport", pinyin: "gonggongqiche", img: "images/gonggongqiche_42.png" },
  { en: "plane", cn: "飞机", category: "transport", pinyin: "feiji", img: "images/feiji_43.png" },
  { en: "boat", cn: "小船", category: "transport", pinyin: "xiaochuan", img: "images/xiaochuan_44.png" },
  { en: "bike", cn: "自行车", category: "transport", pinyin: "zixingche", img: "images/zixingche_45.png" },
  { en: "train", cn: "火车", category: "transport", pinyin: "huoche", img: "images/huoche_46.png" },
  { en: "truck", cn: "卡车", category: "transport", pinyin: "kache", img: "images/kache_47.png" },
  { en: "taxi", cn: "出租车", category: "transport", pinyin: "chuzuche", img: "images/chuzuche_48.png" },

  // Level 7: Transportation (交通工具)
  { en: "ship", cn: "轮船", category: "transport", pinyin: "lunchuan", img: "images/lunchuan_49.png" },
  { en: "rocket", cn: "火箭", category: "transport", pinyin: "huojian", img: "images/huojian_50.png" },
  { en: "tractor", cn: "拖拉机", category: "transport", pinyin: "tuolaji", img: "images/tuolaji_51.png" },
  { en: "scooter", cn: "滑板车", category: "transport", pinyin: "huabanche", img: "images/huabanche_52.png" },
  { en: "van", cn: "面包车", category: "transport", pinyin: "mianbaoche", img: "images/mianbaoche_53.png" },
  { en: "jeep", cn: "吉普车", category: "transport", pinyin: "jipuche", img: "images/jipuche_54.png" },
  { en: "subway", cn: "地铁", category: "transport", pinyin: "ditie", img: "images/ditie_55.png" },
  { en: "helicopter", cn: "直升机", category: "transport", pinyin: "zhishengji", img: "images/zhishengji_56.png" },

  // Level 8: Transportation (交通工具) + Occupations (职业)
  { en: "ambulance", cn: "救护车", category: "transport", pinyin: "jiuhuche", img: "images/jiuhuche_57.png" },
  { en: "fire engine", cn: "消防车", category: "transport", pinyin: "xiaofangche", img: "images/xiaofangche_58.png" },
  { en: "motorcycle", cn: "摩托车", category: "transport", pinyin: "motuoche", img: "images/motuoche_59.png" },
  { en: "balloon", cn: "热气球", category: "transport", pinyin: "reqiqiu", img: "images/reqiqiu_60.png" },
  { en: "teacher", cn: "老师", category: "occupation", pinyin: "laoshi", img: "images/laoshi_61.png" },
  { en: "doctor", cn: "医生", category: "occupation", pinyin: "yisheng", img: "images/yisheng_62.png" },
  { en: "nurse", cn: "护士", category: "occupation", pinyin: "hushi", img: "images/hushi_63.png" },
  { en: "cook", cn: "厨师", category: "occupation", pinyin: "chushi", img: "images/chushi_64.png" },

  // Level 9: Occupations (职业)
  { en: "driver", cn: "司机", category: "occupation", pinyin: "siji", img: "images/siji_65.png" },
  { en: "farmer", cn: "农民", category: "occupation", pinyin: "nongmin", img: "images/nongmin_66.png" },
  { en: "singer", cn: "歌手", category: "occupation", pinyin: "geshou", img: "images/geshou_67.png" },
  { en: "dancer", cn: "舞者", category: "occupation", pinyin: "wuzhe", img: "images/wuzhe_68.png" },
  { en: "baker", cn: "面包师", category: "occupation", pinyin: "mianbaoshi", img: "images/mianbaoshi_69.png" },
  { en: "artist", cn: "画家", category: "occupation", pinyin: "huajia", img: "images/huajia_70.png" },
  { en: "pilot", cn: "飞行员", category: "occupation", pinyin: "feixingyuan", img: "images/feixingyuan_71.png" },
  { en: "police", cn: "警察", category: "occupation", pinyin: "jingcha", img: "images/jingcha_72.png" },

  // Level 10: Occupations (职业)
  { en: "worker", cn: "工人", category: "occupation", pinyin: "gongren", img: "images/gongren_73.png" },
  { en: "king", cn: "国王", category: "occupation", pinyin: "guowang", img: "images/guowang_74.png" },
  { en: "queen", cn: "女王", category: "occupation", pinyin: "nvwang", img: "images/nvwang_75.png" },
  { en: "actor", cn: "演员", category: "occupation", pinyin: "yanyuan", img: "images/yanyuan_76.png" },
  { en: "sailor", cn: "水手", category: "occupation", pinyin: "shuishou", img: "images/shuishou_77.png" },
  { en: "scientist", cn: "科学家", category: "occupation", pinyin: "kexuejia", img: "images/kexuejia_78.png" },
  { en: "firefighter", cn: "消防员", category: "occupation", pinyin: "xiaofangyuan", img: "images/xiaofangyuan_79.png" },
  { en: "dentist", cn: "牙医", category: "occupation", pinyin: "yayi", img: "images/yayi_80.png" }
];
