// 全局注册按钮级别权限组件
import { Auth } from '@/components/Auth'
import type { App } from 'vue'

export function registerGlobComp(app: App) {
  app.component('Auth', Auth)
}
