<template>
  <section>
    <div class="authors-box">
      <div class="container">
        <h1 class="authors-title">{{ info.text?.Title.value }}</h1>
        <p class="authors-p">
          {{ info.text?.SubTitle.value }}
        </p>
        <div class="authors-cont">
          <UiUserItem
            v-for="(item, index) in info.list"
            :key="index"
            :itemData="item"
            :buttonTxt="info.text?.ButtonMore"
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
.authors-box {
  padding: 55px 0;
  .authors-title {
    font-size: 55px;
    color: #000;
    line-height: 1;
    text-align: center;
  }

  .authors-p {
    font-size: 16px;
    color: #848484;
    line-height: 1.2;
    margin-top: 30px;
    text-align: center;
  }
  .authors-cont {
    margin-top: 70px;
    display: flex;
    flex-wrap: wrap;
    gap: 52px;
  }
}
@media (max-width: 1200px) {
  .authors-box {
    .authors-cont {
      margin-top: 50px;
      gap: 40px;
    }
  }
}
@media (max-width: 991px) {
  .authors-box {
    padding: 50px 0;
    .authors-title {
      font-size: 28px;
    }
    .authors-p {
      margin-top: 20px;
      font-size: 14px;
    }
    .authors-cont {
      margin-top: 40px;
      gap: 30px;
    }
  }
}
</style>
