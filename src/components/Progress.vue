<template>
    <div 
      :class="['progress', { 'progress--sm': isSmall }]"
    >
        <div class="progress__text">
          <span>Прогресс</span>
          <span>{{ percent}} %</span>
        </div>
        <div class="progress__bar">
          <span :style="`width:${percent}%;`"></span>
        </div>
    </div>

</template>

<script setup>
    const props = defineProps({
        percent: {
            type: Number,
            default: 0,
            require: true
        },
        isSmall: {
          type: Boolean,
          default: false,
        }
    })
</script>

<style scoped>
  .progress {
    display: grid;
    gap: 4px;
  }
  .progress__text {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    line-height: 16px;
    color: var(--color-dark);
  }
  .progress__bar {
    position: relative;
    width: 100%;
    height: 8px;
    background: var(--color-light);
    border-radius: 4px;
  }
  .progress__bar span {
    position: absolute;
    top: 0;
    left: 0;
    height: 100%;
    border-radius: 4px;
    background: var(--gradient-blue);
  }
  .progress--sm .progress__bar {
    height: 6px;
    border-radius: 3px;
  }
  .progress--sm .progress__bar span {
    border-radius: 3px;
  }
</style>