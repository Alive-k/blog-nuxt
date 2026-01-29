<template>
  <section>
    <div class="faq-box">
      <div class="container">
        <div class="faq-cont">
          <div class="faq-left">
            <h3 class="faq-title">{{ title.value }}</h3>
          </div>
          <div class="faq-right">
            <n-collapse arrow-placement="right" accordion>
              <template #arrow>
                <n-icon>
                  <Add />
                </n-icon>
              </template>
              <n-collapse-item
                :name="index"
                v-for="(item, index) in data"
                :key="index"
              >
                <template #header>
                  <h3 class="faq-title-h3">
                    {{ item.question }}
                  </h3>
                </template>
                <div
                  v-for="(sitem, sindex) in item.Answer"
                  :key="sindex"
                  v-html="sitem.content"
                ></div>
              </n-collapse-item>
            </n-collapse>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { Add } from '@vicons/ionicons5'
const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
  title: {
    type: Object,
    default: () => ({}),
  },
})
</script>
<style lang="scss" scoped>
.faq-box {
  padding: 80px 0;
  .faq-cont {
    display: flex;
    gap: 30px;
    .faq-left {
      width: 28.75%;
      .faq-title {
        font-size: 20px;
        color: #000;
      }
    }
    .faq-right {
      flex: 1;
      :deep(.n-collapse-item__header-main),
      .faq-title-h3 {
        justify-content: space-between;
        font-size: 20px;
        color: #000;
      }
      :deep(.n-collapse-item__content-inner) {
        font-size: 16px;
        strong {
          font-weight: normal;
          font-family: var(--heading-font-family);
        }
      }
      :deep(.n-collapse .n-collapse-item) {
        border-color: #e4dddd;
        &:last-child {
          border-bottom: 1px solid #e4dddd;
          padding-bottom: 16px;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .faq-box {
    padding: 60px 0;
    .faq-cont {
      flex-direction: column;
      .faq-right {
        flex: 1;
        :deep(.n-collapse-item__header-main) {
          font-size: 16px;
        }
        :deep(.n-collapse-item__content-inner) {
          font-size: 14px;
        }
      }
    }
  }
}
</style>
