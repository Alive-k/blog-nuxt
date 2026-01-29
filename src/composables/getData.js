// composables/getData.ts
// import type { NitroFetchRequest } from 'nitropack';
// import { FetchOptions } from 'ofetch';
// import { showToast, showLoadingToast, closeToast } from 'vant';

// interface Params {
//   url: NitroFetchRequest;
//   opts: FetchOptions;
//   method?: 'get' | 'post';
//   contentType: 'application/x-www-form-urlencoded' | 'application/json';
// }

let loadingCount = 0

// 转换动态接口，兼容类似'/article/:id'这样的动态接口
const replacePathVariables = (url, params = {}) => {
  if (Object.keys(params).length === 0) {
    return url
  }
  const regex = /\/:(\w+)/gm
  let formattedURL = url
  let m = regex.exec(formattedURL)
  while (m) {
    if (m.index === regex.lastIndex) {
      regex.lastIndex += 1
    }
    if (params[m[1]] === undefined) {
      throw new Error(`"${m[1]}" is not provided in params`)
    }
    formattedURL = formattedURL.replace(`:${m[1]}`, params[m[1]])
    delete params[m[1]]
    m = regex.exec(formattedURL)
  }
  return formattedURL
}

export async function getFetchData({
  url,
  opts,
  method = 'get',
  contentType = 'application/json',
}) {
  // console.log('========== start request ==========')

  const config = useRuntimeConfig()

  const requestURL = replacePathVariables(url, opts)

  // console.log(">>>>> method = ", method)
  // console.log(config.public.apiBase)
  // console.log("url = ", url)
  // console.log("requestURL = ", requestURL)
  // console.log(JSON.stringify(opts))
  // console.log("curl -XPOST " + config.public.apiBase + url + " -d " + JSON.stringify(opts))

  if (opts?.isWeb) {
    return await $fetch(config.public.apiBase + requestURL, {
      body: opts,
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((res) => {
        // console.log("\nthen((res)) = ", res)
        return res
      })
      .catch((err) => {
        return err
      })
  }

  const { data } = await useFetch(requestURL, {
    method,
    // ofetch库会自动识别请求地址，对于url已包含域名的请求不会再拼接baseURL
    baseURL: config.public.apiBase,
    // baseURL: '/api',
    // onRequest相当于请求拦截
    onRequest({ request, options }) {
      // 设置请求头
      options.headers = { 'Content-Type': contentType }
      // 设置请求参数
      if (method === 'post') {
        options.body = { ...opts }
      } else {
        options.query = { ...opts }
      }
      if (loadingCount === 0) {
        // showLoadingToast({ forbidClick: true });
      }
      loadingCount++
    },
    // onResponse相当于响应拦截
    onResponse({ response }) {
      // 处理响应数据
      loadingCount--
      if (loadingCount === 0) {
        // closeToast();
      }
      if (response._data.error) {
        console.warn(
          '=== error url: ',
          url,
          '\n params:',
          opts,
          '\n response:',
          response._data
        )
        // showToast(response._data.message);
        msgUtil.$message.error(response._data.message)
      } else {
        return response
      }
    },
    onRequestError({ request, options, error }) {
      // 处理请求错误
      // console.warn('request error', error);
      // showToast('Request Error');
      msgUtil.$message.error('Request Error')
    },
    onResponseError({ request, response, options }) {
      // 处理响应错误
      // console.warn('request error', response);
      // showToast('Request Error');
      msgUtil.$message.error('Request Error')
    },
  })
  // 这里data本身是个ref对象，将其内部值抛出去方便调用时获得数据。
  // console.log("api ret data: ", data.value)
  return data.value
}
