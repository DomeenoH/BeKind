import type { Law } from './law-types';

/**
 * 2026-11 第二批增补的 10 条（order 72–81），加 2026-12 新增的一条（order 82）。
 *
 * 前一批在 laws-extra.ts。这里单独开一个文件，理由一样：
 * 别每次加条目都去动五千行的 laws.ts。
 *
 * 内容取自 HowToGetAlong（人情世故指南）里能迁移到线上沟通的场景，
 * 重写成这个站的调性：先演一遍怎么说会出事，再给一个能直接抄的说法。
 *
 * footerHtml 的公共结构用 footer() 拼，每条只提供需要保留的来源说明。
 */
const footer = (linkLine: string, origin: string): string =>
  `<p>这事不大，别跟发链接给你的人<a href="https://www.bilibili.com/video/BV1t4411V7m2/">生气</a>。</p><p>如果你看到这个链接，说明${linkLine}</p><p>${origin}</p><p><a href="https://github.com/DomeenoH/BeKind" target="_blank">GitHub</a> · 编排与译文采用 <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank">CC BY 4.0</a> · © {{YEAR}}</p>`;

export const expandLaws: Law[] = [
  {
    slug: 'heard-vs-verified',
    order: 72,
    category: 'thinking',
    title: '传话前先分清听说和看到',
    englishTitle: 'Heard vs. Verified',
    summary: '转之前先说清你从哪儿知道的。',
    layout: 'comparison',
    hero: {
      titleHtml: '传话前先分清听说和看到',
      subtitleHtml: 'Heard vs. Verified',
      leadHtml: '「群里都在传」后面还缺半句，<br>缺的是「谁亲眼见过」。',
    },
    bad: {
      titleHtml: '❌ 听说就转',
      lines: [
        { character: 'cider', name: '西打', time: '19:40', text: '群里有人说下个月要收停车费。' },
        { character: 'domino', name: '多米诺', time: '19:41', text: '收多少？' },
        { character: 'cider', name: '西打', time: '19:41', text: '不知道，好像是说一个月三百。' },
        { character: 'tail', name: '尾巴', time: '19:42', text: '谁说的？' },
        { character: 'cider', name: '西打', time: '19:42', text: '忘了，有人发过。' },
        { character: 'domino', name: '多米诺', time: '19:43', text: '那挺麻烦，我转到隔壁群去。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">转述每过一手就掉一层限定词</h3>\n<p>第一手是「听物业说，可能在讨论停车收费」。到第三手，就剩「下个月要收三百」。数字、时间、「可能」全被磨掉。</p>\n<p>转的人常觉得自己在帮忙同步。他补一句「我也听说了」，别人就更难怀疑。群里没人追问出处，一条带着「好像」的消息被转三次，看上去就和通知一样。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 说清来源',
      lines: [
        { character: 'cider', name: '西打', time: '19:40', text: '物业在公告栏贴了，下个月可能收停车费，还没定。' },
        { character: 'domino', name: '多米诺', time: '19:41', text: '原文我看下。' },
        { character: 'cider', name: '西打', time: '19:41', text: '照片发你，原话是「在讨论，未定」。' },
        { character: 'domino', name: '多米诺', time: '19:43', text: '收到。我前天在隔壁群转过一个「已经定了」的版本，我去更正。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">出处和更正都留在原地</h3>\n<p>说清来源，别人手上就多一个能自己点开去看的入口。他信的是那条公告。你只是转了个链接。</p>\n<p>转错了，回原来的群说一句「我记错了，实际还在讨论」。这比悄悄删掉那条有用。删掉只让你自己干净，看过的人照样带着错印象。更正留在原地，后来翻记录的人才看得到。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你在转发之前，先说清这是听来的还是见过的。',
      '横向阅读（lateral reading）是新闻核查训练里的一个动作，读到一条说法先离开当前页面，去看原始出处和别的来源怎么讲。这个词在公开的媒介素养材料里很常见，谁先提出已经查不清。群聊里没有核查流程。能做的是转之前把话分三堆，自己见过的、听别人转述的、自己猜的。这一条没有统一出处，属于经验总结。',
    ),
  },
  {
    slug: 'accept-the-compliment',
    order: 73,
    category: 'relation',
    title: '别急着说没有没有',
    englishTitle: 'Accept the Compliment',
    summary: '一句「谢谢」就够，别推回去。',
    layout: 'comparison',
    hero: {
      titleHtml: '别急着说没有没有',
      subtitleHtml: 'Accept the Compliment',
      leadHtml: '「没有没有，运气好」<br>说完这句，夸你的人还得再夸一遍。',
    },
    bad: {
      titleHtml: '❌ 连忙否认',
      lines: [
        { character: 'cider', name: '西打', time: '20:10', text: '你昨天那盘红烧肉做得真不错，一上桌就抢光了。' },
        { character: 'domino', name: '多米诺', time: '20:10', text: '没有没有，主要是他们饿了。' },
        { character: 'cider', name: '西打', time: '20:11', text: '别谦虚，我是真觉得好。' },
        { character: 'cider', name: '西打', time: '20:11', text: '那正好，下周我妈生日那桌也你来吧，反正你顺手。' },
        { character: 'domino', name: '多米诺', time: '20:12', text: '行吧。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">否认把话头递了回去</h3>\n<p>对方夸一句，本来这件事就完了。你说「没有没有」，他得再补一句「真的有」。你还得再推一次。两个来回，谁也没得到什么。</p>\n<p>麻烦在紧跟着的那半句。「你做得不错」和「以后都交给你」在一个句子里。接不接，是两件事。被夸的时候人容易一并收下，顺手把活儿也接了。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 先谢再说',
      lines: [
        { character: 'cider', name: '西打', time: '20:10', text: '你昨天那盘红烧肉做得真不错，一上桌就抢光了。' },
        { character: 'domino', name: '多米诺', time: '20:11', text: '谢谢，我炖了一个半小时才敢端上去。' },
        { character: 'cider', name: '西打', time: '20:11', text: '那下周我妈生日那桌也你来吧，反正你顺手。' },
        { character: 'domino', name: '多米诺', time: '20:12', text: '下周我排满了，顶多帮你做两个凉菜。' },
        { character: 'cider', name: '西打', time: '20:12', text: '行，那就两个凉菜。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">夸奖管夸奖，请求管请求</h3>\n<p>「谢谢」两个字先把前一个回合结束掉。补一句真实的难处，对方就知道这份活儿值多少。下次夸的时候，他也不会夸错地方。</p>\n<p>后面那句话单独算。答应它要看时间和人手，跟刚才的夸奖没关系。几个人一起做的事被夸也一样。把「这部分是西打做的」说出来，下次再有事，才不会又落到同一个人头上。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你收下这句夸奖，也把后面带的那件活儿分开算。',
      '英文社交建议里常见一句 just say thank you，各类礼仪专栏都写过，找不到最初的提出者。后半段那句「夸奖后面跟着的请求要单独算」，职场沟通的书里零散提过，没有统一说法。这一条是经验总结。',
    ),
  },
  {
    slug: 'tentative-is-a-answer',
    order: 74,
    category: 'relation',
    title: '我看看比不去更耗人',
    englishTitle: 'Tentative Is an Answer',
    summary: '待定要说清什么时候给准信。',
    layout: 'comparison',
    hero: {
      titleHtml: '我看看比不去更耗人',
      subtitleHtml: 'Tentative Is an Answer',
      leadHtml: '「再说吧」占着一个位置，<br>对方就一直不敢安排别人。',
    },
    bad: {
      titleHtml: '❌ 一直待定',
      lines: [
        { character: 'cider', name: '西打', time: '18:20', text: '周六晚上聚餐，我订位，六个人。' },
        { character: 'domino', name: '多米诺', time: '18:31', text: '看看，到时候再说。' },
        { character: 'cider', name: '西打', time: '18:31', text: '那我先给你留个位。' },
        { character: 'cider', name: '西打', time: '19:05', text: '今晚要定人数，你到底来不来？' },
        { character: 'domino', name: '多米诺', time: '19:20', text: '不确定，可能有事。' },
        { character: 'cider', name: '西打', time: '19:21', text: '行，我先按你来算。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">位置占着，人就动不了</h3>\n<p>「再说吧」在发的人听来是礼貌，在等的人听来是一扇还没关的门。门没关，他就得留着。</p>\n<p>留着有成本。五个人变六个人，桌子要换，菜要重算。到订位前你说不来，他得当场找人补。这些活儿一条都不会记在你头上。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 说清时限',
      lines: [
        { character: 'cider', name: '西打', time: '18:20', text: '周六晚上聚餐，我订位，六个人。' },
        { character: 'domino', name: '多米诺', time: '18:31', text: '八点前给你准信，现在在忙。' },
        { character: 'cider', name: '西打', time: '18:31', text: '行，我先按五个算。' },
        { character: 'domino', name: '多米诺', time: '19:52', text: '还是来不了，别留位，你们吃。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">待定要带一个到期时间</h3>\n<p>「我现在定不了」和「我八点前告诉你」差在一个期限。前一句让对方干等。后一句让对方先按五个人安排。</p>\n<p>期限到了给不出准信，也要发一条。「还是定不了」这五个字照样能让人继续排。到了点没消息，他只能再问一遍。那条追问本来可以省掉。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你的「再说吧」后面跟个时间，别让人一直留着位。',
      '出处不明。日历软件把邀请回复分成接受、拒绝、暂定三档，选暂定的时候要填一个大概什么时候能定下来。产品设计里这是常识。群聊里没有这一档，只能自己补上时间。后半段是经验总结。',
    ),
  },
  {
    slug: 'dont-pick-a-side',
    order: 75,
    category: 'relation',
    title: '别在群里替别人定性',
    englishTitle: "Don't Pick a Side",
    summary: '别替第三个人做人格评价。',
    layout: 'comparison',
    hero: {
      titleHtml: '别在群里替别人定性',
      subtitleHtml: "Don't Pick a Side",
      leadHtml: '「你是不是也觉得她不行」<br>这句话接下去，你就成了证人。',
    },
    bad: {
      titleHtml: '❌ 附和定性',
      lines: [
        { character: 'cider', name: '西打', time: '14:02', text: '你是不是也觉得她这人挺难相处？' },
        { character: 'domino', name: '多米诺', time: '14:03', text: '是有点，她最近好像都不太理人。' },
        { character: 'cider', name: '西打', time: '14:03', text: '我就说吧。' },
        { character: 'cider', name: '西打', time: '14:04', text: '我去跟她们说，两个人看法一致。' },
        { character: 'tail', name: '尾巴', time: '14:05', text: '谁跟她当面聊过？' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">一句感觉会变成一句证词</h3>\n<p>「她不太理人」讲的是她的动机。你不在她脑子里。这句话你没法答，别人也没法查。</p>\n<p>更要紧的是你被摆的位置。西打问「你是不是也觉得」，你一附和，它就变成两个人的共同看法。他之后跟谁去说，都会带上你。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 只说事实',
      lines: [
        { character: 'cider', name: '西打', time: '14:02', text: '你是不是也觉得她这人挺难相处？' },
        { character: 'domino', name: '多米诺', time: '14:03', text: '上次约她两次都临时改了时间，我白等半天。' },
        { character: 'cider', name: '西打', time: '14:03', text: '就这个？' },
        { character: 'domino', name: '多米诺', time: '14:04', text: '她最近在忙什么我不知道，直接问她比较快。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">把人格问题换成影响清单</h3>\n<p>「难相处」讲的是动机，你答不了。「两次临时改时间」讲的是发生过的动作，还有它落到谁头上。这句话能拿去当面说。</p>\n<p>不知道的部分也说一句。你不清楚她最近在忙什么，就直说不清楚。剩下那句该问谁，直接在群里问她。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你把「他就是不行」换成他具体做过的哪件事。',
      '出处不明。认知行为疗法里常区分「事实」和「想法」，接纳承诺疗法（ACT）把这套动作叫脱钩，Russ Harris 的书里写过类似的练习。群聊里那句「你是不是也觉得」，是这套动作最常被用到的场合，具体说法找不到源头。',
    ),
  },
  {
    slug: 'praise-the-detail',
    order: 76,
    category: 'relation',
    title: '夸人得说清好在哪一步',
    englishTitle: 'Praise the Detail',
    summary: '具体到哪一步，夸奖才有用。',
    layout: 'comparison',
    hero: {
      titleHtml: '夸人得说清好在哪一步',
      subtitleHtml: 'Praise the Detail',
      leadHtml: '说一句「牛逼」只花两秒，<br>对方也不知道下次该保持什么。',
    },
    bad: {
      titleHtml: '❌ 空夸一句',
      lines: [
        { character: 'cider', name: '西打', time: '11:20', text: '牛逼啊。' },
        { character: 'domino', name: '多米诺', time: '11:21', text: '哈哈谢谢。' },
        { character: 'cider', name: '西打', time: '11:21', text: '看得出来你最近很努力。' },
        { character: 'domino', name: '多米诺', time: '11:22', text: '……你看到啥了？' },
        { character: 'cider', name: '西打', time: '11:22', text: '反正就是很厉害。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">夸不到点上，对方接不住</h3>\n<p>「牛逼」只管情绪，不管信息。对方收到了高兴，但不知道哪一段让你觉得值。</p>\n<p>编出来的细节更麻烦。「看你努力了很久」听着像夸奖，实际是一句猜测。他这周要是在摸鱼，这句就得他自己想办法接。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 夸到具体',
      lines: [
        { character: 'cider', name: '西打', time: '11:20', text: '你把调料提前分装那一步，帮我省了半小时。' },
        { character: 'domino', name: '多米诺', time: '11:21', text: '那个啊，我顺手装的。' },
        { character: 'cider', name: '西打', time: '11:21', text: '以后都这么弄，我省事你也省事。' },
        { character: 'domino', name: '多米诺', time: '11:22', text: '行，那我以后都带上。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">夸具体的东西，等于告诉他下次照做</h3>\n<p>「分装那一步省了我半小时」里有动作，有结果，还有成本。对方听完就知道自己哪一下有用。</p>\n<p>顺带一句「以后都这么弄」，等于把这次的夸奖折成了习惯。他不用猜你是在客气还是真觉得好。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你把「很厉害」换成他做过的哪一步。',
      '出处不明。教育和管理类材料里常见的说法是「表扬要具体」，各类培训都在讲，找不到最初的提出者。也有研究对比过具体反馈和笼统表扬，样本和结论我记不准，不敢写在这里。这条按经验总结处理。',
    ),
  },
  {
    slug: 'accepted-the-no',
    order: 77,
    category: 'relation',
    title: '被拒了别把请求改小',
    englishTitle: 'Accept the No',
    summary: '对方已经答过一次了。',
    layout: 'comparison',
    hero: {
      titleHtml: '被拒了别把请求改小',
      subtitleHtml: 'Accept the No',
      leadHtml: '「就一分钟」「顺便再问一下」，<br>是同一个请求换了三种说法。',
    },
    bad: {
      titleHtml: '❌ 越问越小',
      lines: [
        { character: 'cider', name: '西打', time: '10:02', text: '你周末能借我车用一下吗？' },
        { character: 'domino', name: '多米诺', time: '10:20', text: '这周不行，我自己要用。' },
        { character: 'cider', name: '西打', time: '10:21', text: '就半天，你把钥匙放门口就行。' },
        { character: 'domino', name: '多米诺', time: '10:40', text: '……我周六一早要出门。' },
        { character: 'cider', name: '西打', time: '10:41', text: '那顺便帮我加满油？' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">请求缩小了，答案没有变</h3>\n<p>「就半天」把事改小了。对方拒的是这周车要用，跟借多久关系不大。答案还是那个不。</p>\n<p>每换一次说法，他就得重新判断一次，还要重新想一个不伤人的拒绝。问到第三次，他多半会答应，然后心里记一笔。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 就此打住',
      lines: [
        { character: 'cider', name: '西打', time: '10:02', text: '你周末能借我车用一下吗？' },
        { character: 'domino', name: '多米诺', time: '10:20', text: '这周不行，我自己要用。' },
        { character: 'cider', name: '西打', time: '10:20', text: '行，那我去租一辆。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">他拒的是一个时间段</h3>\n<p>「这周不行」这句里带着时间。下周再问一次，是一个新请求，不算磨人。</p>\n<p>磨人的是同一件事换个说法接着问。判断很简单。你这次问的和上次，是不是同一件事、同一个时间。都是，就停。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你把那句「就一分钟」咽回去，别再换个说法问。',
      '出处不明。谈判和销售培训里有个做法，先提一个大请求，被拒之后再提小的，成功率会往上走。那套东西是故意设计出来的。反过来看就知道，被拆的人要连着拒两次。这条按经验总结处理。',
    ),
  },
  {
    slug: 'ask-before-introducing',
    order: 78,
    category: 'systems',
    title: '拉群之前先问一声',
    englishTitle: 'Ask Before Introducing',
    summary: '替别人开门之前，先问一句。',
    layout: 'comparison',
    hero: {
      titleHtml: '拉群之前先问一声',
      subtitleHtml: 'Ask Before Introducing',
      leadHtml: '推微信、拉群、在群里说「你们聊」，<br>都是替别人开门。',
    },
    bad: {
      titleHtml: '❌ 先拉再说',
      lines: [
        { character: 'cider', name: '西打', time: '15:02', text: '我把你微信推给我表妹了，你们直接聊。' },
        { character: 'domino', name: '多米诺', time: '15:10', text: '啊？' },
        { character: 'domino', name: '多米诺', time: '15:12', text: '你没跟我说一声。' },
        { character: 'cider', name: '西打', time: '15:12', text: '她挺急的，我想着省一步。' },
        { character: 'domino', name: '多米诺', time: '15:40', text: '我手机现在一直在响。' },
      ],
      explanationHtml:
        '<div><h3 style="margin-top:0">你点两下，他收拾一下午</h3><p>微信上有电话和照片。推出去之后，接不接、什么时候接、说到哪一步停，这些决定权一起被推了出去。</p><p>拉群也一样。群一建，他就在一个自己没同意进的房间里，走也不是，留也不是。你只点了两下，他要花一下午收拾。</p></div>',
    },
    good: {
      titleHtml: '✅ 先问一句',
      lines: [
        { character: 'cider', name: '西打', time: '15:02', text: '我表妹想认识你，我把你微信推给她行吗？她就问两句养猫的事，别的不用你管。' },
        { character: 'domino', name: '多米诺', time: '15:08', text: '现在不行，我这周在收尾，下周一可以。' },
        { character: 'cider', name: '西打', time: '15:08', text: '行，我跟她说下周一。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">问的时候把三样说清楚</h3>\n<p>要问的是三样。这人是谁、找他干什么、他能不能说不。三样都给到，一句「行」才是真的行。</p>\n<p>用途写得越窄，他越敢说不行。「就问你两句养猫的事，别的不用管」比「你们认识一下」好拒得多。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你在推微信之前，先问一句他愿不愿意。',
      '出处不明。个人信息保护相关的法规里，把别人的联系方式提供给第三方，一般要先取得本人同意。群聊礼节讲的是同一件事，只是比法律早得多，也没那么严格。这条按经验总结处理。',
    ),
  },
  {
    slug: 'let-them-finish-the-good-news',
    order: 79,
    category: 'relation',
    title: '别人报喜的时候先接住',
    englishTitle: 'Let Them Finish the Good News',
    summary: '第一句先高兴，别急着分析。',
    layout: 'comparison',
    hero: {
      titleHtml: '别人报喜的时候先接住',
      subtitleHtml: 'Let Them Finish the Good News',
      leadHtml: '「我考上了」<br>你回的第一句，决定他以后还报不报喜。',
    },
    bad: {
      titleHtml: '❌ 当场分析',
      lines: [
        { character: 'cider', name: '西打', time: '21:10', text: '我考上那个学校了！' },
        { character: 'domino', name: '多米诺', time: '21:11', text: '学费多少一年？' },
        { character: 'cider', name: '西打', time: '21:11', text: '……还没看。' },
        { character: 'domino', name: '多米诺', time: '21:12', text: '那个专业我听说不好找工作，你想清楚了。' },
        { character: 'cider', name: '西打', time: '21:30', text: '嗯。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">喜讯刚落地，就被拿去评估风险</h3>\n<p>他发那句话，要的是有人跟他一起高兴三秒。你回的三句都在处理信息，一句都没接情绪。</p>\n<p>那个「嗯」之后，他下次有好事会先发给别人。你再也听不到了。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 跟着高兴',
      lines: [
        { character: 'cider', name: '西打', time: '21:10', text: '我考上那个学校了！' },
        { character: 'domino', name: '多米诺', time: '21:10', text: '真的？恭喜啊！' },
        { character: 'cider', name: '西打', time: '21:11', text: '我也没想到，考了两次。' },
        { character: 'domino', name: '多米诺', time: '21:11', text: '两次都扛下来了，厉害。你最想学哪块？' },
      ],
      explanationHtml:
        '<div><h3 style="margin-top:0">先恭喜，再提问</h3><p>「恭喜」花不了几秒，它决定后面的话他还听不听得进去。先问学费，后面说什么都像审问。</p><p>想问就问他最想学哪块。这句话默认他会去，也不催他现在做决定。喜讯归他自己发，你替他转进群，等于替他决定了谁该知道。</p></div>',
    },
    footerHtml: footer(
      '有人希望你先跟着高兴三秒，再问他想干哪块。',
      '出处不明。心理学里有个说法叫主动建设性回应，研究者 Shelly Gable 观察过伴侣之间怎么回应对方的好消息，常被引用来说热情回应有用。我记得结论，具体数字不敢写。中文里的老话「别扫兴」讲的是同一件事。这条按经验总结处理。',
    ),
  },
  {
    slug: 'first-principles',
    order: 80,
    category: 'thinking',
    title: '第一性原理',
    englishTitle: 'First Principles',
    summary: '从基本命题出发，用逻辑推演重建认知。',
    layout: 'comparison',
    hero: {
      titleHtml: '第一性原理',
      subtitleHtml: 'First Principles',
      leadHtml: '先找最基本的命题，<br>\n                    再从那里推导答案。',
    },
    bad: {
      titleHtml: '❌ 死记一个时间',
      lines: [
        { character: 'cider', name: '西打', time: '20:10', text: '土豆炖汤，大块总是外软里硬。' },
        { character: 'domino', name: '多米诺', time: '20:11', text: '菜谱说煮20分钟，照着做就行。' },
        { character: 'cider', name: '西打', time: '20:12', text: '可今天小块都煮烂了，大块芯还硬。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">照搬时间没解释为什么</h3>\n<p>同样煮20分钟，土豆块大小不同，中心受热的速度也不同。把一次经验当成固定答案，遇到条件变化就不灵了。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 从加热原理推做法',
      lines: [
        { character: 'cider', name: '西打', time: '20:10', text: '大块土豆外面熟了，中心还是硬的。' },
        { character: 'domino', name: '多米诺', time: '20:11', text: '热量从热水往土豆里传，中心最晚热透。' },
        { character: 'cider', name: '西打', time: '20:12', text: '那切小块，热量到中心的路更短。' },
        { character: 'domino', name: '多米诺', time: '20:13', text: '对，再戳最厚那块，筷子轻松穿过就熟。' },
        { character: 'cider', name: '西打', time: '20:14', text: '这样不用死守菜谱上的20分钟了。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">从最基本的事实推出做法</h3>\n<p>第一性原理是一种从最基本、不可再简化的命题出发，通过逻辑推演重建认知的方法，旨在回归事物本质而非依赖经验或类比。</p>\n<p>热量从热水传进更冷的土豆，中心最晚受热。块切小后，热量到中心的距离更短，所以通常熟得更快。由这个加热原理，就能推出一个做法：想快点熟，就切小块。</p>\n<p>实际下锅后，戳一下最厚的那块，筷子能轻松穿过就熟了。锅具和火力会影响时间，但不改变判断方法：先找原因，再从原因推出做法。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你不用死记分钟数，知道怎么判断土豆熟没熟。',
      '经验能给你一个大概时间，但土豆大小、锅具和火力都会改变结果。看清加热原理，再检查最厚的一块，更稳。'
    ),
  },
  {
    slug: 'happy-yield',
    order: 81,
    category: 'relation',
    title: '幸福者退让',
    englishTitle: 'The Happy One Yields',
    summary: '日子过得好的人，先离开烂人烂事。',
    layout: 'comparison',
    hero: {
      titleHtml: '幸福者退让',
      subtitleHtml: 'The Happy One Yields',
      leadHtml: '你家里有人等你吃饭，<br>\n                    他没打算讲道理。',
    },
    bad: {
      titleHtml: '❌ 这口气咽不下',
      lines: [
        { character: 'cider', name: '西打', time: '18:40', text: '刚才在停车场，有人抢我车位还骂我，我记下车牌了。' },
        { character: 'domino', name: '多米诺', time: '18:41', text: '你人没事吧？' },
        { character: 'cider', name: '西打', time: '18:42', text: '没事。我咽不下这口气，明天去他小区堵他。' },
        { character: 'domino', name: '多米诺', time: '18:43', text: '你明天不是带孩子去打疫苗？' },
        { character: 'cider', name: '西打', time: '18:44', text: '打完再去。我就问他一句，凭什么。' },
        { character: 'domino', name: '多米诺', time: '18:45', text: '他要是不讲理呢？' },
        { character: 'cider', name: '西打', time: '18:46', text: '那就吵，谁怕谁。' },
        { name: '（第二天）', time: '10:00', text: '两个人在派出所做笔录，疫苗没打成。', tone: 'aside' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">退让不是把理让出去</h3>\n<p>「幸福者退让」这句话在网上传得很广，常被归到罗翔名下。大意是，如果你家庭幸福，在外面遇到别人刺激你、挑衅你，不要跟他纠缠，要懂得避开，因为家里有人在等你平安回来。</p>\n<p>它算的是一笔不对称的账。你手上有一份要守住的生活，对方可能什么都不顾。为一句话把两个人都推到不可收拾的地方，你输掉的更多。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 先离开，再处理',
      lines: [
        { character: 'cider', name: '西打', time: '18:40', text: '刚才在停车场，有人抢我车位还骂我，我记下车牌了。' },
        { character: 'domino', name: '多米诺', time: '18:41', text: '你人没事吧？' },
        { character: 'cider', name: '西打', time: '18:42', text: '没事。我换了个车位，停远了点。' },
        { character: 'domino', name: '多米诺', time: '18:43', text: '对。你车上有孩子，家里有人等你吃饭。' },
        { character: 'cider', name: '西打', time: '18:44', text: '车牌我发给物业了，让他们去说。' },
        { character: 'domino', name: '多米诺', time: '18:45', text: '这就够了。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">先把人从现场拿出来</h3>\n<p>先离开，再决定要不要处理。你不需要亲自把对方说服，能交给别人处理的就交出去，物业、保安、平台、警察，谁有权限谁去说。</p>\n<p>这句话只用在无谓的挑衅上。对方正在伤害别人、跟着你、威胁到家人，就别退，报警，找能作证的人。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你别为一句气话，把今天要紧的事搭进去。',
      '「幸福者退让」在网上流传很广，常被归到罗翔名下，原视频我没找到。意思相近的还有大卫·波莱《垃圾车法则》里的「命贵者退」。这一条按经验总结处理。',
    ),
  },
  {
    slug: 'can-i-ask',
    order: 82,
    category: 'clarity',
    title: '别问能不能问',
    englishTitle: 'Just Ask the Question',
    summary: '把问题一起说出来，别先要一句同意。',
    layout: 'comparison',
    hero: {
      titleHtml: '别问能不能问',
      subtitleHtml: 'Just Ask the Question',
      leadHtml: '「有个问题，能问吗？」<br>对方连问题是什么都不知道，就得先表态。',
    },
    bad: {
      titleHtml: '❌ 先要一句同意',
      lines: [
        { character: 'cider', name: '西打', time: '21:22', text: '我有一个问题挺好奇的，不知道可不可以问一下？' },
        { character: 'domino', name: '多米诺', time: '21:23', text: '有问题就直接问。你问能不能问，我怎么答？' },
        { character: 'domino', name: '多米诺', time: '21:23', text: '我说不能吧，你不乐意。我说能吧，问题还没看见。' },
        { name: '（两分钟后）', time: '21:25', text: '问题还在输入框里。', tone: 'aside' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">先要答案，再给问题</h3>\n<p>「能不能问」把决定推给了对方。他还没看见问题，就要先决定让不让你问。说不能，像是不肯帮忙。说能，等于答应回答一个还没听过的问题。</p>\n<p>两个来回花掉，问题还停在原地。你想的是先试探一下，他收到的是一道没有答案的选择题。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 问题放进第一句',
      lines: [
        { character: 'cider', name: '西打', time: '21:22', text: '多米诺，问个事：群里那个打卡机器人怎么关？' },
        { character: 'domino', name: '多米诺', time: '21:23', text: '在设置里关，我截个图给你。' },
        { character: 'cider', name: '西打', time: '21:23', text: '看到了，谢啦。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">第一句就把问题带上</h3>\n<p>问题写在开头，对方扫一眼就知道自己能不能答，也知道要不要先查东西。能答的直接回，在忙的会说一句晚点回。</p>\n<p>怕太突然，加个称呼就够了。「多米诺，问个事」，后面直接跟上问题。客气不用单独占一条消息。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你把问题放进第一句，别先要一句同意。',
      '出处不明。英文社区常说 ask to ask，指先问「有人会吗」再问具体问题，dontasktoask.com 专门讲过这件事。中文里那句「可以问个问题吗」是同一类开场，只是包了一层礼貌。这一条按经验总结处理。',
    ),
  },
];
