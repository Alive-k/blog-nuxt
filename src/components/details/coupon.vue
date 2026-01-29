<template>
  <div class="container">
    <div class="coupon-box">
      <div class="coupon-left">
        <div class="coupon-card font-weight">
          <i></i>
          <span>{{ data.title.charAt(0) }}</span>
          {{ data.title.slice(1) }}
        </div>
      </div>
      <div class="coupon-right">
        <div class="coupon-text">
          <h5 class="coupon-title font-weight">
            {{ data.title02 }}
          </h5>
          <p class="coupon-desc">
            {{ data.title03 }}
          </p>
          <div class="coupon-tag">
            <div class="coupon-tag-item" v-if="data.available_for_string">
              {{ data.available_for_string }}
            </div>
            <div class="coupon-tag-item" v-if="data.limit_only">
              {{ data.limit_only }}
            </div>
          </div>
        </div>
        <div class="coupon-btn">
          <n-button
            round
            color="#e0004d"
            :class="{ ['is-active']: isSuccess }"
            @click="copyText(data.code)"
          >
            {{ text.CopyCode.value }}
          </n-button>
          <p class="coupon-p" v-if="data.expired_in_days != 0">
            {{ data.expired_in_days_string }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
  text: {
    type: Object,
    default: () => ({}),
  },
})

const isSuccess = ref(false)
const copyText = async (code) => {
  let success
  if (navigator.clipboard) {
    success = await copyToClipboard(code)
  } else {
    success = copyToClipboardFallback(code)
  }
  if (success) {
    isSuccess.value = true
    // msgUtil.$message.success(String('复制成功'))
  } else {
    // msgUtil.$message.error(String('复制失败'))
  }
}
</script>
<style lang="scss" scoped>
.coupon-box {
  display: flex;
  border: 1px solid #bfb6ab;
  border-radius: 10px;
  margin-top: 20px;
  .coupon-left {
    padding: 18px;
    border-right: 1px solid #bfb6ab;
    flex-shrink: 0;
    display: flex;
    align-items: center;
  }
  .coupon-card {
    height: 88px;
    padding: 0 40px;
    background: #e7004c;
    color: #fff;
    font-size: 60px;
    line-height: 1;
    line-height: 88px;
    position: relative;
    overflow: hidden;
    i {
      position: absolute;
      display: block;
      width: 200%;
      height: 200%;
      z-index: 2;
      background: linear-gradient(
        -45deg,
        rgba(255, 255, 255, 0) 40%,
        rgba(255, 255, 255, 0.5) 50%,
        rgba(255, 255, 255, 0) 60%
      );
      animation: slideshowScanning 3.2s linear infinite;
    }

    @keyframes slideshowScanning {
      0% {
        transform: translate(-50%, -50%);
      }

      100% {
        transform: translate(50%, 50%);
      }
    }
    span {
      display: inline-block;
      font-size: 30px;
      line-height: 30px;
      margin-right: -10px;
      vertical-align: super;
    }
    &::after,
    &::before {
      content: '';
      position: absolute;
      top: 0;
      right: -3px;
      width: 0;
      height: 100%;
      border-right: 6px dotted #fff;
    }
    &::before {
      right: auto;
      left: -3px;
    }
  }
  .coupon-right {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
    padding: 18px;
  }
  .coupon-title {
    font-size: 20px;
    line-height: 1;
    color: #000;
  }
  .coupon-desc {
    font-size: 14px;
    color: #848484;
    line-height: 1.3;
    margin-top: 8px;
  }
  .coupon-tag {
    display: flex;
    gap: 15px;
    margin-top: 8px;
  }
  .coupon-tag-item {
    height: 22px;
    display: flex;
    align-items: center;
    font-size: 12px;
    line-height: 1;
    color: #848484;
    padding: 0 12px;
    border: 1px solid #bfb6ab;
    border-radius: 22px;
  }
  .n-button {
    height: 55px;
    width: 225px;
    &.is-active {
      pointer-events: none;
      background: #aaa;
    }
  }
  .coupon-p {
    font-size: 14px;
    color: #848484;
    line-height: 1.3;
    margin-top: 8px;
    text-align: center;
  }
}

@media (max-width: 1100px) {
  .coupon-box {
    .coupon-left {
      padding: 15px;
    }
    .coupon-card {
      font-size: 45px;
      padding: 0 30px;
      span {
        font-size: 25px;
        line-height: 25px;
      }
    }
    .coupon-right {
      padding: 15px;
      gap: 20px;
    }
    .coupon-title {
      font-size: 16px;
    }
    .coupon-desc {
      font-size: 12px;
      margin-top: 5px;
    }
    .coupon-tag {
      gap: 10px;
      flex-wrap: wrap;
    }
    .n-button {
      height: 45px;
      width: 150px;
    }
    .coupon-p {
      font-size: 12px;
    }
  }
}

@media (max-width: 768px) {
  .coupon-box {
    .coupon-card {
      font-size: 30px;
      padding: 0 25px;
      span {
        font-size: 15px;
        line-height: 15px;
        margin-right: -5px;
      }
    }
  }
}

@media (max-width: 640px) {
  .coupon-box {
    flex-direction: column;
    .coupon-left {
      border-right: none;
      border-bottom: 1px solid #bfb6ab;
    }
    .coupon-card {
      width: 100%;
      text-align: center;
      height: 60px;
      line-height: 60px;
    }
    .coupon-title {
      font-size: 14px;
    }
    .coupon-right {
      flex-direction: column;
    }
    .coupon-btn {
      width: 100%;
    }
    .n-button {
      height: 40px;
      width: 100%;
    }
  }
}
</style>
