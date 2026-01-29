<template>
  <section class="u-announcement-bar" v-if="list.length">
    <n-carousel
      :show-dots="false"
      show-arrow
      autoplay
      direction="vertical"
      draggable
    >
      <n-carousel-item v-for="(item, index) in list" :key="index">
        <div class="bar-txt" v-html="item"></div>
        <!-- <NuxtLink class="a">Learn more</NuxtLink> -->
      </n-carousel-item>
      <template #arrow="{ prev, next }">
        <div class="custom-arrow">
          <button type="button" class="custom-arrow--left" @click="prev">
            <n-icon><ArrowBack /></n-icon>
          </button>
          <button type="button" class="custom-arrow--right" @click="next">
            <n-icon><ArrowForward /></n-icon>
          </button>
        </div>
      </template>
    </n-carousel>
  </section>
</template>

<script setup>
import { ArrowBack, ArrowForward } from '@vicons/ionicons5'
const list = ref([])
const { data } = await useAnnounceApi()
if (data?.content) {
  list.value = JSON.parse(data.content)
}
</script>
<style>
.bar-txt .link {
  margin-left: 5px;
  color: #e0004d;
  text-decoration: underline;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  &:hover {
    opacity: 0.6;
  }
}
</style>
<style scoped lang="scss">
.u-announcement-bar {
  background: #000;
  overflow: hidden;
  position: relative;
  height: 36px;
  z-index: 3;
}
.n-carousel {
  max-width: 500px;
  margin: 0 auto;
  padding: 0 40px;
}

.bar-txt {
  // flex: 1;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.n-carousel__slide {
  font-size: 16px;
  color: #fff;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  .a {
    flex-shrink: 0;
    color: #e0004d;
    text-decoration: underline;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    &:hover {
      opacity: 0.6;
    }
  }
}

.custom-arrow {
  display: flex;
  justify-content: space-between;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  width: 100%;
  pointer-events: none;
}

.custom-arrow button {
  pointer-events: all;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  color: #fff;
  background: none;
  border-width: 0;
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.custom-arrow button:hover {
  opacity: 0.5;
  background: none;
}

.custom-arrow button:active {
  transform: scale(0.95);
  transform-origin: center;
}

.custom-dots {
  display: flex;
  margin: 0;
  padding: 0;
  position: absolute;
  bottom: 20px;
  left: 20px;
}

.custom-dots li {
  display: inline-block;
  width: 12px;
  height: 4px;
  margin: 0 3px;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.4);
  transition:
    width 0.3s,
    background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.custom-dots li.is-active {
  width: 40px;
  background: #fff;
}

@media (max-width: 768px) {
  .n-carousel__slide {
    font-size: 14px;
    gap: 5px;
  }
}
</style>
