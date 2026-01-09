<script setup lang="ts">
import { queryProse } from '@/api'
import { ref } from 'vue'

const messages = ref<string>('')

function pull() {
  queryProse().then((res) => {
    messages.value = res.result
  })
}
</script>

<template>
  <div class="p-16">
    <div class="data-content bg-white dark:bg-[--van-background-2]">
      <div v-if="messages">
        {{ messages }}
      </div>
      <VanEmpty v-else description="no data" />
    </div>

    <van-space class="m-10" direction="vertical" fill>
      <van-button type="primary" round block @click="pull"> 请求 </van-button>
      <VanButton type="default" round block @click="messages = ''"> 重置 </VanButton>
    </van-space>
  </div>
</template>

<style lang="less" scoped>
.data-label {
  color: #969799;
  font-weight: 400;
  font-size: 14px;
  line-height: 16px;
  margin-top: 10px;
}

.data-content {
  height: 300px;
  padding: 20px;
  line-height: 30px;
  margin-top: 20px;
  font-size: 16px;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
