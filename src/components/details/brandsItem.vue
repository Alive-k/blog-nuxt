<template>
  <nuxt-link :to="itemData[useDevStr('article_uri')]" class="slide-item">
    <div class="slide-item-top">
      <div class="slide-top-left">
        <h5 class="slide-name-t font-weight">{{ itemData.title }}</h5>
      </div>
      <div class="slide-time">
        {{ formatDate(itemData.published_timestamp, 'yyyy-MM-dd') }}
      </div>
    </div>
    <div class="slide-bottom">
      <p class="slide-p">
        {{ itemData.simple_description }}
      </p>
      <n-button tertiary round v-if="itemData.btnTxt"
        >{{ itemData.btnTxt }} >
      </n-button>
    </div>
  </nuxt-link>
</template>
<script setup>
defineProps({
  itemData: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<style lang="scss" scoped>
.slide-item {
  width: calc(33.333% - 22px);
  background: #fbfaf4;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  border: 1px solid #bfb6ab;
  .slide-item-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 21px 15px;
    border-bottom: 1px solid #bfb6ab;
    gap: 10px;
    .slide-top-left {
      display: flex;
      align-items: center;
      gap: 15px;
    }
    .slide-time {
      font-size: 12px;
      color: #797979;
      line-height: 1;
    }
  }
  .slide-name-t {
    font-size: 20px;
    color: #000;
    line-height: 1;
  }
  .slide-bottom {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    gap: 30px;
    padding: 21px 15px;
    .slide-p {
      font-size: 14px;
      color: #000;
      line-height: 1.6;
    }
    .n-button {
      background: none;
      border: 1px solid #bfb6ab;
    }
  }
}
@media (max-width: 768px) {
  .slide-item {
    width: calc(50% - 15px);
    .slide-name-t {
      font-size: 16px;
    }
  }
}

@media (max-width: 560px) {
  .slide-item {
    width: 100%;
  }
}
</style>
