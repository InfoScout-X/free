# Changelog

## 1.0.0

- 本次成品界面升级覆盖四栏、区域启停、积分浮层、选择性备份和脱敏诊断。版本保持 1.0.0 以兼容现有 link 路径。
- 首个发布版：从 dsh-our-free-model 的 channel-pack 拆分为独立单渠道插件。
- 宿主：单渠道挂载、RPC 端点/状态目录/服务名按插件唯一化、未启用渠道门禁。
- 客户端：workbuddy 式四栏设置卡片（账号/模型/能力/诊断）、输入框积分胶囊（双座位）、可选侧边栏整页面板、双语文案。
- 验证：宿主挂载冒烟 36 项、客户端装载冒烟 30 项全部通过（真实 cordis Context + RPC 全链路）。
- 修复（实测反馈）：设置页只看得到 README 与组件元信息，四栏卡片整块不出现。`plugins.bundle.config`
  是 keyed 座位，卡片必须经 `slots.inject` 等座位声明后、以 `{ name, key, priority, inject }`
  注册，且 key 精确等于包名（link 安装的部署名还会写成 `include:<name>`，两种拼写都注册）；
  插件页用 `bundles.has(pkg.name)` 决定要不要渲染配置区，key 缺席就整块跳过。同批修正输入框
  双座位与侧边栏 `main`（keyed，key = panellist 的 id）的注册形态。
- 验证补充：真实 `SlotCore` 回放 11 项/插件、卡片 SSR 渲染 9 项/插件，全部通过。
- 修复（第二次实测反馈）：三个插件的入口在浏览器里全部 activate 失败，页面顶部横幅
  "Failed to load plugins — module is not defined"。原因是客户端 CJS 产物被 ModuleLoader 的
  `factory(require)` 包住，但 factory 体内没有声明 `module`/`exports`，浏览器也没有这两个全局。
  现在 factory 开头自带 `var module = { exports: {} }; var exports = module.exports;`，结尾
  `return module.exports`。三套客户端测试同步移除了 module 桩、改由 factory 返回值取 exports，
  同类崩溃以后跑测试即失败，不再是盲区。
- 端到端验证：独立 probe profile 起真实 dsh web 实例（127.0.0.1:41788）+ 无头 Chrome 直连 CDP，
  在「插件」面板逐个打开三个插件，`plugins.bundle.config` 座位均渲染出卡片，账号/模型/能力/诊断
  四页签齐全，qoder 显示国际版/国内版双渠道。
