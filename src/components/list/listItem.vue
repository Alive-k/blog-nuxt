<template>
  <div class="list-item">
    <nuxt-link :to="itemData[useDevStr('article_uri')]">
      <div class="list-item-img">
        <img
          :src="itemData.article_main_image_info.image_url"
          class="img"
          :alt="itemData.article_main_image_info.alt"
          loading="lazy"
        />
        <span class="video-icon" v-if="itemData.with_video === 1"></span>
      </div>
      <div class="list-text">
        <h3 class="list-text-title">
          {{ itemData.title }}
        </h3>
        <p class="list-text-content">
          {{ itemData.simple_description }}
        </p>
        <div class="list-user" v-if="itemData.author">
          <div class="list-user-left">
            <img
              :src="itemData.author.head_image"
              alt=""
              class="av-img"
              loading="lazy"
            />
            <span class="av-name">{{ itemData.author.name }}</span>
          </div>
          <div class="list-user-right">
            {{ formatDate(itemData.published_timestamp, 'yyyy-MM-dd') }}
          </div>
        </div>
      </div>
    </nuxt-link>
  </div>
</template>
<script setup>
const props = defineProps({
  itemData: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<style scoped lang="scss">
.list-item {
  width: calc(25% - 37.5px);
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #e4dddd;
  background: #fff;
  .list-item-img {
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    z-index: 1;
    .video-icon {
      position: absolute;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: #fff;
      right: 15px;
      bottom: 15px;
      z-index: 2;
    }
    .video-icon::before {
      position: absolute;
      content: '';
      display: block;
      width: 0;
      height: 0;
      border: 10px solid transparent;
      border-width: 10px 10px 10px 12px;
      border-color: transparent transparent transparent #000;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      margin-left: 6px;
    }
  }
  .img {
    width: 100%;
    position: relative;
    z-index: 1;
  }

  .list-text {
    padding: 17px 12px;
    .list-text-title {
      font-size: 16px;
      color: #010101;
      line-height: 1.25;
    }
    .list-text-content {
      font-size: 14px;
      color: #848484;
      line-height: 1.05;
      margin-top: 10px;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      line-clamp: 2;
      box-orient: vertical;
      text-overflow: ellipsis;
    }
    .list-user {
      margin-top: 20px;
      border-top: 1px solid #e4dddd;
      padding-top: 15px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      .list-user-left {
        display: flex;
        align-items: center;
        gap: 10px;
        .av-img {
          width: 44px;
          height: 44px;
          border-radius: 50%;
        }
        .av-name {
          font-size: 14px;
          color: #000;
          line-height: 1.05;
        }
      }
      .list-user-right {
        font-size: 12px;
        color: #848484;
        line-height: 1.3;
        white-space: nowrap;
      }
    }
  }
}
@media (max-width: 1300px) {
  .list-item {
    width: calc(33.333% - 20px);
    .list-item-img {
      .video-icon {
        zoom: 0.8;
      }
    }
  }
}

@media (max-width: 991px) {
  .list-item {
    width: calc(50% - 15px);
  }
}

@media (max-width: 640px) {
  .list-item {
    width: 100%;
  }
}
</style>
