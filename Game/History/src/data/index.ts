import type { Atlas } from '../domain/types'
const atlas = {
  "civilizations": [
    {
      "id": "sumer",
      "name": {
        "zh": "苏美尔及乌鲁克文化",
        "en": "Sumer and Uruk culture"
      },
      "kind": "civilization",
      "region": "west-asia",
      "color": "#d7b779",
      "active": {
        "start": -4500,
        "end": -1900
      }
    },
    {
      "id": "egypt",
      "name": {
        "zh": "古埃及",
        "en": "Ancient Egypt"
      },
      "kind": "civilization",
      "region": "africa",
      "color": "#86b9a7",
      "active": {
        "start": -4000,
        "end": -30
      }
    },
    {
      "id": "indus",
      "name": {
        "zh": "印度河流域文化",
        "en": "Indus valley cultures"
      },
      "kind": "civilization",
      "region": "south-asia",
      "color": "#b398c1",
      "active": {
        "start": -7000,
        "end": -1300
      }
    },
    {
      "id": "liangzhu",
      "name": {
        "zh": "良渚文化",
        "en": "Liangzhu culture"
      },
      "kind": "civilization",
      "region": "east-asia",
      "color": "#9bb5d0",
      "active": {
        "start": -3300,
        "end": -2300
      }
    },
    {
      "id": "tang",
      "name": {
        "zh": "唐朝",
        "en": "Tang dynasty"
      },
      "kind": "state",
      "region": "east-asia",
      "color": "#c8957d",
      "active": {
        "start": 618,
        "end": 907
      }
    },
    {
      "id": "abbasid",
      "name": {
        "zh": "阿拔斯王朝",
        "en": "Abbasid Caliphate"
      },
      "kind": "polity",
      "region": "west-asia",
      "color": "#d7b779",
      "active": {
        "start": 750,
        "end": 1258
      }
    },
    {
      "id": "carolingian",
      "name": {
        "zh": "加洛林王朝",
        "en": "Carolingian realms"
      },
      "kind": "polity",
      "region": "europe",
      "color": "#86b9a7",
      "active": {
        "start": 751,
        "end": 888
      }
    },
    {
      "id": "minoan",
      "name": {
        "zh": "米诺斯文明",
        "en": "Minoan civilization"
      },
      "kind": "civilization",
      "region": "europe",
      "active": {
        "start": -3100,
        "end": -1100
      },
      "color": "#d7b779"
    },
    {
      "id": "shang",
      "name": {
        "zh": "商朝",
        "en": "Shang dynasty"
      },
      "kind": "state",
      "region": "east-asia",
      "active": {
        "start": -1600,
        "end": -1046
      },
      "color": "#86b9a7"
    },
    {
      "id": "hittite",
      "name": {
        "zh": "赫梯王国",
        "en": "Hittite kingdom"
      },
      "kind": "polity",
      "region": "west-asia",
      "active": {
        "start": -1650,
        "end": -1180
      },
      "color": "#b398c1"
    },
    {
      "id": "olmec",
      "name": {
        "zh": "奥尔梅克文明",
        "en": "Olmec civilization"
      },
      "kind": "civilization",
      "region": "americas",
      "active": {
        "start": -1500,
        "end": -400
      },
      "color": "#9bb5d0"
    },
    {
      "id": "zhou",
      "name": {
        "zh": "周代诸国",
        "en": "Zhou-era states"
      },
      "kind": "polity",
      "region": "east-asia",
      "active": {
        "start": -1046,
        "end": -256
      },
      "color": "#c8957d"
    },
    {
      "id": "phoenician",
      "name": {
        "zh": "腓尼基城邦",
        "en": "Phoenician cities"
      },
      "kind": "civilization",
      "region": "west-asia",
      "active": {
        "start": -1500,
        "end": -300
      },
      "color": "#b9be8a"
    },
    {
      "id": "lapita",
      "name": {
        "zh": "拉皮塔文化",
        "en": "Lapita culture"
      },
      "kind": "civilization",
      "region": "oceania",
      "active": {
        "start": -1600,
        "end": -500
      },
      "color": "#d7b779"
    },
    {
      "id": "persia",
      "name": {
        "zh": "阿契美尼德王朝",
        "en": "Achaemenid Empire"
      },
      "kind": "polity",
      "region": "west-asia",
      "active": {
        "start": -550,
        "end": -330
      },
      "color": "#86b9a7"
    },
    {
      "id": "greek",
      "name": {
        "zh": "古希腊城邦",
        "en": "Greek city-states"
      },
      "kind": "civilization",
      "region": "europe",
      "active": {
        "start": -800,
        "end": -146
      },
      "color": "#b398c1"
    },
    {
      "id": "maurya",
      "name": {
        "zh": "孔雀王朝",
        "en": "Maurya Empire"
      },
      "kind": "polity",
      "region": "south-asia",
      "active": {
        "start": -322,
        "end": -185
      },
      "color": "#9bb5d0"
    },
    {
      "id": "hellenistic",
      "name": {
        "zh": "马其顿与希腊化诸国",
        "en": "Macedonian and Hellenistic kingdoms"
      },
      "kind": "civilization",
      "region": "europe",
      "active": {
        "start": -359,
        "end": -30
      },
      "color": "#c8957d"
    },
    {
      "id": "rome",
      "name": {
        "zh": "罗马帝国",
        "en": "Roman Empire"
      },
      "kind": "polity",
      "region": "europe",
      "active": {
        "start": -27,
        "end": 476
      },
      "color": "#b9be8a"
    },
    {
      "id": "han",
      "name": {
        "zh": "汉朝",
        "en": "Han dynasty"
      },
      "kind": "state",
      "region": "east-asia",
      "active": {
        "start": -202,
        "end": 220
      },
      "color": "#d7b779"
    },
    {
      "id": "parthia",
      "name": {
        "zh": "安息帝国",
        "en": "Parthian Empire"
      },
      "kind": "polity",
      "region": "west-asia",
      "active": {
        "start": -247,
        "end": 224
      },
      "color": "#86b9a7"
    },
    {
      "id": "teotihuacan",
      "name": {
        "zh": "特奥蒂瓦坎",
        "en": "Teotihuacan"
      },
      "kind": "civilization",
      "region": "americas",
      "active": {
        "start": -100,
        "end": 550
      },
      "color": "#b398c1"
    },
    {
      "id": "kushan",
      "name": {
        "zh": "贵霜帝国",
        "en": "Kushan Empire"
      },
      "kind": "polity",
      "region": "south-asia",
      "active": {
        "start": 30,
        "end": 375
      },
      "color": "#9bb5d0"
    },
    {
      "id": "maya",
      "name": {
        "zh": "玛雅诸城邦",
        "en": "Maya city-states"
      },
      "kind": "civilization",
      "region": "americas",
      "active": {
        "start": -2000,
        "end": 1697
      },
      "color": "#c8957d"
    },
    {
      "id": "byzantine",
      "name": {
        "zh": "东罗马帝国",
        "en": "Byzantine Empire"
      },
      "kind": "polity",
      "region": "europe",
      "active": {
        "start": 330,
        "end": 1453
      },
      "color": "#b9be8a"
    },
    {
      "id": "gupta",
      "name": {
        "zh": "笈多王朝",
        "en": "Gupta Empire"
      },
      "kind": "polity",
      "region": "south-asia",
      "active": {
        "start": 320,
        "end": 550
      },
      "color": "#d7b779"
    },
    {
      "id": "aksum",
      "name": {
        "zh": "阿克苏姆王国",
        "en": "Kingdom of Aksum"
      },
      "kind": "polity",
      "region": "africa",
      "active": {
        "start": 100,
        "end": 940
      },
      "color": "#86b9a7"
    },
    {
      "id": "song",
      "name": {
        "zh": "宋朝",
        "en": "Song dynasty"
      },
      "kind": "state",
      "region": "east-asia",
      "active": {
        "start": 960,
        "end": 1279
      },
      "color": "#b398c1"
    },
    {
      "id": "chola",
      "name": {
        "zh": "朱罗王朝",
        "en": "Chola dynasty"
      },
      "kind": "polity",
      "region": "south-asia",
      "active": {
        "start": 850,
        "end": 1279
      },
      "color": "#9bb5d0"
    },
    {
      "id": "mongol",
      "name": {
        "zh": "蒙古帝国",
        "en": "Mongol Empire"
      },
      "kind": "polity",
      "region": "east-asia",
      "active": {
        "start": 1206,
        "end": 1368
      },
      "color": "#c8957d"
    },
    {
      "id": "khmer",
      "name": {
        "zh": "高棉帝国",
        "en": "Khmer Empire"
      },
      "kind": "polity",
      "region": "east-asia",
      "active": {
        "start": 802,
        "end": 1431
      },
      "color": "#b9be8a"
    },
    {
      "id": "england",
      "name": {
        "zh": "英格兰王国",
        "en": "Kingdom of England"
      },
      "kind": "state",
      "region": "europe",
      "active": {
        "start": 927,
        "end": 1707
      },
      "color": "#d7b779"
    },
    {
      "id": "ming",
      "name": {
        "zh": "明朝",
        "en": "Ming dynasty"
      },
      "kind": "state",
      "region": "east-asia",
      "active": {
        "start": 1368,
        "end": 1644
      },
      "color": "#86b9a7"
    },
    {
      "id": "ottoman",
      "name": {
        "zh": "奥斯曼帝国",
        "en": "Ottoman Empire"
      },
      "kind": "polity",
      "region": "west-asia",
      "active": {
        "start": 1299,
        "end": 1922
      },
      "color": "#b398c1"
    },
    {
      "id": "mali",
      "name": {
        "zh": "马里帝国",
        "en": "Mali Empire"
      },
      "kind": "polity",
      "region": "africa",
      "active": {
        "start": 1235,
        "end": 1670
      },
      "color": "#9bb5d0"
    },
    {
      "id": "mexica",
      "name": {
        "zh": "墨西加文明",
        "en": "Mexica civilization"
      },
      "kind": "civilization",
      "region": "americas",
      "active": {
        "start": 1325,
        "end": 1521
      },
      "color": "#c8957d"
    },
    {
      "id": "maori",
      "name": {
        "zh": "毛利社会",
        "en": "Māori societies"
      },
      "kind": "civilization",
      "region": "oceania",
      "active": {
        "start": 1250,
        "end": 2020
      },
      "color": "#b9be8a"
    },
    {
      "id": "portugal",
      "name": {
        "zh": "葡萄牙王国",
        "en": "Kingdom of Portugal"
      },
      "kind": "state",
      "region": "europe",
      "active": {
        "start": 1139,
        "end": 1910
      },
      "color": "#d7b779"
    },
    {
      "id": "inca",
      "name": {
        "zh": "印加帝国",
        "en": "Inca Empire"
      },
      "kind": "polity",
      "region": "americas",
      "active": {
        "start": 1438,
        "end": 1572
      },
      "color": "#86b9a7"
    },
    {
      "id": "mughal",
      "name": {
        "zh": "莫卧儿帝国",
        "en": "Mughal Empire"
      },
      "kind": "polity",
      "region": "south-asia",
      "active": {
        "start": 1526,
        "end": 1857
      },
      "color": "#b398c1"
    },
    {
      "id": "azuchi",
      "name": {
        "zh": "安土桃山时期日本",
        "en": "Azuchi–Momoyama Japan"
      },
      "kind": "polity",
      "region": "east-asia",
      "active": {
        "start": 1568,
        "end": 1603
      },
      "color": "#9bb5d0"
    },
    {
      "id": "qing",
      "name": {
        "zh": "清朝",
        "en": "Qing dynasty"
      },
      "kind": "state",
      "region": "east-asia",
      "active": {
        "start": 1644,
        "end": 1912
      },
      "color": "#c8957d"
    },
    {
      "id": "edo",
      "name": {
        "zh": "德川幕府",
        "en": "Tokugawa shogunate"
      },
      "kind": "polity",
      "region": "east-asia",
      "active": {
        "start": 1603,
        "end": 1868
      },
      "color": "#b9be8a"
    },
    {
      "id": "france",
      "name": {
        "zh": "法国",
        "en": "France"
      },
      "kind": "state",
      "region": "europe",
      "active": {
        "start": 987,
        "end": 2020
      },
      "color": "#d7b779"
    },
    {
      "id": "britain",
      "name": {
        "zh": "英国",
        "en": "Great Britain and the UK"
      },
      "kind": "state",
      "region": "europe",
      "active": {
        "start": 1707,
        "end": 2020
      },
      "color": "#86b9a7"
    },
    {
      "id": "usa",
      "name": {
        "zh": "美国",
        "en": "United States"
      },
      "kind": "state",
      "region": "americas",
      "active": {
        "start": 1776,
        "end": 2020
      },
      "color": "#b398c1"
    },
    {
      "id": "japan",
      "name": {
        "zh": "近现代日本",
        "en": "Modern Japan"
      },
      "kind": "state",
      "region": "east-asia",
      "active": {
        "start": 1868,
        "end": 2020
      },
      "color": "#9bb5d0"
    },
    {
      "id": "raj",
      "name": {
        "zh": "英属印度",
        "en": "British Raj"
      },
      "kind": "polity",
      "region": "south-asia",
      "active": {
        "start": 1858,
        "end": 1947
      },
      "color": "#c8957d"
    },
    {
      "id": "mexico",
      "name": {
        "zh": "墨西哥",
        "en": "Mexico"
      },
      "kind": "state",
      "region": "americas",
      "active": {
        "start": 1821,
        "end": 2020
      },
      "color": "#b9be8a"
    },
    {
      "id": "roc",
      "name": {
        "zh": "中华民国大陆时期",
        "en": "Republic of China, mainland period"
      },
      "kind": "state",
      "region": "east-asia",
      "active": {
        "start": 1912,
        "end": 1949
      },
      "color": "#d7b779"
    },
    {
      "id": "ussr",
      "name": {
        "zh": "苏联",
        "en": "Soviet Union"
      },
      "kind": "polity",
      "region": "europe",
      "active": {
        "start": 1922,
        "end": 1991
      },
      "color": "#86b9a7"
    },
    {
      "id": "prc",
      "name": {
        "zh": "中华人民共和国",
        "en": "People’s Republic of China"
      },
      "kind": "state",
      "region": "east-asia",
      "active": {
        "start": 1949,
        "end": 2020
      },
      "color": "#b398c1"
    },
    {
      "id": "india",
      "name": {
        "zh": "独立后的印度",
        "en": "Independent India"
      },
      "kind": "state",
      "region": "south-asia",
      "active": {
        "start": 1947,
        "end": 2020
      },
      "color": "#9bb5d0"
    },
    {
      "id": "south-africa",
      "name": {
        "zh": "南非",
        "en": "South Africa"
      },
      "kind": "state",
      "region": "africa",
      "active": {
        "start": 1910,
        "end": 2020
      },
      "color": "#c8957d"
    },
    {
      "id": "eu",
      "name": {
        "zh": "欧洲联盟",
        "en": "European Union"
      },
      "kind": "polity",
      "region": "europe",
      "active": {
        "start": 1993,
        "end": 2020
      },
      "color": "#b9be8a"
    },
    {
      "id": "australia",
      "name": {
        "zh": "澳大利亚联邦",
        "en": "Commonwealth of Australia"
      },
      "kind": "state",
      "region": "oceania",
      "active": {
        "start": 1901,
        "end": 2020
      },
      "color": "#d7b779"
    }
  ],
  "snapshots": [
    {
      "id": "bce-3500",
      "year": -3500,
      "period": {
        "start": -4000,
        "end": -3000
      },
      "name": {
        "zh": "最初的城市",
        "en": "The first cities"
      },
      "presences": [
        {
          "civilizationId": "sumer",
          "summary": {
            "zh": "南部美索不达米亚的城市与灌溉社会逐渐发展。",
            "en": "Cities and irrigation communities developed in southern Mesopotamia."
          },
          "sourceIds": [
            "sumer"
          ]
        },
        {
          "civilizationId": "egypt",
          "summary": {
            "zh": "尼罗河流域的前王朝聚落与区域网络。",
            "en": "Predynastic settlements and regional networks in the Nile valley."
          },
          "sourceIds": [
            "ancient"
          ]
        },
        {
          "civilizationId": "indus",
          "summary": {
            "zh": "印度河地区的农业聚落，尚非成熟哈拉帕城市体系。",
            "en": "Farming settlements in the Indus region, before the mature Harappan urban system."
          },
          "sourceIds": [
            "ancient"
          ]
        }
      ]
    },
    {
      "id": "bce-3000",
      "year": -3000,
      "name": {
        "zh": "文字与早期国家",
        "en": "Writing and early states"
      },
      "period": {
        "start": -3400,
        "end": -2700
      },
      "presences": [
        {
          "civilizationId": "sumer",
          "sourceIds": [
            "sumer"
          ],
          "summary": {
            "zh": "苏美尔及乌鲁克文化在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Sumer and Uruk culture was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "egypt",
          "sourceIds": [
            "ancient"
          ],
          "summary": {
            "zh": "古埃及在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ancient Egypt was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "indus",
          "sourceIds": [
            "ancient"
          ],
          "summary": {
            "zh": "印度河流域文化在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Indus valley cultures was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "liangzhu",
          "sourceIds": [
            "liangzhu"
          ],
          "summary": {
            "zh": "良渚文化在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Liangzhu culture was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "bce-2500",
      "year": -2500,
      "period": {
        "start": -2800,
        "end": -2300
      },
      "name": {
        "zh": "河流与城市网络",
        "en": "Rivers and urban networks"
      },
      "presences": [
        {
          "civilizationId": "sumer",
          "summary": {
            "zh": "乌尔、乌鲁克与拉伽什等城邦并存。",
            "en": "City-states including Ur, Uruk, and Lagash coexisted."
          },
          "sourceIds": [
            "sumer"
          ]
        },
        {
          "civilizationId": "egypt",
          "summary": {
            "zh": "古王国时期的尼罗河社会与大型建筑。",
            "en": "Nile society and monumental construction in the Old Kingdom."
          },
          "sourceIds": [
            "ancient"
          ]
        },
        {
          "civilizationId": "indus",
          "summary": {
            "zh": "成熟哈拉帕阶段的城市规划与贸易联系。",
            "en": "Urban planning and trade during the mature Harappan phase."
          },
          "sourceIds": [
            "ancient"
          ]
        },
        {
          "civilizationId": "liangzhu",
          "summary": {
            "zh": "长江下游以稻作为基础的区域社会。",
            "en": "A regional society supported by rice cultivation in the lower Yangtze."
          },
          "sourceIds": [
            "liangzhu"
          ]
        }
      ]
    },
    {
      "id": "bce-2000",
      "year": -2000,
      "name": {
        "zh": "青铜时代的重组",
        "en": "A Bronze Age reordering"
      },
      "period": {
        "start": -2200,
        "end": -1700
      },
      "presences": [
        {
          "civilizationId": "sumer",
          "sourceIds": [
            "sumer"
          ],
          "summary": {
            "zh": "苏美尔及乌鲁克文化在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Sumer and Uruk culture was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "egypt",
          "sourceIds": [
            "ancient"
          ],
          "summary": {
            "zh": "古埃及在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ancient Egypt was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "indus",
          "sourceIds": [
            "ancient"
          ],
          "summary": {
            "zh": "印度河流域文化在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Indus valley cultures was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "minoan",
          "sourceIds": [
            "civilization-minoan"
          ],
          "summary": {
            "zh": "米诺斯文明在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Minoan civilization was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "bce-1500",
      "year": -1500,
      "name": {
        "zh": "青铜与远方的往来",
        "en": "Bronze and distant connections"
      },
      "period": {
        "start": -1700,
        "end": -1200
      },
      "presences": [
        {
          "civilizationId": "egypt",
          "sourceIds": [
            "ancient"
          ],
          "summary": {
            "zh": "古埃及在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ancient Egypt was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "shang",
          "sourceIds": [
            "civilization-shang"
          ],
          "summary": {
            "zh": "商朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Shang dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "hittite",
          "sourceIds": [
            "civilization-hittite"
          ],
          "summary": {
            "zh": "赫梯王国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Hittite kingdom was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "olmec",
          "sourceIds": [
            "civilization-olmec"
          ],
          "summary": {
            "zh": "奥尔梅克文明在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Olmec civilization was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "bce-1000",
      "year": -1000,
      "name": {
        "zh": "海路、文字与新秩序",
        "en": "Seaways, scripts, and new orders"
      },
      "period": {
        "start": -1200,
        "end": -700
      },
      "presences": [
        {
          "civilizationId": "zhou",
          "sourceIds": [
            "civilization-zhou"
          ],
          "summary": {
            "zh": "周代诸国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Zhou-era states was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "phoenician",
          "sourceIds": [
            "civilization-phoenician"
          ],
          "summary": {
            "zh": "腓尼基城邦在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Phoenician cities was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "lapita",
          "sourceIds": [
            "civilization-lapita"
          ],
          "summary": {
            "zh": "拉皮塔文化在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Lapita culture was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "bce-0500",
      "year": -500,
      "name": {
        "zh": "思想与城邦",
        "en": "Ideas and city-states"
      },
      "period": {
        "start": -560,
        "end": -450
      },
      "presences": [
        {
          "civilizationId": "persia",
          "sourceIds": [
            "civilization-persia"
          ],
          "summary": {
            "zh": "阿契美尼德王朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Achaemenid Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "greek",
          "sourceIds": [
            "civilization-greek"
          ],
          "summary": {
            "zh": "古希腊城邦在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Greek city-states was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "zhou",
          "sourceIds": [
            "civilization-zhou"
          ],
          "summary": {
            "zh": "周代诸国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Zhou-era states was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "bce-0300",
      "year": -300,
      "name": {
        "zh": "跨区域的帝国",
        "en": "Empires across regions"
      },
      "period": {
        "start": -350,
        "end": -200
      },
      "presences": [
        {
          "civilizationId": "hellenistic",
          "sourceIds": [
            "civilization-hellenistic"
          ],
          "summary": {
            "zh": "马其顿与希腊化诸国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Macedonian and Hellenistic kingdoms was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "maurya",
          "sourceIds": [
            "civilization-maurya"
          ],
          "summary": {
            "zh": "孔雀王朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Maurya Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "zhou",
          "sourceIds": [
            "civilization-zhou"
          ],
          "summary": {
            "zh": "周代诸国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Zhou-era states was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-0001",
      "year": 1,
      "name": {
        "zh": "古典世界的网络",
        "en": "Networks of the classical world"
      },
      "period": {
        "start": -150,
        "end": 200
      },
      "presences": [
        {
          "civilizationId": "rome",
          "sourceIds": [
            "civilization-rome"
          ],
          "summary": {
            "zh": "罗马帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Roman Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "han",
          "sourceIds": [
            "civilization-han"
          ],
          "summary": {
            "zh": "汉朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Han dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "parthia",
          "sourceIds": [
            "civilization-parthia"
          ],
          "summary": {
            "zh": "安息帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Parthian Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "teotihuacan",
          "sourceIds": [
            "civilization-teotihuacan"
          ],
          "summary": {
            "zh": "特奥蒂瓦坎在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Teotihuacan was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-0200",
      "year": 200,
      "name": {
        "zh": "大帝国与区域变迁",
        "en": "Great empires and regional change"
      },
      "period": {
        "start": 100,
        "end": 300
      },
      "presences": [
        {
          "civilizationId": "rome",
          "sourceIds": [
            "civilization-rome"
          ],
          "summary": {
            "zh": "罗马帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Roman Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "han",
          "sourceIds": [
            "civilization-han"
          ],
          "summary": {
            "zh": "汉朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Han dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "kushan",
          "sourceIds": [
            "civilization-kushan"
          ],
          "summary": {
            "zh": "贵霜帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Kushan Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "maya",
          "sourceIds": [
            "civilization-maya"
          ],
          "summary": {
            "zh": "玛雅诸城邦在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Maya city-states was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-0500",
      "year": 500,
      "name": {
        "zh": "古典世界的延续与转变",
        "en": "Continuity and transformation"
      },
      "period": {
        "start": 350,
        "end": 600
      },
      "presences": [
        {
          "civilizationId": "byzantine",
          "sourceIds": [
            "civilization-byzantine"
          ],
          "summary": {
            "zh": "东罗马帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Byzantine Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "gupta",
          "sourceIds": [
            "civilization-gupta"
          ],
          "summary": {
            "zh": "笈多王朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Gupta Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "maya",
          "sourceIds": [
            "civilization-maya"
          ],
          "summary": {
            "zh": "玛雅诸城邦在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Maya city-states was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "aksum",
          "sourceIds": [
            "civilization-aksum"
          ],
          "summary": {
            "zh": "阿克苏姆王国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Kingdom of Aksum was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-0800",
      "year": 800,
      "period": {
        "start": 700,
        "end": 900
      },
      "name": {
        "zh": "相连的世界",
        "en": "Connected worlds"
      },
      "presences": [
        {
          "civilizationId": "tang",
          "summary": {
            "zh": "唐代城市与跨区域文化交流。",
            "en": "Tang cities and cross-regional cultural exchange."
          },
          "sourceIds": [
            "medieval"
          ]
        },
        {
          "civilizationId": "abbasid",
          "summary": {
            "zh": "以巴格达为中心的政治与知识网络。",
            "en": "Political and intellectual networks centered on Baghdad."
          },
          "sourceIds": [
            "medieval"
          ]
        },
        {
          "civilizationId": "carolingian",
          "summary": {
            "zh": "西欧加洛林诸地的政治与文化变化。",
            "en": "Political and cultural changes across Carolingian western Europe."
          },
          "sourceIds": [
            "medieval"
          ]
        }
      ]
    },
    {
      "id": "ce-1000",
      "year": 1000,
      "name": {
        "zh": "城市、工艺与海洋",
        "en": "Cities, technologies, and seas"
      },
      "period": {
        "start": 950,
        "end": 1080
      },
      "presences": [
        {
          "civilizationId": "song",
          "sourceIds": [
            "civilization-song"
          ],
          "summary": {
            "zh": "宋朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Song dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "byzantine",
          "sourceIds": [
            "civilization-byzantine"
          ],
          "summary": {
            "zh": "东罗马帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Byzantine Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "chola",
          "sourceIds": [
            "civilization-chola"
          ],
          "summary": {
            "zh": "朱罗王朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Chola dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1220",
      "year": 1220,
      "name": {
        "zh": "欧亚交通与区域王国",
        "en": "Eurasian routes and regional kingdoms"
      },
      "period": {
        "start": 1100,
        "end": 1250
      },
      "presences": [
        {
          "civilizationId": "mongol",
          "sourceIds": [
            "civilization-mongol"
          ],
          "summary": {
            "zh": "蒙古帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Mongol Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "song",
          "sourceIds": [
            "civilization-song"
          ],
          "summary": {
            "zh": "宋朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Song dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "khmer",
          "sourceIds": [
            "civilization-khmer"
          ],
          "summary": {
            "zh": "高棉帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Khmer Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "england",
          "sourceIds": [
            "civilization-england"
          ],
          "summary": {
            "zh": "英格兰王国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Kingdom of England was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1400",
      "year": 1400,
      "name": {
        "zh": "海陆世界的交汇",
        "en": "Worlds meeting by land and sea"
      },
      "period": {
        "start": 1250,
        "end": 1460
      },
      "presences": [
        {
          "civilizationId": "ming",
          "sourceIds": [
            "civilization-ming"
          ],
          "summary": {
            "zh": "明朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ming dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "ottoman",
          "sourceIds": [
            "civilization-ottoman"
          ],
          "summary": {
            "zh": "奥斯曼帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ottoman Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "mali",
          "sourceIds": [
            "civilization-mali"
          ],
          "summary": {
            "zh": "马里帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Mali Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "mexica",
          "sourceIds": [
            "civilization-mexica"
          ],
          "summary": {
            "zh": "墨西加文明在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Mexica civilization was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "maori",
          "sourceIds": [
            "civilization-maori"
          ],
          "summary": {
            "zh": "毛利社会在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Māori societies was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1500",
      "year": 1500,
      "name": {
        "zh": "跨洋相遇",
        "en": "Oceanic encounters"
      },
      "period": {
        "start": 1400,
        "end": 1550
      },
      "presences": [
        {
          "civilizationId": "ming",
          "sourceIds": [
            "civilization-ming"
          ],
          "summary": {
            "zh": "明朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ming dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "portugal",
          "sourceIds": [
            "civilization-portugal"
          ],
          "summary": {
            "zh": "葡萄牙王国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Kingdom of Portugal was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "inca",
          "sourceIds": [
            "civilization-inca"
          ],
          "summary": {
            "zh": "印加帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Inca Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "mexica",
          "sourceIds": [
            "civilization-mexica"
          ],
          "summary": {
            "zh": "墨西加文明在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Mexica civilization was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "ottoman",
          "sourceIds": [
            "civilization-ottoman"
          ],
          "summary": {
            "zh": "奥斯曼帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ottoman Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1600",
      "year": 1600,
      "name": {
        "zh": "连接更紧密的世界",
        "en": "An increasingly connected world"
      },
      "period": {
        "start": 1550,
        "end": 1660
      },
      "presences": [
        {
          "civilizationId": "ming",
          "sourceIds": [
            "civilization-ming"
          ],
          "summary": {
            "zh": "明朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ming dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "mughal",
          "sourceIds": [
            "civilization-mughal"
          ],
          "summary": {
            "zh": "莫卧儿帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Mughal Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "england",
          "sourceIds": [
            "civilization-england"
          ],
          "summary": {
            "zh": "英格兰王国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Kingdom of England was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "azuchi",
          "sourceIds": [
            "civilization-azuchi"
          ],
          "summary": {
            "zh": "安土桃山时期日本在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Azuchi–Momoyama Japan was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "ottoman",
          "sourceIds": [
            "civilization-ottoman"
          ],
          "summary": {
            "zh": "奥斯曼帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ottoman Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1700",
      "year": 1700,
      "name": {
        "zh": "王朝、城市与知识",
        "en": "Dynasties, cities, and knowledge"
      },
      "period": {
        "start": 1650,
        "end": 1730
      },
      "presences": [
        {
          "civilizationId": "qing",
          "sourceIds": [
            "civilization-qing"
          ],
          "summary": {
            "zh": "清朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Qing dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "mughal",
          "sourceIds": [
            "civilization-mughal"
          ],
          "summary": {
            "zh": "莫卧儿帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Mughal Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "edo",
          "sourceIds": [
            "civilization-edo"
          ],
          "summary": {
            "zh": "德川幕府在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Tokugawa shogunate was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "england",
          "sourceIds": [
            "civilization-england"
          ],
          "summary": {
            "zh": "英格兰王国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Kingdom of England was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "france",
          "sourceIds": [
            "civilization-france"
          ],
          "summary": {
            "zh": "法国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "France was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1800",
      "year": 1800,
      "name": {
        "zh": "革命与工业化",
        "en": "Revolutions and industrialization"
      },
      "period": {
        "start": 1750,
        "end": 1850
      },
      "presences": [
        {
          "civilizationId": "qing",
          "sourceIds": [
            "civilization-qing"
          ],
          "summary": {
            "zh": "清朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Qing dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "france",
          "sourceIds": [
            "civilization-france"
          ],
          "summary": {
            "zh": "法国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "France was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "britain",
          "sourceIds": [
            "civilization-britain"
          ],
          "summary": {
            "zh": "英国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Great Britain and the UK was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "usa",
          "sourceIds": [
            "civilization-usa"
          ],
          "summary": {
            "zh": "美国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "United States was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "ottoman",
          "sourceIds": [
            "civilization-ottoman"
          ],
          "summary": {
            "zh": "奥斯曼帝国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Ottoman Empire was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1850",
      "year": 1850,
      "name": {
        "zh": "变革中的社会",
        "en": "Societies in transformation"
      },
      "period": {
        "start": 1820,
        "end": 1880
      },
      "presences": [
        {
          "civilizationId": "qing",
          "sourceIds": [
            "civilization-qing"
          ],
          "summary": {
            "zh": "清朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Qing dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "britain",
          "sourceIds": [
            "civilization-britain"
          ],
          "summary": {
            "zh": "英国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Great Britain and the UK was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "usa",
          "sourceIds": [
            "civilization-usa"
          ],
          "summary": {
            "zh": "美国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "United States was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "edo",
          "sourceIds": [
            "civilization-edo"
          ],
          "summary": {
            "zh": "德川幕府在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Tokugawa shogunate was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "maori",
          "sourceIds": [
            "civilization-maori"
          ],
          "summary": {
            "zh": "毛利社会在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Māori societies was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1900",
      "year": 1900,
      "name": {
        "zh": "现代国家与大众社会",
        "en": "Modern states and mass society"
      },
      "period": {
        "start": 1870,
        "end": 1920
      },
      "presences": [
        {
          "civilizationId": "qing",
          "sourceIds": [
            "civilization-qing"
          ],
          "summary": {
            "zh": "清朝在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Qing dynasty was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "japan",
          "sourceIds": [
            "civilization-japan"
          ],
          "summary": {
            "zh": "近现代日本在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Modern Japan was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "usa",
          "sourceIds": [
            "civilization-usa"
          ],
          "summary": {
            "zh": "美国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "United States was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "raj",
          "sourceIds": [
            "civilization-raj"
          ],
          "summary": {
            "zh": "英属印度在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "British Raj was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "mexico",
          "sourceIds": [
            "civilization-mexico"
          ],
          "summary": {
            "zh": "墨西哥在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Mexico was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-1945",
      "year": 1945,
      "name": {
        "zh": "战争之后的新秩序",
        "en": "A new order after war"
      },
      "period": {
        "start": 1935,
        "end": 1960
      },
      "presences": [
        {
          "civilizationId": "roc",
          "sourceIds": [
            "civilization-roc"
          ],
          "summary": {
            "zh": "中华民国大陆时期在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Republic of China, mainland period was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "usa",
          "sourceIds": [
            "civilization-usa"
          ],
          "summary": {
            "zh": "美国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "United States was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "ussr",
          "sourceIds": [
            "civilization-ussr"
          ],
          "summary": {
            "zh": "苏联在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Soviet Union was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "raj",
          "sourceIds": [
            "civilization-raj"
          ],
          "summary": {
            "zh": "英属印度在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "British Raj was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "france",
          "sourceIds": [
            "civilization-france"
          ],
          "summary": {
            "zh": "法国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "France was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-2000",
      "year": 2000,
      "name": {
        "zh": "全球化的交汇点",
        "en": "Junctions of globalization"
      },
      "period": {
        "start": 1990,
        "end": 2005
      },
      "presences": [
        {
          "civilizationId": "prc",
          "sourceIds": [
            "civilization-prc"
          ],
          "summary": {
            "zh": "中华人民共和国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "People’s Republic of China was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "india",
          "sourceIds": [
            "civilization-india"
          ],
          "summary": {
            "zh": "独立后的印度在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Independent India was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "south-africa",
          "sourceIds": [
            "civilization-south-africa"
          ],
          "summary": {
            "zh": "南非在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "South Africa was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "eu",
          "sourceIds": [
            "civilization-eu"
          ],
          "summary": {
            "zh": "欧洲联盟在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "European Union was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "australia",
          "sourceIds": [
            "civilization-australia"
          ],
          "summary": {
            "zh": "澳大利亚联邦在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Commonwealth of Australia was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    },
    {
      "id": "ce-2020",
      "year": 2020,
      "name": {
        "zh": "相互依存的当代世界",
        "en": "An interdependent contemporary world"
      },
      "period": {
        "start": 2010,
        "end": 2020
      },
      "presences": [
        {
          "civilizationId": "prc",
          "sourceIds": [
            "civilization-prc"
          ],
          "summary": {
            "zh": "中华人民共和国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "People’s Republic of China was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "india",
          "sourceIds": [
            "civilization-india"
          ],
          "summary": {
            "zh": "独立后的印度在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Independent India was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "usa",
          "sourceIds": [
            "civilization-usa"
          ],
          "summary": {
            "zh": "美国在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "United States was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "eu",
          "sourceIds": [
            "civilization-eu"
          ],
          "summary": {
            "zh": "欧洲联盟在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "European Union was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        },
        {
          "civilizationId": "australia",
          "sourceIds": [
            "civilization-australia"
          ],
          "summary": {
            "zh": "澳大利亚联邦在这一节点仍然存在。以下事件按标明的历史切片精选，色块只标示概略核心地区。",
            "en": "Commonwealth of Australia was present at this node. Events are curated for the stated period; the area marks only a schematic core region."
          }
        }
      ]
    }
  ],
  "sources": [
    {
      "id": "sumer",
      "title": "Sumer",
      "publisher": "Encyclopaedia Britannica",
      "url": "https://www.britannica.com/place/Sumer"
    },
    {
      "id": "ancient",
      "title": "Timeline of ancient history",
      "publisher": "Wikipedia contributors (reference overview)",
      "url": "https://en.wikipedia.org/wiki/Timeline_of_ancient_history"
    },
    {
      "id": "liangzhu",
      "title": "Archaeological Ruins of Liangzhu City",
      "publisher": "UNESCO World Heritage Centre",
      "url": "https://whc.unesco.org/en/list/1592/"
    },
    {
      "id": "medieval",
      "title": "Timeline of post-classical history",
      "publisher": "Wikipedia contributors (reference overview)",
      "url": "https://en.wikipedia.org/wiki/Timeline_of_post-classical_history"
    },
    {
      "id": "civilization-minoan",
      "title": "Minoan civilization",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Minoan_civilization"
    },
    {
      "id": "civilization-shang",
      "title": "Shang dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Shang_dynasty"
    },
    {
      "id": "civilization-hittite",
      "title": "Hittites",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Hittites"
    },
    {
      "id": "civilization-olmec",
      "title": "Olmecs",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Olmecs"
    },
    {
      "id": "civilization-zhou",
      "title": "Zhou dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Zhou_dynasty"
    },
    {
      "id": "civilization-phoenician",
      "title": "Phoenicia",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Phoenicia"
    },
    {
      "id": "civilization-lapita",
      "title": "Lapita culture",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Lapita_culture"
    },
    {
      "id": "civilization-persia",
      "title": "Achaemenid Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Achaemenid_Empire"
    },
    {
      "id": "civilization-greek",
      "title": "Ancient Greece",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Ancient_Greece"
    },
    {
      "id": "civilization-maurya",
      "title": "Maurya Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Maurya_Empire"
    },
    {
      "id": "civilization-hellenistic",
      "title": "Hellenistic period",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Hellenistic_period"
    },
    {
      "id": "civilization-rome",
      "title": "Roman Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Roman_Empire"
    },
    {
      "id": "civilization-han",
      "title": "Han dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Han_dynasty"
    },
    {
      "id": "civilization-parthia",
      "title": "Parthian Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Parthian_Empire"
    },
    {
      "id": "civilization-teotihuacan",
      "title": "Teotihuacan",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Teotihuacan"
    },
    {
      "id": "civilization-kushan",
      "title": "Kushan Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kushan_Empire"
    },
    {
      "id": "civilization-maya",
      "title": "Maya civilization",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Maya_civilization"
    },
    {
      "id": "civilization-byzantine",
      "title": "Byzantine Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Byzantine_Empire"
    },
    {
      "id": "civilization-gupta",
      "title": "Gupta Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Gupta_Empire"
    },
    {
      "id": "civilization-aksum",
      "title": "Kingdom of Aksum",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kingdom_of_Aksum"
    },
    {
      "id": "civilization-song",
      "title": "Song dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Song_dynasty"
    },
    {
      "id": "civilization-chola",
      "title": "Chola dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Chola_dynasty"
    },
    {
      "id": "civilization-mongol",
      "title": "Mongol Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Mongol_Empire"
    },
    {
      "id": "civilization-khmer",
      "title": "Khmer Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Khmer_Empire"
    },
    {
      "id": "civilization-england",
      "title": "Kingdom of England",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kingdom_of_England"
    },
    {
      "id": "civilization-ming",
      "title": "Ming dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Ming_dynasty"
    },
    {
      "id": "civilization-ottoman",
      "title": "Ottoman Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Ottoman_Empire"
    },
    {
      "id": "civilization-mali",
      "title": "Mali Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Mali_Empire"
    },
    {
      "id": "civilization-mexica",
      "title": "Aztecs",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Aztecs"
    },
    {
      "id": "civilization-maori",
      "title": "Māori history",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/M%C4%81ori_history"
    },
    {
      "id": "civilization-portugal",
      "title": "Kingdom of Portugal",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kingdom_of_Portugal"
    },
    {
      "id": "civilization-inca",
      "title": "Inca Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Inca_Empire"
    },
    {
      "id": "civilization-mughal",
      "title": "Mughal Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Mughal_Empire"
    },
    {
      "id": "civilization-azuchi",
      "title": "Azuchi–Momoyama period",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Azuchi%E2%80%93Momoyama_period"
    },
    {
      "id": "civilization-qing",
      "title": "Qing dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Qing_dynasty"
    },
    {
      "id": "civilization-edo",
      "title": "Tokugawa shogunate",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Tokugawa_shogunate"
    },
    {
      "id": "civilization-france",
      "title": "History of France",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_France"
    },
    {
      "id": "civilization-britain",
      "title": "History of the United Kingdom",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_the_United_Kingdom"
    },
    {
      "id": "civilization-usa",
      "title": "History of the United States",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_the_United_States"
    },
    {
      "id": "civilization-japan",
      "title": "History of Japan",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_Japan"
    },
    {
      "id": "civilization-raj",
      "title": "British Raj",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/British_Raj"
    },
    {
      "id": "civilization-mexico",
      "title": "History of Mexico",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_Mexico"
    },
    {
      "id": "civilization-roc",
      "title": "Republic of China (1912–1949)",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Republic_of_China_(1912%E2%80%931949)"
    },
    {
      "id": "civilization-ussr",
      "title": "Soviet Union",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Soviet_Union"
    },
    {
      "id": "civilization-prc",
      "title": "History of the People's Republic of China",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_the_People's_Republic_of_China"
    },
    {
      "id": "civilization-india",
      "title": "History of India (1947–present)",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_India_(1947%E2%80%93present)"
    },
    {
      "id": "civilization-south-africa",
      "title": "History of South Africa",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_South_Africa"
    },
    {
      "id": "civilization-eu",
      "title": "History of the European Union",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_the_European_Union"
    },
    {
      "id": "civilization-australia",
      "title": "History of Australia",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_Australia"
    },
    {
      "id": "event-egypt-hieroglyphs",
      "title": "Egyptian hieroglyphs",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Egyptian_hieroglyphs"
    },
    {
      "id": "event-papyrus",
      "title": "Papyrus",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Papyrus"
    },
    {
      "id": "event-kot-diji",
      "title": "Kot Diji",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kot_Diji"
    },
    {
      "id": "event-liangzhu-emerges",
      "title": "Liangzhu culture",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Liangzhu_culture"
    },
    {
      "id": "event-sumer-temples",
      "title": "Uruk",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Uruk"
    },
    {
      "id": "event-ur-third",
      "title": "Third Dynasty of Ur",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Third_Dynasty_of_Ur"
    },
    {
      "id": "event-ur-nammu-law",
      "title": "Code of Ur-Nammu",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Code_of_Ur-Nammu"
    },
    {
      "id": "event-middle-kingdom",
      "title": "Middle Kingdom of Egypt",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Middle_Kingdom_of_Egypt"
    },
    {
      "id": "event-harappan-transition",
      "title": "Late Harappan",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Late_Harappan"
    },
    {
      "id": "event-knossos-palace",
      "title": "Knossos",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Knossos"
    },
    {
      "id": "event-new-kingdom",
      "title": "New Kingdom of Egypt",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/New_Kingdom_of_Egypt"
    },
    {
      "id": "event-shang-rise",
      "title": "Shang dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Shang_dynasty"
    },
    {
      "id": "event-oracle-bones",
      "title": "Oracle bone script",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Oracle_bone_script"
    },
    {
      "id": "event-hittite-kingdom",
      "title": "Hittites",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Hittites"
    },
    {
      "id": "event-san-lorenzo",
      "title": "San Lorenzo Tenochtitlán",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/San_Lorenzo_Tenochtitl%C3%A1n"
    },
    {
      "id": "event-zhou-conquest",
      "title": "Battle of Muye",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Battle_of_Muye"
    },
    {
      "id": "event-zhou-east",
      "title": "Eastern Zhou",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Eastern_Zhou"
    },
    {
      "id": "event-phoenician-alphabet",
      "title": "Phoenician alphabet",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Phoenician_alphabet"
    },
    {
      "id": "event-carthage-foundation",
      "title": "Carthage",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Carthage"
    },
    {
      "id": "event-lapita-voyages",
      "title": "Lapita culture",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Lapita_culture"
    },
    {
      "id": "event-cyrus-babylon",
      "title": "Fall of Babylon",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Fall_of_Babylon"
    },
    {
      "id": "event-persia-egypt",
      "title": "Battle of Pelusium (525 BC)",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Battle_of_Pelusium_(525_BC)"
    },
    {
      "id": "event-athens-reforms",
      "title": "Cleisthenes",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Cleisthenes"
    },
    {
      "id": "event-marathon",
      "title": "Battle of Marathon",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Battle_of_Marathon"
    },
    {
      "id": "event-confucius",
      "title": "Confucius",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Confucius"
    },
    {
      "id": "event-alexandria-founded",
      "title": "Alexandria",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Alexandria"
    },
    {
      "id": "event-alexandria-library",
      "title": "Library of Alexandria",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Library_of_Alexandria"
    },
    {
      "id": "event-maurya-founded",
      "title": "Chandragupta Maurya",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Chandragupta_Maurya"
    },
    {
      "id": "event-ashoka-edicts",
      "title": "Edicts of Ashoka",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Edicts_of_Ashoka"
    },
    {
      "id": "event-zhou-end",
      "title": "Zhou dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Zhou_dynasty"
    },
    {
      "id": "event-augustus",
      "title": "Augustus",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Augustus"
    },
    {
      "id": "event-ara-pacis",
      "title": "Ara Pacis",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Ara_Pacis"
    },
    {
      "id": "event-zhang-qian",
      "title": "Zhang Qian",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Zhang_Qian"
    },
    {
      "id": "event-carrhae",
      "title": "Battle of Carrhae",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Battle_of_Carrhae"
    },
    {
      "id": "event-teotihuacan-sun",
      "title": "Pyramid of the Sun",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Pyramid_of_the_Sun"
    },
    {
      "id": "event-antonine-plague",
      "title": "Antonine Plague",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Antonine_Plague"
    },
    {
      "id": "event-caracalla-citizenship",
      "title": "Constitutio Antoniniana",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Constitutio_Antoniniana"
    },
    {
      "id": "event-yellow-turbans",
      "title": "Yellow Turban Rebellion",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Yellow_Turban_Rebellion"
    },
    {
      "id": "event-kanishka",
      "title": "Kanishka",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kanishka"
    },
    {
      "id": "event-tikal-stela",
      "title": "Tikal",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Tikal"
    },
    {
      "id": "event-justinian-code",
      "title": "Corpus Juris Civilis",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Corpus_Juris_Civilis"
    },
    {
      "id": "event-hagia-sophia",
      "title": "Hagia Sophia",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Hagia_Sophia"
    },
    {
      "id": "event-aryabhata",
      "title": "Aryabhatiya",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Aryabhatiya"
    },
    {
      "id": "event-tikal-378",
      "title": "Siyaj Kʼakʼ",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Siyaj_K%CA%BCak%CA%BC"
    },
    {
      "id": "event-aksum-yemen",
      "title": "Kaleb of Axum",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kaleb_of_Axum"
    },
    {
      "id": "event-song-founded",
      "title": "Song dynasty",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Song_dynasty"
    },
    {
      "id": "event-bi-sheng",
      "title": "Bi Sheng",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Bi_Sheng"
    },
    {
      "id": "event-schism-1054",
      "title": "East–West Schism",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/East%E2%80%93West_Schism"
    },
    {
      "id": "event-brihadisvara",
      "title": "Brihadisvara Temple",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Brihadisvara_Temple"
    },
    {
      "id": "event-chola-maritime",
      "title": "Chola invasion of Srivijaya",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Chola_invasion_of_Srivijaya"
    },
    {
      "id": "event-mongol-founded",
      "title": "Genghis Khan",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Genghis_Khan"
    },
    {
      "id": "event-mongol-zhongdu",
      "title": "Battle of Zhongdu",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Battle_of_Zhongdu"
    },
    {
      "id": "event-zhu-xi",
      "title": "Zhu Xi",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Zhu_Xi"
    },
    {
      "id": "event-angkor-wat",
      "title": "Angkor Wat",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Angkor_Wat"
    },
    {
      "id": "event-magna-carta",
      "title": "Magna Carta",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Magna_Carta"
    },
    {
      "id": "event-zheng-he",
      "title": "Ming treasure voyages",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Ming_treasure_voyages"
    },
    {
      "id": "event-constantinople-1453",
      "title": "Fall of Constantinople",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Fall_of_Constantinople"
    },
    {
      "id": "event-mansa-musa",
      "title": "Mansa Musa",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Mansa_Musa"
    },
    {
      "id": "event-triple-alliance",
      "title": "Aztec Empire",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Aztec_Empire"
    },
    {
      "id": "event-maori-settlement",
      "title": "Māori history",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/M%C4%81ori_history"
    },
    {
      "id": "event-forbidden-city",
      "title": "Forbidden City",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Forbidden_City"
    },
    {
      "id": "event-vasco-india",
      "title": "Vasco da Gama",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Vasco_da_Gama"
    },
    {
      "id": "event-pachacuti",
      "title": "Pachacuti",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Pachacuti"
    },
    {
      "id": "event-tenochtitlan-fall",
      "title": "Fall of Tenochtitlan",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Fall_of_Tenochtitlan"
    },
    {
      "id": "event-ottoman-egypt",
      "title": "Ottoman–Mamluk War (1516–1517)",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Ottoman%E2%80%93Mamluk_War_(1516%E2%80%931517)"
    },
    {
      "id": "event-ricci-map",
      "title": "Kunyu Wanguo Quantu",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kunyu_Wanguo_Quantu"
    },
    {
      "id": "event-taj-mahal",
      "title": "Taj Mahal",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Taj_Mahal"
    },
    {
      "id": "event-east-india-company",
      "title": "East India Company",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/East_India_Company"
    },
    {
      "id": "event-sekigahara",
      "title": "Battle of Sekigahara",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Battle_of_Sekigahara"
    },
    {
      "id": "event-suleymaniye",
      "title": "Süleymaniye Mosque",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/S%C3%BCleymaniye_Mosque"
    },
    {
      "id": "event-kangxi-dictionary",
      "title": "Kangxi Dictionary",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Kangxi_Dictionary"
    },
    {
      "id": "event-aurangzeb-death",
      "title": "Aurangzeb",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Aurangzeb"
    },
    {
      "id": "event-genroku",
      "title": "Genroku",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Genroku"
    },
    {
      "id": "event-acts-union",
      "title": "Acts of Union 1707",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Acts_of_Union_1707"
    },
    {
      "id": "event-versailles-court",
      "title": "Palace of Versailles",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Palace_of_Versailles"
    },
    {
      "id": "event-first-opium-war",
      "title": "First Opium War",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/First_Opium_War"
    },
    {
      "id": "event-french-revolution",
      "title": "French Revolution",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/French_Revolution"
    },
    {
      "id": "event-industrial-revolution",
      "title": "Industrial Revolution",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Industrial_Revolution"
    },
    {
      "id": "event-us-independence",
      "title": "United States Declaration of Independence",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/United_States_Declaration_of_Independence"
    },
    {
      "id": "event-tanzimat",
      "title": "Tanzimat",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Tanzimat"
    },
    {
      "id": "event-taiping",
      "title": "Taiping Rebellion",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Taiping_Rebellion"
    },
    {
      "id": "event-great-exhibition",
      "title": "Great Exhibition",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Great_Exhibition"
    },
    {
      "id": "event-emancipation",
      "title": "Emancipation Proclamation",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Emancipation_Proclamation"
    },
    {
      "id": "event-meiji-restoration",
      "title": "Meiji Restoration",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Meiji_Restoration"
    },
    {
      "id": "event-waitangi",
      "title": "Treaty of Waitangi",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Treaty_of_Waitangi"
    },
    {
      "id": "event-xinhai",
      "title": "1911 Revolution",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/1911_Revolution"
    },
    {
      "id": "event-meiji-constitution",
      "title": "Meiji Constitution",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Meiji_Constitution"
    },
    {
      "id": "event-wright-flight",
      "title": "Wright brothers",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Wright_brothers"
    },
    {
      "id": "event-indian-congress",
      "title": "Indian National Congress",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Indian_National_Congress"
    },
    {
      "id": "event-mexican-revolution",
      "title": "Mexican Revolution",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Mexican_Revolution"
    },
    {
      "id": "event-china-war-1937",
      "title": "Second Sino-Japanese War",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Second_Sino-Japanese_War"
    },
    {
      "id": "event-un-founded",
      "title": "United Nations Conference on International Organization",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/United_Nations_Conference_on_International_Organization"
    },
    {
      "id": "event-sputnik",
      "title": "Sputnik 1",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Sputnik_1"
    },
    {
      "id": "event-india-independence",
      "title": "Partition of India",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Partition_of_India"
    },
    {
      "id": "event-paris-liberation",
      "title": "Liberation of Paris",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Liberation_of_Paris"
    },
    {
      "id": "event-china-wto",
      "title": "China and the World Trade Organization",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/China_and_the_World_Trade_Organization"
    },
    {
      "id": "event-india-reforms",
      "title": "Economic liberalisation in India",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Economic_liberalisation_in_India"
    },
    {
      "id": "event-south-africa-election",
      "title": "1994 South African general election",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/1994_South_African_general_election"
    },
    {
      "id": "event-euro-launched",
      "title": "History of the euro",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_the_euro"
    },
    {
      "id": "event-sydney-olympics",
      "title": "2000 Summer Olympics",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/2000_Summer_Olympics"
    },
    {
      "id": "event-change-five",
      "title": "Chang'e 5",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Chang'e_5"
    },
    {
      "id": "event-india-mars",
      "title": "Mars Orbiter Mission",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Mars_Orbiter_Mission"
    },
    {
      "id": "event-crew-dragon",
      "title": "Crew Dragon Demo-2",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Crew_Dragon_Demo-2"
    },
    {
      "id": "event-brexit",
      "title": "Brexit",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Brexit"
    },
    {
      "id": "event-uluru-climb",
      "title": "Uluru",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Uluru"
    },
    {
      "id": "event-naqada-two",
      "title": "Naqada II",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Naqada_II"
    },
    {
      "id": "event-mehrgarh-crafts",
      "title": "Mehrgarh",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Mehrgarh"
    },
    {
      "id": "event-djoser-pyramid",
      "title": "Pyramid of Djoser",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Pyramid_of_Djoser"
    },
    {
      "id": "event-an-lushan",
      "title": "An Lushan Rebellion",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/An_Lushan_Rebellion"
    },
    {
      "id": "event-verdun",
      "title": "Treaty of Verdun",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Treaty_of_Verdun"
    },
    {
      "id": "event-diamond-sutra",
      "title": "Diamond Sutra",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Diamond_Sutra"
    },
    {
      "id": "un-official",
      "title": "History of the United Nations",
      "publisher": "United Nations",
      "url": "https://www.un.org/en/about-us/history-of-the-un"
    },
    {
      "id": "wto-official",
      "title": "China and the WTO",
      "publisher": "World Trade Organization",
      "url": "https://www.wto.org/english/thewto_e/countries_e/china_e.htm"
    },
    {
      "id": "early-writing-reference",
      "title": "Proto-cuneiform",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/Proto-cuneiform"
    },
    {
      "id": "baghdad-reference",
      "title": "History of Baghdad",
      "publisher": "Wikipedia contributors",
      "url": "https://en.wikipedia.org/wiki/History_of_Baghdad"
    }
  ],
  "search": [
    {
      "snapshotId": "bce-3500",
      "civilizationId": "sumer",
      "title": {
        "zh": "苏美尔及乌鲁克文化",
        "en": "Sumer and Uruk culture"
      }
    },
    {
      "snapshotId": "bce-3500",
      "civilizationId": "egypt",
      "title": {
        "zh": "古埃及",
        "en": "Ancient Egypt"
      }
    },
    {
      "snapshotId": "bce-3500",
      "civilizationId": "indus",
      "title": {
        "zh": "印度河流域文化",
        "en": "Indus valley cultures"
      }
    },
    {
      "snapshotId": "bce-3500",
      "civilizationId": "sumer",
      "eventId": "uruk-urban",
      "title": {
        "zh": "乌鲁克时期的城市发展",
        "en": "Urban growth in the Uruk period"
      }
    },
    {
      "snapshotId": "bce-3500",
      "civilizationId": "sumer",
      "eventId": "early-writing",
      "title": {
        "zh": "早期书写的出现",
        "en": "Early writing emerges"
      }
    },
    {
      "snapshotId": "bce-3500",
      "civilizationId": "egypt",
      "eventId": "egypt-unification",
      "title": {
        "zh": "埃及早期王朝形成",
        "en": "Egyptian dynastic unification"
      }
    },
    {
      "snapshotId": "bce-3500",
      "civilizationId": "egypt",
      "eventId": "naqada-two",
      "title": {
        "zh": "涅伽达二期文化",
        "en": "Naqada II culture"
      }
    },
    {
      "snapshotId": "bce-3500",
      "civilizationId": "indus",
      "eventId": "mehrgarh-crafts",
      "title": {
        "zh": "梅尔加赫的农业与手工艺",
        "en": "Farming and crafts at Mehrgarh"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "sumer",
      "title": {
        "zh": "苏美尔及乌鲁克文化",
        "en": "Sumer and Uruk culture"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "egypt",
      "title": {
        "zh": "古埃及",
        "en": "Ancient Egypt"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "indus",
      "title": {
        "zh": "印度河流域文化",
        "en": "Indus valley cultures"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "liangzhu",
      "title": {
        "zh": "良渚文化",
        "en": "Liangzhu culture"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "egypt",
      "eventId": "egypt-hieroglyphs",
      "title": {
        "zh": "阿拜多斯的早期书写符号",
        "en": "Early writing signs at Abydos"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "egypt",
      "eventId": "papyrus",
      "title": {
        "zh": "纸草的早期使用",
        "en": "Early use of papyrus"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "indus",
      "eventId": "kot-diji",
      "title": {
        "zh": "科特迪吉阶段",
        "en": "The Kot Diji phase"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "liangzhu",
      "eventId": "liangzhu-emerges",
      "title": {
        "zh": "良渚区域社会形成",
        "en": "Liangzhu regional society"
      }
    },
    {
      "snapshotId": "bce-3000",
      "civilizationId": "sumer",
      "eventId": "sumer-temples",
      "title": {
        "zh": "乌鲁克的公共建筑",
        "en": "Public building at Uruk"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "sumer",
      "title": {
        "zh": "苏美尔及乌鲁克文化",
        "en": "Sumer and Uruk culture"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "egypt",
      "title": {
        "zh": "古埃及",
        "en": "Ancient Egypt"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "indus",
      "title": {
        "zh": "印度河流域文化",
        "en": "Indus valley cultures"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "liangzhu",
      "title": {
        "zh": "良渚文化",
        "en": "Liangzhu culture"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "sumer",
      "eventId": "sumer-city-states",
      "title": {
        "zh": "苏美尔城邦并立",
        "en": "Sumerian city-states"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "egypt",
      "eventId": "great-pyramid",
      "title": {
        "zh": "吉萨大金字塔建造",
        "en": "Construction of the Great Pyramid"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "indus",
      "eventId": "mature-harappan",
      "title": {
        "zh": "成熟哈拉帕城市体系",
        "en": "Mature Harappan urbanism"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "liangzhu",
      "eventId": "liangzhu-water",
      "title": {
        "zh": "良渚的水利与城市",
        "en": "Liangzhu waterworks and settlement"
      }
    },
    {
      "snapshotId": "bce-2500",
      "civilizationId": "egypt",
      "eventId": "djoser-pyramid",
      "title": {
        "zh": "左塞尔阶梯金字塔",
        "en": "Djoser’s Step Pyramid"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "sumer",
      "title": {
        "zh": "苏美尔及乌鲁克文化",
        "en": "Sumer and Uruk culture"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "egypt",
      "title": {
        "zh": "古埃及",
        "en": "Ancient Egypt"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "indus",
      "title": {
        "zh": "印度河流域文化",
        "en": "Indus valley cultures"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "minoan",
      "title": {
        "zh": "米诺斯文明",
        "en": "Minoan civilization"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "sumer",
      "eventId": "ur-third",
      "title": {
        "zh": "乌尔第三王朝",
        "en": "The Third Dynasty of Ur"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "sumer",
      "eventId": "ur-nammu-law",
      "title": {
        "zh": "乌尔纳姆法典",
        "en": "The laws of Ur-Nammu"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "egypt",
      "eventId": "middle-kingdom",
      "title": {
        "zh": "埃及中王国开始",
        "en": "Beginning of Egypt’s Middle Kingdom"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "indus",
      "eventId": "harappan-transition",
      "title": {
        "zh": "哈拉帕城市体系转变",
        "en": "Transformation of Harappan cities"
      }
    },
    {
      "snapshotId": "bce-2000",
      "civilizationId": "minoan",
      "eventId": "knossos-palace",
      "title": {
        "zh": "克诺索斯早期宫殿",
        "en": "Early palaces at Knossos"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "egypt",
      "title": {
        "zh": "古埃及",
        "en": "Ancient Egypt"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "shang",
      "title": {
        "zh": "商朝",
        "en": "Shang dynasty"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "hittite",
      "title": {
        "zh": "赫梯王国",
        "en": "Hittite kingdom"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "olmec",
      "title": {
        "zh": "奥尔梅克文明",
        "en": "Olmec civilization"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "egypt",
      "eventId": "new-kingdom",
      "title": {
        "zh": "埃及新王国开始",
        "en": "Beginning of Egypt’s New Kingdom"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "shang",
      "eventId": "shang-rise",
      "title": {
        "zh": "商代政治中心形成",
        "en": "Rise of Shang political centers"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "shang",
      "eventId": "oracle-bones",
      "title": {
        "zh": "甲骨文字的记录",
        "en": "Oracle-bone records"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "hittite",
      "eventId": "hittite-kingdom",
      "title": {
        "zh": "赫梯王国兴起",
        "en": "Rise of the Hittite kingdom"
      }
    },
    {
      "snapshotId": "bce-1500",
      "civilizationId": "olmec",
      "eventId": "san-lorenzo",
      "title": {
        "zh": "圣洛伦索的发展",
        "en": "Development of San Lorenzo"
      }
    },
    {
      "snapshotId": "bce-1000",
      "civilizationId": "zhou",
      "title": {
        "zh": "周代诸国",
        "en": "Zhou-era states"
      }
    },
    {
      "snapshotId": "bce-1000",
      "civilizationId": "phoenician",
      "title": {
        "zh": "腓尼基城邦",
        "en": "Phoenician cities"
      }
    },
    {
      "snapshotId": "bce-1000",
      "civilizationId": "lapita",
      "title": {
        "zh": "拉皮塔文化",
        "en": "Lapita culture"
      }
    },
    {
      "snapshotId": "bce-1000",
      "civilizationId": "zhou",
      "eventId": "zhou-conquest",
      "title": {
        "zh": "周取代商",
        "en": "Zhou replaces Shang"
      }
    },
    {
      "snapshotId": "bce-1000",
      "civilizationId": "zhou",
      "eventId": "zhou-east",
      "title": {
        "zh": "周王室东迁",
        "en": "The Zhou court moves east"
      }
    },
    {
      "snapshotId": "bce-1000",
      "civilizationId": "phoenician",
      "eventId": "phoenician-alphabet",
      "title": {
        "zh": "腓尼基字母传播",
        "en": "The Phoenician alphabet"
      }
    },
    {
      "snapshotId": "bce-1000",
      "civilizationId": "phoenician",
      "eventId": "carthage-foundation",
      "title": {
        "zh": "迦太基的传统建城年代",
        "en": "Traditional foundation of Carthage"
      }
    },
    {
      "snapshotId": "bce-1000",
      "civilizationId": "lapita",
      "eventId": "lapita-voyages",
      "title": {
        "zh": "拉皮塔文化的海上扩散",
        "en": "Lapita maritime expansion"
      }
    },
    {
      "snapshotId": "bce-0500",
      "civilizationId": "persia",
      "title": {
        "zh": "阿契美尼德王朝",
        "en": "Achaemenid Empire"
      }
    },
    {
      "snapshotId": "bce-0500",
      "civilizationId": "greek",
      "title": {
        "zh": "古希腊城邦",
        "en": "Greek city-states"
      }
    },
    {
      "snapshotId": "bce-0500",
      "civilizationId": "zhou",
      "title": {
        "zh": "周代诸国",
        "en": "Zhou-era states"
      }
    },
    {
      "snapshotId": "bce-0500",
      "civilizationId": "persia",
      "eventId": "cyrus-babylon",
      "title": {
        "zh": "居鲁士进入巴比伦",
        "en": "Cyrus takes Babylon"
      }
    },
    {
      "snapshotId": "bce-0500",
      "civilizationId": "persia",
      "eventId": "persia-egypt",
      "title": {
        "zh": "波斯征服埃及",
        "en": "Persian conquest of Egypt"
      }
    },
    {
      "snapshotId": "bce-0500",
      "civilizationId": "greek",
      "eventId": "athens-reforms",
      "title": {
        "zh": "克里斯提尼改革",
        "en": "Cleisthenes’ reforms"
      }
    },
    {
      "snapshotId": "bce-0500",
      "civilizationId": "greek",
      "eventId": "marathon",
      "title": {
        "zh": "马拉松战役",
        "en": "Battle of Marathon"
      }
    },
    {
      "snapshotId": "bce-0500",
      "civilizationId": "zhou",
      "eventId": "confucius",
      "title": {
        "zh": "孔子的生涯",
        "en": "The life of Confucius"
      }
    },
    {
      "snapshotId": "bce-0300",
      "civilizationId": "hellenistic",
      "title": {
        "zh": "马其顿与希腊化诸国",
        "en": "Macedonian and Hellenistic kingdoms"
      }
    },
    {
      "snapshotId": "bce-0300",
      "civilizationId": "maurya",
      "title": {
        "zh": "孔雀王朝",
        "en": "Maurya Empire"
      }
    },
    {
      "snapshotId": "bce-0300",
      "civilizationId": "zhou",
      "title": {
        "zh": "周代诸国",
        "en": "Zhou-era states"
      }
    },
    {
      "snapshotId": "bce-0300",
      "civilizationId": "hellenistic",
      "eventId": "alexandria-founded",
      "title": {
        "zh": "亚历山大里亚建城",
        "en": "Foundation of Alexandria"
      }
    },
    {
      "snapshotId": "bce-0300",
      "civilizationId": "hellenistic",
      "eventId": "alexandria-library",
      "title": {
        "zh": "亚历山大里亚的学术中心",
        "en": "Alexandria’s scholarly institutions"
      }
    },
    {
      "snapshotId": "bce-0300",
      "civilizationId": "maurya",
      "eventId": "maurya-founded",
      "title": {
        "zh": "孔雀王朝建立",
        "en": "Foundation of the Maurya dynasty"
      }
    },
    {
      "snapshotId": "bce-0300",
      "civilizationId": "maurya",
      "eventId": "ashoka-edicts",
      "title": {
        "zh": "阿育王铭文",
        "en": "Ashoka’s edicts"
      }
    },
    {
      "snapshotId": "bce-0300",
      "civilizationId": "zhou",
      "eventId": "zhou-end",
      "title": {
        "zh": "周王室结束",
        "en": "End of the Zhou royal house"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "rome",
      "title": {
        "zh": "罗马帝国",
        "en": "Roman Empire"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "han",
      "title": {
        "zh": "汉朝",
        "en": "Han dynasty"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "parthia",
      "title": {
        "zh": "安息帝国",
        "en": "Parthian Empire"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "teotihuacan",
      "title": {
        "zh": "特奥蒂瓦坎",
        "en": "Teotihuacan"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "rome",
      "eventId": "augustus",
      "title": {
        "zh": "奥古斯都与元首制",
        "en": "Augustus and the Principate"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "rome",
      "eventId": "ara-pacis",
      "title": {
        "zh": "和平祭坛落成",
        "en": "Dedication of the Ara Pacis"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "han",
      "eventId": "zhang-qian",
      "title": {
        "zh": "张骞出使西域",
        "en": "Zhang Qian travels west"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "parthia",
      "eventId": "carrhae",
      "title": {
        "zh": "卡莱战役",
        "en": "Battle of Carrhae"
      }
    },
    {
      "snapshotId": "ce-0001",
      "civilizationId": "teotihuacan",
      "eventId": "teotihuacan-sun",
      "title": {
        "zh": "太阳金字塔建设",
        "en": "Building the Pyramid of the Sun"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "rome",
      "title": {
        "zh": "罗马帝国",
        "en": "Roman Empire"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "han",
      "title": {
        "zh": "汉朝",
        "en": "Han dynasty"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "kushan",
      "title": {
        "zh": "贵霜帝国",
        "en": "Kushan Empire"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "maya",
      "title": {
        "zh": "玛雅诸城邦",
        "en": "Maya city-states"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "rome",
      "eventId": "antonine-plague",
      "title": {
        "zh": "安东尼瘟疫",
        "en": "The Antonine Plague"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "rome",
      "eventId": "caracalla-citizenship",
      "title": {
        "zh": "罗马公民权扩展",
        "en": "Roman citizenship extended"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "han",
      "eventId": "yellow-turbans",
      "title": {
        "zh": "黄巾起义",
        "en": "The Yellow Turban uprising"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "kushan",
      "eventId": "kanishka",
      "title": {
        "zh": "迦腻色伽时期",
        "en": "The age of Kanishka"
      }
    },
    {
      "snapshotId": "ce-0200",
      "civilizationId": "maya",
      "eventId": "tikal-stela",
      "title": {
        "zh": "蒂卡尔早期纪年碑",
        "en": "An early dated stela at Tikal"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "byzantine",
      "title": {
        "zh": "东罗马帝国",
        "en": "Byzantine Empire"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "gupta",
      "title": {
        "zh": "笈多王朝",
        "en": "Gupta Empire"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "maya",
      "title": {
        "zh": "玛雅诸城邦",
        "en": "Maya city-states"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "aksum",
      "title": {
        "zh": "阿克苏姆王国",
        "en": "Kingdom of Aksum"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "byzantine",
      "eventId": "justinian-code",
      "title": {
        "zh": "查士丁尼法典编纂",
        "en": "Justinian’s legal compilation"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "byzantine",
      "eventId": "hagia-sophia",
      "title": {
        "zh": "圣索菲亚大教堂重建",
        "en": "Rebuilding Hagia Sophia"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "gupta",
      "eventId": "aryabhata",
      "title": {
        "zh": "阿耶波多的数学与天文著作",
        "en": "Aryabhata’s mathematical astronomy"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "maya",
      "eventId": "tikal-378",
      "title": {
        "zh": "蒂卡尔的政治转折",
        "en": "Political change at Tikal"
      }
    },
    {
      "snapshotId": "ce-0500",
      "civilizationId": "aksum",
      "eventId": "aksum-yemen",
      "title": {
        "zh": "阿克苏姆跨越红海",
        "en": "Aksum crosses the Red Sea"
      }
    },
    {
      "snapshotId": "ce-0800",
      "civilizationId": "tang",
      "title": {
        "zh": "唐朝",
        "en": "Tang dynasty"
      }
    },
    {
      "snapshotId": "ce-0800",
      "civilizationId": "abbasid",
      "title": {
        "zh": "阿拔斯王朝",
        "en": "Abbasid Caliphate"
      }
    },
    {
      "snapshotId": "ce-0800",
      "civilizationId": "carolingian",
      "title": {
        "zh": "加洛林王朝",
        "en": "Carolingian realms"
      }
    },
    {
      "snapshotId": "ce-0800",
      "civilizationId": "abbasid",
      "eventId": "baghdad-founded",
      "title": {
        "zh": "巴格达建城",
        "en": "Foundation of Baghdad"
      }
    },
    {
      "snapshotId": "ce-0800",
      "civilizationId": "carolingian",
      "eventId": "charlemagne-crowned",
      "title": {
        "zh": "查理曼加冕",
        "en": "Charlemagne’s coronation"
      }
    },
    {
      "snapshotId": "ce-0800",
      "civilizationId": "tang",
      "eventId": "an-lushan",
      "title": {
        "zh": "安史之乱",
        "en": "The An Lushan Rebellion"
      }
    },
    {
      "snapshotId": "ce-0800",
      "civilizationId": "carolingian",
      "eventId": "verdun",
      "title": {
        "zh": "凡尔登条约",
        "en": "The Treaty of Verdun"
      }
    },
    {
      "snapshotId": "ce-0800",
      "civilizationId": "tang",
      "eventId": "diamond-sutra",
      "title": {
        "zh": "有纪年的金刚经印本",
        "en": "A dated printed Diamond Sutra"
      }
    },
    {
      "snapshotId": "ce-1000",
      "civilizationId": "song",
      "title": {
        "zh": "宋朝",
        "en": "Song dynasty"
      }
    },
    {
      "snapshotId": "ce-1000",
      "civilizationId": "byzantine",
      "title": {
        "zh": "东罗马帝国",
        "en": "Byzantine Empire"
      }
    },
    {
      "snapshotId": "ce-1000",
      "civilizationId": "chola",
      "title": {
        "zh": "朱罗王朝",
        "en": "Chola dynasty"
      }
    },
    {
      "snapshotId": "ce-1000",
      "civilizationId": "song",
      "eventId": "song-founded",
      "title": {
        "zh": "宋朝建立",
        "en": "Foundation of the Song dynasty"
      }
    },
    {
      "snapshotId": "ce-1000",
      "civilizationId": "song",
      "eventId": "bi-sheng",
      "title": {
        "zh": "毕昇的活字印刷",
        "en": "Bi Sheng’s movable type"
      }
    },
    {
      "snapshotId": "ce-1000",
      "civilizationId": "byzantine",
      "eventId": "schism-1054",
      "title": {
        "zh": "东西教会关系的裂痕",
        "en": "The East–West Schism"
      }
    },
    {
      "snapshotId": "ce-1000",
      "civilizationId": "chola",
      "eventId": "brihadisvara",
      "title": {
        "zh": "布里哈迪希瓦拉神庙",
        "en": "Brihadisvara Temple"
      }
    },
    {
      "snapshotId": "ce-1000",
      "civilizationId": "chola",
      "eventId": "chola-maritime",
      "title": {
        "zh": "朱罗的海上远征",
        "en": "Chola maritime expedition"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "mongol",
      "title": {
        "zh": "蒙古帝国",
        "en": "Mongol Empire"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "song",
      "title": {
        "zh": "宋朝",
        "en": "Song dynasty"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "khmer",
      "title": {
        "zh": "高棉帝国",
        "en": "Khmer Empire"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "england",
      "title": {
        "zh": "英格兰王国",
        "en": "Kingdom of England"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "mongol",
      "eventId": "mongol-founded",
      "title": {
        "zh": "蒙古帝国形成",
        "en": "Formation of the Mongol Empire"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "mongol",
      "eventId": "mongol-zhongdu",
      "title": {
        "zh": "蒙古军攻取中都",
        "en": "Mongol capture of Zhongdu"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "song",
      "eventId": "zhu-xi",
      "title": {
        "zh": "朱熹的学术活动",
        "en": "The scholarship of Zhu Xi"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "khmer",
      "eventId": "angkor-wat",
      "title": {
        "zh": "吴哥窟建设",
        "en": "Construction of Angkor Wat"
      }
    },
    {
      "snapshotId": "ce-1220",
      "civilizationId": "england",
      "eventId": "magna-carta",
      "title": {
        "zh": "大宪章",
        "en": "Magna Carta"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "ming",
      "title": {
        "zh": "明朝",
        "en": "Ming dynasty"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "ottoman",
      "title": {
        "zh": "奥斯曼帝国",
        "en": "Ottoman Empire"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "mali",
      "title": {
        "zh": "马里帝国",
        "en": "Mali Empire"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "mexica",
      "title": {
        "zh": "墨西加文明",
        "en": "Mexica civilization"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "maori",
      "title": {
        "zh": "毛利社会",
        "en": "Māori societies"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "ming",
      "eventId": "zheng-he",
      "title": {
        "zh": "郑和下西洋",
        "en": "The voyages of Zheng He"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "ottoman",
      "eventId": "constantinople-1453",
      "title": {
        "zh": "君士坦丁堡易主",
        "en": "The fall of Constantinople"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "mali",
      "eventId": "mansa-musa",
      "title": {
        "zh": "曼萨穆萨的朝觐",
        "en": "Mansa Musa’s pilgrimage"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "mexica",
      "eventId": "triple-alliance",
      "title": {
        "zh": "阿兹特克三方联盟",
        "en": "The Aztec Triple Alliance"
      }
    },
    {
      "snapshotId": "ce-1400",
      "civilizationId": "maori",
      "eventId": "maori-settlement",
      "title": {
        "zh": "波利尼西亚人定居新西兰",
        "en": "Polynesian settlement of New Zealand"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "ming",
      "title": {
        "zh": "明朝",
        "en": "Ming dynasty"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "portugal",
      "title": {
        "zh": "葡萄牙王国",
        "en": "Kingdom of Portugal"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "inca",
      "title": {
        "zh": "印加帝国",
        "en": "Inca Empire"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "mexica",
      "title": {
        "zh": "墨西加文明",
        "en": "Mexica civilization"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "ottoman",
      "title": {
        "zh": "奥斯曼帝国",
        "en": "Ottoman Empire"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "ming",
      "eventId": "forbidden-city",
      "title": {
        "zh": "紫禁城营建",
        "en": "Building the Forbidden City"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "portugal",
      "eventId": "vasco-india",
      "title": {
        "zh": "达伽马抵达印度",
        "en": "Vasco da Gama reaches India"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "inca",
      "eventId": "pachacuti",
      "title": {
        "zh": "帕查库蒂时期的印加扩张",
        "en": "Inca expansion under Pachacuti"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "mexica",
      "eventId": "tenochtitlan-fall",
      "title": {
        "zh": "特诺奇蒂特兰陷落",
        "en": "The fall of Tenochtitlan"
      }
    },
    {
      "snapshotId": "ce-1500",
      "civilizationId": "ottoman",
      "eventId": "ottoman-egypt",
      "title": {
        "zh": "埃及进入奥斯曼统治",
        "en": "Egypt under Ottoman rule"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "ming",
      "title": {
        "zh": "明朝",
        "en": "Ming dynasty"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "mughal",
      "title": {
        "zh": "莫卧儿帝国",
        "en": "Mughal Empire"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "england",
      "title": {
        "zh": "英格兰王国",
        "en": "Kingdom of England"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "azuchi",
      "title": {
        "zh": "安土桃山时期日本",
        "en": "Azuchi–Momoyama Japan"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "ottoman",
      "title": {
        "zh": "奥斯曼帝国",
        "en": "Ottoman Empire"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "ming",
      "eventId": "ricci-map",
      "title": {
        "zh": "坤舆万国全图",
        "en": "A Chinese-language map of the world"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "mughal",
      "eventId": "taj-mahal",
      "title": {
        "zh": "泰姬陵建设",
        "en": "Construction of the Taj Mahal"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "england",
      "eventId": "east-india-company",
      "title": {
        "zh": "英国东印度公司获特许",
        "en": "Charter of the East India Company"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "azuchi",
      "eventId": "sekigahara",
      "title": {
        "zh": "关原之战",
        "en": "Battle of Sekigahara"
      }
    },
    {
      "snapshotId": "ce-1600",
      "civilizationId": "ottoman",
      "eventId": "suleymaniye",
      "title": {
        "zh": "苏莱曼尼耶清真寺",
        "en": "Building the Süleymaniye Mosque"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "qing",
      "title": {
        "zh": "清朝",
        "en": "Qing dynasty"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "mughal",
      "title": {
        "zh": "莫卧儿帝国",
        "en": "Mughal Empire"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "edo",
      "title": {
        "zh": "德川幕府",
        "en": "Tokugawa shogunate"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "england",
      "title": {
        "zh": "英格兰王国",
        "en": "Kingdom of England"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "france",
      "title": {
        "zh": "法国",
        "en": "France"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "qing",
      "eventId": "kangxi-dictionary",
      "title": {
        "zh": "康熙字典刊行",
        "en": "Publication of the Kangxi Dictionary"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "mughal",
      "eventId": "aurangzeb-death",
      "title": {
        "zh": "奥朗则布去世",
        "en": "Death of Aurangzeb"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "edo",
      "eventId": "genroku",
      "title": {
        "zh": "元禄文化",
        "en": "Genroku urban culture"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "england",
      "eventId": "acts-union",
      "title": {
        "zh": "英格兰与苏格兰议会合并",
        "en": "Union of the English and Scottish parliaments"
      }
    },
    {
      "snapshotId": "ce-1700",
      "civilizationId": "france",
      "eventId": "versailles-court",
      "title": {
        "zh": "法国宫廷迁至凡尔赛",
        "en": "The French court moves to Versailles"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "qing",
      "title": {
        "zh": "清朝",
        "en": "Qing dynasty"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "france",
      "title": {
        "zh": "法国",
        "en": "France"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "britain",
      "title": {
        "zh": "英国",
        "en": "Great Britain and the UK"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "usa",
      "title": {
        "zh": "美国",
        "en": "United States"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "ottoman",
      "title": {
        "zh": "奥斯曼帝国",
        "en": "Ottoman Empire"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "qing",
      "eventId": "first-opium-war",
      "title": {
        "zh": "第一次鸦片战争",
        "en": "The First Opium War"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "france",
      "eventId": "french-revolution",
      "title": {
        "zh": "法国大革命",
        "en": "The French Revolution"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "britain",
      "eventId": "industrial-revolution",
      "title": {
        "zh": "英国工业革命",
        "en": "Britain’s Industrial Revolution"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "usa",
      "eventId": "us-independence",
      "title": {
        "zh": "美国独立宣言",
        "en": "The United States Declaration of Independence"
      }
    },
    {
      "snapshotId": "ce-1800",
      "civilizationId": "ottoman",
      "eventId": "tanzimat",
      "title": {
        "zh": "坦志麦特改革",
        "en": "The Tanzimat reforms"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "qing",
      "title": {
        "zh": "清朝",
        "en": "Qing dynasty"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "britain",
      "title": {
        "zh": "英国",
        "en": "Great Britain and the UK"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "usa",
      "title": {
        "zh": "美国",
        "en": "United States"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "edo",
      "title": {
        "zh": "德川幕府",
        "en": "Tokugawa shogunate"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "maori",
      "title": {
        "zh": "毛利社会",
        "en": "Māori societies"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "qing",
      "eventId": "taiping",
      "title": {
        "zh": "太平天国运动",
        "en": "The Taiping movement"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "britain",
      "eventId": "great-exhibition",
      "title": {
        "zh": "伦敦万国工业博览会",
        "en": "The Great Exhibition in London"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "usa",
      "eventId": "emancipation",
      "title": {
        "zh": "解放奴隶宣言生效",
        "en": "The Emancipation Proclamation takes effect"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "edo",
      "eventId": "meiji-restoration",
      "title": {
        "zh": "明治维新与幕府结束",
        "en": "The Meiji Restoration and the end of the shogunate"
      }
    },
    {
      "snapshotId": "ce-1850",
      "civilizationId": "maori",
      "eventId": "waitangi",
      "title": {
        "zh": "怀唐伊条约签署",
        "en": "Signing of the Treaty of Waitangi"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "qing",
      "title": {
        "zh": "清朝",
        "en": "Qing dynasty"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "japan",
      "title": {
        "zh": "近现代日本",
        "en": "Modern Japan"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "usa",
      "title": {
        "zh": "美国",
        "en": "United States"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "raj",
      "title": {
        "zh": "英属印度",
        "en": "British Raj"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "mexico",
      "title": {
        "zh": "墨西哥",
        "en": "Mexico"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "qing",
      "eventId": "xinhai",
      "title": {
        "zh": "辛亥革命",
        "en": "The Xinhai Revolution"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "japan",
      "eventId": "meiji-constitution",
      "title": {
        "zh": "明治宪法颁布",
        "en": "Promulgation of the Meiji Constitution"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "usa",
      "eventId": "wright-flight",
      "title": {
        "zh": "莱特兄弟的动力飞行",
        "en": "The Wright brothers’ powered flight"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "raj",
      "eventId": "indian-congress",
      "title": {
        "zh": "印度国民大会党成立",
        "en": "Foundation of the Indian National Congress"
      }
    },
    {
      "snapshotId": "ce-1900",
      "civilizationId": "mexico",
      "eventId": "mexican-revolution",
      "title": {
        "zh": "墨西哥革命",
        "en": "The Mexican Revolution"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "roc",
      "title": {
        "zh": "中华民国大陆时期",
        "en": "Republic of China, mainland period"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "usa",
      "title": {
        "zh": "美国",
        "en": "United States"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "ussr",
      "title": {
        "zh": "苏联",
        "en": "Soviet Union"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "raj",
      "title": {
        "zh": "英属印度",
        "en": "British Raj"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "france",
      "title": {
        "zh": "法国",
        "en": "France"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "roc",
      "eventId": "china-war-1937",
      "title": {
        "zh": "全面抗战时期",
        "en": "The full-scale Sino-Japanese War"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "usa",
      "eventId": "un-founded",
      "title": {
        "zh": "联合国在旧金山筹建",
        "en": "The United Nations conference in San Francisco"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "ussr",
      "eventId": "sputnik",
      "title": {
        "zh": "人造卫星进入轨道",
        "en": "Sputnik reaches orbit"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "raj",
      "eventId": "india-independence",
      "title": {
        "zh": "英属印度结束与分治",
        "en": "Independence and partition of British India"
      }
    },
    {
      "snapshotId": "ce-1945",
      "civilizationId": "france",
      "eventId": "paris-liberation",
      "title": {
        "zh": "巴黎解放",
        "en": "Liberation of Paris"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "prc",
      "title": {
        "zh": "中华人民共和国",
        "en": "People’s Republic of China"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "india",
      "title": {
        "zh": "独立后的印度",
        "en": "Independent India"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "south-africa",
      "title": {
        "zh": "南非",
        "en": "South Africa"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "eu",
      "title": {
        "zh": "欧洲联盟",
        "en": "European Union"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "australia",
      "title": {
        "zh": "澳大利亚联邦",
        "en": "Commonwealth of Australia"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "prc",
      "eventId": "china-wto",
      "title": {
        "zh": "中国加入世界贸易组织",
        "en": "China joins the WTO"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "india",
      "eventId": "india-reforms",
      "title": {
        "zh": "印度经济改革",
        "en": "India’s economic reforms"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "south-africa",
      "eventId": "south-africa-election",
      "title": {
        "zh": "南非首次普选",
        "en": "South Africa’s first universal-suffrage election"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "eu",
      "eventId": "euro-launched",
      "title": {
        "zh": "欧元启动",
        "en": "Launch of the euro"
      }
    },
    {
      "snapshotId": "ce-2000",
      "civilizationId": "australia",
      "eventId": "sydney-olympics",
      "title": {
        "zh": "悉尼奥运会",
        "en": "The Sydney Olympic Games"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "prc",
      "title": {
        "zh": "中华人民共和国",
        "en": "People’s Republic of China"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "india",
      "title": {
        "zh": "独立后的印度",
        "en": "Independent India"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "usa",
      "title": {
        "zh": "美国",
        "en": "United States"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "eu",
      "title": {
        "zh": "欧洲联盟",
        "en": "European Union"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "australia",
      "title": {
        "zh": "澳大利亚联邦",
        "en": "Commonwealth of Australia"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "prc",
      "eventId": "change-five",
      "title": {
        "zh": "嫦娥五号月球采样返回",
        "en": "Chang’e 5 returns lunar samples"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "india",
      "eventId": "india-mars",
      "title": {
        "zh": "印度火星探测器入轨",
        "en": "India’s Mars orbiter reaches its destination"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "usa",
      "eventId": "crew-dragon",
      "title": {
        "zh": "载人龙飞船首次载人飞行",
        "en": "Crew Dragon’s first crewed flight"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "eu",
      "eventId": "brexit",
      "title": {
        "zh": "英国退出欧洲联盟",
        "en": "The United Kingdom leaves the EU"
      }
    },
    {
      "snapshotId": "ce-2020",
      "civilizationId": "australia",
      "eventId": "uluru-climb",
      "title": {
        "zh": "乌鲁鲁停止攀登",
        "en": "Closure of the Uluru climb"
      }
    }
  ]
} satisfies Atlas
export default atlas
