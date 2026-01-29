<template>
  <InsideBanner
    :left="false"
    color="#fff"
    maxWidth="580px"
    :info="bannerInfo"
  />
  <UiBreadcrumb />
  <div class="list-f" v-if="info.category_info">
    <div class="container">
      <UiCategorize :list="info.category_info?.keyword_list" />
    </div>
  </div>
  <template v-if="info.article_area.length">
    <ListBox
      v-for="(item, index) in info.article_area"
      :data="item"
      :key="index"
    />
    <UiPagination :pageInfo="pageInfo" @pageList="pageList" />
  </template>

  <Subscribe />
</template>
<script setup>
const bannerInfo = ref({
  pcImg: 'https://blog.ulike.com/beauty-site-resource/images/learn.jpg',
  mImg: 'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-1.jpg',
  title: 'Hair Removal Research',
  desc: 'Institutional-grade research on hair removal andskin smooth like ipl, cream, shaving, laser andmore.',
})

const pageInfo = ref({
  size: 8,
  index: 1,
  total: 0,
})
const info = ref({ article_area: [] })
const route = useRoute()
if (route.query.page_index || route.query.page_size) {
  pageInfo.value.index = route.query.page_index || 1
  pageInfo.value.size = route.query.page_size || 8
}
// 获取数据
const getData = async (isWeb = false) => {
  const { data, page } = await useCategoryDetailApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    category_alias: route.query.category_alias,
    isWeb,
  })
  // console.log(data, page)
  info.value = data
  pageInfo.value.total = page.total_number
}
getData()
const pageList = (index) => {
  const query = { ...route.query, page_index: index }
  navigateTo({ path: route.fullPath, query })
}

watch(
  () => route.query,
  () => {
    if (route.query.page_index) {
      pageInfo.value.index = route.query.page_index * 1
    }
    getData(true)
  }
)
</script>
<style lang="scss" scoped>
.list-f {
  padding-top: 50px;
}
</style>
