<template>
  <UiBreadcrumb style="background: #f9f9f9" :noBorder="true" />
  <article>
    <DetailsTop :info="data.article_detail" :text="data.text" isglossary />
    <!-- <DetailsHtmlCont /> -->
    <div class="detail-cont">
      <div class="detail-html">
        <!-- 主图 -->
        <DetailsImgCont
          :src="data.article_detail?.article_main_image_info?.image_url"
          :alt="data.article_detail?.article_main_image_info?.alt"
        />
        <!-- 标题 -->
        <div class="container">
          <h5 class="text-title font-weight">
            {{ `${data.article_detail?.title} ${data.text?.Solutions?.value}` }}
          </h5>
        </div>
        <div class="container">
          <p>
            {{ data.article_detail?.rendered_content }}
          </p>
        </div>
        <!-- <DetailsTextCont /> -->
        <!-- 品牌 -->
        <DetailsBrands
          :list="related_glossary"
          :text="data.text?.LearnMore?.value || ''"
        />
      </div>
    </div>
  </article>
  <template v-if="data.article_area?.length">
    <ListBox
      style="background: #fbfaf4"
      v-for="(item, index) in data.article_area"
      :key="index"
      :data="item"
    />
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
const data = ref({})
const related_glossary = ref([])
const getData = async (isWeb = false) => {
  const { data: info, page } = await useGlossaryDetailApi({
    glossary_alias: route.query.glossary_alias,
    isWeb,
  })
  data.value = info
  if (info.related_glossary) {
    related_glossary.value = info.related_glossary.map((item) => {
      item.btnTxt = info.text?.FullDefinition?.value || ''
      return item
    })
  }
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
.detail-cont {
  padding: 80px 0;
  .container {
    max-width: 1200px;
  }
  .text-title {
    font-size: 20px;
    color: #000;
    margin-top: 30px;
  }
}
@media (max-width: 768px) {
  .detail-cont {
    padding: 60px 0;
    .text-title {
      font-size: 16px;
    }
  }
}
</style>
