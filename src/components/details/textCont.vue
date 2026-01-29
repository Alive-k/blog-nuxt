<template>
  <div class="container">
    <div class="text-cont" v-if="data.content">
      <p v-for="(item, index) in data.content" :key="index">
        {{ item }}
      </p>
    </div>
  </div>
</template>
<script setup>
defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<style lang="scss" scoped>
.text-cont {
  margin: 40px 0;
  p {
    font-size: 16px;
    color: #000;
    line-height: 1.25;
    margin: 25px 0;
  }
}

@media (max-width: 768px) {
  .text-cont {
    margin: 25px 0;
    p {
      font-size: 14px;
      margin: 15px 0;
    }
  }
}
</style>
