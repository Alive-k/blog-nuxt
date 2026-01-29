<template>
  <div></div>
  UIS20-UK&DE 新品预售活动页 UIS20-UK&DE 新品商详页 UIS20-UK&DE
  新品预售拉新活动页 tw/hk ui20s产品页 tw/hk ui20s预售产品页 UK-男性脱毛广告页
  UK - 脱毛对比页 UK summer sale 活动页 tw/hk 港台66活动页
  <br />

  UK KOC页面 US Ulike Lab实验室页 us 气泡弹窗 tw 港台首页A10优化 tw/hk
  台湾香港白皇后页面修改
  <br />

  FR 详情页调整 tw 详细页优惠券修改 us 男士页面加车带折扣码 US 详情页翻译调整
  <div class="box">
    <template v-for="(item, index) in list" :key="index">
      <div class="img">
        {{ index }}
        <img :src="item" alt="" />
      </div>
    </template>
  </div>
</template>
<script setup>
const list = ref([
  'https://blog.ulike.com/beauty-site-resource/images/about-us.jpg', //0
  'https://blog.ulike.com/beauty-site-resource/images/articleDetail.jpg', //1
  'https://blog.ulike.com/beauty-site-resource/images/articlePage.jpg', //2
  'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-1.jpg', //3
  'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-2.jpg', //4
  'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-3.jpg', //5
  'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-4.jpg', //6
  'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-5.jpg', //7
  'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-6.jpg', //8
  'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-7.jpg', //9
  'https://blog.ulike.com/beauty-site-resource/images/commentPage.jpg', //10
  'https://blog.ulike.com/beauty-site-resource/images/homepage/banner/banner.jpg', //11
  'https://blog.ulike.com/beauty-site-resource/images/learn.jpg', //12
  'https://blog.ulike.com/beauty-site-resource/images/productList.jpg', //13
  'https://blog.ulike.com/beauty-site-resource/images/submit.jpg', //14
])
</script>
<style lang="scss" scoped>
.box {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  .img {
    width: 200px;
  }
}
</style>
