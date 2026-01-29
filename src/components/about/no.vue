<template>
  <section>
    <div class="about-n">
      <iframe
        src="https://xiaokang162.github.io/Ulike-shopify/earth_2.html"
        frameborder="0"
      ></iframe>
      <div class="about-n-cont">
        <div class="container">
          <img :src="icon" alt="" class="icon-img" loading="lazy" />
          <ul class="about-n-list">
            <li v-for="(item, index) in list" :key="index">
              <div
                class="about-n-num"
                v-highlight="{ char: '+', tag: 'span', class: 'mark' }"
              >
                {{ item[0] }}
              </div>
              <div class="about-n-det">{{ item[1] }}</div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps({
  icon: {
    type: String,
    default: '',
  },
  list: {
    type: Array,
    default: () => [],
  },
})
</script>
<style lang="scss" scoped>
.about-n {
  height: 60vh;
  background: #000;
  position: relative;
  z-index: 1;
  overflow: hidden;
  iframe {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    // transform: translateY(-50%);
    left: 0;
    z-index: 1;
  }
  &::before {
    width: 100%;
    height: 130%;
    position: absolute;
    content: '';
    display: block;
    z-index: 2;
    left: 0;
    bottom: 0;
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 0, 0, 0.8) 100%
    );
  }
  .about-n-cont {
    position: absolute;
    z-index: 3;
    width: 100%;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
  }
  .icon-img {
    width: 190px;
    margin: 0 auto;
  }
  .about-n-list {
    display: flex;
    text-align: center;
    margin-top: 70px;
  }
  li {
    color: #fff;
    flex: 1;
    flex-shrink: 0;
  }
  .about-n-num {
    font-size: 80px;
    color: #fff;
    line-height: 1;
    font-family: var(--heading-font-family);
    position: relative;
  }
  .about-n-det {
    font-size: 20px;
    color: #fff;
    line-height: 1;
    margin-top: 10px;
  }
}

@media (max-width: 1500px) {
  .about-n {
    .about-n-num {
      font-size: 60px;
    }
  }
}
@media (max-width: 1200px) {
  .about-n {
    .about-n-num {
      font-size: 40px;
    }
    .about-n-det {
      font-size: 16px;
    }
  }
}
@media (max-width: 768px) {
  .about-n {
    .icon-img {
      width: 150px;
      margin: 0 auto;
    }
    .about-n-list {
      flex-wrap: wrap;
      row-gap: 30px;
      margin-top: 40px;
    }
    li {
      width: 50%;
      flex: none;
    }
    .about-n-num {
      font-size: 32px;
    }
    .about-n-det {
      font-size: 14px;
    }
  }
}
</style>
<style>
.about-n-num .mark {
  position: relative;
  padding-right: 10px;
}
.about-n-num .mark::before {
  position: absolute;
  content: '+';
  display: block;
  font-size: 40px;
  color: #fff;
  top: 10px;
  right: -12px;
}
@media (max-width: 1500px) {
  .about-n-num .mark::before {
    font-size: 30px;
    top: 8px;
    right: -7px;
  }
}
@media (max-width: 1200px) {
  .about-n-num .mark::before {
    font-size: 20px;
    top: 5px;
    right: -3px;
  }
}
@media (max-width: 768px) {
  .about-n-num .mark::before {
    top: 3px;
    right: -2px;
  }
}
</style>
