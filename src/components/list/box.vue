<template>
  <section>
    <div class="list-box">
      <div class="container">
        <h3 class="list-box-title" v-if="data.title && !hideTitle">
          {{ data.title }}
        </h3>
        <div class="list-cont">
          <template v-for="(item, index) in data.list">
            <ListItem :key="index" :itemData="item" v-if="index < 8" />
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
let list = 8
defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
  hideTitle: {
    type: Boolean,
    default: false,
  },
})
</script>
<style scoped lang="scss">
.list-box {
  padding: 60px 0 90px 0;

  .list-box-title {
    font-size: 40px;
    color: #000;
    text-align: center;
    margin-bottom: 50px;
  }
  .list-cont {
    display: flex;
    flex-wrap: wrap;
    gap: 50px;
  }
}

@media (max-width: 1300px) {
  .list-box {
    .list-cont {
      gap: 30px;
    }
  }
}

@media (max-width: 991px) {
  .list-box {
    padding: 50px 0;

    .list-box-title {
      font-size: 28px;
      margin-bottom: 40px;
    }
  }
}
</style>
