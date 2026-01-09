declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    level?: number
    /** keepalive */
    keepAlive?: boolean
  }
}
export {}
