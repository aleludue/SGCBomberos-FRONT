<template>
  <div v-if="active" class="w-100 placeholder-glow">
    <div class="rounded border border-secondary-subtle overflow-hidden">
      <div
        v-for="item in sections"
        :key="item"
        class="d-flex align-items-center justify-content-between py-3 px-4"
        :class="{ 'border-top border-secondary-subtle': item > 1 }"
      >
        <div class="d-flex align-items-center gap-2">
          <span class="placeholder rounded-1 skeleton-icon"></span>
          <span
            class="placeholder rounded skeleton-header-title"
            :style="{ width: getTitleWidth(item) }"
          ></span>
        </div>

        <span class="placeholder rounded-circle skeleton-chevron"></span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    active: boolean;
    sections?: number;
  }>(),
  {
    active: false,
    sections: 3,
  },
);

const getTitleWidth = (index: number): string => {
  const widths = ['140px', '110px', '165px', '130px'];
  return widths[(index - 1) % widths.length];
};
</script>

<style scoped>
.skeleton-icon {
  width: 18px;
  height: 18px;
  background-color: var(--brand-primary);
  opacity: 0.75;
}

.skeleton-header-title {
  height: 16px;
  background-color: var(--bs-secondary-color);
  opacity: 0.45;
}

.skeleton-chevron {
  width: 16px;
  height: 16px;
  background-color: var(--bs-secondary-color);
  opacity: 0.3;
}

.skeleton-btn-back {
  width: 105px;
  height: 36px;
  background-color: var(--bs-secondary-color);
  opacity: 0.35;
}
</style>
