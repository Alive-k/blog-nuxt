// 每个页面获取通用数据
export function useCommonDataApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/pageInfo/common`,
    opts,
    method: 'post',
  })
}

// 顶部广告
export function useAnnounceApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/announce/get`,
    opts,
    method: 'post',
  })
}

// 底部菜单
export function useMenuBottomApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/menu/bottom`,
    opts,
    method: 'post',
  })
}

// 获取面包屑数据
export function useBreadcrumbsApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/pageInfo/breadcrumbs`,
    opts,
    method: 'post',
  })
}

// 点赞
export function useLikeApi(opts = {}) {
  return getFetchData({
    url: '/api/comment/like',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}

// 订阅
export function useSubmitApi(opts = {}) {
  return getFetchData({
    url: '/api/subscribe/submit',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}

// 获取首页数据
export function useIndexDataApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/pageInfo/home`,
    opts,
    method: 'post',
  })
}

// 获取glossary数据
export function useGlossaryApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/glossary/articleList`,
    opts,
    method: 'post',
  })
}

// 获取glossary详情数据
export function useGlossaryDetailApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/glossary/detail`,
    opts,
    method: 'post',
  })
}

// 获取关于我们数据
export function useAboutApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/pageInfo/about`,
    method: 'post',
  })
}

// 获取author数据
export function useAuthorListApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/author/list`,
    opts,
    method: 'post',
  })
}

// 获取author detail数据
export function useAuthorDetailApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/author/detail`,
    opts,
    method: 'post',
  })
}

// 获取品牌产品列表数据
export function useProductBrandApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/product/brand`,
    opts,
    method: 'post',
  })
}
// 获取产品列表数据
export function useProductListApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/product/list`,
    opts,
    method: 'post',
  })
}

// 获取产品详情数据
export function useProductDetailApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/product/detail`,
    opts,
    method: 'post',
  })
}

// 评论反馈
export function useCommentFeedBackApi(opts) {
  return getFetchData({
    url: '/api/comment/feedBack',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}

// 写评论
export function useCommentWriteApi(opts) {
  return getFetchData({
    url: '/api/comment/write',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}

// 评论搜索  用户点击
export function useCommentSearchApi(opts) {
  return getFetchData({
    url: '/api/comment/search',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}

// 评论列表
export function useCommentSearchResultApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/comment/searchResult`,
    opts,
    method: 'post',
  })
}

// 获取文章详情数据
export function useArticleDetailApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/article/detail`,
    opts,
    method: 'post',
  })
}

// 反馈文章是否有用
export function useArticleHelpfulApi(opts) {
  return getFetchData({
    url: '/api/article/helpful',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}

// 获取分类详情数据
export function useCategoryDetailApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/category/detail`,
    opts,
    method: 'post',
  })
}

// 全局搜索 第一步
export function usePageInfoSearchApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/pageInfo/search`,
    opts,
    method: 'post',
  })
}

// 全局搜索 第二步
// - 搜商品 开始
// 服务端
// 同上面接口 useProductListApi()
// 用户点击分页
export function useProductSearchApi(opts) {
  return getFetchData({
    url: '/api/product/search',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}
// - 搜商品 结束

// - 搜作者 开始
// 服务端
// 同上面接口 useAuthorListApi()
// 用户点击分页
export function useAuthorSearchApi(opts) {
  return getFetchData({
    url: '/api/author/search',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}
// - 搜作者 结束

// - 搜glossary 开始
// 服务端
// 同上面接口 useGlossaryApi()
// 用户点击分页
export function useGlossarySearchApi(opts) {
  return getFetchData({
    url: '/api/glossary/search',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}
// - 搜glossary 结束

// - 搜文章 开始
// 服务端
export function useArticleSearchResultApi(opts = {}) {
  return getFetchData({
    url: `${opts.isWeb ? '/api' : '/inner'}/article/searchResult`,
    opts,
    method: 'post',
  })
}
// 用户点击分页
export function useArticleSearchApi(opts) {
  return getFetchData({
    url: '/api/article/search',
    opts: { ...opts, isWeb: true },
    method: 'post',
  })
}
// - 搜文章 结束

// - 搜评论 开始
// 服务端
// 同上面接口 useCommentSearchResultApi()
// 用户点击分页
// 同上面接口 useCommentSearchApi()
// - 搜评论 结束
