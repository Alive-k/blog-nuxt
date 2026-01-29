<template>
  <div class="pagination-box">
    <div class="container">
      <n-pagination
        v-model:page="pageInfo.index"
        :item-count="pageInfo.total"
        :page-sizes="[pageInfo.size]"
        :page-slot="5"
        :show-quick-jump-dropdown="false"
        :on-update:page="changePage"
      />
    </div>
  </div>
</template>
<script setup>
defineProps({
  pageInfo: {
    type: Object,
    default: () => ({
      size: 8,
      index: 1,
      total: 0,
    }),
  },
})
const emit = defineEmits(['pageList'])
const changePage = (index) => {
  emit('pageList', index)
}
</script>
<style lang="scss" scoped>
.n-pagination {
  justify-content: center;
  :deep(.n-pagination-item) {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    color: #000;
    background: #fbfaf4;
    &.n-pagination-item--active,
    &:hover {
      background: #000 !important;
      color: #fff;
      border-color: #000;
    }
    &.n-pagination-item--button {
      border-color: #000;
      background: none;
      &.n-pagination-item--disabled {
        pointer-events: none;
      }
      &:hover {
        background: #000;
        color: #fff;
      }
    }
  }
}
@media (max-width: 768px) {
  .n-pagination {
    :deep(.n-pagination-item) {
      width: 40px;
      height: 40px;
    }
  }
}
</style>
