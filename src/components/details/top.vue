<template>
  <section>
    <div class="detail-top">
      <div class="detail-top-info">
        <div class="container">
          <h1 class="detail-top-title font-weight">
            {{ `${isglossary ? text.WhatExactlyIs?.value : ''} ${info.title}` }}
          </h1>
          <div class="detail-top-flex">
            <ul class="detail-top-tag">
              <li>
                {{
                  `${text?.MedicallyReviewedBy?.value || ''} ${info?.checker?.name || ''} ${text?.On?.value || ''} ${formatDate(info.checker_timestamp, 'yyyy-MM-dd')}`
                }}
              </li>
              <li v-if="false">5 mins read</li>
            </ul>
            <UiSocial :list="share" />
          </div>
        </div>
      </div>
      <div class="detail-top-user">
        <div class="container">
          <div class="detail-user-info">
            <div class="detail-user-left">
              <img
                class="head-image"
                :src="info.author?.head_image"
                alt=""
                v-if="info.author?.head_image"
              />
              <div class="detail-user-name">
                <p class="detail-user-t">{{ text.WrittenBy?.value || '' }}</p>
                <h4 class="detail-user-title">{{ info.author?.name || '' }}</h4>
              </div>
            </div>
            <div class="detail-user-right">
              <p class="detail-user-p">
                {{
                  `${text.PublishedOn?.value || ''} ${formatDate(info.published_timestamp, 'yyyy-MM-dd')} `
                }}
              </p>
              <p class="detail-user-p">
                {{
                  `${text.EditedBy?.value || ''} ${info.editor?.name || ''} ${text.UpdatedOn?.value || ''} ${formatDate(info.editor_timestamp, 'yyyy-MM-dd')}`
                }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
const props = defineProps({
  info: {
    type: Object,
    default: () => ({}),
  },
  text: {
    type: Object,
    default: () => ({}),
  },
  isglossary: {
    type: Boolean,
    default: false,
  },
})
const share = ref([])
const {
  LogoFacebook,
  LogoInstagram,
  LogoLinkedin,
  LogoPinterest,
  LogoTiktok,
  LogoTwitter,
  LogoYoutube,
} = props.info.author || {}
share.value = [
  {
    iconDark: 'LogoFacebook',
    iconUrl: LogoFacebook,
  },
  {
    iconDark: 'LogoTwitter',
    iconUrl: LogoTwitter,
  },
  {
    iconDark: 'LogoInstagram',
    iconUrl: LogoInstagram,
  },
  {
    iconDark: 'LogoLinkedin',
    iconUrl: LogoLinkedin,
  },
  {
    iconDark: 'LogoPinterest',
    iconUrl: LogoPinterest,
  },
  {
    iconDark: 'LogoYoutube',
    iconUrl: LogoYoutube,
  },
  {
    iconDark: 'LogoTiktok',
    iconUrl: LogoTiktok,
  },
]
</script>
<style lang="scss" scoped>
.detail-top {
  .container {
    max-width: 1400px;
  }
  .detail-top-info {
    padding: 65px 0 30px 0;
  }
  .detail-top-title {
    font-size: 50px;
    text-align: center;
    line-height: 1.12;
    color: #000;
    max-width: 950px;
    margin: 0 auto;
  }
  .detail-top-flex {
    display: flex;
    justify-content: space-between;
    margin-top: 70px;
    align-items: center;
  }
  .detail-top-tag {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
    li {
      font-size: 12px;
      color: #848484;
      line-height: 1;
      // height: 25px;
      padding: 6px 10px;
      text-align: center;
      border-radius: 25px;
      border: 1px solid #bfb6ab;
    }
  }

  .detail-top-user {
    padding: 25px 0;
    border-top: 1px solid #bfb6ab;
    border-bottom: 1px solid #bfb6ab;
    .detail-user-info {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }
    .detail-user-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .head-image {
      width: 40px;
      height: 40px;
      border-radius: 50%;
    }
    .detail-user-t {
      color: #848484;
      font-size: 14px;
      line-height: 1;
    }
    .detail-user-title {
      font-size: 16px;
      line-height: 1.3;
    }
    .detail-user-p {
      font-size: 12px;
      color: #848484;
      line-height: 1.3;
      text-align: right;
    }
  }
}

@media (max-width: 991px) {
  .detail-top {
    .detail-top-info {
      padding: 40px 0;
    }
    .detail-top-title {
      font-size: 28px;
    }
    .detail-top-flex {
      margin-top: 30px;
    }
  }
}
@media (max-width: 768px) {
  .detail-top {
    .detail-top-flex {
      flex-direction: column;
      gap: 10px;
      // align-items: flex-start;
    }
    .detail-top-tag {
      flex-wrap: wrap;
      gap: 10px;
    }
    .detail-top-user {
      .detail-user-info {
        flex-direction: column;
        align-items: flex-start;
        gap: 15px;
        .detail-user-p {
          text-align: left;
        }
      }
    }
  }
}
</style>
