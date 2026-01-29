<template>
  <InsideBanner
    :left="false"
    color="#fff"
    maxWidth="580px"
    :info="bannerInfo"
  />
  <UiBreadcrumb />
  <div class="list-f">
    <div class="container">
      <UiCategorize />
    </div>
  </div>
  <ListBox />
  <UiPagination />
  <Subscribe />
</template>
<script setup>
const bannerInfo = ref({
  pcImg: 'https://blog.ulike.com/beauty-site-resource/images/learn.jpg',
  mImg: 'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-1.jpg',
  title: 'Hair Removal Research',
  desc: 'Institutional-grade research on hair removal andskin smooth like ipl, cream, shaving, laser andmore.',
})
</script>
<style lang="scss" scoped>
.list-f {
  padding-top: 50px;
}
</style>
