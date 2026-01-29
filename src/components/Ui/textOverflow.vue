<template>
  <div class="text-overflow-content">
    <input
      type="checkbox"
      v-model="selectVal"
      class="exp"
      :id="key"
      v-show="false"
    />
    <div
      class="text"
      ref="textContent"
      :style="{
        '--bottom': bottom,
        '-webkit-line-clamp': lineNumTemp,
        'max-height': maxHeight,
      }"
    >
      <label
        class="btn"
        ref="optBtn"
        :for="key"
        v-show="showExport && showExpBtn"
      ></label>
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  lineNum: { type: Number, default: 3 },
  showExport: { type: Boolean, default: true },
})

const key = ref('id' + Date.now())
const selectVal = ref(false)
const optBtn = ref(null)
const textContent = ref(null)
const bottom = ref('-22px')
const showExpBtn = ref(false)
const maxHeight = ref('')
const lineNumTemp = ref(0)

watch(selectVal, (newVal) => {
  if (newVal) {
    lineNumTemp.value = 999
    maxHeight.value = 'none'
  } else {
    lineNumTemp.value = props.lineNum
    maxHeight.value = ''
  }
})

onMounted(() => {
  lineNumTemp.value = props.lineNum
  getBtnHeight()
  const observer = new MutationObserver(handleShowExp)
  observer.observe(textContent.value, { childList: true, subtree: true })
  handleShowExp()
})

const handleShowExp = () => {
  if (textContent.value.scrollHeight > textContent.value.clientHeight) {
    showExpBtn.value = true
    getBtnHeight()
  }
}

const getBtnHeight = () => {
  const offsetHeight = optBtn.value.offsetHeight - 2
  bottom.value = `-${offsetHeight}px`
}
</script>

<style scoped>
.text-overflow-content {
  display: flex;
}

.text {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: 0.3s max-height;
}

.exp:checked + .text .btn::after {
  content: '收起';
}

.exp:checked + .text .btn::before {
  visibility: hidden;
}

.btn::after {
  content: '展开';
}

.text::before {
  content: '';
  float: right;
  width: 0;
  height: 100%;
  margin-bottom: var(--bottom);
}

.btn {
  margin-right: 12px;
  float: right;
  clear: both;
  cursor: pointer;
  color: #377ef9;
}
</style>
