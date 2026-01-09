import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import UnoCSS from 'unocss/vite'
import mockDevServerPlugin from 'vite-plugin-mock-dev-server'
import { createHtmlPlugin } from 'vite-plugin-html'
import { cdn } from './build'

const isProduction = process.env.NODE_ENV === 'production'
export function createVitePlugins() {
  return [
    vue(),
    vueJsx(),
    mockDevServerPlugin(),
    vueDevTools(),
    UnoCSS(),
    createHtmlPlugin({
      inject: {
        data: {
          cdnCss: isProduction ? cdn.css : [],
          cdnJs: isProduction ? cdn.js : []
        }
      }
    })
  ]
}
