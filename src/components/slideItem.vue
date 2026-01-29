<template>
  <div class="slide-item">
    <div class="slide-item-top">
      <div class="slide-top-left">
        <img
          :src="data.author_head_image_url"
          class="img"
          alt=""
          loading="lazy"
        />
        <div class="slide-name">
          <h5 class="slide-name-t">{{ data.author_name }}</h5>
          <p class="slide-name-p">{{ data.author_job_title }}</p>
        </div>
      </div>
      <div class="slide-time">
        {{ formatDate(data.published_timestamp, 'yyyy-MM-dd') }}
      </div>
    </div>
    <div class="slide-bottom">
      <p class="slide-p">
        {{ data.content }}
      </p>
      <div class="slide-z" @click="handleLike()">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16.68"
          height="16.66"
          viewBox="0 0 16.68 16.66"
        >
          <path
            class="cls-1"
            d="M11,6.22V3.13A2.32,2.32,0,0,0,8.67.81l-3.09,7v8.5h9A1.53,1.53,0,0,0,16.11,15l1.07-7a1.54,1.54,0,0,0-1.55-1.78Z"
            transform="translate(-1.12 -0.21)"
            fill="none"
            stroke="#a5a5a5"
            stroke-linejoin="round"
            stroke-width="1.2px"
          />
          <path
            class="cls-1"
            d="M5.58,7.68H3.52a1.87,1.87,0,0,0-1.8,1.63v5.42a1.78,1.78,0,0,0,1.8,1.54H5.58Z"
            transform="translate(-1.12 -0.21)"
            fill="none"
            stroke="#a5a5a5"
            stroke-linejoin="round"
            stroke-width="1.2px"
          />
        </svg>
        {{ data.like_num }}
      </div>
    </div>
  </div>
</template>
<script setup>
const props = defineProps({
  itemData: {
    type: Object,
    default: () => ({}),
  },
})
const data = ref({})
watchEffect(() => {
  data.value = props.itemData
})
const handleLike = async () => {
  const likeId = window.localStorage.getItem('likeId') || ''
  if (likeId && likeId.split(',').includes(`'${data.value.id}'`)) {
    return
  }
  const { error_code, error_tips } = await useLikeApi({
    comment_id: data.value.id,
  })
  if (error_code == 0) {
    data.value.like_num++
    window.localStorage.setItem('likeId', likeId + ',' + data.value.id)
  }
  msgUtil.$message[error_code == 0 ? 'success' : 'error'](error_tips)
}
</script>
<style lang="scss" scoped>
.slide-item {
  // width: 456px;
  background: #fff;
  border-radius: 10px;
  padding: 25px 17px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  height: 100%;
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
        border: 1px solid #e4dddd;
        border-radius: 50%;
      }
    }
    .slide-time {
      font-size: 12px;
      color: #797979;
      line-height: 1;
      padding: 0 10px;
      height: 30px;
      border-radius: 30px;
      border: 1px solid #e4dddd;
      display: flex;
      align-items: center;
      white-space: nowrap;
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

@media (max-width: 991px) {
  .slide-item {
    padding: 20px 15px;
    .slide-item-top {
      padding-bottom: 15px;
      .slide-top-left {
        gap: 8px;
      }
      .slide-time {
        padding: 0 8px;
        zoom: 0.9;
      }
      .slide-name-t {
        font-size: 14px;
      }
      .slide-name-p {
        font-size: 12px;
      }
    }
    .slide-bottom {
      margin-top: 15px;
      gap: 20px;
      .slide-p {
        font-size: 14px;
      }
    }
  }
}
</style>
