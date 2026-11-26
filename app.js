const FLOWERS = [
  // 主花与配花 (13)
  {
    id: "sunflower",
    name: "向日葵",
    cat: "flower",
    tags: ["bloom", "warm"],
    src: "assets/flowers/sunflower.png",
    width: 112,
    lang: "沉默的爱、信念与向阳而生",
    intro: "自带阳光感的主花，插在花束中心能立刻定下温暖明亮的基调。",
  },
  {
    id: "rose",
    name: "粉玫瑰",
    cat: "flower",
    tags: ["bloom", "romantic"],
    src: "assets/flowers/rose.png",
    width: 108,
    lang: "温柔的爱意与初恋般的悸动",
    intro: "层叠饱满的柔粉色花瓣，无论单支独放还是搭配浅色配花都很耐看。",
  },
  {
    id: "peony",
    name: "酒红牡丹",
    cat: "flower",
    tags: ["bloom", "autumn", "romantic"],
    src: "assets/flowers/peony.png",
    width: 114,
    lang: "浓情、优雅与丰盈的祝福",
    intro: "浓郁的复古酒红色调，能为浅色系花束压住视觉重心、增添高级感。",
  },
  {
    id: "tulip",
    name: "珊瑚郁金香",
    cat: "flower",
    tags: ["bloom", "warm", "romantic"],
    src: "assets/flowers/tulip.png",
    width: 78,
    lang: "永恒的祝福与热烈的告白",
    intro: "修长舒展的杯状花型，适合错落插在花瓶两侧制造轻盈线条感。",
  },
  {
    id: "hydrangea",
    name: "蓝绣球",
    cat: "flower",
    tags: ["bloom", "cool"],
    src: "assets/flowers/hydrangea.png",
    width: 124,
    lang: "希望、团聚与美满",
    intro: "蓬松的粉蓝色大花球，一两支就能撑起花束体积，作打底主花极佳。",
  },
  {
    id: "freesia",
    name: "小苍兰",
    cat: "flower",
    tags: ["warm", "pastoral", "airy"],
    src: "assets/flowers/freesia.png",
    width: 96,
    lang: "纯洁、恬淡与幸福的微风",
    intro: "枝头呈自然弯弧的小花串，自带优雅香氛气质，适合点缀在花束边缘。",
  },
  {
    id: "chamomile",
    name: "洋甘菊",
    cat: "flower",
    tags: ["cool", "pastoral", "airy"],
    src: "assets/flowers/chamomile.png",
    width: 122,
    lang: "逆境中的力量与温柔陪伴",
    intro: "小巧灵动的白瓣黄芯，是营造法式田园和自然感花束的万能配花。",
  },
  {
    id: "calla_lily",
    name: "马蹄莲",
    cat: "flower",
    tags: ["bloom", "cool"],
    src: "assets/flowers/calla_lily.png",
    width: 82,
    lang: "纯洁无瑕与虔诚的守护",
    intro: "极简利落的流线型花苞，自带清冷高级感，适合现代简约插花。",
  },
  {
    id: "poppy",
    name: "虞美人",
    cat: "flower",
    tags: ["bloom", "warm", "pastoral"],
    src: "assets/flowers/poppy.svg",
    width: 88,
    lang: "生机、安慰与随风摇曳的诗意",
    intro: "薄如蝉翼的杏橘色花瓣配细长花茎，高高探出瓶口时最有灵气。",
  },
  {
    id: "ranunculus",
    name: "洋牡丹",
    cat: "flower",
    tags: ["bloom", "romantic", "warm"],
    src: "assets/flowers/ranunculus.svg",
    width: 96,
    lang: "迷人的魅力与如期而至的温柔",
    intro: "花瓣比玫瑰更细密层叠，圆润可爱的蜜桃色调让花束更有少女感。",
  },
  {
    id: "anemone",
    name: "银莲花",
    cat: "flower",
    tags: ["bloom", "cool"],
    src: "assets/flowers/anemone.svg",
    width: 94,
    lang: "期待、真诚与不期而遇",
    intro: "洁白花瓣映衬深邃墨蓝花芯，在柔和花束里能瞬间抓人眼球。",
  },
  {
    id: "delphinium",
    name: "飞燕草",
    cat: "flower",
    tags: ["cool", "airy"],
    src: "assets/flowers/delphinium.svg",
    width: 92,
    lang: "轻盈、自由与清明的心境",
    intro: "高挑的天蓝色花序，插在后排能轻松拉出花艺作品的纵向高度。",
  },
  {
    id: "lavender",
    name: "薰衣草",
    cat: "flower",
    tags: ["pastoral", "airy", "autumn"],
    src: "assets/flowers/lavender.png",
    width: 52,
    lang: "等待爱情与宁静的呼吸",
    intro: "细长紫蓝花穗，用来勾勒花束外轮廓或增添乡野气息非常合适。",
  },

  // 观赏草与叶材 (9)
  {
    id: "feather_reed",
    name: "拂子茅",
    cat: "grass",
    tags: ["grass", "autumn", "airy"],
    src: "assets/flowers/feather_reed.svg",
    width: 92,
    lang: "旷野之风与松弛感",
    intro: "轻盈蓬松的麦金色羽毛状观赏草，能打破传统花束的圆整感，仙气十足。",
  },
  {
    id: "fountain_grass",
    name: "狼尾草",
    cat: "grass",
    tags: ["grass", "autumn"],
    src: "assets/flowers/fountain_grass.svg",
    width: 92,
    lang: "坚韧、自由与秋日私语",
    intro: "毛茸茸的紫褐色穗状观赏草，和暖色花朵搭配会非常有油画质感。",
  },
  {
    id: "oat_grass",
    name: "燕麦草",
    cat: "grass",
    tags: ["grass", "pastoral", "warm"],
    src: "assets/flowers/oat_grass.svg",
    width: 98,
    lang: "丰收的喜悦与自然野趣",
    intro: "低垂摇曳的青金色燕麦小穗，让整瓶花仿佛刚从清晨草坡采回。",
  },
  {
    id: "pampas",
    name: "芦苇穗",
    cat: "grass",
    tags: ["grass", "autumn"],
    src: "assets/flowers/pampas.png",
    width: 92,
    lang: "温柔守望与岁月静好",
    intro: "蓬软的奶咖色芒草与兔尾草组合，秋冬氛围感和韩系花束的灵魂搭档。",
  },
  {
    id: "eucalyptus",
    name: "尤加利",
    cat: "grass",
    tags: ["foliage", "cool"],
    src: "assets/flowers/eucalyptus.png",
    width: 108,
    lang: "恩赐、回忆与沉静的力量",
    intro: "自带灰调的鼠尾草绿圆叶，是最经典的“万能打底叶材”，怎么插都高级。",
  },
  {
    id: "olive",
    name: "橄榄枝",
    cat: "grass",
    tags: ["foliage", "pastoral"],
    src: "assets/flowers/olive.png",
    width: 106,
    lang: "和平、安宁与长久之约",
    intro: "修长的银绿叶片缀着小巧橄榄果，自带地中海阳光下的松弛感。",
  },
  {
    id: "fern",
    name: "蕨叶",
    cat: "grass",
    tags: ["foliage"],
    src: "assets/flowers/fern.svg",
    width: 98,
    lang: "诚实、信赖与森林气息",
    intro: "对称展开的羽状翠绿叶片，适合垫在花束底层铺出饱满绿意。",
  },
  {
    id: "dusty_miller",
    name: "银叶菊",
    cat: "grass",
    tags: ["foliage", "cool", "autumn"],
    src: "assets/flowers/dusty_miller.svg",
    width: 96,
    lang: "收获、细腻与冬日暖霜",
    intro: "表面覆着一层银白绒毛的莫兰迪灰绿叶，能柔和所有艳丽花色。",
  },
  {
    id: "monstera",
    name: "龟背竹叶",
    cat: "grass",
    tags: ["foliage"],
    src: "assets/flowers/monstera.svg",
    width: 108,
    lang: "健康长寿与热烈的生命力",
    intro: "极具雕塑感的大片裂叶，只放一两片就能营造热带自然架构感。",
  },

  // 果枝与配材干花 (4) -> 总计 26 种植物
  {
    id: "babysbreath",
    name: "满天星",
    cat: "dried",
    tags: ["airy", "romantic", "cool"],
    src: "assets/flowers/babysbreath.png",
    width: 112,
    lang: "甘愿做配角的纯真守候",
    intro: "如云雾般细碎的白色小花，填补花束空隙时能带来梦幻朦胧感。",
  },
  {
    id: "billy_balls",
    name: "黄金球",
    cat: "dried",
    tags: ["warm", "autumn", "airy"],
    src: "assets/flowers/billy_balls.png",
    width: 122,
    lang: "永远幸福与跳跃的童心",
    intro: "圆滚滚的亮黄色小绒球与金合欢组合，既有鲜花活力又可作干花长存。",
  },
  {
    id: "hypericum",
    name: "红豆果枝",
    cat: "dried",
    tags: ["autumn", "warm"],
    src: "assets/flowers/hypericum.svg",
    width: 94,
    lang: "相思、喜悦与热忱的心",
    intro: "饱满圆润的朱红浆果，在素雅花束里点缀一枝就能点亮视觉焦点。",
  },
  {
    id: "cotton",
    name: "棉花枝",
    cat: "dried",
    tags: ["autumn", "cool"],
    src: "assets/flowers/cotton.svg",
    width: 94,
    lang: "珍惜眼前人与温暖抱抱",
    intro: "毛茸茸的雪白棉桃配质朴褐枝，自带治愈系冬日暖意。",
  },
];

const ORDERS = [
  {
    id: "ord_1",
    customer: "小满",
    avatar: "满",
    desc: "朋友今天第一天入职，想送她一束明亮阳光的花束，加点观赏草显得不那么拘谨~",
    containerType: "wrap",
    minStems: 5,
    checks: [
      { tag: "warm", label: "暖色阳光花" },
      { tag: "grass", label: "观赏草" },
    ],
    replyGreat: "哇！这束花就像把早上的阳光打包送给了她，观赏草的线条也太灵动了，朋友一定超开心！",
    replyGood: "花束整体很温暖呢！如果下次再多搭一点暖色花或观赏草就更完美啦~",
  },
  {
    id: "ord_2",
    customer: "林阿姨",
    avatar: "林",
    desc: "家里窗台空空的，想要一瓶清冷素雅的花瓶插花，有蓝白色系花朵和绿叶就好。",
    containerType: "vase",
    minStems: 4,
    checks: [
      { tag: "cool", label: "蓝/白素雅花" },
      { tag: "foliage", label: "绿叶打底" },
    ],
    replyGreat: "真雅致呀！摆在窗台上看着心情都静下来了，绿叶衬得蓝白小花特别清爽。",
    replyGood: "挺好看的，清清爽爽的！再加点蓝白小花或绿叶层次会更丰富。",
  },
  {
    id: "ord_3",
    customer: "阿星",
    avatar: "星",
    desc: "和对象在一起两周年，想要浪漫温柔的粉色系花束，最好有轻盈配花点缀。",
    containerType: "wrap",
    minStems: 5,
    checks: [
      { tag: "romantic", label: "浪漫粉花" },
      { tag: "airy", label: "轻盈配花" },
    ],
    replyGreat: "太温柔了！包装纸和粉色花朵配得刚刚好，配花像云雾一样浪漫，感谢花艺师！",
    replyGood: "很有心意的一束花！再加一点粉色主花或满天星这类轻盈配花会更有纪念日气氛。",
  },
  {
    id: "ord_4",
    customer: "程老师",
    avatar: "程",
    desc: "书桌需要一点秋冬复古感，用花瓶插几枝果枝/干花和观赏草，越松弛越好。",
    containerType: "vase",
    minStems: 4,
    checks: [
      { tag: "autumn", label: "秋冬/果枝干花" },
      { tag: "grass", label: "观赏草" },
    ],
    replyGreat: "正是我想要的油画静物感！不刻意规整，却很有秋日书房的松弛呼吸感。",
    replyGood: "味道很不错，如果能再补一枝观赏草或干花果枝，秋冬氛围就拉满了。",
  },
  {
    id: "ord_5",
    customer: "小夏",
    avatar: "夏",
    desc: "这周好累呀，想用花瓶给自己插一束法式田园风小花，洋甘菊、小苍兰和绿叶都很喜欢！",
    containerType: "vase",
    minStems: 5,
    checks: [
      { tag: "pastoral", label: "田园风小花" },
      { tag: "foliage", label: "绿叶" },
    ],
    replyGreat: "天呐，仿佛闻到了清晨草坡的微风！谢谢你帮我把疲惫都治愈了。",
    replyGood: "很可爱的一瓶小花！再多加一两支田园风配花或绿叶就更饱满啦。",
  },
  {
    id: "ord_6",
    customer: "花店店长",
    avatar: "店",
    desc: "今日特邀命题「温柔与野趣」：不限容器，搭配出 6 支以上包含主花与观赏草的作品吧！",
    containerType: "any",
    minStems: 6,
    checks: [
      { tag: "bloom", label: "主花" },
      { tag: "grass", label: "观赏草" },
    ],
    replyGreat: "主花稳重、观赏草灵动，高低错落的层次感非常专业，完全可以摆在橱窗 C 位了！",
    replyGood: "很有想法的尝试！再多丰富几支主花或观赏草，作品会更有张力。",
  },
];

const CONTAINERS = [
  {
    id: "ceramic",
    name: "奶白陶罐",
    typeLabel: "花瓶",
    isWrap: false,
    back: "assets/vases/vase_ceramic_back.png",
    front: "assets/vases/vase_ceramic_front.png",
  },
  {
    id: "glass",
    name: "琥珀玻璃瓶",
    typeLabel: "花瓶",
    isWrap: false,
    back: "assets/vases/vase_glass_back.png",
    front: "assets/vases/vase_glass_front.png",
  },
  {
    id: "pitcher",
    name: "鼠尾草陶壶",
    typeLabel: "花瓶",
    isWrap: false,
    back: "assets/vases/vase_pitcher_back.png",
    front: "assets/vases/vase_pitcher_front.png",
  },
  {
    id: "wrap_kraft",
    name: "牛皮纸麻绳",
    typeLabel: "花束包装",
    isWrap: true,
    back: "assets/vases/wrap_kraft_back.png",
    front: "assets/vases/wrap_kraft_front.png",
  },
  {
    id: "wrap_linen",
    name: "奶白丝带纸",
    typeLabel: "花束包装",
    isWrap: true,
    back: "assets/vases/wrap_linen_back.svg",
    front: "assets/vases/wrap_linen_front.svg",
  },
];

const BACKGROUNDS = [
  { id: "table", name: "晨光木桌", src: "assets/bg_table.jpg" },
  { id: "linen", name: "暮色亚麻", src: "assets/bg_linen.jpg" },
  { id: "greenhouse", name: "阳光花房", src: "assets/bg_greenhouse.svg" },
  { id: "rainy", name: "雨夜窗台", src: "assets/bg_rainy.svg" },
  { id: "gingham", name: "格纹野餐", src: "assets/bg_gingham.svg" },
];

const NOTES = [
  "把温柔插进日常里",
  "愿你今天也有好心情",
  "每一朵花都在认真发光",
  "慢下来，听风与花开的声音",
  "送给自己的一束小确幸",
  "日子平淡，有花便好",
];

const MBTI_PROFILES = {
  INFP: { title: "旷野芦苇诗人", aura: "松弛 · 旷野浪漫", desc: "你习惯把心事藏在风吹过的草穗里，看似安静，内心却有一整座温柔的秘密花园。" },
  ENFP: { title: "向日葵发光体", aura: "明媚 · 自由跳跃", desc: "永远对世界保持好奇与热忱，哪怕只是一束随手插的小花，也要自带阳光。" },
  INFJ: { title: "暮色银莲观察者", aura: "深邃 · 温柔留白", desc: "克制而深情，懂得欣赏留白与细节，总能一眼看出花束里最安静的灵魂。" },
  ENFJ: { title: "暖阳花束主理人", aura: "温暖 · 治愈共情", desc: "天生懂得照料别人的情绪，你的每一束花都像一封写给世界的温柔回信。" },
  INTJ: { title: "极简马蹄莲建筑师", aura: "克制 · 极简秩序", desc: "不爱繁复堆砌，追求线条、高度与留白的精准平衡，高级感藏在克制里。" },
  ENTJ: { title: "酒红牡丹策展人", aura: "果断 · 浓烈主调", desc: "有主见又大气，敢用最浓烈的主花定调，把每一支配草都安排在恰当的位置。" },
  INTP: { title: "植物标本学者", aura: "奇趣 · 独立结构", desc: "比起大众审美，你更着迷于少见叶材与独特结构的组合，自在又独立。" },
  ENTP: { title: "奇思妙想花艺玩家", aura: "灵动 · 打破常规", desc: "从不被规则束缚，总能把看似不搭的花与草玩出令人惊喜的新花样。" },
  ISFJ: { title: "法式洋甘菊守护者", aura: "恬淡 · 安稳日常", desc: "细腻、温和而长情，偏爱柔和耐看的色调，把平淡日子插出安稳的仪式感。" },
  ESFJ: { title: "粉玫瑰派对主人", aura: "丰盈 · 浪漫满怀", desc: "温暖又合群，喜欢饱满丰盈的花束，总想把最好的祝福包进丝带里送给身边人。" },
  ISTJ: { title: "陶罐尤加利匠人", aura: "沉稳 · 经典秩序", desc: "沉稳可靠，尊重经典与秩序，哪怕只有三五支花也能插得端正又耐看。" },
  ESTJ: { title: "经典玫瑰陈列师", aura: "利落 · 主次分明", desc: "讲究主次分明与清晰结构，你的作品总是大气、利落、绝不拖泥带水。" },
  ISFP: { title: "林间蕨叶漫游者", aura: "随性 · 自然呼吸", desc: "对色彩与质感有天生的敏锐，随手一放的弧度，都是此时此刻最真实的心境。" },
  ESFP: { title: "黄金球造梦家", aura: "鲜活 · 明亮欢喜", desc: "热爱明亮色彩与饱满生命力，有你在的花店永远充满笑声与雀跃。" },
  ISTP: { title: "冷调玻璃调香师", aura: "清冷 · 利落松弛", desc: "话不多但极有审美，偏爱干净利落的枝条与透明容器，越简单越有力量。" },
  ESTP: { title: "热带龟背竹冒险家", aura: "张力 · 热烈直接", desc: "鲜明、直接、充满张力，敢于打破常规，让整瓶花瞬间成为视觉焦点。" },
};

const INTRO_STEPS = [
  {
    step: "STEP 1 / 3 · 今日花店光线",
    question: "推开花店门，你今天更想坐在哪个角落？",
    options: [
      {
        title: "晨光木桌",
        sub: "阳光斜斜照进来，明亮又清醒",
        apply: () => {
          state.bgIndex = 0;
          state.introTraits.ei = 2; // E
        },
      },
      {
        title: "暮色窗台",
        sub: "一盏暖色台灯，安静而私密",
        apply: () => {
          state.bgIndex = 1;
          state.introTraits.ei = -2; // I
        },
      },
    ],
  },
  {
    step: "STEP 2 / 3 · 选择容器质感",
    question: "想把今天的心情装进哪种容器里？",
    options: [
      {
        title: "极简花瓶",
        sub: "陶瓷或玻璃器皿，摆在桌面很有秩序",
        apply: () => {
          state.containerIndex = 0;
          state.introTraits.tf = 2; // T
        },
      },
      {
        title: "手作花束包装",
        sub: "牛皮纸与丝带，像一封待寄出的信",
        apply: () => {
          state.containerIndex = 3;
          state.introTraits.tf = -2; // F
        },
      },
    ],
  },
  {
    step: "STEP 3 / 3 · 第一眼植物直觉",
    question: "先拿一把打底的植物吧？",
    options: [
      {
        title: "经典主花",
        sub: "玫瑰、绣球或向日葵，饱满踏实",
        apply: () => {
          state.category = "flower";
          state.introTraits.sn = 2; // S
        },
      },
      {
        title: "观赏草与野趣枝叶",
        sub: "狼尾草、拂子茅与尤加利，随风摇曳",
        apply: () => {
          state.category = "grass";
          state.introTraits.sn = -2; // N
        },
      },
    ],
  },
];

const PAINTING_PALETTES = [
  {
    id: "vangogh",
    title: "梵高《向日葵》",
    sub: "炽热金黄与麦田暖意",
    colors: ["#E9A825", "#F6D365", "#C97B36", "#7E9158", "#FAF5EC"],
    matches: ["sunflower", "billy_balls", "oat_grass", "freesia", "feather_reed", "poppy"],
  },
  {
    id: "monet",
    title: "莫奈《睡莲》",
    sub: "晨雾水波与蓝紫微光",
    colors: ["#8FB5DC", "#A89BC8", "#E4EDF5", "#8FA896", "#F3C8C4"],
    matches: ["hydrangea", "delphinium", "lavender", "anemone", "babysbreath", "eucalyptus", "dusty_miller", "rose"],
  },
  {
    id: "morandi",
    title: "莫兰迪《静物》",
    sub: "克制灰调与温柔大地",
    colors: ["#D8C9B8", "#9FA99B", "#C8B0A0", "#EDE6DA", "#7A6A5C"],
    matches: ["pampas", "cotton", "eucalyptus", "olive", "dusty_miller", "feather_reed", "calla_lily"],
  },
  {
    id: "renoir",
    title: "雷诺阿《春日花束》",
    sub: "蓬松粉杏与法式田园",
    colors: ["#F0A89E", "#F7D0B5", "#FAF6EE", "#7B9967", "#C96A63"],
    matches: ["rose", "ranunculus", "tulip", "chamomile", "peony", "fern", "babysbreath"],
  },
];

const STORAGE_KEY = "cozy_flower_mvp_v3";

const state = {
  containerIndex: 0,
  bgIndex: 0,
  category: "all",
  stems: [],
  selectedId: null,
  soundEnabled: true,
  nextId: 1,
  orderMode: false,
  orderIndex: 0,
  completedOrders: 0,
  paletteMode: false,
  paletteIndex: 0,
  introDone: false,
  introTraits: { ei: 0, sn: 0, tf: 0 },
};

const undoStack = [];
const MAX_UNDO = 15;

// DOM refs
const gameStage = document.getElementById("gameStage");
const stageBg = document.getElementById("stageBg");
const vaseBack = document.getElementById("vaseBack");
const vaseFront = document.getElementById("vaseFront");
const flowersContainer = document.getElementById("flowersContainer");
const flowerTray = document.getElementById("flowerTray");
const categoryTabs = document.getElementById("categoryTabs");
const btnTrayLeft = document.getElementById("btnTrayLeft");
const btnTrayRight = document.getElementById("btnTrayRight");
const flowerToolbar = document.getElementById("flowerToolbar");
const auraBadge = document.getElementById("auraBadge");
const stemCountEl = document.getElementById("stemCount");
const btnRetakeTest = document.getElementById("btnRetakeTest");
const introModal = document.getElementById("introModal");
const introStepLabel = document.getElementById("introStepLabel");
const introQuestion = document.getElementById("introQuestion");
const introOptions = document.getElementById("introOptions");
const btnSkipIntro = document.getElementById("btnSkipIntro");
const cardMbtiCode = document.getElementById("cardMbtiCode");
const cardMbtiDesc = document.getElementById("cardMbtiDesc");
const hintToast = document.getElementById("hintToast");
const btnSwitchVase = document.getElementById("btnSwitchVase");
const btnSwitchBg = document.getElementById("btnSwitchBg");
const pickerPopover = document.getElementById("pickerPopover");
const pickerTitle = document.getElementById("pickerTitle");
const pickerGrid = document.getElementById("pickerGrid");
const btnClosePicker = document.getElementById("btnClosePicker");
const botanicalCard = document.getElementById("botanicalCard");
const botanicalName = document.getElementById("botanicalName");
const botanicalLang = document.getElementById("botanicalLang");
const botanicalIntro = document.getElementById("botanicalIntro");
const btnCloseBotanical = document.getElementById("btnCloseBotanical");
const btnSound = document.getElementById("btnSound");
const soundIcon = document.getElementById("soundIcon");
const btnMoreMenu = document.getElementById("btnMoreMenu");
const moreMenuPopover = document.getElementById("moreMenuPopover");
const btnBreeze = document.getElementById("btnBreeze");
const btnPaletteMode = document.getElementById("btnPaletteMode");
const paletteModeLabel = document.getElementById("paletteModeLabel");
const paletteBanner = document.getElementById("paletteBanner");
const paletteName = document.getElementById("paletteName");
const paletteSub = document.getElementById("paletteSub");
const swatchRow = document.getElementById("swatchRow");
const paletteProgress = document.getElementById("paletteProgress");
const btnNextPalette = document.getElementById("btnNextPalette");
const btnClosePalette = document.getElementById("btnClosePalette");
const btnUndo = document.getElementById("btnUndo");
const btnClear = document.getElementById("btnClear");
const btnSaveCard = document.getElementById("btnSaveCard");
const btnOrderMode = document.getElementById("btnOrderMode");
const orderModeLabel = document.getElementById("orderModeLabel");
const orderBanner = document.getElementById("orderBanner");
const orderAvatar = document.getElementById("orderAvatar");
const orderCustomerName = document.getElementById("orderCustomerName");
const orderScoreBadge = document.getElementById("orderScoreBadge");
const orderDesc = document.getElementById("orderDesc");
const orderChecks = document.getElementById("orderChecks");
const btnNextOrder = document.getElementById("btnNextOrder");
const btnSubmitOrder = document.getElementById("btnSubmitOrder");
const orderResultModal = document.getElementById("orderResultModal");
const btnCloseResult = document.getElementById("btnCloseResult");
const resultTitle = document.getElementById("resultTitle");
const resultStars = document.getElementById("resultStars");
const resultReply = document.getElementById("resultReply");
const btnResultCard = document.getElementById("btnResultCard");
const btnResultNext = document.getElementById("btnResultNext");
const cardModal = document.getElementById("cardModal");
const btnCloseModal = document.getElementById("btnCloseModal");
const cardCanvas = document.getElementById("cardCanvas");
const cardPreviewImg = document.getElementById("cardPreviewImg");
const cardNoteInput = document.getElementById("cardNoteInput");
const btnRandomNote = document.getElementById("btnRandomNote");
const btnDownloadCard = document.getElementById("btnDownloadCard");

// Web Audio synthesized cozy sounds
let audioCtx = null;
function playTone(freq = 520, duration = 0.09, type = "sine", gainVal = 0.08) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Ignore audio errors
  }
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        containerIndex: state.containerIndex,
        bgIndex: state.bgIndex,
        stems: state.stems,
        nextId: state.nextId,
        orderMode: state.orderMode,
        orderIndex: state.orderIndex,
        completedOrders: state.completedOrders,
        introDone: state.introDone,
        introTraits: state.introTraits,
      })
    );
  } catch {
    // Ignore quota issues
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.containerIndex === "number") {
      state.containerIndex = data.containerIndex % CONTAINERS.length;
    }
    if (typeof data.bgIndex === "number") {
      state.bgIndex = data.bgIndex % BACKGROUNDS.length;
    }
    if (Array.isArray(data.stems)) {
      state.stems = data.stems;
    }
    if (typeof data.nextId === "number") {
      state.nextId = data.nextId;
    }
    if (typeof data.orderMode === "boolean") {
      state.orderMode = data.orderMode;
    }
    if (typeof data.orderIndex === "number") {
      state.orderIndex = data.orderIndex % ORDERS.length;
    }
    if (typeof data.completedOrders === "number") {
      state.completedOrders = data.completedOrders;
    }
    if (typeof data.introDone === "boolean") {
      state.introDone = data.introDone;
    }
    if (data.introTraits && typeof data.introTraits === "object") {
      state.introTraits = data.introTraits;
    }
  } catch {
    // Ignore invalid saved state
  }
}

function snapshotState() {
  return JSON.stringify({
    containerIndex: state.containerIndex,
    stems: state.stems,
    nextId: state.nextId,
  });
}

function pushUndo(rawSnapshot = null) {
  const snap = rawSnapshot || snapshotState();
  if (undoStack.length > 0 && undoStack[undoStack.length - 1] === snap) return;
  undoStack.push(snap);
  if (undoStack.length > MAX_UNDO) undoStack.shift();
  btnUndo.disabled = undoStack.length === 0;
}

function performUndo() {
  if (undoStack.length === 0) return;
  const snap = JSON.parse(undoStack.pop());
  state.containerIndex = snap.containerIndex;
  state.stems = snap.stems;
  state.nextId = snap.nextId;
  state.selectedId = null;
  btnUndo.disabled = undoStack.length === 0;
  playTone(360, 0.08, "sine", 0.05);
  renderContainer();
  renderStems();
  renderOrderBanner();
  saveState();
}

function renderContainer() {
  const c = CONTAINERS[state.containerIndex];
  vaseBack.src = c.back;
  vaseFront.src = c.front;
  vaseBack.classList.toggle("is-wrap", c.isWrap);
  vaseFront.classList.toggle("is-wrap", c.isWrap);
}

function renderBg() {
  stageBg.src = BACKGROUNDS[state.bgIndex].src;
}

function showBotanicalInfo(flower) {
  if (!flower) {
    botanicalCard.classList.add("hidden");
    return;
  }
  botanicalName.textContent = flower.name;
  botanicalLang.textContent = `花语：${flower.lang}`;
  botanicalIntro.textContent = flower.intro;
  botanicalCard.classList.remove("hidden");
  hintToast.classList.add("fade-out");
}

function buildTray() {
  flowerTray.innerHTML = "";
  const list =
    state.category === "all" ? FLOWERS : FLOWERS.filter((f) => f.cat === state.category);
  list.forEach((flower) => {
    const btn = document.createElement("button");
    btn.className = "tray-item";
    btn.type = "button";
    btn.title = `${flower.name} · ${flower.lang}`;
    btn.innerHTML = `<img src="${flower.src}" alt="${flower.name}" /><span>${flower.name}</span>`;
    btn.addEventListener("click", () => addFlower(flower));
    flowerTray.appendChild(btn);
  });
  flowerTray.scrollLeft = 0;
}

// Category tabs & tray scrolling (mouse wheel + arrows)
categoryTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".cat-tab");
  if (!tab) return;
  state.category = tab.dataset.cat;
  categoryTabs.querySelectorAll(".cat-tab").forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  buildTray();
});

flowerTray.addEventListener(
  "wheel",
  (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      flowerTray.scrollLeft += e.deltaY * 1.4;
    }
  },
  { passive: false }
);

btnTrayLeft.addEventListener("click", () => {
  flowerTray.scrollLeft -= 180;
});

btnTrayRight.addEventListener("click", () => {
  flowerTray.scrollLeft += 180;
});

// Visual Picker Popover for Containers & Backgrounds
let activePickerMode = null;

function openPicker(mode) {
  if (activePickerMode === mode && !pickerPopover.classList.contains("hidden")) {
    pickerPopover.classList.add("hidden");
    activePickerMode = null;
    return;
  }
  activePickerMode = mode;
  pickerGrid.innerHTML = "";

  if (mode === "container") {
    pickerTitle.textContent = "选择容器（花瓶 / 花束包装）";
    CONTAINERS.forEach((c, idx) => {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = `picker-option${idx === state.containerIndex ? " active" : ""}`;
      opt.innerHTML = `<img src="${c.back}" alt="${c.name}" /><span class="opt-tag">${c.typeLabel}</span><span class="opt-name">${c.name}</span>`;
      opt.addEventListener("click", () => {
        if (state.containerIndex !== idx) {
          pushUndo();
        }
        state.containerIndex = idx;
        playTone(620, 0.08, "triangle", 0.06);
        renderContainer();
        renderOrderBanner();
        saveState();
        openPicker("container"); // close after select
      });
      pickerGrid.appendChild(opt);
    });
  } else {
    pickerTitle.textContent = "选择桌面场景";
    BACKGROUNDS.forEach((b, idx) => {
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = `picker-option${idx === state.bgIndex ? " active" : ""}`;
      opt.innerHTML = `<img src="${b.src}" alt="${b.name}" style="object-fit:cover" /><span class="opt-name">${b.name}</span>`;
      opt.addEventListener("click", () => {
        state.bgIndex = idx;
        playTone(520, 0.08, "triangle", 0.06);
        renderBg();
        saveState();
        openPicker("bg");
      });
      pickerGrid.appendChild(opt);
    });
  }

  pickerPopover.classList.remove("hidden");
}

btnSwitchVase.addEventListener("click", () => {
  moreMenuPopover.classList.add("hidden");
  openPicker("container");
});
btnSwitchBg.addEventListener("click", () => {
  moreMenuPopover.classList.add("hidden");
  openPicker("bg");
});
btnMoreMenu.addEventListener("click", (e) => {
  e.stopPropagation();
  pickerPopover.classList.add("hidden");
  activePickerMode = null;
  moreMenuPopover.classList.toggle("hidden");
});
btnClosePicker.addEventListener("click", () => {
  pickerPopover.classList.add("hidden");
  activePickerMode = null;
});
btnCloseBotanical.addEventListener("click", () => {
  botanicalCard.classList.add("hidden");
});

function addFlower(flower) {
  pushUndo();
  const rect = gameStage.getBoundingClientRect();
  const jitterX = (Math.random() - 0.5) * 54;
  const jitterY = (Math.random() - 0.5) * 28;
  const jitterRot = (Math.random() - 0.5) * 24;

  const stem = {
    id: state.nextId++,
    flowerId: flower.id,
    xPct: 50 + (jitterX / rect.width) * 100,
    yPct: 53 + (jitterY / rect.height) * 100,
    rotation: Math.round(jitterRot),
    scale: 1,
    flipX: false,
    trim: 0,
    z: state.stems.length + 1,
  };

  state.stems.push(stem);
  state.selectedId = stem.id;
  pickerPopover.classList.add("hidden");
  showBotanicalInfo(flower);
  playTone(460 + Math.random() * 140, 0.1, "triangle", 0.07);
  renderStems(stem.id);
  renderOrderBanner();
  renderPaletteBanner();
  saveState();
}

function applyStemTransform(el, stem) {
  const flipScale = stem.flipX ? -1 : 1;
  el.style.left = `${stem.xPct}%`;
  el.style.top = `${stem.yPct}%`;
  el.style.zIndex = String(stem.z);
  el.style.transform = `translate(-50%, -80%) rotate(${stem.rotation}deg) scale(${
    stem.scale * flipScale
  }, ${stem.scale})`;
}

function renderStems(newlyAddedId = null) {
  flowersContainer.innerHTML = "";
  const sorted = [...state.stems].sort((a, b) => a.z - b.z);

  sorted.forEach((stem) => {
    const flower = FLOWERS.find((f) => f.id === stem.flowerId);
    if (!flower) return;

    const el = document.createElement("div");
    el.className = "flower-stem";
    if (stem.id === state.selectedId) el.classList.add("selected");
    if (stem.id === newlyAddedId) el.classList.add("pop-in");

    el.style.width = `${flower.width}px`;
    applyStemTransform(el, stem);

    const img = document.createElement("img");
    img.src = flower.src;
    img.alt = flower.name;
    img.draggable = false;
    if (stem.trim) {
      img.style.clipPath = `inset(0 0 ${Math.round(stem.trim * 100)}% 0)`;
    }
    el.appendChild(img);

    if (stem.id === state.selectedId) {
      const handle = document.createElement("div");
      handle.className = "transform-handle";
      handle.title = "拖动旋转和缩放";
      handle.textContent = "↻";
      if (stem.flipX) {
        handle.style.transform = "scaleX(-1)";
      }
      attachTransformHandle(handle, el, stem);
      el.appendChild(handle);
    }

    attachDrag(el, stem, flower);
    flowersContainer.appendChild(el);
  });

  stemCountEl.textContent = `已插 ${state.stems.length} 支`;
  flowerToolbar.classList.toggle("hidden", state.selectedId === null);
  updateAuraBadge();
}

function attachTransformHandle(handle, stemEl, stem) {
  let active = false;
  let pivotX = 0;
  let pivotY = 0;
  let startAngle = 0;
  let startDist = 1;
  let origRot = 0;
  let origScale = 1;
  let beforeSnap = null;

  handle.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    handle.setPointerCapture(e.pointerId);
    active = true;
    beforeSnap = snapshotState();

    const stageRect = gameStage.getBoundingClientRect();
    pivotX = stageRect.left + (stem.xPct / 100) * stageRect.width;
    pivotY = stageRect.top + (stem.yPct / 100) * stageRect.height;

    const dx = e.clientX - pivotX;
    const dy = e.clientY - pivotY;
    startAngle = Math.atan2(dy, dx);
    startDist = Math.max(20, Math.hypot(dx, dy));
    origRot = stem.rotation;
    origScale = stem.scale;
  });

  handle.addEventListener("pointermove", (e) => {
    if (!active) return;
    const dx = e.clientX - pivotX;
    const dy = e.clientY - pivotY;
    const curAngle = Math.atan2(dy, dx);
    const curDist = Math.max(20, Math.hypot(dx, dy));

    let deltaRad = curAngle - startAngle;
    while (deltaRad > Math.PI) deltaRad -= Math.PI * 2;
    while (deltaRad < -Math.PI) deltaRad += Math.PI * 2;

    stem.rotation = Math.round(origRot + (deltaRad * 180) / Math.PI);
    stem.scale = Math.max(0.55, Math.min(1.65, +(origScale * (curDist / startDist)).toFixed(2)));
    applyStemTransform(stemEl, stem);
  });

  const end = (e) => {
    if (!active) return;
    active = false;
    try {
      handle.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    if (beforeSnap && beforeSnap !== snapshotState()) {
      pushUndo(beforeSnap);
    }
    beforeSnap = null;
    saveState();
  };

  handle.addEventListener("pointerup", end);
  handle.addEventListener("pointercancel", end);
}

function attachDrag(el, stem, flower) {
  let startX = 0;
  let startY = 0;
  let origXPct = 0;
  let origYPct = 0;
  let dragging = false;
  let beforeSnap = null;

  el.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".transform-handle")) return;
    e.stopPropagation();
    el.setPointerCapture(e.pointerId);
    beforeSnap = snapshotState();

    const needsRerender = state.selectedId !== stem.id;
    state.selectedId = stem.id;
    startX = e.clientX;
    startY = e.clientY;
    origXPct = stem.xPct;
    origYPct = stem.yPct;
    dragging = true;
    showBotanicalInfo(flower);

    if (needsRerender) {
      playTone(380, 0.05, "sine", 0.04);
      document.querySelectorAll(".flower-stem").forEach((n) => n.classList.remove("selected"));
      el.classList.add("selected");
      flowerToolbar.classList.remove("hidden");
    }
  });

  el.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const rect = gameStage.getBoundingClientRect();
    const dxPct = ((e.clientX - startX) / rect.width) * 100;
    const dyPct = ((e.clientY - startY) / rect.height) * 100;
    stem.xPct = Math.max(8, Math.min(92, origXPct + dxPct));
    stem.yPct = Math.max(12, Math.min(82, origYPct + dyPct));
    applyStemTransform(el, stem);
  });

  const endDrag = (e) => {
    if (!dragging) return;
    dragging = false;
    try {
      el.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    if (beforeSnap && beforeSnap !== snapshotState()) {
      pushUndo(beforeSnap);
    }
    beforeSnap = null;
    renderStems();
    saveState();
  };

  el.addEventListener("pointerup", endDrag);
  el.addEventListener("pointercancel", endDrag);
}

// Deselect when tapping empty stage
gameStage.addEventListener("pointerdown", (e) => {
  if (
    e.target.closest(".flower-stem") ||
    e.target.closest(".flower-toolbar") ||
    e.target.closest(".tray-wrapper") ||
    e.target.closest(".top-bar") ||
    e.target.closest(".picker-popover") ||
    e.target.closest(".menu-popover") ||
    e.target.closest(".botanical-card")
  ) {
    return;
  }
  pickerPopover.classList.add("hidden");
  moreMenuPopover.classList.add("hidden");
  activePickerMode = null;
  if (state.selectedId !== null) {
    state.selectedId = null;
    renderStems();
  }
});

// Clean 4-button toolbar actions
flowerToolbar.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn || state.selectedId === null) return;
  const stem = state.stems.find((s) => s.id === state.selectedId);
  if (!stem) return;

  pushUndo();
  const action = btn.dataset.action;
  if (action === "trim") {
    const nextTrim = (stem.trim || 0) + 0.16;
    stem.trim = nextTrim > 0.5 ? 0 : +nextTrim.toFixed(2);
    playTone(980, 0.04, "triangle", 0.07); // crisp snip sound
  }
  if (action === "flip-x") stem.flipX = !stem.flipX;
  if (action === "layer-up") {
    const maxZ = Math.max(...state.stems.map((s) => s.z), 1);
    stem.z = maxZ + 1;
  }
  if (action === "layer-down") {
    const minZ = Math.min(...state.stems.map((s) => s.z), 1);
    stem.z = minZ - 1;
  }
  if (action === "delete") {
    state.stems = state.stems.filter((s) => s.id !== stem.id);
    state.selectedId = null;
  }

  if (action !== "trim") {
    playTone(580, 0.06, "sine", 0.05);
  }
  renderStems();
  renderOrderBanner();
  renderPaletteBanner();
  saveState();
});

btnUndo.addEventListener("click", performUndo);

btnBreeze.addEventListener("click", () => {
  moreMenuPopover.classList.add("hidden");
  const stemEls = flowersContainer.querySelectorAll(".flower-stem");
  if (stemEls.length === 0) return;
  playTone(390, 0.18, "sine", 0.05);
  setTimeout(() => playTone(490, 0.2, "sine", 0.04), 90);
  stemEls.forEach((el, idx) => {
    el.classList.remove("breezing");
    void el.offsetWidth; // restart animation
    el.style.animationDelay = `${(idx % 5) * 0.08}s`;
    el.classList.add("breezing");
  });
});

// Famous Painting Palette Mode
function renderPaletteBanner() {
  btnPaletteMode.classList.toggle("active", state.paletteMode);
  paletteModeLabel.textContent = state.paletteMode ? "进行中" : "未开启";
  paletteBanner.classList.toggle("hidden", !state.paletteMode);
  if (!state.paletteMode) return;

  const pal = PAINTING_PALETTES[state.paletteIndex % PAINTING_PALETTES.length];
  paletteName.textContent = pal.title;
  paletteSub.textContent = pal.sub;

  // Count how many distinct matching botanicals are in the arrangement
  const matchedIds = new Set();
  state.stems.forEach((s) => {
    if (pal.matches.includes(s.flowerId)) {
      matchedIds.add(s.flowerId);
    }
  });
  const litCount = Math.min(5, matchedIds.size);

  swatchRow.innerHTML = pal.colors
    .map(
      (hex, idx) =>
        `<span class="swatch-dot${idx < litCount ? " lit" : ""}" style="background:${hex}"></span>`
    )
    .join("");
  paletteProgress.textContent =
    litCount >= 5 ? "灵感色卡已全亮" : `已点亮 ${litCount}/5`;
}

btnPaletteMode.addEventListener("click", () => {
  moreMenuPopover.classList.add("hidden");
  state.paletteMode = !state.paletteMode;
  if (state.paletteMode) {
    state.orderMode = false;
    renderOrderBanner();
    botanicalCard.classList.add("hidden");
  }
  playTone(560, 0.08, "triangle", 0.05);
  renderPaletteBanner();
});

btnNextPalette.addEventListener("click", () => {
  state.paletteIndex = (state.paletteIndex + 1) % PAINTING_PALETTES.length;
  playTone(600, 0.08, "sine", 0.05);
  renderPaletteBanner();
});

btnClosePalette.addEventListener("click", () => {
  state.paletteMode = false;
  renderPaletteBanner();
});

btnSound.addEventListener("click", () => {
  state.soundEnabled = !state.soundEnabled;
  soundIcon.textContent = state.soundEnabled ? "开启" : "静音";
  btnSound.classList.toggle("active", state.soundEnabled);
});

btnClear.addEventListener("click", () => {
  if (state.stems.length === 0) return;
  pushUndo();
  state.stems = [];
  state.selectedId = null;
  botanicalCard.classList.add("hidden");
  playTone(320, 0.12, "sine", 0.06);
  renderStems();
  renderOrderBanner();
  saveState();
});

// Florist Order Mode
function evaluateOrder(order) {
  const container = CONTAINERS[state.containerIndex];
  const containerOk =
    order.containerType === "any" ||
    (order.containerType === "wrap" && container.isWrap) ||
    (order.containerType === "vase" && !container.isWrap);

  const countOk = state.stems.length >= order.minStems;
  const activeTags = new Set();
  state.stems.forEach((s) => {
    const f = FLOWERS.find((item) => item.id === s.flowerId);
    if (f && Array.isArray(f.tags)) {
      f.tags.forEach((t) => activeTags.add(t));
    }
  });

  const tagResults = order.checks.map((chk) => ({
    label: chk.label,
    ok: activeTags.has(chk.tag),
  }));

  const metCount =
    (containerOk ? 1 : 0) + (countOk ? 1 : 0) + tagResults.filter((t) => t.ok).length;
  const totalCount = 2 + tagResults.length;
  return { containerOk, countOk, tagResults, metCount, totalCount };
}

function renderOrderBanner() {
  btnOrderMode.classList.toggle("active", state.orderMode);
  orderModeLabel.textContent = state.orderMode ? "进行中" : "未开启";
  orderBanner.classList.toggle("hidden", !state.orderMode);

  if (!state.orderMode) return;
  hintToast.classList.add("fade-out");

  const order = ORDERS[state.orderIndex % ORDERS.length];
  const evalRes = evaluateOrder(order);

  orderAvatar.textContent = order.avatar;
  orderCustomerName.textContent = `${order.customer}的订单`;
  orderScoreBadge.textContent = `已完成 ${state.completedOrders} 单`;
  orderDesc.textContent = order.desc;

  const chips = [];
  if (order.containerType !== "any") {
    const label = order.containerType === "wrap" ? "花束包装" : "花瓶";
    chips.push({ label, ok: evalRes.containerOk });
  }
  chips.push({
    label: `${state.stems.length}/${order.minStems}支`,
    ok: evalRes.countOk,
  });
  evalRes.tagResults.forEach((t) => chips.push(t));

  orderChecks.innerHTML = chips
    .map(
      (c) =>
        `<span class="check-chip${c.ok ? " done" : ""}">${c.ok ? "✓" : "○"} ${c.label}</span>`
    )
    .join("");
}

btnOrderMode.addEventListener("click", () => {
  moreMenuPopover.classList.add("hidden");
  state.orderMode = !state.orderMode;
  if (state.orderMode) {
    state.paletteMode = false;
    renderPaletteBanner();
    botanicalCard.classList.add("hidden");
  }
  playTone(540, 0.08, "triangle", 0.05);
  renderOrderBanner();
  saveState();
});

btnNextOrder.addEventListener("click", () => {
  state.orderIndex = (state.orderIndex + 1) % ORDERS.length;
  playTone(500, 0.07, "sine", 0.05);
  renderOrderBanner();
  saveState();
});

btnSubmitOrder.addEventListener("click", () => {
  if (state.stems.length === 0) {
    playTone(260, 0.12, "sine", 0.06);
    return;
  }
  const order = ORDERS[state.orderIndex % ORDERS.length];
  const res = evaluateOrder(order);
  let stars = "★☆☆";
  if (res.metCount === res.totalCount) {
    stars = "★★★";
  } else if (res.metCount >= res.totalCount - 1) {
    stars = "★★☆";
  }

  state.completedOrders += 1;
  resultTitle.textContent =
    stars === "★★★" ? `${order.customer}非常喜欢这束花` : `${order.customer}收到了花束`;
  resultStars.textContent = stars;
  resultReply.textContent = `“ ${
    stars === "⭐⭐⭐" ? order.replyGreat : order.replyGood
  } ”`;

  playTone(680, 0.12, "triangle", 0.07);
  orderResultModal.classList.remove("hidden");
  renderOrderBanner();
  saveState();
});

btnCloseResult.addEventListener("click", () => {
  orderResultModal.classList.add("hidden");
});

btnResultNext.addEventListener("click", () => {
  orderResultModal.classList.add("hidden");
  state.orderIndex = (state.orderIndex + 1) % ORDERS.length;
  state.stems = [];
  state.selectedId = null;
  undoStack.length = 0;
  btnUndo.disabled = true;
  renderStems();
  renderOrderBanner();
  saveState();
});

btnResultCard.addEventListener("click", () => {
  orderResultModal.classList.add("hidden");
  btnSaveCard.click();
});

// Card Generation & Download
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function renderPostcard() {
  const ctx = cardCanvas.getContext("2d");
  const W = cardCanvas.width;
  const H = cardCanvas.height;
  ctx.clearRect(0, 0, W, H);

  ctx.fillStyle = "#FAF5EC";
  ctx.fillRect(0, 0, W, H);

  const pad = 34;
  const artW = W - pad * 2;
  const artH = H - 170;

  ctx.save();
  ctx.beginPath();
  ctx.roundRect(pad, pad, artW, artH, 20);
  ctx.clip();

  // 1. Active Background
  const bg = await loadImage(BACKGROUNDS[state.bgIndex].src);
  const scale = Math.max(artW / bg.width, artH / bg.height);
  const bw = bg.width * scale;
  const bh = bg.height * scale;
  ctx.drawImage(bg, pad + (artW - bw) / 2, pad + (artH - bh) / 2, bw, bh);

  const stageRect = gameStage.getBoundingClientRect();
  const container = CONTAINERS[state.containerIndex];
  const [vBackImg, vFrontImg] = await Promise.all([
    loadImage(container.back),
    loadImage(container.front),
  ]);

  const vaseRect = vaseBack.getBoundingClientRect();
  const vW = (vaseRect.width / stageRect.width) * artW;
  const vH = (vaseRect.height / stageRect.height) * artH;
  const vX = pad + ((vaseRect.left - stageRect.left) / stageRect.width) * artW;
  const vY = pad + ((vaseRect.top - stageRect.top) / stageRect.height) * artH;

  // 2. Container Back
  ctx.drawImage(vBackImg, vX, vY, vW, vH);

  // 3. Stems sorted by z
  const sorted = [...state.stems].sort((a, b) => a.z - b.z);
  for (const stem of sorted) {
    const flower = FLOWERS.find((f) => f.id === stem.flowerId);
    if (!flower) continue;
    const fImg = await loadImage(flower.src);
    const drawW = (flower.width / stageRect.width) * artW;
    const drawH = drawW * (fImg.height / fImg.width);
    const cx = pad + (stem.xPct / 100) * artW;
    const cy = pad + (stem.yPct / 100) * artH;
    const flipScale = stem.flipX ? -1 : 1;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((stem.rotation * Math.PI) / 180);
    ctx.scale(stem.scale * flipScale, stem.scale);
    const trimRatio = stem.trim || 0;
    if (trimRatio > 0) {
      const srcH = fImg.height * (1 - trimRatio);
      const visH = drawH * (1 - trimRatio);
      ctx.drawImage(fImg, 0, 0, fImg.width, srcH, -drawW / 2, -drawH * 0.8, drawW, visH);
    } else {
      ctx.drawImage(fImg, -drawW / 2, -drawH * 0.8, drawW, drawH);
    }
    ctx.restore();
  }

  // 4. Container Front Mask
  ctx.drawImage(vFrontImg, vX, vY, vW, vH);

  // 4b. Painting Palette Swatch Stamp if active
  if (state.paletteMode) {
    const pal = PAINTING_PALETTES[state.paletteIndex % PAINTING_PALETTES.length];
    ctx.fillStyle = "rgba(250, 245, 236, 0.88)";
    ctx.beginPath();
    ctx.roundRect(pad + 16, pad + 16, 224, 58, 12);
    ctx.fill();

    ctx.fillStyle = "#4A3B32";
    ctx.font = "600 16px 'PingFang SC', 'Microsoft YaHei', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(pal.title, pad + 28, pad + 38);

    pal.colors.forEach((hex, idx) => {
      ctx.beginPath();
      ctx.arc(pad + 36 + idx * 24, pad + 56, 8, 0, Math.PI * 2);
      ctx.fillStyle = hex;
      ctx.fill();
      ctx.strokeStyle = "rgba(74, 59, 50, 0.25)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }
  ctx.restore();

  // 5. Postcard Footer Note, MBTI & Date
  const mbti = computeMbtiProfile();
  const note = cardNoteInput.value.trim() || NOTES[0];
  ctx.fillStyle = "#4A3B32";
  ctx.font = "600 26px 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`“ ${note} ”`, W / 2, H - 84);

  const today = new Date();
  const dateStr = `${today.getFullYear()}.${String(today.getMonth() + 1).padStart(2, "0")}.${String(
    today.getDate()
  ).padStart(2, "0")}  ·  ${mbti.code} ${mbti.title}`;
  ctx.fillStyle = "#6F8364";
  ctx.font = "600 18px 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillText(dateStr, W / 2, H - 40);

  cardPreviewImg.src = cardCanvas.toDataURL("image/png");
}

// 16-Personality Live Calculation (40% Intro + 60% Arrangement Behavior)
function computeMbtiProfile() {
  let ei = (state.introTraits?.ei || 0) * 0.8;
  let sn = (state.introTraits?.sn || 0) * 0.8;
  let tf = (state.introTraits?.tf || 0) * 0.8;
  let jp = 0;

  const container = CONTAINERS[state.containerIndex];
  tf += container.isWrap ? -1.4 : 1.4; // Wrap -> F, Vase -> T
  ei += state.bgIndex === 0 ? 0.6 : -0.6;

  let rotSpread = 0;
  let flipCount = 0;
  const uniqueIds = new Set();

  state.stems.forEach((s) => {
    uniqueIds.add(s.flowerId);
    rotSpread += Math.abs(s.rotation);
    if (s.flipX) flipCount += 1;

    const f = FLOWERS.find((item) => item.id === s.flowerId);
    if (!f) return;
    if (f.tags.includes("warm") || f.tags.includes("romantic")) ei += 0.65;
    if (f.tags.includes("cool") || f.tags.includes("autumn")) ei -= 0.65;
    if (f.tags.includes("grass") || f.tags.includes("airy")) sn -= 0.75;
    if (f.tags.includes("bloom")) sn += 0.55;
    if (f.tags.includes("romantic") || f.tags.includes("pastoral")) tf -= 0.5;
    if (f.tags.includes("foliage")) tf += 0.35;
  });

  if (state.stems.length > 0) {
    const avgRot = rotSpread / state.stems.length;
    // Orderly low-angle symmetry -> J (+), eclectic multi-variety & tilted -> P (-)
    jp += state.stems.length <= 5 ? 0.8 : -0.8;
    jp += avgRot < 15 ? 1.0 : -1.0;
    jp += uniqueIds.size <= 3 ? 0.5 : -0.6;
    jp -= flipCount * 0.25;
  }

  const code =
    (ei >= 0 ? "E" : "I") +
    (sn >= 0 ? "S" : "N") +
    (tf >= 0 ? "T" : "F") +
    (jp >= 0 ? "J" : "P");
  const profile = MBTI_PROFILES[code] || MBTI_PROFILES.INFP;
  return { code, ...profile };
}

function updateAuraBadge() {
  if (state.stems.length === 0) {
    auraBadge.textContent = "气质：静谧初生";
    return;
  }
  const p = computeMbtiProfile();
  auraBadge.textContent = `气质：${p.aura}`;
}

// 3-Step Intro Modal Controller
let introStepIndex = 0;

function renderIntroStep() {
  const stepData = INTRO_STEPS[introStepIndex];
  introStepLabel.textContent = stepData.step;
  introQuestion.textContent = stepData.question;
  introOptions.innerHTML = "";

  stepData.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "intro-opt-btn";
    btn.innerHTML = `<span class="intro-opt-title">${opt.title}</span><span class="intro-opt-sub">${opt.sub}</span>`;
    btn.addEventListener("click", () => {
      opt.apply();
      playTone(520 + introStepIndex * 60, 0.08, "triangle", 0.06);
      renderBg();
      renderContainer();
      categoryTabs.querySelectorAll(".cat-tab").forEach((t) => {
        t.classList.toggle("active", t.dataset.cat === state.category);
      });
      buildTray();
      updateAuraBadge();

      if (introStepIndex < INTRO_STEPS.length - 1) {
        introStepIndex += 1;
        renderIntroStep();
      } else {
        state.introDone = true;
        introModal.classList.add("hidden");
        saveState();
      }
    });
    introOptions.appendChild(btn);
  });
}

function openIntroModal() {
  introStepIndex = 0;
  renderIntroStep();
  introModal.classList.remove("hidden");
}

btnRetakeTest.addEventListener("click", () => {
  moreMenuPopover.classList.add("hidden");
  openIntroModal();
});
btnSkipIntro.addEventListener("click", () => {
  state.introDone = true;
  introModal.classList.add("hidden");
  saveState();
});

btnSaveCard.addEventListener("click", async () => {
  const mbti = computeMbtiProfile();
  cardMbtiCode.textContent = `${mbti.code} · ${mbti.title}`;
  cardMbtiDesc.textContent = mbti.desc;
  if (!cardNoteInput.value) {
    cardNoteInput.value = NOTES[Math.floor(Math.random() * NOTES.length)];
  }
  cardModal.classList.remove("hidden");
  await renderPostcard();
});

btnCloseModal.addEventListener("click", () => {
  cardModal.classList.add("hidden");
});

cardNoteInput.addEventListener("input", () => {
  renderPostcard();
});

btnRandomNote.addEventListener("click", () => {
  cardNoteInput.value = NOTES[Math.floor(Math.random() * NOTES.length)];
  renderPostcard();
});

btnDownloadCard.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = `flower-card-${Date.now()}.png`;
  link.href = cardCanvas.toDataURL("image/png");
  link.click();
});

// Init
loadState();
renderBg();
renderContainer();
categoryTabs.querySelectorAll(".cat-tab").forEach((t) => {
  t.classList.toggle("active", t.dataset.cat === state.category);
});
buildTray();
renderStems();
renderOrderBanner();
if (!state.introDone && state.stems.length === 0) {
  openIntroModal();
}
