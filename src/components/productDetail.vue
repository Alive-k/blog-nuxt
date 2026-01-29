<template>
  <section>
    <div class="product-detail">
      <div class="container">
        <div class="product-flex">
          <div class="product-img">
            <img
              :src="detail.main_image?.image_url"
              class="img"
              :alt="detail.main_image?.alt"
              loading="lazy"
            />
            <img
              src="@/assets/images/z.png"
              class="icon"
              alt=""
              loading="lazy"
            />
          </div>
          <div class="product-info">
            <div class="product-text">
              <span class="product-label"
                >{{ detail.reviews }}: {{ detail.read_num }}</span
              >
              <h2 class="product-title font-weight">{{ detail.title }}</h2>
              <n-rate
                readonly
                :default-value="5"
                color="#e0004d"
                size="small"
              />
              <div v-html="detail.rendered_content"></div>
              <!-- <p class="product-desc">
                Our first IPL with Dual Lights and salon-inspired SHR Mode —
                bringing clinical results right into your home.
              </p>
              <ul class="product-ul">
                <li>Visible results in just 2 weeks</li>
                <li>Long-lasting smooth skin</li>
                <li>Dual Lights & SHR Mode for stubborn hairs</li>
                <li>Next-Gen Ice Cooling</li>
                <li>SkinSensor for extra peace of mind</li>
              </ul> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({
  detail: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<style lang="scss" scoped>
.product-detail {
  padding: 55px 0;
  .container {
    max-width: 1520px;
  }
  .product-flex {
    display: flex;
    align-items: center;
  }
  .product-img {
    width: 50%;
    flex-shrink: 0;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    .img {
      width: 100%;
      position: relative;
      z-index: 1;
    }
    .icon {
      position: absolute;
      top: 20px;
      right: 20px;
      z-index: 1;
    }
  }
  .product-info {
    flex: 1;
    padding-left: 30px;
  }
  .product-text {
    max-width: 470px;
    margin: 0 auto;
  }
  .product-label {
    display: inline-block;
    padding: 0 18px;
    font-size: 14px;
    color: #000;
    height: 30px;
    line-height: 28px;
    border: 1px solid #bfb6ab;
    border-radius: 30px;
  }
  .product-title {
    font-size: 30px;
    color: #000;
    line-height: 1;
    margin: 10px 0;
  }
  .product-desc,
  p {
    font-size: 18px;
    color: #000;
    line-height: 1.4;
    margin-top: 10px;
  }
  .product-ul,
  ul {
    // list-style: inside;
    line-height: 1.8;
    font-size: 16px;
    color: #848484;
    margin-top: 20px;
  }
  li::before {
    content: '•';
    color: #000;
    margin-right: 8px;
  }
}
@media (max-width: 991px) {
  .product-detail {
    .product-flex {
      flex-direction: column;
      align-items: flex-start;
      gap: 30px;
    }
    .product-img {
      width: 100%;
      .icon {
        width: 40px;
        top: 15px;
        right: 15px;
      }
    }
    .product-info {
      padding-left: 0;
    }
    .product-text {
      width: 100%;
      max-width: 100%;
      position: relative;
    }
    .product-label {
      position: absolute;
      top: 0;
      right: 0;
      font-size: 12px;
      height: 25px;
      line-height: 23px;
      padding: 0 12px;
    }
    .product-title {
      font-size: 24px;
    }
    .product-desc {
      font-size: 16px;
    }
    .product-ul {
      font-size: 14px;
      margin-top: 15px;
    }
  }
}
</style>
