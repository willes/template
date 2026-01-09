// import viteImagemin from 'vite-plugin-imagemin'
import viteCompression from 'vite-plugin-compression'
import externalGlobals from 'rollup-plugin-external-globals'
export const cdn = {
  css: [],
  js: [
    'https://lib.rongxk.com/vue/3.4.27/vue.global.prod.min.js',
    'https://lib.rongxk.com/vue-demi/0.14.8/index.iife.min.js',
    'https://lib.rongxk.com/vue-router/4.3.2/vue-router.global.min.js',
    'https://lib.rongxk.com/pinia/2.1.7/pinia.iife.prod.min.js',
    'https://lib.rongxk.com/axios/1.7.2/axios.min.js',
    'https://lib.rongxk.com/vant/4.9.0/vant.min.js',
    'https://lib.rongxk.com/js-md5/0.8.3/md5.min.js'
  ]
}
export const externalGlobalsObj = {
  vue: 'Vue',
  'vue-demi': 'VueDemi',
  'vue-router': 'VueRouter',
  axios: 'axios',
  pinia: 'Pinia',
  vant: 'vant'
}
export const buildPlugins = [
  externalGlobals(externalGlobalsObj),
  viteCompression({
    filter: /\.(js|css|json|txt|html|ico|svg)(\?.*)?$/i, // 需要压缩的文件
    threshold: 1024, // 文件容量大于这个值进行压缩
    algorithm: 'gzip', // 压缩方式
    ext: 'gz', // 后缀名
    deleteOriginFile: false // 压缩后是否删除压缩源文件
  })
  // 图片资源压缩
  // viteImagemin({
  //   gifsicle: {
  //     // gif图片压缩
  //     optimizationLevel: 3, // 选择1到3之间的优化级别
  //     interlaced: false // 隔行扫描gif进行渐进式渲染
  //   },
  //   optipng: {
  //     // png
  //     optimizationLevel: 7 // 选择0到7之间的优化级别
  //   },
  //   mozjpeg: {
  //     // jpeg
  //     quality: 20 // 压缩质量，范围从0(最差)到100(最佳)。
  //   },
  //   pngquant: {
  //     // png
  //     quality: [0.8, 0.9], // Min和max是介于0(最差)到1(最佳)之间的数字，类似于JPEG。达到或超过最高质量所需的最少量的颜色。如果转换导致质量低于最低质量，图像将不会被保存。
  //     speed: 4 // 压缩速度，1(强力)到11(最快)
  //   },
  //   svgo: {
  //     plugins: [
  //       // svg压缩
  //       {
  //         name: 'removeViewBox'
  //       },
  //       {
  //         name: 'removeEmptyAttrs',
  //         active: false
  //       }
  //     ]
  //   }
  // })
]
