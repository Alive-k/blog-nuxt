<template>
  <InsideBanner maxWidth="450px" :info="bannerInfo" />
  <UiBreadcrumb />
  <div class="list-f">
    <div class="container">
      <UiCategorize />
    </div>
  </div>
  <Reviews />
  <ListBox />
  <UiPagination />
  <Subscribe />
</template>
<script setup>
const bannerInfo = ref({
  pcImg: 'https://blog.ulike.com/beauty-site-resource/images/commentPage.jpg',
  mImg: 'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-5.jpg',
  title: 'Hair Removal Reviews & Result',
  desc: 'Offical Laser devices on hair removal and skinsmooth like ipl, cream, shaving, laser and more.',
})

const pageInfo = ref({
  size: 8,
  index: 1,
  total: 0,
})
const info = ref({})
// 获取数据
const getData = async () => {
  const { data, page } = await useCommentSearchResultApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    keyword: '',
  })
  info.value = data
  pageInfo.value.size = page.page_size
  pageInfo.value.total = page.total_number
}
getData()
const pageList = (index) => {
  pageInfo.value.index = index
  getData()
}

definePageMeta({
  breadcrumb: 'Result',
})
</script>
<style lang="scss" scoped>
.list-f {
  padding-top: 50px;
}
</style>
