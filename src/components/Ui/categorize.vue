<template>
  <section>
    <div class="categorize-box">
      <!-- <div class="container"> -->
      <ul class="categorize-list">
        <li
          @click="$emit('operate', item)"
          class="li"
          v-for="(item, index) in list"
          :key="index"
        >
          {{ item.value || item.name }}
        </li>
      </ul>
      <!-- </div> -->
    </div>
  </section>
</template>
<script setup>
defineProps({
  list: {
    type: Array,
    default: () => [],
  },
})
</script>
<style lang="scss" scoped>
.categorize-box {
  .categorize-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    .li {
      font-size: 16px;
      color: #000;
      display: flex;
      align-items: center;
      cursor: pointer;
      height: 40px;
      padding: 0 27px;
      border-radius: 40px;
      border: 1px solid #bfb6ab;
      transition: all 0.4s ease;
      &:hover {
        // opacity: 0.6;
        background: #bfb6ab;
      }
    }
  }
}
@media (max-width: 768px) {
  .categorize-box {
    .categorize-list {
      gap: 10px;
      .li {
        font-size: 14px;
        height: 30px;
        padding: 0 15px;
      }
    }
  }
}
</style>
