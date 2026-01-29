<template>
  <section>
    <div class="about-us">
      <div class="container">
        <div class="about-us-cont">
          <div class="about-us-img">
            <img :src="img" alt="" class="img" loading="lazy" />
          </div>
          <div class="about-us-det">
            <p v-for="(item, index) in text" :key="index" v-html="item"></p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({
  img: {
    type: String,
    default: '',
  },
  text: {
    type: Array,
    default: () => [],
  },
})
</script>
<style lang="scss" scoped>
.about-us {
  padding: 130px 0;
  .about-us-cont {
    display: flex;
    align-items: center;
    gap: 90px;
    .about-us-img {
      width: 56.25%;
      border-radius: 10px;
      overflow: hidden;
      .img {
        width: 100%;
      }
    }
    .about-us-det {
      flex: 1;
      p {
        font-size: 18px;
        color: #000;
        line-height: 1.38;
        margin-bottom: 25px;
        &:last-child {
          margin-bottom: 0;
        }
      }
      hr {
        margin-bottom: 25px;
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }
}

@media (max-width: 1400px) {
  .about-us {
    padding: 80px 0;
    .about-us-cont {
      gap: 60px;
    }
  }
}
@media (max-width: 991px) {
  .about-us {
    padding: 50px 0;
    .about-us-cont {
      gap: 40px;
      flex-direction: column;
      .about-us-img {
        width: 100%;
      }
      .about-us-det {
        p {
          font-size: 16px;
          margin-bottom: 15px;
        }
        hr {
          margin-bottom: 15px;
        }
      }
    }
  }
}
</style>
