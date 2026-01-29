<template>
  <div class="container" v-if="src || data.image_url">
    <nuxt-link :to="data.internal_links || data.external_links">
      <img
        :src="src || data.image_url"
        v-bind="$attrs"
        @error="handelImageError"
        :style="{ 'object-fit': objectFit }"
        :alt="alt || data.alt"
        @click="imageHandel"
      />
    </nuxt-link>
  </div>
</template>
<script setup>
const props = defineProps({
  src: {
    type: String,
    default: '',
  },
  alt: {
    type: String,
    default: '',
  },
  objectFit: {
    type: String,
    default: 'cover',
  },
  data: {
    type: Object,
    default: () => ({}),
  },
})
const imageHandel = () => {
  if (props.src) return
  let toUrl = props.data.internal_links || props.data.external_links
  if (toUrl) navigateTo(toUrl)
}
//图片404处理
//nuxt3特性服务端渲染会导致404图片资源加载失败，可实验性尝试ClientOnly API
const handelImageError = (e) => {
  const fail_ImagPath = ''
  const fail_ImagUrl = ''
  e.target.src = fail_ImagPath ? fail_ImagUrl : fail_ImagPath
}
</script>
<style lang="scss" scoped></style>
