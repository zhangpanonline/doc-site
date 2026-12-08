/** 单个招聘平台的分口径统计 */
export type PlatformStat = {
  platform: 'boss' | 'job51' | 'liepin';
  /** 展示名 */
  label: string;
  sampleSize: number;
  salaryRange: [number, number];
  salaryMedian: number;
  updatedAt: string;
};

export type UnitJobs = {
  emoji: string;
  title: string;
  /** 学习路线阶段序号（递进关系，本阶段要求默认包含之前所有阶段） */
  stage: number;
  /** 学完该单元可应聘的岗位方向 */
  positions: string[];
  /** 本单元新增的岗位技能要求（此前单元的技能默认已掌握） */
  skills: string[];
  /** 常见薪资区间（K/月）——各平台合并口径 */
  salaryRange: [number, number];
  /** 薪资中位数（K/月）——各平台合并口径 */
  salaryMedian: number;
  /** 样本岗位数（0 = 示例数据，待补采） */
  sampleSize: number;
  updatedAt: string;
  /** 按招聘平台分口径的统计（未采集的平台不在列表） */
  platforms: PlatformStat[];
};

/**
 * 岗位地图数据（聚合统计，按学习路线递进）
 * 数据来源：各招聘平台公开岗位信息的聚合统计，不含公司信息与岗位原文。
 * - BOSS 直聘：逐城轮换口径（11 组岗位关键词 × 50 城；2026-09-28 起 50 批 = 每批 1 城防封控，已完成批次 1-18，含北上广深/新一线及南京/长沙/郑州/天津/东莞/宁波/青岛等）
 * - 前程无忧：10 城口径（北上广深杭蓉汉宁西渝，12 组岗位关键词），2026-09-28 全量扩采
 * - 猎聘：免登录 SPA 搜索口径（11 组岗位关键词，与 BOSS 批次同城对齐；卡片无发布时间，行业/规模按 cube_rules 归并）
 * 已过滤已失效/代招/实习及非本路线岗位（硬件、销售、现场运维、培训、数据标注等）。
 * 薪资区间为样本 P10–P90，中位数为各岗位薪资中点值的中位数。
 * platforms 为按招聘平台分口径的统计；顶层 salaryRange/salaryMedian/sampleSize 为各平台合并口径。
 * ai-coding 阶段仅采「研发效能/AI 辅助开发」类工程岗（职位名须含工程信号），前程无忧侧样本较少（20 份）。
 * 递进规则：第 N 阶段岗位要求 = 本阶段新增技能 + 第 1..N-1 阶段全部技能。
 * 分城市薪资与技能标签词频统计见 data/jobsStats.ts（由 boss-crawler 归档目录 city_stats.py 生成，勿手改）。
 *
 * 【状态·勿删】2026-10-30 起 /jobs 收成单页面工具后，前端页面不再渲染本文件的「阶段 × 岗位方向 × 技能」
 * 视角（原 JobBoard / JobsTiles / JobStageStats 组件已删除），页面统计改用 data/jobsInsights.ts。
 * 但采集链照常运行、本文件照常回填——它是岗位数据的基础沉淀，后续功能可能重新消费。
 * 数值来源：agg_jobs.py（读 post_data/ 全量 CSV 聚合），按批次采集后回填，勿手改数值。
 */
export const jobs: Record<string, UnitJobs> = {
  agents: {
    emoji: '🤖',
    title: 'Agents 应用开发能力',
    stage: 1,
    positions: ['Python 开发工程师', 'AI Agent 开发工程师', '大模型应用开发工程师'],
    skills: ['Python', 'PostgreSQL', 'LangChain', 'FastAPI', 'asyncio'],
    salaryRange: [8, 55],
    salaryMedian: 20,
    sampleSize: 4747,
    updatedAt: '2026-12-08',
    platforms: [
      {
        platform: 'boss',
        label: 'BOSS 直聘',
        sampleSize: 1833,
        salaryRange: [6, 40],
        salaryMedian: 16,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'job51',
        label: '前程无忧',
        sampleSize: 1097,
        salaryRange: [7, 43],
        salaryMedian: 18,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'liepin',
        label: '猎聘',
        sampleSize: 1817,
        salaryRange: [10, 70],
        salaryMedian: 28,
        updatedAt: '2026-12-08',
      },
    ],
  },
  backend: {
    emoji: '⚙️',
    title: '后端开发能力',
    stage: 2,
    positions: ['Java 开发工程师', '后端开发工程师', '微服务架构师'],
    skills: ['Java', 'Spring Boot', 'Spring Cloud', 'Redis'],
    salaryRange: [8, 40],
    salaryMedian: 16,
    sampleSize: 4050,
    updatedAt: '2026-12-08',
    platforms: [
      {
        platform: 'boss',
        label: 'BOSS 直聘',
        sampleSize: 1841,
        salaryRange: [8, 30],
        salaryMedian: 14,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'job51',
        label: '前程无忧',
        sampleSize: 715,
        salaryRange: [8, 30],
        salaryMedian: 15,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'liepin',
        label: '猎聘',
        sampleSize: 1494,
        salaryRange: [10, 50],
        salaryMedian: 22,
        updatedAt: '2026-12-08',
      },
    ],
  },
  devops: {
    emoji: '☁️',
    title: '运维和云计算能力',
    stage: 3,
    positions: ['运维工程师', 'SRE 工程师', '云平台工程师'],
    skills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD'],
    salaryRange: [6, 45],
    salaryMedian: 14,
    sampleSize: 2594,
    updatedAt: '2026-12-08',
    platforms: [
      {
        platform: 'boss',
        label: 'BOSS 直聘',
        sampleSize: 1074,
        salaryRange: [5, 40],
        salaryMedian: 12,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'job51',
        label: '前程无忧',
        sampleSize: 531,
        salaryRange: [5, 28],
        salaryMedian: 11,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'liepin',
        label: '猎聘',
        sampleSize: 989,
        salaryRange: [7, 55],
        salaryMedian: 20,
        updatedAt: '2026-12-08',
      },
    ],
  },
  'ai-coding': {
    emoji: '✨',
    title: '高效 AI 编程能力',
    stage: 4,
    positions: ['AI 辅助开发工程师', '研发效能工程师'],
    skills: ['Claude Code', '提示工程', 'AI 工作流'],
    salaryRange: [10, 90],
    salaryMedian: 30,
    sampleSize: 319,
    updatedAt: '2026-12-08',
    platforms: [
      {
        platform: 'boss',
        label: 'BOSS 直聘',
        sampleSize: 155,
        salaryRange: [9, 78],
        salaryMedian: 30,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'job51',
        label: '前程无忧',
        sampleSize: 22,
        salaryRange: [8, 45],
        salaryMedian: 22,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'liepin',
        label: '猎聘',
        sampleSize: 142,
        salaryRange: [15, 95],
        salaryMedian: 36,
        updatedAt: '2026-12-08',
      },
    ],
  },
  fullstack: {
    emoji: '🏗️',
    title: '企业级全栈项目',
    stage: 5,
    positions: ['全栈工程师', '技术负责人'],
    skills: ['前后端全栈', '架构设计', '项目管理'],
    salaryRange: [8, 40],
    salaryMedian: 18,
    sampleSize: 2082,
    updatedAt: '2026-12-08',
    platforms: [
      {
        platform: 'boss',
        label: 'BOSS 直聘',
        sampleSize: 1014,
        salaryRange: [8, 30],
        salaryMedian: 14,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'job51',
        label: '前程无忧',
        sampleSize: 326,
        salaryRange: [8, 30],
        salaryMedian: 16,
        updatedAt: '2026-12-08',
      },
      {
        platform: 'liepin',
        label: '猎聘',
        sampleSize: 742,
        salaryRange: [10, 50],
        salaryMedian: 22,
        updatedAt: '2026-12-08',
      },
    ],
  },
};
