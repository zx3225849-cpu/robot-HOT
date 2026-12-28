# 机器人行业定制：信源、样本与运行

本版面向 ROS2 学习、低成本机械臂真机操作与机器人产品机会观察。工作站名为“机器人行业情报站”，站名、公开分类 key 和对外说明在正式发布前由站主确认。采集引擎和数据库结构未修改。

## 首批信源

| 信源 | 入口 | 性质与限制 |
| --- | --- | --- |
| Open Robotics | [官方博客](https://www.openrobotics.org/blog?format=rss) | 官方 RSS；ROS 正式发布为一手信息，活动消息需降权 |
| ROS 社区 | [Discourse 最新帖](https://discourse.openrobotics.org/latest.rss) | 社区投稿为 T2，作者本人可是一手发布者，但不能把所有帖视作官方 |
| LeRobot | [GitHub Releases](https://github.com/huggingface/lerobot/releases.atom) | 官方代码版本；需检查正式发布和预发布区别 |
| Navigation2 | [GitHub Releases](https://github.com/ros-navigation/navigation2/releases.atom) | ROS2 导航项目发布；常规修补低权重 |
| SO-ARM100/101 | [GitHub Releases](https://github.com/TheRobotStudio/SO-ARM100/releases.atom) | 开源机械臂项目版本；预发布需按阶段标注 |
| Hugging Face / NVIDIA | [HF 博客](https://huggingface.co/blog/feed.xml)、[NVIDIA 博客](https://blogs.nvidia.com/feed/) | 官方宽领域订阅，机器人无关文章由预筛拦截 |
| 宇树 Unitree | [新闻列表](https://www.unitree.com/news/) | 官方网站包含“Media Coverage”转载，统一按 T2 处理；网页 CSS 解析 11 条，演示与会面需降权 |
| 智元 AGIBOT | [新闻列表](https://www.agibot.com/news/newsroom) | 中国机器人厂商的一手声明；网页 CSS 列表解析已用公开 HTML 实测，但其部署数字仍是厂商自述 |

上述地址于 2026-12-09 检查过 HTTP 响应；尚未验证生产服务器能否稳定访问。其他厂商与中文官方渠道待列表规则和日期经预览核验后接入。所有信源均只展示摘要和原文链接。首次种子导入不会覆盖已存在的信源，也不会删除原先的 AI 信源；若已有数据库，需在后台“信源”逐个暂停旧源，并预览新源。

## 公开报道作为初步校准样本

这是人工预期的方向和需要核实的字段，**不是模型实测分数或金标门槛**。分数门槛仍沿用原配置，正式运行模型前要由站主标注更多正负例，再用 `scripts/eval-selection.ts` 评测。

| 公开材料 | 初判 | 核对重点 |
| --- | --- | --- |
| [LeRobot v0.7.0 正式发布](https://huggingface.co/blog/lerobot/lerobot-release-v070) | 技术进展，高优先 | 软件版本、正式可用入口、真机控制与数据流程；“几乎 300 TB”是平台自报量，不等于真机能力 |
| [Open Robotics 宣布 ROS 的 RHEL 一级支持](https://www.openrobotics.org/blog/2026/9/22/open-robotics-announces-red-hat-enterprise-linux-tier-1-support-for-ros) | 开发基础设施，中高优先 | 支持版本、平台和已生效范围；不要扩写成所有机器人完成适配 |
| [SO-101 开源机械臂项目](https://github.com/TheRobotStudio/SO-ARM100) | 可复现项目，高学习价值 | BOM、机械图纸、固件、组装、LeRobot 兼容性；仓库 README 是持续更新文档，不能将读取日期当发布日期 |
| [智元与爱仕达：100 台机器人、100 家门店](https://www.agibot.com/news/newsroom/post-124) | 商业落地候选，需谨慎 | 这是厂商对部署的声明；核对实际上店、任务、连续工作及人类协助，不据此断言 ROI |
| [智元便利店 24 小时试验](https://www.agibot.com/news/newsroom/post-134) | 真机试验候选 | 6 台、1,730 次任务是试验报道的主张；核对任务口径、自动化程度、重复性与后续付费部署 |
| [智元与澳门及横琴签约](https://agibot.com/news/newsroom/agibot-signs-agreements-with-macao-and-hengqin-a-au2n43) | 商业意向，降权 | 核心动作是签署协议；未来计划不得写成当地已部署 |
| [宇树新闻中心舞台展示](https://www.unitree.com/news/) | 宣传噪声样本 | 单次表演不证明可靠自主运行、生产工作量或客户付款 |

## 低成本本地启动

需要 Node.js ≥24.22.1；仅看配置和做静态验证不需 API 密钥、数据库或付费服务。

```bash
npm ci
npm run typecheck
npm run test:standalone
npm run build -w @aihot/web
```

要运行完整网站，按 [部署说明](deploy.md)配置本机 Docker、PostgreSQL、管理员口令和模型服务；`SITE_URL=http://localhost:3000`，先让 `COLLECT_ENABLED=false`、`MODEL_CALLS_ENABLED=false`，执行 `docker compose up -d --build` 后打开 `http://localhost:3000`。在后台试抓确认标题、时间、链接和正文，控制预算后才启用自动采集及模型调用；运行中模型调用可能产生费用。网站运行后再执行 `node scripts/smoke.ts --base http://localhost:3000`。正式发布前需核对条款、隐私、站名和线上信源状况。
