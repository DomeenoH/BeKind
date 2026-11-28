# BeKind 架构地图

更新时间：2026-11-29 · 状态：代码、提交史与随仓维护记录盘点完成；代码批次独立复审中

## 产品和运行契约

- BeKind 是中文「互联网沟通指北」，包含 81 条沟通法则、示例对话、分类/场合检索、分享卡、SEO 和站点级导出。
- 公开 URL 保持 `/{slug}/`；Astro 5 静态构建。GitHub Actions 通过 Pages 发布 `dist/`。
- 构建期生成首页索引、详情页、`/skill.md`、`/laws.md`、sitemap；详情页分享海报在浏览器按需生成。
- 核心兼容面：公开 slug/URL、法则正文 HTML 与结构、首页搜索/筛选 URL 状态、导出内容、分享卡尺寸/文案、SEO 和头像 fallback。

## 技术栈与验证

- Astro 5、TypeScript strict、Vite；生产依赖：`lucide-astro`、`qrcode`。测试用 Vitest 4。无 UI 框架、数据库、后端、客户端状态框架。
- 基线 `npm test`：10 个文件、97 项通过。首批角色唯一源迁移后预期 96 项，完整 10 文件全绿。
- 基线：在原工作区，Astro 已生成 83 个详情页，但清理旧 `dist/_noop-middleware.mjs` 时触发本机删除守卫并退出非零；同一基线在隔离 worktree `npm ci` 后首次构建成功，83 页。
- 隔离工作树当前改动：`npm test` 全绿（10 文件、96 项）；`npm run build` 全绿（83 页）。
- 仓库当前未配置 typecheck / lint 脚本；严格 TS 配置已存在，build 会类型检查。

## 模块与依赖方向

```text
src/data/laws*.ts ─┐
其他内容注册表 ────┼─> pages / components (Astro SSG)
                   │        ├─> lib (search / export / chat / poster)
                   │        └─> styles/global.css
                   └─> data/site.ts -> laws.ts (内容计数)

pages/index -> search model + categories/situations + cards
pages/[slug] -> law registry + references/related/caveats/icons
pages/*.md -> Markdown serializers -> data registries
pages/sitemap.xml -> law registry
```

详细所有权：

| 概念 | 当前权威位置 | 主要读取方 | 状态/耦合 |
|---|---|---|---|
| 法则正文、slug、排序、布局、场景/标题/页脚 | `src/data/laws.ts` + `laws-extra.ts` + `laws-expand.ts` | 首页、详情、sitemap、Markdown、分享、搜索、测试 | 三份分批数组统一由 `orderedLaws` 汇合；依据历史/批次拆分，尚未按领域划分。slug 是公开路由，order 是跨页序号契约。 |
| 法则结构与分类/场合 ID | `src/data/law-types.ts` | 内容、UI、筛选、Markdown | 类别概念集中，分类顺序/显示信息与类型同文件。 |
| slug→图标名 | `src/data/law-icons.ts` | `LawCard`、测试 | 字符串名称映射独立；图标组件名称由推导的 literal union 限定。 |
| 图标名称→lucide Astro 组件 | `src/components/LawGlyph.astro` | `LawCard` | 组件导入与注册在同文件；由 literal union + 完整 Record 契约覆盖，不再有 Hand fallback。
| slug→别名/场合/代价/相关/来源 | `src/data/law-aliases.ts`, `law-situations.ts`, `law-caveats.ts`, `related.ts`, `references.ts` | search/detail/export | 多项 slug 索引表，测试验证覆盖；新增法则需要多处登记。是否能安全融合为单条目扩展字段属于架构/内容维护决策，暂不合并。 |
| 搜索规则与文档构造 | `src/lib/law-search.ts`, `src/lib/law-markdown.ts` | 首页、导出路由 | 一套检索实现；URL 中 `q` / `s` 为可分享状态。 |
| 站点文案、角色/头像 | `src/data/site.ts`, `src/data/characters.ts` | 多个页面、Avatar、lib | 角色 ID、姓名、QQ、主页与首页简介现集中于 `characters.ts`；`cast` 从角色 registry 派生，移除 site 中重复副本。
| 海报排版/渲染 | `src/lib/poster-layout.ts`, `poster-render.ts`, `share-poster.ts` | `ShareActions.astro` | 分纯数据几何、浏览器 Canvas、法则海报内容；按需导入 qrcode。 |
| 样式 | `src/styles/global.css` | 全站 Astro | 单一全局样式文件；视觉与动效基线见 `.workbuddy/memory/2026-11-16.md`。 |
| 站点/部署配置 | `astro.config.mjs`, `package.json`, `.github/workflows/deploy.yml` | build/deploy | Node 20，npm lock，GitHub Pages workflow。 |

## 已证实问题 / 证据

1. 图标链分成「law slug→字符串」和「字符串→Astro组件」两部分。基线 `site.test.ts` 仅用 `glyph.includes(name)` 检查，可能匹配 import/comment，而非实际可用组件；`LawGlyph.astro` 对未知名静默渲染 Hand。首批治理通过 `LawIconName` literal union 和 Astro registry 的完整 Record 契约让缺项变成编译错误；实调用方为 `LawCard.astro`，页面构建时查 slug。
2. （已收敛）原有角色的 ID/name 在 `site.ts` 的 `cast` 与 `characters.ts` 双写；现已统一到 `characters.ts`，首页读派生 `cast`，移除 site 中重复副本。
3. 法则数据当前 3 个数组来自早期正文、2026-11 第一批、第二批新增；这是历史批次分片，不是业务边界。原 README 规定新增法则需同步别名、图标、相关、来源、代价、场合等多个表和测试基数，说明新条目变更面较宽，但每表可能表达独立的可选知识，直接合并前需验证语义。
4. `src/pages/index.astro` 同时负责 Astro 首页渲染和约 300 行交互脚本（搜索、chips、URL、键盘、结果可访问性）。职责较多；是否拆分会影响打包路径与数据契约，先列候选而非无证据移动。
5. 数据类测试与实现同目录、架构约束主要靠 Vitest；无 lint/typecheck 脚本，也无显式模块依赖方向守卫。`build` 提供类型/构建校验。

## 待治理 / ADR

详细候选与决策见 `BACKLOG.md`、`adr/`。当前不改变公开路由、条目语义、HTML 内容结构或外部数据源；以上迁移没有改变用户可见文案/角色顺序。

## 依赖约束

- 现行可执行守卫：`data → data`；`lib → data/lib`。`scripts/check-architecture.mjs` 扫描 TS AST 的静态 import/export 和字符串 dynamic import。
- Astro 页面/组件可以依赖 data/lib/UI；lib 中现有仅 `poster-render.ts` 依赖外部 qrcode 与浏览器 Canvas，按浏览器输出职责放置。
- 守卫不作 SCC 循环依赖完整检测；import cycle 后续单独评估自动工具。
