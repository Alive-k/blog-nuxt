<template>
  <UiBreadcrumb style="background: #f9f9f9" :noBorder="true" />
  <section>
    <div class="authors-detail">
      <div class="container">
        <div class="authors-cont">
          <div class="authors-left">
            <div class="authors-img">
              <img :src="info.author?.head_image" alt="" class="img" />
            </div>
          </div>
          <div class="authors-right">
            <div class="authors-info">
              <h1 class="authors-title">{{ info.author?.name }}</h1>
              <p class="authors-desc">
                {{ info.author?.job_title }}
              </p>
              <div class="authors-share">
                <UiSocial :list="share" />
              </div>
            </div>
            <p class="authors-det">
              {{ info.author?.profile }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <ListBox style="background: #fbfaf4" :data="{ title: '', list: info.list }" />
  <UiPagination
    style="background: #fbfaf4; padding-bottom: 60px"
    :pageInfo="pageInfo"
    @pageList="pageList"
  />
  <Subscribe />
</template>
<script setup>
const route = useRoute()
const pageInfo = ref({
  size: 8,
  index: 1,
  total: 0,
})
if (route.query.page_index || route.query.page_size) {
  pageInfo.value.index = route.query.page_index || 1
  pageInfo.value.size = route.query.page_size || 8
}
const info = ref({})
// const author = ref({})
// LogoFacebook，LogoTwitter，LogoInstagram ，LogoLinkedin，LogoPinterest，LogoYoutube，LogoTiktok
const share = ref([])
// 获取数据
const getData = async (isWeb = false) => {
  const { data, page } = await useAuthorDetailApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    author_alias: route.query.author_alias,
    isWeb,
  })
  info.value = data
  // pageInfo.value.size = page.page_size
  pageInfo.value.total = page.total_number
  const {
    LogoFacebook,
    LogoInstagram,
    LogoLinkedin,
    LogoPinterest,
    LogoTiktok,
    LogoTwitter,
    LogoYoutube,
  } = data?.author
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
}
getData()
const pageList = (index) => {
  const query = { ...route.query, pag_index: index }
  navigateTo({ path: route.fullPath, query })
}
watch(
  () => route.query,
  () => {
    if (route.query.page_index) {
      pageInfo.value.index = route.query.page_index * 1
    }
    getData(true)
  }
)
</script>
<style lang="scss" scoped>
.authors-detail {
  padding: 80px 0 100px 0;
  .container {
    max-width: 1400px;
  }
  .authors-cont {
    display: flex;
    align-items: center;
    gap: 45px;
    .authors-left {
      flex-shrink: 0;
    }
    .authors-img {
      width: 220px;
      height: 220px;
      border-radius: 50%;
      border: 1px solid #c4bcb2;
      overflow: hidden;
      .img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    .authors-right {
      flex: 1;
      display: flex;
      .authors-info {
        flex: 1;
        padding-right: 50px;
        border-right: 1px solid #c4bcb2;
        .authors-title {
          font-size: 30px;
          color: #000;
          line-height: 1;
        }

        .authors-desc {
          font-size: 16px;
          color: #848484;
          line-height: 1.5;
          margin-top: 10px;
        }
        .authors-share {
          margin-top: 30px;
        }
      }

      .authors-det {
        padding-left: 50px;
        width: 64.25%;
        font-size: 14px;
        color: #848484;
        line-height: 1.28;
      }
    }
  }
}

@media (max-width: 991px) {
  .authors-detail {
    padding: 60px 0;
    .authors-cont {
      flex-direction: column;
      gap: 20px;
      .authors-right {
        flex-direction: column;
        .authors-info {
          padding-right: 0;
          border: 0;
          text-align: center;
          .authors-title {
            font-size: 20px;
          }
          .authors-desc {
            font-size: 14px;
          }
          .authors-share {
            margin-top: 15px;

            .social-share {
              justify-content: center;
            }
          }
        }
        gap: 20px;
        .authors-det {
          width: 100%;
          padding-left: 0;
          text-align: center;
        }
      }
    }
  }
}
</style>
