<template>
  <div class="container">
    <SectionTitle
      :title="t('InstitutionViews.RoleEditTitle')"
      :subtitle="t('InstitutionViews.RoleEditSubtitle')"
      :breadcrumb="true"
      :breadcrumbDetail="[
        { detail: t('InstitutionViews.MenuTitle'), link: '/institution' },
        { detail: t('InstitutionViews.RoleTitle'), link: '/institution/roles/consult' },
        { detail: t('InstitutionViews.RoleEditTitle') },
      ]"
    />

    <div class="d-flex flex-column">
      <FormLoading :active="loadingPageData" :section="2" />

      <form v-if="!loadingPageData" @submit.prevent="saveEditRole">
        <FormTitle :titleText="$t('FormSections.BaseData')" />
        <div class="row mb-3">
          <FieldText
            :label-text="t('FormField.Name')"
            field-name="name"
            v-model:text-det="roleDetails.name"
            :is-required="true"
            :max-length="25"
            :is-login-form="true"
          />

          <FieldText
            :label-text="t('FormField.Detail')"
            field-name="details"
            :is-textarea="true"
            v-model:text-det="roleDetails.details"
            :is-required="false"
            :max-length="250"
            :is-login-form="true"
          />
        </div>

        <FormTitle :titleText="$t('FormSections.Modules')" />
        <RoleModulesCheck
          :modules-detail="modulesDetail"
          v-model:modules-selected="roleDetails.modules"
        />

        <div class="d-flex mt-3 mb-0 w-100 btn-responsive-wrapper">
          <BtnConfirm type="submit" size="sm" :text-detail="$t('Buttons.Save')" />
        </div>
      </form>
    </div>

    <BtnBack :toHome="false" />
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { computed, onMounted, ref } from 'vue';
import { useForm } from 'vee-validate';
import { useToast } from 'vue-toastification';
import { useRoute } from 'vue-router';

import BtnBack from '@/shared/components/Button/BtnBack.vue';
import SectionTitle from '@/shared/components/SectionTitle.vue';
import FormTitle from '@/shared/components/FormTitle.vue';
import BtnConfirm from '@/shared/components/Button/BtnConfirm.vue';
import FieldText from '@/shared/components/Inputs/FieldText.vue';
import FormLoading from '@/shared/components/FormLoading.vue';
import { useSiteConfigStore } from '@/shared/stores/config.store';

import RoleModulesCheck from '@/features/institution/components/RoleModulesCheck.vue';
import type {
  SaveRoleRequest,
  SiteModulesData,
} from '@/features/roles/interfaces/roles.interfaces';
import { getRoleDetail, getSiteModules, updateRole } from '@/features/roles/services/roles.action';

const { t } = useI18n();
const { activeSpinner, desactivateSpinner } = useSiteConfigStore();
const { handleSubmit } = useForm();
const toast = useToast();
const route = useRoute();

const modulesDetail = ref<SiteModulesData[]>([]);
const roleId = computed(() => route.params.id ?? '').value.toString();
const loadingPageData = ref(true);

const roleDetails = ref({
  name: undefined as string | undefined,
  details: undefined as string | undefined,
  modules: [] as string[],
});

onMounted(async () => {
  desactivateSpinner();

  const [siteModResult, roleDetResult] = await Promise.all([
    getSiteModules(),
    getRoleDetail(roleId),
  ]);

  if (siteModResult.ok && siteModResult.data && roleDetResult.ok && roleDetResult.data) {
    modulesDetail.value = siteModResult.data;

    roleDetails.value = {
      name: roleDetResult.data.name,
      details: roleDetResult.data.detail,
      modules: roleDetResult.data.modules,
    };

    loadingPageData.value = false;
  } else {
    toast.error(t('Messages.ErrorLoading'));
  }
});

const saveEditRole = handleSubmit(async (values) => {
  if (roleDetails.value.modules.length == 0) {
    toast.error(t('Validations.NoSelected'));
    return;
  }

  activeSpinner(t('Messages.Update'));

  const req: SaveRoleRequest = {
    name: values.name,
    detail: values.details,
    modules: roleDetails.value.modules,
  };

  const { ok, message } = await updateRole(roleId, req);

  if (ok) {
    toast.success(message);
  } else {
    toast.error(message ?? t('Messages.ErrorUpdate'));
  }

  desactivateSpinner();
});
</script>
