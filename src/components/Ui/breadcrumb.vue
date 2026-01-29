<template>
  <section>
    <div class="breadcrumb-box" :class="{ ['no-border']: noBorder }">
      <div class="container">
        <n-breadcrumb separator=">">
          <!-- <n-breadcrumb-item>
            <nuxt-link to="/">Home</nuxt-link>
          </n-breadcrumb-item> -->
          <n-breadcrumb-item v-for="(item, index) in data.list" :key="index">
            <nuxt-link :to="item[useDevStr('uri')]">
              {{ item.text }}
            </nuxt-link></n-breadcrumb-item
          >
        </n-breadcrumb>
      </div>
    </div>
  </section>
</template>

<script setup>
let props = defineProps({
  noBorder: {
    type: Boolean,
    default: false,
  },
})

const route = useRoute()
const data = ref({})
const getData = async (isWeb = false) => {
  const { data: info } = await useBreadcrumbsApi({
    current_full_page_url: route.fullPath,
    isWeb,
  })
  data.value = info
  // console.log(JSON.parse(info.ld_json))
}
getData()
useInsertHeadContent(data.value.ld_json, 'js')
watch(
  () => route.query,
  () => {
    getData(true)
  }
)
// const breadcrumbs = computed(() => {
//   const breadcrumbArray = []
//   let currentRoute = route

//   while (currentRoute) {
//     const breadcrumb = currentRoute.meta.breadcrumb
//     const path = currentRoute.fullPath

//     breadcrumbArray.unshift({ path, breadcrumb })

//     currentRoute = currentRoute.meta.parent
//       ? { meta: currentRoute.meta.parent }
//       : null
//   }

//   return breadcrumbArray
// })
</script>

<style lang="scss" scoped>
.breadcrumb-box {
  padding: 16px 0;
  border-bottom: 1px solid #bfb6ab;
  &.no-border {
    border: 0;
  }
  .container {
    max-width: none;
  }
}
</style>
