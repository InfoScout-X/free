# DSH Connect TRAE

把 **TRAE（trae.cn）免费额度** 接进 DeepSeek Harness（DSH）：在 DSH 里直接登录、选模型、对话，多账号自动换号，每日签到领额度。

本插件是 `dsh-connect-workbuddy` 的功能对齐版（页面布局、交互语义一致），渠道实现来自 MIT 许可的 channel-pack（见 THIRD_PARTY_NOTICES.md）。**与 WorkBuddy 无关，不读取 WorkBuddy 的任何数据。**

## 登录方式

浏览器 OAuth 授权（trae.cn 账号，手机号登录）。

TRAE 额度单位是积分；签到设备指纹按账号派生，命中「签到人数过多」时插件自动轮换代次重试。

## 安装

方式一（CLI 直装，适用于非 desktop 的 profile）：

```
dsh plugin add "<本目录绝对路径>"
```

方式二（tarball）：

```
npm install dsh-connect-trae-1.0.0.tgz
```

方式三（DSH Desktop 手动装配）：

DSH Desktop 的 `desktop` profile 由 Electron 独占，`dsh plugin` CLI 会直接拒绝写入
（"profile desktop is managed exclusively by the Electron application"）。装桌面版按下面做：

1. 把本目录整体复制到一个**纯英文路径**下（避免中文路径带来的解析问题）；
2. 编辑 `$DSH_HOME/profiles/desktop/package.json`：在 `dependencies` 里加
   `"dsh-connect-trae": "link:<上一步的绝对路径>"`，并在 `dsh.profile.bundles` 数组里加入 `dsh-connect-trae`；
3. 在该 profile 目录执行 `pnpm install`；
4. 重启 DSH Desktop，在 设置 → 插件 里找到本插件卡片。

装完重启 DSH Desktop，在 设置 → 插件 → 本插件 里找到四栏卡片（账号 / 模型 / 能力 / 诊断）。

## 运行前提

- Node `^22.19.0 || >=24.0.0`
- 宿主围栏：`dsh-*` peer 为 `>=0.1.7-rc.1 <0.3.0-0`，cordis `>=4.0.1-rc.1 <5.0.0`。**宿主超出围栏时插件会被静默跳过**，安装后先确认宿主版本（`dsh --version`）。
- 一个可用的上游账号（TRAE（trae.cn）免费额度）。

## 功能清单（对齐 workbuddy-connect）

已实现：

- 浏览器授权登录（弹窗被拦截时给可复制的链接 + 重新打开）
- 多账号池：勾选参与自动选号；限流/失败自动换号；上移/下调优先级；改名；删除
- 每日签到：一键领取池内账号（结果按单位分组汇总，token 与积分不混加）
- 余额读数：账号表逐账号余额 + 输入框胶囊（双座位可选：模型选择器旁 / 统计行）
- 胶囊面板：逐账号明细、点击切换当前账号（排到选号首位）、手动刷新、5 分钟自动轮询
- 设置界面：分区开关保留账号和模型设置；支持脱敏备份预览、按选中账号合并/导出、只读诊断、宽屏侧栏和防裁切积分浮层。
- 模型工作台：刷新保留草稿，统一保存启用状态、图片输入、上下文预算与推理设置；支持失效模型恢复。授权连接可用时，测试和测速串行执行，可停止，可能消耗额度；未配置连接时禁用。
- 账号测试（真发一次请求）与限流标记重测
- 凭据续期（可续期渠道）、有效期展示
- 供应商总开关（关闭 = 撤下全部模型 + 停用全部账号）
- 备份导出 / 导入（明文 JSON，浏览器侧自行加密保管）
- 能力栏：胶囊开关/位置/读数口径（自动/套餐/积分）、可选侧边栏整页面板（默认关）
- 诊断栏：只读事实表 + 最近账号错误原文 + 一键复制
- 双语文案（zh / en）

单供应商 `trae`。

未实现（上游没有对应接口，如实标注）：

- 实时目录：设置页如实标注已有缓存或内置清单；Qoder 两区使用各自内置清单。未接入适用于这些 IDE 渠道的授权实时接口。
- 模型名**倍率标注**（x0.79 之类）：上游目录无倍率字段
- 生图 / 生视频工具、繁忙度探针、排队位次、活动徽标：WorkBuddy 上游专属能力
- 自动签到：与 workbuddy 一致**刻意不做**（后端存在但默认关闭、不暴露）
- CLI 诊断命令（status/doctor/logout）：v1.0 未实现

## 渠道特别说明

- **仅国内版**：上游 channel-pack 只实现了 trae.cn 端点，TRAE 国际版（trae.ai）不在本包能力内，README 不承诺。
- TRAE 模型的多模态/推理档位由上游 display_config 自动判定。

## 风险提示

- 本插件走的是各 IDE 的**免费额度通道**，非官方对外开放 API。上游随时可能改协议、加风控或收紧条款；账号存在被限制的可能，**请勿用于重要生产用途**。
- 凭据保存在 DSH 凭据库（`.credentials.yaml`）与插件状态目录（`$DSH_HOME/connect-trae/`），导出备份为**明文**，请自行妥善保管。
- 三个 connect 插件（zcode / qoder / trae）端点、状态目录、服务名完全隔离，可同时安装互不干扰。

## 上游致谢

- channel-pack（Jet / iJetLi，MIT）：渠道登录、适配器、账号池、签到、积分、RPC 的完整实现来源
- dsh-our-free-model（Ebony-Vinyl，MIT）：客户端 RPC 桥形态
- dsh-connect-workbuddy（LaoDing，MIT）：客户端注册契约与四栏卡片交互语义

完整许可与说明见 LICENSE 与 THIRD_PARTY_NOTICES.md。
