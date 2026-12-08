/**
 * 岗位地图统计视图数据（聚合统计，口径与 data/jobs.ts 一致）。
 * 由 ~/.claude/skills/boss-crawler/assets/jobsmap/city_stats.py 生成，勿手改——改口径后重跑脚本。
 *
 * - 城市轴 STAT_CITIES = 16 城；每格统计 = 该平台该城市命中该阶段岗位的样本
 * - p10/p25/p50/p75/p90 = 薪资中点分布百分位（K/月）；range = [低值 P10, 高值 P90]
 * - bossTags = BOSS 技能标签词频（已清洗非技术噪音标签），每阶段 Top20
 * - 样本不足的城市不在 cities 数组里（UI 按 n<20 显示「待扩充」占位）
 * - BOSS 样本落在 10 城之外的未计入分城市统计；51job 无技能标签字段
 */

export type CityStat = {
  /** 城市名 */
  city: string;
  /** 样本数 */
  n: number;
  /** 中点分布：P10 / P25 / P50 / P75 / P90（K/月） */
  p10: number;
  p25: number;
  p50: number;
  p75: number;
  p90: number;
  /** 薪资区间口径：[低值 P10, 高值 P90]（K/月） */
  range: [number, number];
};

export type BossTagStat = {
  tag: string;
  count: number;
};

export type StageStats = {
  /** 分平台分城市统计（仅含 n>0 的城市） */
  cities: {
    boss: CityStat[];
    job51: CityStat[];
  };
  /** BOSS 技能标签词频 Top20 */
  bossTags: BossTagStat[];
};

export const STAT_CITIES = ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '南京', '西安', '重庆', '长沙', '郑州', '天津', '东莞', '宁波', '青岛'] as const;

export const jobsStats: Record<string, StageStats> = {
  'fullstack': {
    cities: {
      boss: [
        {city: '北京', n: 77, p10: 12, p25: 16, p50: 18, p75: 24, p90: 30, range: [11, 40]},
        {city: '上海', n: 122, p10: 12, p25: 15, p50: 20, p75: 27, p90: 32, range: [11, 40]},
        {city: '广州', n: 24, p10: 10, p25: 12, p50: 16, p75: 22, p90: 27, range: [8, 34]},
        {city: '深圳', n: 60, p10: 12, p25: 13, p50: 18, p75: 22, p90: 30, range: [10, 36]},
        {city: '杭州', n: 67, p10: 12, p25: 14, p50: 18, p75: 22, p90: 30, range: [10, 40]},
        {city: '成都', n: 96, p10: 10, p25: 12, p50: 15, p75: 20, p90: 26, range: [8, 30]},
        {city: '武汉', n: 66, p10: 10, p25: 10, p50: 14, p75: 18, p90: 21, range: [8, 26]},
        {city: '南京', n: 51, p10: 10, p25: 12, p50: 14, p75: 18, p90: 25, range: [8, 30]},
        {city: '西安', n: 41, p10: 9, p25: 10, p50: 12, p75: 15, p90: 18, range: [8, 20]},
        {city: '重庆', n: 31, p10: 6, p25: 8, p50: 10, p75: 14, p90: 19, range: [6, 23]},
        {city: '长沙', n: 51, p10: 8, p25: 9, p50: 10, p75: 12, p90: 18, range: [6, 22]},
        {city: '郑州', n: 64, p10: 8, p25: 10, p50: 12, p75: 14, p90: 19, range: [6, 23]},
        {city: '天津', n: 57, p10: 8, p25: 10, p50: 12, p75: 16, p90: 21, range: [7, 25]},
        {city: '东莞', n: 50, p10: 8, p25: 12, p50: 13, p75: 16, p90: 21, range: [6, 26]},
        {city: '宁波', n: 43, p10: 8, p25: 10, p50: 12, p75: 16, p90: 22, range: [6, 30]},
        {city: '青岛', n: 47, p10: 9, p25: 10, p50: 12, p75: 15, p90: 18, range: [7, 23]},
      ],
      job51: [
        {city: '北京', n: 24, p10: 11, p25: 14, p50: 16, p75: 30, p90: 38, range: [8, 47]},
        {city: '上海', n: 44, p10: 13, p25: 15, p50: 19, p75: 24, p90: 30, range: [10, 39]},
        {city: '广州', n: 27, p10: 10, p25: 12, p50: 15, p75: 17, p90: 27, range: [8, 36]},
        {city: '深圳', n: 31, p10: 10, p25: 14, p50: 16, p75: 20, p90: 26, range: [8, 35]},
        {city: '杭州', n: 27, p10: 11, p25: 15, p50: 18, p75: 20, p90: 27, range: [10, 33]},
        {city: '成都', n: 32, p10: 8, p25: 10, p50: 14, p75: 20, p90: 22, range: [6, 30]},
        {city: '武汉', n: 29, p10: 10, p25: 12, p50: 15, p75: 18, p90: 21, range: [9, 25]},
        {city: '南京', n: 24, p10: 11, p25: 12, p50: 14, p75: 19, p90: 22, range: [8, 28]},
        {city: '西安', n: 10, p10: 12, p25: 13, p50: 15, p75: 16, p90: 18, range: [10, 21]},
        {city: '重庆', n: 15, p10: 7, p25: 12, p50: 16, p75: 21, p90: 23, range: [5, 30]},
        {city: '长沙', n: 7, p10: 12, p25: 12, p50: 12, p75: 18, p90: 22, range: [9, 25]},
        {city: '郑州', n: 5, p10: 10, p25: 10, p50: 10, p75: 13, p90: 28, range: [7, 36]},
        {city: '天津', n: 6, p10: 15, p25: 18, p50: 24, p75: 27, p90: 36, range: [10, 45]},
        {city: '东莞', n: 13, p10: 12, p25: 15, p50: 18, p75: 22, p90: 27, range: [10, 30]},
        {city: '宁波', n: 7, p10: 10, p25: 11, p50: 12, p75: 16, p90: 18, range: [7, 22]},
        {city: '青岛', n: 4, p10: 11, p25: 12, p50: 12, p75: 13, p90: 13, range: [10, 15]},
      ],
    },
    bossTags: [
      {tag: 'Spring', count: 318},
      {tag: 'Java', count: 277},
      {tag: 'MySQL', count: 191},
      {tag: 'Vue', count: 171},
      {tag: 'Python', count: 157},
      {tag: 'JavaScript', count: 141},
      {tag: 'Redis', count: 138},
      {tag: 'MongoDB', count: 99},
      {tag: 'React', count: 81},
      {tag: 'HTML', count: 67},
      {tag: 'TypeScript', count: 62},
      {tag: 'SpringCloud', count: 52},
      {tag: 'CSS', count: 51},
      {tag: 'AI', count: 50},
      {tag: 'MyBatis', count: 49},
      {tag: 'Node.js', count: 48},
      {tag: 'Golang', count: 39},
      {tag: 'Docker', count: 37},
      {tag: 'C++', count: 35},
      {tag: '全栈侧重前端', count: 35},
    ],
  },
  'devops': {
    cities: {
      boss: [
        {city: '北京', n: 52, p10: 10, p25: 12, p50: 16, p75: 22, p90: 37, range: [8, 45]},
        {city: '上海', n: 200, p10: 10, p25: 14, p50: 20, p75: 30, p90: 45, range: [9, 55]},
        {city: '广州', n: 58, p10: 10, p25: 12, p50: 16, p75: 21, p90: 28, range: [8, 35]},
        {city: '深圳', n: 56, p10: 10, p25: 12, p50: 21, p75: 28, p90: 44, range: [8, 58]},
        {city: '杭州', n: 88, p10: 8, p25: 10, p50: 12, p75: 20, p90: 36, range: [7, 43]},
        {city: '成都', n: 99, p10: 6, p25: 10, p50: 12, p75: 20, p90: 28, range: [5, 36]},
        {city: '武汉', n: 87, p10: 6, p25: 8, p50: 10, p75: 18, p90: 21, range: [5, 26]},
        {city: '南京', n: 53, p10: 7, p25: 10, p50: 12, p75: 22, p90: 30, range: [6, 35]},
        {city: '西安', n: 60, p10: 7, p25: 10, p50: 12, p75: 19, p90: 22, range: [6, 30]},
        {city: '重庆', n: 50, p10: 4, p25: 6, p50: 8, p75: 18, p90: 22, range: [4, 29]},
        {city: '长沙', n: 35, p10: 6, p25: 8, p50: 10, p75: 14, p90: 19, range: [5, 22]},
        {city: '郑州', n: 30, p10: 5, p25: 6, p50: 8, p75: 11, p90: 25, range: [4, 30]},
        {city: '天津', n: 23, p10: 5, p25: 6, p50: 8, p75: 12, p90: 14, range: [4, 16]},
        {city: '东莞', n: 49, p10: 6, p25: 7, p50: 10, p75: 22, p90: 26, range: [5, 31]},
        {city: '宁波', n: 41, p10: 6, p25: 8, p50: 10, p75: 12, p90: 22, range: [4, 25]},
        {city: '青岛', n: 31, p10: 4, p25: 6, p50: 8, p75: 9, p90: 12, range: [4, 13]},
      ],
      job51: [
        {city: '北京', n: 46, p10: 9, p25: 11, p50: 15, p75: 20, p90: 30, range: [8, 34]},
        {city: '上海', n: 50, p10: 10, p25: 13, p50: 17, p75: 22, p90: 33, range: [8, 40]},
        {city: '广州', n: 28, p10: 10, p25: 11, p50: 14, p75: 17, p90: 20, range: [8, 23]},
        {city: '深圳', n: 57, p10: 8, p25: 9, p50: 12, p75: 19, p90: 32, range: [6, 40]},
        {city: '杭州', n: 37, p10: 7, p25: 9, p50: 12, p75: 15, p90: 23, range: [5, 27]},
        {city: '成都', n: 39, p10: 6, p25: 7, p50: 8, p75: 12, p90: 20, range: [5, 25]},
        {city: '武汉', n: 42, p10: 6, p25: 8, p50: 10, p75: 14, p90: 19, range: [6, 23]},
        {city: '南京', n: 41, p10: 6, p25: 9, p50: 12, p75: 16, p90: 20, range: [6, 25]},
        {city: '西安', n: 25, p10: 7, p25: 7, p50: 8, p75: 16, p90: 19, range: [5, 21]},
        {city: '重庆', n: 30, p10: 6, p25: 6, p50: 7, p75: 12, p90: 13, range: [5, 16]},
        {city: '长沙', n: 17, p10: 5, p25: 7, p50: 8, p75: 9, p90: 14, range: [4, 16]},
        {city: '郑州', n: 12, p10: 7, p25: 7, p50: 9, p75: 11, p90: 12, range: [5, 15]},
        {city: '天津', n: 20, p10: 8, p25: 8, p50: 10, p75: 19, p90: 23, range: [6, 28]},
        {city: '东莞', n: 20, p10: 7, p25: 10, p50: 12, p75: 13, p90: 15, range: [7, 17]},
        {city: '宁波', n: 24, p10: 6, p25: 6, p50: 10, p75: 11, p90: 14, range: [5, 16]},
        {city: '青岛', n: 14, p10: 8, p25: 8, p50: 9, p75: 13, p90: 18, range: [6, 18]},
      ],
    },
    bossTags: [
      {tag: 'Python', count: 178},
      {tag: 'Shell', count: 163},
      {tag: 'DevOps', count: 112},
      {tag: 'Kubernetes', count: 111},
      {tag: 'Docker', count: 103},
      {tag: 'Java', count: 100},
      {tag: 'MySQL', count: 82},
      {tag: 'Golang', count: 57},
      {tag: 'SRE', count: 53},
      {tag: 'Oracle', count: 53},
      {tag: 'Redis', count: 48},
      {tag: 'Nginx', count: 42},
      {tag: 'Linux', count: 30},
      {tag: '桌面运维', count: 30},
      {tag: 'CI/CD', count: 23},
      {tag: 'Elasticsearch', count: 22},
      {tag: 'Ansible', count: 19},
      {tag: 'Salt', count: 18},
      {tag: 'Puppet', count: 18},
      {tag: 'Prometheus', count: 15},
    ],
  },
  'ai-coding': {
    cities: {
      boss: [
        {city: '北京', n: 16, p10: 21, p25: 29, p50: 45, p75: 48, p90: 95, range: [18, 110]},
        {city: '上海', n: 32, p10: 20, p25: 26, p50: 38, p75: 51, p90: 74, range: [15, 88]},
        {city: '广州', n: 11, p10: 12, p25: 16, p50: 25, p75: 42, p90: 55, range: [10, 70]},
        {city: '深圳', n: 13, p10: 13, p25: 25, p50: 30, p75: 65, p90: 93, range: [10, 108]},
        {city: '杭州', n: 19, p10: 19, p25: 22, p50: 38, p75: 50, p90: 60, range: [15, 73]},
        {city: '成都', n: 15, p10: 11, p25: 16, p50: 22, p75: 26, p90: 30, range: [9, 40]},
        {city: '武汉', n: 15, p10: 8, p25: 9, p50: 12, p75: 20, p90: 34, range: [6, 42]},
        {city: '南京', n: 8, p10: 12, p25: 24, p50: 34, p75: 39, p90: 60, range: [9, 75]},
        {city: '西安', n: 8, p10: 12, p25: 13, p50: 22, p75: 28, p90: 30, range: [11, 36]},
        {city: '重庆', n: 1, p10: 20, p25: 20, p50: 20, p75: 20, p90: 20, range: [15, 25]},
        {city: '长沙', n: 6, p10: 19, p25: 20, p50: 22, p75: 36, p90: 68, range: [14, 80]},
        {city: '郑州', n: 1, p10: 22, p25: 22, p50: 22, p75: 22, p90: 22, range: [15, 30]},
        {city: '天津', n: 1, p10: 30, p25: 30, p50: 30, p75: 30, p90: 30, range: [20, 40]},
        {city: '东莞', n: 2, p10: 10, p25: 10, p50: 10, p75: 10, p90: 10, range: [7, 13]},
        {city: '宁波', n: 1, p10: 16, p25: 16, p50: 16, p75: 16, p90: 16, range: [15, 16]},
        {city: '青岛', n: 2, p10: 10, p25: 13, p50: 18, p75: 23, p90: 26, range: [8, 28]},
      ],
      job51: [
        {city: '北京', n: 5, p10: 28, p25: 30, p50: 35, p75: 38, p90: 39, range: [19, 48]},
        {city: '上海', n: 7, p10: 10, p25: 13, p50: 18, p75: 22, p90: 24, range: [8, 32]},
        {city: '广州', n: 2, p10: 13, p25: 13, p50: 14, p75: 14, p90: 15, range: [10, 18]},
        {city: '深圳', n: 1, p10: 40, p25: 40, p50: 40, p75: 40, p90: 40, range: [35, 45]},
        {city: '武汉', n: 2, p10: 12, p25: 12, p50: 12, p75: 12, p90: 12, range: [8, 17]},
        {city: '南京', n: 1, p10: 10, p25: 10, p50: 10, p75: 10, p90: 10, range: [8, 12]},
        {city: '长沙', n: 1, p10: 15, p25: 15, p50: 15, p75: 15, p90: 15, range: [12, 18]},
        {city: '东莞', n: 1, p10: 33, p25: 33, p50: 33, p75: 33, p90: 33, range: [23, 43]},
      ],
    },
    bossTags: [
      {tag: 'Python', count: 36},
      {tag: 'Java', count: 29},
      {tag: 'AI', count: 27},
      {tag: 'MySQL', count: 26},
      {tag: 'CI/CD', count: 16},
      {tag: 'C++', count: 14},
      {tag: 'Spring', count: 14},
      {tag: 'Golang', count: 12},
      {tag: 'Redis', count: 10},
      {tag: 'SpringCloud', count: 10},
      {tag: 'Docker', count: 8},
      {tag: 'DevOps', count: 8},
      {tag: 'coding', count: 6},
      {tag: 'C', count: 6},
      {tag: 'Kubernetes', count: 5},
      {tag: 'Django', count: 5},
      {tag: 'Shell', count: 4},
      {tag: 'Agent', count: 4},
      {tag: 'ai', count: 4},
      {tag: 'AI产品', count: 4},
    ],
  },
  'backend': {
    cities: {
      boss: [
        {city: '北京', n: 106, p10: 12, p25: 15, p50: 17, p75: 22, p90: 25, range: [11, 30]},
        {city: '上海', n: 305, p10: 12, p25: 14, p50: 16, p75: 20, p90: 28, range: [10, 35]},
        {city: '广州', n: 92, p10: 10, p25: 12, p50: 16, p75: 20, p90: 22, range: [9, 28]},
        {city: '深圳', n: 111, p10: 12, p25: 14, p50: 16, p75: 21, p90: 30, range: [10, 35]},
        {city: '杭州', n: 83, p10: 12, p25: 14, p50: 16, p75: 22, p90: 25, range: [10, 30]},
        {city: '成都', n: 183, p10: 10, p25: 12, p50: 14, p75: 18, p90: 22, range: [8, 30]},
        {city: '武汉', n: 76, p10: 10, p25: 10, p50: 12, p75: 16, p90: 22, range: [8, 30]},
        {city: '南京', n: 106, p10: 10, p25: 12, p50: 16, p75: 21, p90: 29, range: [8, 35]},
        {city: '西安', n: 80, p10: 10, p25: 12, p50: 14, p75: 19, p90: 22, range: [9, 30]},
        {city: '重庆', n: 90, p10: 7, p25: 9, p50: 11, p75: 15, p90: 18, range: [6, 24]},
        {city: '长沙', n: 97, p10: 8, p25: 10, p50: 12, p75: 18, p90: 22, range: [6, 30]},
        {city: '郑州', n: 63, p10: 6, p25: 10, p50: 12, p75: 18, p90: 25, range: [5, 30]},
        {city: '天津', n: 64, p10: 8, p25: 9, p50: 12, p75: 15, p90: 22, range: [6, 25]},
        {city: '东莞', n: 116, p10: 9, p25: 10, p50: 16, p75: 21, p90: 22, range: [7, 30]},
        {city: '宁波', n: 55, p10: 10, p25: 11, p50: 14, p75: 18, p90: 22, range: [8, 27]},
        {city: '青岛', n: 76, p10: 8, p25: 11, p50: 12, p75: 17, p90: 20, range: [8, 25]},
      ],
      job51: [
        {city: '北京', n: 58, p10: 12, p25: 14, p50: 16, p75: 26, p90: 36, range: [9, 45]},
        {city: '上海', n: 62, p10: 14, p25: 15, p50: 16, p75: 19, p90: 27, range: [10, 33]},
        {city: '广州', n: 50, p10: 11, p25: 13, p50: 15, p75: 19, p90: 23, range: [10, 26]},
        {city: '深圳', n: 72, p10: 12, p25: 15, p50: 16, p75: 19, p90: 22, range: [10, 25]},
        {city: '杭州', n: 50, p10: 11, p25: 12, p50: 15, p75: 18, p90: 34, range: [10, 40]},
        {city: '成都', n: 70, p10: 8, p25: 12, p50: 15, p75: 20, p90: 25, range: [6, 32]},
        {city: '武汉', n: 57, p10: 10, p25: 12, p50: 12, p75: 15, p90: 18, range: [8, 20]},
        {city: '南京', n: 57, p10: 10, p25: 12, p50: 15, p75: 16, p90: 22, range: [8, 29]},
        {city: '西安', n: 49, p10: 10, p25: 12, p50: 14, p75: 16, p90: 17, range: [8, 21]},
        {city: '重庆', n: 28, p10: 7, p25: 9, p50: 10, p75: 14, p90: 19, range: [6, 24]},
        {city: '长沙', n: 23, p10: 5, p25: 10, p50: 14, p75: 18, p90: 21, range: [4, 25]},
        {city: '郑州', n: 17, p10: 7, p25: 8, p50: 16, p75: 26, p90: 33, range: [5, 44]},
        {city: '天津', n: 25, p10: 11, p25: 14, p50: 19, p75: 23, p90: 39, range: [9, 46]},
        {city: '东莞', n: 24, p10: 10, p25: 12, p50: 14, p75: 18, p90: 22, range: [8, 28]},
        {city: '宁波', n: 26, p10: 12, p25: 12, p50: 14, p75: 16, p90: 17, range: [8, 22]},
        {city: '青岛', n: 10, p10: 8, p25: 8, p50: 9, p75: 12, p90: 15, range: [5, 18]},
      ],
    },
    bossTags: [
      {tag: 'Java', count: 1337},
      {tag: 'MySQL', count: 1127},
      {tag: 'Spring', count: 970},
      {tag: 'SpringCloud', count: 749},
      {tag: 'Redis', count: 574},
      {tag: 'MyBatis', count: 342},
      {tag: 'Python', count: 309},
      {tag: 'Oracle', count: 273},
      {tag: 'Kafka', count: 173},
      {tag: 'Docker', count: 148},
      {tag: 'C++', count: 122},
      {tag: 'MongoDB', count: 121},
      {tag: 'PostgreSQL', count: 119},
      {tag: 'SQL', count: 116},
      {tag: 'Golang', count: 111},
      {tag: 'JVM', count: 93},
      {tag: 'C', count: 89},
      {tag: 'AI', count: 86},
      {tag: 'Nginx', count: 76},
      {tag: 'Elasticsearch', count: 57},
    ],
  },
  'agents': {
    cities: {
      boss: [
        {city: '北京', n: 143, p10: 12, p25: 14, p50: 16, p75: 22, p90: 29, range: [10, 35]},
        {city: '上海', n: 332, p10: 13, p25: 16, p50: 20, p75: 30, p90: 38, range: [11, 50]},
        {city: '广州', n: 78, p10: 10, p25: 12, p50: 16, p75: 21, p90: 30, range: [8, 35]},
        {city: '深圳', n: 57, p10: 10, p25: 12, p50: 16, p75: 22, p90: 27, range: [8, 35]},
        {city: '杭州', n: 91, p10: 10, p25: 13, p50: 18, p75: 22, p90: 30, range: [9, 40]},
        {city: '成都', n: 195, p10: 8, p25: 10, p50: 14, p75: 20, p90: 25, range: [6, 30]},
        {city: '武汉', n: 89, p10: 7, p25: 10, p50: 12, p75: 16, p90: 22, range: [6, 30]},
        {city: '南京', n: 86, p10: 10, p25: 12, p50: 18, p75: 25, p90: 30, range: [8, 40]},
        {city: '西安', n: 96, p10: 8, p25: 10, p50: 14, p75: 20, p90: 24, range: [6, 30]},
        {city: '重庆', n: 87, p10: 6, p25: 8, p50: 12, p75: 16, p90: 24, range: [5, 30]},
        {city: '长沙', n: 78, p10: 8, p25: 9, p50: 12, p75: 17, p90: 27, range: [6, 33]},
        {city: '郑州', n: 97, p10: 8, p25: 9, p50: 12, p75: 18, p90: 24, range: [6, 30]},
        {city: '天津', n: 81, p10: 6, p25: 8, p50: 12, p75: 18, p90: 25, range: [5, 30]},
        {city: '东莞', n: 64, p10: 8, p25: 10, p50: 18, p75: 23, p90: 29, range: [5, 39]},
        {city: '宁波', n: 65, p10: 8, p25: 10, p50: 15, p75: 18, p90: 29, range: [7, 33]},
        {city: '青岛', n: 71, p10: 6, p25: 8, p50: 11, p75: 16, p90: 22, range: [4, 30]},
      ],
      job51: [
        {city: '北京', n: 85, p10: 11, p25: 15, p50: 22, p75: 35, p90: 42, range: [8, 50]},
        {city: '上海', n: 122, p10: 12, p25: 16, p50: 21, p75: 30, p90: 38, range: [10, 50]},
        {city: '广州', n: 70, p10: 8, p25: 11, p50: 15, p75: 20, p90: 29, range: [7, 32]},
        {city: '深圳', n: 103, p10: 12, p25: 15, p50: 20, p75: 26, p90: 40, range: [9, 45]},
        {city: '杭州', n: 79, p10: 12, p25: 15, p50: 22, p75: 30, p90: 46, range: [10, 60]},
        {city: '成都', n: 82, p10: 9, p25: 11, p50: 13, p75: 18, p90: 25, range: [7, 30]},
        {city: '武汉', n: 75, p10: 6, p25: 8, p50: 14, p75: 20, p90: 25, range: [5, 30]},
        {city: '南京', n: 70, p10: 10, p25: 15, p50: 19, p75: 27, p90: 32, range: [8, 40]},
        {city: '西安', n: 65, p10: 7, p25: 9, p50: 12, p75: 18, p90: 30, range: [6, 40]},
        {city: '重庆', n: 65, p10: 4, p25: 9, p50: 14, p75: 22, p90: 31, range: [4, 38]},
        {city: '长沙', n: 41, p10: 5, p25: 8, p50: 15, p75: 20, p90: 30, range: [4, 40]},
        {city: '郑州', n: 24, p10: 6, p25: 12, p50: 19, p75: 30, p90: 34, range: [5, 40]},
        {city: '天津', n: 30, p10: 15, p25: 22, p50: 30, p75: 39, p90: 45, range: [12, 60]},
        {city: '东莞', n: 47, p10: 11, p25: 12, p50: 17, p75: 22, p90: 26, range: [8, 30]},
        {city: '宁波', n: 45, p10: 9, p25: 12, p50: 15, p75: 20, p90: 29, range: [7, 32]},
        {city: '青岛', n: 24, p10: 6, p25: 11, p50: 15, p75: 21, p90: 31, range: [5, 41]},
      ],
    },
    bossTags: [
      {tag: 'Python', count: 879},
      {tag: 'MySQL', count: 491},
      {tag: 'Java', count: 263},
      {tag: 'Django', count: 259},
      {tag: 'Redis', count: 222},
      {tag: 'Flask', count: 172},
      {tag: 'Docker', count: 158},
      {tag: 'PyTorch', count: 122},
      {tag: 'C++', count: 119},
      {tag: 'PostgreSQL', count: 106},
      {tag: 'AI', count: 106},
      {tag: 'MongoDB', count: 99},
      {tag: 'Golang', count: 95},
      {tag: 'Agent', count: 92},
      {tag: '大模型', count: 92},
      {tag: 'Pandas', count: 89},
      {tag: 'Oracle', count: 71},
      {tag: '爬虫经验', count: 69},
      {tag: 'Numpy', count: 69},
      {tag: 'C', count: 62},
    ],
  },
};
