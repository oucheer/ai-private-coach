import { createApp, nextTick, type Component } from 'vue'
import ScrollMoreHint from './components/ScrollMoreHint.vue'
import SpaceBackdrop from './components/effects/SpaceBackdrop.vue'
import PageTransition from './components/transitions/PageTransition.vue'
import '@fontsource-variable/playfair-display/wght.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource-variable/noto-serif-sc/index.css'
import '@fontsource-variable/noto-sans-sc/index.css'
import './styles/fonts.css'
import './styles/main.css'
import './styles/materials.css'
import './styles/motion.css'
import { vReveal, vSpotlight } from './directives/motion'
import { initMagneticButtons } from './composables/useMagnetic'
import type { PageKey } from './types'

const pageLoaders: Record<PageKey, () => Promise<{ default: Component }>> = {
  home: () => import('./pages/HomePage.vue'),
  interview: () => import('./pages/InterviewPage.vue'),
  onsite: () => import('./pages/OnsitePage.vue'),
  online: () => import('./pages/OnlinePage.vue'),
  qa: () => import('./pages/QaPage.vue'),
  scenarios: () => import('./pages/ScenariosPage.vue'),
  scenario: () => import('./pages/ScenarioDetailPage.vue'),
  assistant: () => import('./pages/AssistantPage.vue'),
  deliverables: () => import('./pages/DeliverablesPage.vue'),
  interfaces: () => import('./pages/InterfacesPage.vue'),
  'course-carousel': () => import('./pages/CourseCarouselPage.vue'),
  faq: () => import('./pages/FaqPage.vue'),
}

async function bootstrap() {
  const raw = document.body.dataset.page as PageKey | undefined
  const key: PageKey = raw && Object.prototype.hasOwnProperty.call(pageLoaders, raw) ? raw : 'home'
  const { default: PageComponent } = await pageLoaders[key]()
  const app = createApp(PageComponent)
  app.directive('reveal', vReveal)
  app.directive('spotlight', vSpotlight)
  app.mount('#app')

  // 全局挂载「下方还有内容」向下箭头提示（所有页面共用）
  const hintHost = document.createElement('div')
  hintHost.id = 'scroll-more-hint-root'
  document.body.appendChild(hintHost)
  createApp(ScrollMoreHint).mount(hintHost)

  // 全站统一深空星尘背景与 MPA 安全的页面内部进入过渡（纯装饰 aria-hidden，不含任何业务内容）
  const backdropHost = document.createElement('div')
  backdropHost.id = 'space-backdrop-root'
  document.body.appendChild(backdropHost)
  createApp(SpaceBackdrop).mount(backdropHost)

  const transitionHost = document.createElement('div')
  transitionHost.id = 'page-transition-root'
  document.body.appendChild(transitionHost)
  createApp(PageTransition).mount(transitionHost)

  initMagneticButtons()

  await nextTick()

  // 动态挂载完成后补一次哈希锚点定位（跨页面跳转 index.html#xxx 时原生滚动会早于渲染执行）
  if (window.location.hash) {
    const id = decodeURIComponent(window.location.hash.slice(1))
    const target = document.getElementById(id)
    if (target) {
      const html = document.documentElement
      const prevBehavior = html.style.scrollBehavior
      html.style.scrollBehavior = 'auto'
      const headerOffset = 96
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo(0, top)
      requestAnimationFrame(() => {
        html.style.scrollBehavior = prevBehavior
      })
    }
  }
}

bootstrap().catch((error) => {
  console.error('页面初始化失败：', error)
})

// 打印 / 导出 PDF 时自动展开所有折叠面板，结束后恢复原状态
let printOpenStates: boolean[] = []
window.addEventListener('beforeprint', () => {
  const details = Array.from(document.querySelectorAll('details'))
  printOpenStates = details.map((d) => d.open)
  details.forEach((d) => {
    d.open = true
  })
})
window.addEventListener('afterprint', () => {
  const details = Array.from(document.querySelectorAll('details'))
  details.forEach((d, index) => {
    if (typeof printOpenStates[index] === 'boolean') d.open = printOpenStates[index]
  })
})
