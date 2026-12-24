(function () {
  var Y = window.Yunyu;
  var OFFSETS = [1, 3, 7, 12, 18, 25];
  var FEATURED_KEY = 'yunyu_featured_v1';
  var ANCHOR_KEY = 'yunyu_featured_anchor_v1';
  var DAY = 24 * 60 * 60 * 1000;

  var pool = [
    {
      slug: 'slow-productivity',
      title: '慢一点，反而更快：我的低摩擦工作流',
      excerpt: '待办清单越写越长，真正完成的事却没有变多。过去半年，我试着给工作流做减法，发现“慢一点”常常才是更快的路径。',
      category: '效率',
      tags: ['工作流', '专注', '习惯'],
      glyph: '慢',
      tone: 'mint',
      kicker: '效率 · 工作方法',
      readTime: 5,
      content: [
        { type: 'p', text: '我们很容易把“忙碌”误认为“进展”：消息秒回、会议排满、待办清单越拉越长，但到了周末回头看，真正推动事情向前的结果却寥寥无几。问题往往不在于时间不够，而在于每一次切换都悄悄收走了注意力。' },
        { type: 'h2', text: '先减少，再优化' },
        { type: 'p', text: '多数效率方法都在教我们如何塞进更多任务，可我的经验恰好相反：先把不必要的事拿掉，剩下的部分反而不需要复杂的技巧。一个低摩擦的工作流，应该让你几乎不用做决定就能开始。' },
        { type: 'list', items: ['每天只选三件真正重要的事，写在便签上，而不是散落在五个应用里。', '把同类任务放在同一时段处理，例如集中回复消息、集中写文档，减少上下文切换。', '给日程留出 20% 的空白，用来接住意外，也给思考留一点呼吸。'] },
        { type: 'quote', text: '好的系统不是让你做更多，而是帮你更从容地决定不做什么。' },
        { type: 'h2', text: '给任务一个“完成定义”' },
        { type: 'p', text: '拖延经常不是因为懒，而是因为任务在脑海里是一团模糊的雾。“整理项目资料”听起来就让人想逃，而“把三份周报合并成一页摘要”则清楚得多。开始之前，用一句话写清楚做完是什么样子，行动的门槛会立刻降低。' },
        { type: 'note', text: '试试这个练习：今天只做一件事——把清单里最让你抗拒的那一项，拆成一个 15 分钟内可以完成的小动作。' },
        { type: 'p', text: '慢下来不是降低标准，而是把力气放在真正重要的地方。当你不再被清单追着跑，反而更容易把一件事做完、做好。' }
      ]
    },
    {
      slug: 'design-with-constraints',
      title: '约束不是敌人：小团队如何用限制做设计',
      excerpt: '预算有限、人手有限、时间有限，听起来都是坏消息。但真正让设计变得清晰的，往往正是这些不得不面对的限制。',
      category: '设计',
      tags: ['设计方法', '约束', '团队协作'],
      glyph: '界',
      tone: 'peach',
      kicker: '设计 · 方法',
      readTime: 4,
      content: [
        { type: 'p', text: '刚开始做设计时，我总觉得理想状态是“没有限制”：自由地探索、自由地发挥。后来才发现，无限的可能性往往带来无限的犹豫。约束像河岸，看似限制了水流，其实决定了河流的方向。' },
        { type: 'h2', text: '把限制写成设计简报' },
        { type: 'p', text: '当团队说“我们要一个更好看的页面”时，这几乎无法执行。把限制摊开来讲会更有效：必须在两周内上线、只支持两种屏幕尺寸、文案不能超过 40 个字、不能引入新的组件库。每一条限制，都会帮你排除一批不合适的方案。' },
        { type: 'list', items: ['先明确不可变的条件：时间、技术栈、品牌规范、内容体量。', '再明确这次唯一要解决的问题，不要试图顺手解决所有历史遗留问题。', '最后才讨论风格。风格是结果，不是起点。'] },
        { type: 'h3', text: '限制会逼出优先级' },
        { type: 'p', text: '如果只能保留一个按钮，你会保留哪个？如果首屏只能放一句话，你会说什么？这类问题看似极端，却能迅速暴露真正重要的信息。很多“必须有”的功能，其实只是“有了也不错”。' },
        { type: 'quote', text: '成熟的设计不是把一切放进去，而是清楚地知道什么可以暂时不放。' },
        { type: 'p', text: '下一次接到任务时，不妨先问：我们的限制是什么？把答案写下来贴在屏幕旁边。你会发现，边界越清楚，创造力反而越容易发生。' }
      ]
    },
    {
      slug: 'reading-notes-system',
      title: '把读过的书留下来：一套轻量读书笔记法',
      excerpt: '读了很多书，却总觉得什么也没留下？也许你需要的不是更强的记忆力，而是一个足够简单的记录方式。',
      category: '阅读',
      tags: ['阅读', '笔记', '知识管理'],
      glyph: '读',
      tone: 'sky',
      kicker: '阅读 · 笔记',
      readTime: 5,
      content: [
        { type: 'p', text: '我曾经很喜欢在书上划线，一本书读完，荧光笔五颜六色，很有成就感。但几个月后被问到“这本书讲了什么”，我却只能说出一个模糊的印象。划线是阅读的痕迹，不是理解的证明。' },
        { type: 'h2', text: '一页纸就够了' },
        { type: 'p', text: '后来我把笔记压缩到一页纸，只回答三个问题：这本书在讨论什么问题？作者给出的核心答案是什么？哪一点会改变我接下来的行动？写不满一页没关系，写不出第三个问题的答案，才说明这本书可能还没有真正进入我的生活。' },
        { type: 'list', items: ['合上书之后再写，不要一边读一边抄。', '用自己的话复述，尽量不使用原文的句子。', '只保留一个立刻可以实践的行动，而不是十条“以后有空再做”。'] },
        { type: 'note', text: '笔记的价值不在于完整，而在于它能不能在未来的某个时刻，被你重新想起来。' },
        { type: 'h2', text: '让笔记之间发生联系' },
        { type: 'p', text: '单本书的笔记像一座孤岛。每隔一段时间，我会翻出最近的几页笔记，看看它们是否在讨论相似的话题：关于专注、关于取舍、关于如何与他人协作。把这些共同点写成一段自己的总结，零散的知识才开始长成结构。' },
        { type: 'quote', text: '读过的书不会自动成为你的，只有被复述、被连接、被使用过的部分才会。' },
        { type: 'p', text: '如果你也想开始，不妨从下一本书做起：读完合上书，拿出一张纸，写下三句话。工具不重要，开始留下痕迹才重要。' }
      ]
    },
    {
      slug: 'css-layout-intuition',
      title: '让布局更自然：从间距系统开始',
      excerpt: '为什么有些页面看起来就是更舒服？答案常常不在配色，而在那些不易察觉、却处处一致的间距里。',
      category: '前端',
      tags: ['CSS', '布局', '设计系统'],
      glyph: '格',
      tone: 'lilac',
      kicker: '前端 · CSS',
      readTime: 6,
      content: [
        { type: 'p', text: '写 CSS 时，我们很容易把注意力放在“用什么属性”上：Flex 还是 Grid，绝对定位还是文档流。但真正决定页面气质的，往往是更朴素的东西——元素之间隔了多远，以及这些距离之间有没有关系。' },
        { type: 'h2', text: '用一套尺度代替随手写数字' },
        { type: 'p', text: '如果没有约定，间距会变成 13px、18px、22px 这样各自为政的数字。页面未必难看，却很难形成节奏。选一个基数，比如 4px，再挑出少数几个常用的档位，让每一次留白都有依据。' },
        { type: 'code', lang: 'css', text: ':root {\n  --space-1: 0.25rem;  /* 4px  */\n  --space-2: 0.5rem;   /* 8px  */\n  --space-3: 0.75rem;  /* 12px */\n  --space-4: 1rem;     /* 16px */\n  --space-6: 1.5rem;   /* 24px */\n  --space-10: 2.5rem;  /* 40px */\n}\n\n.card {\n  padding: var(--space-6);\n  gap: var(--space-4);\n}' },
        { type: 'h2', text: '让“关系近的靠得更近”' },
        { type: 'p', text: '格式塔心理学里有一条很实用的原则：彼此相关的元素，在视觉上应该更接近。标题和它的正文是一组，卡片与卡片之间是另一组。如果组内间距和组间间距差不多，读者就需要额外费力去判断谁和谁是一伙的。' },
        { type: 'list', items: ['标题与正文的间距，应小于正文与下一段标题的间距。', '表单标签紧贴输入框，不同字段之间则留出明显空隙。', '卡片内部留白可以大一些，但卡片之间的间距必须稳定且一致。'] },
        { type: 'quote', text: '布局不是把东西摆上去，而是告诉读者的眼睛：先看这里，再看那里。' },
        { type: 'p', text: '当间距不再是随手决定的数字，页面会慢慢长出秩序感。这种秩序不抢眼，却会让人说不清为什么，就是觉得舒服。' }
      ]
    },
    {
      slug: 'digital-declutter',
      title: '数字断舍离：只留下真正会用的东西',
      excerpt: '收藏夹里躺着上千篇文章，下载目录里堆着叫不出名字的文件。给数字生活做一次减法，比买一个更大的硬盘更有效。',
      category: '生活',
      tags: ['整理', '数字生活', '极简'],
      glyph: '简',
      tone: 'sage',
      kicker: '生活 · 整理',
      readTime: 4,
      content: [
        { type: 'p', text: '物理空间里的杂物会让人烦躁，数字空间里的杂物却更隐蔽：它们不占地方，也不会绊倒你，只是安静地堆在收藏夹、下载目录和聊天记录里，直到某天你想找一份文件，翻了十分钟也没找到。' },
        { type: 'h2', text: '收藏不等于拥有' },
        { type: 'p', text: '看到好文章先点收藏，是很多人缓解信息焦虑的方式。但收藏这个动作本身，带给我们的往往只是“以后会看”的错觉。判断一条内容是否值得留下，标准可以很简单：如果今天不存，我下周还会想起它吗？' },
        { type: 'list', items: ['收藏时顺手加一个不超过五个字的标签，比如“写作”“配色”。', '每周花十分钟清空“稍后阅读”，读完就删，没读且不再心动的也删。', '每季度整理一次下载目录，把确认无用的文件直接删除。'] },
        { type: 'note', text: '断舍离的目标不是拥有更少的东西，而是让留下的每一样东西，都能被你轻松找到和使用。' },
        { type: 'h2', text: '给文件一个固定的家' },
        { type: 'p', text: '比“整理得勤”更重要的是“放得固定”。项目文件放进以项目命名的文件夹，灵感记录只用一个入口，照片按年月归档。规则不需要复杂，但需要你在每一次保存时都愿意遵守。' },
        { type: 'quote', text: '一个文件最好的位置，是你下次需要它时，不用思考就能找到的地方。' },
        { type: 'p', text: '数字空间清爽之后，你会发现省下的不只是搜索的时间，还有一种“事情都在掌控之中”的安定感。' }
      ]
    },
    {
      slug: 'writing-for-clarity',
      title: '写清楚，是最被低估的能力',
      excerpt: '写文档、发消息、做汇报，本质上都是同一件事：把脑中的想法，准确地放进另一个人的脑子里。',
      category: '写作',
      tags: ['写作', '表达', '沟通'],
      glyph: '写',
      tone: 'sand',
      kicker: '写作 · 表达',
      readTime: 5,
      content: [
        { type: 'p', text: '很多人觉得写作是作家的事，直到工作里第一次需要写需求文档、项目周报或一封说明邮件。这时候才发现，把事情写清楚有多难：你以为自己说明白了，对方却问出了你完全没预料到的问题。' },
        { type: 'h2', text: '先给结论，再给理由' },
        { type: 'p', text: '读者的注意力是有限的。与其按照自己思考的顺序铺陈，不如先告诉对方最重要的结论，再补充支撑它的理由和细节。这不是套路，而是对读者时间的尊重。尤其是向上汇报或跨团队协作时，结论前置能省下大量的来回确认。' },
        { type: 'list', items: ['第一段回答：发生了什么、需要谁做什么、什么时候完成。', '后面再展开背景、备选方案与取舍依据。', '如果一段话读完不知道想表达什么，就把它删掉重写。'] },
        { type: 'h2', text: '用具体的词替换模糊的词' },
        { type: 'p', text: '“尽快处理一下”“体验不太好”“差不多完成了”，这些表达在说话时很自然，写下来却会制造歧义。把它们换成可验证的描述：今天下午三点前给出初稿、首次加载超过三秒、还差最后一项测试。清楚的文字，往往也是想清楚的证明。' },
        { type: 'quote', text: '写作不是把漂亮的句子排列出来，而是把模糊的念头逼到清晰的地方。' },
        { type: 'note', text: '一个有效的自检方法：把文档发给一个不了解背景的同事，看他能否只读一遍就复述出你的核心意思。' },
        { type: 'p', text: '写清楚并不需要华丽的辞藻，它需要的是换位思考，以及愿意多改一遍的耐心。这项能力一旦练成，会在每一次沟通里悄悄回报你。' }
      ]
    },
    {
      slug: 'first-principles-side-project',
      title: '做一个小产品，从最小闭环开始',
      excerpt: '想法很多，完成很少。不是因为你不够自律，而是一开始就把范围想得太大。小产品真正的起点，是跑通一个最小的闭环。',
      category: '产品',
      tags: ['产品', '副业', '实践'],
      glyph: '做',
      tone: 'rose',
      kicker: '产品 · 实践',
      readTime: 6,
      content: [
        { type: 'p', text: '几乎每个做产品的人都有一份长长的想法清单：一个更好的笔记工具、一个给独立开发者的社区、一个能自动整理照片的应用。它们听起来都不错，但大多数停在了“等我有时间”那一步。' },
        { type: 'h2', text: '闭环比功能重要' },
        { type: 'p', text: '一个产品的最小闭环，是“有人遇到问题 → 使用你的方案 → 得到结果”。它可能简陋到只是一个表单加一封自动邮件，也可能是一个只有三个页面的小网站。重要的是整条链路真实跑通，而不是某一个环节做得特别精致。' },
        { type: 'list', items: ['先手工服务前十个用户，确认问题真实存在。', '用最熟悉的技术实现，不要在选型上追求完美。', '只保留一条主路径，把边角情况记下来，暂时不做。'] },
        { type: 'quote', text: '在有人真正使用之前，所有的功能都只是假设。' },
        { type: 'h2', text: '给自己一个短周期' },
        { type: 'p', text: '把第一个版本限制在一到两个周末，是一个很好的约束。它逼你面对取舍：哪个功能不做也能交付？哪个页面可以先用最简单的方式呈现？当时间盒结束，你必须把它交给真实的人，而不是继续在本地打磨。' },
        { type: 'note', text: '发布不是终点，而是收集真实反馈的开始。哪怕只有五个人试用，他们的行为也比你的想象可靠得多。' },
        { type: 'p', text: '小产品最大的价值，未必是它最终赚了多少钱，而是让你完整地经历一次从想法到交付的过程。跑通过一次闭环，下一次你会走得更稳。' }
      ]
    },
    {
      slug: 'attention-design',
      title: '注意力友好型界面设计',
      excerpt: '红点、弹窗、无限滚动，很多设计在争夺用户的注意力。但真正让人愿意停留的产品，往往懂得在恰当时刻保持安静。',
      category: '设计',
      tags: ['界面设计', '注意力', '体验'],
      glyph: '静',
      tone: 'steel',
      kicker: '设计 · 体验',
      readTime: 5,
      content: [
        { type: 'p', text: '打开一个应用，首页同时出现横幅、倒计时、红点和三个弹窗。每个元素都在大声说“看我”，结果却是用户什么也没看进去。当所有东西都被强调时，就没有东西真正被强调。' },
        { type: 'h2', text: '克制地使用强调色' },
        { type: 'p', text: '强调色是一种稀缺资源。如果一个页面里有五个主按钮，用户就需要停下来判断哪一个才是真正的主操作。把强调色留给每个视图里最重要的那一个动作，其余操作通过位置、字重和留白来建立层级，界面会立刻安静下来。' },
        { type: 'list', items: ['每个屏幕只保留一个最主要的行为召唤。', '次要操作使用描边或纯文字按钮，不与其争夺视觉重量。', '只有真正需要用户立刻处理的信息，才使用红点或角标。'] },
        { type: 'quote', text: '好的界面不会一直对用户说话，它知道什么时候应该沉默。' },
        { type: 'h2', text: '尊重用户的节奏' },
        { type: 'p', text: '自动播放的视频、突然弹出的订阅提示、关不掉的浮层，都会打断用户原本的意图。设计时不妨问自己：这个提示出现的时间点，是用户需要的，还是我们想推送的？把通知合并、延后或干脆去掉，往往比优化文案更有效。' },
        { type: 'note', text: '一个简单的检验标准：如果把这个动效或提示去掉，用户完成任务会更困难吗？如果不会，它可能只是噪音。' },
        { type: 'p', text: '注意力友好并不意味着界面平淡无趣，而是把视觉和交互的力气，花在真正帮助用户完成事情的地方。安静的设计，反而更容易被信任。' }
      ]
    },
    {
      slug: 'weekend-review',
      title: '十五分钟周回顾，让下周轻一点',
      excerpt: '周末不只是用来补觉的。留出十五分钟，把这一周收个尾，再把下一周轻轻放到轨道上，周一就没那么可怕了。',
      category: '效率',
      tags: ['复盘', '计划', '节奏'],
      glyph: '周',
      tone: 'berry',
      kicker: '效率 · 每周节奏',
      readTime: 4,
      content: [
        { type: 'p', text: '我过去很抗拒“复盘”这个词，总觉得它意味着一场严肃的自我审判。后来我把周回顾简化成十五分钟的固定动作，才发现它更像一次周末的清扫：把散落的东西归位，然后轻松地关上门。' },
        { type: 'h2', text: '三栏笔记法' },
        { type: 'p', text: '拿一张纸，画两条竖线分成三栏：左边写“完成了什么”，中间写“卡在哪里”，右边写“下周最重要的一件事”。不用追求全面，凭记忆写下最先浮现的内容，往往就是真正重要的事。' },
        { type: 'list', items: ['完成了什么：哪怕是“终于回了那封拖了很久的邮件”也值得记下。', '卡在哪里：写下具体阻碍，而不是“太忙了”这样的笼统结论。', '下周最重要的一件事：只写一件，写清楚完成的标志。'] },
        { type: 'quote', text: '回顾不是为了评判过去，而是为了给未来腾出一点空间。' },
        { type: 'h2', text: '顺手清理三个小地方' },
        { type: 'p', text: '写完三栏，再花五分钟做三件小事：清空下载目录、把桌面文件归位、把下周的日程过一遍。这些动作很小，却能显著减少周一早上的认知负担。' },
        { type: 'note', text: '把周回顾安排在一个固定的时间，比如周日下午四点，让它变成一种仪式，而不是又一项待办。' },
        { type: 'p', text: '十五分钟不会让生活立刻变得井井有条，但它像一个温柔的刹车，让你在忙碌里始终知道自己在往哪里走。' }
      ]
    },
    {
      slug: 'browser-performance',
      title: '网页加载慢？先做这三件事',
      excerpt: '面对性能问题，最怕的是一上来就优化所有东西。先找到拖慢页面的真正原因，往往只需要做对三件事。',
      category: '前端',
      tags: ['性能', '浏览器', '前端'],
      glyph: '速',
      tone: 'ocean',
      kicker: '前端 · 性能',
      readTime: 6,
      content: [
        { type: 'p', text: '“网站有点慢，优化一下吧。”这大概是最让人无从下手的需求之一。慢可能来自图片太大、脚本太多、接口太慢，也可能只是字体加载阻塞了渲染。动手之前，先用浏览器自带的工具看清楚时间到底花在了哪里。' },
        { type: 'h2', text: '第一件事：让首屏尽快出现' },
        { type: 'p', text: '用户感知的“快”，首先来自页面有没有及时给出反馈。压缩首屏图片、给图片加上明确的宽高、避免阻塞渲染的第三方脚本，通常比任何高级优化都更有效。' },
        { type: 'code', lang: 'html', text: '<img\n  src="cover.webp"\n  width="1200"\n  height="750"\n  loading="lazy"\n  decoding="async"\n  alt="文章封面"\n>' },
        { type: 'h2', text: '第二件事：只加载现在需要的' },
        { type: 'p', text: '一个首页动辄加载几兆的脚本，其中大部分代码可能永远不会被执行。按路由拆分代码、把非关键资源延后加载、为第三方统计设置加载时机，都能明显减轻主线程的负担。' },
        { type: 'list', items: ['首屏之外的图片使用 loading="lazy"。', '把统计、客服等第三方脚本延后到页面可交互之后。', '定期检查依赖体积，删掉只用了一次的库。'] },
        { type: 'h2', text: '第三件事：用真实数据验证' },
        { type: 'p', text: '优化不是凭感觉。用 Lighthouse 或浏览器的 Performance 面板，记录改动前后的关键指标：首屏内容出现的时间、可交互的时间、布局是否发生跳动。一次只改一处，确认有效再继续。' },
        { type: 'quote', text: '性能优化不是把每个指标都刷到满分，而是把用户等待时最难受的那几秒拿走。' },
        { type: 'p', text: '先测量，再优化，最后验证。记住这个顺序，你就已经避开了大多数性能优化里白费力气的坑。' }
      ]
    }
  ];

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function findBySlug(slug) {
    for (var i = 0; i < pool.length; i++) {
      if (pool[i].slug === slug) return pool[i];
    }
    return null;
  }

  function isValidSelection(slugs) {
    if (!Array.isArray(slugs) || slugs.length !== OFFSETS.length) return false;
    var seen = {};
    for (var i = 0; i < slugs.length; i++) {
      if (!findBySlug(slugs[i]) || seen[slugs[i]]) return false;
      seen[slugs[i]] = true;
    }
    return true;
  }

  function getSelection() {
    var saved = Y.storage.get(FEATURED_KEY, null);
    if (isValidSelection(saved)) return saved;
    var picked = shuffle(pool)
      .slice(0, OFFSETS.length)
      .map(function (article) {
        return article.slug;
      });
    Y.storage.set(FEATURED_KEY, picked);
    return picked;
  }

  function startOfToday() {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function parseISODate(value) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
    if (!match) return null;
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }

  function getAnchor() {
    var saved = parseISODate(Y.storage.get(ANCHOR_KEY, null));
    if (saved) return saved;
    var today = startOfToday();
    Y.storage.set(ANCHOR_KEY, formatISODate(today));
    return today;
  }

  function publishedDate(offset) {
    var anchor = getAnchor();
    return new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() - offset);
  }

  function daysSince(date) {
    var today = startOfToday();
    var utcToday = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    var utcDate = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    return Math.round((utcToday - utcDate) / DAY);
  }

  function pad(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function formatDate(date) {
    return date.getFullYear() + '年' + (date.getMonth() + 1) + '月' + date.getDate() + '日';
  }

  function formatISODate(date) {
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function getFeatured() {
    var selection = getSelection();
    var articles = [];
    selection.forEach(function (slug, index) {
      var article = findBySlug(slug);
      if (!article) return;
      var date = publishedDate(OFFSETS[index]);
      var elapsed = daysSince(date);
      articles.push(
        Object.assign({}, article, {
          offsetDays: OFFSETS[index],
          publishedAt: date,
          dateLabel: formatDate(date),
          dateISO: formatISODate(date),
          relativeLabel: elapsed <= 0 ? '今天' : elapsed + ' 天前'
        })
      );
    });
    articles.sort(function (a, b) {
      return b.publishedAt - a.publishedAt;
    });
    return articles;
  }

  Y.articles = {
    offsets: OFFSETS,
    getFeatured: getFeatured,
    getBySlug: function (slug) {
      var list = getFeatured();
      for (var i = 0; i < list.length; i++) {
        if (list[i].slug === slug) return list[i];
      }
      return null;
    },
    formatDate: formatDate,
    formatISODate: formatISODate,
    resetSelection: function () {
      Y.storage.remove(FEATURED_KEY);
      Y.storage.remove(ANCHOR_KEY);
    }
  };
})();
