<template>
  <section>
    <div class="container">
      <div class="helpful-box">
        <h3 class="helpful-title font-weight">
          {{ text.WasThisArticleHelpful?.value }}
        </h3>
        <div class="helpful-options">
          <div
            class="helpful-options-item"
            :class="{ ['active']: activeIndex === 0 }"
            @click="handleHelpful(0)"
          >
            <n-icon>
              <Emoji20Regular />
            </n-icon>
            {{ text.YES?.value }}
          </div>
          <div
            class="helpful-options-item"
            :class="{ ['active']: activeIndex === 1 }"
            @click="handleHelpful(1)"
          >
            <n-icon>
              <EmojiSad20Regular />
            </n-icon>
            {{ text.NO?.value }}
          </div>
        </div>
        <p class="helpful-msg">
          {{ info.helpful_num }} {{ text['outOf'].value }} {{ info.read_num }}
          {{ text['foundThisHelpful'].value }}
        </p>
      </div>
    </div>
  </section>
</template>
<script setup>
import { Emoji20Regular, EmojiSad20Regular } from '@vicons/fluent'
const props = defineProps({
  info: {
    type: Object,
    default: () => ({}),
  },
  text: {
    type: Object,
    default: () => ({}),
  },
})
let activeIndex = ref(-1)

const handleHelpful = async (index) => {
  activeIndex.value = index
  const { error_code, error_tips } = await useArticleHelpfulApi({
    article_id: props.info.article_id,
    helpless: activeIndex.value === 0 ? null : 1,
  })

  // msgUtil.$message[error_code == 0 ? 'success' : 'error'](error_tips)
}
</script>
<style lang="scss" scoped>
.container {
  max-width: 1200px;
}
.helpful-box {
  padding: 50px 30px;
  text-align: center;
  background: #f9f9f9;
  margin-top: 35px;
  border-radius: 10px;
  .helpful-title {
    font-size: 30px;
    color: #000;
    line-height: 1;
  }
  .helpful-options {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-top: 30px;
  }
  .helpful-options-item {
    height: 65px;
    width: 120px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: #000;
    cursor: pointer;
    border: 1px solid #bfb6ab;
    border-radius: 10px;
    transition: all 0.3s ease;
    .n-icon {
      font-size: 30px;
    }
    &.active,
    &:hover {
      background: #000;
      border-color: #000;
      color: #fff;
    }
  }
  .helpful-msg {
    font-size: 14px;
    color: #919191;
    line-height: 1.2;
    margin-top: 25px;
  }
}

@media (max-width: 640px) {
  .helpful-box {
    margin-top: 25px;
    padding: 30px 20px;
    .helpful-title {
      font-size: 24px;
    }
    .helpful-options {
      gap: 20px;
      margin-top: 20px;
    }
    .helpful-options-item {
      zoom: 0.8;
    }
    .helpful-msg {
      margin-top: 20px;
    }
  }
}
</style>
