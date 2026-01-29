//将接收的对象数据转为请求url接口参数
export function useQueryToString(query = {}) {
  let q = ''
  for (const key in query) {
    if (q == '') {
      q = `?${key}=${query[key]}`
    } else {
      q += `&${key}=${query[key]}`
    }
  }
  return q
}

//回车事件
export function useEnterEvent(event) {
  let handleEnterEvent = (e) => {
    if (e.key === 'Enter') {
      event()
      e.preventDefault()
    }
  }
  onBeforeMount(() => {
    document.addEventListener('keydown', handleEnterEvent)
  })

  //移除事件
  onUnmounted(() => {
    document.removeEventListener('keydown', handleEnterEvent)
  })
}

//时间状态判断
export function useTimeStatus(start, end) {
  start = new Date(start).getTime()
  end = new Date(end).getTime()
  const now = Date.now()

  let status = ''
  if (start < now && now < end) {
    status = 'ing'
  } else if (start >= now) {
    status = 'pending'
  } else {
    status = 'end'
  }

  return status
}

// 格式化时间
// console.log(formatDate(date, 'yyyy-MM-dd')); // 输出: 2023-06-19
// console.log(formatDate(date, 'yyyy/MM/dd HH:mm:ss')); // 输出: 2023/06/19 14:45:30
// console.log(formatDate(date, 'MM-dd-yyyy')); // 输出: 06-19-2023

export function formatDate(date, format) {
  date = new Date(date)
  const map = {
    yyyy: date.getFullYear(),
    MM: ('0' + (date.getMonth() + 1)).slice(-2),
    dd: ('0' + date.getDate()).slice(-2),
    HH: ('0' + date.getHours()).slice(-2),
    mm: ('0' + date.getMinutes()).slice(-2),
    ss: ('0' + date.getSeconds()).slice(-2),
  }

  return format.replace(/yyyy|MM|dd|HH|mm|ss/g, (matched) => map[matched])
}

// 开发环境拼接字符串
export function useDevStr(str) {
  return process.env.NODE_ENV === 'development' ? str + '_inner' : str
}

// head插入js 和 css
export const useInsertHeadContent = (cont, type) => {
  // const insertHeadContent = (css, js) => {
  // 插入 CSS 样式
  // if (type == 'css') {
  //   const style = document.createElement('style')
  //   // style.type = 'text/css';
  //   style.appendChild(document.createTextNode(cont))
  //   document.head.appendChild(style)
  // }

  // // 插入 JS 脚本
  // if (type == 'js') {
  //   const script = document.createElement('script')
  //   script.type = 'text/javascript'
  //   script.appendChild(document.createTextNode(cont))
  //   document.head.appendChild(script)
  // }

  const headContent = {}

  if (type == 'css') {
    headContent.style = [{ children: cont }]
  }

  if (type == 'js') {
    headContent.script = [{ children: cont, type: 'text/javascript' }]
  }

  useHead(headContent)
  // };

  // return { insertHeadContent };
}
