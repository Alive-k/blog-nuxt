<template>
  <UiBreadcrumb style="background: #f9f9f9" :noBorder="true" />
  <Product :info="info" />
  <UiPagination :pageInfo="pageInfo" @pageList="pageList" />
  <Subscribe />
</template>
<script setup>
const route = useRoute()
const pageInfo = ref({
  size: 15,
  index: 1,
  total: 0,
})
const info = ref({})
if (route.query.page_index || route.query.page_size) {
  pageInfo.value.index = route.query.page_index || 1
  pageInfo.value.size = route.query.page_size || 15
}
// 获取数据
const getData = async (isWeb = false) => {
  const { data, page } = await useProductListApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    isWeb,
  })
  console.log(data)
  info.value = {
    title: data.text.ListTitle.value,
    list: data.products,
  }
  // pageInfo.value.size = page.page_size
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
