<template>
  <div class="detail-cont">
    <!-- <div class="container"> -->
    <div class="detail-html">
      <!-- 主图 -->
      <DetailsImgCont
        :src="info.article?.article_main_image_info?.image_url"
        :alt="info.article?.article_main_image_info?.alt"
      />
      <template v-for="(item, index) in info.content_sections" :key="index">
        <template v-if="item.type == 'heading'">
          <div class="container">
            <component
              :is="item.heading?.hierarchy"
              class="text-title font-weight"
              >{{ item.heading?.title }}</component
            >
          </div>
        </template>
        <template v-else>
          <component
            :is="moduleList[item.type]"
            v-if="moduleList[item.type]"
            :data="item[item.type]"
            :text="info.text"
          />
        </template>
      </template>
      <!-- 评论 -->
      <div style="margin-top: 30px" v-if="info.comments?.length">
        <Slide :data="info.comments" :title="info.text?.PersonalExperience" />
      </div>
      <!-- References -->
      <div class="references-box" v-if="info.reference_list?.length">
        <div class="container">
          <h5 class="text-title font-weight">
            {{ info.text?.Reference?.value }}
          </h5>
          <div
            class="references-cont"
            v-for="(item, index) in info.reference_list"
            :key="index"
          >
            <h5 class="references-title">{{ item.title }}</h5>
            <div class="references-txt" v-html="item.content"></div>
          </div>
        </div>
      </div>
      <!-- 是否有帮助 -->
      <template v-if="info.collect_helpful == 1">
        <DetailsHelpful :info="info.article" :text="info.text" />
      </template>

      <!-- 用户 -->
      <template v-if="info.article_author_list?.length">
        <DetailsUserTag :list="info.article_author_list" />
      </template>
    </div>
    <!-- </div> -->
  </div>
</template>
<script setup>
import DetailsLiCont from './liCont.vue'
import DetailsTextCont from './textCont.vue'
import DetailsImgCont from './imgCont.vue'
import DetailsCoupon from './coupon.vue'

defineProps({
  info: {
    type: Object,
    default: () => ({}),
  },
})
const moduleList = {
  ul: DetailsLiCont,
  paragraph: DetailsTextCont,
  image: DetailsImgCont,
  coupon: DetailsCoupon,
}
</script>
<style lang="scss" scoped>
.detail-cont {
  padding: 80px 0;
  .container {
    max-width: 1200px;
  }
  .text-title {
    font-size: 20px;
    color: #000;
    margin-top: 30px;
  }
  .references-cont {
    margin-top: 10px;
    line-height: 1.4;
    .references-title {
      font-size: 16px;
    }
    .references-txt {
      font-size: 14px;
      color: #999;
      margin-top: 10px;
      line-height: 1.5;
    }
  }
}
@media (max-width: 768px) {
  .detail-cont {
    padding: 60px 0;
    .text-title {
      font-size: 16px;
    }
  }
}
</style>
