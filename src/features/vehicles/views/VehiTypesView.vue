<template>
  <div class="container">
    <SectionTitle
      :title="t('VehiclesViews.TypesTitle')"
      :subtitle="t('VehiclesViews.TypesSubtitle')"
      :breadcrumb="true"
      :breadcrumbDetail="[
        { detail: t('VehiclesViews.MenuTitle'), link: '/vehicles' },
        { detail: t('VehiclesViews.TypesTitle') },
      ]"
    />

    <div class="d-flex flex-column gap-2">
      <Table
        :tableHeads="tableHeads"
        :tableData="tableData"
        :loading="loadingDataTable"
        v-model:select-row-id="selectedRowId"
      >
        <div class="row row-cols-2 row-cols-sm-auto g-2 mx-0">
          <BtnTable
            :activeBtn="true"
            btnClass="btn-action-add"
            icon="bi-file-earmark-plus"
            :text="$t('Buttons.Add')"
            data-bs-toggle="modal"
            data-bs-target="#vehiTypeModal"
            @click="addVehiType"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-edit"
            icon="bi-pencil-square"
            :text="t('Buttons.Edit')"
            data-bs-toggle="modal"
            data-bs-target="#vehiTypeModal"
            @click="editVehiType"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-delete"
            icon="bi-file-earmark-minus"
            :text="t('Buttons.Delete')"
            data-bs-toggle="modal"
            data-bs-target="#vehiTypeDeleteModal"
          />
        </div>
      </Table>
    </div>

    <BtnBack :toHome="false" />

    <ModalBase
      ref="vehiTypeDeleteModalRef"
      :title-text="t('VehiclesViews.TypesDeleteTitle')"
      modal-name="vehiTypeDeleteModal"
      @confirm="deleteVehiType"
      @cancel="clearSelVehiType"
    >
      <p class="m-0 text-secondary-themed fw-medium">
        {{ t('VehiclesViews.TypesDeleteMessage') }}
      </p>
    </ModalBase>

    <ModalBase
      ref="vehiTypeModalRef"
      :title-text="t('VehiclesViews.VehiTypeModalTitle')"
      title-icon="bi-pencil-square"
      modal-name="vehiTypeModal"
      form-name="vehiTypeForm"
      btn-type="submit"
      :btn-text="isNewVehiType ? t('Buttons.Save') : t('Buttons.Update')"
      @cancel="clearSelVehiType"
    >
      <form @submit.prevent="saveChangeVehiType" id="vehiTypeForm" class="row g-3">
        <FieldText
          :label-text="t('FormField.Name')"
          field-name="modalVehiTypeName"
          :is-required="true"
          :max-length="100"
          :is-login-form="true"
          v-model:text-det="modalRegDetail.name"
        />

        <FieldText
          :label-text="t('FormField.Detail')"
          field-name="modalVehiTypeDetail"
          :is-textarea="true"
          v-model:text-det="modalRegDetail.detail"
          :is-required="false"
          :max-length="250"
          :is-login-form="true"
        />
      </form>
    </ModalBase>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useToast } from 'vue-toastification';
import { useForm } from 'vee-validate';

import Table from '@/shared/components/Table.vue';
import BtnBack from '@/shared/components/Button/BtnBack.vue';
import SectionTitle from '@/shared/components/SectionTitle.vue';
import BtnTable from '@/shared/components/Button/BtnTable.vue';
import ModalBase from '@/shared/components/ModalBase.vue';
import FieldText from '@/shared/components/Inputs/FieldText.vue';

import { useSiteConfigStore } from '@/shared/stores/config.store';
import {
  deleteVehicleType,
  getVehicleTypes,
  saveVehicleType,
  updateVehicleType,
} from '@/features/vehicles/services/vehicleType.action';
import type { VehicleTypeData } from '@/features/vehicles/interfaces/vehicles.interfaces';

const { desactivateSpinner, activeSpinner } = useSiteConfigStore();
const { t } = useI18n();
const toast = useToast();
const { handleSubmit, resetForm } = useForm();

const tableHeads = [t('FormField.Name'), t('FormField.Detail'), t('VehiclesViews.VehiCount')];
const tableData = ref<VehicleTypeData[]>([]);
const isNewVehiType = ref(false);
const selectedRowId = ref('');
const vehiTypeDeleteModalRef = ref<InstanceType<typeof ModalBase> | null>(null);
const vehiTypeModalRef = ref<InstanceType<typeof ModalBase> | null>(null);
const loadingDataTable = ref(true);

const modalRegDetail = ref<VehicleTypeData>({
  id: '',
  name: '',
  detail: '',
  cantVehicles: 0,
});

onMounted(() => {
  desactivateSpinner();
  loadDataTable();
});

const loadDataTable = async () => {
  loadingDataTable.value = true;
  tableData.value = [];
  selectedRowId.value = '';

  const vehicleTypes = await getVehicleTypes();

  if (vehicleTypes.ok) {
    if (vehicleTypes.data) {
      tableData.value = vehicleTypes.data.map((type: VehicleTypeData) => ({
        id: type.id,
        name: type.name,
        detail: type.detail == null || type.detail === '' ? '-' : type.detail,
        cantVehicles: type.cantVehicles,
      }));
    }
  } else {
    toast.error(vehicleTypes.message ?? t('Messages.ErrorLoading'));
  }

  loadingDataTable.value = false;
};

const addVehiType = () => {
  isNewVehiType.value = true;
  modalRegDetail.value = {
    id: '',
    name: '',
    detail: '',
    cantVehicles: 0,
  };
  selectedRowId.value = '';
  resetForm();
};

const editVehiType = () => {
  const selType = tableData.value.find((tl) => tl.id === selectedRowId.value);

  if (selType) {
    isNewVehiType.value = false;
    modalRegDetail.value.id = selType.id;
    modalRegDetail.value.name = selType.name;
    modalRegDetail.value.detail = selType.detail === '-' ? '' : selType.detail;
    resetForm();
  }
};

const saveChangeVehiType = handleSubmit(async () => {
  activeSpinner(t('Messages.Update'));

  const { ok, message } = isNewVehiType.value
    ? await saveVehicleType(modalRegDetail.value.name, modalRegDetail.value.detail || '')
    : await updateVehicleType(
        modalRegDetail.value.id,
        modalRegDetail.value.name,
        modalRegDetail.value.detail || '',
      );

  desactivateSpinner();

  if (ok) {
    toast.success(message);
    vehiTypeModalRef.value?.close();
    loadDataTable();
  } else {
    toast.error(message || t('Messages.ErrorUpdate'));
  }
});

const deleteVehiType = async () => {
  if (selectedRowId.value) {
    activeSpinner(t('Messages.Delete'));
    const result = await deleteVehicleType(selectedRowId.value);
    desactivateSpinner();

    if (result.ok) {
      toast.success(result.message);
      vehiTypeDeleteModalRef.value?.close();
      loadDataTable();
    } else {
      toast.error(result.message || t('Messages.ErrorDelete'));
    }
  }
};

const clearSelVehiType = () => {
  selectedRowId.value = '';
  resetForm();
};
</script>
