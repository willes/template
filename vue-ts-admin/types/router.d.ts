import type { RouteComponent } from 'vue-router'
import type { FunctionalComponent } from 'vue'

declare global {
  interface CustomizeRouteMeta {
    title: string
    /**
     * @description 是否忽略权限
     */
    ignoreAuth?: boolean
    /**
     * @description 是否隐藏此路由
     */
    hidden?: boolean
    /**
     * @description 菜单栏显示的图标
     */
    icon?: string | FunctionalComponent
    /**
     * @description 菜单的排序
     */
    sort?: number
    /**
     * @description 页面级别权限设置 `可选`
     */
    roles?: string[]
    /**
     * @description 按钮级别权限设置 `可选`
     */
    auths?: string[]
    /**
     * @description 路由组件缓存（开启 `true`、关闭 `false`）`可选`
     */
    keepAlive?: boolean
    /**
     * @description 当前菜单名称或自定义信息禁止添加到标签页（默认`false`） */
    hiddenTag?: boolean
    showLink?: boolean
  }
  /**
   * @description 整体路由配置表（包括完整子路由）
   */
  interface RouteConfigsTable {
    path: string
    name?: string
    /** 路由重定向 `可选` */
    redirect?: string
    meta: CustomizeRouteMeta
    component?: RouteComponent
    children?: RouteConfigs[]
  }
}

declare module 'vue-router' {
  interface RouteMeta extends CustomRouteMeta {}
}
