<template>
  <div class="container">
    <SectionTitle
      :title="$t('BaseViews.ProfileTitle')"
      :subtitle="$t('BaseViews.ProfileSubtitle')"
      :breadcrumb="true"
      :breadcrumbDetail="[{ detail: $t('BaseViews.ProfileTitle') }]"
    />

    <div class="d-flex flex-column">
      <FormLoading :active="loadingPageData" :section="4" />

      <form v-if="!loadingPageData" @submit.prevent="saveChanges">
        <FormTitle :titleText="$t('FormSections.BaseData')" />
        <div class="row mb-3">
          <FieldText
            :label-text="$t('FormField.FullName')"
            field-name="fullName"
            :is-required="true"
            :max-length="100"
            v-model:text-det="profileDetails.fullName"
          />

          <FieldSelector
            :label-text="$t('FormField.Gender')"
            :options-list="genderOptions"
            :is-required="true"
            v-model:option="profileDetails.gender"
            field-name="gender"
          />

          <FieldReadOnly :labelText="$t('FormField.Email')" :valueText="profileDetails.email" />

          <FieldReadOnly
            :labelText="$t('FormField.InternalNum')"
            :valueText="profileDetails.internalNum?.toString()"
          />

          <FieldSelector
            :label-text="$t('FormField.DocumentType')"
            :readonly="false"
            :options-list="docTypesList"
            :is-required="true"
            v-model:option="profileDetails.docType"
            field-name="docType"
          />

          <FieldNumber
            :label-text="$t('FormField.DocumentNum')"
            v-model:num-val="profileDetails.docNum"
            field-name="docNum"
            :is-required="true"
          />

          <FieldDate
            :label-text="$t('FormField.BirthDate')"
            v-model:date-val="profileDetails.dateBirth"
            :is-required="true"
            :min-date="new Date(new Date().setFullYear(new Date().getFullYear() - 100))"
            :max-date="new Date()"
            field-name="dateBirth"
          />
        </div>

        <FormTitle :titleText="$t('FormSections.InstitConfig')" />
        <div class="row mb-3">
          <FieldSelector
            :label-text="$t('FormField.Institution')"
            v-model:option="profileDetails.institution"
            :readonly="true"
            :options-list="institutionList"
            field-name="institution"
          />

          <FieldSelector
            v-if="!profileDetails.institution"
            :label-text="$t('FormField.InstitutionProposed')"
            v-model:option="profileDetails.institutionProposed"
            :readonly="false"
            :options-list="institutionList"
            field-name="institutionProposed"
          />
        </div>

        <FormTitle :titleText="$t('FormSections.Contact')" />
        <div class="row mb-3">
          <FieldPhone
            :label-text="$t('FormField.CellPhone')"
            :phone-val="profileDetails.cellPhone"
            :is-required="true"
            field-name="cellPhone"
          />

          <FieldPhone
            :label-text="$t('FormField.HomePhone')"
            :phone-val="profileDetails.homePhone"
            field-name="homePhone"
          />
        </div>

        <FormTitle :titleText="$t('FormSections.Address')" />
        <div class="row mb-3">
          <FieldSelector
            :label-text="$t('FormField.Province')"
            v-model:option="profileDetails.province"
            :options-list="provinceList"
            field-name="province"
            :is-required="true"
          />

          <FieldSelector
            :label-text="$t('FormField.City')"
            v-model:option="profileDetails.locality"
            :options-list="localidadList"
            field-name="locality"
            :is-required="true"
          />

          <FieldText
            :label-text="$t('FormField.Street')"
            field-name="direction"
            :is-required="true"
            :max-length="100"
            v-model:text-det="profileDetails.direction"
          />

          <FieldNumber
            :label-text="$t('FormField.StreetNum')"
            v-model:num-val="profileDetails.dirNumber"
            field-name="dirNumber"
          />

          <FieldNumber
            :label-text="$t('FormField.StreetFloor')"
            v-model:num-val="profileDetails.dirFloor"
            field-name="dirFloor"
          />

          <FieldText
            :label-text="$t('FormField.StreetDept')"
            field-name="dirDpto"
            :max-length="10"
            v-model:text-det="profileDetails.dirDpto"
          />
        </div>

        <div class="d-flex mt-3 mb-0 w-100 btn-responsive-wrapper">
          <BtnConfirm type="submit" size="sm" :text-detail="$t('Buttons.Save')" />
        </div>
      </form>

      <BtnBack :toHome="true" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, reactive, ref, watch } from 'vue';
import { useToast } from 'vue-toastification';
import { useI18n } from 'vue-i18n';
import { useForm } from 'vee-validate';

import { useSiteConfigStore } from '@/shared/stores/config.store';
import { useAuthStore } from '@/shared/stores/auth.store';
import {
  getDocTypesList,
  getLocalitiesList,
  getProvincesList,
} from '@/shared/services/generic.action';
import { genericOptionsList } from '@/shared/composables/genericOptionList';
import SectionTitle from '@/shared/components/SectionTitle.vue';
import FormTitle from '@/shared/components/FormTitle.vue';
import BtnBack from '@/shared/components/Button/BtnBack.vue';
import FieldText from '@/shared/components/Inputs/FieldText.vue';
import FieldSelector from '@/shared/components/Inputs/FieldSelector.vue';
import FieldReadOnly from '@/shared/components/Inputs/FieldReadOnly.vue';
import FieldNumber from '@/shared/components/Inputs/FieldNumber.vue';
import FieldPhone from '@/shared/components/Inputs/FieldPhone.vue';
import FieldDate from '@/shared/components/Inputs/FieldDate.vue';
import BtnConfirm from '@/shared/components/Button/BtnConfirm.vue';
import FormLoading from '@/shared/components/FormLoading.vue';

import { getProfileDetail, updateProfileDetail } from '@/features/account/services/profile.action';
import { getInstitutions } from '@/features/institution/services/institution.action';
import type { SaveProfileDetail } from '@/features/account/interfaces/profile.interface';

const toast = useToast();
const { t } = useI18n();
const authStore = useAuthStore();
const { activeSpinner, desactivateSpinner } = useSiteConfigStore();
const { handleSubmit, resetForm } = useForm();

const profileDetails = reactive({
  fullName: '',
  email: '',
  gender: 0,
  internalNum: 0,
  docType: 0,
  docNum: 0,
  dateBirth: undefined as Date | undefined,
  cellPhone: '',
  homePhone: '',
  province: '',
  locality: '',
  direction: '',
  dirNumber: undefined as number | undefined,
  dirFloor: undefined as number | undefined,
  dirDpto: '',
  institution: 0,
  institutionProposed: 0,
});

const provinceList = ref<{ id: string; name: string }[]>([]);
const localidadList = ref<{ id: string; name: string }[]>([]);
const docTypesList = ref<{ id: string; name: string }[]>([]);
const institutionList = ref<{ id: string; name: string }[]>([]);
const genderOptions = genericOptionsList().genderList;
const loadingPageData = ref(true);

onMounted(async () => {
  desactivateSpinner();

  const [docTypesDet, provDetail, instDetail, profDet] = await Promise.all([
    getDocTypesList(),
    getProvincesList(),
    getInstitutions(),
    getProfileDetail(),
  ]);

  if (
    provDetail.ok &&
    provDetail.data &&
    docTypesDet.ok &&
    docTypesDet.data &&
    instDetail.ok &&
    instDetail.data
  ) {
    provinceList.value = provDetail.data;
    docTypesList.value = docTypesDet.data;
    institutionList.value = instDetail.data;

    if (profDet.ok && profDet.data) {
      Object.assign(profileDetails, profDet.data);
      resetForm({ values: { ...profDet.data } });
      loadingPageData.value = false;
    } else {
      toast.error(t('Messages.ErrorLoading'));
    }
  } else {
    toast.error(t('Messages.ErrorLoading'));
  }
});

const saveChanges = handleSubmit(async (values) => {
  activeSpinner(t('Messages.Update'));

  const req: SaveProfileDetail = {
    fullName: values.fullName,
    gender: values.gender,
    docType: values.docType,
    docNum: values.docNum,
    dateBirth: values.dateBirth,
    homePhone: values.homePhone || undefined,
    cellPhone: values.cellPhone,
    direction: values.direction,
    dirNum: values.dirNumber || undefined,
    dirFloor: values.dirFloor || undefined,
    dirDpto: values.dirDpto,
    locality: values.locality,
    institutionProposed: values.institutionProposed,
  };

  const serviceConfig = await updateProfileDetail(req);

  if (serviceConfig.ok) {
    toast.success(serviceConfig.message);
    authStore.updateUserName(values.fullName as string);
  } else {
    toast.error(serviceConfig.message ?? t('Messages.ErrorUpdate'));
  }

  desactivateSpinner();
});

watch(
  () => profileDetails.province,
  async (newVal, oldVal) => {
    if (newVal === oldVal) return;

    localidadList.value = [];
    profileDetails.locality = '';

    if (!newVal) return;

    const { ok, data } = await getLocalitiesList(newVal);

    if (ok && data) {
      localidadList.value = data;
    }
  },
);
</script>
