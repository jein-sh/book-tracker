<template>
    <header class="header">
        <h1 class="header__title">{{ title }}</h1>
        <router-link v-if="isInner" to="/library" class="header__back">
           <inline-svg :src="arrowIcon" />
        </router-link>
    </header>
</template>

<script setup>
    const arrowIcon = new URL('@/assets/svg/arrow.svg', import.meta.url).href
    const props = defineProps({
        title: {
            type: String,
            default: '',
            require: true
        },
        isInner: {
            type: Boolean,
            default: false
        }
    })
</script>

<style scoped>
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
    padding: 16px 24px;
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(4px);
    border-bottom: 1px solid var(--color-light);
  }
  .header__title {
    font-weight: 600;
    font-size: 23px;
    line-height: 32px;
    margin: 0;
  }
  .header__back {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 36px;
    height: 36px;
    color: var(--color-dark);
    transition: opacity 0.3s ease;
  }
  .header__back svg {
    width: 20px;
    height: 20px;
  }
  .header__back:hover {
    opacity: 0.7;
  }
  @media(max-width:1199px) {
      .header {
    padding-left: 80px;
  }
  }
</style>