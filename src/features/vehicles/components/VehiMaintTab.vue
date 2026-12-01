<template>
  <div class="tab-pane fade" id="maint-tab-pane" role="tabpanel" tabindex="0">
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
            :text="t('Buttons.Add')"
            data-bs-toggle="modal"
            data-bs-target="#vehiMantModal"
            @click="addVehiMaint"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-edit"
            icon="bi-pencil-square"
            :text="t('Buttons.Edit')"
            data-bs-toggle="modal"
            data-bs-target="#vehiMantModal"
            @click="editVehiMaint"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-delete"
            icon="bi-file-earmark-minus"
            :text="t('Buttons.Delete')"
            data-bs-toggle="modal"
            data-bs-target="#vehiMantDeleteModal"
          />
        </div>
      </Table>
    </div>

    <ModalBase
      ref="vehiMantDeleteModalRef"
      :title-text="t('VehiclesViews.DeleteMaintenanceTitle')"
      modal-name="vehiMantDeleteModal"
      @confirm="deleteVehiMaint"
    >
      <p class="m-0 text-secondary-themed fw-medium">
        {{ t('VehiclesViews.DeleteMaintenanceMessage') }}
      </p>
    </ModalBase>

    <ModalBase
      ref="vehiMantModalRef"
      :title-text="t('VehiclesViews.VehiMantModalTitle')"
      modal-name="vehiMantModal"
      form-name="vehiMantForm"
      btn-type="submit"
      :btn-text="isNewVehiTMant ? t('Buttons.Save') : t('Buttons.Update')"
    >
      <form @submit.prevent="saveVehiMant" id="vehiMantForm" class="row g-3">
        <FieldDate
          :label-text="t('FormField.RealizationDate')"
          v-model:date-val="modalRegDetail.maintenanceDate"
          :is-required="true"
          :min-date="new Date(new Date().setFullYear(new Date().getFullYear() - 50))"
          :max-date="new Date()"
          :is-login-form="true"
          field-name="modalVehiMantDate"
        />

        <FieldText
          :label-text="t('FormField.Description')"
          field-name="modalVehiMantDesc"
          :is-required="true"
          :max-length="500"
          :is-login-form="true"
          :is-textarea="true"
          v-model:text-det="modalRegDetail.description"
        />
      </form>
    </ModalBase>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useToast } from 'vue-toastification';
import { useForm } from 'vee-validate';

import FieldDate from '@/shared/components/Inputs/FieldDate.vue';
import FieldText from '@/shared/components/Inputs/FieldText.vue';
import BtnTable from '@/shared/components/Button/BtnTable.vue';
import ModalBase from '@/shared/components/ModalBase.vue';
import Table from '@/shared/components/Table.vue';
import { isoToLocalDate, localDateToIso } from '@/shared/utils/genericFuntions';
import { useSiteConfigStore } from '@/shared/stores/config.store';

import {
  deleteVehicleMaintenance,
  getVehicleMaintenanceDetails,
  saveVehicleMaintenance,
  updateVehicleMaintenance,
} from '@/features/vehicles/services/vehicles.action';
import type { VehicleMaintenanceData } from '@/features/vehicles/interfaces/vehicles.interfaces';

const { t } = useI18n();
const toast = useToast();
const { desactivateSpinner, activeSpinner } = useSiteConfigStore();
const { handleSubmit, resetForm } = useForm();

const props = withDefaults(
  defineProps<{
    id: string;
  }>(),
  {
    id: '',
  },
);

const emit = defineEmits<{
  maintCant: [maintQuantity: number];
}>();

const tableHeads = [t('FormField.RealizationDate'), t('FormField.Description')];
const tableData = ref<VehicleMaintenanceData[]>([]);
const isNewVehiTMant = ref(false);
const selectedRowId = ref('');
const vehiMantDeleteModalRef = ref<InstanceType<typeof ModalBase> | null>(null);
const vehiMantModalRef = ref<InstanceType<typeof ModalBase> | null>(null);
const loadingDataTable = ref(true);

const modalRegDetail = ref<VehicleMaintenanceData>({
  id: '',
  description: '',
  maintenanceDate: '',
});

onMounted(async () => {
  if (props.id === '') {
    return;
  }

  loadDataTable();
});

const loadDataTable = async () => {
  loadingDataTable.value = true;
  tableData.value = [];

  const { ok, data, message } = await getVehicleMaintenanceDetails(props.id);

  if (ok) {
    if (data) {
      tableData.value = data.map((maint: VehicleMaintenanceData) => ({
        id: maint.id,
        maintenanceDate: isoToLocalDate(maint.maintenanceDate),
        description: maint.description,
      }));

      emit('maintCant', tableData.value.length);
    }
  } else {
    toast.error(message ?? t('Messages.ErrorLoading'));
  }

  loadingDataTable.value = false;
};

const addVehiMaint = () => {
  isNewVehiTMant.value = true;
  modalRegDetail.value = {
    id: '',
    description: '',
    maintenanceDate: '',
  };

  resetForm();
};

const editVehiMaint = () => {
  const mantDet = tableData.value.find((tl) => tl.id === selectedRowId.value);

  if (mantDet) {
    isNewVehiTMant.value = false;
    modalRegDetail.value.id = mantDet.id;
    modalRegDetail.value.description = mantDet.description;
    modalRegDetail.value.maintenanceDate = localDateToIso(mantDet.maintenanceDate);
    resetForm();
  }
};

const saveVehiMant = handleSubmit(async () => {
  activeSpinner(t('Messages.Update'));

  const { ok, message } = isNewVehiTMant.value
    ? await saveVehicleMaintenance(
        props.id,
        modalRegDetail.value.maintenanceDate,
        modalRegDetail.value.description,
      )
    : await updateVehicleMaintenance(
        modalRegDetail.value.id,
        props.id,
        modalRegDetail.value.maintenanceDate,
        modalRegDetail.value.description,
      );

  desactivateSpinner();

  if (ok) {
    toast.success(message);
    vehiMantModalRef.value?.close();
    loadDataTable();
  } else {
    toast.error(message || t('Messages.ErrorUpdate'));
  }
});

const deleteVehiMaint = async () => {
  if (selectedRowId.value) {
    activeSpinner(t('Messages.Delete'));
    const result = await deleteVehicleMaintenance(selectedRowId.value, props.id);
    desactivateSpinner();

    if (result.ok) {
      toast.success(result.message);
      vehiMantDeleteModalRef.value?.close();
      loadDataTable();
    } else {
      toast.error(result.message || t('Messages.ErrorDelete'));
    }
  }
};
</script>
