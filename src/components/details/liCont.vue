<template>
  <div class="container">
    <div
      class="li-cont"
      :class="{ ['big-box']: data.schema_markup == 'ItemList' }"
    >
      <h4 class="li-title font-weight" v-if="data.content">
        {{ data.content }}
      </h4>
      <ul v-if="data.children?.length">
        <li v-for="(item, index) in data.children" :key="index">
          {{ item.content }}
        </li>
      </ul>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<style lang="scss" scoped>
.li-cont {
  margin-top: 35px;
  &.big-box {
    ul {
      row-gap: 12px;
      li {
        width: 100%;
        position: relative;
        background: #f9f9f9;
        padding-left: 30px;
        &::before {
          content: '';
          display: block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #e0004d;
          position: absolute;
          top: 23px;
          left: 15px;
        }
      }
    }
  }
  .li-title {
    font-size: 20px;
    color: #000;
    line-height: 1;
  }
  ul {
    overflow: hidden;
    margin-top: 30px;
    display: flex;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 20px;
    row-gap: 25px;
    li {
      width: calc(50% - 10px);
      font-size: 18px;
      color: #000;
      line-height: 1.27;
      border-radius: 10px;
      background: #fbfaf4;
      padding: 15px 25px;
      float: left;
    }
  }
}

@media (max-width: 768px) {
  .li-cont {
    margin-top: 25px;
    .li-title {
      font-size: 16px;
    }
    ul {
      gap: 15px;
      margin-top: 25px;
      li {
        width: 100%;
        font-size: 14px;
        padding: 10px 15px;
      }
    }
  }
}
</style>
