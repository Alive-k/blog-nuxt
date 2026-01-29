<template>
  <UiBreadcrumb style="background: #f9f9f9" :noBorder="true" />
  <section>
    <div class="glossary-box">
      <div class="container">
        <h1 class="glossary-title">{{ data.text?.title.value }}</h1>
        <p class="glossary-sub">
          {{ data.text?.subTitle.value }}
        </p>
        <div class="glossary-cont">
          <div class="glossary-left">
            <ul class="glossary-b">
              <li
                class="glossary-b-li"
                :id="item.title"
                v-for="(item, index) in articleList"
                :key="index"
              >
                <h3 class="glossary-l">{{ item.title }}</h3>
                <ul class="glossary-s">
                  <li
                    class="glossary-s-li"
                    v-for="(sitem, sindex) in item.list"
                    :key="sindex"
                  >
                    <nuxt-link :to="sitem[useDevStr('article_uri')]">
                      <h3 class="glossary-s-title">
                        {{ sitem.title }}
                      </h3>
                    </nuxt-link>
                    <p class="glossary-s-p">
                      {{ sitem.simple_description }}
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="glossary-right">
            <div class="glossary-search">
              <n-input-group class="search-input">
                <n-button
                  :bordered="false"
                  :disabled="!keyword"
                  @click="handleSearch"
                >
                  <n-icon>
                    <Search />
                  </n-icon>
                </n-button>
                <n-input
                  :bordered="false"
                  v-model:value="keyword"
                  :placeholder="text.searchText?.value"
                  @keyup="handleEnterEvent"
                />
              </n-input-group>
            </div>
            <div class="glossary-icon-tap">
              <n-icon class="glossary-icon" :class="{ ['is-open']: show }">
                <CaretDownSharp @click="show = !show" />
              </n-icon>
            </div>
            <n-collapse-transition :show="show">
              <ul class="point-list" ref="scrollContainer">
                <li
                  v-for="(item, index) in data.article_list_dict"
                  :key="index"
                  ref="scrollItems"
                >
                  <a
                    :href="`#${item}`"
                    :class="{ active: item == activeSection }"
                    @click.prevent="scrollTo(index)"
                    >{{ item }}</a
                  >
                </li>
              </ul>
            </n-collapse-transition>
          </div>
        </div>
      </div>
    </div>
  </section>
  <Subscribe />
</template>
<script setup>
import { CaretDownSharp, Search } from '@vicons/ionicons5'
let keyword = ref('')
let show = ref(true)
const scrollContainer = ref(null)
const scrollItems = ref([])
const activeSection = ref('')
const articleList = ref([])
const data = ref({})
const text = ref({})
const transformedData = (data) => {
  return Object.keys(data).map((key) => ({
    title: key,
    list: data[key],
  }))
}
// 获取数据
const getData = async () => {
  const res = await useGlossaryApi({
    page_info: {
      page_size: 3000,
      page_index: 1,
    },
    keyword: keyword.value,
  })
  console.log(res)
  data.value = res.data
  text.value = res.data.text
  articleList.value = transformedData(data.value.ArticleList)
  activeSection.value = articleList.value.length
    ? articleList.value[0].title
    : 0
}
getData()
const scrollTo = (index) => {
  let id = articleList.value[index].title
  const num = window.innerWidth < 991 ? 240 : 90
  const target = document.getElementById(id)
  const offsetPosition = target.offsetTop - num
  activeSection.value = id
  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth',
  })
  if (window.innerWidth < 991) {
    scrollToItem(index)
  }
}

let handleSearch = () => {
  if (keyword.value) getData()
}

let handleEnterEvent = (e) => {
  if (e.key === 'Enter' && keyword.value) {
    handleSearch()
  }
}

// 节流函数
const throttle = (func, delay) => {
  let lastCall = 0
  return function (...args) {
    const now = new Date().getTime()
    if (now - lastCall >= delay) {
      lastCall = now
      func(...args)
    }
  }
}

const scrollToItem = (index) => {
  if (scrollContainer.value && scrollItems.value.length) {
    const thirdItem = scrollItems.value[index]
    scrollContainer.value.scrollTo({
      left: thirdItem.offsetLeft - scrollContainer.value.offsetLeft,
      behavior: 'smooth',
    })
  }
}

const observeSectionsWithScrollOptimized = () => {
  const checkSections = () => {
    articleList.value.forEach((section, index) => {
      const element = document.getElementById(section.title)
      if (element) {
        const rect = element.getBoundingClientRect()
        const threshold = 0.6
        const inViewport =
          (rect.top >= 0 && rect.top <= window.innerHeight * (1 - threshold)) ||
          (rect.bottom >= window.innerHeight * threshold &&
            rect.bottom <= window.innerHeight)
        if (inViewport) {
          activeSection.value = section.title
          if (window.innerWidth < 991) {
            scrollToItem(index)
          }
        }
      }
    })
  }

  // 使用节流函数，每200ms检查一次
  const throttledCheckSections = throttle(checkSections, 200)

  // 初次检查
  checkSections()

  // 滚动事件监听器
  window.addEventListener('scroll', throttledCheckSections)

  // 可选：窗口调整大小监听器
  window.addEventListener('resize', throttledCheckSections)
}

onMounted(() => {
  // 使用
  observeSectionsWithScrollOptimized()
})
</script>
<style lang="scss" scoped>
.glossary-box {
  padding: 60px 0 80px 0;
  .glossary-title {
    font-size: 55px;
    color: #000;
    line-height: 1;
    text-align: center;
  }
  .glossary-sub {
    font-size: 16px;
    color: #848484;
    line-height: 1.2;
    margin-top: 30px;
    text-align: center;
  }
  .glossary-cont {
    margin-top: 70px;
    display: flex;
    align-items: flex-start;
    gap: 75px;
    .glossary-left {
      flex: 1;
      .glossary-b-li {
        border-bottom: 1px solid #bfb6ab;
        margin-bottom: 48px;
        padding-bottom: 50px;
        &:last-child {
          border: 0;
          padding-bottom: 0;
          margin-bottom: 0;
        }
      }
      .glossary-l {
        font-size: 50px;
        color: #000;
        line-height: 1;
      }
      .glossary-s-li {
        padding-top: 50px;
        .glossary-s-title {
          font-size: 30px;
          color: #000;
          line-height: 1;
        }
        .glossary-s-p {
          font-size: 18px;
          color: #848484;
          line-height: 1.4;
          margin-top: 30px;
        }
      }
    }
  }
  .glossary-right {
    width: 425px;
    background: #fbfaf4;
    border-radius: 10px;
    padding: 40px 35px;
    position: sticky;
    top: 90px;
    .glossary-search {
      margin-bottom: 25px;
      .search-input {
        height: 55px;
        border-radius: 55px;
        overflow: hidden;
        background: #fff;
        display: flex;
        align-items: center;
        :deep(.n-button.n-button--disabled) {
          --n-opacity-disabled: 1 !important;
        }

        :deep(.n-button .n-button__content) {
          font-size: 20px;
          color: #000;
        }
        :deep(.n-input .n-input-wrapper) {
          padding-left: 0;
        }
      }
    }
    .glossary-icon-tap {
      text-align: center;
    }
    .glossary-icon {
      width: 25px;
      height: 25px;
      font-size: 25px;
      cursor: pointer;
      &.is-open {
        transform: scale(-1, -1);
      }
    }
    .point-list {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      li {
        width: 50px;
        height: 50px;
        a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          font-size: 16px;
          color: #848484;
          border: 1px solid #c5bdb3;
          transition: all 0.4s ease;
          &.active {
            background: #fff;
            color: #000;
            border-color: #fff;
          }
        }
      }
    }
  }
}

@media (max-width: 991px) {
  .glossary-box {
    padding: 50px 0;
    .glossary-title {
      font-size: 28px;
    }
    .glossary-sub {
      font-size: 14px;
      margin-top: 15px;
    }
    .glossary-cont {
      margin-top: 40px;
      gap: 30px;
      flex-direction: column-reverse;
      .glossary-left {
        .glossary-b-li {
          margin-bottom: 30px;
          padding-bottom: 30px;
        }
        .glossary-l {
          font-size: 28px;
          color: #000;
          line-height: 1;
        }
        .glossary-s-li {
          padding-top: 20px;
          .glossary-s-title {
            font-size: 22px;
            color: #000;
            line-height: 1;
          }
          .glossary-s-p {
            font-size: 14px;
            color: #848484;
            line-height: 1.4;
            margin-top: 10px;
          }
        }
      }
    }
    .glossary-right {
      width: 100%;
      padding: 15px;
      top: 110px;
      border-radius: 0 0 10px 10px;
      .glossary-search {
        margin-bottom: 15px;
        .search-input {
          height: 35px;
          border-radius: 35px;
          :deep(.n-button .n-button__content) {
            font-size: 16px;
            color: #000;
          }
        }
      }
      .glossary-icon-tap {
        display: none;
      }
      .point-list {
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        gap: 10px;
        li {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
        }
      }
    }
  }
}
</style>
