import poster00 from '../assets/course/carousel/poster-00.webp'
import poster01 from '../assets/course/carousel/poster-01.webp'
import poster02 from '../assets/course/carousel/poster-02.webp'
import poster03 from '../assets/course/carousel/poster-03.webp'
import poster04 from '../assets/course/carousel/poster-04.webp'
import poster05 from '../assets/course/carousel/poster-05.webp'
import interface01 from '../assets/course/interfaces/interface-01.webp'
import interface02 from '../assets/course/interfaces/interface-02.webp'
import interface03 from '../assets/course/interfaces/interface-03.webp'
import interface04 from '../assets/course/interfaces/interface-04.webp'
import interface05 from '../assets/course/interfaces/interface-05.webp'
import interfaceAgent from '../assets/course/interfaces/interface-agent.webp'
import interfaceSkills from '../assets/course/interfaces/interface-skills.webp'

export interface CoursePoster {
  id: string
  tag: string
  title: string
  image: string
}

export interface WorkspaceInterface {
  id: string
  tag: string
  title: string
  image: string
}

/** 来自「五台课程宣传包.zip · 课程轮播」 */
export const COURSE_POSTERS: CoursePoster[] = [
  { id: 'overview', tag: '课程总览', title: '老板的 5 款工作台', image: poster00 },
  { id: 'yunxu', tag: '老板个人', title: '云序 · 老板个人 AI 工作台', image: poster01 },
  { id: 'yehang', tag: '一人公司', title: '夜航 · 一人公司工作台', image: poster02 },
  { id: 'shiye', tag: '自媒体矩阵', title: '拾野 · 自媒体矩阵工作台', image: poster03 },
  { id: 'zhuheng', tag: '工厂 AI 项目', title: '铸衡 · 工厂 AI 项目工作台', image: poster04 },
  { id: 'qichuan', tag: '小团队协作', title: '栖川 · 小团队协作工作台', image: poster05 },
]

/** 来自「五台课程宣传包.zip · 完整界面」+ Agent / Skill 界面 */
export const WORKSPACE_INTERFACES: WorkspaceInterface[] = [
  { id: 'yunxu', tag: '老板个人', title: '云序 · 老板个人 AI 工作台', image: interface01 },
  { id: 'yehang', tag: '一人公司', title: '夜航 · 一人公司工作台', image: interface02 },
  { id: 'shiye', tag: '自媒体矩阵', title: '拾野 · 自媒体矩阵工作台', image: interface03 },
  { id: 'zhuheng', tag: '工厂 AI 项目', title: '铸衡 · 工厂 AI 项目工作台', image: interface04 },
  { id: 'qichuan', tag: '小团队协作', title: '栖川 · 小团队协作工作台', image: interface05 },
  { id: 'agent-market', tag: 'Agent 界面', title: 'Agent 技能市场 · SkillHub', image: interfaceAgent },
  { id: 'skill-market', tag: 'Skill 界面', title: 'Skill 插件市场 · 技能中心', image: interfaceSkills },
]
