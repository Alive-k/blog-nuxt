<template>
  <UiBreadcrumb style="background: #f9f9f9" :noBorder="true" />
  <Authors :info="info" />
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
// 获取数据
const getData = async () => {
  const { data, page } = await useAuthorListApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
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
  breadcrumb: 'Authors',
})
</script>
<style lang="scss" scoped></style>
