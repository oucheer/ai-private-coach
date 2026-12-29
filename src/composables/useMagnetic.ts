/**
 * 全站按钮轻量磁吸效果（仅视觉，绝不绑定 click、不改变跳转与业务行为）。
 * 采用 document 级事件委托，避免给每个按钮挂监听器；位移写入 CSS 变量 --mag-x / --mag-y。
 */
export function initMagneticButtons(): () => void {
  const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)')
  const coarseMq = window.matchMedia('(pointer: coarse)')
  const strength = 0.16
  const maxOffset = 5

  let activeBtn: HTMLElement | null = null

  function reset(btn: HTMLElement | null) {
    if (!btn) return
    btn.style.setProperty('--mag-x', '0px')
    btn.style.setProperty('--mag-y', '0px')
  }

  function onPointerMove(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || reduceMq.matches || coarseMq.matches) {
      reset(activeBtn)
      activeBtn = null
      return
    }
    const target = e.target instanceof Element ? e.target.closest<HTMLElement>('.btn') : null
    if (target !== activeBtn) {
      reset(activeBtn)
      activeBtn = target
    }
    if (!target) return
    const rect = target.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    const dx = Math.max(-maxOffset, Math.min(maxOffset, relX * strength))
    const dy = Math.max(-maxOffset, Math.min(maxOffset, relY * strength * 1.2))
    target.style.setProperty('--mag-x', `${dx.toFixed(2)}px`)
    target.style.setProperty('--mag-y', `${dy.toFixed(2)}px`)
  }

  function onPointerLeaveWindow() {
    reset(activeBtn)
    activeBtn = null
  }

  document.addEventListener('pointermove', onPointerMove, { passive: true })
  document.addEventListener('pointerleave', onPointerLeaveWindow)

  return () => {
    document.removeEventListener('pointermove', onPointerMove)
    document.removeEventListener('pointerleave', onPointerLeaveWindow)
    reset(activeBtn)
  }
}
