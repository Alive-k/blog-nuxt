<template>
  <section>
    <div class="product-box">
      <div class="container">
        <div class="product-title font-weight" v-if="info.title">
          {{ info.title }}
        </div>
        <UiCategorize :list="serials" @operate="goToUrl" />
        <div class="product-content">
          <UiProductItem
            v-for="(item, index) in info.list"
            :key="index"
            :itemData="item"
          />
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({
  info: {
    type: Object,
    default: () => ({}),
  },
  serials: {
    type: Array,
    default: () => [],
  },
})
const router = useRouter()
const goToUrl = (item) => {
  router.push(item[useDevStr('serial_uri')])
}
</script>
<style lang="scss" scoped>
.product-box {
  padding: 40px 0 90px 0;
  .product-title {
    font-size: 50px;
    color: #000;
    text-align: center;
  }
  .product-content {
    display: flex;
    flex-wrap: wrap;
    gap: 45px;
    margin-top: 50px;
  }
}

@media (max-width: 1200px) {
  .product-box {
    .product-content {
      gap: 30px;
    }
  }
}

@media (max-width: 991px) {
  .product-box {
    padding: 40px 0 60px 0;
    .product-title {
      font-size: 28px;
    }
  }
}
</style>
