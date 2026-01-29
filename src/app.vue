<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <NuxtLayout ref="layoutRef">
      <NuxtPage></NuxtPage>
    </NuxtLayout>
  </n-config-provider>
</template>
<script setup>
const themeOverrides = {
  common: {
    primaryColor: '#e0004d',
    primaryColorHover: '#e0004d',
    primaryColorPressed: '#e0004d',
  },
}
</script>
<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
