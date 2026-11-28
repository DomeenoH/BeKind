# 架构治理进度

更新时间：2026-11-29

## 当前轮次

在隔离 worktree `/Users/mac_domino/WorkBuddy/bekind-architecture`，分支 `refactor/architecture-governance`，源自 `6972b73`。原工作树未修改。

### 第一批完成

- [x] 盘点 Astro / TypeScript / Vite / Vitest 栈、静态发布、公开路由、业务注册表、状态所有权、依赖关系、内容与数据契约、历史决策。
- [x] 基线：原工作树测试 97/97。原工作树构建在生成 83 条详情页后遭本机清理守卫拦截。
- [x] 隔离 worktree 的 `npm ci`，初次干净目录构建成功 83 页。
- [x] 图标 registry 契约：literal union + 完整 `Record`，去掉 fallback；移除弱源码字符串检查，错误 slug 有行为测试。
- [x] 人物信息收敛：`characters.ts` 唯一持有头像身份和首页人物介绍，cast 按原顺序派生；删除 `site.ts` 重复定义，迁移首页调用方。
- [x] 首页脚本类型化：明确 `SearchDoc`/`SearchResult`/`SituationId`、DOM 元素类型、必需节点空值边界与筛选值验证。
- [x] 加 `@astrojs/check`、`typescript`、`check` 和 `validate` 命令；Pages deployment 使用 validate。
- [x] 加 TS AST 依赖方向守卫：data → data；lib → data/lib。
- [x] 同步 lockfile root 包版本 2.2.0 → 2.4.0。
- [x] 架构地图、ADR 0001、BACKLOG 建立。

### 第二批实现完成

- 移除过时条目基数注释/文档中的 66、79 和 laws-extra 错误的「四条」说法。
- `laws.test.ts` 从固定 81 条和 80 comparison 改为根据权威数据计算唯一性、连续 order、单一 statement 结构。
- README 开发/内容维护规约改成现状：正文由三份数组汇总，给出 validate 命令、删除旧静态 `STRICT_SLUGS` 维护项，并同步角色/icon registry 目录说明。
- 历史 `extract-original-content.mjs` 仍保留：由 Git 历史确认始自 2021-11 Astro 重建；它会从旧 index/style 读取并覆盖当前两份核心源码，但这些输入不在当前 tracked files。未运行脚本、未删除。

## 验证

- `astro check`：0 errors / 0 warnings / 7 hints（含原有 deprecated/unused hints）。
- Vitest：10 files / 96 tests passed；少于基线一项，因为双重角色同步测试合并为单一来源派生验证。
- `check:architecture`：通过。
- 干净 dist 下首次隔离构建通过，83 页。
- 最终隔离验证：Astro check 0 errors / 0 warnings / 7 hints；Vitest 10 files / 96 tests passed；architecture guard passed；新临时 outDir build 成功，83 page(s)；产物验证 81 条详情路由 + 首页 + skill.md + laws.md + sitemap.xml 全在。
- 未通过 `npm run validate -- --outDir ...` 传递参数（npm 把参数粘到下一个子命令 `build` 的 flag 名）；最终按完整脚本步骤逐条执行，build 明确使用 `--outDir` 完整通过。
- 产物快照核对：`dist/` 存在 81 个详情路由目录，`skill.md`、`laws.md`、`sitemap.xml` 均生成；不清理也不提交该产物目录。

## 第二批待决策

1. `ChatLine.text/html` 是否归一：需量化 HTML 标签差异，保留纯检索/导出契约。
2. 多个 slug 元数据索引是否内嵌 `Law`：先做覆盖/孤儿/选填校验，不贸然扩张核心对象。
3. 三份法则文件是否重整：以真实编辑/Agent ownership Git 冲突证据决定，不凭长度合并。
4. 历史抽取脚本安全生命周期：其旧源文件已不在 tracked files，使用会覆盖现有正文与 CSS；需要决定是归档、改为只输出 `/tmp`/指定路径，还是删除。
5. `index.astro` 交互抽离需先证明可降低耦合并不破坏行为，不在本批仅为搬目录。

## 提交状态

两批改动同属一轮治理且相互共享验证门禁/架构图，目前尚未提交。独立 reviewer 结果待最终回传；结论通过后一次 commit 完整收敛当前两批（避免拆开导致可直接合入的中间状态）。不发布、不推送、不改线上。