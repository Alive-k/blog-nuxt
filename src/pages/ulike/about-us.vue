<template>
  <InsideBanner :info="bannerInfo" />
  <UiBreadcrumb />
  <AboutInfo :img="textAboutUs.mainImage" :text="textAboutUs.description" />
  <AboutNo :icon="textAboutUs.promoteIcon" :list="textAboutUs.textList" />
  <AboutCertifications :info="textAboutUs" />
  <Subscribe />
</template>
<script setup>
const { data } = await useAboutApi()
const textAboutUs = JSON.parse(data.text.TextAboutUs.value)

const bannerInfo = ref({
  pcImg: 'https://blog.ulike.com/beauty-site-resource/images/about-us.jpg',
  mImg: 'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-3.jpg',
  title: 'We Are Ulike',
  desc: 'A New Way to Remove Hair',
})
definePageMeta({
  breadcrumb: 'About Us',
})
</script>
<style lang="scss" scoped></style>
