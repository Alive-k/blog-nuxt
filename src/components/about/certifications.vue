<template>
  <section>
    <div class="certifications-box">
      <div class="container">
        <p class="certifications-sub">{{ info.aboutText }}</p>
        <h3 class="certifications-title">
          {{ info.aboutDesc }}
        </h3>
        <ul class="ipl-certificates-list">
          <li
            class="ipl-certificates-item"
            v-for="(item, index) in info.iconListWithText"
            :key="index"
          >
            <div class="ipl-certificates-img">
              <img class="img" alt="" :src="item[0]" />
            </div>
            {{ item[1] }}
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({
  info: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<style lang="scss" scoped>
.certifications-box {
  background: #fbfaf4;
  padding: 120px 0;
  .certifications-sub {
    font-size: 18px;
    color: #000;
    line-height: 1.38;
  }
  .certifications-title {
    font-size: 48px;
    line-height: 1.2;
    color: #000;
    margin-top: 25px;
    max-width: 810px;
  }
}
.ipl-certificates-list {
  margin-top: 95px;
  display: flex;
  gap: 30px;
}

.ipl-certificates-item {
  flex: 1;
  position: relative;
  padding: 30px 10px;
  text-align: center;
  font-size: 14px;
  line-height: 1.2;
  color: #000;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
}

.ipl-certificates-img {
  max-width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.ipl-certificates-img .img {
  width: 65%;
}

@media (max-width: 991px) {
  .certifications-box {
    padding: 50px 0;
  }
  .certifications-box .certifications-title {
    font-size: 28px;
    max-width: none;
    margin-top: 15px;
  }
  .ipl-certificates-list {
    margin-top: 30px;
    flex-wrap: wrap;
  }
  .ipl-certificates-item {
    flex: none;
    width: calc(33.333% - 20px);
  }
}
@media (max-width: 576px) {
  .ipl-certificates-item {
    width: calc(50% - 15px);
    padding: 20px 10px;
  }
}
</style>
