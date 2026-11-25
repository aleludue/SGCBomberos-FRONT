<template>
  <div class="row g-3 mt-1 mb-4" role="group" aria-label="checkbox toggle button group">
    <div v-for="modDet in modulesDetail" :key="modDet.id" class="col-12 col-md-6 col-xl-4">
      <input
        type="checkbox"
        class="btn-check"
        :id="'btncheckModule' + modDet.id"
        :value="modDet.id"
        v-model="modulesSelected"
        autocomplete="off"
      />

      <label
        class="btn module-card w-100 h-100 text-start p-3 d-flex flex-column justify-content-between"
        :for="'btncheckModule' + modDet.id"
      >
        <div>
          <div class="d-flex align-items-center justify-content-between mb-2">
            <div class="d-flex align-items-center gap-2">
              <div class="module-icon-box d-flex align-items-center justify-content-center">
                <i class="bi" :class="modDet.icon"></i>
              </div>
              <span class="fw-bold fs-6 module-title">{{ $t('Menu.' + modDet.name) }}</span>
            </div>
            <span class="check-indicator"></span>
          </div>

          <p class="module-desc mb-0">
            {{ $t('ModuleDescriptions.' + modDet.name) }}
          </p>
        </div>
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SiteModulesData } from '@/features/roles/interfaces/roles.interfaces';

const modulesDetail = defineModel<SiteModulesData[]>('modulesDetail');
const modulesSelected = defineModel<string[]>('modulesSelected');
</script>

<style lang="css" scoped>
.module-card {
  background-color: var(--bs-card-bg);
  border: 1px solid var(--bs-border-color);
  border-radius: 8px;
  color: var(--bs-body-color);
  transition: all 0.2s ease-in-out;
  white-space: normal;
  cursor: pointer;
}

.module-card:hover {
  background-color: var(--bs-secondary-bg);
  border-color: var(--brand-secondary-light);
  transform: translateY(-2px);
}

.module-title {
  color: var(--bs-body-color);
  transition: color 0.2s ease;
}

/* Caja del ícono */
.module-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background-color: rgba(var(--brand-primary-rgb), 0.12);
  color: var(--brand-primary);
  font-size: 1.1rem;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.module-desc {
  font-size: 0.85rem;
  line-height: 1.4;
  color: var(--bs-secondary-color);
  display: -webkit-box;
  line-clamp: 4;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s ease;
}

.check-indicator {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 2px solid var(--bs-border-color);
  background-color: var(--bs-input-bg);
  display: inline-block;
  position: relative;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.btn-check:checked + .module-card {
  background-color: rgba(var(--brand-primary-rgb), 0.1);
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 1px var(--brand-primary);
}

.btn-check:checked + .module-card .module-icon-box {
  background-color: var(--brand-primary);
  color: var(--bs-on-brand-color);
}

.btn-check:checked + .module-card .module-desc {
  color: var(--bs-body-color);
}

.btn-check:checked + .module-card .check-indicator {
  background-color: var(--brand-primary);
  border-color: var(--brand-primary);
}

.btn-check:checked + .module-card .check-indicator::after {
  content: '';
  position: absolute;
  left: 5px;
  top: 1px;
  width: 5px;
  height: 10px;
  border: solid var(--bs-on-brand-color);
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.btn-check:focus + .module-card,
.btn-check:focus-visible + .module-card,
.module-card:focus,
.module-card:active {
  background-color: var(--bs-card-bg);
  border-color: var(--bs-border-color);
  box-shadow: none;
  outline: 2px solid rgba(var(--brand-primary-rgb), 0.4);
}

.btn-check:checked:focus + .module-card,
.btn-check:checked:focus-visible + .module-card {
  background-color: rgba(var(--brand-primary-rgb), 0.1);
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 1px var(--brand-primary);
}
</style>
