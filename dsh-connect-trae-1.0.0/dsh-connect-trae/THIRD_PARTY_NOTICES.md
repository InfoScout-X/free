# Third-party notices

本插件为衍生作品，包含以下上游代码（均为 MIT）：

## channel-pack（宿主渠道实现的主要来源）
- 来源：dsh-our-free-model（Ebony-Vinyl）内 vendored 的 channel-pack，上游作者 Jet / iJetLi。
- 用到：zcode / qoder / qodercn / trae 的登录、适配器、账号池、签到、积分、模型开关、RPC 端点。
- 许可：MIT，Copyright (c) 2026 Jet。完整许可证文本见 LICENSE（第一版权行）。
- 本插件对其做了单渠道裁剪与插件身份隔离（端点/状态目录/服务名唯一化），未改动渠道协议逻辑。

## dsh-our-free-model（客户端 RPC 桥形态参考）
- 作者：Ebony-Vinyl，MIT。
- 用到：connection.rpc.call 信封与软探针降级模式（client/rpc.ts）。

## dsh-connect-workbuddy（客户端注册契约与页面布局参考）
- 作者：LaoDing（dmh2002），MIT。
- 用到：ModuleLoader 客户端包装、plugins.bundle.config / plugins.row.config 卡片座位、
  conversation.input.right / conversation.composer.dock 双座位胶囊、modelSelection 投影门控、
  pluginNavigation.openBundle 设置页路由、四栏卡片交互语义（草稿+保存、账号池、签到、诊断）。
- 未复制其 WorkBuddy 专属上游逻辑（繁忙探针、生图/视频、倍率目录等）。

## undici（内联进宿主 bundle）
- MIT，Copyright (c) Matteo Collina and the undici contributors。
