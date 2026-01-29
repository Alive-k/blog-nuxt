<template>
  <section>
    <div class="subscribe-box" :class="{ ['top-small']: topSmall }">
      <div class="container">
        <div class="subscribe-cont">
          <div class="subscribe-item">
            <img
              :src="ImageSubscribe2?.icon_image"
              :alt="ImageSubscribe2?.title"
              class="img"
              loading="lazy"
            />
          </div>
          <div class="subscribe-item">
            <div class="subscribe-text">
              <p class="subscribe-sub">
                {{ TextJoinTheAlready?.value }}
              </p>
              <h3 class="subscribe-title">
                {{ TextSubscribeTitle2?.value }}
              </h3>
              <n-form ref="formRef" :model="formValue" :rules="rules">
                <n-form-item path="keyword">
                  <n-input-group class="search-input">
                    <n-input
                      type="email"
                      :bordered="false"
                      v-model:value="formValue.keyword"
                      :placeholder="TextSubscribeInputTips2?.value"
                      :style="{ width: '100%' }"
                    />
                    <n-button
                      :bordered="false"
                      :class="{ ['is-active']: isSuccess }"
                      @click="handleSubmit"
                      :loading="isLoading"
                    >
                      {{ TextSubscribeButton2?.value }}
                    </n-button>
                  </n-input-group>
                </n-form-item>
              </n-form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({
  topSmall: {
    type: Boolean,
    default: false,
  },
})
const isLoading = ref(false)
const route = useRoute()
// 通用数据
const common = useCommon()
const {
  ImageSubscribe2,
  TextSubscribeButton2,
  TextSubscribeInputTips2,
  TextSubscribeTitle2,
  TextJoinTheAlready,
  TextEmailIsRequired,
  TextEmailIsNotValid,
} = common.value.text || {}
const formRef = ref(null)
const formValue = ref({
  keyword: '',
})
const validateEmail = (rule, value) => {
  return new Promise((resolve, reject) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!value) {
      reject(TextEmailIsRequired.value)
    } else if (!emailRegex.test(value)) {
      reject(TextEmailIsNotValid.value)
    } else {
      resolve()
    }
  })
}
const rules = {
  keyword: { validator: validateEmail, trigger: ['input', 'blur'] },
}

const isSuccess = ref(false)
const handleSubmit = (e) => {
  e.preventDefault()
  formRef.value?.validate(async (errors) => {
    if (!errors) {
      isLoading.value = true
      try {
        const { error_code, error_tips } = await useSubmitApi({
          email: formValue.value.keyword,
          page_url: route.href,
        })
        if (error_code == 0) isSuccess.value = true
        isLoading.value = false
        // msgUtil.$message[error_code == 0 ? 'success' : 'error'](error_tips)
      } catch (error) {
        isLoading.value = false
      }
    }
  })
}
</script>
<style lang="scss" scoped>
.subscribe-box {
  padding: 80px 0;
  &.top-small {
    padding-top: 0 !important;
  }
  .subscribe-cont {
    display: flex;
    // align-items: center;
    background: #fbfaf4;
    border-radius: 10px;
    overflow: hidden;
    .subscribe-item {
      flex: 1;
      display: flex;
      justify-content: center;
      &:last-child {
        padding: 30px;
        display: flex;
        align-items: center;
      }
      .img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .subscribe-text {
        max-width: 510px;
        text-align: center;
        :deep(.n-form-item-feedback__line) {
          max-width: 410px;
          margin: 0 auto;
          text-align: left;
          padding-left: 10px;
        }
        .subscribe-sub {
          font-size: 18px;
          line-height: 1.2;
          color: #000;
        }
        .subscribe-title {
          font-size: 35px;
          line-height: 1.05;
          margin-top: 10px;
        }
        .search-input {
          max-width: 410px;
          margin: 0 auto;
          margin-top: 40px;
          text-align: left;
          height: 55px;
          border-radius: 55px;
          border: 1px solid #e4dddd;
          background: #fff;
          overflow: hidden;

          display: flex;
          align-items: center;
          padding-right: 3px;

          .n-input .n-input__input-el {
            height: 55px;
          }
          .n-button {
            border-radius: 49px !important;
            height: 45px;
            padding: 0 40px;
            background: #e0004d;
            color: #fff;
            --n-ripple-color: #e0004d !important;
            --n-opacity-disabled: 1 !important;
            &:hover:not(.n-button--disabled) {
              background: #a30a41;
            }
            &.is-active {
              pointer-events: none;
              background: #aaa;
            }
          }
        }
      }
    }
  }
}

@media (max-width: 991px) {
  .subscribe-box {
    padding: 60px 0;
    .subscribe-cont {
      .subscribe-item {
        .subscribe-text {
          .subscribe-sub {
            font-size: 12px;
          }
          .subscribe-title {
            font-size: 24px;
          }
          .search-input {
            height: 40px;
            margin-top: 20px;
            .n-input .n-input__input-el {
              height: 40px;
            }
            .n-button {
              height: 34px;
              padding: 0 25px;
              font-size: 14px;
            }
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .subscribe-box {
    .subscribe-cont {
      flex-direction: column;
      .subscribe-item {
        &:last-child {
          padding: 30px 20px;
        }
      }
    }
  }
}
</style>
