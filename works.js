/*
 * ============================================================
 *  Chris 的作品集 · 网站数据文件（只需要改这一个文件就能加新作品！）
 *  Chris's Portfolio — All site content lives here.
 * ============================================================
 *
 * 【怎么加一个新作品？ How to add a new work?】
 *   1. 把封面图（建议 16:9 横图，比如 960x540 的 jpg）放到 assets/covers/ 文件夹里
 *      （可选）宣传海报放 assets/posters/，手机扫码图放 assets/qr/
 *      （如果不放二维码图片，网站也能直接显示链接按钮）
 *   2. 复制文件最下面注释里的【新作品模板】，粘贴到下面 works 数组的最后面
 *   3. 填上中英文标题、介绍、亮点和链接（url），保存并上传到 GitHub 就完成啦！
 *
 * 【小规则】
 *   - 作品顺序 = 按创作时间排列（越上面越早，最新的放最后面；徽章文字可以自己写）
 *   - category 写 "game" 表示网页游戏；以后加非游戏作品时可以写 "tool"、"app" 等，
 *     并在下面的 categories 里补一句中英文名字，网页会自动出现分类筛选按钮！
 *   - 颜色 accent / accent2 是这个作品的主题渐变色（卡片边框光晕、标题、大按钮都会用它）
 * ============================================================
 */

window.SITE_DATA = {
  // 站点与个人信息（中英文双语）
  profile: {
    name: 'Chris',
    githubUser: 'x414',
    githubUrl: 'https://github.com/x414',
    siteUrl: 'https://x414.github.io/',
    // 顶部小胶囊
    heroBadge: {
      zh: '🏀 北京 · 9 岁男孩 · 用 AI 做游戏',
      en: '🏀 9-Year-Old Boy from Beijing · Building Games with AI'
    },
    // 主标题（高亮部分是海报同款荧光绿）
    heroTitleA: { zh: '我用 AI 做了', en: 'I Made' },
    heroTitleB: { zh: '三款网页游戏', en: '3 Web Games with AI' },
    heroSub: {
      zh: 'AI 创作 · 网页即玩 · 完全免费不用注册',
      en: 'Built with AI · Play in Any Browser · Free & No Sign-up'
    },
    heroDesc: {
      zh: '你好！我是 Chris。我喜欢把脑子里奇奇怪怪的想法做成真正能玩的游戏：有方块搭建的世界、小猫和刀盾狗的战斗，还有 3D 篮球馆！不管你是用手机还是电脑，点一下就能进来玩。',
      en: "Hi! I'm Chris. I love turning my wildest ideas into real, playable games — a blocky world you can build in, an epic battle between a cat and a sword-and-shield dog, and a 3D basketball arena! Just click and play on your phone, tablet, or computer."
    },
    heroBtnWorks: { zh: '🎮 看看我的游戏', en: '🎮 Explore My Games' },
    heroBtnAbout: { zh: '👋 认识一下 Chris', en: '👋 Meet Chris' },

    aboutTitle: { zh: '关于 Chris', en: 'About Chris' },
    aboutSub: { zh: '爱打球、爱骑车、爱捣鼓游戏的北京男孩', en: 'A Beijing boy who loves basketball, cycling, and making games' },
    aboutBio: {
      zh: '大家好，我叫 Chris，来自中国北京，今年 9 岁，是一名小学三年级学生。我最喜欢的运动是打篮球，平时在学校篮球场和小区公园打球，是北京北控和北京首钢两支球队的小球迷（喜欢里勒，也喜欢周琦）！不打球的时候，我喜欢去温榆河公园骑自行车。我还很喜欢用 AI 智能体当“画笔”，把自己的想法做成网页游戏，让大家不用下载就能一起玩。',
      en: "Hi everyone! I'm Chris, a 9-year-old boy from Beijing, China (Grade 3). Basketball is my favorite sport — I play at school and in my neighborhood park, and I'm a fan of both Beijing Beikong and Beijing Shougang (I like Riller and Zhou Qi!). When I'm not on the court, I love riding my bike at Wenyu River Park. I also enjoy using AI agents to turn my imagination into web games that anyone can play instantly — no downloads needed."
    },
    hobbies: [
      { icon: '🏀', zh: '篮球 · 北控 & 首钢小球迷', en: 'Basketball · Beikong & Shougang fan' },
      { icon: '🚴', zh: '骑行 · 温榆河公园', en: 'Cycling · Wenyu River Park' },
      { icon: '🤖', zh: 'AI 智能体创作', en: 'Creating with AI Agents' },
      { icon: '🎮', zh: '设计游戏玩法与关卡', en: 'Designing Gameplay & Levels' }
    ],
    stats: [
      { num: '9', label: { zh: '岁的少年创作者', en: 'Years Old Creator' } },
      { num: '3', label: { zh: '款已上线的网页游戏', en: 'Live Web Games' } },
      { num: '106', label: { zh: '件武器在哈基米里', en: 'Weapons in Haki' } },
      { num: '20', label: { zh: '支 CBA 球队可选', en: 'CBA Teams to Pick' } }
    ],
    moreTitle: { zh: '下一个作品正在路上…', en: 'Next creation coming soon…' },
    moreDesc: {
      zh: 'Chris 还在不断冒出新点子，这里以后会放上更多网页游戏和小作品，欢迎常来看看！',
      en: 'Chris always has new ideas brewing. More web games and creative projects will be added here — stay tuned!'
    },
    footerNote: {
      zh: '所有游戏都托管在云端，点开链接就能玩，不用下载安装。来玩之前记得看清每张卡片上的「推荐设备」提示哦！谢谢你的来访！',
      en: 'All games are hosted online — click a link to play with no downloads. Please check the "Recommended Devices" note on each game card before playing. Thanks for visiting!'
    }
  },

  // 分类字典：只有作品里出现了多于 1 种 category 时，网页才会自动显示分类筛选栏
  categories: {
    all: { zh: '全部作品', en: 'All Works' },
    game: { zh: '🎮 网页游戏', en: '🎮 Web Games' },
    tool: { zh: '🛠️ 小工具', en: '🛠️ Tools & Apps' }
  },

  // 界面固定文案
  ui: {
    brand: { zh: 'Chris 的作品集', en: "Chris's Works" },
    navWorks: { zh: '作品', en: 'Works' },
    navAbout: { zh: '关于我', en: 'About' },
    worksTitle: { zh: '🎮 我的作品', en: '🎮 My Works' },
    worksSub: {
      zh: '按创作顺序排列 · 点开链接直接开玩（请注意每张卡片的推荐设备提示）',
      en: 'In the order I built them · Click to play (check the recommended device on each card)'
    },
    viewPoster: { zh: '🖼️ 宣传海报', en: '🖼️ Poster' },
    scanQr: { zh: '📱 扫码玩', en: '📱 QR Code' },
    playNow: { zh: '🚀 立即开玩', en: '🚀 Play Now' },
    openInNewTab: { zh: '新窗口打开 · 免下载免注册', en: 'Opens in a new tab · No download or sign-up needed' },
    deviceLabel: { zh: '设备说明', en: 'Devices' },
    avatarAlt: { zh: 'Chris 的像素风篮球头像（24 号紫色队服）', en: "Pixel-art basketball avatar of Chris in purple #24 jersey" },
    qrTitle: { zh: '手机扫一扫，直接开玩', en: 'Scan with Your Phone to Play' },
    qrHint: { zh: '用手机相机或微信扫一扫上面的二维码：', en: 'Open your phone camera and scan the code above:' },
    copyLink: { zh: '复制链接', en: 'Copy Link' },
    copied: { zh: '✅ 已复制到剪贴板！', en: '✅ Copied to clipboard!' },
    copyFail: { zh: '请长按或选中上面的链接复制', en: 'Long-press or select the link above to copy' },
    openGame: { zh: '打开游戏', en: 'Open Game' },
    posterTitle: { zh: '游戏宣传海报', en: 'Game Poster' },
    close: { zh: '关闭', en: 'Close' },
    shareSite: { zh: '🔗 分享这个网站', en: '🔗 Share This Site' },
    shareText: { zh: '来看看 Chris 做的网页游戏！', en: "Check out Chris's web games!" },
    shareOk: { zh: '✅ 网站链接已复制，快发给朋友吧！', en: '✅ Site link copied — send it to your friends!' },
    madeBy: { zh: '用好奇心和 AI 做出来 · 托管于 GitHub Pages', en: 'Made with curiosity & AI · Hosted on GitHub Pages' },
    comingTag: { zh: '敬请期待', en: 'Stay Tuned' },
    showPosterZhNote: { zh: '（海报为中文版，点下方按钮可直接开玩）', en: '(Poster is in Chinese — use the button below to play directly)' }
  },

  // ===================== 作品列表（按时间从早到晚） =====================
  works: [
    // ---------- 01 我的世界 · 网页版 ----------
    {
      id: 'mycraft-web',
      category: 'game',
      accent: '#4ade80',
      accent2: '#22c55e',
      cover: 'assets/covers/mc.jpg',
      poster: 'assets/posters/mc.jpg',
      qr: 'assets/qr/mc.png',
      url: 'https://mycraft-web.app.workbuddy.host/?sharecode=4FW2CYKNUH',
      badge: { zh: '作品 #01 · 我的第一个游戏', en: '#01 · My First Game' },
      title: { zh: '我的世界 · 网页版', en: 'Minecraft · Web' },
      shortTitle: { zh: '我的世界', en: 'Minecraft' },
      titleSuffix: { zh: '', en: '' },
      tagline: { zh: '打开浏览器就能玩，点开链接就到！', en: 'Open your browser and jump right in — click & play!' },
      caption: {
        zh: '⚔️ 生存模式：亲卫军跟着你，AK-47、火箭弹、坦克全都能用',
        en: '⚔️ Survival mode: your guards follow you — AK-47, rockets & tanks all usable!'
      },
      desc: {
        zh: '我自己做的一个方块世界！不但能撸树挖矿、盖房子打僵尸，还能带着亲卫军去村庄打仗，或者从一座 5×5 的小空岛一路打到末地打龙。',
        en: 'My very own blocky sandbox world! Chop trees, mine and build houses to survive zombie nights — or lead your royal guards into village battles, or fight all the way from a tiny 5×5 SkyBlock island to the End Dragon.'
      },
      deviceTone: 'warn',
      deviceBar: {
        zh: '适合电脑、平板电脑玩；手机不推荐（屏幕太小、不好操作）',
        en: 'Best on computer & tablet; not recommended on phones (screen too small)'
      },
      pills: [
        { icon: '🕹️', zh: '网页版 · 不用下载', en: 'In Browser · No Download' },
        { icon: '💻', zh: '电脑 / 平板都能玩', en: 'Computer & Tablet Ready' },
        { icon: '🎁', zh: '免费 · 不用注册', en: 'Free · No Sign-up' }
      ],
      features: [
        { icon: '⚔️', title: { zh: '生存模式', en: 'Survival' }, desc: { zh: '带兵在村庄打仗，购物框想拿什么拿什么', en: 'Battle in villages with your army and shop for gear' } },
        { icon: '🧱', title: { zh: '创造模式', en: 'Creative' }, desc: { zh: '撸树挖矿做工具，盖房子，晚上打僵尸', en: 'Chop wood, craft tools, build houses & fight zombies' } },
        { icon: '☁️', title: { zh: '空岛生存', en: 'SkyBlock' }, desc: { zh: '从 5×5 小岛开始，一路打到末地打龙', en: 'Start on a tiny 5×5 island and journey to the dragon' } }
      ],
      highlights: [
        { zh: '🐑 打羊掉羊毛 → 做床 → 晚上睡觉', en: '🐑 Wool from sheep → craft a bed → sleep at night' },
        { zh: '💬 首页留言板：能留言、能回复', en: '💬 Guestbook with replies on the home screen' },
        { zh: '⌨️ 电脑鼠标键盘操作，平板也能触屏玩', en: '⌨️ Keyboard & mouse on PC, touch controls on tablet' }
      ],
      keys: null
    },

    // ---------- 02 哈基米大战刀盾狗 ----------
    {
      id: 'haki-vs-dog',
      category: 'game',
      accent: '#fbbf24',
      accent2: '#38bdf8',
      cover: 'assets/covers/haki.jpg',
      poster: 'assets/posters/haki.jpg',
      qr: 'assets/qr/haki.png',
      url: 'https://haki-vs-dog.app.workbuddy.host/?sharecode=T2WTTWB5LR',
      badge: { zh: '作品 #02 · 第二款游戏', en: '#02 · My Second Game' },
      title: { zh: '哈基米大战刀盾狗', en: 'Haki vs. Shield Dog' },
      shortTitle: { zh: '哈基米大战刀盾狗', en: 'Haki vs. Dog' },
      titleSuffix: { zh: '', en: '' },
      tagline: { zh: '9 岁小朋友用 AI 做的网页小游戏，打开网页就能玩！', en: 'A web game made by a 9-year-old with AI — open & play!' },
      caption: {
        zh: '🐱 拿剑的哈基米 vs 举盾的刀盾狗 —— 谁会更胜一筹？',
        en: '🐱 Sword-wielding Haki vs. shield-bearing Dog — who will win?'
      },
      desc: {
        zh: '戴护目镜的小猫“哈基米”挑战举着盾牌和宝剑的“刀盾狗”！你可以调兵遣将用计谋，也能亲自上场出招，看看谁的战术更厉害。',
        en: 'Haki the goggle-wearing cat challenges a dog warrior with sword and shield! Command your army with clever stratagems or jump into battle yourself to unleash special moves.'
      },
      deviceTone: 'good',
      deviceBar: {
        zh: '手机、平板、电脑都能玩（手机有专门适配的大按钮）',
        en: 'Works great on phones, tablets & computers (big touch buttons on mobile)'
      },
      pills: [
        { icon: '🗡️', zh: '106 件武器', en: '106 Weapons' },
        { icon: '⚔️', zh: '双人对战', en: '2-Player Battle' },
        { icon: '🌀', zh: '疯狂模式', en: 'Crazy Mode' }
      ],
      features: [
        { icon: '🗡️', title: { zh: '106 件奇葩武器', en: '106 Wacky Weapons' }, desc: { zh: 'AK-47、平底锅、RK 火箭弹全都能用', en: 'AK-47s, frying pans, and the mighty RK rocket' } },
        { icon: '📜', title: { zh: '三十六计玩计谋', en: '36 Ancient Stratagems' }, desc: { zh: '空城计、调虎离山，动动脑筋以智取胜', en: 'Outsmart enemies with tricks like Empty Fort Strategy' } },
        { icon: '⚔️', title: { zh: '单双人都能玩', en: 'Solo or 2-Player' }, desc: { zh: '三种难度挑战电脑，或和朋友同屏 PK', en: '3 AI difficulties, or share one screen with a friend' } },
        { icon: '🎬', title: { zh: '精彩瞬间回放', en: 'Highlight Replays' }, desc: { zh: '打得太精彩了？随时回放刚才的高光时刻', en: 'Replay the most exciting moments of the battle' } }
      ],
      highlights: [
        { zh: '📱 手机 · 平板 · 💻 电脑都能玩', en: '📱 Phone · Tablet · 💻 Computer friendly' },
        { zh: '🎯 三档难度：轻松 / 普通 / 高手', en: '🎯 3 difficulties: Easy / Normal / Hard' },
        { zh: '🎁 完全免费 · 不用下载', en: '🎁 Totally free · No download needed' }
      ],
      keys: null
    },

    // ---------- 03 我的 CBA 5v5 ----------
    {
      id: 'my-cba-5v5',
      category: 'game',
      accent: '#fb923c',
      accent2: '#facc15',
      cover: 'assets/covers/cba.jpg',
      poster: 'assets/posters/cba.jpg',
      qr: 'assets/qr/cba.png',
      url: 'https://my-cba-5v5.app.workbuddy.host/?sharecode=HZKXH2DZQO',
      badge: { zh: '作品 #03 · 最新作品', en: '#03 · My Latest Game' },
      title: { zh: '我的 CBA 5v5', en: 'My CBA 5v5' },
      shortTitle: { zh: '我的 CBA 5v5', en: 'CBA 5v5' },
      titleSuffix: { zh: '篮球之夜', en: 'Basketball Night' },
      tagline: {
        zh: '选支队、挑个球员当自己，打满 19 轮，把名字送上领奖台！',
        en: 'Pick a team, play as your favorite star, finish 19 rounds and reach the podium!'
      },
      caption: {
        zh: '🏀 第三人称视角 · 5v5 全场 —— 20 支 CBA 球队、2026 赛季真实名单',
        en: '🏀 3rd-person view · Full 5v5 — 20 CBA teams with 2026 season rosters'
      },
      desc: {
        zh: '专为篮球迷做的 3D 赛季篮球游戏！选一支 CBA 球队，化身里勒或周琦上场打球，一路打进季后赛，把名字写上金银铜牌领奖台。',
        en: 'A 3D basketball season game made for hoops fans! Choose your CBA team, step onto the court as stars like Riller or Zhou Qi, battle through the season and win medals on the podium.'
      },
      deviceTone: 'warn',
      deviceBar: {
        zh: '电脑、平板都能玩；手机支持不好、不好操作，不推荐用手机',
        en: 'Works well on computers and tablets; poor support on phones — not recommended'
      },
      pills: [
        { icon: '🏀', zh: '网页版 3D 篮球赛季游戏', en: 'Web 3D Basketball Season' },
        { icon: '📅', zh: '2026 赛季', en: '2026 Season' },
        { icon: '💻', zh: '电脑 / 平板都能玩', en: 'Computer & Tablet Ready' }
      ],
      features: [
        { icon: '🏟️', title: { zh: '3D 真球馆', en: 'Real 3D Arena' }, desc: { zh: '观众席、主席台、记分屏全都有', en: 'Crowds, benches and live scoreboards all included' } },
        { icon: '😎', title: { zh: '真人脸球员', en: 'Real Players' }, desc: { zh: '里勒、周琦、赵睿，挑谁就当谁', en: 'Riller, Zhou Qi, Zhao Rui — be whoever you like' } },
        { icon: '📣', title: { zh: '教练暂停讲战术', en: 'Coach Timeouts' }, desc: { zh: '每场 3 次，教练走出通道支招', en: '3 per game — coach steps out with smart tips' } },
        { icon: '💬', title: { zh: '你的留言真的会改', en: 'Fan Ideas Added' }, desc: { zh: '主动抢球 Q 键就是球迷留言加的', en: 'The Q-key steal came from a fan suggestion!' } }
      ],
      highlights: [
        { zh: '🏆 真实规则 · 一键存档 · 全赛季金银铜牌领奖台', en: '🏆 Real rules · One-click save · Gold, silver & bronze podiums' }
      ],
      keys: {
        label: { zh: '4 组按键', en: '4 Keys' },
        sub: { zh: '30 秒上手', en: 'Learn in 30s' },
        items: [
          { key: { zh: '方向键', en: 'Arrows' }, desc: { zh: '走和转', en: 'Move & turn' } },
          { key: { zh: '空格', en: 'Space' }, desc: { zh: '投篮 / 扣篮 / 抢板 / 盖帽', en: 'Shoot / Dunk / Rebound / Block' } },
          { key: { zh: 'E', en: 'E' }, desc: { zh: '传球 / 要球', en: 'Pass / Call ball' } },
          { key: { zh: 'Q', en: 'Q' }, desc: { zh: '靠近对手再按 · 主动抢球', en: 'Near rival · Steal the ball' } }
        ]
      }
    }
  ]
};

/*
 * ============================================================
 * 【新作品模板】复制下面整段（去掉开头每行的 // ）到上面 works 数组最后面即可：
 *
 *     ,{
 *       id: 'my-new-work',
 *       category: 'game', // 非游戏作品可以改成 'tool' 等，并在上方 categories 里加名字
 *       accent: '#a78bfa', accent2: '#ec4899', // 主题色（卡片边框、标题、按钮颜色）
 *       cover: 'assets/covers/new.jpg',   // 必填：封面图（建议 16:9）
 *       poster: '',                       // 可选：宣传海报路径，不填就不显示海报按钮
 *       qr: 'assets/qr/new.png',          // 可选：二维码图片，不填也能正常玩
 *       url: 'https://你的作品链接/?sharecode=xxxxxx',
 *       badge: { zh: '作品 #04 · 最新作品', en: '#04 · My Latest Work' },
 *       title: { zh: '新作品中文名', en: 'New Work English Name' },
 *       titleSuffix: { zh: '', en: '' },
 *       tagline: { zh: '一句话吸引人介绍', en: 'One catchy sentence' },
 *       caption: { zh: '封面图下方小字说明', en: 'Small caption under the cover image' },
 *       desc: { zh: '详细一点的中英文介绍，写清亮点和玩法。', en: 'A short friendly description in English.' },
 *       deviceTone: 'good', // 支持设备提示条颜色：'good'=绿色(全设备友好) 或 'warn'=黄色(仅部分设备支持)
 *       deviceBar: { zh: '适合什么设备、不建议什么设备写清楚', en: 'Recommended and unsupported devices' },
 *       pills: [ { icon: '✨', zh: '亮点标签', en: 'Tag' } ],
 *       features: [
 *         { icon: '🔥', title: { zh: '特色 1', en: 'Feature 1' }, desc: { zh: '一句话解释', en: 'Short explanation' } }
 *       ],
 *       highlights: [ { zh: '🎁 免费不用注册', en: '🎁 Free, no sign-up' } ],
 *       keys: null
 *     }
 * ============================================================
 */
