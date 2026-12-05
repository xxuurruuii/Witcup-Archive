/* 见联会存档 · 站点数据
 * 纯静态站点，无需构建。新增一届比赛时，在 seasons 里追加一个对象，
 * 并把题目、机制图片放进对应的 wcN/ 目录即可。
 *
 * 届次字段：
 *   short    用于「出现轮次」按钮的文字，如「第3届样卷」
 *   no       首页按此倒序；相同时保持 seasons 中的先后（第3届在前，样卷在后）
 *   date     首页卡片上的日期，留空则显示「无」
 *   archive  原始资料包（可选）：url 为 GitHub Release 附件地址，label 为按钮说明
 *   facts    赛制信息卡片；样卷之类没有举办时间的，时间写「无」
 *   links    相关链接（可选）：{ label, url, primary }，primary 的用实心按钮
 *   spoilerMechanisms  为 true 时，自定义机制卡片的名称与简介默认被剧透条盖住
 *   groupSuffix      作答页进度里组名后的后缀；不写则自动判断（卷/组/部分/章 之外补「组」）
 *
 * 题目字段：id / name / group / file，另有
 *   count    该图包含的题数，默认 1；规则说明、图例等图写 0，仍会展示与作答但不计入题量
 *   note     作答页顶部的备注
 *
 * 机制字段（站点级，不隶属于某一届）：
 *   page     机制页路径（相对站点根目录）
 *   note     机制页上「规则」上方的一句话说明，留空则不显示
 *   文本字段（note / rule / extras.text）里可以写 [文字](https://…)，会渲染成超链接
 *   related  相关机制 id 数组，单向声明（A 指向 B 不代表 B 指向 A）
 *   seasons  出现轮次，填该机制出现过的届次 id，机制页据此生成「出现轮次」按钮；
 *            留空数组表示只作为规则参考收录的原版机制，不列入任何一届
 */
/* 第4届第2章的所有题目共用同一条备注，抽成常量避免重复。 */
const CHAPTER2_NOTE = '此章节的所有符号均隐藏，需要通过报错猜测符号';

window.WC_DATA = {
  site: {
    name: '见联会',
    tagline: '见证者玩家社群 · 解谜竞赛档案',
    intro: '这里存档「见联会」历届比赛的时间、赛制、原创机制与全部题目。',
    updated: '2026-11-20'
  },

  mechanisms: [
    {
      id: 'ring',
      name: '圆环',
      image: 'wc1/机制/圆环.png',
      page: 'mechanism/圆环.html',
      note: '第1届见联会原创机制',
      tagline: '复制同区域内的一个符号，但不复制它的颜色',
      rule: [
        '必须复制同区域内的一个其它符号（同区域无其它符号则报错），但不复制其颜色。',
        '题目中不会出现超过一个圆环。'
      ],
      related: ['dot'],
      seasons: ['wc1', 'wc2', 'wc6']
    },
    {
      id: 'dot',
      name: '实心圆',
      image: 'wc1/机制/实心圆.png',
      page: 'mechanism/实心圆.html',
      note: '第1届见联会原创机制',
      tagline: '在圆环之后结算，变成圆环复制的符号',
      rule: [
        '只会和圆环一起出现。',
        '在圆环之后结算，均变成圆环复制的符号（保留自己的颜色）。'
      ],
      related: ['ring'],
      seasons: ['wc1', 'wc2', 'wc6']
    },
    {
      id: 'resist',
      name: '反抗体',
      image: 'wc2/机制/反抗体.png',
      page: 'mechanism/反抗体.html',
      note: '第2届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '空心抗体可消除区域外的一个错误符号',
      rule: [
        '空心抗体为反抗体，它可以且必须消除自己所在区域外的一个错误符号。'
      ],
      related: [],
      seasons: ['wc2', 'wc6']
    },
    {
      id: 'num',
      name: '数方',
      image: 'wc2/机制/数方.png',
      page: 'mechanism/数方.html',
      note: '第2届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '带圈数字表示所在区域的面积',
      rule: [
        '带圆圈的数字为数方，数字表示所在区域的面积，同区域的多个数方数字会叠加。'
      ],
      related: [],
      seasons: ['wc2', 'wc6']
    },
    {
      id: 'flip',
      name: '翻转俄方',
      image: 'wc2/机制/翻转俄方.png',
      page: 'mechanism/翻转俄方.html',
      note: '第2届见联会原创机制，以赛中阅读文本形式给出，仅在题目说明时使用',
      tagline: '绿色的俄方不能旋转，但可至多翻转一次',
      rule: [
        '翻转俄方不能旋转，但可以进行至多一次水平或竖直翻转。'
      ],
      extras: [
        { season: 'wc2', text: '当题目说明时以绿色俄方呈现。' },
        { season: 'wc6', text: '翻转俄方的左下角将带有“II”标记。' }
      ],
      related: [],
      seasons: ['wc2', 'wc6']
    },
    {
      id: 'climit',
      name: '色限',
      image: null,
      page: 'mechanism/色限.html',
      note: '第2届见联会原创机制，以赛中阅读文本形式给出，仅在题目说明时使用',
      tagline: '浅蓝 / 黄色符号所在格须被同色线经过',
      rule: [
        '题目为双线对称且两条线的颜色分别为浅蓝和黄，题目中的浅蓝/黄色符号所在格子周围必须被至少一条同色线经过且不被异色线经过。'
      ],
      extras: [
        { season: 'wc6', text: '只对带有框的符号启用色限规则。' }
      ],
      related: [],
      seasons: ['wc2', 'wc6']
    },
    {
      id: 'cloud',
      name: '云终端',
      image: 'wc3pre/机制/云终端.png',
      page: 'mechanism/云终端.html',
      note: '第3届见联会样卷原创机制',
      tagline: '消除阶段开头，把一格与自身分离进云区域',
      rule: [
        '在消除阶段开头，云终端以任意顺序发生效果：选取一个所在区域的格子，将这格和云终端所在的格子从原先的区域中分离并放入该颜色的“云区域”中，该操作不会切割原先区域中的其他格子。云终端发生作用时不能处于自身颜色对应的云区域中。云终端必须发生作用，否则会报错。'
      ],
      related: [],
      seasons: ['wc3pre', 'wc6']
    },
    {
      id: 'choice',
      name: '抉择点',
      image: 'wc3pre/机制/抉择点.png',
      page: 'mechanism/抉择点.html',
      note: '第3届见联会样卷原创机制，以赛中阅读文本形式给出',
      tagline: '含 n 个三角的抉择点中恰好有 n 个被经过',
      rule: [
        '在盘面中所有包含 n 个三角的抉择点中恰好有 n 个被经过。'
      ],
      related: [],
      seasons: ['wc3pre', 'wc6']
    },
    {
      id: 'vaccine',
      name: '疫苗元素',
      image: 'wc3pre/机制/疫苗元素.png',
      page: 'mechanism/疫苗元素.html',
      note: '第3届见联会样卷原创机制，以赛中阅读文本形式给出',
      tagline: '抗体消除之后，带有疫苗元素的符号消除自身',
      rule: [
        '带有疫苗元素的符号在消除阶段中，抗体消除之后消除自身。',
        '疫苗元素视为其他符号的词缀，不视为单独的元素。'
      ],
      related: [],
      seasons: ['wc3pre']
    },
    {
      id: 'twopoint',
      name: '二重点',
      image: 'wc3/机制/二重点.png',
      page: 'mechanism/二重点.html',
      note: '第3届见联会原创机制',
      tagline: '二重点可以且必须经过两次',
      rule: [
        '二重点可以且必须经过两次。'
      ],
      related: [],
      seasons: ['wc3', 'wc6']
    },
    {
      id: 'phagocyte',
      name: '吞噬细胞',
      image: 'wc3/机制/吞噬细胞.png',
      page: 'mechanism/吞噬细胞.html',
      note: '第3届见联会原创机制',
      tagline: '所在区域符号全部报错时，消除整区符号',
      rule: [
        '在消除阶段开头，若吞噬细胞所在区域所有符号均报错，则消除区域内所有符号，否则不消除并报错。'
      ],
      related: [],
      seasons: ['wc3', 'wc6']
    },
    {
      id: 'antigen',
      name: '抗原',
      image: 'wc3/机制/抗原.png',
      page: 'mechanism/抗原.html',
      note: '第3届见联会原创机制',
      tagline: '可以且必须消除同区域一个正确符号',
      rule: [
        '在消除阶段，抗原可以且必须消除同区域一个正确符号。'
      ],
      related: [],
      seasons: ['wc3', 'wc6']
    },
    {
      id: 'fractal',
      name: '分形格',
      image: 'wc3/机制/分形格.png',
      page: 'mechanism/分形格.html',
      note: '第3届见联会原创机制，仅在第3届特定题目中使用',
      tagline: '选定起点与终点后变成传送门，把起点传送到终点',
      rule: [
        '分形格是一块与题板相同形状不同大小的范围，玩家选定题板的起点与终点后，分形格将转换为传送门，将对应的起点传送到对应的终点，此时两个点都视为被经过。传送门允许不被线条经过，但线条经过时必定被传送。除了这两点之外的位置没有其他限制。',
        '对于双线题目，分形格要么被两条线都经过，要么都不经过。有时分形格之间有重叠，会通过给格子涂不同颜色来表示。'
      ],
      related: [],
      seasons: ['wc3', 'wc6']
    },
    {
      id: 'congruent',
      name: '全等俄方',
      image: 'wc4/机制/全等俄方.png',
      page: 'mechanism/全等俄方.html',
      note: '第4届见联会原创机制，以赛中猜规则形式给出',
      tagline: '区域可由与本符号数量相同的全等俄方拼成',
      rule: [
        '含有全等俄方的区域至少包含两个此符号，该区域的形状可以由与区域内此符号数量相同的全等的俄方拼成，斜的此符号允许旋转。',
        '不与普通俄方共享判定。'
      ],
      related: [],
      seasons: ['wc4', 'wc6']
    },
    {
      id: 'pushblock',
      name: '可推动符号',
      image: 'wc4/机制/可推动符号.png',
      page: 'mechanism/可推动符号.html',
      note: '第4届见联会原创机制，以赛中猜规则形式给出',
      tagline: '带框符号可被画线推动，在最终位置发挥作用',
      rule: [
        '带有框的符号可以被画线推动，允许多推，若无法推动则会阻挡画线。',
        '被推动的符号将在最终位置发挥作用。'
      ],
      related: ['boxpoint'],
      seasons: ['wc4', 'wc6']
    },
    {
      id: 'enlarge',
      name: '放大俄方',
      image: 'wc4/机制/放大俄方.png',
      page: 'mechanism/放大俄方.html',
      note: '第4届见联会原创机制，以赛中猜规则形式给出',
      tagline: '使同区域的一个俄方大小放大一倍',
      rule: [
        '选取一个同区域的俄方或空心俄方，使其大小放大一倍。'
      ],
      related: [],
      seasons: ['wc4', 'wc6']
    },
    {
      id: 'boxpoint',
      name: '箱子必经点',
      image: 'wc4/机制/箱子必经点.png',
      page: 'mechanism/箱子必经点.html',
      note: '第4届见联会原创机制，以赛中猜规则形式给出',
      tagline: '品红色的必经点需要有伙伴方块占据',
      rule: [
        '品红色的必经点需要有伙伴方块（带有爱心的可移动符号）占据。'
      ],
      related: ['pushblock'],
      seasons: ['wc4', 'wc6']
    },
    {
      id: 'linesplit',
      name: '线分裂',
      image: 'wc4/机制/线分裂.png',
      page: 'mechanism/线分裂.html',
      note: '第4届见联会原创机制，以赛中猜规则形式给出',
      tagline: '画线经过时向两侧分裂成两条对称的线',
      rule: [
        '画线经过此处时向两侧分裂成两条线，两条线关于进入此处的线段对称。'
      ],
      related: [],
      seasons: ['wc4', 'wc6']
    },
    {
      id: 'newpath',
      name: '新路径点',
      image: 'wc5/机制/新路径点.png',
      page: 'mechanism/新路径点.html',
      note: '第5届见联会原创机制，以赛中猜规则形式给出',
      tagline: '恰有一种颜色的点全部被经过',
      rule: [
        '对于多种颜色的新路径点，恰有一种颜色的全部点被经过，其他颜色的点均不经过。'
      ],
      extras: [
        { season: 'wc6', text: '该符号以粉色底色呈现，以和原版符号（天蓝色底色）区分。' }
      ],
      related: [],
      seasons: ['wc5', 'wc6']
    },
    {
      id: 'newcolor',
      name: '新色块',
      image: 'wc5/机制/新色块.png',
      page: 'mechanism/新色块.html',
      note: '第5届见联会原创机制，以赛中猜规则形式给出',
      tagline: '相同颜色的新色块不能处于同一区域',
      rule: [
        '相同颜色的新色块不能处于同一区域。不同颜色的新色块不作要求。'
      ],
      extras: [
        { season: 'wc6', text: '该符号以粉色底色呈现，以和原版符号（天蓝色底色）区分。' }
      ],
      related: [],
      seasons: ['wc5']
    },
    {
      id: 'newocto',
      name: '新八角星',
      image: 'wc5/机制/新八角星.png',
      page: 'mechanism/新八角星.html',
      note: '第5届见联会原创机制，以赛中猜规则形式给出',
      tagline: '所在区域恰有另外两个与自身同色的符号',
      rule: [
        '新八角星所在的区域恰有另外两个与自身颜色相同的符号。'
      ],
      extras: [
        { season: 'wc6', text: '该符号以粉色底色呈现，以和原版符号（天蓝色底色）区分。' }
      ],
      related: [],
      seasons: ['wc5', 'wc6']
    },
    {
      id: 'newpoly',
      name: '新俄方',
      image: 'wc5/机制/新俄方.png',
      page: 'mechanism/新俄方.html',
      note: '第5届见联会原创机制，以赛中猜规则形式给出',
      tagline: '区域空白格的形状可由区域内俄方拼出',
      rule: [
        '新俄方所在区域的空格形状能由该区域的俄方拼出。',
        '斜的新俄方允许形状旋转，空心的新俄方是消除一层。'
      ],
      extras: [
        { season: 'wc6', text: '该符号以粉色底色呈现，以和原版符号（天蓝色底色）区分。' }
      ],
      related: [],
      seasons: ['wc5', 'wc6']
    },
    {
      id: 'newanti',
      name: '新抗体',
      image: 'wc5/机制/新抗体.png',
      page: 'mechanism/新抗体.html',
      note: '第5届见联会原创机制，以赛中猜规则形式给出',
      tagline: '使区域内一类未全部报错的符号改用原版判定',
      rule: [
        '新抗体使所在区域内的一类没有全部不报错的符号改为使用原版判定。',
        '新抗体生效后不会消失。'
      ],
      extras: [
        { season: 'wc6', text: '该符号以粉色底色呈现，以和原版符号（天蓝色底色）区分。' }
      ],
      related: [],
      seasons: ['wc5', 'wc6']
    },
    {
      id: 'newtri',
      name: '新三角',
      image: 'wc5/机制/新三角.png',
      page: 'mechanism/新三角.html',
      note: '第5届见联会原创机制，以赛中猜规则形式给出',
      tagline: '数字表示所在格四个顶点被经过的数量',
      rule: [
        '新三角的个数表示所在格四个顶点被经过的数量。'
      ],
      extras: [
        { season: 'wc6', text: '该符号以粉色底色呈现，以和原版符号（天蓝色底色）区分。' }
      ],
      related: [],
      seasons: ['wc5', 'wc6']
    },
    {
      id: 'arrow',
      name: '箭头',
      image: 'wc6/机制/箭头.png',
      page: 'mechanism/箭头.html',
      note: '来自 Witness RPG Mod',
      tagline: '折线头数量指示该方向上线条经过的次数',
      rule: [
        '箭头的折线头数量指示在箭头方向上线条经过的次数。特别地，指向边的箭头计数该方向上被经过的边的数量，指向格点的箭头计数该方向上被经过的格点数量。'
      ],
      related: [],
      seasons: ['wc6']
    },
    {
      id: 'cupid',
      name: '丘比特',
      image: 'wc6/机制/丘比特.png',
      page: 'mechanism/丘比特.html',
      note: '第6届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '绑定区域内两个符号，使它们同时具有另一个符号的属性',
      rule: [
        '丘比特使所在区域内的两个其他符号绑定，这两个符号同时具有另一个符号的属性。',
        '丘比特必须发挥作用。'
      ],
      related: [],
      seasons: ['wc6']
    },
    {
      id: 'pillar',
      name: '绕线柱',
      image: 'wc6/机制/绕线柱.png',
      page: 'mechanism/绕线柱.html',
      note: '第6届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '细绳会被绕线柱挡住并弯折，结束时需接触细绳',
      rule: [
        '对于含有绕线柱的题目，存在一根细绳从画线起点出发跟随画线移动，细绳会保持紧绷，且会被绕线柱“挡住”而发生弯折，绕线柱在画线结束时需要接触该细绳。',
        '画线不能穿过细绳。'
      ],
      related: [],
      seasons: ['wc6']
    },
    {
      id: 'gravity',
      name: '引力源',
      image: 'wc6/机制/引力源.png',
      page: 'mechanism/引力源.html',
      note: '第6届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '结算前把四周的线段向自身方向拉动一格',
      rule: [
        '完成画线后、结算之前，引力源会使其左、右、上、下侧的一格长线段分别向右、左、下、上移动一格。',
        '不同引力源提供的位移可以叠加。'
      ],
      related: [],
      seasons: ['wc6']
    },
    {
      id: 'island',
      name: '环岛',
      image: 'wc7/机制/环岛.png',
      page: 'mechanism/环岛.html',
      note: '第7届见联会原创机制，以赛中互动猜规则形式给出',
      tagline: '所在格子周围必须有线经过，且方向与符号一致',
      rule: [
        '环岛所在的格子周围必须有线经过，且所有经过的线方向和该符号所示方向匹配。'
      ],
      related: [],
      seasons: ['wc7']
    },
    {
      id: 'cosmic',
      name: '宇宙快车',
      image: 'wc7/机制/宇宙快车.png',
      page: 'mechanism/宇宙快车.html',
      note: '第7届见联会原创机制，以赛中互动猜规则形式给出，规则灵感来源于游戏《[Cosmic Express](https://store.steampowered.com/app/583270/Cosmic_Express)》',
      tagline: '画线模拟一列可载一人的火车，把所有乘客送进房子',
      rule: [
        '存在此类符号时，画线将模拟一个可载一人的火车，经过单个乘客格旁时该乘客会上车，载客经过可进入的房子格旁时乘客会下车并占据此房子，同时经过两个乘客旁时乘客会拒绝上车，同时经过两个房子旁时会进入左侧的那个。画线结束时所有乘客都需要抵达房子。',
        '乘客离开自身格时该符号视为被消除；乘客只能进入和自己同色或黑色的房子，进入房子后该房子的颜色会变为该乘客的颜色，每个房子只能进入一个乘客。'
      ],
      related: [],
      seasons: ['wc7']
    },
    {
      id: 'pathmatch',
      name: '路径匹配',
      image: 'wc7/机制/路径匹配.png',
      page: 'mechanism/路径匹配.html',
      note: '第7届见联会原创机制，以赛中互动猜规则形式给出',
      tagline: '同种符号的数量需与区域内该种路径的数量相等',
      rule: [
        '在每个区域中，对于同种路径匹配符号，它的数量和区域内这种路径（如断路、非断路、T字路口、终点等）的数量需要相等。'
      ],
      related: [],
      seasons: ['wc7']
    },
    {
      id: 'minesweeper',
      name: '扫雷',
      image: 'wc7/机制/扫雷.png',
      page: 'mechanism/扫雷.html',
      note: '第7届见联会原创机制，以赛中互动猜规则形式给出',
      tagline: '数字表示周围 8 格中不与自身同区域的格子数量',
      rule: [
        '数字表示周围 8 格中不与自身处于同一区域的格子数量。'
      ],
      related: [],
      seasons: ['wc7']
    },
    {
      id: 'laser',
      name: '激光',
      image: 'wc7/机制/激光.png',
      page: 'mechanism/激光.html',
      note: '第7届见联会原创机制，以赛中互动猜规则形式给出',
      tagline: '激光遇线反射，必经点的颜色需与激光颜色匹配',
      rule: [
        '激光从激光发射器出发，遇到画线会反射，激光不能穿过激光发射器。',
        '经过激光必经点的激光颜色需要和激光必经点的颜色匹配，其中激光的颜色在此点可以叠加，如绿+蓝=青。'
      ],
      related: [],
      seasons: ['wc7']
    },
    {
      id: 'allwrong',
      name: '全错',
      image: 'wc7/机制/全错.png',
      page: 'mechanism/全错.html',
      note: '第7届见联会原创机制，以赛中互动猜规则形式给出',
      tagline: '启用时盘面上的所有符号都需要报错',
      rule: [
        '在起点标注抗体标志的题目启用全错规则。启用全错规则时，盘面上的所有符号都需要报错。'
      ],
      related: ['colorblock'],
      seasons: ['wc7']
    },
    {
      id: 'colorblock',
      name: '色块',
      image: 'wc7/机制/色块.png',
      page: 'mechanism/色块.html',
      note: '见证者原版机制',
      tagline: '每个色块的颜色需是所在区域中唯一最多的',
      rule: [
        '对于每个色块，其颜色需要是所在区域的色块中唯一最多的。',
        '在无报错等机制相关的符号时，该规则等价于同一区域内没有不同颜色的色块。'
      ],
      related: ['allwrong', 'outlet', 'horn'],
      seasons: []
    },
    {
      id: 'meta',
      name: 'Meta',
      image: 'wc8/机制/Meta.png',
      page: 'mechanism/Meta.html',
      note: '第8届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '作答改为放置给定符号，使题目的解的数量为给定数',
      rule: [
        '题目的作答形式切换为放置给定的符号，要求放置符号后题目的解的数量为给定的数。',
        '在第8届的Meta章节中，给定符号放置于盘外，解的数量要求标注于起点。'
      ],
      related: [],
      seasons: ['wc8']
    },
    {
      id: 'symmetry',
      name: '对称轴',
      image: 'wc8/机制/对称轴.png',
      page: 'mechanism/对称轴.html',
      note: '第8届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '表示所在区域形状的所有对称轴方向',
      rule: [
        '符号表示所在区域形状的所有对称轴方向，符号中未包含的对称轴方向不能是所在区域形状的对称轴。',
        '符号的位置不要求在该区域的真实对称轴上。每个区域内不能多于一个对称轴符号。'
      ],
      related: [],
      seasons: ['wc8']
    },
    {
      id: 'outlet',
      name: '出水口',
      image: 'wc8/机制/出水口.png',
      page: 'mechanism/出水口.html',
      note: '第8届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '所在格缓慢产生水，被水淹没的符号需要报错',
      rule: [
        '画线结束后，出水口所在格子缓慢产生水，水会被线阻挡，受向下重力流动，不考虑气压。',
        '被水淹没的非出水口符号需要报错，特别的，在水中的俄方不参与俄方拼接，抗体不能消除水中的报错符号，可以消除水中的未报错符号，抗体消除符号后抗体和该符号消失。'
      ],
      related: ['colorblock'],
      seasons: ['wc8']
    },
    {
      id: 'horn',
      name: '号角',
      image: 'wc8/机制/号角.png',
      page: 'mechanism/号角.html',
      note: '第8届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '某种颜色的号角全被经过时，该颜色元素放弃报错',
      rule: [
        '总不报错；如果某个颜色的所有号角都被经过，那么该颜色的所有元素放弃报错，但它们不消失。',
        '特别地，放弃报错的抗体不能消除元素，且抗体不能消除放弃报错的元素。'
      ],
      related: ['colorblock'],
      seasons: ['wc8']
    },
    {
      id: 'tradestation',
      name: '交易站',
      image: 'wc8/机制/交易站.png',
      page: 'mechanism/交易站.html',
      note: '第8届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '把第一次被经过处两侧最近的两个符号交换位置',
      rule: [
        '画线结束后，找到交易站第一次被经过的边，沿线分别向前和向后找到第一个经过的除自身外的符号，然后将这两个符号交换位置。',
        '如果交易站没有被经过、在某个方向找不到符号、在某个方向同时找到了两个符号、或两侧找到的两个符号完全相同，则交易站报错并不进行交换。'
      ],
      related: [],
      seasons: ['wc8']
    },
    {
      id: 'stamp',
      name: '印章',
      image: 'wc8/机制/印章.png',
      page: 'mechanism/印章.html',
      note: '第8届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '所有印章的判定范围内的画线情况相同',
      rule: [
        '盘面外的小盘表示印章的判定范围，盘内的所有印章对应的判定范围（可旋转，包括两根短线）内的画线情况相同。'
      ],
      related: [],
      seasons: ['wc8']
    },
    {
      id: 'morse',
      name: '电码',
      image: 'wc8/机制/电码.png',
      page: 'mechanism/电码.html',
      note: '第8届见联会原创机制，以赛中阅读文本形式给出',
      tagline: '表示所在直线上画线经过的点与线',
      rule: [
        '电码表示其所在直线上画线经过的情况，其中经过一个点为点，经过一段线（不计长度）为线，直线上两个方向均可。',
        '电码符号有横和竖两种版本，斜向放置的电码符号允许两个方向之一。'
      ],
      related: [],
      seasons: ['wc8']
    }
    ],

  seasons: [
    {
      id: 'wc1',
      no: 1,
      dir: 'wc1',
      title: '第1届见联会',
      short: '第1届',
      date: '2019-07-15',
      time: '20:00',
      duration: '约 90 分钟',
      format: 'QQ 群内逐题发布，限时提交',
      facts: [
        { k: '比赛时间', v: '2019-07-15 20:00（UTC+8）· 约 90 分钟' },
        { k: '比赛形式', v: 'QQ 群内逐题发布 · 限时提交' }
      ],
      archive: {
        url: 'https://github.com/xxuurruuii/Witcup-Archive/releases/download/wc1/wc1.zip',
        label: '下载第1届原始资料包'
      },
      puzzles: [
        { id: 'A101', name: 'A101', group: 'A1', file: '题目/A101.png' },
        { id: 'A102', name: 'A102', group: 'A1', file: '题目/A102.png' },
        { id: 'A103', name: 'A103', group: 'A1', file: '题目/A103.png' },
        { id: 'A104', name: 'A104', group: 'A1', file: '题目/A104.jpg' },
        { id: 'A105', name: 'A105', group: 'A1', file: '题目/A105.png' },
        { id: 'A106', name: 'A106', group: 'A1', file: '题目/A106.png' },

        { id: 'A201', name: 'A201', group: 'A2', file: '题目/A201.png' },
        { id: 'A202复现', name: 'A202复现', group: 'A2', file: '题目/A202复现.png' },
        { id: 'A203', name: 'A203', group: 'A2', file: '题目/A203.jpg' },
        { id: 'A204', name: 'A204', group: 'A2', file: '题目/A204.png' },
        { id: 'A205单骑', name: 'A205单骑', group: 'A2', file: '题目/A205单骑.png' },
        { id: 'A206', name: 'A206', group: 'A2', file: '题目/A206.jpg' },

        { id: 'A301三角篱笆', name: 'A301三角篱笆', group: 'A3', file: '题目/A301三角篱笆.png' },
        { id: 'A302', name: 'A302', group: 'A3', file: '题目/A302.jpg' },
        { id: 'A303', name: 'A303', group: 'A3', file: '题目/A303.png' },

        { id: 'A401', name: 'A401', group: 'A4', file: '题目/A401.png' },
        { id: 'A501重构', name: 'A501重构', group: 'A5', file: '题目/A501重构.png' },
        { id: 'AT01', name: 'AT01', group: 'AT', file: '题目/AT01.png' },

        { id: 'B101', name: 'B101', group: 'B1', file: '题目/B101.jpg' },
        { id: 'B102', name: 'B102', group: 'B1', file: '题目/B102.jpg' },
        { id: 'B103', name: 'B103', group: 'B1', file: '题目/B103.jpg' },
        { id: 'B104', name: 'B104', group: 'B1', file: '题目/B104.jpg' },
        { id: 'B105', name: 'B105', group: 'B1', file: '题目/B105.jpg' },
        { id: 'B106', name: 'B106', group: 'B1', file: '题目/B106.png' },

        { id: 'B201', name: 'B201', group: 'B2', file: '题目/B201.jpg' },
        { id: 'B202', name: 'B202', group: 'B2', file: '题目/B202.jpg' },
        { id: 'B203', name: 'B203', group: 'B2', file: '题目/B203.jpg' },
        { id: 'B204中心', name: 'B204中心', group: 'B2', file: '题目/B204中心.jpg' },
        { id: 'B205渐远', name: 'B205渐远', group: 'B2', file: '题目/B205渐远.png' },

        { id: 'B301', name: 'B301', group: 'B3', file: '题目/B301.jpg' },
        { id: 'B302', name: 'B302', group: 'B3', file: '题目/B302.jpg' },

        { id: 'B401围城', name: 'B401围城', group: 'B4', file: '题目/B401围城.png' },
        { id: 'B402', name: 'B402', group: 'B4', file: '题目/B402.png' },

        { id: 'BT03', name: 'BT03', group: 'BT', file: '题目/BT03.png' },

        { id: '压轴12合掌', name: '压轴12合掌', group: '压轴', file: '题目/压轴12合掌.jpg' }
      ]
    },

    {
      id: 'wc2',
      no: 2,
      dir: 'wc2',
      title: '第2届见联会',
      short: '第2届',
      date: '2019-10-05',
      time: '晚',
      duration: '约 90 分钟',
      format: 'QQ 群内逐章发布，限时提交',
      facts: [
        { k: '比赛时间', v: '2019-10-05 晚（UTC+8）· 约 90 分钟' },
        { k: '比赛形式', v: 'QQ 群内逐章发布 · A–D 章各 15 分钟，压轴 20 分钟' }
      ],
      archive: {
        url: 'https://github.com/xxuurruuii/Witcup-Archive/releases/download/wc2/wc2.zip',
        label: '下载第2届原始资料包'
      },
      puzzles: [
        { id: 'A01', name: 'A01', group: 'A卷', file: '题目/A卷/A01.png' },
        { id: 'A02', name: 'A02', group: 'A卷', file: '题目/A卷/A02.png' },
        { id: 'A03', name: 'A03', group: 'A卷', file: '题目/A卷/A03.jpg' },
        { id: 'A04初见', name: 'A04初见', group: 'A卷', file: '题目/A卷/A04初见.png' },
        { id: 'A05', name: 'A05', group: 'A卷', file: '题目/A卷/A05.jpg' },
        { id: 'A06', name: 'A06', group: 'A卷', file: '题目/A卷/A06.jpg' },
        { id: 'A07', name: 'A07', group: 'A卷', file: '题目/A卷/A07.png' },
        { id: 'A08双生', name: 'A08双生', group: 'A卷', file: '题目/A卷/A08双生.png' },
        { id: 'A09三个三', name: 'A09三个三', group: 'A卷', file: '题目/A卷/A09三个三.png' },

        { id: 'B反抗1', name: 'B反抗1', group: 'B卷', file: '题目/B卷/B反抗1.jpg' },
        { id: 'B反抗2', name: 'B反抗2', group: 'B卷', file: '题目/B卷/B反抗2.jpg' },
        { id: 'B数方1', name: 'B数方1', group: 'B卷', file: '题目/B卷/B数方1.jpg' },
        { id: 'B数方2', name: 'B数方2', group: 'B卷', file: '题目/B卷/B数方2.jpg' },
        {
          id: 'B竹林',
          name: 'B竹林',
          group: 'B卷',
          file: '题目/B卷/B竹林.jpg',
          note: '含有音频附件，点的顺序为大中小中小 或 小中大中小'
        },
        { id: 'B翻转1', name: 'B翻转1', group: 'B卷', file: '题目/B卷/B翻转1.jpg' },
        { id: 'B翻转2', name: 'B翻转2', group: 'B卷', file: '题目/B卷/B翻转2.jpg' },
        { id: 'B色限1', name: 'B色限1', group: 'B卷', file: '题目/B卷/B色限1.jpg' },
        { id: 'B色限2', name: 'B色限2', group: 'B卷', file: '题目/B卷/B色限2.jpg' },

        { id: 'C01', name: 'C01', group: 'C卷', file: '题目/C卷/C01.png' },
        { id: 'C02升维复现', name: 'C02升维复现', group: 'C卷', file: '题目/C卷/C02升维复现.png' },
        { id: 'C03增长', name: 'C03增长', group: 'C卷', file: '题目/C卷/C03增长.png' },
        { id: 'C04', name: 'C04', group: 'C卷', file: '题目/C卷/C04.png' },
        { id: 'C05九符清一色', name: 'C05九符清一色', group: 'C卷', file: '题目/C卷/C05九符清一色.png' },
        { id: 'C06', name: 'C06', group: 'C卷', file: '题目/C卷/C06.png' },
        { id: 'C07', name: 'C07', group: 'C卷', file: '题目/C卷/C07.png' },
        { id: 'C08', name: 'C08', group: 'C卷', file: '题目/C卷/C08.png' },
        { id: 'C09回旋镖', name: 'C09回旋镖', group: 'C卷', file: '题目/C卷/C09回旋镖.jpg' },

        { id: 'D01', name: 'D01', group: 'D卷', file: '题目/D卷/D01.png' },
        { id: 'D02演化', name: 'D02演化', group: 'D卷', file: '题目/D卷/D02演化.png' },
        { id: 'D03冰雪三色', name: 'D03冰雪三色', group: 'D卷', file: '题目/D卷/D03冰雪三色.jpg' },
        { id: 'D04', name: 'D04', group: 'D卷', file: '题目/D卷/D04.png' },
        { id: 'D05', name: 'D05', group: 'D卷', file: '题目/D卷/D05.png' },
        { id: 'D06', name: 'D06', group: 'D卷', file: '题目/D卷/D06.png' },
        { id: 'D07', name: 'D07', group: 'D卷', file: '题目/D卷/D07.png' },
        { id: 'D08', name: 'D08', group: 'D卷', file: '题目/D卷/D08.png' },
        { id: 'D09超量', name: 'D09超量', group: 'D卷', file: '题目/D卷/D09超量.png' },

        { id: '压轴 插接', name: '压轴 插接', group: '压轴', file: '题目/压轴 插接.png' }
      ]
    },

    {
      id: 'wc3',
      no: 3,
      dir: 'wc3',
      title: '第3届见联会',
      short: '第3届',
      date: '2020-01-30',
      time: '晚',
      duration: '约 90 分钟',
      format: 'QQ 群内逐章发布，限时提交',
      facts: [
        { k: '比赛时间', v: '2020-01-30 晚（UTC+8）· 约 90 分钟' },
        { k: '比赛形式', v: 'QQ 群内逐章发布 · 四部分依次 20、15、20、25 分钟' }
      ],
      archive: {
        url: 'https://github.com/xxuurruuii/Witcup-Archive/releases/download/wc3/wc3.zip',
        label: '下载第3届原始资料包'
      },
      puzzles: [
        { id: '11', name: '11', group: '第1部分', file: '题目/11.png' },
        { id: '12', name: '12', group: '第1部分', file: '题目/12.png' },
        { id: '13', name: '13', group: '第1部分', file: '题目/13.png' },
        { id: '14', name: '14', group: '第1部分', file: '题目/14.png' },
        { id: '15', name: '15', group: '第1部分', file: '题目/15.png' },
        { id: '16', name: '16', group: '第1部分', file: '题目/16.png' },
        { id: '17', name: '17', group: '第1部分', file: '题目/17.png' },
        { id: '18', name: '18', group: '第1部分', file: '题目/18.png' },

        { id: '21同步', name: '21同步', group: '第2部分', file: '题目/21同步.png' },
        { id: '21挡板', name: '21挡板', group: '第2部分', file: '题目/21挡板.png' },
        { id: '21点断', name: '21点断', group: '第2部分', file: '题目/21点断.png' },
        { id: '22二重点', name: '22二重点', group: '第2部分', file: '题目/22二重点.png' },
        { id: '22吞噬细胞', name: '22吞噬细胞', group: '第2部分', file: '题目/22吞噬细胞.png' },
        { id: '22抗原', name: '22抗原', group: '第2部分', file: '题目/22抗原.png' },

        { id: '31', name: '31', group: '第3部分', file: '题目/31.png' },
        { id: '32', name: '32', group: '第3部分', file: '题目/32.png' },
        { id: '33', name: '33', group: '第3部分', file: '题目/33.png' },
        { id: '34', name: '34', group: '第3部分', file: '题目/34.png' },
        { id: '35', name: '35', group: '第3部分', file: '题目/35.png' },
        { id: '36', name: '36', group: '第3部分', file: '题目/36.png' },
        { id: '37', name: '37', group: '第3部分', file: '题目/37.png' },
        { id: '38', name: '38', group: '第3部分', file: '题目/38.png' },

        { id: '41压轴', name: '41压轴', group: '第4部分', file: '题目/41压轴.png' },
        { id: '42大轴', name: '42大轴', group: '第4部分', file: '题目/42大轴.png' }
      ]
    },

    {
      id: 'wc3pre',
      no: 3,
      dir: 'wc3pre',
      title: '第3届见联会样卷',
      short: '第3届样卷',
      date: '',
      time: '',
      duration: '',
      format: '随第3届见联会发布的样卷，非正式比赛',
      facts: [
        { k: '时间', v: '无' },
        { k: '形式', v: '非正式比赛' }
      ],
      puzzles: [
        { id: '11射影几何', name: '11射影几何', group: '第1部分', file: '题目/11射影几何.png' },
        { id: '12墙头水渍', name: '12墙头水渍', group: '第1部分', file: '题目/12墙头水渍.png' },
        { id: '13九子不同', name: '13九子不同', group: '第1部分', file: '题目/13九子不同.png' },
        { id: '14环城高速', name: '14环城高速', group: '第1部分', file: '题目/14环城高速.png' },

        { id: '21位置', name: '21位置', group: '第2部分', file: '题目/21位置.png' },
        { id: '21颜色', name: '21颜色', group: '第2部分', file: '题目/21颜色.png' },
        { id: '22抉择点', name: '22抉择点', group: '第2部分', file: '题目/22抉择点.png' },
        { id: '22疫苗元素', name: '22疫苗元素', group: '第2部分', file: '题目/22疫苗元素.png' },

        { id: '31多孔材料', name: '31多孔材料', group: '第3部分', file: '题目/31多孔材料.png' },
        { id: '32暴雨', name: '32暴雨', group: '第3部分', file: '题目/32暴雨.png' },
        { id: '33飞地', name: '33飞地', group: '第3部分', file: '题目/33飞地.png' },
        { id: '34矩阵', name: '34矩阵', group: '第3部分', file: '题目/34矩阵.png' },

        { id: '41压轴', name: '41压轴', group: '第4部分', file: '题目/41压轴.png' },
        { id: '42大轴', name: '42大轴', group: '第4部分', file: '题目/42大轴.png' }
      ]
    },

    {
      id: 'wc4',
      no: 4,
      dir: 'wc4',
      title: '第4届见联会 Meant To Be A Witness Clone',
      short: '第4届',
      date: '2020-02-23',
      time: '晚',
      duration: '',
      format: '客户端内进行，互动式猜规则',
      spoilerMechanisms: true,
      facts: [
        { k: '比赛时间', v: '2020-02-23 晚（UTC+8）' },
        { k: '比赛形式', v: '首次引入客户端 · 互动式猜规则' }
      ],
      links: [
        {
          label: '打开互动版本',
          url: 'https://html-classic.itch.zone/html/20362935/index.html?v=1794121388',
          primary: true
        },
        {
          label: 'itch.io 页面',
          url: 'https://artless.itch.io/meant-to-be-a-witness-clone'
        }
      ],
      puzzles: [
        { id: '1-1', name: '1-1', group: '第1章', file: '题目/1-1.png' },
        { id: '1-2', name: '1-2', group: '第1章', file: '题目/1-2.png' },
        { id: '1-3', name: '1-3', group: '第1章', file: '题目/1-3.png' },
        { id: '1-4', name: '1-4', group: '第1章', file: '题目/1-4.png' },
        { id: '1-5', name: '1-5', group: '第1章', file: '题目/1-5.png' },
        { id: '1-6', name: '1-6', group: '第1章', file: '题目/1-6.png' },
        { id: '1-7', name: '1-7', group: '第1章', file: '题目/1-7.png' },

        { id: '2-1', name: '2-1', group: '第2章', file: '题目/2-1.png', note: CHAPTER2_NOTE },
        { id: '2-2', name: '2-2', group: '第2章', file: '题目/2-2.png', note: CHAPTER2_NOTE },
        { id: '2-3', name: '2-3', group: '第2章', file: '题目/2-3.png', note: CHAPTER2_NOTE },
        { id: '2-4', name: '2-4', group: '第2章', file: '题目/2-4.png', note: CHAPTER2_NOTE },
        { id: '2-5', name: '2-5', group: '第2章', file: '题目/2-5.png', note: CHAPTER2_NOTE },
        { id: '2-6', name: '2-6', group: '第2章', file: '题目/2-6.png', note: CHAPTER2_NOTE },

        { id: '3-1', name: '3-1', group: '第3章', file: '题目/3-1.png' },
        { id: '3-2', name: '3-2', group: '第3章', file: '题目/3-2.png' },
        { id: '3-3', name: '3-3', group: '第3章', file: '题目/3-3.png' },
        { id: '3-4', name: '3-4', group: '第3章', file: '题目/3-4.png' },
        { id: '3-5', name: '3-5', group: '第3章', file: '题目/3-5.png' },
        { id: '3-6', name: '3-6', group: '第3章', file: '题目/3-6.png' },
        { id: '3-7', name: '3-7', group: '第3章', file: '题目/3-7.png' },
        { id: '3-8', name: '3-8', group: '第3章', file: '题目/3-8.png' },
        { id: '3-9', name: '3-9', group: '第3章', file: '题目/3-9.png' },
        { id: '3-10', name: '3-10', group: '第3章', file: '题目/3-10.png' },
        { id: '3-11', name: '3-11', group: '第3章', file: '题目/3-11.png' },
        { id: '3-12', name: '3-12', group: '第3章', file: '题目/3-12.png' },

        { id: '4-1', name: '4-1', group: '第4章', file: '题目/4-1.png' },
        { id: '4-2', name: '4-2', group: '第4章', file: '题目/4-2.png' },
        { id: '4-3', name: '4-3', group: '第4章', file: '题目/4-3.png' },
        { id: '4-4', name: '4-4', group: '第4章', file: '题目/4-4.png' },
        { id: '4-5', name: '4-5', group: '第4章', file: '题目/4-5.png' },
        { id: '4-6', name: '4-6', group: '第4章', file: '题目/4-6.png' },

        { id: '5-1', name: '5-1', group: '第5章', file: '题目/5-1.png' },
        { id: '5-2', name: '5-2', group: '第5章', file: '题目/5-2.png' },
        { id: '5-3', name: '5-3', group: '第5章', file: '题目/5-3.png' },
        { id: '5-4', name: '5-4', group: '第5章', file: '题目/5-4.png' },
        { id: '5-5', name: '5-5', group: '第5章', file: '题目/5-5.png' },
        { id: '5-6', name: '5-6', group: '第5章', file: '题目/5-6.png' },
        { id: '5-7', name: '5-7', group: '第5章', file: '题目/5-7.png' },
        { id: '5-8', name: '5-8', group: '第5章', file: '题目/5-8.png' },
        { id: '5-9', name: '5-9', group: '第5章', file: '题目/5-9.png' },
        { id: '5-10', name: '5-10', group: '第5章', file: '题目/5-10.png' },
        { id: '5-11', name: '5-11', group: '第5章', file: '题目/5-11.png' },
        { id: '5-12', name: '5-12', group: '第5章', file: '题目/5-12.png' },
        { id: '5-13', name: '5-13', group: '第5章', file: '题目/5-13.png' },

        { id: '6-1', name: '6-1', group: '第6章', file: '题目/6-1.png' },
        { id: '6-2', name: '6-2', group: '第6章', file: '题目/6-2.png' },
        { id: '6-3', name: '6-3', group: '第6章', file: '题目/6-3.png' },
        { id: '6-4', name: '6-4', group: '第6章', file: '题目/6-4.png' },
        { id: '6-5', name: '6-5', group: '第6章', file: '题目/6-5.png' },
        { id: '6-6', name: '6-6', group: '第6章', file: '题目/6-6.png' },
        { id: '6-7', name: '6-7', group: '第6章', file: '题目/6-7.png' },
        { id: '6-8', name: '6-8', group: '第6章', file: '题目/6-8.png' },
        { id: '6-9', name: '6-9', group: '第6章', file: '题目/6-9.png' }
      ]
    },
    {
      id: 'wc5',
      no: 5,
      dir: 'wc5',
      title: '第5届见联会 Meant To Be A Witness Clone 2',
      short: '第5届',
      date: '2020-08-08',
      time: '晚',
      duration: '',
      format: '客户端内进行，交互式猜规则',
      spoilerMechanisms: true,
      facts: [
        { k: '比赛时间', v: '2020-08-08 晚（UTC+8）' },
        { k: '比赛形式', v: '客户端内进行 · 互动式猜规则' }
      ],
      links: [
        {
          label: '打开互动版本',
          url: 'https://html-classic.itch.zone/html/20366691/index.html?v=1794134752',
          primary: true
        },
        {
          label: 'itch.io 页面',
          url: 'https://artless.itch.io/meant-to-be-a-witness-clone-2-not-witness'
        }
      ],
      puzzles: [
        { id: '1-1', name: '1-1', group: '第1章', file: '题目/1-1.png' },
        { id: '1-2', name: '1-2', group: '第1章', file: '题目/1-2.png' },
        { id: '1-3', name: '1-3', group: '第1章', file: '题目/1-3.png' },
        { id: '1-4', name: '1-4', group: '第1章', file: '题目/1-4.png' },
        { id: '1-5', name: '1-5', group: '第1章', file: '题目/1-5.png' },
        { id: '1-6', name: '1-6', group: '第1章', file: '题目/1-6.png' },
        { id: '1-7', name: '1-7', group: '第1章', file: '题目/1-7.png' },

        { id: '2-1', name: '2-1', group: '第2章', file: '题目/2-1.png' },
        { id: '2-2', name: '2-2', group: '第2章', file: '题目/2-2.png' },
        { id: '2-3', name: '2-3', group: '第2章', file: '题目/2-3.png' },
        { id: '2-4', name: '2-4', group: '第2章', file: '题目/2-4.png' },
        { id: '2-5', name: '2-5', group: '第2章', file: '题目/2-5.png' },
        { id: '2-6', name: '2-6', group: '第2章', file: '题目/2-6.png' },
        { id: '2-7', name: '2-7', group: '第2章', file: '题目/2-7.png' },
        { id: '2-8', name: '2-8', group: '第2章', file: '题目/2-8.png' },
        { id: '2-9', name: '2-9', group: '第2章', file: '题目/2-9.png' },
        { id: '2-10', name: '2-10', group: '第2章', file: '题目/2-10.png' },
        { id: '2-11', name: '2-11', group: '第2章', file: '题目/2-11.png' },
        { id: '2-12', name: '2-12', group: '第2章', file: '题目/2-12.png' },
        { id: '2-13', name: '2-13', group: '第2章', file: '题目/2-13.png' },
        { id: '2-14', name: '2-14', group: '第2章', file: '题目/2-14.png' },
        { id: '2-15', name: '2-15', group: '第2章', file: '题目/2-15.png' },

        { id: '3-1', name: '3-1', group: '第3章', file: '题目/3-1.png' },
        { id: '3-2', name: '3-2', group: '第3章', file: '题目/3-2.png' },
        { id: '3-3', name: '3-3', group: '第3章', file: '题目/3-3.png' },
        { id: '3-4', name: '3-4', group: '第3章', file: '题目/3-4.png' },
        { id: '3-5', name: '3-5', group: '第3章', file: '题目/3-5.png' },
        { id: '3-6', name: '3-6', group: '第3章', file: '题目/3-6.png' },
        { id: '3-7', name: '3-7', group: '第3章', file: '题目/3-7.png' },
        { id: '3-8', name: '3-8', group: '第3章', file: '题目/3-8.png' },
        { id: '3-9', name: '3-9', group: '第3章', file: '题目/3-9.png' },
        { id: '3-10', name: '3-10', group: '第3章', file: '题目/3-10.png' },
        { id: '3-11', name: '3-11', group: '第3章', file: '题目/3-11.png' },
        { id: '3-12', name: '3-12', group: '第3章', file: '题目/3-12.png' },
        { id: '3-13', name: '3-13', group: '第3章', file: '题目/3-13.png' },
        { id: '3-14', name: '3-14', group: '第3章', file: '题目/3-14.png' },
        { id: '3-15', name: '3-15', group: '第3章', file: '题目/3-15.png' },
        { id: '3-16', name: '3-16', group: '第3章', file: '题目/3-16.png' },
        { id: '3-17', name: '3-17', group: '第3章', file: '题目/3-17.png' },
        { id: '3-18', name: '3-18', group: '第3章', file: '题目/3-18.png' },
        { id: '3-19', name: '3-19', group: '第3章', file: '题目/3-19.png' },
        { id: '3-20', name: '3-20', group: '第3章', file: '题目/3-20.png' },
        { id: '3-21', name: '3-21', group: '第3章', file: '题目/3-21.png' },
        { id: '3-22', name: '3-22', group: '第3章', file: '题目/3-22.png' },
        { id: '3-23', name: '3-23', group: '第3章', file: '题目/3-23.png' },
        { id: '3-24', name: '3-24', group: '第3章', file: '题目/3-24.png' },
        { id: '3-25', name: '3-25', group: '第3章', file: '题目/3-25.png' },
        { id: '3-26', name: '3-26', group: '第3章', file: '题目/3-26.png' },

        { id: '4-1', name: '4-1', group: '第4章', file: '题目/4-1.png' },
        { id: '4-2', name: '4-2', group: '第4章', file: '题目/4-2.png' },
        { id: '4-3', name: '4-3', group: '第4章', file: '题目/4-3.png' },
        { id: '4-4', name: '4-4', group: '第4章', file: '题目/4-4.png' },
        { id: '4-5', name: '4-5', group: '第4章', file: '题目/4-5.png' },
        { id: '4-6', name: '4-6', group: '第4章', file: '题目/4-6.png' },
        { id: '4-7', name: '4-7', group: '第4章', file: '题目/4-7.png' },
        { id: '4-8', name: '4-8', group: '第4章', file: '题目/4-8.png' },
        { id: '4-9', name: '4-9', group: '第4章', file: '题目/4-9.png' },
        { id: '4-10', name: '4-10', group: '第4章', file: '题目/4-10.png' },
        { id: '4-11', name: '4-11', group: '第4章', file: '题目/4-11.png' },
        { id: '4-12', name: '4-12', group: '第4章', file: '题目/4-12.png' },
        { id: '4-13', name: '4-13', group: '第4章', file: '题目/4-13.png' },
        { id: '4-14', name: '4-14', group: '第4章', file: '题目/4-14.png' },
        { id: '4-15', name: '4-15', group: '第4章', file: '题目/4-15.png' },
        { id: '4-16', name: '4-16', group: '第4章', file: '题目/4-16.png' },
        { id: '4-17', name: '4-17', group: '第4章', file: '题目/4-17.png' },
        { id: '4-18', name: '4-18', group: '第4章', file: '题目/4-18.png' },
        { id: '4-19', name: '4-19', group: '第4章', file: '题目/4-19.png' },
        { id: '4-20', name: '4-20', group: '第4章', file: '题目/4-20.png' },
        { id: '4-21', name: '4-21', group: '第4章', file: '题目/4-21.png' },
        { id: '4-22', name: '4-22', group: '第4章', file: '题目/4-22.png' },
        { id: '4-23', name: '4-23', group: '第4章', file: '题目/4-23.png' },
        { id: '4-24', name: '4-24', group: '第4章', file: '题目/4-24.png' },
        { id: '4-25', name: '4-25', group: '第4章', file: '题目/4-25.png' },
        { id: '4-26', name: '4-26', group: '第4章', file: '题目/4-26.png' },
        { id: '4-27', name: '4-27', group: '第4章', file: '题目/4-27.png' },
        { id: '4-28', name: '4-28', group: '第4章', file: '题目/4-28.png' },
        { id: '4-29', name: '4-29', group: '第4章', file: '题目/4-29.png' },

        { id: '5-1', name: '5-1', group: '第5章', file: '题目/5-1.png' },
        { id: '5-2', name: '5-2', group: '第5章', file: '题目/5-2.png' },
        { id: '5-3', name: '5-3', group: '第5章', file: '题目/5-3.png' },
        { id: '5-4', name: '5-4', group: '第5章', file: '题目/5-4.png' },
        { id: '5-5', name: '5-5', group: '第5章', file: '题目/5-5.png' },
        { id: '5-6', name: '5-6', group: '第5章', file: '题目/5-6.png' },
        { id: '5-7', name: '5-7', group: '第5章', file: '题目/5-7.png' },
        { id: '5-8', name: '5-8', group: '第5章', file: '题目/5-8.png' },
        { id: '5-9', name: '5-9', group: '第5章', file: '题目/5-9.png' },
        { id: '5-10', name: '5-10', group: '第5章', file: '题目/5-10.png' },
        { id: '5-11', name: '5-11', group: '第5章', file: '题目/5-11.png' },
        { id: '5-12', name: '5-12', group: '第5章', file: '题目/5-12.png' },
        { id: '5-13', name: '5-13', group: '第5章', file: '题目/5-13.png' },
        { id: '5-14', name: '5-14', group: '第5章', file: '题目/5-14.png' },
        { id: '5-15', name: '5-15', group: '第5章', file: '题目/5-15.png' },
        { id: '5-16', name: '5-16', group: '第5章', file: '题目/5-16.png' },
        { id: '5-17', name: '5-17', group: '第5章', file: '题目/5-17.png' },

        { id: '6-1', name: '6-1', group: '第6章', file: '题目/6-1.png' },
        { id: '6-2', name: '6-2', group: '第6章', file: '题目/6-2.png' },
        { id: '6-3', name: '6-3', group: '第6章', file: '题目/6-3.png' },
        { id: '6-4', name: '6-4', group: '第6章', file: '题目/6-4.png' },
        { id: '6-5', name: '6-5', group: '第6章', file: '题目/6-5.png' },
        { id: '6-6', name: '6-6', group: '第6章', file: '题目/6-6.png' },
        { id: '6-7', name: '6-7', group: '第6章', file: '题目/6-7.png' },
        { id: '6-8', name: '6-8', group: '第6章', file: '题目/6-8.png' },
        { id: '6-9', name: '6-9', group: '第6章', file: '题目/6-9.png' },
        { id: '6-10', name: '6-10', group: '第6章', file: '题目/6-10.png' },
        { id: '6-11', name: '6-11', group: '第6章', file: '题目/6-11.png' },
        { id: '6-12', name: '6-12', group: '第6章', file: '题目/6-12.png' },
        { id: '6-13', name: '6-13', group: '第6章', file: '题目/6-13.png' },
        { id: '6-14', name: '6-14', group: '第6章', file: '题目/6-14.png' },
        { id: '6-15', name: '6-15', group: '第6章', file: '题目/6-15.png' },
        { id: '6-16', name: '6-16', group: '第6章', file: '题目/6-16.png' },
        { id: '6-17', name: '6-17', group: '第6章', file: '题目/6-17.png' },

        { id: '7-1', name: '7-1', group: '第7章', file: '题目/7-1.png' },
        { id: '7-2', name: '7-2', group: '第7章', file: '题目/7-2.png' },
        { id: '7-3', name: '7-3', group: '第7章', file: '题目/7-3.png' },
        { id: '7-4', name: '7-4', group: '第7章', file: '题目/7-4.png' },
        { id: '7-5', name: '7-5', group: '第7章', file: '题目/7-5.png' },
        { id: '7-6', name: '7-6', group: '第7章', file: '题目/7-6.png' },
        { id: '7-7', name: '7-7', group: '第7章', file: '题目/7-7.png' },
        { id: '7-8', name: '7-8', group: '第7章', file: '题目/7-8.png' },
        { id: '7-9', name: '7-9', group: '第7章', file: '题目/7-9.png' },
        { id: '7-10', name: '7-10', group: '第7章', file: '题目/7-10.png' },
        { id: '7-11', name: '7-11', group: '第7章', file: '题目/7-11.png' },
        { id: '7-12', name: '7-12', group: '第7章', file: '题目/7-12.png' },
        { id: '7-13', name: '7-13', group: '第7章', file: '题目/7-13.png' },
        { id: '7-14', name: '7-14', group: '第7章', file: '题目/7-14.png' },
        { id: '7-15', name: '7-15', group: '第7章', file: '题目/7-15.png' },
        { id: '7-16', name: '7-16', group: '第7章', file: '题目/7-16.png' },

        { id: '8-1', name: '8-1', group: '第8章', file: '题目/8-1.png' }
      ]
    },
    {
      id: 'wc6',
      no: 6,
      dir: 'wc6',
      title: '第6届见联会',
      short: '第6届',
      date: '2021-01-21',
      time: '下午',
      duration: '限时 2.5 小时',
      format: '限时图片做题并提交',
      mechanismOrder: [
        'choice', 'twopoint', 'linesplit', 'pushblock', 'boxpoint', 'arrow', 'resist', 'antigen', 'phagocyte', 'flip', 'num', 'enlarge', 'congruent',
        'climit', 'ring', 'dot', 'cloud', 'fractal', 'newpath', 'newocto', 'newpoly', 'newtri', 'newanti', 'cupid', 'pillar', 'gravity'
      ],
      facts: [
        { k: '比赛时间', v: '2021-01-21 下午（UTC+8）· 限时 2.5 小时' },
        { k: '比赛形式', v: '限时图片做题并提交' }
      ],
      archive: {
        url: 'https://github.com/xxuurruuii/Witcup-Archive/releases/download/wc6/wc6.zip',
        label: '下载第6届原始资料包'
      },
      puzzles: [
        { id: 'A1冰与火之舞', name: 'A1冰与火之舞', group: 'A卷', file: '题目/A1冰与火之舞.jpg' },
        { id: 'A2列阵', name: 'A2列阵', group: 'A卷', file: '题目/A2列阵.jpg' },
        { id: 'A3数独', name: 'A3数独', group: 'A卷', file: '题目/A3数独.jpg' },
        { id: 'A4藏宝图', name: 'A4藏宝图', group: 'A卷', file: '题目/A4藏宝图.jpg' },
        { id: 'A5运送物资', name: 'A5运送物资', group: 'A卷', file: '题目/A5运送物资.jpg' },
        { id: 'A6蜂窝谜图', name: 'A6蜂窝谜图', group: 'A卷', file: '题目/A6蜂窝谜图.jpg' },
        { id: 'A7百慕小三角', name: 'A7百慕小三角', group: 'A卷', file: '题目/A7百慕小三角.jpg' },
        { id: 'A8步步高升', name: 'A8步步高升', group: 'A卷', file: '题目/A8步步高升.jpg' },
        { id: 'A9简单的几何学', name: 'A9简单的几何学', group: 'A卷', file: '题目/A9简单的几何学.jpg' },
        { id: 'A10世界线收束', name: 'A10世界线收束', group: 'A卷', file: '题目/A10世界线收束.jpg' },

        { id: 'B1-3', name: 'B1-3', group: 'B卷', file: '题目/B1-3.jpg', count: 0 },
        { id: 'B1命中注定', name: 'B1命中注定', group: 'B卷', file: '题目/B1命中注定.jpg' },
        { id: 'B2金弓', name: 'B2金弓', group: 'B卷', file: '题目/B2金弓.jpg' },
        { id: 'B3蝴蝶仙子', name: 'B3蝴蝶仙子', group: 'B卷', file: '题目/B3蝴蝶仙子.jpg' },
        { id: 'B4-6', name: 'B4-6', group: 'B卷', file: '题目/B4-6.jpg', count: 0 },
        { id: 'B4八大山人', name: 'B4八大山人', group: 'B卷', file: '题目/B4八大山人.jpg' },
        { id: 'B5双重点阵', name: 'B5双重点阵', group: 'B卷', file: '题目/B5双重点阵.jpg' },
        { id: 'B6经典追求', name: 'B6经典追求', group: 'B卷', file: '题目/B6经典追求.jpg' },
        { id: 'B7-9', name: 'B7-9', group: 'B卷', file: '题目/B7-9.jpg', count: 0 },
        { id: 'B7来我身边', name: 'B7来我身边', group: 'B卷', file: '题目/B7来我身边.jpg' },
        { id: 'B8引力乱流', name: 'B8引力乱流', group: 'B卷', file: '题目/B8引力乱流.jpg' },
        { id: 'B9众星捧月', name: 'B9众星捧月', group: 'B卷', file: '题目/B9众星捧月.jpg' },

        { id: 'C1平行宇宙', name: 'C1平行宇宙', group: 'C卷', file: '题目/C1平行宇宙.jpg' },
        { id: 'C2雷达迷宫', name: 'C2雷达迷宫', group: 'C卷', file: '题目/C2雷达迷宫.jpg' },
        { id: 'C3四季回环', name: 'C3四季回环', group: 'C卷', file: '题目/C3四季回环.jpg' },
        { id: 'C4无彩世界', name: 'C4无彩世界', group: 'C卷', file: '题目/C4无彩世界.jpg' },
        { id: 'C5勇攀高峰-1', name: 'C5勇攀高峰-1', group: 'C卷', file: '题目/C5勇攀高峰-1.jpg' },
        { id: 'C5勇攀高峰-2', name: 'C5勇攀高峰-2', group: 'C卷', file: '题目/C5勇攀高峰-2.jpg', count: 0 },
        { id: 'C6张灯结彩', name: 'C6张灯结彩', group: 'C卷', file: '题目/C6张灯结彩.jpg' }
      ]
    },
    {
      id: 'wc7',
      no: 7,
      dir: 'wc7',
      title: '第7届见联会 What the Witness?',
      short: '第7届',
      date: '2021-08-15',
      time: '晚',
      duration: '限时 2.5 小时',
      format: '客户端内进行，交互式猜规则',
      spoilerMechanisms: true,
      mechanismOrder: ['island', 'cosmic', 'pathmatch', 'minesweeper', 'laser', 'allwrong'],
      facts: [
        { k: '比赛时间', v: '2021-08-15 19:30–22:00（UTC+8）· 限时 2.5 小时' },
        { k: '比赛形式', v: '客户端内进行 · 自动判题 · 互动式猜规则' }
      ],
      links: [
        {
          label: '打开互动版本',
          url: 'https://html-classic.itch.zone/html/20661242/index.html?v=1795090754',
          primary: true
        }
      ],
      puzzles: [
        { id: 'N00', name: 'N00', group: 'N', file: '题目/N00.png' },
        { id: 'N01', name: 'N01', group: 'N', file: '题目/N01.png' },
        { id: 'N02', name: 'N02', group: 'N', file: '题目/N02.png' },
        { id: 'N03', name: 'N03', group: 'N', file: '题目/N03.png' },
        { id: 'N04', name: 'N04', group: 'N', file: '题目/N04.png' },
        { id: 'N05', name: 'N05', group: 'N', file: '题目/N05.png' },
        { id: 'N06', name: 'N06', group: 'N', file: '题目/N06.png' },
        { id: 'N07', name: 'N07', group: 'N', file: '题目/N07.png' },
        { id: 'N08', name: 'N08', group: 'N', file: '题目/N08.png' },
        { id: 'N09', name: 'N09', group: 'N', file: '题目/N09.png' },
        { id: 'N10', name: 'N10', group: 'N', file: '题目/N10.png' },
        { id: 'N11', name: 'N11', group: 'N', file: '题目/N11.png' },

        { id: 'A01', name: 'A01', group: 'A', file: '题目/A01.png' },
        { id: 'A02', name: 'A02', group: 'A', file: '题目/A02.png' },
        { id: 'A03', name: 'A03', group: 'A', file: '题目/A03.png' },
        { id: 'A04', name: 'A04', group: 'A', file: '题目/A04.png' },
        { id: 'A05', name: 'A05', group: 'A', file: '题目/A05.png' },
        { id: 'A06', name: 'A06', group: 'A', file: '题目/A06.png' },
        { id: 'A07', name: 'A07', group: 'A', file: '题目/A07.png' },
        { id: 'A08', name: 'A08', group: 'A', file: '题目/A08.png' },
        { id: 'A09', name: 'A09', group: 'A', file: '题目/A09.png' },
        { id: 'A10', name: 'A10', group: 'A', file: '题目/A10.png' },
        { id: 'A11', name: 'A11', group: 'A', file: '题目/A11.png' },
        { id: 'A12', name: 'A12', group: 'A', file: '题目/A12.png' },

        { id: 'B01', name: 'B01', group: 'B', file: '题目/B01.png' },
        { id: 'B02', name: 'B02', group: 'B', file: '题目/B02.png' },
        { id: 'B03', name: 'B03', group: 'B', file: '题目/B03.png' },
        { id: 'B04', name: 'B04', group: 'B', file: '题目/B04.png' },
        { id: 'B05', name: 'B05', group: 'B', file: '题目/B05.png' },
        { id: 'B06', name: 'B06', group: 'B', file: '题目/B06.png' },
        { id: 'B08', name: 'B08', group: 'B', file: '题目/B08.png' },
        { id: 'B09', name: 'B09', group: 'B', file: '题目/B09.png' },
        { id: 'B11', name: 'B11', group: 'B', file: '题目/B11.png' },
        { id: 'B10', name: 'B10', group: 'B', file: '题目/B10.png' },
        { id: 'B07', name: 'B07', group: 'B', file: '题目/B07.png' },

        { id: 'C01', name: 'C01', group: 'C', file: '题目/C01.png' },
        { id: 'C02', name: 'C02', group: 'C', file: '题目/C02.png' },
        { id: 'C03', name: 'C03', group: 'C', file: '题目/C03.png' },
        { id: 'C04', name: 'C04', group: 'C', file: '题目/C04.png' },
        { id: 'C05', name: 'C05', group: 'C', file: '题目/C05.png' },
        { id: 'C06', name: 'C06', group: 'C', file: '题目/C06.png' },
        { id: 'C07', name: 'C07', group: 'C', file: '题目/C07.png' },
        { id: 'C08', name: 'C08', group: 'C', file: '题目/C08.png' },
        { id: 'C09', name: 'C09', group: 'C', file: '题目/C09.png' },
        { id: 'C10', name: 'C10', group: 'C', file: '题目/C10.png' },
        { id: 'C14', name: 'C14', group: 'C', file: '题目/C14.png' },
        { id: 'C21', name: 'C21', group: 'C', file: '题目/C21.png' },
        { id: 'C22', name: 'C22', group: 'C', file: '题目/C22.png' },
        { id: 'C23', name: 'C23', group: 'C', file: '题目/C23.png' },
        { id: 'C24', name: 'C24', group: 'C', file: '题目/C24.png' },
        { id: 'C15', name: 'C15', group: 'C', file: '题目/C15.png' },
        { id: 'C16', name: 'C16', group: 'C', file: '题目/C16.png' },
        { id: 'C17', name: 'C17', group: 'C', file: '题目/C17.png' },
        { id: 'C25', name: 'C25', group: 'C', file: '题目/C25.png' },
        { id: 'C26', name: 'C26', group: 'C', file: '题目/C26.png' },
        { id: 'C11', name: 'C11', group: 'C', file: '题目/C11.png' },
        { id: 'C12', name: 'C12', group: 'C', file: '题目/C12.png' },
        { id: 'C13', name: 'C13', group: 'C', file: '题目/C13.png' },
        { id: 'C19', name: 'C19', group: 'C', file: '题目/C19.png' },
        { id: 'C27', name: 'C27', group: 'C', file: '题目/C27.png' },
        { id: 'C28', name: 'C28', group: 'C', file: '题目/C28.png' },
        { id: 'C29', name: 'C29', group: 'C', file: '题目/C29.png' },
        { id: 'C34', name: 'C34', group: 'C', file: '题目/C34.png' },
        { id: 'C30', name: 'C30', group: 'C', file: '题目/C30.png' },
        { id: 'C31', name: 'C31', group: 'C', file: '题目/C31.png' },
        { id: 'C33', name: 'C33', group: 'C', file: '题目/C33.png' },
        { id: 'C32', name: 'C32', group: 'C', file: '题目/C32.png' },
        { id: 'C18', name: 'C18', group: 'C', file: '题目/C18.png' },
        { id: 'C20', name: 'C20', group: 'C', file: '题目/C20.png' },

        { id: 'E01', name: 'E01', group: 'E', file: '题目/E01.png' },
        { id: 'E02', name: 'E02', group: 'E', file: '题目/E02.png' },
        { id: 'E03', name: 'E03', group: 'E', file: '题目/E03.png' },
        { id: 'E04', name: 'E04', group: 'E', file: '题目/E04.png' },
        { id: 'E05', name: 'E05', group: 'E', file: '题目/E05.png' },
        { id: 'E01-2', name: 'E01-2', group: 'E', file: '题目/E01-2.png' },
        { id: 'E02-2', name: 'E02-2', group: 'E', file: '题目/E02-2.png' },
        { id: 'E03-2', name: 'E03-2', group: 'E', file: '题目/E03-2.png' },
        { id: 'E06', name: 'E06', group: 'E', file: '题目/E06.png' },
        { id: 'E07', name: 'E07', group: 'E', file: '题目/E07.png' },
        { id: 'E08', name: 'E08', group: 'E', file: '题目/E08.png' },
        { id: 'E09', name: 'E09', group: 'E', file: '题目/E09.png' },
        { id: 'E10', name: 'E10', group: 'E', file: '题目/E10.png' },
        { id: 'E11', name: 'E11', group: 'E', file: '题目/E11.png' },
        { id: 'E12', name: 'E12', group: 'E', file: '题目/E12.png' },
        { id: 'E13', name: 'E13', group: 'E', file: '题目/E13.png' },
        { id: 'E14', name: 'E14', group: 'E', file: '题目/E14.png' },
        { id: 'E15', name: 'E15', group: 'E', file: '题目/E15.png' },

        { id: 'D01', name: 'D01', group: 'D', file: '题目/D01.png' },
        { id: 'D02', name: 'D02', group: 'D', file: '题目/D02.png' },
        { id: 'D03', name: 'D03', group: 'D', file: '题目/D03.png' },
        { id: 'D04', name: 'D04', group: 'D', file: '题目/D04.png' },
        { id: 'D05', name: 'D05', group: 'D', file: '题目/D05.png' },
        { id: 'D06', name: 'D06', group: 'D', file: '题目/D06.png' },
        { id: 'D07', name: 'D07', group: 'D', file: '题目/D07.png' },
        { id: 'D08', name: 'D08', group: 'D', file: '题目/D08.png' },
        { id: 'D09', name: 'D09', group: 'D', file: '题目/D09.png' },
        { id: 'D10', name: 'D10', group: 'D', file: '题目/D10.png' },
        { id: 'D11', name: 'D11', group: 'D', file: '题目/D11.png' },
        { id: 'D12', name: 'D12', group: 'D', file: '题目/D12.png' },
        { id: 'D13', name: 'D13', group: 'D', file: '题目/D13.png' },
        { id: 'D14', name: 'D14', group: 'D', file: '题目/D14.png' },
        { id: 'D15', name: 'D15', group: 'D', file: '题目/D15.png' },
        { id: 'D17', name: 'D17', group: 'D', file: '题目/D17.png' },
        { id: 'D19', name: 'D19', group: 'D', file: '题目/D19.png' },
        { id: 'D22', name: 'D22', group: 'D', file: '题目/D22.png' },
        { id: 'D20', name: 'D20', group: 'D', file: '题目/D20.png' },

        { id: 'F01', name: 'F01', group: 'F', file: '题目/F01.png' },
        { id: 'F02', name: 'F02', group: 'F', file: '题目/F02.png' },
        { id: 'F03', name: 'F03', group: 'F', file: '题目/F03.png' },
        { id: 'F04', name: 'F04', group: 'F', file: '题目/F04.png' },
        { id: 'F05', name: 'F05', group: 'F', file: '题目/F05.png' },
        { id: 'F06', name: 'F06', group: 'F', file: '题目/F06.png' },
        { id: 'F07', name: 'F07', group: 'F', file: '题目/F07.png' },
        { id: 'F14', name: 'F14', group: 'F', file: '题目/F14.png' },
        { id: 'F13', name: 'F13', group: 'F', file: '题目/F13.png' },
        { id: 'F08', name: 'F08', group: 'F', file: '题目/F08.png' },
        { id: 'F10', name: 'F10', group: 'F', file: '题目/F10.png' },
        { id: 'F09', name: 'F09', group: 'F', file: '题目/F09.png' },
        { id: 'F11', name: 'F11', group: 'F', file: '题目/F11.png' },
        { id: 'F15', name: 'F15', group: 'F', file: '题目/F15.png' },
        { id: 'F16', name: 'F16', group: 'F', file: '题目/F16.png' },
        { id: 'F17', name: 'F17', group: 'F', file: '题目/F17.png' },

        { id: 'H01-1', name: 'H01-1', group: 'H', file: '题目/H01-1.png' },
        { id: 'H01-2', name: 'H01-2', group: 'H', file: '题目/H01-2.png' },
        { id: 'H01-3', name: 'H01-3', group: 'H', file: '题目/H01-3.png' },
        { id: 'H01-4', name: 'H01-4', group: 'H', file: '题目/H01-4.png' },
        { id: 'H01-5', name: 'H01-5', group: 'H', file: '题目/H01-5.png' },
        { id: 'H01', name: 'H01', group: 'H', file: '题目/H01.png' },
        { id: 'H02-1', name: 'H02-1', group: 'H', file: '题目/H02-1.png' },
        { id: 'H02-2', name: 'H02-2', group: 'H', file: '题目/H02-2.png' },
        { id: 'H02-3', name: 'H02-3', group: 'H', file: '题目/H02-3.png' },
        { id: 'H02-4', name: 'H02-4', group: 'H', file: '题目/H02-4.png' },
        { id: 'H02-5', name: 'H02-5', group: 'H', file: '题目/H02-5.png' },
        { id: 'H02', name: 'H02', group: 'H', file: '题目/H02.png' }
      ]
    },
    {
      id: 'wc8',
      no: 8,
      dir: 'wc8',
      title: '第8届见联会',
      short: '第8届',
      date: '2021-10-04',
      time: '晚',
      duration: '限时 2 小时 20 分',
      format: '限时图片做题并提交',
      groupSuffix: '',
      mechanismOrder: ['meta', 'symmetry', 'outlet', 'horn', 'tradestation', 'stamp', 'morse'],
      facts: [
        { k: '比赛时间', v: '2021-10-04 19:00–21:20（UTC+8）· 限时 2 小时 20 分' },
        { k: '比赛形式', v: '限时图片做题并提交' }
      ],
      archive: {
        url: 'https://github.com/xxuurruuii/Witcup-Archive/releases/download/wc8/wc8.zip',
        label: '下载第8届原始资料包'
      },
      puzzles: [
        { id: 'Meta-1', name: 'Meta 1', group: 'Meta', file: '题目/Meta/0001.jpg', count: 0 },
        { id: 'Meta-2', name: 'Meta 2', group: 'Meta', file: '题目/Meta/0002.jpg', count: 4 },
        { id: 'Meta-3', name: 'Meta 3', group: 'Meta', file: '题目/Meta/0003.jpg', count: 3 },
        { id: 'Meta-4', name: 'Meta 4', group: 'Meta', file: '题目/Meta/0004.jpg' },

        { id: '对称轴-0', name: '0', group: '对称轴', file: '题目/对称轴/0.png' },
        { id: '对称轴-1', name: '1', group: '对称轴', file: '题目/对称轴/1.png' },
        { id: '对称轴-2', name: '2', group: '对称轴', file: '题目/对称轴/2.png' },
        { id: '对称轴-3', name: '3', group: '对称轴', file: '题目/对称轴/3.png' },
        { id: '对称轴-4', name: '4', group: '对称轴', file: '题目/对称轴/4.png' },
        { id: '对称轴-5', name: '5', group: '对称轴', file: '题目/对称轴/5.png' },
        { id: '对称轴-6', name: '6', group: '对称轴', file: '题目/对称轴/6.png' },
        { id: '对称轴-7', name: '7', group: '对称轴', file: '题目/对称轴/7.png' },
        { id: '对称轴-8', name: '8', group: '对称轴', file: '题目/对称轴/8.png' },
        { id: '对称轴-9', name: '9', group: '对称轴', file: '题目/对称轴/9.png' },

        { id: '灌水-描述', name: '描述', group: '灌水', file: '题目/灌水/描述.png', count: 0 },
        { id: '灌水-1', name: '1', group: '灌水', file: '题目/灌水/1.png' },
        { id: '灌水-2', name: '2', group: '灌水', file: '题目/灌水/2.png' },
        { id: '灌水-3', name: '3', group: '灌水', file: '题目/灌水/3.png' },
        { id: '灌水-4', name: '4', group: '灌水', file: '题目/灌水/4.png' },
        { id: '灌水-5', name: '5', group: '灌水', file: '题目/灌水/5.png' },
        { id: '灌水-6', name: '6', group: '灌水', file: '题目/灌水/6.png' },
        { id: '灌水-7', name: '7', group: '灌水', file: '题目/灌水/7.png' },
        { id: '灌水-8', name: '8', group: '灌水', file: '题目/灌水/8.png' },

        { id: '号角-图例', name: '图例', group: '号角', file: '题目/号角/图例.png', count: 0 },
        { id: '号角-1_1', name: '1_1', group: '号角', file: '题目/号角/1_1.png' },
        { id: '号角-1_2', name: '1_2', group: '号角', file: '题目/号角/1_2.png' },
        { id: '号角-1_3', name: '1_3', group: '号角', file: '题目/号角/1_3.png' },
        { id: '号角-1_4', name: '1_4', group: '号角', file: '题目/号角/1_4.png' },
        { id: '号角-2_1', name: '2_1', group: '号角', file: '题目/号角/2_1.png' },
        { id: '号角-3_1', name: '3_1', group: '号角', file: '题目/号角/3_1.png' },
        { id: '号角-3_2', name: '3_2', group: '号角', file: '题目/号角/3_2.png' },
        { id: '号角-4_1', name: '4_1', group: '号角', file: '题目/号角/4_1.png' },
        { id: '号角-4_2', name: '4_2', group: '号角', file: '题目/号角/4_2.png' },

        { id: '交易-规则', name: '规则', group: '交易', file: '题目/交易/规则.jpg', count: 0 },
        { id: '交易-2分', name: '2分', group: '交易', file: '题目/交易/2分.jpg' },
        { id: '交易-3分1', name: '3分1', group: '交易', file: '题目/交易/3分1.jpg' },
        { id: '交易-3分2', name: '3分2', group: '交易', file: '题目/交易/3分2.jpg' },
        { id: '交易-4分1', name: '4分1', group: '交易', file: '题目/交易/4分1.jpg' },
        { id: '交易-4分2', name: '4分2', group: '交易', file: '题目/交易/4分2.jpg' },
        { id: '交易-4分3', name: '4分3', group: '交易', file: '题目/交易/4分3.jpg' },

        { id: '印章-1-3', name: '1-3', group: '印章', file: '题目/印章/1-3.jpg', count: 3 },
        { id: '印章-4', name: '4', group: '印章', file: '题目/印章/4.jpg' },

        { id: '电码-A1（0.5）', name: 'A1（0.5）', group: '电码', file: '题目/电码/A1（0.5）.png' },
        { id: '电码-A1X（0.5）', name: 'A1X（0.5）', group: '电码', file: '题目/电码/A1X（0.5）.png' },
        { id: '电码-A1Y（0.5）', name: 'A1Y（0.5）', group: '电码', file: '题目/电码/A1Y（0.5）.png' },
        { id: '电码-A2（1）', name: 'A2（1）', group: '电码', file: '题目/电码/A2（1）.png' },
        { id: '电码-A3（1）', name: 'A3（1）', group: '电码', file: '题目/电码/A3（1）.png' },
        { id: '电码-A4（1）', name: 'A4（1）', group: '电码', file: '题目/电码/A4（1）.png' },
        { id: '电码-A5（1）', name: 'A5（1）', group: '电码', file: '题目/电码/A5（1）.png' },
        { id: '电码-A6（2）', name: 'A6（2）', group: '电码', file: '题目/电码/A6（2）.png' },
        { id: '电码-A7（2）', name: 'A7（2）', group: '电码', file: '题目/电码/A7（2）.png' },
        { id: '电码-A8（1.5）', name: 'A8（1.5）', group: '电码', file: '题目/电码/A8（1.5）.png' },
        { id: '电码-A9（2）', name: 'A9（2）', group: '电码', file: '题目/电码/A9（2）.png' },
        { id: '电码-A10（2）', name: 'A10（2）', group: '电码', file: '题目/电码/A10（2）.png' },
        { id: '电码-A11（2）', name: 'A11（2）', group: '电码', file: '题目/电码/A11（2）.png' },
        { id: '电码-沙滩脚印（3）', name: '沙滩脚印（3）', group: '电码', file: '题目/电码/沙滩脚印（3）.png' }
      ]
    }
  ]
};

/* 作答记录保存在浏览器本地，键名在各页面之间共用。 */
window.WC_answerKey = function (seasonId, puzzleId) {
  return 'wc-answer-' + seasonId + '-' + puzzleId;
};
