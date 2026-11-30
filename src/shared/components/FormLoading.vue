<template>
  <div v-if="active" class="w-100 placeholder-glow">
    <div v-for="section in sections" :key="section" class="mb-4">
      <div class="d-flex align-items-center gap-2 mb-3">
        <span class="skeleton-accent rounded-1"></span>
        <span class="placeholder rounded skeleton-title"></span>
      </div>

      <div class="row g-3">
        <div v-for="field in 3" :key="field" class="col-12 col-md-4">
          <span class="placeholder rounded d-block mb-2 skeleton-label"></span>
          <div class="placeholder rounded w-100 skeleton-input"></div>
        </div>
      </div>
    </div>

    <div class="d-flex justify-content-center mt-4 mb-3">
      <div class="placeholder rounded skeleton-btn-save"></div>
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
</script>

<style scoped>
.skeleton-accent {
  width: 4px;
  height: 18px;
  background-color: var(--brand-primary);
  opacity: 0.85;
}

.skeleton-title {
  width: 150px;
  height: 16px;
  background-color: var(--bs-secondary-color);
  opacity: 0.45;
}

.skeleton-label {
  width: 95px;
  height: 13px;
  background-color: var(--bs-secondary-color);
  opacity: 0.35;
}

.skeleton-input {
  height: 38px;
  background-color: var(--bs-input-bg);
  border: 1px solid var(--bs-border-color);
  opacity: 0.9;
}

.skeleton-btn-save {
  width: 155px;
  height: 38px;
  background-color: var(--brand-primary);
  opacity: 0.65;
}
</style>
