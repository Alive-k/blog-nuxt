<template>
  <section>
    <n-carousel loop autoplay draggable>
      <n-carousel-item v-for="(item, index) in list" :key="index">
        <img
          class="carousel-img pc-box"
          src="https://blog.ulike.com/beauty-site-resource/images/homepage/banner/banner.jpg"
          loading="lazy"
        />
        <img
          class="carousel-img mb-box"
          src="https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-4.jpg"
          loading="lazy"
        />
        <div class="carousel-text">
          <div class="container">
            <h2 class="carousel-title">
              How Often Should I Use IPL Hair Removal Device at Home?
            </h2>
          </div>
        </div>
      </n-carousel-item>
      <template #dots="{ total, currentIndex, to }">
        <ul class="custom-dots">
          <li
            v-for="index of total"
            :key="index"
            :class="{ ['is-active']: currentIndex === index - 1 && isAmd }"
            @click="to(index - 1)"
          >
            <svg width="100%" height="100%" viewBox="0 0 100 100">
              <circle
                stroke="rgba(0, 0, 0, 0)"
                fill="transparent"
                cx="50"
                cy="50"
                r="49"
                stroke-width="1"
              ></circle>
              <circle
                class="cir-i"
                stroke="rgba(255, 255, 255, 1)"
                cx="50"
                cy="50"
                r="49"
                fill="transparent"
                stroke-width="1"
                pathLength="100"
              ></circle>
            </svg>
          </li>
        </ul>
      </template>
    </n-carousel>
  </section>
</template>

<script setup>
let list = 1
let isAmd = ref(false)
const resetAnimation = () => {
  isAmd.value = false
  requestAnimationFrame(() => {
    isAmd.value = true
  })
}
onMounted(() => {
  // isAmd.value = true
  resetAnimation()
})
</script>

<style scoped>
.mb-box {
  display: none !important;
}
.carousel-img {
  width: 100%;
  position: relative;
  z-index: 1;
}
.carousel-text {
  position: absolute;
  width: 100%;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
  .carousel-title {
    max-width: 780px;
    font-size: 55px;
    font-family: var(--heading-font-family);
    color: #fff;
    line-height: 1;
  }
}
@keyframes aa {
  0% {
    --progress: 0%;
  }
  100% {
    --progress: 100%;
  }
}
.custom-dots {
  display: flex;
  align-items: center;
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  .cir-i {
    stroke-dasharray: 0 100;
  }
  li {
    width: 24px;
    height: 24px;
    position: relative;
    cursor: pointer;
    &::before {
      position: absolute;
      content: '';
      display: block;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #d4d2d1;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }
    svg {
      transform: rotate(-90deg);
    }
  }
  .is-active {
    &::before {
      background: #fff;
    }
    .cir-i {
      stroke-dasharray: 110 100;
      transition: all 5s linear;
    }
  }
}
.n-carousel {
  &:hover {
    .cir-i {
      stroke-dasharray: 0 100;
      transition: all 0s linear;
    }
  }
}
@media (max-width: 991px) {
  .mb-box {
    display: block !important;
  }
  .pc-box {
    display: none !important;
  }
  .carousel-text {
    top: auto;
    transform: translateY(0);
    bottom: 70px;
    .carousel-title {
      font-size: 24px;
    }
  }
  .custom-dots {
    bottom: 20px;
  }
}
</style>
