<template>
  <el-container class="layout-container">
    <!-- 左侧菜单 -->
    <el-aside width="208px" class="aside">
      <div class="logo">
        <img
          src="//img.alicdn.com/imgextra/i1/O1CN01EI93PS1xWbnJ87dXX_!!6000000006451-2-tps-150-150.png"
          alt=""
          width="58px"
        />
      </div>
      <el-menu :default-active="route.path" router class="menu-container">
        <SidebarItem
          v-for="routes in menuData"
          :key="routes.path"
          :item="routes"
          :base-path="routes.path"
          class="outer-most select-none"
        />
      </el-menu>
    </el-aside>

    <!-- 右侧内容区 -->
    <el-container class="main-container">
      <!-- 顶部导航 -->
      <el-header height="64px" class="header">
        <div class="header-left">
          <el-button class="collapse-btn" link>
            <el-icon>
              <Fold />
            </el-icon>
          </el-button>
          <el-breadcrumb separator="/">
            <el-breadcrumb-item>首页</el-breadcrumb-item>
            <el-breadcrumb-item>活动管理</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <el-dropdown @command="dropDownHandler">
            <span class="user-info">
              {{ nickname }}
              <el-icon class="el-icon--right">
                <ArrowDown />
              </el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item :command="1">个人信息</el-dropdown-item>
                <el-dropdown-item :command="2">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </el-header>

      <!-- 内容区 -->
      <el-main class="main">
        <router-view v-slot="{ Component }">
          <keep-alive>
            <component :is="Component" />
          </keep-alive>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;
  background-color: #f5f7fa;

  .aside {
    background: #fff;
    border-right: 1px solid #ebeef5;
    transition: width 0.3s;

    .logo {
      height: 64px;
      line-height: 64px;
      text-align: center;
      font-size: 20px;
      font-weight: bold;
      color: #1890ff;
      border-bottom: 1px solid #ebeef5;
      background-color: #fff;
    }

    .menu-container {
      height: calc(100vh - 64px);
      border-right: none;
    }
  }

  .main-container {
    .header {
      background: #fff;
      border-bottom: 1px solid #ebeef5;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 16px;

      .header-left {
        display: flex;
        align-items: center;
        gap: 16px;

        .collapse-btn {
          padding: 0;
          font-size: 16px;
          color: #909399;

          &:hover {
            color: #409eff;
          }
        }

        .el-breadcrumb {
          font-size: 14px;
        }
      }

      .header-right {
        .user-info {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          color: #606266;
          font-size: 14px;

          &:hover {
            color: #409eff;
          }

          .el-icon {
            font-size: 12px;
          }
        }
      }
    }

    .main {
      background: #f5f7fa;
      padding: 16px;
      height: calc(100vh - 64px);
      overflow-y: auto;
    }
  }
}

:deep(.el-menu) {
  border-right: none;
}
</style>

<script lang="ts" setup>
import { useRoute } from 'vue-router'
import { usePermissionStore } from '@/stores/modules/permission'
import { computed } from 'vue'
import SidebarItem from '@/components/Sidebar/SidebarItem.vue'
import { useUserStore } from '@/stores/modules/user'

const route = useRoute()
const menuData = computed(() => usePermissionStore().wholeMenus)
const nickname = computed(() => useUserStore().userInfo.nickname)
const dropDownHandler = (e: number) => {
  if (e === 1) {
    console.log('个人信息')
  } else if (e === 2) {
    console.log('退出登录')
    useUserStore().resetPinia()

    window.location.reload()
  }
}
</script>

<style scoped>
.layout-container {
  height: 100%;
  overflow: hidden;
}

.layout-container .el-header {
  position: relative;
  background-color: var(--el-color-info-light-7);
  color: var(--el-text-color-primary);
}

.layout-container .el-aside {
  color: var(--el-text-color-primary);
  background: var(--el-color-info-light-8);
  height: 100%;
  overflow-y: auto;
}

.layout-container .el-menu {
  border-right: none;
}

.layout-container .el-main {
  padding: 0;
}

.layout-container .toolbar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  right: 20px;
}
</style>
