import type { FaqItem, NavLink } from '../types'

export const BRAND = {
  title: '企业家专属 AI 私人教练',
  shortTitle: '专属 AI 私教',
  enTitle: 'Executive AI Private Coach',
  courseName: '2027专属AI私教课',
  priceStandard: 12800,
  priceFounder: 9800,
  founderLimit: 5,
  serviceDays: 30,
  followDays: 90,
}

export const HOME_NAV: NavLink[] = [
  { label: '品牌主题', href: '#top' },
  { label: '痛点共鸣', href: '#questions' },
  { label: '问题解决', href: '#ai-team' },
  { label: '应用场景', href: '#scenarios' },
  { label: '怎么实现', href: '#method' },
  { label: '价格方案', href: '#pricing' },
]

export const SUBPAGE_NAV: NavLink[] = [
  { label: '品牌主题', href: 'index.html#top' },
  { label: '痛点共鸣', href: 'index.html#questions' },
  { label: '问题解决', href: 'index.html#ai-team' },
  { label: '应用场景', href: 'index.html#scenarios' },
  { label: '怎么实现', href: 'index.html#method' },
  { label: '价格方案', href: 'index.html#pricing' },
]

export const FAQS: FaqItem[] = [
  {
    question: '我完全不懂技术、没用过 AI，能跟上吗？',
    answer: '可以。课程无需提前学习编程，也无需自行研究大量工具。Step 1 的 60–120 分钟深度需求访谈会先了解您的基础，再确定学习比重；上门教学采用「教练示范—您亲手操作—当场纠偏—换料重做」的方式推进',
  },
  {
    question: '1 个月的时间怎么安排 4 次上门和 2 次线上辅导？',
    answer: '先完成深度需求访谈并确定专属方案，再按「AI 认知与个人工具配置 → 真实工作场景实操 → 专属 AI 助手搭建 → AI 工作台完善与独立应用」推进 4 次上门（每次 120 分钟）。2 次线上专项辅导（每次 60 分钟）穿插在实际使用过程中，期末完成工作台完善与学习成果复盘。具体日期在启动时共同确认',
  },
  {
    question: '上门在哪里进行？差旅费怎么算？',
    answer: '通常安排在您方便的办公场所。目前覆盖城市、服务半径与差旅承担方式为【待确认】，会在付款前的服务确认单中写明',
  },
  {
    question: '个人 AI 助手搭好后，后续要持续付费吗？',
    answer: '课程会基于您的需求搭建专属 AI 助手及配套知识资料，并教会您独立使用与维护。第三方平台账号或订阅费用由谁承担为【待确认】，配置前会向您说明',
  },
  {
    question: '「企业 AI 应用初步建议」包含开发系统吗？',
    answer: '不包含。它是内部应用场景识别与优先级建议；软件定制、接口开发、全员培训与长期代运营均不在本课程默认服务内',
  },
  {
    question: '90 天陪跑服务的范围与响应速度怎么定？',
    answer: '陪跑期自服务启动日起算 90 天（含前 30 天集中服务期），覆盖已学内容及操作答疑、专属 AI 助手使用指导、已有工作流使用建议以及重要 AI 技术与案例分享。具体服务时段、首次响应时限和答疑渠道为【待确认】，以书面约定为准',
  },
  {
    question: '能保证给企业带来营收增长吗？',
    answer: '不做这种保证。经营结果受市场与执行多重因素影响。我们交付的是方法、场景、专属 AI 助手、AI 工作台与您的独立使用能力，并通过学习成果复盘客观检查掌握程度',
  },
  {
    question: '公司资料保密与退改怎么处理？',
    answer: '材料建议脱敏使用，未经授权不公开您的企业与案例。保密协议、改期通知时限、退费规则、合同与发票主体均为【待确认】，在付款前书面确认',
  },
]
