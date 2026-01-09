import { defineConfig } from 'unocss'
import presetUno from '@unocss/preset-uno'
import presetIcons from '@unocss/preset-icons'
export default defineConfig({
  presets: [
    presetUno(), // 样式预设方案
    presetIcons()
    // ...other presets
  ]
})
