import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { NaiveUiResolver } from 'unplugin-vue-components/resolvers'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devServer: {
    host: '0.0.0.0',
    port: 3000,
  },
  app: {
    head: {
      title: 'Ulike Blog Home',
      link: [
        {
          rel: 'icon',
          type: 'images/x-icon',
          href: 'https://www.ulike.com/cdn/shop/files/1_1a578f68-392b-4498-a56e-f707062780ae_96x96.svg',
        },
      ],
      script: [
        // {src: "导入需要的内容文件", type: "text/javascript" },
      ],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
    },
    // pageTransition: { name: 'page', mode: 'out-in' }
  },
  srcDir: 'src/',
  devtools: { enabled: false },
  modules: ['@vueuse/nuxt', 'nuxtjs-naive-ui'],
  components: true,
  build: {
    transpile:
      process.env.NODE_ENV === 'production'
        ? [
            'naive-ui',
            'vueuc',
            '@css-render/vue3-ssr',
            '@juggle/resize-observer',
            'date-fns',
            '@css-render/plugin-bem',
          ]
        : ['@juggle/resize-observer'],
  },
  vite: {
    plugins: [
      Components({
        dts: true,
        resolvers: [NaiveUiResolver()], // Automatically register all components in the `components` directory
      }),
    ],
    esbuild: {
      drop:
        process.env.NUXT_NODE_ENV == 'production'
          ? ['console', 'debugger']
          : [], //移除调试代码
    },
  },
  plugins: ['plugins/directives.js', 'plugins/naive-ui.js'],
  css: ['~/assets/styles/style.scss'],
  runtimeConfig: {
    // apiSecret 只能在服务器端上访问
    apiSecret: '123',
    // public 命名空间中定义的，在服务器端和客户端都可以普遍访问
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE,
    },
  },

  nitro: {
    // 开启gzip或brotli压缩
    compressPublicAssets: {
      gzip: true,
      brotli: false,
    },
  },
})
