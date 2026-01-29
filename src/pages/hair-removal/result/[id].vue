<template>
  <InsideBanner :left="false" color="#fff" />
  <UiBreadcrumb />
  <ProductDetail :detail="detail" />
  <section>
    <div class="result-box">
      <div class="container">
        <h2 class="result-title">{{ text.CustomerReviews?.value }}</h2>
        <div class="result-info">
          <div class="result-li">
            {{ product_info.name + serial_info.name }}
          </div>
          <div class="result-li">
            {{ text.TextPrice?.value }} :
            <span class="font-weight">{{
              product_info.price_currency + product_info.price
            }}</span>
          </div>
          <div class="result-li">
            {{ text.TextShipping?.value }} :
            <span class="font-weight">{{ product_info.shipping_details }}</span>
          </div>
        </div>
        <div class="result-cont">
          <div class="result-top">
            <div class="result-left">
              <h3 class="result-h3">{{ text.OverallRating?.value }}</h3>
              <div class="result-rat">
                {{ product_info.star.toFixed(1) || 0.0 }}
                <n-rate
                  readonly
                  :default-value="product_info.star"
                  :size="28"
                  color="#e0004d"
                />
              </div>
              <div class="result-text">
                {{ text.BaseOn?.value }} ({{ page.total_number }})
                {{ text.review?.value }}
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
                    :percentage="(product_info.star_1 / 999) * 100"
                  >
                    ({{ product_info.star_1 }})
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
                    :percentage="(product_info.star_2 / 999) * 100"
                  >
                    ({{ product_info.star_2 }})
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
                    :percentage="(product_info.star_3 / 999) * 100"
                  >
                    ({{ product_info.star_3 }})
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
                    :percentage="(product_info.star_4 / 999) * 100"
                  >
                    ({{ product_info.star_4 }})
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
                    :percentage="(product_info.star_5 / 999) * 100"
                  >
                    ({{ product_info.star_5 }})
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
              >
                <div class="select-label">
                  {{ filterVal || text.TextSort?.value }}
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
              >
                <div class="select-label">
                  {{ filterVal1 || text.FilterByRating.value }}
                  <n-icon>
                    <ChevronDownOutline />
                  </n-icon>
                </div>
              </n-popselect>
              <HorizontalScroll class="scroll-box">
                <div class="result-btn">
                  <n-button tertiary round>
                    {{ text.ReviewsWithImages?.value }} ({{
                      product_info.comment_with_images_num
                    }})
                  </n-button>
                  <n-button tertiary round>
                    {{ text.Painless?.value }} ({{
                      product_info.express_painless_num
                    }})
                  </n-button>
                  <n-button tertiary round>
                    {{ text.safe?.value }} ({{ product_info.express_safe_num }})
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
              v-for="(item, index) in comments"
              :key="index"
              :itemData="item"
              :readMoreText="text.TextReadMore?.value"
            />
          </div>
          <div class="result-more">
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
</template>
<script setup>
import { ChevronDownOutline, Search } from '@vicons/ionicons5'
const keyword = ref('')
const percentage = ref(90)
const filterVal = ref('')
const filterVal1 = ref('')
const filter = ref([])
const filter1 = ref([])

// 获取数据
const { data, page } = await useProductDetailApi({
  product_alias: 'ulike-air-10',
})
const {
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

// 顶部产品信息
const detail = {
  main_image,
  reviews: text?.review?.value,
  read_num: product_article.read_num,
  title: product_info.name,
  star: product_info.star,
  rendered_content: product_article.rendered_content,
}

// 下拉1
filter.value = [
  {
    label: text.ReleaseTimeASC.value,
    value: text.ReleaseTimeASC.value,
  },
  {
    label: text.ReleaseTimeDESC.value,
    value: text.ReleaseTimeDESC.value,
  },
  {
    label: text.HelpfulNumASC.value,
    value: text.HelpfulNumASC.value,
  },
  {
    label: text.HelpfulNumDesc.value,
    value: text.HelpfulNumDesc.value,
  },
]

// 下拉2
filter1.value = [
  {
    label: '1 ' + text.star.value,
    value: '1 ' + text.star.value,
  },
  {
    label: '2 ' + text.star.value,
    value: '2 ' + text.star.value,
  },
  {
    label: '3 ' + text.star.value,
    value: '3 ' + text.star.value,
  },
  {
    label: '4 ' + text.star.value,
    value: '4 ' + text.star.value,
  },
  {
    label: '5 ' + text.star.value,
    value: '5 ' + text.star.value,
  },
]

let handleSearch = () => {
  navigateTo({
    name: 'search-type-page',
    params: {
      type: 'course',
      page: 1,
    },
    query: {
      keyword: keyword.value,
    },
  })
}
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
