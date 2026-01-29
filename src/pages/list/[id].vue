<template>
  <div>
    详情页
    <!-- <strong>
      姓名：{{ userInfo.userName }}
      性别：{{ userInfo.sex }}
    </strong> -->
    <div>{{ det }}</div>
  </div>
</template>

<script setup>
const route = useRoute()
console.log(route.params)
let det = ref()
const getDetail = async () => {
  const res = await getFetchData({
    url: '/wp-temp/content.php',
    opts: {
      id: route.params.id,
    },
    method: 'post',
  })
  console.log(res)
  det.value = res
}
getDetail()
</script>
