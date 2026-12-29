import { onBeforeUnmount, shallowRef } from 'vue'

export function useClipboard() {
  const toastMessage = shallowRef('')
  let timer: ReturnType<typeof setTimeout> | undefined

  function notify(message: string) {
    toastMessage.value = message
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      toastMessage.value = ''
    }, 2600)
  }

  async function copyText(text: string, successMessage = '已复制，可直接粘贴使用') {
    if (!text.trim()) return
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
      } else {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
      }
      notify(successMessage)
    } catch {
      notify('复制未成功，请手动选中文字复制')
    }
  }

  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer)
  })

  return { toastMessage, copyText }
}
