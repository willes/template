import type { PluginOption } from 'vite'

import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import UnoCSS from 'unocss/vite'
import svgLoader from 'vite-svg-loader'
import mockDevServerPlugin from 'vite-plugin-mock-dev-server'

export function getPluginsList(): PluginOption[] {
  return [
    // vue插件
    vue(),
    // vueJsx插件
    vueJsx(),
    UnoCSS(),
    // svg组件化支持
    svgLoader(),
    mockDevServerPlugin(/* plugin options */)
  ]
}
