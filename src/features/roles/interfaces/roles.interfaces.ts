import type { ApiBaseResponse } from '@/shared/interfaces/common-interface';

export interface GetRolesResponse extends ApiBaseResponse {
  data: RolesData[];
}

export interface RolesData {
  id: string;
  name: string;
  detail?: string;
}

export interface GetSiteModulesResponse extends ApiBaseResponse {
  data: SiteModulesData[];
}

export interface SiteModulesData {
  id: string;
  name: string;
  icon: string;
}

export interface SaveRoleRequest {
  name: string;
  detail?: string;
  modules: string[];
}

export interface GetRoleDetailResponse extends ApiBaseResponse {
  data: SaveRoleRequest;
}
