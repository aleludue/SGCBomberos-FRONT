<template>
  <nav class="navbar sticky-top tactical-navbar">
    <div class="container-fluid">
      <button
        class="navbar-toggler d-block d-sm-none btn-noShadow"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#sideMenuNavbar"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div
        class="offcanvas offcanvas-start d-block d-sm-none tactical-offcanvas"
        tabindex="-1"
        id="sideMenuNavbar"
      >
        <div class="offcanvas-header border-bottom border-secondary-subtle py-3">
          <div class="d-flex align-items-center gap-2" role="button" @click="goToRoute('/')">
            <img :src="logoPrincipal" alt="Logo" width="32" height="32" />
            <span class="offcanvas-title fw-bold fs-5 text-themed-nav">
              {{ $t('SystemBase.NameLong') }}
            </span>
          </div>
          <button
            type="button"
            class="btn-close btn-close-white me-1"
            data-bs-dismiss="offcanvas"
          ></button>
        </div>

        <div class="offcanvas-body px-2">
          <div class="nav flex-column gap-1">
            <a
              v-for="item in menuItems"
              :key="item.name"
              class="sidebar-link text-decoration-none p-3 d-flex align-items-center"
              :class="{ active: isActiveRoute(item.route) }"
              role="button"
              data-bs-dismiss="offcanvas"
              @click="goToRoute(item.route)"
            >
              <i class="bi me-3" :class="item.icon"></i>
              <span>{{ item.name }}</span>
            </a>
          </div>
        </div>
      </div>

      <div class="d-none d-sm-flex align-items-center" role="button" @click="goToRoute('/')">
        <img :src="logoPrincipal" alt="Logo" width="40" height="40" />
      </div>

      <h2 class="mb-0 fs-4 text-themed-nav logo-title-text" role="button" @click="goToRoute('/')">
        <span class="d-flex">{{ $t('SystemBase.NameLong') }}</span>
      </h2>

      <span v-tooltip class="d-inline-block">
        <div class="dropdown">
          <button
            class="btn border-0 btn-noShadow p-1"
            type="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <i class="bi bi-person-circle fs-4 text-themed-nav"></i>
          </button>

          <ul class="dropdown-menu dropdown-menu-end tactical-user-dropdown shadow">
            <li>
              <a class="dropdown-item py-2" role="button" @click="goToNameRoute('profile')">
                <i class="bi bi-person-lines-fill me-2"></i> {{ $t('Buttons.Profile') }}
              </a>
            </li>
            <li>
              <a class="dropdown-item py-2" role="button" @click="goToNameRoute('settings')">
                <i class="bi bi-sliders me-2"></i> {{ $t('Buttons.Config') }}
              </a>
            </li>
            <li><hr class="dropdown-divider" /></li>
            <li>
              <a class="dropdown-item text-danger py-2" role="button" @click="siteLogout()">
                <i class="bi bi-door-open me-2"></i><strong>{{ $t('Buttons.Logout') }}</strong>
              </a>
            </li>
          </ul>
        </div>
      </span>
    </div>
  </nav>

  <nav
    class="sidebar d-none d-sm-flex flex-column position-fixed tactical-sidebar"
    :class="{ collapsed: isCollapsed }"
  >
    <button class="toggle-btn" @click="isCollapsed = !isCollapsed">
      <i class="bi bi-arrow-bar-left"></i>
    </button>

    <div class="nav flex-column mt-3">
      <a
        v-for="item in menuItems"
        :key="item.name"
        class="sidebar-link text-decoration-none p-3"
        :class="{ active: isActiveRoute(item.route) }"
        role="button"
        @click="goToRoute(item.route)"
      >
        <i class="bi me-3" :class="item.icon"></i>
        <span class="hide-on-collapse">{{ item.name }}</span>
      </a>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';

import { useMenuStore } from '@/shared/stores/menu.store';
import { siteLogout } from '@/shared/utils/genericFuntions';

const logoPrincipal = new URL('../../assets/LogoPrincipal.png', import.meta.url).href;

const route = useRoute();
const router = useRouter();
const menuStore = useMenuStore();
const isCollapsed = ref(true);
const { t } = useI18n();

const menuItems = computed(() => {
  const baseMenu = [{ name: t('Menu.Home'), icon: 'bi-house-fill', route: '/' }];

  if (!menuStore.menu) return baseMenu;

  const dynamicMenu = menuStore.menu
    .filter((x) => x.isMenu)
    .map((x) => ({
      name: t('Menu.' + x.name),
      icon: x.icon,
      route: x.route,
    }));

  return [...baseMenu, ...dynamicMenu];
});

const goToRoute = async (route: string) => {
  await router.push(route);
};

const goToNameRoute = async (name: string) => {
  await router.push({ name: name });
};

const isActiveRoute = (itemRoute: string) => {
  if (itemRoute === '/') {
    return route.path === '/';
  }

  return route.path === itemRoute || route.path.startsWith(`${itemRoute}/`);
};
</script>

<style scoped>
.tactical-user-dropdown {
  background-color: var(--bs-dropdown-bg) !important;
  border: 1px solid var(--bs-border-color) !important;
  border-radius: 8px !important;
  padding: 6px 0 !important;
  box-shadow: 0 10px 25px rgba(51, 58, 72, 0.15) !important;
}

.tactical-user-dropdown :deep(.dropdown-item),
:global(.tactical-user-dropdown .dropdown-item) {
  color: var(--bs-dropdown-text) !important;
  font-size: 0.875rem;
  font-weight: 600 !important;
  transition: all 0.15s ease;
}

.tactical-user-dropdown :deep(.dropdown-item i),
:global(.tactical-user-dropdown .dropdown-item i) {
  color: var(--bs-dropdown-icon) !important;
}

.tactical-user-dropdown :deep(.dropdown-item:hover),
:global(.tactical-user-dropdown .dropdown-item:hover) {
  background-color: var(--bs-secondary-bg) !important;
  color: var(--brand-primary) !important;
}

.tactical-user-dropdown :deep(.dropdown-item:hover i),
:global(.tactical-user-dropdown .dropdown-item:hover i) {
  color: var(--brand-primary) !important;
}

.tactical-user-dropdown :deep(.dropdown-divider),
:global(.tactical-user-dropdown .dropdown-divider) {
  border-top: 1px solid var(--bs-border-color) !important;
  opacity: 0.8;
}

.tactical-user-dropdown :deep(.dropdown-item.text-danger),
:global(.tactical-user-dropdown .dropdown-item.text-danger) {
  color: var(--brand-danger) !important;
  font-weight: 700 !important;
}

.tactical-user-dropdown :deep(.dropdown-item.text-danger:hover),
:global(.tactical-user-dropdown .dropdown-item.text-danger:hover) {
  background-color: var(--brand-danger-light) !important;
  color: var(--brand-danger) !important;
}

.tactical-offcanvas {
  background-color: var(--bs-dropdown-bg) !important;
}
</style>
