<template>
  <div :class="containerClass" ref="scrollContainer">
    <div class="horizontal-scroll-content" ref="scrollContent">
      <slot></slot>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted, onUnmounted, computed } from 'vue'

export default {
  name: 'HorizontalScroll',
  setup() {
    const scrollContainer = ref(null)
    const scrollContent = ref(null)
    const state = reactive({
      isScrollable: false,
      scrolledPast10px: false,
      scrolledToEnd: false,
      isDragging: false,
      startX: 0,
      scrollLeft: 0,
    })

    const handleScroll = () => {
      const container = scrollContainer.value
      const content = scrollContent.value
      state.scrolledPast10px = container.scrollLeft > 10
      state.scrolledToEnd =
        container.scrollLeft + container.clientWidth >= content.scrollWidth - 10
    }

    const handleMouseDown = (event) => {
      state.isDragging = true
      state.startX = event.pageX - scrollContainer.value.offsetLeft
      state.scrollLeft = scrollContainer.value.scrollLeft
    }

    const handleMouseMove = (event) => {
      if (!state.isDragging) return
      event.preventDefault()
      const x = event.pageX - scrollContainer.value.offsetLeft
      const walk = (x - state.startX) * 2 // Adjust scroll speed here
      scrollContainer.value.scrollLeft = state.scrollLeft - walk
      handleScroll()
    }

    const handleMouseUp = () => {
      state.isDragging = false
    }

    const handleTouchStart = (event) => {
      state.startX = event.touches[0].pageX
      state.scrollLeft = scrollContainer.value.scrollLeft
    }

    const handleTouchMove = (event) => {
      const x = event.touches[0].pageX
      const walk = (state.startX - x) * 2 // Adjust scroll speed here
      scrollContainer.value.scrollLeft = state.scrollLeft + walk
      handleScroll()
    }

    const handleResize = () => {
      checkScrollable()
    }

    const checkScrollable = () => {
      const container = scrollContainer.value
      const content = scrollContent.value
      state.isScrollable = content.scrollWidth > container.clientWidth
    }

    onMounted(() => {
      const container = scrollContainer.value

      checkScrollable()

      window.addEventListener('resize', handleResize)
      container.addEventListener('scroll', handleScroll)
      container.addEventListener('mousedown', handleMouseDown)
      container.addEventListener('mousemove', handleMouseMove)
      container.addEventListener('mouseup', handleMouseUp)
      container.addEventListener('mouseleave', handleMouseUp)
      container.addEventListener('touchstart', handleTouchStart, {
        passive: true,
      })
      container.addEventListener('touchmove', handleTouchMove, {
        passive: true,
      })
      container.addEventListener('touchend', handleMouseUp)

      // Initial check
      handleScroll()
    })

    onUnmounted(() => {
      const container = scrollContainer.value
      if (container) {
        container.removeEventListener('scroll', handleScroll)
        container.removeEventListener('mousedown', handleMouseDown)
        container.removeEventListener('mousemove', handleMouseMove)
        container.removeEventListener('mouseup', handleMouseUp)
        container.removeEventListener('mouseleave', handleMouseUp)
        container.removeEventListener('touchstart', handleTouchStart, {
          passive: true,
        })
        container.removeEventListener('touchmove', handleTouchMove, {
          passive: true,
        })
        container.removeEventListener('touchend', handleMouseUp)
      }
      window.removeEventListener('resize', handleResize)
    })

    const containerClass = computed(() => ({
      'horizontal-scroll-container': true,
      'is-scrollable': state.isScrollable,
      'scrolled-past-10px': state.scrolledPast10px,
      'scrolled-to-end': state.scrolledToEnd,
    }))

    return {
      scrollContainer,
      scrollContent,
      containerClass,
    }
  },
}
</script>

<style scoped>
.horizontal-scroll-container {
  overflow: hidden;
  white-space: nowrap;
  display: flex;
  -webkit-overflow-scrolling: touch;
  cursor: grab;
  position: relative;
  --left-b: 0;
  --right-b: 100%;
}

.horizontal-scroll-container:active {
  cursor: grabbing;
}

.is-scrollable {
  /* Add styles for when content is scrollable */
  /* border: 2px solid blue; */
  --right-b: 85%;
  mask: linear-gradient(
    90deg,
    #0000,
    #fff var(--left-b),
    #fff var(--right-b),
    #0000
  );
}

.scrolled-past-10px {
  /* Add styles for when scrolled past 10px */
  /* border-left: 2px solid red; */
  --left-b: 15%;
}

.scrolled-to-end {
  /* Add styles for when scrolled to the end */
  /* border-right: 2px solid green; */
  --right-b: 100%;
}

.horizontal-scroll-content {
  display: inline-flex;
  white-space: nowrap;
}

.horizontal-scroll-container::-webkit-scrollbar {
  display: none; /* Hides the scrollbar */
}
</style>
