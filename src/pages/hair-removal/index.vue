<template>
  <InsideBanner :info="bannerInfo" />
  <UiBreadcrumb />
  <Product />
  <Faq :data="info.faq" :title="{ value: 'faq' }" />
  <ListBox :data="{ title: '', list: info.article_list }" />
  <UiPagination :pageInfo="pageInfo" @pageList="pageList" />
  <Subscribe />
</template>
<script setup>
const pageInfo = ref({
  size: 8,
  index: 1,
  total: 0,
})
const info = ref({})
const bannerInfo = ref({
  pcImg: 'https://blog.ulike.com/beauty-site-resource/images/productList.jpg',
  mImg: 'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-2.jpg',
  title: 'Ulike Air Hair Removat Product Guides',
  desc: 'IPL uses light to target melanin (pigment) in the hair to disrupt the growth cycle and prevent hair regrowth, without damaging the skin.',
})
// 获取数据
const getData = async () => {
  const { data, page } = await useProductBrandApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    brand_alias: 'ulike',
  })
  console.log(data, page)
  info.value = data
  pageInfo.value.size = page.page_size
  pageInfo.value.total = page.total_number
}
getData()
const pageList = (index) => {
  pageInfo.value.index = index
  getData()
}
</script>
<style lang="scss" scoped></style>
