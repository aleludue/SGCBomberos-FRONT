import { bffService } from '@/api/bffService';
import type {
  GetRoleDetailResponse,
  GetRolesResponse,
  GetSiteModulesResponse,
  RolesData,
  SaveRoleRequest,
  SiteModulesData,
} from '@/features/roles/interfaces/roles.interfaces';
import type { GenericActionResponse } from '@/shared/interfaces/common-interface';

export const getRoles = async (): Promise<GenericActionResponse<RolesData[]>> => {
  const resp = await bffService.get<GetRolesResponse>('/roles');

  return {
    ok: resp.data.success,
    message: resp.data.message,
    data: resp.data.data,
  };
};

export const getRoleDetail = async (
  id: string,
): Promise<GenericActionResponse<SaveRoleRequest>> => {
  const resp = await bffService.get<GetRoleDetailResponse>(`/roles/${id}`);

  return {
    ok: resp.data.success,
    message: resp.data.message,
    data: resp.data.data,
  };
};

export const getSiteModules = async (): Promise<GenericActionResponse<SiteModulesData[]>> => {
  const resp = await bffService.get<GetSiteModulesResponse>('/roles/site-modules');

  return {
    ok: resp.data.success,
    message: resp.data.message,
    data: resp.data.data,
  };
};

export const saveRole = async (detail: SaveRoleRequest): Promise<GenericActionResponse<null>> => {
  const { data } = await bffService.post('/roles', detail);

  return {
    ok: data.success,
    message: data.message,
    data: data.data,
  };
};

export const updateRole = async (
  id: string,
  detail: SaveRoleRequest,
): Promise<GenericActionResponse<null>> => {
  const { data } = await bffService.put(`/roles/${id}`, detail);

  return {
    ok: data.success,
    message: data.message,
    data: data.data,
  };
};

export const deleteRole = async (id: string): Promise<GenericActionResponse<null>> => {
  const { data } = await bffService.delete(`/roles/${id}`);

  return {
    ok: data.success,
    message: data.message,
    data: data.data,
  };
};
