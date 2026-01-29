<!-- 搜索弹窗 -->
<template>
  <n-input-group class="search-input">
    <n-input
      :bordered="false"
      v-model:value="keyword"
      :placeholder="TextTopSearch.value"
      @keyup="handleEnterEvent"
    />
    <n-button :bordered="false" :disabled="!keyword" @click="handleSearch">
      <n-icon>
        <Search />
      </n-icon>
    </n-button>
  </n-input-group>
</template>

<script setup>
import { Search } from '@vicons/ionicons5'
// 通用数据
const common = useCommon()
const { TextTopSearch } = common.value.text
const cID = useCategoryId()
const route = useRoute()
//搜索输入框
const keyword = ref('')
let handleSearch = () => {
  const query = {
    keyword: keyword.value,
  }
  if (route.name == 'article') {
    query.category_id = cID.value
  }
  if (!keyword.value) return
  navigateTo({
    path: '/search',
    query,
  })
}

//键盘事件处理
let handleEnterEvent = (e) => {
  // if (e.keyCode === 13) {
  //    handleSearch()
  // }
  // console.log(e);
  if (e.key === 'Enter' && keyword.value) {
    handleSearch()
  }
}
//定义回车键监听事件
let addKeydown = (e) => {
  document.addEventListener('keydown', handleEnterEvent)
}
//移除事件
let removeKeydown = () => {
  document.removeEventListener('keydown', handleEnterEvent)
}
</script>

<style scoped lang="scss">
.search-input {
  height: 34px;
  border-radius: 40px;
  overflow: hidden;
  background: #fff;
  border: 1px solid #bfb6ab;
  :deep(.n-input) {
    width: 235px;
  }
  .n-button {
    font-size: 22px;
  }
}

@media (max-width: 1200px) {
  .search-input {
    :deep(.n-input) {
      width: 135px;
    }
  }
}
</style>
