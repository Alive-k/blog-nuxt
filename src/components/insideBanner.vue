<template>
  <section>
    <div class="inside-banner">
      <img :src="info.pcImg" alt="" class="img pc-box" />
      <img :src="info.mImg" alt="" class="img mb-box" />
      <div class="inside-banner-cont" :class="{ ['is-end']: !left }">
        <div class="container">
          <div
            class="inside-banner-text"
            :style="{ color: color, 'max-width': maxWidth }"
          >
            <h2 class="inside-banner-title font-weight" v-if="info.title">
              {{ info.title }}
            </h2>
            <p class="inside-banner-p" v-if="info.desc">
              {{ info.desc }}
            </p>
          </div>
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
  left: {
    type: Boolean,
    default: true,
  },
  color: {
    type: String,
    default: '#000',
  },
  maxWidth: {
    type: String,
    default: '555px',
  },
})
</script>
<style lang="scss" scoped>
.is-end {
  .container {
    display: flex;
    justify-content: flex-end;
  }
}
.inside-banner {
  position: relative;
  z-index: 1;
  min-height: 300px;
  .mb-box {
    display: none;
  }
  .img {
    width: 100%;
    position: relative;
    z-index: 1;
  }
  .inside-banner-cont {
    position: absolute;
    width: 100%;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: 2;
    .inside-banner-title {
      font-size: 55px;
      line-height: 1;
      // font-family: var(--heading-font-family);
    }
    .inside-banner-p {
      font-size: 16px;
      line-height: 1.2;
      margin-top: 25px;
    }
  }
}
@media (max-width: 991px) {
  .inside-banner {
    .mb-box {
      display: block;
    }
    .pc-box {
      display: none;
    }
    .inside-banner-cont {
      top: auto;
      transform: translateY(0);
      bottom: 40px;
      .inside-banner-title {
        font-size: 24px;
        color: #fff;
      }
      .inside-banner-p {
        font-size: 14px;
        margin-top: 10px;
        color: #fff;
      }
    }
  }
}
</style>
