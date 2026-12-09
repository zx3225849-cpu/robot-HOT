// 类别 key 和主题 slug 会进入公开网址，上线后不随意改名。
export const CATEGORIES = [
  { key: "hardware", tagColor: "indigo", label: "本体与硬件", section: "机器人与硬件", guide: "机械臂、人形与移动机器人、灵巧手、传感器和执行器的实际发布；仅谈算法的方法归研究。" },
  { key: "software", tagColor: "turquoise", label: "ROS与开源", section: "软件与开源", guide: "ROS2、控制栈、仿真、工具链、可复现开源仓库；机器人整机发布归本体与硬件。" },
  { key: "research", tagColor: "violet", label: "具身研究", section: "研究与验证", guide: "操作策略、VLA、数据集、基准和实验报告；区分仿真与真机结果。" },
  { key: "deployment", tagColor: "green", label: "真实落地", section: "场景与落地", guide: "工厂、物流、商用或家庭部署、试点与运行复盘；签约或计划不算部署。" },
  { key: "industry", tagColor: "orange", label: "产业与创业", section: "产业与创业", guide: "融资、供应链、采购、渠道、商业模式、政策和安全事件；实际运行优先归真实落地。" },
  { key: "tutorial", tagColor: "teal", label: "动手实践", section: "动手与观察", guide: "可复用的 ROS2、机械臂搭建、控制、数据采集与实测教程。", commentary: true },
  { key: "opinion", tagColor: "purple", label: "观察评论", section: "动手与观察", guide: "有依据的行业判断、独立测评和观点；营销主张不等于验证结果。", commentary: true },
] as const satisfies ReadonlyArray<{ key: string; tagColor: string; label: string; section: string; guide: string; commentary?: true }>;
export const RELEASE: { category: string; tag: string; unit: string } | null = null;
export const PLAIN_TERMS: readonly string[] = ["ros", "ros2", "ros 2", "vla", "urdf", "rviz", "gazebo", "lidar", "slam"];
export const ITEM_TYPES = ["model_release", "product_launch", "tool_or_prompt", "research_paper", "industry_event", "opinion_analysis", "tutorial_explainer"] as const;
export const CATEGORY_TAGS = ["机器人发布", "软件开源", "论文/研究", "真实部署", "教程/实践", "独立评测", "行业动态", "政策/安全", "观点/趋势", "其他"] as const;
export const TOPIC_TAGS = ["具身智能", "机械臂", "人形机器人", "移动机器人", "灵巧手", "ROS2", "控制与规划", "仿真", "遥操作", "机器人数据", "VLA", "真机复现", "工厂落地", "商业服务", "开源硬件"] as const;
export const ENTITY_TAGS = ["Open Robotics", "Hugging Face", "NVIDIA", "宇树科技", "智元机器人", "Figure", "Boston Dynamics"] as const;
export const TAG_SYNONYMS: Readonly<Record<string, string>> = {
  "ROS 2": "ROS2", "ros2": "ROS2", "开源/仓库": "软件开源", "开源": "软件开源", "产品更新": "机器人发布",
  "模型发布": "论文/研究", "实地部署": "真实部署", "客户部署": "真实部署", "融资": "行业动态",
  "合作": "行业动态", "政策/监管": "政策/安全", "教程": "教程/实践", "评测/基准": "独立评测", "现象/趋势": "观点/趋势",
};
export const ENTITIES: Record<string, { name: string; displayTag: string | null; aliases: string[]; orgNames?: string[]; otherNames?: string[] }> = {
  "open-robotics": { name: "Open Robotics", displayTag: "Open Robotics", aliases: ["Open Robotics", "ROS", "OSRA"], orgNames: ["Open Robotics", "Open Source Robotics Foundation", "OSRA"] },
  "hugging-face": { name: "Hugging Face", displayTag: "Hugging Face", aliases: ["Hugging Face", "LeRobot"], orgNames: ["Hugging Face"] },
  nvidia: { name: "NVIDIA", displayTag: "NVIDIA", aliases: ["NVIDIA", "英伟达", "Isaac", "GR00T"] },
  unitree: { name: "宇树科技", displayTag: "宇树科技", aliases: ["宇树科技", "Unitree", "Unitree Robotics"] },
  agibot: { name: "智元机器人", displayTag: "智元机器人", aliases: ["智元机器人", "智元", "AGIBOT"] },
  figure: { name: "Figure", displayTag: "Figure", aliases: ["Figure AI", "Figure 02", "Figure 03"] },
  "boston-dynamics": { name: "Boston Dynamics", displayTag: "Boston Dynamics", aliases: ["Boston Dynamics", "Atlas", "波士顿动力"] },
};
export const IDENTITY_LEXICON: ReadonlyArray<{ id: string; name: string; patterns: RegExp[] }> = [
  { id: "open-robotics", name: "Open Robotics", patterns: [/open robotics|\bosra\b|open source robotics foundation/i] },
  { id: "hugging-face", name: "Hugging Face", patterns: [/hugging\s?face|lerobot/i] },
  { id: "nvidia", name: "NVIDIA", patterns: [/nvidia|英伟达/i] },
  { id: "unitree", name: "宇树科技", patterns: [/宇树|unitree/i] },
  { id: "agibot", name: "智元机器人", patterns: [/智元|agibot/i] },
  { id: "figure", name: "Figure", patterns: [/\bfigure\s?(?:ai|0[23])\b/i] },
  { id: "boston-dynamics", name: "Boston Dynamics", patterns: [/boston dynamics|波士顿动力/i] },
];
export const PUBLISHER_DOMAINS: ReadonlyArray<{ entityId: string; domains: readonly string[] }> = [
  { entityId: "open-robotics", domains: ["openrobotics.org"] }, { entityId: "hugging-face", domains: ["huggingface.co"] },
  { entityId: "nvidia", domains: ["nvidia.com"] }, { entityId: "unitree", domains: ["unitree.com"] },
  { entityId: "agibot", domains: ["agibot.com"] }, { entityId: "figure", domains: ["figure.ai"] },
  { entityId: "boston-dynamics", domains: ["bostondynamics.com"] },
];
export const IDENTITY_CONTEXT_ALIASES: ReadonlyArray<{ entityId: string; pattern: RegExp }> = [];
