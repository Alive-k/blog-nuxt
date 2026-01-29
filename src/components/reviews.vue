<template>
  <section>
    <div class="reviews-box">
      <div class="container">
        <h2 class="reviews-title" v-if="info.title">{{ info.title }}</h2>
        <div class="reviews-cont">
          <UiReviewsItem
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
})
</script>
<style lang="scss" scoped>
.reviews-box {
  padding: 60px 0 40px 0;
  .reviews-title {
    font-size: 40px;
    color: #000;
    line-height: 1;
    text-align: center;
    margin-bottom: 70px;
  }
  .reviews-cont {
    display: flex;
    flex-wrap: wrap;
    gap: 42px;
  }
}

@media (max-width: 1300px) {
  .reviews-box {
    .reviews-cont {
      gap: 30px;
    }
  }
}

@media (max-width: 991px) {
  .reviews-box {
    padding: 50px 0;
    .reviews-title {
      font-size: 28px;
      margin-bottom: 40px;
    }
  }
}
</style>
