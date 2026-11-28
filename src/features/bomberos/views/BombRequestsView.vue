<template>
  <div class="container">
    <SectionTitle
      :title="t('BomberosViews.RequestsTitle')"
      :subtitle="t('BomberosViews.RequestsSubtitle')"
      :breadcrumb="true"
      :breadcrumbDetail="[
        { detail: $t('BomberosViews.MenuTitle'), link: '/bomberos' },
        { detail: $t('BomberosViews.RequestsTitle') },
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
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-approve"
            icon="bi-check-circle"
            :text="$t('Buttons.Approve')"
            @applyAction="manageUser(true)"
          />

          <BtnTable
            :activeBtn="selectedRowId !== ''"
            btnClass="btn-action-reject"
            icon="bi-x-circle"
            :text="$t('Buttons.Reject')"
            @applyAction="manageUser(false)"
          />
        </div>
      </Table>
    </div>

    <BtnBack :toHome="false" />
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useToast } from 'vue-toastification';

import Table from '@/shared/components/Table.vue';
import BtnBack from '@/shared/components/Button/BtnBack.vue';
import SectionTitle from '@/shared/components/SectionTitle.vue';
import BtnTable from '@/shared/components/Button/BtnTable.vue';
import { useSiteConfigStore } from '@/shared/stores/config.store';

import { getPendingBomb, processRequest } from '@/features/bomberos/services/bomberos.action';
import type { PendingBombDetail } from '@/features/bomberos/interfaces/bomberos.interfaces';

const toast = useToast();
const { t } = useI18n();
const { activeSpinner, desactivateSpinner } = useSiteConfigStore();

const tableHeads = [t('FormField.FullName'), t('FormField.Email')];
const tableData = ref<PendingBombDetail[]>([]);
const selectedRowId = ref('');
const loadingDataTable = ref(true);

onMounted(async () => {
  desactivateSpinner();
  await loadDataTable();
});

const loadDataTable = async () => {
  loadingDataTable.value = true;

  tableData.value = [];
  selectedRowId.value = '';

  const { ok, data, message } = await getPendingBomb();

  if (!ok) {
    toast.error(message ?? t('Messages.ErrorLoading'));
    return;
  }

  if (data) {
    tableData.value = data.map((bombero: PendingBombDetail) => ({
      id: bombero.id,
      fullName: bombero.fullName,
      email: bombero.email,
    }));
  }

  loadingDataTable.value = false;
};

const manageUser = async (isApprove: boolean) => {
  if (!selectedRowId.value) {
    toast.error(t('Validations.NoSelected'));
    return;
  }

  activeSpinner(t('Messages.Update'));

  const { ok, message } = await processRequest(selectedRowId.value, isApprove);

  desactivateSpinner();

  if (ok) {
    toast.success(message);
    await loadDataTable();
  } else {
    toast.error(message || t('Messages.ErrorUpdate'));
  }
};
</script>
