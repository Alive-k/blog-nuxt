<template>
  <div class="slide-item">
    <div class="slide-item-top">
      <div class="slide-top-left">
        <img :src="itemData.author_head_image_url" class="img" alt="" />
        <div class="slide-name">
          <h5 class="slide-name-t">{{ itemData.author_name }}</h5>
          <p class="slide-name-p">
            {{ itemData.organized_sentence }}
          </p>
        </div>
      </div>
      <div class="slide-time">
        {{ itemData.star?.toFixed(1) || 0.0 }}
        <n-rate
          readonly
          :default-value="itemData.star"
          color="#e0004d"
          size="small"
        />
      </div>
    </div>
    <div class="slide-bottom">
      <p
        class="slide-p"
        :class="{ ['open-text']: isOpen }"
        v-detect-overflow="isOpen ? 99 : 3"
      >
        {{ itemData.content }}
        <span class="more-span" @click="readMore"
          >...<i>{{ readMoreText }}</i></span
        >
      </p>
      <div>
        <ul class="slide-img-list">
          <li v-for="(item, index) in itemData.image_list" :key="index">
            <img class="img" :src="item.image_url" :alt="item.alt" />
          </li>
        </ul>
        <div class="slide-z">
          <div @click="handleLike">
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
            {{ itemData.like_num }}
          </div>
          <span @click="showModal = true">{{
            text.CommentFeedBack?.value
          }}</span>
        </div>
      </div>
    </div>
  </div>
  <n-modal
    :show="showModal"
    :mask-closable="false"
    :close-on-esc="false"
    class="modal-box"
  >
    <n-card
      style="width: calc(100% - 48px); max-width: 600px"
      size="huge"
      :bordered="false"
      role="dialog"
      aria-modal="true"
    >
      <n-icon @click="showModal = false">
        <Close />
      </n-icon>
      <div class="modal-cont">
        <n-form ref="formRef" :model="model" :rules="rules">
          <n-form-item path="content" :label="text.CommentLeaveAFeedback.value">
            <n-input
              type="textarea"
              v-model:value="model.content"
              :placeholder="text.CommentComment.value"
            />
          </n-form-item>
          <n-form-item path="email" :label="text.CommentEmail.value">
            <n-input
              v-model:value="model.email"
              type="email"
              :placeholder="text.CommentEmail.value"
            />
          </n-form-item>
          <div>
            <n-button round type="primary" @click="commentFeedBack">
              {{ text.CommentPostComment?.value }}
            </n-button>
          </div>
        </n-form>
      </div>
    </n-card>
  </n-modal>
</template>
<script setup>
import { Close } from '@vicons/ionicons5'
// 通用数据
const { text } = useCommon().value
const props = defineProps({
  itemData: {
    type: Object,
    default: () => ({}),
  },
  readMoreText: {
    type: String,
    default: '',
  },
})
const showModal = ref(false)
const isOpen = ref(false)

// 查看更多
const readMore = () => {
  isOpen.value = true
}

// 点赞
const handleLike = async () => {
  const { error_code, error_tips } = await useLikeApi({
    comment_id: props.itemData.id,
  })
  if (error_code == 0) {
    props.itemData.like_num++
  }
  msgUtil.$message[error_code == 0 ? 'success' : 'error'](error_tips)
}

// 评论框
const formRef = ref(null)
const validateEmail = (rule, value) => {
  return new Promise((resolve, reject) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!value) {
      reject(text.TextEmailIsRequired.value)
    } else if (!emailRegex.test(value)) {
      reject(text.TextEmailIsNotValid.value)
    } else {
      resolve()
    }
  })
}
const model = ref({
  comment_id: props.itemData.id,
  content: null,
  email: null,
})
const rules = {
  content: [
    {
      required: true,
      trigger: ['input', 'blur'],
    },
  ],
  email: [
    { required: true, validator: validateEmail, trigger: ['input', 'blur'] },
  ],
}

// 评论反馈
const commentFeedBack = async (e) => {
  e.preventDefault()
  formRef.value?.validate(async (errors) => {
    if (!errors) {
      const { error_code, error_tips } = await useCommentFeedBackApi(
        model.value
      )
      if (error_code == 0) {
        showModal.value = false
      }
      msgUtil.$message[error_code == 0 ? 'success' : 'error'](error_tips)
    }
  })
}
</script>
<style lang="scss">
.modal-box {
  .n-icon {
    font-size: 24px;
    position: absolute;
    right: 15px;
    top: 15px;
    cursor: pointer;
  }
}
.n-card > .n-card__content {
  padding: 30px 20px;
}
</style>
<style lang="scss" scoped>
.slide-item {
  width: calc(50% - 22px);
  background: #fbfaf4;
  border-radius: 10px;
  padding: 25px 17px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  .slide-item-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 25px;
    border-bottom: 1px solid #bfb6ab;
    gap: 10px;
  }
  .slide-top-left {
    display: flex;
    align-items: center;
    gap: 15px;
    .img {
      width: 55px;
      height: 55px;
      border-radius: 50%;
      border: 1px solid #bfb6ab;
    }
  }
  .slide-time {
    font-size: 14px;
    color: #000;
    line-height: 1;
    display: flex;
    align-items: center;
    gap: 5px;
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
    gap: 25px;
    margin-top: 25px;
    .more-span {
      display: none;
      position: absolute;
      right: 0;
      bottom: 0;
      background: #fbfaf4;
      color: #000;
      cursor: pointer;
      i {
        font-style: normal;
        color: #e0004d;
        text-decoration: underline;
        margin-left: 3px;
      }
    }
    .text-overflow {
      .more-span {
        display: block;
      }
    }
    .slide-p {
      font-size: 14px;
      color: #000;
      line-height: 1.6;
      overflow: hidden;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      line-clamp: 3;
      box-orient: vertical;
      text-overflow: ellipsis;
      position: relative;
      &.open-text {
        -webkit-line-clamp: 99;
        line-clamp: 99;
      }
    }
    .slide-img-list {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      li {
        width: calc(25% - 10.5px);
        border-radius: 10px;
        overflow: hidden;
        .img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }
    }
    .slide-z {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 5px;
      font-size: 14px;
      color: #a5a5a5;
      line-height: 1;
      cursor: pointer;
      margin-top: 25px;
      span {
        margin-left: 10px;
      }
    }
  }
}
@media (max-width: 1300px) {
  .slide-item {
    width: calc(50% - 15px);
  }
}
@media (max-width: 991px) {
  .slide-item {
    width: calc(50% - 15px);
    .slide-top-left {
      gap: 8px;
      .img {
        width: 30px;
        height: 30px;
      }
    }
    .slide-name-t {
      font-size: 14px;
    }
    .slide-name-p {
      font-size: 12px;
    }
    .slide-time {
      font-size: 12px;
      .n-rate {
        zoom: 0.7;
      }
    }
  }
}
@media (max-width: 768px) {
  .slide-item {
    width: 100%;
    .slide-item-top {
      padding-bottom: 20px;
    }
    .slide-bottom {
      margin-top: 20px;
      gap: 20px;
      .slide-z {
        margin-top: 20px;
      }
      .slide-img-list {
        gap: 8px;
        li {
          width: calc(25% - 6px);
          border-radius: 5px;
        }
      }
    }
  }
}
</style>
