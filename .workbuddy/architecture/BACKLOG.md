# 架构治理任务池

更新时间：2026-11-29

## 已落地

- [x] 图标 registry 静默回退改为编译期完整映射约束；移除弱字符串测试。
- [x] 角色身份/首页介绍合并到 `characters.ts`；移除 `site.cast` 双写并迁移首页。
- [x] 新增 Astro/TypeScript 检查、`validate` 汇总入口、CI 部署前门禁。
- [x] AST 依赖方向守卫：data 只依赖 data；lib 只依赖 data/lib。
- [x] 修复严格检查中首页脚本和注册表访问的类型错误。

## 已落地补充

- [x] 分类 ID 从 `categoryDefinitions` 推导；场合 ID 从 `situationDefinitions` 推导，删除重复 union。保留原 public `Category`/`Situation` interfaces、可变数组 exports、顺序和展示数据；新增 registry 唯一性测试。

## 下一批（不依赖产品决策）

- [x] 部署前 CI 执行集成验证（`npm run validate`）；本地串行链路测试/类型/边界守卫全过，构建请走新的 `--outDir` 避开本机旧 dist 清理守卫。
- [x] 处理旧内容抽取脚本：无 npm script/调用方，依赖的旧输入不在仓库且会覆盖现行源码，已删除；未来若需要应另建只读显式输出迁移工具。
- [x] 纠正过时计数/文档（skill 路由注释、Markdown 导出注释、poster 注释、laws-extra 注释、README 维护规约）；测试锁定语义而非当前条目数。
- [x] 修正 README 的主标题动效数量与第三方统计脚本描述；将 `LOGO_IMPLEMENTATION.md` 标为 2026-11-02 历史实现记录，移除过期开发服务器/待部署状态。
- [ ] 明确 `scripts/generate-icons.js` 的维护策略：若继续保留，补 `sharp` devDependency 和 npm script；若不再维护 PNG，删除脚本及文档入口。
- [x] 修复 query + 场合过滤后 Enter 导航到隐藏条目的缺陷；测试锁定同一候选集合。
- [x] 删除无调用方、旧输入缺失且会覆写现行源码的 `extract-original-content.mjs`。
- [x] 别名 slug 禁止重复行；来源引用 slug 必须对应实际法则。
- [ ] 按模块梳理导出范围和高耦合入口；优先从首页交互逻辑抽出纯函数（若能缩小依赖且保持单一检索实现）。
- [ ] 评估更多 slug registry 精确性守卫（相关表交叉语义、重复目标等）；当前别名/图标/代价是全覆盖，场合 62/81 且按产品规则稀疏，来源 21/81 且有意选填。别名 row 重复与引用孤儿已自动拦截。
- [x] 修复分享卡比例切换竞态（`e74e9ce`）：未缓存格式不再沿用 ready 状态，进入 loading 并禁用保存/分享动作；缓存命中和 error retry 行为保持不变。
- [ ] 降低 share UI 的内联脚本复杂度，建立可单测状态机契约（当前用户可见流程跨 Clipboard / Download / Web Share / dialog / localStorage）。本轮审计确认把 capability/action 映射单独搬成 helper 只会形成浅层转发，暂不抽。
- [x] 修复前端操作边界：搜索结果同步重排 DOM，保证视觉、键盘和读屏顺序一致；搜索/筛选清除旧分类锚点；复制链接 fallback 校验真实返回值并提供失败反馈；分享预热拒绝被吸收，旧格式异步结果不会覆盖当前缓存。
- [x] 收口样式与动效边界：触屏不再残留 hover；减少动态效果时取消按压缩放；three-strikes 的最终提示等待计数动画完成；保留现有 focus-visible 和 reduced-motion 静止终态。
- [x] 删除 `ShareActions.astro` 中只赋值、不读取的 `errorKind` 死状态；保留错误分类参数和现有 UI 分支。
- [x] 为场合输出顺序、别名最终匹配键和 related target 唯一性补契约测试：`lawSituationsOf` 始终按 registry 顺序输出，标点归一化后的 phrase key 不得跨法则冲突，同一条法则不重复推荐同一目标。

## 待决策（暂不合并/迁移）

- [x] 收敛 `ChatLine.text/html`：纯文本 `text` 为唯一必填内容；仅当 HTML 展示确有差异时保存可选 `html` override。统计原 625 行：619 行相同已删除重复字段，6 行差异；移除 2 行被 `rawHtml` 覆盖的冗余空 html，保留 4 个真实展示 override。ChatScene 对 fallback text 做 HTML escape；poster 对 fallback text 仅压空白、不解实体。
- [x] 暂不引入 structured message union：目前仅 4 个 HTML display override 和 2 个 rawHtml 行，迁移成本高于删除 619 个重复字段的收益；只在消息种类扩张时再立 ADR。
- [ ] 多个 slug 元数据表（aliases / situations / caveats / related / references）是否内嵌 Law：各自语义和可选性不同，贸然合并会让核心法则 schema 胀大且编辑冲突更频繁；当前应以强 coverage test 先降低遗漏。
- [ ] 三份法则文件按历史批次拆分：是否合回一份、按分类分文件、或按 route/domain 拆分，须先测内容审校/改写常见编辑的冲突和 Agent ownership。单文件虽大，拆分可减少 Git 冲突；不能仅因文件长度合并。
- [ ] `index.astro` 交互脚本是否抽离成 TS 模块：确认 Astro 组件 hydration、内联 query 局部性与 DOM 依赖成本后再改。

- [x] 统一 query + 场合筛选的回车候选与可见卡片，避免 Enter 导航到隐藏条目。

## 建议纳入后续 ADR

见 `adr/`：关键数据合并策略、富文本契约、维护脚本生命周期、错误与外部接口。
