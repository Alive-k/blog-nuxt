<template>
  <UiBreadcrumb style="background: #f9f9f9" :noBorder="true" />
  <Authors :info="info" />
  <UiPagination :pageInfo="pageInfo" @pageList="pageList" />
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
  pageInfo.value.index = route.query.page_index
  pageInfo.value.size = route.query.page_size
}
const info = ref({})
// 获取数据
const getData = async (isWeb = false) => {
  const { data, page } = await useAuthorListApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    isWeb,
  })
  info.value = data
  pageInfo.value.total = page.total_number
}
getData()
const pageList = (index) => {
  let query = route.query
  query.page_index = index
  // pageInfo.value.index = index
  // getData()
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
