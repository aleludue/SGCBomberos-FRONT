<template>
  <div class="container">
    <SectionTitle
      :title="t('InstitutionViews.RoleNewTitle')"
      :subtitle="t('InstitutionViews.RoleNewSubtitle')"
      :breadcrumb="true"
      :breadcrumbDetail="[
        { detail: t('InstitutionViews.MenuTitle'), link: '/institution' },
        { detail: t('InstitutionViews.RoleTitle'), link: '/institution/roles/consult' },
        { detail: t('InstitutionViews.RoleNewTitle') },
      ]"
    />

    <div class="d-flex flex-column">
      <FormLoading :active="loadingPageData" :section="2" />

      <form v-if="!loadingPageData" @submit.prevent="saveNewRole">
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
import { onMounted, ref } from 'vue';
import { useForm } from 'vee-validate';
import { useToast } from 'vue-toastification';
import { useRouter } from 'vue-router';

import BtnBack from '@/shared/components/Button/BtnBack.vue';
import SectionTitle from '@/shared/components/SectionTitle.vue';
import FormTitle from '@/shared/components/FormTitle.vue';
import BtnConfirm from '@/shared/components/Button/BtnConfirm.vue';
import FieldText from '@/shared/components/Inputs/FieldText.vue';
import FormLoading from '@/shared/components/FormLoading.vue';
import { useSiteConfigStore } from '@/shared/stores/config.store';

import { getSiteModules, saveRole } from '@/features/roles/services/roles.action';
import type {
  SaveRoleRequest,
  SiteModulesData,
} from '@/features/roles/interfaces/roles.interfaces';
import RoleModulesCheck from '@/features/institution/components/RoleModulesCheck.vue';

const { t } = useI18n();
const { activeSpinner, desactivateSpinner } = useSiteConfigStore();
const { handleSubmit } = useForm();
const toast = useToast();
const router = useRouter();

const roleDetails = ref({
  name: undefined as string | undefined,
  details: undefined as string | undefined,
  modules: [] as string[],
});

const modulesDetail = ref<SiteModulesData[]>([]);
const loadingPageData = ref(true);

onMounted(async () => {
  desactivateSpinner();

  const { ok, data } = await getSiteModules();

  if (ok && data) {
    modulesDetail.value = data;
    loadingPageData.value = false;
  } else {
    toast.error(t('Messages.ErrorLoading'));
  }
});

const saveNewRole = handleSubmit(async (values) => {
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

  const { ok, message } = await saveRole(req);

  if (ok) {
    toast.success(message);
    await router.push('/institution/roles/consult');
  } else {
    toast.error(message ?? t('Messages.ErrorUpdate'));
  }

  desactivateSpinner();
});
</script>
