<template>
  <div class="container">
    <div class="brands-box">
      <DetailsBrandsItem
        v-for="(item, index) in list"
        :itemData="item"
        :key="index"
      />
    </div>
    <div class="brands-more" v-if="text">
      <nuxt-link to="/glossary-list">
        <n-button tertiary round>{{ text }}</n-button>
      </nuxt-link>
    </div>
  </div>
</template>
<script setup>
defineProps({
  list: {
    type: Array,
    default: () => [],
  },
  text: {
    type: String,
    default: '',
  },
})
</script>
<style lang="scss" scoped>
.brands-box {
  display: flex;
  flex-wrap: wrap;
  gap: 33px;
  margin-top: 35px;
}
.brands-more {
  text-align: center;
  margin-top: 60px;
  .n-button {
    background: none;
    font-size: 18px;
    border: 1px solid #bfb6ab;
    padding: 0 50px;
    height: 55px;
    &:hover {
      background: #000;
      color: #fff;
    }
  }
}

@media (max-width: 768px) {
  .brands-box {
    gap: 30px;
    margin-top: 25px;
  }
}
@media (max-width: 560px) {
  .brands-box {
    gap: 20px;
  }
}
</style>
