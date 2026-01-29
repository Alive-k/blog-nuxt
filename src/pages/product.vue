<template>
  <InsideBanner :info="bannerInfo" :left="false" color="#fff" />
  <UiBreadcrumb />
  <ProductDetail :detail="detail" />
  <section>
    <div class="result-box">
      <div class="container">
        <h2 class="result-title">{{ text.CustomerReviews?.value }}</h2>
        <div class="result-info">
          <div class="result-li">
            {{ productInfo.name + serial_info.name }}
          </div>
          <div class="result-li">
            {{ text.TextPrice?.value }} :
            <span class="font-weight">{{
              productInfo.price_currency + productInfo.price
            }}</span>
          </div>
          <div class="result-li">
            {{ text.TextShipping?.value }} :
            <span class="font-weight">{{ productInfo.shipping_details }}</span>
          </div>
        </div>
        <div class="result-cont">
          <div class="result-top">
            <div class="result-left">
              <h3 class="result-h3">{{ text.OverallRating?.value }}</h3>
              <div class="result-rat">
                {{ productInfo.star.toFixed(1) || 0.0 }}
                <n-rate
                  readonly
                  :default-value="productInfo.star"
                  :size="28"
                  color="#e0004d"
                />
              </div>
              <div class="result-text">
                {{ text.BaseOn?.value }} ({{ page.total_number }})
                {{ text.review?.value }}
              </div>
              <div class="left-btn">
                <n-button type="primary" round @click="showModal = true">
                  <template #icon>
                    <n-icon>
                      <Compose24Filled />
                    </n-icon>
                  </template>
                  {{ text.WriteAReview?.value }}
                </n-button>
              </div>
            </div>
            <div class="result-right">
              <ul class="result-ul">
                <li>
                  <span> 5 </span>
                  <n-rate
                    readonly
                    :default-value="1"
                    :count="1"
                    color="#e0004d"
                  />
                  <n-progress
                    type="line"
                    color="#e0004d"
                    :percentage="(productInfo.star_1 / 999) * 100"
                  >
                    ({{ productInfo.star_1 }})
                  </n-progress>
                </li>
                <li>
                  <span>4</span>
                  <n-rate
                    readonly
                    :default-value="1"
                    :count="1"
                    color="#e0004d"
                  />
                  <n-progress
                    type="line"
                    color="#e0004d"
                    :percentage="(productInfo.star_2 / 999) * 100"
                  >
                    ({{ productInfo.star_2 }})
                  </n-progress>
                </li>
                <li>
                  <span>3</span>
                  <n-rate
                    readonly
                    :default-value="1"
                    :count="1"
                    color="#e0004d"
                  />
                  <n-progress
                    type="line"
                    color="#e0004d"
                    :percentage="(productInfo.star_3 / 999) * 100"
                  >
                    ({{ productInfo.star_3 }})
                  </n-progress>
                </li>
                <li>
                  <span> 2</span>
                  <n-rate
                    readonly
                    :default-value="1"
                    :count="1"
                    color="#e0004d"
                  />
                  <n-progress
                    type="line"
                    color="#e0004d"
                    :percentage="(productInfo.star_4 / 999) * 100"
                  >
                    ({{ productInfo.star_4 }})
                  </n-progress>
                </li>
                <li>
                  <span>1</span>
                  <n-rate
                    readonly
                    :default-value="1"
                    :count="1"
                    color="#e0004d"
                  />
                  <n-progress
                    type="line"
                    color="#e0004d"
                    :percentage="(productInfo.star_5 / 999) * 100"
                  >
                    ({{ productInfo.star_5 }})
                  </n-progress>
                </li>
              </ul>
            </div>
          </div>
          <div class="result-filters">
            <div class="result-filter-left">
              <n-popselect
                v-model:value="filterVal"
                :options="filter"
                size="medium"
                scrollable
                :on-update:value="
                  (val, label) => {
                    filterVal = val
                    filterValTxt = label.label
                    handleSearch()
                  }
                "
              >
                <div class="select-label">
                  {{ filterValTxt || text.TextSort?.value }}
                  <n-icon>
                    <ChevronDownOutline />
                  </n-icon>
                </div>
              </n-popselect>
              <n-popselect
                v-model:value="filterVal1"
                :options="filter1"
                size="medium"
                scrollable
                :on-update:value="
                  (val, label) => {
                    filterVal1 = val
                    filterValTxt1 = label.label
                    handleSearch()
                  }
                "
              >
                <div class="select-label">
                  {{ filterValTxt1 || text.FilterByRating.value }}
                  <n-icon>
                    <ChevronDownOutline />
                  </n-icon>
                </div>
              </n-popselect>
              <HorizontalScroll class="scroll-box">
                <div class="result-btn">
                  <n-button
                    tertiary
                    round
                    @click="changePam('with_image', param.with_image)"
                    :class="{ ['active']: param.with_image }"
                  >
                    {{ text.ReviewsWithImages?.value }} ({{
                      productInfo.comment_with_images_num
                    }})
                  </n-button>
                  <n-button
                    tertiary
                    round
                    @click="changePam('painless', param.painless)"
                    :class="{ ['active']: param.painless }"
                  >
                    {{ text.Painless?.value }} ({{
                      productInfo.express_painless_num
                    }})
                  </n-button>
                  <n-button
                    tertiary
                    round
                    @click="changePam('safe', param.safe)"
                    :class="{ ['active']: param.safe }"
                  >
                    {{ text.safe?.value }} ({{ productInfo.express_safe_num }})
                  </n-button>
                </div>
              </HorizontalScroll>
            </div>
            <div class="result-filter-search">
              <n-input-group class="search-input">
                <n-input
                  :bordered="false"
                  v-model:value="keyword"
                  :placeholder="text.TextSearchReviews?.value"
                  @keyup=""
                />
                <n-button :bordered="false" @click="handleSearch">
                  <n-icon>
                    <Search />
                  </n-icon>
                </n-button>
              </n-input-group>
            </div>
          </div>
          <div class="result-list">
            <UiResultItem
              v-for="(item, index) in commentsList"
              :key="index"
              :itemData="item"
              :readMoreText="text.TextReadMore?.value"
            />
          </div>
          <div class="result-more" @click="readMore">
            <n-button type="primary" round>
              {{ text.TextShowMore?.value }}
            </n-button>
          </div>
        </div>
      </div>
    </div>
  </section>
  <ListBox
    :data="{ title: text.TextRelatedArticles?.value, list: article_list }"
  />
  <Subscribe topSmall />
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
          <n-form-item path="star" label="star">
            <n-rate :value="model.star" color="#e0004d" />
          </n-form-item>
          <n-form-item path="content" :label="comText.CommentComment?.value">
            <n-input
              type="textarea"
              v-model:value="model.content"
              :placeholder="comText.CommentComment?.value"
            />
          </n-form-item>
          <n-form-item path="nickname" :label="comText.Nickname.value">
            <n-input
              v-model:value="model.nickname"
              :placeholder="comText.Nickname.value"
            />
          </n-form-item>
          <div>
            <n-button round type="primary" @click="commentWrite">
              {{ comText.CommentPostComment?.value }}
            </n-button>
          </div>
        </n-form>
      </div>
    </n-card>
  </n-modal>
</template>
<script setup>
import { Compose24Filled } from '@vicons/fluent'
import { ChevronDownOutline, Search, Close } from '@vicons/ionicons5'
// 通用数据
const common = useCommon()
// console.log(common.value)
const { text: comText } = common.value
const route = useRoute()
const keyword = ref('')
const filterVal = ref(0)
const filterVal1 = ref(0)
const filterValTxt = ref('')
const filterValTxt1 = ref('')
const filter = ref([])
const filter1 = ref([])
const bannerInfo = ref({
  pcImg: 'https://blog.ulike.com/beauty-site-resource/images/articleDetail.jpg',
  mImg: 'https://blog.ulike.com/beauty-site-resource/images/banner-mobile/home-banner-m-6.jpg',
  title: 'Ulike Air Hair Removat Product Guides',
  desc: '',
})
const param = ref({
  with_image: 0,
  painless: 0,
  safe: 0,
})
const pageInfo = ref({
  size: 8,
  index: 1,
  total: 0,
})
const showModal = ref(false)
const model = ref({
  product_id: '',
  content: null,
  nickname: null,
  star: 5,
})
const rules = {
  content: [
    {
      required: true,
      trigger: ['input', 'blur'],
    },
  ],
  nickname: [
    {
      required: true,
      trigger: ['input', 'blur'],
    },
  ],
}

// 评论
const formRef = ref(null)
const commentWrite = async (e) => {
  e.preventDefault()
  formRef.value?.validate(async (errors) => {
    if (!errors) {
      const { error_code, error_tips } = await useCommentWriteApi(model.value)
      if (error_code == 0) {
        showModal.value = false
      }
      // msgUtil.$message[error_code == 0 ? 'success' : 'error'](error_tips)
    }
  })
}

const commentsList = ref([])
const productInfo = ref({})
// 获取数据
const { data, page } = await useProductDetailApi({
  product_alias: route.query.product_alias,
})
let {
  article_list,
  brand_info,
  comments,
  main_image,
  product_article,
  product_info,
  reviews,
  serial_info,
  text,
} = data
productInfo.value = product_info
commentsList.value = comments
model.value.product_id = productInfo.value.id
console.log(page)

// 顶部产品信息
const detail = {
  main_image,
  reviews: text?.review?.value,
  read_num: product_article.read_num,
  title: productInfo.value.name,
  star: productInfo.value.star,
  rendered_content: product_article.rendered_content,
}

const changePam = (label, val) => {
  param.value[label] = val == 0 ? 1 : 0

  handleSearch()
}

// 搜索
const handleSearch = async () => {
  pageInfo.value.index = 1
  userGetData()
}

const userGetData = async (isPush = false, isWeb = false) => {
  const { data, page } = await useProductDetailApi({
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    product_alias: route.query.product_alias,
    keyword: keyword.value,
    star_level: filterVal1.value,
    order_by_published_at: filterVal.value < 3 ? filterVal.value : 0,
    order_by_like_num: filterVal.value > 2 ? filterVal.value - 2 : 0,
    ...param.value,
    isWeb,
  })
  product_info = data.product_info
  text = data.text
  commentsList.value = isPush
    ? [...commentsList.value, ...data.comments]
    : data.comments
}

// 加载更多
const readMore = () => {
  pageInfo.value.index++
  userGetData(true, true)
}

// 下拉1
filter.value = [
  {
    label: text.ReleaseTimeASC.value,
    value: 2,
  },
  {
    label: text.ReleaseTimeDESC.value,
    value: 1,
  },
  {
    label: text.HelpfulNumASC.value,
    value: 4,
  },
  {
    label: text.HelpfulNumDesc.value,
    value: 3,
  },
]

// 下拉2
filter1.value = [
  {
    label: '1 ' + text.star.value,
    value: 1,
  },
  {
    label: '2 ' + text.star.value,
    value: 2,
  },
  {
    label: '3 ' + text.star.value,
    value: 3,
  },
  {
    label: '4 ' + text.star.value,
    value: 4,
  },
  {
    label: '5 ' + text.star.value,
    value: 5,
  },
]
</script>
<style>
.n-base-select-menu {
  border-radius: 10px;
}
</style>
<style lang="scss" scoped>
.result-box {
  padding: 70px 0;
  background: #fbfaf4;
  .container {
    max-width: 1520px;
  }
  .result-title {
    font-size: 40px;
    color: #000;
    line-height: 1;
    text-align: center;
  }
  .result-info {
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 20px;
    color: #000;
    line-height: 1;
    gap: 15px;
    margin-top: 45px;
    .result-li {
      border-right: 1px solid #bfb6ab;
      padding-right: 15px;
      &:last-child {
        border: 0;
        padding-right: 0;
      }
    }
  }
  .result-cont {
    margin-top: 50px;
    background: #fff;
    border: 1px solid #bfb6ab;
    border-radius: 10px;
    padding-bottom: 60px;
  }
  .result-top {
    display: flex;
    border-bottom: 1px solid #bfb6ab;
    .result-left {
      width: 520px;
      padding: 38px;
      border-right: 1px solid #bfb6ab;
    }
    .left-btn {
      margin-top: 20px;
    }
    .result-h3 {
      font-size: 50px;
      color: #000;
      line-height: 1;
    }
    .result-rat {
      font-size: 30px;
      color: #000;
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 10px;
    }
    .result-text {
      font-size: 14px;
      color: #848484;
      line-height: 1;
      margin-top: 10px;
    }
    .result-right {
      flex: 1;
      padding: 38px 70px;
    }
    ul {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    li {
      display: flex;
      align-items: center;
      gap: 10px;
      span {
        font-size: 18px;
        color: #000;
        width: 15px;
        text-align: center;
      }
      :deep(.n-progress.n-progress--line .n-progress-custom-content) {
        margin-left: 10px;
        width: 34px;
      }
    }
  }
  .result-filters {
    position: sticky;
    top: 80px;
    z-index: 9;
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 20px 44px;
    border-bottom: 1px solid #bfb6ab;
    background: #fff;
    .result-filter-left {
      // flex: 1;
      display: flex;
      align-items: center;
      gap: 30px;
      width: calc(100% - 255px);
    }
    .select-label {
      font-size: 16px;
      color: #000;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      flex-shrink: 0;
      &:hover {
        .n-icon {
          transform: rotate(180deg);
        }
      }
      .n-icon {
        transition: all 0.3s ease;
      }
    }
    .result-btn {
      display: flex;
      gap: 12px;
      .active {
        background: #000;
        color: #fff;
      }
    }
    .scroll-box {
      flex: 1;
    }

    .search-input {
      width: 235px;
      height: 35px;
      border: 1px solid #bfb6ab;
      border-radius: 35px;
      overflow: hidden;
      :deep(.n-input-wrapper) {
        padding-right: 0;
      }
    }
  }
  .result-list {
    padding: 44px;
    display: flex;
    flex-wrap: wrap;
    gap: 44px;
  }
  .result-more {
    text-align: center;
    .n-button {
      height: 55px;
      font-size: 18px;
      padding: 0 60px;
      &:hover {
        opacity: 0.7;
      }
    }
  }
}
@media (max-width: 1300px) {
  .result-box {
    .result-top {
      .result-left {
        width: 360px;
        padding: 25px;
      }
      .result-h3 {
        font-size: 40px;
      }
      .result-rat {
        font-size: 24px;
        .n-rate {
          zoom: 0.9;
        }
      }
      .result-right {
        padding: 25px;
      }
    }
    .result-list {
      padding: 25px;
      gap: 30px;
    }
    .result-filters {
      padding: 20px 25px;
      .select-label {
        font-size: 14px;
      }
    }
  }
}
@media (max-width: 991px) {
  .result-box {
    padding: 50px 0;
    .result-title {
      font-size: 28px;
    }
    .result-info {
      font-size: 14px;
      gap: 10px;
      margin-top: 20px;
      flex-wrap: wrap;
    }
    .result-filters {
      // position: relative;
      top: 111px;
      flex-direction: column;
      .result-filter-left {
        width: 100%;
        flex-wrap: wrap;
        gap: 15px;
        .scroll-box {
          width: 100%;
          flex: none;
        }
      }
      .result-filter-search {
        position: absolute;
        right: 25px;
        top: 13px;
      }
    }
  }
}
@media (max-width: 768px) {
  .result-box {
    .result-top {
      flex-direction: column;
      .result-left {
        width: 100%;
        border-right: 0;
        border-bottom: 1px solid #bfb6ab;
        padding: 20px;
      }
      .result-h3 {
        font-size: 28px;
      }
      .result-rat {
        font-size: 18px;
        .n-rate {
          zoom: 0.7;
        }
      }
      li {
        gap: 5px;
        :deep(
            .n-progress
              .n-progress-graph
              .n-progress-graph-line
              .n-progress-graph-line-rail
          ) {
          --n-rail-height: 5px;
        }

        span {
          font-size: 16px;
        }
        .n-rate {
          zoom: 0.6;
        }
      }
      .result-right {
        padding: 20px;
      }
    }
    .result-more {
      .n-button {
        width: calc(100% - 48px);
        height: 45px;
        font-size: 14px;
        padding: 0 60px;
      }
    }
    .result-filters {
      padding: 20px;
      gap: 15px;

      .result-filter-left {
        justify-content: space-between;
      }
      .result-filter-search {
        position: relative;
        right: auto;
        top: auto;
        width: 100%;
      }
      .search-input {
        width: 100%;
      }
    }
    .result-list {
      padding: 20px;
      gap: 20px;
    }
  }
}
</style>
