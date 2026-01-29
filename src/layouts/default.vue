<template>
  <UiAnnouncementBar />
  <NuxtLayout name="header" />
  <main>
    <slot />
  </main>
  <NuxtLayout name="footer" />
</template>

<script setup>
const common = useCommon()
const { data: generic } = (await useCommonDataApi()) || { data: {} }
common.value = generic
// console.log(generic)
</script>
