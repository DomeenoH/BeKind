# ADR 0001：注册表权属与边界

- 状态：已采纳（第一批）／其余候选待确认
- 日期：2026-11-29

## 决策

1. 法则图标名仍由 `law-icons.ts` 以 slug 为 key 定义；值推导成 literal union。`LawGlyph.astro` 对该 union 建立完整 Record，使漏实现成为类型错误；运行时不再静默 fallback 到其他图标。
2. 角色 ID、姓名、QQ、首页角色介绍与可选主页归入 `characters.ts` 单一注册表。首页 cast 是该 registry 按原顺序派生的展示集合；`site.ts` 不再保留重复 cast。
3. data 层只依赖 data；lib 层只依赖 data/lib。Astro 页面与组件位于外层。将 AST 依赖方向规则写入可执行 Node/TypeScript 脚本。
4. 发布工作流以 `npm run validate` 为入口：Astro check → Vitest → 依赖边界 → 静态构建。`npm ci` 所用 lockfile 根包版本与 manifest 同步为 2.4.0。

## 依据

- 图标是展示契约；映射缺失并不能通过任意 Hand 图标维持语义。原字符串全文测试不保证真实注册。
- 首页 cast 与头像/聊天角色描述同属一个角色实体，原先分散为两份却只能用运行时相等性测试兜底。
- 当前 import 图满足 data → data、lib → data/lib。用编译器 AST 识别 import/export/dynamic import，比正则字符串扫描更可靠。
- CI 原先只运行构建，已有 Vitest 没进入生产发布门禁。

## 影响

- 公共 URL、图标名、角色显示顺序/文案、法则内容均不变。
- 新角色只维护 `characters.ts`。新增 icon 需同时将 slug 映射到已实现的名字；类型检查会拒绝缺少组件的 registry key。
- 发布增加静态类型检查和测试；当前可本地复现。

## 未决

- 暂不将法则附属元数据合并进 `Law`，也不改动 HTML/plain text 结构及内容文件拆分；待 `BACKLOG.md` 的证据任务完成后逐项立 ADR。
