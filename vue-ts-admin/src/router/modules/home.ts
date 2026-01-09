const Layout = () => import('@/layout/index.vue')

export default {
  path: '/',
  name: 'Home',
  component: Layout,
  redirect: '/index',
  meta: {
    icon: 'i-weui:home-filled',
    title: '首页',
    sort: 0
  },
  children: [
    {
      path: '/index',
      name: 'Index',
      component: () => import('@/views/home/index.vue'),
      meta: {
        title: '首页',
        showLink: false
      }
    }
  ]
} satisfies RouteConfigsTable
