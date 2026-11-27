<template>
  <div class="container">
    <SectionTitle :title="titleDetail" :breadcrumb="true" :show-logo="false" />

    <FormAlert
      v-if="userDetail.profileIncomplete"
      :text-detail="t('BaseViews.HomeProfileAlert')"
      :show-button="true"
      view-name="profile"
      :button-text="t('BaseViews.HomeProfileAlertBtn')"
    />

    <div class="row g-3 mb-4">
      <div v-if="instDetail.showCard || instDetail.isLoadingInst" class="col-12 col-lg-6">
        <div
          v-if="instDetail.isLoadingInst"
          class="card card-custom h-100 placeholder-glow"
          aria-hidden="true"
        >
          <div class="card-header-custom">
            <span class="placeholder col-5 rounded py-2"></span>
          </div>

          <div class="card-body p-3 px-sm-4 d-flex flex-column justify-content-between">
            <div
              class="d-flex justify-content-between align-items-center py-2 border-bottom border-secondary-subtle"
            >
              <span class="placeholder col-4 rounded"></span>
              <span class="placeholder col-5 rounded"></span>
            </div>

            <div class="row g-3 mt-1">
              <div v-for="n in 4" :key="n" class="col-6">
                <div
                  class="d-flex justify-content-between align-items-center border-bottom border-secondary-subtle pb-2 h-100"
                >
                  <span class="placeholder col-6 rounded"></span>
                  <span class="placeholder col-3 rounded py-2"></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-else class="card card-custom h-100">
          <div class="card-header-custom">
            <h5 class="m-0 fw-bold">{{ t('BaseViews.HomeInstCardTitle') }}</h5>
          </div>

          <div class="card-body p-3 px-sm-4 d-flex flex-column justify-content-between">
            <FormAlert
              v-if="!instDetail.isApproved"
              :text-detail="t('BaseViews.HomeInstCardAlert')"
            />

            <div
              v-if="instDetail.socialReason"
              class="info-row d-flex justify-content-between align-items-center py-2 border-bottom border-secondary-subtle gap-2"
            >
              <span class="text-muted-custom small-label fw-bold">
                {{ t('FormField.SocialReason') }}
              </span>
              <span class="fw-semibold text-body text-end">
                {{ instDetail.socialReason }}
              </span>
            </div>

            <div class="row g-3 mt-1">
              <div v-if="instDetail.isApproved" class="col-6">
                <div
                  class="info-row d-flex justify-content-between align-items-center border-bottom border-secondary-subtle pb-2 h-100 gap-2"
                >
                  <span class="text-muted-custom small-label fw-bold">
                    {{ t('BaseViews.HomeInstCardBomb') }}
                  </span>
                  <span
                    class="badge bg-body-secondary border border-secondary-subtle text-body px-3 py-1.5 fs-6 fw-bold shadow-sm"
                  >
                    {{ instDetail.quantityBomb }}
                  </span>
                </div>
              </div>

              <div v-if="instDetail.isApproved" class="col-6">
                <div
                  class="info-row d-flex justify-content-between align-items-center border-bottom border-secondary-subtle pb-2 h-100 gap-2"
                >
                  <span class="text-muted-custom small-label fw-bold">
                    {{ t('BaseViews.HomeInstCardVehi') }}
                  </span>
                  <span
                    class="badge bg-body-secondary border border-secondary-subtle text-body px-3 py-1.5 fs-6 fw-bold shadow-sm"
                  >
                    {{ instDetail.quantityVehi }}
                  </span>
                </div>
              </div>

              <div class="col-6">
                <div
                  class="info-row d-flex justify-content-between align-items-center border-bottom border-secondary-subtle pb-2 h-100 gap-2"
                >
                  <span class="text-muted-custom small-label fw-bold">
                    {{ t('InterventionViews.MonthInterv') }}
                  </span>
                  <span
                    class="badge bg-body-secondary border border-secondary-subtle text-body px-3 py-1.5 fs-6 fw-bold shadow-sm"
                  >
                    {{ instDetail.quantityIntervMonth }}
                  </span>
                </div>
              </div>

              <div class="col-6">
                <div
                  class="info-row d-flex justify-content-between align-items-center border-bottom border-secondary-subtle pb-2 h-100 gap-2"
                >
                  <span class="text-muted-custom small-label fw-bold">
                    {{ t('InterventionViews.YearInterv') }}
                  </span>
                  <span
                    class="badge bg-body-secondary border border-secondary-subtle text-body px-3 py-1.5 fs-6 fw-bold shadow-sm"
                  >
                    {{ instDetail.quantityIntervYear }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="turnDetail.showCard || turnDetail.isLoadingTurn" class="col-12 col-lg-6">
        <div
          v-if="turnDetail.isLoadingTurn"
          class="card card-shift h-100 placeholder-glow"
          aria-hidden="true"
        >
          <div class="card-header-custom d-flex justify-content-between align-items-center gap-2">
            <span class="placeholder col-5 rounded py-2"></span>
            <span class="placeholder col-3 rounded-pill py-2"></span>
          </div>

          <div class="card-body p-3 px-sm-4 d-flex flex-column justify-content-between">
            <div class="pb-3 border-bottom border-secondary-subtle">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="placeholder col-3 rounded"></span>
                <span class="placeholder col-4 rounded"></span>
              </div>

              <div class="d-flex flex-wrap gap-2">
                <span class="placeholder col-4 rounded py-2"></span>
                <span class="placeholder col-5 rounded py-2"></span>
              </div>
            </div>

            <div class="row g-2 pt-3 align-items-center">
              <div class="col-6 d-flex flex-column gap-2">
                <span class="placeholder col-7 rounded"></span>
                <span class="placeholder col-9 rounded py-2"></span>
              </div>

              <div class="col-6 d-flex flex-column align-items-end gap-2">
                <span class="placeholder col-7 rounded"></span>
                <span class="placeholder col-8 rounded py-2"></span>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="card card-shift h-100">
          <div class="card-header-custom d-flex justify-content-between align-items-center gap-2">
            <h5 class="m-0 fw-bold">{{ t('BaseViews.HomeTurnCardTitle') }}</h5>
            <span class="badge shift-live-badge d-flex align-items-center gap-2 flex-shrink-0">
              <span class="pulse-dot"></span>
              {{ t('BaseViews.HomeTurnCardState') }}
            </span>
          </div>

          <div class="card-body p-3 px-sm-4 d-flex flex-column justify-content-between">
            <div class="pb-3 border-bottom border-secondary-subtle">
              <div class="d-flex justify-content-between align-items-center mb-2 gap-2">
                <span class="text-muted-custom small-label fw-bold">
                  {{ t('BaseViews.HomeTurnCardActive') }}
                </span>
                <span class="fw-bold text-brand-primary fs-6 text-end">
                  {{ turnDetail.activeShift.name }}
                </span>
              </div>

              <div class="d-flex flex-wrap gap-2">
                <span
                  v-for="bombero in turnDetail.activeShift.bomberos"
                  :key="bombero"
                  class="badge bg-body-secondary border border-secondary-subtle text-body fw-normal py-1 px-2 text-truncate mw-100"
                >
                  <i class="bi bi-person-fill me-1 text-secondary"></i>{{ bombero }}
                </span>
              </div>
            </div>

            <div class="row g-2 pt-3 align-items-center">
              <div class="col-6">
                <div class="d-flex flex-column">
                  <span class="text-muted-custom small-label fw-bold">
                    {{ t('BaseViews.HomeTurnCardNext') }}
                  </span>
                  <span class="fw-semibold text-body mt-1 text-truncate">
                    {{ turnDetail.nextShift.name }}
                  </span>
                </div>
              </div>

              <div class="col-6">
                <div class="d-flex flex-column text-end">
                  <span class="text-muted-custom small-label fw-bold">
                    {{ t('BaseViews.HomeTurnCardGuardChange') }}
                  </span>
                  <span class="fw-semibold text-body mt-1">
                    <i class="bi bi-calendar-event me-1 text-brand-primary"></i>
                    {{ turnDetail.nextShift.changeDate }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="shortcutItems.length > 0" class="mt-3">
      <FormTitle :titleText="$t('FormSections.Shortcuts')" />
      <div class="row g-3 pt-2">
        <div v-for="item in shortcutItems" :key="item.route" class="col-6 col-md-4 col-lg-3">
          <div
            class="shortcut-card h-100 p-3 d-flex flex-column justify-content-between"
            role="button"
            tabindex="0"
            @click="goToRoute(item.route)"
            @keydown.enter="goToRoute(item.route)"
          >
            <div class="d-flex justify-content-between align-items-start mb-3">
              <div class="shortcut-icon-box">
                <i class="bi fs-4" :class="item.icon"></i>
              </div>
              <i class="bi bi-arrow-up-right shortcut-arrow"></i>
            </div>

            <div>
              <h6 class="fw-bold mb-1 text-body shortcut-title">{{ item.name }}</h6>
              <small class="text-secondary d-block shortcut-sub">{{ item.subtitle }}</small>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue';
import { useI18n } from 'vue-i18n';
import { useToast } from 'vue-toastification';

import SectionTitle from '@/shared/components/SectionTitle.vue';
import { useAuthStore } from '@/shared/stores/auth.store';
import { useSiteConfigStore } from '@/shared/stores/config.store';
import FormAlert from '@/shared/components/FormAlert.vue';
import FormTitle from '@/shared/components/FormTitle.vue';

import { getHomeInstDetail, getHomeTurnDetail } from '@/features/home/services/home.action';
import { useRouter } from 'vue-router';
import { useMenuStore } from '@/shared/stores/menu.store';
import { isoToLocalDate } from '@/shared/utils/genericFuntions';

const { t } = useI18n();
const authStore = useAuthStore();
const { desactivateSpinner } = useSiteConfigStore();
const toast = useToast();
const router = useRouter();
const menuStore = useMenuStore();

const titleDetail = computed(() => {
  const name = authStore.user?.fullName ?? '';
  return `${t('BaseViews.HomeSubtitle')} ${name}`.trim();
});

const instDetail = reactive({
  isApproved: false,
  socialReason: '',
  quantityBomb: 0,
  quantityVehi: 0,
  quantityIntervMonth: 0,
  quantityIntervYear: 0,
  showCard: false,
  isLoadingInst: true,
});

const userDetail = reactive({
  profileIncomplete: false,
});

const turnDetail = reactive({
  showCard: false,
  isLoadingTurn: true,
  activeShift: {
    name: undefined as undefined | string,
    bomberos: [] as string[],
  },
  nextShift: {
    name: undefined as undefined | string,
    changeDate: undefined as undefined | string,
  },
});

onMounted(() => {
  desactivateSpinner();
  loadInstDetail();
  loadTurnDetail();
});

const loadInstDetail = async () => {
  instDetail.isLoadingInst = true;
  try {
    const respInst = await getHomeInstDetail();

    if (respInst.ok && respInst.data) {
      if (respInst.data.institution) {
        instDetail.isApproved = respInst.data.institution.isApproved;
        instDetail.socialReason = respInst.data.institution.socialReason;
        instDetail.quantityBomb = respInst.data.institution.quantityBomb;
        instDetail.quantityVehi = respInst.data.institution.quantityVehi;
        instDetail.quantityIntervMonth = respInst.data.institution.quantityIntervMonth;
        instDetail.quantityIntervYear = respInst.data.institution.quantityIntervYear;

        instDetail.showCard = true;
      }
      userDetail.profileIncomplete = respInst.data.user.profileIncomplete;
    } else {
      toast.error(t('Messages.ErrorLoading'));
    }
  } finally {
    instDetail.isLoadingInst = false;
  }
};

const loadTurnDetail = async () => {
  turnDetail.isLoadingTurn = true;
  try {
    const respTurn = await getHomeTurnDetail();

    if (respTurn.ok && respTurn.data) {
      turnDetail.activeShift.name = respTurn.data.activeName;
      turnDetail.activeShift.bomberos = respTurn.data.bombList;
      turnDetail.nextShift.name = respTurn.data.nextName;
      turnDetail.nextShift.changeDate = isoToLocalDate(respTurn.data.startDate);

      turnDetail.showCard = true;
    } else {
      toast.error(t('Messages.ErrorLoading'));
    }
  } finally {
    turnDetail.isLoadingTurn = false;
  }
};

const shortcutItems = computed(() => {
  if (!menuStore.menu) return [];

  return menuStore.menu
    .filter((x) => x.shortcut)
    .map((x) => ({
      name: t('Menu.' + x.name),
      icon: x.icon,
      route: x.route,
      subtitle: t('ModuleDescriptions.' + x.name),
    }));
});

const goToRoute = async (route: string) => {
  await router.push(route);
};
</script>

<style lang="css" scoped>
.card-custom {
  border: 1px solid var(--bs-border-color);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.card-header-custom {
  background-color: var(--bs-tertiary-bg);
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--bs-border-color-translucent);
  color: var(--brand-primary);
}

.small-label {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.text-muted-custom {
  color: var(--bs-body-color);
}

.info-row {
  min-height: 40px;
}

.shortcut-card {
  background-color: var(--bs-tertiary-bg);
  border: 1px solid var(--bs-border-color);
  border-radius: 10px;
  cursor: pointer;
  user-select: none;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.shortcut-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(var(--brand-primary-rgb), 0.12);
  color: var(--brand-primary);
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.shortcut-arrow {
  color: var(--bs-secondary-color);
  font-size: 0.95rem;
  opacity: 0.6;
  transition:
    transform 0.2s ease,
    color 0.2s ease,
    opacity 0.2s ease;
}

.shortcut-title {
  font-size: 0.95rem;
  line-height: 1.2;
}

.shortcut-sub {
  font-size: 0.78rem;
  line-height: 1.2;
}

.shortcut-card:active {
  transform: scale(0.98);
  border-color: var(--brand-primary);
}

@media (hover: hover) {
  .shortcut-card:hover {
    transform: translateY(-3px);
    border-color: var(--brand-primary);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25);
  }

  .shortcut-card:hover .shortcut-icon-box {
    background-color: var(--brand-primary);
    color: var(--bs-on-brand-color, #fff);
  }
  .shortcut-card:hover .shortcut-arrow {
    color: var(--brand-primary);
    opacity: 1;
    transform: translate(2px, -2px);
  }
}

.card-shift {
  border: 1px solid var(--bs-border-color) !important;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.text-brand-primary {
  color: var(--brand-primary) !important;
}

.shift-live-badge {
  background-color: rgba(25, 135, 84, 0.15);
  color: #2fb380;
  border: 1px solid rgba(47, 179, 128, 0.35);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  padding: 0.35rem 0.65rem;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background-color: #2fb380;
  display: inline-block;
  animation: pulse-green 2s infinite;
}

@keyframes pulse-green {
  0% {
    box-shadow: 0 0 0 0 rgba(47, 179, 128, 0.7);
  }
  70% {
    box-shadow: 0 0 0 5px rgba(47, 179, 128, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(47, 179, 128, 0);
  }
}
</style>
