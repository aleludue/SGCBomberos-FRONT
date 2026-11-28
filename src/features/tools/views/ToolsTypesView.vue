<template>
  <div class="container">
    <SectionTitle
      :title="t('ToolsViews.TypesTitle')"
      :subtitle="t('ToolsViews.TypesSubtitle')"
      :breadcrumb="true"
      :breadcrumbDetail="[
        { detail: t('ToolsViews.MenuTitle'), link: '/tools' },
        { detail: t('ToolsViews.TypesTitle') },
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
            data-bs-target="#toolTypeModal"
            @click="addToolType"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-edit"
            icon="bi-pencil-square"
            :text="t('Buttons.Edit')"
            data-bs-toggle="modal"
            data-bs-target="#toolTypeModal"
            @click="editToolType"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-delete"
            icon="bi-file-earmark-minus"
            :text="t('Buttons.Delete')"
            data-bs-toggle="modal"
            data-bs-target="#delToolTypeModal"
          />
        </div>
      </Table>
    </div>

    <BtnBack :toHome="false" />

    <ModalBase
      ref="delToolTypeModalRef"
      :title-text="t('ToolsViews.TypesDeleteTitle')"
      modal-name="delToolTypeModal"
      @confirm="delToolType"
      @cancel="clearSelectedToolType"
    >
      <p class="m-0 text-secondary-themed fw-medium">{{ t('ToolsViews.TypesDeleteMessage') }}</p>
    </ModalBase>

    <ModalBase
      ref="toolTypeModalRef"
      :title-text="t('ToolsViews.ToolTypeModalTitle')"
      title-icon="bi-pencil-square"
      modal-name="toolTypeModal"
      form-name="toolTypeForm"
      btn-type="submit"
      :btn-text="isNewToolType ? t('Buttons.Save') : t('Buttons.Update')"
      @cancel="clearSelectedToolType"
    >
      <form @submit.prevent="saveChangeToolType" id="toolTypeForm">
        <div class="row g-3">
          <FieldText
            :label-text="t('FormField.Name')"
            field-name="modalToolTypeName"
            :is-required="true"
            :max-length="100"
            :is-login-form="true"
            v-model:text-det="modalRegDetail.name"
          />

          <FieldText
            :label-text="t('FormField.Detail')"
            field-name="modalToolTypeDetail"
            :is-textarea="true"
            v-model:text-det="modalRegDetail.detail"
            :is-required="false"
            :max-length="250"
            :is-login-form="true"
          />
        </div>
      </form>
    </ModalBase>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { onMounted, ref } from 'vue';
import { useToast } from 'vue-toastification';
import { useForm } from 'vee-validate';

import SectionTitle from '@/shared/components/SectionTitle.vue';
import BtnBack from '@/shared/components/Button/BtnBack.vue';
import BtnTable from '@/shared/components/Button/BtnTable.vue';
import Table from '@/shared/components/Table.vue';
import FieldText from '@/shared/components/Inputs/FieldText.vue';
import ModalBase from '@/shared/components/ModalBase.vue';
import { useSiteConfigStore } from '@/shared/stores/config.store';

import type { ToolTypeData } from '@/features/tools/interfaces/tools.interfaces';
import {
  deleteToolType,
  getToolTypes,
  saveToolType,
  updateToolType,
} from '@/features/tools/services/toolType.action';

const { activeSpinner, desactivateSpinner } = useSiteConfigStore();
const { t } = useI18n();
const toast = useToast();
const { handleSubmit, resetForm } = useForm();

const tableHeads = [t('FormField.Name'), t('FormField.Detail'), t('ToolsViews.ToolCount')];
const tableData = ref<ToolTypeData[]>([]);
const isNewToolType = ref(false);
const selectedRowId = ref('');
const delToolTypeModalRef = ref<InstanceType<typeof ModalBase> | null>(null);
const toolTypeModalRef = ref<InstanceType<typeof ModalBase> | null>(null);
const loadingDataTable = ref(true);

const modalRegDetail = ref<ToolTypeData>({
  id: '',
  name: '',
  detail: '',
  cantTools: 0,
});

onMounted(() => {
  desactivateSpinner();
  loadDataTable();
});

const loadDataTable = async () => {
  loadingDataTable.value = true;
  tableData.value = [];
  selectedRowId.value = '';

  const toolTypes = await getToolTypes();

  if (toolTypes.ok) {
    if (toolTypes.data) {
      tableData.value = toolTypes.data.map((type: ToolTypeData) => ({
        id: type.id,
        name: type.name,
        detail: type.detail == null || type.detail === '' ? '-' : type.detail,
        cantTools: type.cantTools,
      }));
    }
  } else {
    toast.error(toolTypes.message ?? t('Messages.ErrorLoading'));
  }

  loadingDataTable.value = false;
};

const clearSelectedToolType = () => {
  selectedRowId.value = '';
  resetForm();
};

const addToolType = () => {
  isNewToolType.value = true;
  modalRegDetail.value = {
    id: '',
    name: '',
    detail: '',
    cantTools: 0,
  };

  selectedRowId.value = '';
  resetForm();
};

const editToolType = () => {
  const typeDet = tableData.value.find((tl) => tl.id === selectedRowId.value);

  if (typeDet) {
    isNewToolType.value = false;
    modalRegDetail.value.id = typeDet.id;
    modalRegDetail.value.name = typeDet.name;
    modalRegDetail.value.detail = typeDet.detail === '-' ? '' : typeDet.detail;
    resetForm();
  }
};

const saveChangeToolType = handleSubmit(async () => {
  activeSpinner(t('Messages.Update'));

  const { ok, message } = isNewToolType.value
    ? await saveToolType(modalRegDetail.value.name, modalRegDetail.value.detail || '')
    : await updateToolType(
        modalRegDetail.value.id,
        modalRegDetail.value.name,
        modalRegDetail.value.detail || '',
      );

  desactivateSpinner();

  if (ok) {
    toast.success(message);
    toolTypeModalRef.value?.close();
    loadDataTable();
  } else {
    toast.error(message || t('Messages.ErrorUpdate'));
  }
});

const delToolType = async () => {
  if (selectedRowId.value) {
    activeSpinner(t('Messages.Delete'));
    const { ok, message } = await deleteToolType(selectedRowId.value);
    desactivateSpinner();

    if (ok) {
      toast.success(message);
      delToolTypeModalRef.value?.close();
      loadDataTable();
    } else {
      toast.error(message || t('Messages.ErrorDelete'));
    }
  }
};
</script>
