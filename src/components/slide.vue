<template>
  <section>
    <div class="slide-box">
      <div class="container">
        <div class="slide-cont">
          <div class="slide-left">
            <h3 class="slide-title">{{ title.value }}</h3>
            <div class="slide-arraw">
              <div class="slide-arraw-item" @click="changeSildeIndex(-1)"></div>
              <div class="slide-arraw-item" @click="changeSildeIndex(1)"></div>
            </div>
          </div>
          <div class="slide-right" :class="{ ['to-left']: currentIndex }">
            <n-carousel
              ref="carouselEl"
              :show-dots="false"
              slides-per-view="auto"
              :space-between="30"
              :loop="false"
              draggable
              :on-update:current-index="(index) => (currentIndex = index)"
            >
              <n-carousel-item
                class="slide-item-box"
                v-for="(item, index) in data"
                :key="index"
              >
                <SlideItem :itemData="item" />
              </n-carousel-item>
            </n-carousel>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
  title: {
    type: Object,
    default: () => ({}),
  },
})
let carouselEl = ref(null)
let list = ref(new Array(5).fill())
let currentIndex = ref(0)

const changeSildeIndex = (index) => {
  if (index === 1) {
    carouselEl.value.next()
  } else {
    carouselEl.value.prev()
  }
}
</script>
<style lang="scss" scoped>
.slide-box {
  padding: 90px 0 100px 0;
  background: #fbfaf4;
  overflow: hidden;
  position: relative;
}
.slide-cont {
  display: flex;
  gap: 60px;
}

.slide-left {
  width: 21.875%;
  flex-shrink: 0;
  .slide-title {
    color: #000;
    font-size: 60px;
    font-family: var(--heading-font-family);
    line-height: 1;
  }
  .slide-arraw {
    display: flex;
    gap: 25px;
    margin-top: 75px;
    .slide-arraw-item {
      width: 55px;
      height: 55px;
      border-radius: 50%;
      border: 1.5px solid #000;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.4s ease;
      &::before {
        content: '';
        display: block;
        height: 10px;
        width: 10px;
        border-top: 1.5px solid #000;
        border-left: 1.5px solid #000;
        transition: all 0.4s ease;
        transform: rotate(-45deg);
        margin-left: 3px;
      }

      &:hover {
        background: #000;
        &::before {
          border-color: #fff;
        }
      }

      &:last-child {
        transform: scale(-1, -1);
      }
    }
  }
}
.slide-right {
  &.to-left {
    --light: #fbfaf4;
    --background: var(--light);
    mask: linear-gradient(
      90deg,
      #0000,
      var(--background) 5%,
      var(--background) 100%,
      #0000
    );
  }
  // display: flex;
  flex-shrink: 0;
  // gap: 30px;
  .slide-item-box {
    width: 456px;
  }
}
@media (min-width: 1720px) {
  .slide-right {
    width: calc(100vw - (100vw - 1720px) / 2 - 21.875% - 130px);
  }
}

@media (max-width: 1719px) {
  .slide-right {
    width: calc(100vw - 21.875% - 140px);
  }
}

@media (max-width: 1500px) {
  .slide-left {
    .slide-title {
      font-size: 45px;
    }
    .slide-arraw {
      margin-top: 45px;
      .slide-arraw-item {
        zoom: 0.8;
      }
    }
  }
  .slide-right {
    .slide-item-box {
      width: 356px;
    }
  }
}

@media (max-width: 991px) {
  .slide-box {
    padding: 60px 0;
    padding-bottom: 140px;
  }
  .slide-cont {
    flex-direction: column;
    gap: 40px;
  }
  .slide-left {
    width: 100%;
    .slide-title {
      font-size: 28px;
    }
    .slide-arraw {
      // display: none;
      position: absolute;
      bottom: 50px;
      width: calc(100% - 48px);
      justify-content: center;
    }
  }
  .slide-right {
    width: calc(100% + 24px);
    .slide-item-box {
      width: 320px;
    }
  }
}
</style>
