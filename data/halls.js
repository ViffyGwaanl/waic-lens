window.WAIC_HALLS={
  "expo-h1":{"label":"H1","title":"世博展览馆 H1","image":"assets/floorplans/expo-h1.webp","venue":"世博展览馆","planType":"image","planLabel":"官方平面图"},
  "expo-h2":{"label":"H2","title":"世博展览馆 H2","image":"assets/floorplans/expo-h2.webp","venue":"世博展览馆","planType":"image","planLabel":"官方平面图"},
  "expo-h3":{"label":"H3","title":"世博展览馆 H3 · 机器人","image":"assets/floorplans/expo-h3.webp","venue":"世博展览馆","planType":"image","planLabel":"官方平面图"},
  "expo-h4":{"label":"H4","title":"世博展览馆 H4","image":"","venue":"世博展览馆","planType":"schematic","schema":"h4","planLabel":"全量编码导航图"},
  "westbund-x1":{"label":"西岸","title":"徐汇西岸 X1","image":"assets/floorplans/westbund-x1.webp","venue":"西岸国际会展中心","planType":"image","planLabel":"官方平面图"},
  "zhangjiang-z1":{"label":"海科厅","title":"张江科学会堂 · 海科厅 Z1","image":"assets/floorplans/zhangjiang-z1.webp","venue":"张江科学会堂","planType":"image","planLabel":"官方平面图"},
  "zhangjiang-z2":{"label":"张江厅","title":"张江科学会堂 · 张江厅 Z2","image":"assets/floorplans/zhangjiang-z2.webp","venue":"张江科学会堂","planType":"image","planLabel":"官方平面图"},
  "zhangjiang-other":{"label":"张江微展台","title":"张江科学会堂 · ZT 微展台","image":"","venue":"张江科学会堂","planType":"schematic","schema":"zt","planLabel":"全量编码导航图"},
  "expo-center":{"label":"世博中心","title":"世博中心 L / R 展区","image":"","venue":"世博中心","planType":"schematic","schema":"expo-center","planLabel":"全量编码导航图"},
  "other":{"label":"其他","title":"其他场馆 / 2F 展区","image":"","venue":"其他","planType":"schematic","schema":"other","planLabel":"展位导航图"}
};

/*
 * 在原始平面图中人工核对过的重点展位坐标（百分比）。
 * 未列出的展位由 app.js 按展位编码分区推算，不再使用随机哈希定位。
 */
window.WAIC_BOOTH_ANCHORS={
  "expo-h1":{
    "H1-A801":[79,25],"H1-A810":[64,25],"H1-A1105":[75,25],
    "H1-B101":[79,37],"H1-B107":[72,37],"H1-B116":[58,37],
    "H1-B801":[79,43],"H1-B807":[69,43],"H1-B817":[58,43],
    "H1-C101":[79,56],"H1-C117":[48,56],"H1-C120":[48,56],
    "H1-C701":[79,68],"H1-C807":[69,68],"H1-D109 区域":[16,84]
  },
  "expo-h2":{
    "H2-A101":[20,20],"H2-A308":[35,20],"H2-A516":[56,20],
    "H2-B101":[23,30],"H2-B111":[40,30],"H2-B125":[75,29],
    "H2-B401":[23,35],"H2-B516":[56,36],
    "H2-C101":[23,46],"H2-C109":[40,46],"H2-C117":[56,46],"H2-C1109":[40,61],
    "H2-D101":[23,73]
  },
  "expo-h3":{
    "H3-B317":[70,31],"H3-C101":[43,39],"H3-C108":[55,39],"H3-C116":[69,39],
    "H3-C210":[59,44],"H3-C601":[44,54],"H3-C616":[71,54],
    "H3-D409":[54,65],"H3-E101":[43,71],"H3-E122":[82,71]
  },
  "westbund-x1":{
    "X1A-101":[17,29],"X1A-106":[25,29],"X1A-301":[15,40],"X1A-304":[25,40],
    "X1A-505":[25,55],"X1A-701":[15,68],"X1A-705":[25,68],
    "X1B-101":[36,29],"X1B-103":[45,29],"X1B-107":[57,29],
    "X1B-301":[36,40],"X1B-303":[43,40],"X1B-305":[52,40],"X1B-307":[58,40],
    "X1B-501":[37,55],"X1B-701":[37,68],"X1B-704":[47,68],"X1B-706":[52,68],"X1B-709":[58,68],
    "X1B-804":[47,73],"X1B-806":[52,73],"X1B-809":[58,73],
    "X1C-107":[88,29],"X1C-309":[89,40],"X1C-503":[46,55],"X1C-505":[53,55],"X1C-507":[59,55],
    "X1C-605":[53,60],"X1C-701":[70,68],"X1C-901":[70,78]
  },
  "zhangjiang-z1":{
    "Z1A-601":[88,34],"Z1A-603":[80,34],"Z1A-608":[69,34],"Z1A-610":[53,34],
    "Z1B-101":[88,48],"Z1B-105":[72,48],"Z1B-107":[66,48],"Z1B-110":[52,48],
    "Z1C-101":[88,71]
  },
  "zhangjiang-z2":{
    "Z2A-101":[11,27],"Z2A-103":[19,27],"Z2A-107":[34,27],"Z2A-109":[43,27],
    "Z2A-509":[43,76],"Z2A-803":[74,78],
    "Z2B-101":[55,27],"Z2B-103":[63,27],"Z2B-107":[78,27],"Z2B-109":[87,27]
  }
};
