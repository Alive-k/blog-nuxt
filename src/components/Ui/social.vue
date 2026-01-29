<template>
  <ul class="social-share" v-if="list.length">
    <template v-for="(item, index) in list" :key="index">
      <li v-if="item.iconUrl">
        <nuxt-link :to="item.iconUrl" target="_blank">
          <n-icon>
            <component :is="icons[item.iconDark]" class="icon" />
          </n-icon>
        </nuxt-link>
      </li>
    </template>
  </ul>
</template>
<script setup>
import {
  LogoTiktok,
  LogoFacebook,
  LogoTwitter,
  LogoInstagram,
  LogoLinkedin,
  LogoPinterest,
  LogoYoutube,
} from '@vicons/ionicons5'
defineProps({
  list: {
    type: Array,
    default: () => [],
  },
})
const icons = {
  LogoTiktok,
  LogoFacebook,
  LogoTwitter,
  LogoInstagram,
  LogoLinkedin,
  LogoPinterest,
  LogoYoutube,
}
</script>
<style lang="scss" scoped>
.social-share {
  display: flex;
  gap: 13px;
  li {
    // width: 45px;
    // height: 45px;
    font-size: 30px;
    line-height: 1;
  }
  a {
    display: block;
    // align-items: center;
    // justify-content: center;
    // width: 45px;
    // height: 45px;
    .img {
      width: 45px;
      height: 45px;
    }
    .u-hover-show {
      display: none;
    }
    &:hover {
      .u-hover-show {
        display: block;
      }
      .u-hover-hide {
        display: none;
      }
    }
  }
}
</style>
