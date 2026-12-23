import type { Law } from './law-types';

/**
 * 2026-11 第二批增补的 10 条（order 72–81），加 2026-12 新增的 9 条（order 82–90）。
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
    category: 'relation',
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
    summary: '拆掉默认前提，从基本事实推导。',
    layout: 'comparison',
    hero: {
      titleHtml: '第一性原理',
      subtitleHtml: 'First Principles',
      leadHtml: '先把「理所当然」摆上桌面，<br>\n                    拆到最基本的事实再推。',
    },
    bad: {
      titleHtml: '❌ 拿惯例当铁律',
      lines: [
        { character: 'cider', name: '西打', time: '14:10', text: '咱们的周会最近老超一小时，大家都不爱听。' },
        { character: 'bot327', name: '群友', time: '14:11', text: '把每人汇报限在三分钟吧，大厂都这么开。' },
        { character: 'domino', name: '多米诺', time: '14:12', text: '可上次限了时间，大家念得更快，卡住的事还是没解决。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">把习惯当成了前提</h3>\n<p>「每周必须开会」「每人都要轮流汇报」只是大家沿用下来的习惯，从来没人验证过它是不是必要条件。不拆前提，只在旧框框里压时间，开得再快也还是浪费时间。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 拆前提，小步试',
      lines: [
        { character: 'cider', name: '西打', time: '14:10', text: '咱们的周会最近老超一小时，大家都不爱听。' },
        { character: 'domino', name: '多米诺', time: '14:11', text: '先列一下默认前提：开会是为了同步进度，还是解决卡点？' },
        { character: 'cider', name: '西打', time: '14:12', text: '同步进度写文档就行，真正需要碰头的只有跨人卡点。' },
        { character: 'domino', name: '多米诺', time: '14:13', text: '那下周先试一次：进度发群里，只约有卡点的人开十五分钟。' },
        { character: 'tail', name: '尾巴', time: '14:14', text: '行，先试一周看效果，不行再调。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">拆到基本事实，再小规模验证</h3>\n<p>先把「理所当然」的默认前提逐条写出来审视。很多被当成定律的东西，其实只是顺手沿用的习惯。</p>\n<p>拆到最基本的事实再推导。日常小事借类比省力就行，真遇到反复卡壳的大事，就回到基本事实重算一遍。</p>\n<p>拆完别光在群里讲道理，用小规模试一次验证。试一周看结果，比空聊十套方案都准。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你别拿「大家一直这么干」当理由，先拆开默认前提看看。',
      '亚里士多德在《形而上学》里把第一性原理定义为认识事物的第一基础，后来常被工程和决策领域用来指代「拆掉类比、回到基本事实」。放到沟通里，就是把隐含假设摆到明面上一起核对。',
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
  {
    slug: 'second-order-thinking',
    order: 83,
    category: 'thinking',
    title: '二阶思维',
    englishTitle: 'Second-Order Thinking',
    summary: '发之前连问两次「然后呢」，想想后面怎么发酵。',
    layout: 'comparison',
    hero: {
      titleHtml: '二阶思维',
      subtitleHtml: 'Second-Order Thinking',
      leadHtml: '一句话发出去爽两秒，<br>\n                    后面要收拾两天。',
    },
    bad: {
      titleHtml: '❌ 只想这一句爽不爽',
      lines: [
        { character: 'cider', name: '西打', time: '21:10', text: '@群友 你昨天改的那版文案，把核心卖点全删了，到底看没看需求？' },
        { character: 'bot327', name: '群友', time: '21:12', text: '我按老板上周说的精简的，你当时也没在群里提啊。' },
        { character: 'cider', name: '西打', time: '21:13', text: '需求文档一直在群文件里，自己不看怪谁？' },
        { name: '（二十分钟后）', time: '21:33', text: '大群鸦雀无声，没人再敢接这个活。', tone: 'aside' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">一阶效果是出气，二阶效果是冷场</h3>\n<p>一阶思维只看当下：我在群里指出错误，痛快了。没往后多想一步：对方当众下不来台，第一反应肯定是甩锅自保，旁观的人也会顺手学会「多做多错」。</p>\n<p>一句话把问题从「改文案」推成了「保面子」，后面要花三倍力气才能把人拉回正事。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 连问两次「然后呢」',
      lines: [
        { character: 'cider', name: '西打', time: '21:10', text: '这版文案少了一段核心卖点，我刚和群友私聊对了一下，是上周口径有出入。' },
        { character: 'cider', name: '西打', time: '21:11', text: '我们把两版合了一下，新链接放这了，大家看下有没有漏的。' },
        { character: 'bot327', name: '群友', time: '21:12', text: '我看完了，这版没问题，谢谢补上。' },
        { character: 'domino', name: '多米诺', time: '21:13', text: '清楚了，就按这版发。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">发之前多算两步</h3>\n<p>点发送前，先连问自己两次「然后呢」。第一次问：对方看到这句会怎么接？第二次问：群里其他人看到，这事会往哪边发酵？</p>\n<p>如果你想要的下一幕是把事改好，就别发一句只能把对方逼进墙角的质问。把台阶留好，后面省下的全是你自己的时间。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你点发送前，多往后想两步。',
      '霍华德·马克斯在《投资最重要的事》里把「一阶思维」和「二阶思维」讲得很透，意思是别只看眼前那一步的直接结果，要看结果引发的连锁反应。',
    ),
  },
  {
    slug: 'inversion',
    order: 84,
    category: 'thinking',
    title: '逆向思维',
    englishTitle: 'Inversion',
    summary: '先想这话怎么说必然聊死，再逐项避开。',
    layout: 'comparison',
    hero: {
      titleHtml: '逆向思维',
      subtitleHtml: 'Inversion',
      leadHtml: '不知道怎么把天聊好，<br>\n                    先列怎么聊一定会聊死。',
    },
    bad: {
      titleHtml: '❌ 正着硬凑好听话',
      lines: [
        { character: 'domino', name: '多米诺', time: '16:05', text: '西打，我想跟群友提一下他海报配色太乱，怎么说显得情商高？' },
        { character: 'cider', name: '西打', time: '16:06', text: '你就夸他创意好，再委婉提一嘴？' },
        { character: 'domino', name: '多米诺', time: '16:08', text: '我发了「创意很棒，就是整体感觉稍微有点不够高级」，他回了个「哦」。' },
        { character: 'tail', name: '尾巴', time: '16:09', text: '「不够高级」四个字，比直接说不好看还扎人。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">正着想「高情商」，容易踩进模糊雷区</h3>\n<p>一直想着「怎么说才显得厉害、委婉」，很容易憋出一句空泛的评价。对方听完既不知道怎么改，又觉得你在拐弯抹角嫌弃他。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 先排除必死选项',
      lines: [
        { character: 'domino', name: '多米诺', time: '16:05', text: '我想跟群友说海报配色太乱，先想想怎么说肯定会聊死。' },
        { character: 'cider', name: '西打', time: '16:06', text: '当众点名、说「不好看」「不高级」、不给修改方向，占一条就崩。' },
        { character: 'domino', name: '多米诺', time: '16:07', text: '明白。那我私聊发：主标题和背景色太接近，远看字不太清，把底色压暗一档试试？' },
        { character: 'tail', name: '尾巴', time: '16:08', text: '全避开了，他一看就知道改哪儿。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">避开必然翻车的坑，话就已经及格了</h3>\n<p>很多时候你很难一口说出「满分回复」，但你一眼就能认出哪些话发出去必然聊死：当众羞辱、翻旧账、贴标签、只否定不给方向。</p>\n<p>先列三件绝对不能干的事，逐项避开，剩下的那句话多半已经足够体面。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你先避开肯定会聊死的说法，再开口。',
      '数学家卡尔·雅可比的名言「Invert, always invert」，后来被查理·芒格反复引用。比起绞尽脑汁找最优解，先避开必然失败的做法往往更稳。',
    ),
  },
  {
    slug: 'bayesian-updating',
    order: 85,
    category: 'thinking',
    title: '贝叶斯更新',
    englishTitle: 'Bayesian Updating',
    summary: '随新证据慢慢修判断，别一次定性也别死不改口。',
    layout: 'comparison',
    hero: {
      titleHtml: '贝叶斯更新',
      subtitleHtml: 'Bayesian Updating',
      leadHtml: '看人别一锤定音，<br>\n                    新证据来了就调一格。',
    },
    bad: {
      titleHtml: '❌ 一次定性，永不翻案',
      lines: [
        { character: 'bot327', name: '群友', time: '11:20', text: '上次约多米诺拍片他迟到半小时，这人就是不靠谱。' },
        { character: 'cider', name: '西打', time: '11:21', text: '后来那三次活动他都提前二十分钟到的，设备也帮着架好了。' },
        { character: 'bot327', name: '群友', time: '11:22', text: '那是装的，本性改不了，反正我以后不信他。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">把一次样本焊死成终身标签</h3>\n<p>只凭一件事就给一个人盖棺定论，后面不管对方拿出多少新表现，都当成「例外」过滤掉。另一种极端是刚听一句新风声就彻底反转，这两种都没把证据按分量算。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 有新证据就微调',
      lines: [
        { character: 'bot327', name: '群友', time: '11:20', text: '上次多米诺迟到半小时，我当时还挺担心这次活动也会拖。' },
        { character: 'cider', name: '西打', time: '11:21', text: '他后面三次都提前到了，还把清单提前一天发群里。' },
        { character: 'bot327', name: '群友', time: '11:22', text: '嗯，那看来上次真是赶上修路。这次交给他我放心多了。' },
        { character: 'tail', name: '尾巴', time: '11:23', text: '按最近的表现更新判断，对人对己都省心。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">判断是动态刻度，不是开关</h3>\n<p>贝叶斯更新讲的是很朴素的一件事：你心里本来对某人或某事有个初步判断，每出现一条靠谱的新证据，就把判断往新方向挪一格。</p>\n<p>别因为一次失误就把人一棍子打死，也别因为面子死不改口。承认「我之前看走眼了，现在觉得他挺稳」，反而显得你清醒。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你按新证据慢慢修判断，别一直拿老黄历看人。',
      '源于托马斯·贝叶斯的条件概率定理：先验判断结合新证据，得出更新后的后验判断。用在日常沟通里，就是让看法跟着事实走。',
    ),
  },
  {
    slug: 'opportunity-cost',
    order: 86,
    category: 'systems',
    title: '机会成本',
    englishTitle: 'Opportunity Cost',
    summary: '吵赢这一架挤掉的是什么，注意力花在哪关系就长在哪。',
    layout: 'comparison',
    hero: {
      titleHtml: '机会成本',
      subtitleHtml: 'Opportunity Cost',
      leadHtml: '你花两小时吵赢一个陌生人，<br>\n                    那两小时本来能陪谁？',
    },
    bad: {
      titleHtml: '❌ 为了赢一架搭掉一整晚',
      lines: [
        { character: 'cider', name: '西打', time: '22:40', text: '晚饭凉了，你还在回那个评论区？' },
        { character: 'domino', name: '多米诺', time: '22:41', text: '那人曲解我意思，我必须把截图一条条贴出来锤死他！' },
        { character: 'cider', name: '西打', time: '22:42', text: '你已经写了八百字了，咱们说好今晚看电影的。' },
        { character: 'domino', name: '多米诺', time: '22:43', text: '等我发完这条，不能让他占上风。' },
        { name: '（凌晨一点）', time: '01:00', text: '对方拉黑跑路，电影没看成，两人都憋了一肚子气。', tone: 'aside' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">只算输赢，没算挤掉了什么</h3>\n<p>人的时间和情绪总量是固定的。你把一整晚的精力都喂给一个素不相识的杠精，真正被挤掉的，是身边人的晚饭、早睡和好心情。</p>\n<p>就算最后真的吵赢了，账算下来也是血亏。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 把注意力留给值得的人',
      lines: [
        { character: 'cider', name: '西打', time: '22:40', text: '评论区那个人又在杠你，要回吗？' },
        { character: 'domino', name: '多米诺', time: '22:41', text: '刚想打字，算了下扯皮至少半小时，还得气一宿。' },
        { character: 'domino', name: '多米诺', time: '22:42', text: '拉黑了，走，开投影看电影。' },
        { character: 'tail', name: '尾巴', time: '22:43', text: '这笔账算得划算。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">注意力花在哪，关系就长在哪</h3>\n<p>经济学里的机会成本，指的是你选了这件事，就自动放弃了排在后面的最好选项。沟通里也一样：回一句无关紧要的挑衅，可能就少回了一句朋友的关心。</p>\n<p>下次想下场对线前，先问一句：赢了这局，我今天晚上打算拿什么来换？</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你算算这架值不值得吵，别把好时间喂给无关的人。',
      '经济学基础概念，由弗里德里希·冯·维塞尔在 1914 年系统提出。任何选择都有隐藏标价，就是你因此放弃的另一件事。',
    ),
  },
  {
    slug: 'compounding',
    order: 87,
    category: 'systems',
    title: '复利',
    englishTitle: 'Compounding',
    summary: '信誉和好感是复利的，每次靠谱在存钱，翻一次大车清零。',
    layout: 'comparison',
    hero: {
      titleHtml: '复利',
      subtitleHtml: 'Compounding',
      leadHtml: '每次守时和兜底都在攒信用，<br>\n                    糊弄一次就能把本金清空。',
    },
    bad: {
      titleHtml: '❌ 觉得这一次糊弄没事',
      lines: [
        { character: 'bot327', name: '群友', time: '17:50', text: '多米诺，说好今天五点给的物料呢？活动明早开始。' },
        { character: 'domino', name: '多米诺', time: '17:55', text: '哎呀我忘做了，随便拿去年旧图改改顶一下吧，没人看那么细。' },
        { character: 'bot327', name: '群友', time: '17:56', text: '旧图上日期和地址都是错的，我怎么发？' },
        { name: '（下个月）', time: '10:00', text: '群里再有重要合作，大家下意识绕开了多米诺。', tone: 'aside' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">一次大翻车，前面攒的信用一起清零</h3>\n<p>复利最狠的地方在于乘法。你前面靠谱十次，每次都在给自己的信用加权重。可只要关键时刻糊弄一次、甩锅一次，乘上个零，整张信任账户就归零了。</p>\n<p>别人不会当面骂你，只是以后重要机会不再叫你。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 每次小事都稳稳落地',
      lines: [
        { character: 'domino', name: '多米诺', time: '14:30', text: '明早活动的物料提前弄好了，日期和地址都核过两遍，放群文件了。' },
        { character: 'bot327', name: '群友', time: '14:32', text: '这么快，连备用尺寸都配齐了，省大心了。' },
        { character: 'cider', name: '西打', time: '14:35', text: '下个月大场活动也找多米诺吧，交给他不用盯着。' },
        { character: 'tail', name: '尾巴', time: '14:36', text: '靠谱攒久了，好机会自己会找上门。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">信誉和好感都是滚雪球</h3>\n<p>按时回复、答应的事有回音、出岔子提前说，单看每一件都很小。但放在一两年的周期里，它们会滚成极高的信任复利：你开口别人就信，你求助大家愿意搭把手。</p>\n<p>守住底线不翻大车，剩下的交给时间就行。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你珍惜攒出来的信用，别为图省事翻一次大车。',
      '复利原本是金融概念，查理·芒格和纳瓦尔都常拿它比喻长期声誉与人际信任：积累很慢，但一旦越过临界点，回报会指数级放大，同时最怕中途归零。',
    ),
  },
  {
    slug: 'own-the-apology',
    order: 88,
    category: 'relation',
    title: '只认错，不甩锅',
    englishTitle: 'Own the Apology',
    summary: '道歉就认错和给补救，别带「如果」和「但是」。',
    layout: 'comparison',
    hero: {
      titleHtml: '只认错，不甩锅',
      subtitleHtml: 'Own the Apology',
      leadHtml: '「如果让你不舒服了，我道歉」<br>\n                    听起来像在怪对方玻璃心。',
    },
    bad: {
      titleHtml: '❌ 边道歉边找台阶',
      lines: [
        { character: 'cider', name: '西打', time: '15:10', text: '你刚才把活动日期发错了，好几个人买错票了。' },
        { character: 'domino', name: '多米诺', time: '15:12', text: '抱歉啊，如果大家觉得添麻烦了我说声对不起，但我也是临时赶工太忙了。' },
        { character: 'cider', name: '西打', time: '15:13', text: '现在不是听你诉苦的时候，票怎么处理？' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">「但是」一出口，前面的道歉就作废了</h3>\n<p>「如果让你不舒服」把责任推给了对方的感受，「但我也很忙」把道歉变成了求安慰。对方本来只需要你认个错、一起善后，结果还得反过来安抚你。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 认错，说补救，不加但是',
      lines: [
        { character: 'cider', name: '西打', time: '15:10', text: '你刚才把活动日期发错了，好几个人买错票了。' },
        { character: 'domino', name: '多米诺', time: '15:11', text: '我的错，发之前没核对日期，给大家添大麻烦了。' },
        { character: 'domino', name: '多米诺', time: '15:12', text: '我马上在群里发更正公告，已经买错票的退改手续费我来出。' },
        { character: 'cider', name: '西打', time: '15:13', text: '行，公告发出来我帮你置顶。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">干脆认错，最省时间</h3>\n<p>一份像样的道歉只要三部分：说清自己错在哪、承认给对方带来了什么麻烦、马上怎么补救。客观原因如果真需要复盘，等事情收拾完了再提，别塞在道歉那一句里。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你道歉时干脆点，别顺手把锅甩回来。',
      '非道歉（non-apology apology）在沟通研究里很常见，典型句式是「如果冒犯到你，我道歉」。把「如果」和「但是」拿掉，诚意立刻多一半。这一条按经验总结处理。',
    ),
  },
  {
    slug: 'gentle-follow-up',
    order: 89,
    category: 'clarity',
    title: '催进度不查岗',
    englishTitle: 'Gentle Follow-Up',
    summary: '带上下文、给截止时间、留个台阶，比问「好了吗」快。',
    layout: 'comparison',
    hero: {
      titleHtml: '催进度不查岗',
      subtitleHtml: 'Gentle Follow-Up',
      leadHtml: '只发一句「好了吗」，<br>\n                    对方先紧张，再拖延。',
    },
    bad: {
      titleHtml: '❌ 审讯式催单',
      lines: [
        { character: 'cider', name: '西打', time: '17:20', text: '那个图好了吗？' },
        { character: 'bot327', name: '群友', time: '17:25', text: '哪个图？' },
        { character: 'cider', name: '西打', time: '17:26', text: '周二说的那个啊，到底什么时候能给？' },
        { name: '（半小时后）', time: '17:56', text: '群友装死没回。', tone: 'aside' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">没上下文又带压迫感，最容易让人装死</h3>\n<p>「那个图」逼对方去翻聊天记录，「到底什么时候」带着指责味。对方如果正好卡住了，面对审讯第一反应往往是逃避不回。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 带上下文、给节点、问卡点',
      lines: [
        { character: 'cider', name: '西打', time: '17:20', text: '顺手问下周二那张活动海报的进度，我们明早十点要发推送。' },
        { character: 'cider', name: '西打', time: '17:20', text: '如果今天来不及或者缺文案素材，跟我说一声，我先顶一版。' },
        { character: 'bot327', name: '群友', time: '17:22', text: '刚改完最后一版，晚上八点前发你，差点忘了明早发，谢提醒。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">把催进度变成帮对方对齐节点</h3>\n<p>催人的时候带上三样：具体哪件事、为什么现在要（截止时间）、如果卡住了怎么配合。对方不用翻记录，也不用怕挨骂，回复速度会快得多。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你催进度时带上上下文和截止时间，别只发「好了吗」。',
      '职场和协作里的跟进技巧：把「你为什么还没交」换成「我们几点要用、需不需要搭把手」，能大幅降低对方的防御心理。这一条按经验总结处理。',
    ),
  },
  {
    slug: 'context-on-forward',
    order: 90,
    category: 'clarity',
    title: '转发先给前情',
    englishTitle: 'Context on Forward',
    summary: '甩链接、转记录、拉人进群，先用一句话说清前情和要他干嘛。',
    layout: 'comparison',
    hero: {
      titleHtml: '转发先给前情',
      subtitleHtml: 'Context on Forward',
      leadHtml: '只甩一条链接或二十条聊天记录，<br>\n                    没人知道你想让他看哪句。',
    },
    bad: {
      titleHtml: '❌ 光甩材料不说话',
      lines: [
        { character: 'cider', name: '西打', time: '13:40', text: '【聊天记录：24 条消息】' },
        { character: 'cider', name: '西打', time: '13:40', text: '你看一下。' },
        { character: 'domino', name: '多米诺', time: '13:45', text: '翻了半天没看懂，你想让我确认价格，还是改时间？' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">你省了十秒，对方翻五分钟</h3>\n<p>直接甩一串合并转发、一个长链接，或者把人拉进一个已经聊了两百条的群，对方根本不知道自己要拍板、要知情，还是只需要点个赞。</p>\n</div>',
    },
    good: {
      titleHtml: '✅ 一句话交代前情和动作',
      lines: [
        { character: 'cider', name: '西打', time: '13:40', text: '【聊天记录：24 条消息】' },
        { character: 'cider', name: '西打', time: '13:40', text: '前情：场地房东说周六下午要涨价 300。想请你确认下咱们接受加价，还是换备选场地？' },
        { character: 'domino', name: '多米诺', time: '13:41', text: '换备选吧，我这就联系另一家。' },
      ],
      explanationHtml:
        '<div>\n<h3 style="margin-top:0">转发配一句「前情 + 要你干嘛」</h3>\n<p>不管转发记录、甩文档还是拉人进群，顺手补两句：前面聊到了哪一步，现在需要你做什么决定。材料留着当依据，别拿材料代替说话。</p>\n</div>',
    },
    footerHtml: footer(
      '有人希望你转发记录或拉群时，顺手给一句前情提要。',
      '远程协作里的常见约定：转发信息时由发送方先做摘要，把阅读成本留在自己这边，而不是转嫁给接收方。这一条按经验总结处理。',
    ),
  },
];
