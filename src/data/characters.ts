export const characters = {
  domino: {
    name: '多米诺',
    qq: '287887313',
    role: '站点作者',
    line: '老倒霉蛋。什么破事都能让他赶上，于是有了这个站。',
  },
  cider: {
    name: '西打',
    qq: '2992332948',
    role: '多米诺的 partner',
    line: '有时是发起人，有时是那个被问「在吗」的人。',
  },
  tail: {
    name: '尾巴',
    qq: '2033886359',
    role: '尾巴咖啡的吉祥物',
    line: '在咖啡车接客，也在这个站里当裁判。',
    href: 'https://cafe.weibazhen.com',
  },
  bot327: {
    name: '群友',
    qq: '3272419793',
    role: '群演',
    line: '偶尔上线，当个群演。',
  },
} as const;

export type CharacterId = keyof typeof characters;

export const cast = (Object.keys(characters) as CharacterId[]).map((id) => ({
  id,
  ...characters[id],
}));

export function qqAvatarUrl(qq: string, size = 100) {
  return `https://q1.qlogo.cn/g?b=qq&nk=${encodeURIComponent(qq)}&s=${size}`;
}
