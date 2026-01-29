<template>
  <InsideBanner :info="bannerInfo" :left="false" color="#fff" />
  <UiBreadcrumb />
  <article>
    <DetailsTop :info="data.article" :text="data.text" />
    <DetailsHtmlCont :info="data" />
  </article>
  <template v-if="data.article_area?.length">
    <ul class="list-box-tab" v-if="data.article_area.length > 1">
      <li
        class="list-box-tab-item"
        :class="{ ['active']: index == isAcitve }"
        v-for="(item, index) in data.article_area"
        :key="index"
        @click="isAcitve = index"
      >
        {{ item.title }}
      </li>
    </ul>
    <ListBox
      style="background: #fbfaf4"
      v-for="(item, index) in data.article_area"
      :hide-title="data.article_area.length > 1"
      :key="index"
      :data="item"
      v-show="index == isAcitve"
    />
  </template>
  <Subscribe />
</template>
<script setup>
const cID = useCategoryId()
const route = useRoute()
const data = ref({})
const isAcitve = ref(0)
const bannerInfo = ref({
  pcImg: 'https://blog.ulike.com/beauty-site-resource/images/articleDetail.jpg',
  mImg: 'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-6.jpg',
  title: 'Ulike Air Hair Removat Product Guides',
  desc: '',
})
const getData = async (isWeb = false) => {
  const { data: info } = await useArticleDetailApi({
    article_alias: route.query.article_alias,
    isWeb,
  })
  data.value = info
  cID.value = info?.article?.category_id
  console.log(info)
}
getData()

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

watch(
  () => route.query,
  () => {
    getData(true)
    scrollToTop()
  }
)
// const url = computed(() => {
//   getData()
//   return route.query.article_alias
// })
</script>
<style lang="scss" scoped>
.list-box-tab {
  display: flex;
  justify-content: center;
  gap: 25px;
  padding-top: 50px;
  background: #fbfaf4;
  .list-box-tab-item {
    display: flex;
    align-items: center;
    cursor: pointer;
    padding: 0 15px;
    font-size: 16px;
    line-height: 1.2;
    height: 40px;
    padding: 0 27px;
    border-radius: 40px;
    border: 1px solid #bfb6ab;
    transition: all 0.4s ease;
    &:hover,
    &.active {
      // opacity: 0.6;
      background: #bfb6ab;
    }
  }
}
@media (max-width: 768px) {
  .list-box-tab {
    gap: 10px;
    .list-box-tab-item {
      display: flex;
      align-items: center;
      cursor: pointer;
      padding: 0 10px;
      font-size: 12px;
      height: 30px;
    }
  }
}
</style>
