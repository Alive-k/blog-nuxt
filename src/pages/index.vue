<template>
  <IndexSwiper />
  <template v-for="(item, index) in data.article_area" v-if="data">
    <ListBox
      :key="index"
      :style="{ background: index % 2 ? 'none' : '#fbfaf4' }"
      :data="item"
      v-if="item.list"
    />
  </template>
  <Subscribe />
  <Slide :data="data?.comments" :title="titleText.TitlePersonalExperience" />
  <Faq :data="data.faq" :title="titleText.TitleFaqs" />
</template>

<script setup>
const route = useRoute()
const { data } = await useIndexDataApi()
const { text: titleText } = data
const { data: info } = await useBreadcrumbsApi({
  current_full_page_url: route.fullPath,
})
useInsertHeadContent(info.ld_json, 'js')

// console.log(data)
// const config = useRuntimeConfig();
// console.log(config.public.apiBase);

// get请求
// const getData = async ()=>{
//   const res = await getFetchData({
//   url: '/wp-temp/list.php',
//   opts: { id: 1 },

// });

// // post请求
// const res = await getFetchData({
//   url: '/xxx/getList',
//   opts: {
//     memberLevel: 1,
//     pageNum: 1,
//     pageSize: 10,
//   },
//   method: 'post',
// });
</script>
