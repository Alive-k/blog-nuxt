<template>
  <nuxt-link to="/hair-removal/result/111" class="slide-item">
    <div class="slide-item-top">
      <div class="slide-top-left">
        <img :src="itemData.author_head_image_url" class="img" alt="" />
        <div class="slide-name">
          <h5 class="slide-name-t">{{ itemData.author_name }}</h5>
          <p class="slide-name-p">
            <!-- {{itemData.}} -->
            <!-- <span @click="handleClick"> {{itemData.}}</span> -->
          </p>
        </div>
      </div>
      <div class="slide-time" v-if="itemData.star * 1 > 0">
        <n-rate
          readonly
          :default-value="itemData.star"
          color="#e0004d"
          size="small"
        />
      </div>
    </div>
    <div class="slide-bottom">
      <p class="slide-p">
        {{ itemData.content }}
      </p>
    </div>
  </nuxt-link>
</template>
<script setup>
// const common = useCommon()
// console.log(common.value)
const props = defineProps({
  itemData: {
    type: Object,
    default: () => ({}),
  },
})

const handleClick = (event) => {
  event.preventDefault()
  console.log(event)
}
</script>
<style lang="scss" scoped>
.slide-item {
  // width: 456px;
  width: calc(33.333% - 28px);
  background: #fbfaf4;
  border-radius: 10px;
  padding: 25px 17px;
  padding-bottom: 50px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  .slide-item-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 25px;
    border-bottom: 1px solid #e4dddd;
    gap: 10px;
    .slide-top-left {
      display: flex;
      align-items: center;
      gap: 15px;
      .img {
        width: 40px;
        height: 40px;
        border-radius: 50%;
      }
    }
  }
  .slide-name-t {
    font-size: 16px;
    color: #000;
    line-height: 1;
  }
  .slide-name-p {
    font-size: 14px;
    color: #797979;
    line-height: 1;
    display: flex;
    align-items: center;
    gap: 3px;
    span {
      color: #000;
    }
  }
  .slide-bottom {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    gap: 30px;
    margin-top: 25px;
    .slide-p {
      font-size: 16px;
      color: #000;
      line-height: 1.6;
    }
    .slide-z {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 14px;
      color: #a5a5a5;
      line-height: 1;
      cursor: pointer;
    }
  }
}
@media (max-width: 1300px) {
  .slide-item {
    width: calc(33.333% - 20px);
    .slide-item-top {
      .slide-top-left {
        gap: 8px;
      }
    }
    .slide-name-t {
      font-size: 14px;
    }
    .slide-name-p {
      font-size: 12px;
    }
    .slide-time {
      zoom: 0.8;
    }
  }
}
@media (max-width: 1100px) {
  .slide-item {
    width: calc(50% - 15px);
  }
}
@media (max-width: 768px) {
  .slide-item {
    width: 100%;
    padding-bottom: 30px;
    .slide-item-top {
      padding-bottom: 20px;
    }
    .slide-bottom {
      margin-top: 20px;
      .slide-p {
        font-size: 14px;
      }
    }
  }
}
</style>
