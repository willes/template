type Recordable<T = any> = Record<string, T>

interface ViteEnv {
  VITE_PORT: number
  VITE_PUBLIC_PATH: string
  VITE_ROUTER_HISTORY: string
  VITE_CDN: boolean
  VITE_APP_TITLE: string
  VITE_APP_CONSOLE: boolean
}
