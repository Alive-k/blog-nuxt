<template>
  <section>
    <div class="container">
      <div class="user-tag">
        <div class="user-tag-top">
          <HorizontalScroll class="scroll-box">
            <ul class="user-tag-label">
              <li
                v-for="(item, index) in list"
                :key="index"
                :class="{ ['active']: index === activeIndex }"
                @click="activeIndex = index"
              >
                {{ item.block_title }}
              </li>
            </ul>
          </HorizontalScroll>
        </div>

        <div class="user-cont">
          <div
            class="user-info"
            v-for="(item, index) in list"
            :key="index"
            v-show="activeIndex === index"
          >
            <div class="user-info-left">
              <img class="av-img" :src="item.head_image_url" alt="" />
              <div class="user-info-det">
                <h6 class="user-info-title">{{ item.name }}</h6>
                <p class="user-info-p">{{ item.job_title }}</p>
              </div>
            </div>
            <div class="user-info-right">
              <div class="user-info-time">
                {{ formatDate(item.action_timestamp, 'yyyy-MM-dd') }}
              </div>
              <p class="user-info-text">{{ item.describe }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({
  list: {
    type: Array,
    default: () => [],
  },
})
let activeIndex = ref(0)
// let list = ref(
//   new Array(4).fill({
//     tag: 'Reviewer',
//     avSrc: '@/assets/images/user.jpg',
//     name: 'Ashley McWilliams',
//     time: 'March 26, 2024',
//     text: 'Ulike offical',
//     p: '"Waxing is my go-to for bikini line hair removal, but it takes a lot of time and planning ahead. The Air 3 gave me the same results but simplified my routine, making my life so much easier."',
//   })
// )
</script>
<style lang="scss" scoped>
.container {
  max-width: 1200px;
}
.user-tag {
  border: 1px solid #bfb6ab;
  border-radius: 10px;
  margin-top: 35px;
  .user-tag-top {
    border-bottom: 1px solid #bfb6ab;
  }
  .scroll-box {
    width: 100%;
  }
  .user-tag-label {
    padding: 15px;
    display: flex;
    // flex-wrap: wrap;
    gap: 25px;
    li {
      height: 34px;
      display: flex;
      align-items: center;
      padding: 0 25px;
      font-size: 18px;
      color: #848484;
      line-height: 1;
      border-radius: 34px;
      border: 1px solid #bfb6ab;
      cursor: pointer;
      transition: all 0.3s ease;
      &.active,
      &:hover {
        border-color: #000;
        color: #fff;
        background: #000;
      }
    }
  }

  .user-info {
    padding: 30px 50px;
    display: flex;
    align-items: center;
    gap: 60px;
  }
  .user-info-left {
    width: 240px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 15px;
  }
  .av-img {
    width: 68px;
    height: 68px;
    object-fit: cover;
    border-radius: 50%;
    border: 1px solid #bfb6ab;
  }
  .user-info-title {
    font-size: 16px;
    color: #000;
    line-height: 1.2;
  }
  .user-info-p {
    font-size: 14px;
    color: #797979;
    line-height: 1;
  }
  .user-info-right {
    flex: 1;
  }
  .user-info-time {
    font-size: 12px;
    color: #797979;
    line-height: 1;
  }
  .user-info-text {
    font-size: 20px;
    color: #000;
    line-height: 1.3;
    margin-top: 8px;
  }
}
@media (max-width: 991px) {
  .user-tag {
    margin-top: 25px;
    .user-tag-label {
      gap: 15px;
      li {
        height: 30px;
        font-size: 12px;
        padding: 0 15px;
      }
    }
    .user-info {
      padding: 20px 30px;
      gap: 30px;
    }
    .user-info-left {
      width: auto;
      flex-shrink: 0;
    }
    .user-info-title {
      font-size: 14px;
    }
    .user-info-text {
      font-size: 16px;
    }
  }
}
@media (max-width: 640px) {
  .user-tag {
    .user-info {
      align-items: flex-start;
      flex-direction: column;
      padding: 15px;
      gap: 20px;
    }
    .av-img {
      width: 50px;
      height: 50px;
    }
    .user-info-text {
      font-size: 14px;
    }
  }
}
</style>
