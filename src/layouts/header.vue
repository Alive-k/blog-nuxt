<template>
  <header
    class="navbar"
    :class="{ ['is-relative']: isAtTop, 'is-open': isOpen || mOpen }"
    :style="`--s-menu-left: ${leftNum}`"
    ref="observeElement"
    @click="closeMenu"
  >
    <div class="container">
      <div class="logo">
        <nuxt-link to="/">
          <img
            :src="Logo?.icon_image"
            class="logo-img"
            :alt="Logo.title"
            v-if="Logo"
          />
        </nuxt-link>
      </div>
      <nav class="nav-cont">
        <n-icon class="menu-close-icon" @click.stop="closeMenu">
          <CloseOutline />
        </n-icon>
        <ui-menu>
          <ui-menu-item
            v-for="(item, index) in menus"
            ref="submenus"
            :key="index"
            :active="isMenuItemActive(item)"
            @click.stop="openMenuList($event, index)"
            :class="{ 'show-menu': item.showMenu }"
          >
            <nuxt-link :to="item[useDevStr('uri')]" class="a">
              {{ item.title }}
              <n-icon v-if="item.children?.length">
                <ChevronDown />
              </n-icon>
            </nuxt-link>
            <div class="s-menu" v-if="item.children?.length">
              <ui-menu>
                <ui-menu-item
                  v-for="(sitem, sindex) in item.children"
                  :key="sindex"
                  :active="isMenuItemActive(sitem)"
                  @click.stop="openMenuList($event, index, true)"
                >
                  <nuxt-link :to="sitem[useDevStr('uri')]" class="a">
                    {{ sitem.title }}
                  </nuxt-link>
                </ui-menu-item>
              </ui-menu>
            </div>
          </ui-menu-item>
        </ui-menu>
      </nav>
      <div class="head-right">
        <UiSearch />
        <n-dropdown :options="userOptions" @select="handleSelect" v-if="false">
          <n-avatar round size="small" src="" />
        </n-dropdown>
      </div>
      <n-icon class="menu-icon" @click.stop="mOpen = true">
        <MenuOutline />
      </n-icon>
    </div>
  </header>
</template>
<script setup>
import { ChevronDown, MenuOutline, CloseOutline } from '@vicons/ionicons5'
// 通用数据
const common = useCommon()
// console.log(common.value)
const { Logo, Menu } = common.value.text
//是否打开二级菜单
const isOpen = openMenu()
const mOpen = ref(false) //移动端菜单开关
const route = useRoute()
const menus = ref([
  {
    name: 'learn',
    path: '/learn',
    match: [
      {
        name: 'paper-page',
      },
    ],
    children: [
      {
        name: '拼团',
        path: '',
        match: [
          {
            name: 'list-type-page',
            params: {
              type: 'group',
            },
          },
        ],
      },
      {
        name: '拼团',
        path: '',
        match: [
          {
            name: 'list-type-page',
            params: {
              type: 'group',
            },
          },
        ],
      },
      {
        name: '拼团',
        path: '',
        match: [
          {
            name: 'list-type-page',
            params: {
              type: 'group',
            },
          },
        ],
      },
      {
        name: '拼团',
        path: '',
        match: [
          {
            name: 'list-type-page',
            params: {
              type: 'group',
            },
          },
        ],
      },
      {
        name: '拼团',
        path: '',
        match: [
          {
            name: 'list-type-page',
            params: {
              type: 'group',
            },
          },
        ],
      },
    ],
  },
  {
    name: 'Topics',
    path: '/topics',
    match: [
      {
        name: 'list-type-page',
        params: {
          type: 'flashsale',
        },
      },
    ],
  },
  {
    name: 'hair removal',
    path: '',
    match: [
      {
        name: 'list-type-page',
        params: {
          type: 'group',
        },
      },
    ],
    children: [
      {
        name: 'Result',
        path: '/hair-removal/result',
        match: [
          {
            name: 'list-type-page',
            params: {
              type: 'group',
            },
          },
        ],
      },
    ],
  },

  {
    name: 'Ulike',
    path: '',
    match: [
      {
        name: 'list-type-page',
        params: {
          type: 'live',
        },
      },
    ],
    children: [
      {
        name: 'About Us',
        path: '/ulike/about-us',
        match: [
          {
            name: 'list-type-page',
            params: {
              type: 'group',
            },
          },
        ],
      },
    ],
  },
  {
    name: 'glossary',
    path: '/glossary',
    match: [
      {
        name: 'list-type-page',
        params: {
          type: 'column',
        },
      },
    ],
  },
  {
    name: 'authors',
    path: '/authors',
    match: [
      {
        name: 'list-type-page',
        params: {
          type: 'book',
        },
      },
    ],
  },
])

menus.value = JSON.parse(Menu.value)

// 展开收起二级菜单
let openIndex = ref(-1)
const openMenuList = (event, index, isSon = false) => {
  let list = menus.value
  if (isSon) {
    mOpen.value = false
    isOpen.value = false
    list[index].showMenu = false
    openIndex.value = -1
    return
  }
  handleMouseEnter(event)
  if (list[index].children?.length) {
    if (openIndex.value !== index && openIndex.value != -1) {
      list[openIndex.value].showMenu = false
      isOpen.value = false
      mOpen.value = false
    }
    isOpen.value = !isOpen.value
    list[index].showMenu = isOpen.value
    openIndex.value = index
  } else if (index != openIndex.value && openIndex.value != -1) {
    isOpen.value = false
    mOpen.value = false
    list[openIndex.value].showMenu = false
    openIndex.value = -1
  } else {
    mOpen.value = false
  }
}

// 关闭菜单栏

const closeMenu = () => {
  isOpen.value = false
  mOpen.value = false
  if (openIndex.value == -1) return
  menus.value[openIndex.value].showMenu = false
  openIndex.value = -1
}

let leftNum = ref('0px')
const submenus = ref([])
const handleMouseEnter = (event) => {
  // if (isOpen.value) return
  const submenu = event.target
  const rect = submenu.getBoundingClientRect()
  leftNum.value = rect.left.toFixed(2) + 'px'
}
function handleOpen(path) {
  navigateTo(path)
}
const isMenuItemActive = (item) => {
  if (item.match) {
    let i = item.match.findIndex((o) => {
      let res = true
      if (o.params && typeof o.params === 'object') {
        res =
          Object.keys(o.params).findIndex(
            (k) => route.params[k] == o.params[k]
          ) != -1
      }
      return o.name == route.name && res
    })
    return i != -1
  }
  return route.path == item.path
}

const userOptions = [
  {
    label: 'User',
    key: 'center',
  },
  {
    label: 'Logout',
    key: 'logout',
  },
]

const handleSelect = (k) => {
  switch (k) {
    case 'logout':
      const { dialog } = createDiscreteApi(['dialog'])
      dialog.warning({
        content: '是否要退出登录？',
        positiveText: '退出',
        negativeText: '取消',
        onPositiveClick: async () => {
          await useLogout()
        },
      })
      break
    case 'center':
      navigateTo({
        path: '/user/history/1',
      })
      break
  }
}

let goHome = () => {
  navigateTo({
    path: '/',
  })
}

const observeElement = ref(null)
const isAtTop = ref(false)

const handleScroll = () => {
  if (observeElement.value) {
    const rect = observeElement.value.getBoundingClientRect()
    isAtTop.value = rect.top > 0
  }
}

onMounted(() => {
  submenus.value = submenus.value.map((submenu) => submenu)
  window.addEventListener('scroll', handleScroll)
  handleScroll() // 初始化时也检查一次
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
<style scoped lang="scss">
.navbar {
  z-index: 1000;
  position: sticky;
  width: 100%;
  padding: 23px 0;
  left: 0;
  top: 0;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
  &.is-relative {
    position: relative;
  }
  &::after {
    position: absolute;
    content: '';
    display: block;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: -1;
    backdrop-filter: blur(16px);
    background: rgba(255, 255, 255, 0.5);
    -webkit-backdrop-filter: blur(16px);
  }
  &::before {
    position: fixed;
    content: '';
    width: 100%;
    height: 100%;
    z-index: -1;
    backdrop-filter: blur(4px);
    background: rgba(0, 0, 0, 0.4);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.4s cubic-bezier(0.645, 0.045, 0.355, 1);
  }
  &.is-open {
    &::after {
      opacity: 0;
    }
    &::before {
      opacity: 1;
      pointer-events: all;
    }
    box-shadow: none;
  }
  .container {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    max-width: none;
  }
  .logo {
    width: 120px;
    margin-top: 4px;
    display: flex;
    align-items: center;
    position: relative;
    z-index: 2;
    .logo-img {
      width: 100%;
    }
  }
  .nav-cont {
    position: relative;
    // z-index: 1;
  }
  .head-right {
    display: flex;
    align-items: center;
    gap: 30px;
    position: relative;
    z-index: 2;
    .n-avatar {
      flex-shrink: 0;
    }
  }
  .menu-icon,
  .menu-close-icon {
    display: none;
    font-size: 28px;
    cursor: pointer;
  }
}

@media (max-width: 991px) {
  .navbar {
    padding: 15px 0;
    &::before {
      z-index: 9;
      top: 0;
      height: 100vh;
    }
    .container {
      align-items: center;
    }

    .logo {
      width: 80px;
      margin-top: 0;
    }
    .nav-cont {
      position: fixed;
      // display: none;
      padding: 24px;
      width: 330px;
      background: #fff;
      top: 0;
      left: 0;
      height: 100vh;
      z-index: 99;
      pointer-events: none;
      transform: translateX(-100%);
      transition: all 0.4s ease;
    }
    &.is-open {
      .nav-cont {
        pointer-events: all;
        transform: translateX(0);
      }
    }
    .menu-icon,
    .menu-close-icon {
      display: block;
    }
    .head-right {
      position: absolute;
      top: 100%;
      width: 100%;
      left: 0;
      backdrop-filter: blur(16px);
      background: rgba(255, 255, 255, 0.5);
      -webkit-backdrop-filter: blur(16px);
      padding: 10px 24px;
      margin-top: -0.4px;
      :deep(.n-input) {
        width: 100%;
      }
    }
  }
}
</style>
