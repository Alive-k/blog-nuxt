<template>
  <nuxt-link :to="itemData[useDevStr('author_uri')]" class="user-item">
    <div class="user-item-top">
      <img :src="itemData.head_image" alt="" class="user-img" />
      <h3 class="user-name">{{ itemData.name }}</h3>
      <p class="user-desc">
        {{ itemData.profile }}
      </p>
    </div>

    <n-button tertiary round v-if="buttonTxt.value">{{
      buttonTxt.value
    }}</n-button>
  </nuxt-link>
</template>
<script setup>
const props = defineProps({
  itemData: {
    type: Object,
    default: () => ({}),
  },
  buttonTxt: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<style lang="scss" scoped>
.user-item {
  width: calc(25% - 39px);
  border-radius: 10px;
  border: 1px solid #e4dddd;
  padding: 30px 25px 40px 25px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  text-align: center;
  .user-img {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid #e4dddd;
    margin: 0 auto;
  }
  .user-name {
    font-size: 16px;
    color: #010101;
    line-height: 1.25;
    margin-top: 20px;
  }
  .user-desc {
    font-size: 14px;
    color: #848484;
    line-height: 1.1;
    margin-top: 20px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    line-clamp: 4;
    box-orient: vertical;
    text-overflow: ellipsis;
  }
  .n-button {
    width: 188px;
    max-width: 100%;
    height: 44px;
    border: 1px solid #e4dddd;
    font-size: 14px;
    color: #000;
    background: none;
    margin: 0 auto;
    margin-top: 30px;
    --n-ripple-color: #000 !important;
    &:hover {
      background: #000;
      color: #fff;
      border-color: #000;
    }
  }
}

@media (max-width: 1200px) {
  .user-item {
    width: calc(25% - 30px);
  }
}
@media (max-width: 991px) {
  .user-item {
    width: calc(33.333% - 20px);
  }
}
@media (max-width: 768px) {
  .user-item {
    width: calc(50% - 15px);
  }
}

@media (max-width: 540px) {
  .user-item {
    width: 100%;
  }
}
</style>
