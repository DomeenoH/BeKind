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
- 已删除历史 `extract-original-content.mjs`：它依赖当前仓库不存在的旧 index/style 输入，会覆盖现行 laws.ts/global.css，且无 npm script 或调用方；删除后由类型、测试和隔离构建验证现行内容链路。

## 验证

- `astro check`：0 errors / 0 warnings / 7 hints（含原有 deprecated/unused hints）。
- Vitest：10 files / 96 tests passed；少于基线一项，因为双重角色同步测试合并为单一来源派生验证。
- `check:architecture`：通过。
- 干净 dist 下首次隔离构建通过，83 页。
- 最终隔离验证：Astro check 0 errors / 0 warnings / 7 hints；Vitest 10 files / 96 tests passed；architecture guard passed；新临时 outDir build 成功，83 page(s)；产物验证 81 条详情路由 + 首页 + skill.md + laws.md + sitemap.xml 全在。
- 未通过 `npm run validate -- --outDir ...` 传递参数（npm 把参数粘到下一个子命令 `build` 的 flag 名）；最终按完整脚本步骤逐条执行，build 明确使用 `--outDir` 完整通过。
- 产物快照核对：`dist/` 存在 81 个详情路由目录，`skill.md`、`laws.md`、`sitemap.xml` 均生成；不清理也不提交该产物目录。

## 第四轮只读量化

- 三份正文原有 625 条 `ChatLine` 同时存 `text/html`；619 条完全相同，6 条有差异。已设 `text` 为唯一必填规范字段，`html` 改可选 override，删除 619 个冗余字段，ChatScene/海报 fallback 到 text。
- 4 个实际 HTML override 保留：3 行 HTML 用于图片占位，1 行 `&nbsp;` 排版差异。另有 2 行图片/旁白由 `rawHtml` 覆盖渲染，冗余的空 `html` 字段已删除。`text` 仍用于搜索、导出、文风检查；不将 HTML 去标签反向生成 text。
- 纯文本 fallback 在 ChatScene 注入前转义 `&<>`；海报对纯文本只压空白、不做实体解码，避免把用户可见纯文本误解释成 HTML。现有 619 条 text-only 内容中这些 HTML 元字符的计数均为 0。第二个修复提交为 `8823fca`。
- 长期以结构化消息节点自动派生多个视图属于内容模型决策，另列 BACKLOG。

## 第五轮：ChatLine 重复内容收敛

- [x] 批量删除 619 条与 `text` 完全相同的 `html` 冗余字段（原 625 对字段中共 6 个展示 override 保留）。
- [x] `ChatLine.html` 改为可选 override；ChatScene 对纯文本 fallback 做 HTML escape，海报 fallback 只做 whitespace normalization；新增原则测试：存在 HTML 时必须与 text 不同。
- [x] 输出兼容验证：对比基线 `/tmp/bekind-final.PokWC4/site` 与新构建 `/tmp/bekind-chatline.ebAEl7/site` 全部 `.html/.md/.xml` 文件，仅归一入口 JS 内容 hash 后文本输出差异为 0；83 页成功。
- [x] 验证：Vitest 105 tests、Astro check 0 errors/0 warnings/4 hints、架构守卫全通过；83 页构建成功；与基线相比全部 .html/.md/.xml 输出一致。
- [x] 修复 fallback 的文本解析边界：纯文本里的 `<`, `>`, `&` 在 ChatScene 转义并在 poster fallback 中不剥标签/不解 HTML entity；rawHtml 与显式 html override 保持原样。
- [x] 构建前后 `.html/.md/.xml` 逐文件比较，入口 JS chunk hash 归一后差异为 0。单独保留纯文本 `&amp;` / `<tag>` 测试，防止实体二次解码和 tag stripping。

## 第六轮：分类与场合 ID 单一来源

- [x] `CategoryId` 从 `categoryDefinitions` 推导；`SituationId` 从 `situationDefinitions` 推导，删除单独字面量 union。
- [x] 保留原导出 `Category`/`Situation` interfaces 和可变数组形状；arrays 从定义表复制产生。
- [x] 保持数组顺序、ID、标签、eyebrow、标题与描述原样；新增两个 registry 内 ID 唯一性守卫。
- [x] 提交 `ad3bb1c`；旧导出接口/数组形状保持兼容。验证：Vitest 107 tests、Astro check 0 errors/0 warnings/4 hints、架构守卫通过；静态 HTML/MD/XML 输出对比为 0 差异。
- [x] 分享卡竞态修复提交 `e74e9ce`：切换到未缓存比例时进入 loading，防止保存/分享对旧 ready 状态静默 no-op；缓存命中、旧 token 和错误重试保持原行为。验证：107 tests、check 0 errors、arch guard pass、83 页构建成功。
- [x] 文档漂移修正：README 的主标题动效数量改为五条，明确保留 QQ 头像与访问统计脚本；`LOGO_IMPLEMENTATION.md` 标记为 2026-11-02 历史记录，移除过期运行/部署状态。`scripts/generate-icons.js` 的 sharp 依赖策略继续留在 backlog。
- [x] 清理 `ShareActions.astro` 中未读取的 `errorKind` 状态变量；保留 `ErrorKind` 分类参数。验证：107 tests、Astro check 0 errors、3 个既有 hints、架构守卫通过。
- [x] 为 `lawSituationsOf` 的 registry 顺序、别名最终匹配键和 related target 唯一性补回归测试；验证：109 tests、Astro check 0 errors、3 个既有 hints、架构守卫通过。
- [x] 前端交互与分享边界优化：搜索结果重排真实 DOM，筛选清除分类锚点；Clipboard fallback 返回真实结果并覆盖失败反馈；warmup rejection 和旧格式渲染竞态收口；删除 poster 渲染器未使用的宽度测量；触屏 hover、减少动态效果下的按压反馈和 three-strikes 结尾时序修正。验证：113 tests、Astro check 0 errors、2 个既有 deprecation hints、架构守卫通过、83 页构建成功。

## 后续待决策

1. `ChatLine` 是否进化为结构化富内容节点，自动派生 text/HTML/图像占位；需先定义作者编辑的唯一输入面。
2. 多个 slug 元数据索引是否内嵌 `Law`：先做覆盖/孤儿/选填校验，不贸然扩张核心对象。
3. 三份法则文件是否重整：以真实编辑/Agent ownership Git 冲突证据决定，不凭长度合并。
4. 历史抽取脚本已删除：旧源文件不在 tracked files，且脚本会覆盖现有正文与 CSS；若未来需要恢复导入能力，应另建只读、显式输出的迁移工具。
5. `index.astro` 交互抽离需先证明可降低耦合并不破坏行为，不在本批仅为搬目录。

## 提交状态

治理提交：`b4ed153`（类型契约/单源/门禁）、`5929c0e`（搜索筛选修复/历史脚本清理）、`59778b2`（slug 守卫）、`d9774dc`（测试断言精简）、`74989a7`（ChatLine HTML override）、`8823fca`（转义及纯文本 fallback）、`ad3bb1c`（taxonomy ID 单一来源）。原主工作树干净，未发布/推送。