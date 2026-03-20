export type DomainConfig = {
  label: string;
  keywords: string[];
  ivPool: string[];
  dvPool: string[];
  mediatorPool: string[];
  moderatorPool: string[];
  bannedCombos: string[];
};

export const domainRegistry: Record<string, DomainConfig> = {
  ai_algo_mgmt: {
    label: "数字化 / AI / 算法管理情境",
    keywords: ["算法管理", "数字化监督", "智能决策", "AI领导", "平台派单", "数字员工"],
    ivPool: ["算法透明性", "AI辅助决策强度", "数字监督强度", "智能反馈频率", "平台控制感"],
    dvPool: ["任务投入", "创新行为", "情绪耗竭", "知识分享", "员工建言"],
    mediatorPool: ["感知自主性", "角色压力", "程序公平感", "数字信任", "心理安全"],
    moderatorPool: ["组织支持感", "数字素养", "任务复杂性", "领导开放性"],
    bannedCombos: ["算法透明性->算法信任->算法接受"]
  },
  org_support_stress: {
    label: "组织支持与工作压力",
    keywords: ["组织支持", "工作压力", "压力感知", "情绪耗竭", "资源保存", "心理负荷"],
    ivPool: ["组织支持感", "主管支持", "资源可得性", "工作控制感", "情感支持"],
    dvPool: ["工作满意度", "离职意向", "创新行为", "敬业度", "建言行为"],
    mediatorPool: ["情绪耗竭", "心理资本", "工作投入", "压力感知", "组织认同"],
    moderatorPool: ["韧性", "工作自主性", "角色模糊", "团队氛围"],
    bannedCombos: ["组织支持感->组织认同->工作满意度"]
  },
  innovation_voice: {
    label: "创新行为 / 知识分享 / 建言",
    keywords: ["创新行为", "知识分享", "员工建言", "主动性", "创造力", "探索性学习"],
    ivPool: ["授权型领导", "反馈寻求", "学习导向", "数字协作质量", "发展型人力资源实践"],
    dvPool: ["创新行为", "知识分享", "促进性建言", "抑制性建言", "创造力"],
    mediatorPool: ["心理安全", "内在动机", "知识自我效能", "组织认同", "工作投入"],
    moderatorPool: ["团队反思氛围", "绩效压力", "关系冲突", "任务互依性"],
    bannedCombos: ["授权型领导->心理安全->创新行为"]
  }
};

export const strongSupportDomains = Object.keys(domainRegistry);
