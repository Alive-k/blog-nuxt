<template>
  <UiBreadcrumb style="background: #f9f9f9" :noBorder="true" />
  <div class="list-f">
    <div class="container">
      <UiCategorize :list="categoryList" @operate="goToUrl" />
    </div>
  </div>
  <!-- 文章列表 -->
  <template v-if="articleList.length">
    <ListBox :data="{ title: '', list: articleList }" />
  </template>
  <!-- 评论列表 -->
  <template v-if="reviewsInfo.list?.length">
    <Reviews :info="reviewsInfo" />
  </template>
  <!-- 产品列表 -->
  <template v-if="productInfo.list?.length">
    <Product :info="productInfo" />
  </template>
  <!-- 作者列表 -->
  <template v-if="authorsInfo.list?.length">
    <Authors :info="authorsInfo" />
  </template>
  <!-- 词汇列表 -->
  <div class="glossary-box" v-if="glossaryList.length">
    <div class="container">
      <ul class="glossary-b">
        <li
          class="glossary-b-li"
          :id="item.title"
          v-for="(item, index) in glossaryList"
          :key="index"
        >
          <h3 class="glossary-l">{{ item.title }}</h3>
          <ul class="glossary-s">
            <li
              class="glossary-s-li"
              v-for="(sitem, sindex) in item.list"
              :key="sindex"
            >
              <nuxt-link :to="sitem[useDevStr('article_uri')]">
                <h3 class="glossary-s-title">
                  {{ sitem.title }}
                </h3>
              </nuxt-link>
              <p class="glossary-s-p">
                {{ sitem.simple_description }}
              </p>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </div>
  <!-- 分页 -->
  <template v-if="glossaryList.length == 0">
    <UiPagination
      style="padding-bottom: 60px"
      :pageInfo="pageInfo"
      @pageList="pageList"
    />
  </template>

  <div class="empty-b" v-if="noData">
    <n-empty :description="noData"> </n-empty>
  </div>
  <div class="bottom-padding"></div>
</template>
<script setup>
const route = useRoute()
const router = useRouter()
const pageInfo = ref({
  size: 10,
  index: 1,
  total: 0,
})
const noData = ref('')
const apiname = ref('') //api name
const categoryList = ref([]) //分类
const articleList = ref([]) //文章列表
const reviewsInfo = ref({ list: [] }) //评论
const productInfo = ref({}) //产品列表
const authorsInfo = ref({}) //作者列表
const glossaryList = ref([]) //词汇列表
// 第一步获取分类
const getData = async () => {
  const { data } = await usePageInfoSearchApi({
    keyword: route.query.keyword || 'a',
  })
  if (data.category_list.length) {
    let name = data.category_list[0].name
    // let name = 'reviews' //reviews product author glossary
    categoryList.value = data.category_list.map((item) => {
      item.value = item.name
      return item
    })
    apiname.value = name
    getList(apiNode, apiNode[name] ? name : 'article')
    // getList(apiNode, name)
  } else {
    noData.value = data.text.NoResults.value
  }
}
getData()

// const { oneInfo, twoInfo, page, nameApi, errorTxt } = useAsyncData(
//   'data',
//   async () => {
//     const { data } = await usePageInfoSearchApi({
//       keyword: route.query.keyword || 'a',
//     })
//     // console.log(data.category_list.length)
//     if (data.category_list.length) {
//       console.log(data.category_list)
//       // let name = data.category_list[0].name
//       let name = 'reviews' //reviews product author glossary
//       categoryList.value = data.category_list.map((item) => {
//         item.value = item.name
//         return item
//       })
//       apiname.value = name
//       // console.log(categoryList)
//       // getList(apiNode, apiNode[name] ? name : 'article')
//       // getList(apiNode, name)
//       const { data: info, page } = await apiNode[name]({
//         page_info: {
//           page_size: pageInfo.value.size,
//           page_index: pageInfo.value.index,
//         },
//         keyword: route.query.keyword || 'a',
//         category_id: route.query.category_id || null,
//       })
//       // console.log(name, info, page)
//       // processData(name, info, page)
//       return { oneInfo: categoryList, twoInfo: info, page, nameApi: name }
//     } else {
//       return { errorTxt: data.text.NoResults.value }
//     }
//   }
// )
// console.log('twoInfo', oneInfo)
// categoryList.value = oneInfo

const apiNode = {
  reviews: useCommentSearchResultApi,
  products: useProductListApi,
  author: useAuthorListApi,
  glossary: useGlossaryApi,
  article: useArticleSearchResultApi,
}

const apiWeb = {
  reviews: useCommentSearchApi,
  products: useProductSearchApi,
  author: useAuthorSearchApi,
  glossary: useGlossarySearchApi,
  article: useArticleSearchApi,
}

// 第二步请求数据 (服务端)
const getList = async (type, name) => {
  const param = {
    page_info: {
      page_size: pageInfo.value.size,
      page_index: pageInfo.value.index,
    },
    keyword: route.query.keyword,
  }
  if (name == 'article') {
    param.category_id = route.query.category_id * 1 || null
  }
  const { data, page } = await type[name](param)
  // console.log(name, data, page)
  processData(name, data, page)
}

const transformedData = (data) => {
  return Object.keys(data).map((key) => ({
    title: key,
    list: data[key],
  }))
}
const processData = (name, data, page) => {
  if (name == 'article') {
    articleList.value = data.list || []
  }
  if (name == 'reviews') {
    reviewsInfo.value = {
      title: data.text?.TextTitle?.value,
      list: data.comment || [],
    }
  }
  if (name == 'product') {
    productInfo.value = {
      title: data.text?.ListTitle?.value,
      list: data.products || [],
    }
  }
  if (name == 'author') {
    authorsInfo.value = data
  }
  if (name == 'glossary') {
    glossaryList.value = transformedData(data.ArticleList)
  }
  if (page) {
    pageInfo.value.total = page.total_number || 0
  }
}

// 第二步请求数据 (用户点击分页)
const pageList = (index) => {
  pageInfo.value.index = index
  getList(apiWeb, apiWeb[apiname.value] ? apiname.value : 'article')
}

const goToUrl = (item) => {
  router.push(item[useDevStr('uri')])
}

// - 搜商品
// 服务端 useProductListApi()
// 用户点击分页 useProductSearchApi()

// - 搜作者
// 服务端 useAuthorListApi()
// 用户点击分页 useAuthorSearchApi()

// - 搜glossary
// 服务端 useGlossaryApi()
// 用户点击分页 useGlossarySearchApi()

// - 搜文章
// 服务端 useArticleSearchResultApi()
// 用户点击分页 useArticleSearchApi()

// - 搜评论
// 服务端 useCommentSearchResultApi()
// 用户点击分页 useCommentSearchApi()
</script>
<style lang="scss" scoped>
.bottom-padding {
  padding-bottom: 50px;
}
.list-f {
  padding-top: 50px;
}
.empty-b {
  padding: 80px 0;
}
.glossary-box {
  padding-top: 60px;
  .glossary-b-li {
    border-bottom: 1px solid #bfb6ab;
    margin-bottom: 48px;
    padding-bottom: 50px;
    &:last-child {
      border: 0;
      padding-bottom: 0;
      margin-bottom: 0;
    }
  }
  .glossary-l {
    font-size: 50px;
    color: #000;
    line-height: 1;
  }
  .glossary-s-li {
    padding-top: 50px;
    .glossary-s-title {
      font-size: 30px;
      color: #000;
      line-height: 1;
    }
    .glossary-s-p {
      font-size: 18px;
      color: #848484;
      line-height: 1.4;
      margin-top: 30px;
    }
  }
}

@media (max-width: 991px) {
  .glossary-box {
    padding-top: 50px;
    .glossary-b-li {
      margin-bottom: 30px;
      padding-bottom: 30px;
    }
    .glossary-l {
      font-size: 28px;
      color: #000;
      line-height: 1;
    }
    .glossary-s-li {
      padding-top: 20px;
      .glossary-s-title {
        font-size: 22px;
        color: #000;
        line-height: 1;
      }
      .glossary-s-p {
        font-size: 14px;
        color: #848484;
        line-height: 1.4;
        margin-top: 10px;
      }
    }
  }
}
</style>
