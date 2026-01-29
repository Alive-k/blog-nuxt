<template>
  <ul class="menu">
    <slot />
  </ul>
</template>
<style>
.is-relative {
  .menu {
    .s-menu {
      top: 116px;
    }
  }
}

.menu {
  display: flex;
  align-items: flex-start;
  gap: 30px;
  margin-top: 4px;
  .n-icon {
    pointer-events: none;
  }
  .s-menu {
    opacity: 0;
    position: fixed;
    left: 0;
    width: 100%;
    top: 80px;
    z-index: 0;
    pointer-events: none;
    .menu {
      position: relative;
      z-index: 6;
      transform: translateX(var(--s-menu-left));
      margin-top: -20px;
      max-height: 0;
      transition: max-height 0.4s ease;
      overflow: hidden;
      flex-direction: column;
      gap: 10px;
    }
    &::before {
      position: absolute;
      content: '';
      display: block;
      width: 100%;
      height: calc(100% + 80px);
      left: 0;
      top: -80px;
      backdrop-filter: blur(16px);
      background: rgba(255, 255, 255, 0.5);
      -webkit-backdrop-filter: blur(16px);
      z-index: -3;
    }
  }
}
.show-menu {
  position: relative;
  z-index: 1;
  .n-icon {
    transform: scale(-1, -1);
  }
  .s-menu {
    pointer-events: all;
    opacity: 1;
    .menu {
      max-height: 1000px;
      padding-bottom: 20px;
    }
  }
}

@media (max-width: 991px) {
  .is-relative {
    .menu {
      .s-menu {
        top: 0;
      }
    }
  }
  .menu {
    flex-direction: column;
    gap: 0;
    align-items: normal;
    .s-menu {
      position: relative;
      top: 0;
      &::before {
        display: none;
      }
      .menu {
        margin-top: 0;
        transform: translateX(0);
        padding-bottom: 0;
        padding-left: 15px;
        .menu-item {
          font-size: 14px;
          &:last-child {
            border: 0;
            padding-bottom: 0;
          }
        }
      }
    }
  }
}
</style>
