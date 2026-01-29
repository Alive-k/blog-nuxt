<template>
  <div>
    列表页
    
    <!-- <ListItem></ListItem> -->
    <NuxtLink to="/list/1">进入详情页</NuxtLink>
    <div>
      {{ data }}
    </div>
    <!-- <div v-for="item in data" :key="item.id">
      <NuxtLink :to="'/list/'+ item.id">进入详情页</NuxtLink>
    </div> -->
  </div>
</template>

<script setup>
let data= ref([])
const getData = async ()=>{
  const res = await getFetchData({
  url: '/wp-temp/list.php'
  
});
// console.log(JSON.parse(JSON.stringify(res.replaceAll('\n','').replaceAll(' ',''))));
console.log(res);
data.value = res
}

getData()
</script>