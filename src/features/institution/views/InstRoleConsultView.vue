<template>
  <div class="container">
    <SectionTitle
      :title="t('InstitutionViews.RoleTitle')"
      :subtitle="t('InstitutionViews.RoleSubtitle')"
      :breadcrumb="true"
      :breadcrumbDetail="[
        { detail: t('InstitutionViews.MenuTitle'), link: '/institution' },
        { detail: t('InstitutionViews.RoleTitle') },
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
            @click="addRole"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-edit"
            icon="bi-pencil-square"
            :text="t('Buttons.Edit')"
            @applyAction="editRole"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-delete"
            icon="bi-file-earmark-minus"
            :text="t('Buttons.Delete')"
            data-bs-toggle="modal"
            data-bs-target="#roleDeleteModal"
          />
        </div>
      </Table>
    </div>

    <BtnBack :toHome="false" />

    <ModalBase
      ref="roleDeleteModalRef"
      :title-text="t('InstitutionViews.RoleDeleteTitle')"
      modal-name="roleDeleteModal"
      @confirm="delRole"
      @cancel="clearSelect"
    >
      <p class="m-0 text-secondary-themed fw-medium">
        {{ t('InstitutionViews.RoleDeleteMessage') }}
      </p>
    </ModalBase>
  </div>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';

import BtnBack from '@/shared/components/Button/BtnBack.vue';
import SectionTitle from '@/shared/components/SectionTitle.vue';
import Table from '@/shared/components/Table.vue';
import BtnTable from '@/shared/components/Button/BtnTable.vue';
import ModalBase from '@/shared/components/ModalBase.vue';
import { useSiteConfigStore } from '@/shared/stores/config.store';

import type { RolesData } from '@/features/roles/interfaces/roles.interfaces';
import { deleteRole, getRoles } from '@/features/roles/services/roles.action';

const { t } = useI18n();
const { activeSpinner, desactivateSpinner } = useSiteConfigStore();
const toast = useToast();
const router = useRouter();

const tableData = ref<RolesData[]>([]);
const selectedRowId = ref('');
const tableHeads = [t('FormField.Name'), t('FormField.Detail')];
const roleDeleteModalRef = ref<InstanceType<typeof ModalBase> | null>(null);
const loadingDataTable = ref(true);

onMounted(async () => {
  desactivateSpinner();
  await loadDataTable();
});

const loadDataTable = async () => {
  loadingDataTable.value = true;
  tableData.value = [];
  selectedRowId.value = '';

  const { ok, data, message } = await getRoles();

  if (ok) {
    if (data) {
      tableData.value = data.map((role: RolesData) => ({
        id: role.id,
        name: role.name,
        detail: role.detail == null || role.detail === '' ? '-' : role.detail,
      }));
    }
  } else {
    toast.error(message ?? t('Messages.ErrorLoading'));
  }

  loadingDataTable.value = false;
};

const clearSelect = () => {
  selectedRowId.value = '';
};

const addRole = async () => {
  await router.push(`/institution/roles/new`);
};

const editRole = async () => {
  if (selectedRowId.value) {
    await router.push(`/institution/roles/${selectedRowId.value}/edit`);
  } else {
    toast.error(t('Validations.NoSelected'));
  }
};

const delRole = async () => {
  if (selectedRowId.value) {
    activeSpinner(t('Messages.Delete'));

    const { ok, message } = await deleteRole(selectedRowId.value);

    if (ok) {
      toast.success(message);
      roleDeleteModalRef.value?.close();
      await loadDataTable();
    } else {
      toast.error(message || t('Messages.ErrorDelete'));
    }

    desactivateSpinner();
  } else {
    toast.error(t('Validations.NoSelected'));
  }
};
</script>
