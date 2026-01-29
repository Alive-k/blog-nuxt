export const useCounter2 = () => {
  return useState('ss', () => 1)
}

export const useCounter3 = () => {
  return useState('ss1', () => 12)
}

// 是否打开二级菜单栏
export const openMenu = () => {
  return useState('menu', () => false)
}

export const useCommon = () => {
  return useState('common', () => {})
}

export const useCategoryId = () => {
  return useState('categoryId', () => null)
}
