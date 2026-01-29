function detectOverflow(el, binding) {
  const { value } = binding
  const lineHeight = parseFloat(window.getComputedStyle(el).lineHeight)
  const maxHeight = lineHeight * value

  if (el.scrollHeight > maxHeight) {
    el.classList.add('text-overflow')
  } else {
    el.classList.remove('text-overflow')
  }
}

export default defineNuxtPlugin((nuxtApp) => {
  // 超出多行文本添加类
  nuxtApp.vueApp.directive('detect-overflow', {
    mounted(el, binding) {
      detectOverflow(el, binding)
      window.addEventListener('resize', () => detectOverflow(el, binding))
    },
    updated(el, binding) {
      detectOverflow(el, binding)
    },
    unmounted(el) {
      window.removeEventListener('resize', () => detectOverflow(el))
    },
  })
  // 替换字符
  // 转义正则表达式中特殊字符的函数
  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }

  // 指令：以指定字符分割，并给第一部分添加span标签包裹
  nuxtApp.vueApp.directive('highlight', {
    mounted(el, binding) {
      const targetChar = binding.value.char
      const wrapperTag = binding.value.tag || 'span'
      const wrapperClass = binding.value.class || ''

      // 使用转义后的字符创建正则表达式
      const escapedChar = escapeRegExp(targetChar)
      const regex = new RegExp(escapedChar)

      // 以指定字符分割字符串
      let parts = el.innerHTML.split(regex)

      // 只对分割后的第一部分添加span标签包裹，并删除分割字符
      if (parts.length > 1) {
        // 创建包裹标签并设置其内容和class
        const wrapper = document.createElement(wrapperTag)
        wrapper.className = wrapperClass
        wrapper.innerHTML = parts[0]

        // 清空原始元素内容，并插入新内容
        el.innerHTML = ''
        el.appendChild(wrapper)
        el.appendChild(document.createTextNode(parts.slice(1).join(targetChar)))
      }
    },
  })
})
