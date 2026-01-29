<template>
  <InsideBanner :info="bannerInfo" />
  <UiBreadcrumb />
  <template v-if="info.products || info.serials">
    <Product :info="{ list: info.products }" :serials="info.serials" />
  </template>

  <template v-if="info.faq">
    <Faq :data="info.faq" :title="info.text?.FAQ" style="background: #fbfaf4" />
  </template>
  <template v-if="info.article_list">
    <ListBox :data="{ list: info.article_list }" />
    <UiPagination :pageInfo="pageInfo" @pageList="pageList" />
  </template>
  <Subscribe />
</template>
<script setup>
const route = useRoute()
const pageInfo = ref({
  size: 8,
  index: 1,
  total: 0,
})
if (route.query.page_index || route.query.page_size) {
  pageInfo.value.index = route.query.page_index || 1
  pageInfo.value.size = route.query.page_size || 8
}
const info = ref({})
const bannerInfo = ref({
  pcImg: 'https://blog.ulike.com/beauty-site-resource/images/productList.jpg',
  mImg: 'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-2.jpg',
  title: 'Ulike Air Hair Removat Product Guides',
  desc: 'IPL uses light to target melanin (pigment) in the hair to disrupt the growth cycle and prevent hair regrowth, without damaging the skin.',
})
// 获取数据
const getData = async (isWeb = false) => {
  const { data, page } = await useProductBrandApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    brand_alias: route.query.brand_alias,
    serial_alias: route.query.serial_alias,
    isWeb,
  })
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
<style lang="scss" scoped></style>
