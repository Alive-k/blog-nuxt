<template>
  <div class="product-item">
    <div class="product-item-top">
      <img
        :src="item.sku_image.image_url"
        alt="item.sku_image.alt"
        v-show="index == showIndex"
        class="img"
        v-for="(item, index) in itemData.sku"
        :key="index"
      />
    </div>
    <div class="product-text">
      <h3 class="product-title">{{ itemData.product_alias }}</h3>
      <p class="product-p">{{ itemData.sub_title }}</p>
      <div class="product-price">
        {{ itemData.price_currency_flag }}{{ itemData.price }}
        {{ itemData.price_currency }}
      </div>
      <div class="product-color">
        <label
          class="product-color-item"
          :class="{ ['active']: index == showIndex }"
          :style="{ background: item.property }"
          @click.stop="showIndex = index"
          v-for="(item, index) in itemData.sku"
          :key="index"
        ></label>
      </div>
      <nuxt-link :to="itemData.e_shop_url" v-if="itemData.e_shop_url">
        <n-button round class="product-btn" color="#000">
          {{ common.text?.AddToCart?.value }}
        </n-button>
      </nuxt-link>
    </div>
  </div>
</template>
<script setup>
// 通用数据
const common = useCommon()
// console.log(common.value)
defineProps({
  itemData: {
    type: Object,
    default: () => ({}),
  },
})
let showIndex = ref(0)
</script>
<style lang="scss" scoped>
.product-item {
  border: 1px solid #bfb6ab;
  border-radius: 10px;
  overflow: hidden;
  width: calc(33.333% - 30px);
  .product-item-top {
    border-radius: 10px;
    .img {
      width: 100%;
    }
  }
  .product-text {
    padding: 25px;
    padding-bottom: 35px;
    text-align: center;
    .product-title {
      font-size: 25px;
      color: #000;
      line-height: 1;
      font-family: var(--heading-font-family);
    }
    .product-p {
      font-size: 18px;
      color: #848484;
      line-height: 1;
      margin-top: 13px;
    }
    .product-price {
      font-size: 18px;
      color: #e0004d;
      line-height: 1;
      font-family: var(--heading-font-family);
      margin-top: 13px;
    }
    .product-color {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin-top: 20px;
      .product-color-item {
        width: 26px;
        height: 26px;
        border-radius: 0 0 26px 26px;
        cursor: pointer;
        border: 1px solid transparent;
        &.active {
          border-color: #000;
        }
      }
    }
    .product-btn {
      font-size: 18px;
      height: 48px;
      width: 340px;
      max-width: 100%;
      margin-top: 35px;
    }
  }
}

@media (max-width: 1200px) {
  .product-item {
    width: calc(33.333% - 20px);
    .product-text {
      padding: 15px;
      padding-bottom: 20px;
      .product-title {
        font-size: 20px;
      }
      .product-p {
        font-size: 14px;
      }
      .product-btn {
        height: 40px;
        font-size: 14px;
        margin-top: 25px;
      }
    }
  }
}

@media (max-width: 768px) {
  .product-item {
    width: 100%;
  }
}
</style>
