<template>
  <li class="menu-item" :class="{ 'menu-item-active': active }">
    <slot />
  </li>
</template>
<script setup>
defineProps({
  active: {
    type: Boolean,
    default: false,
  },
})
</script>
<style>
.menu-item {
  transition: all 0.2s;
  cursor: pointer;
  font-size: 16px;
  .a {
    display: flex;
    align-items: center;
    gap: 3px;
    position: relative;
    z-index: 3;
  }
}
@media (max-width: 991px) {
  .menu-item {
    padding: 15px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.15);
    .a {
      justify-content: space-between;
    }
  }
}
</style>
