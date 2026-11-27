import type { ApiBaseResponse } from '@/shared/interfaces/common-interface';

export interface GetHomeInstDetailResponse extends ApiBaseResponse {
  data: HomeDetail;
}

export interface HomeDetail {
  institution: HomeInstDetail;
  user: HomeUserDetail;
}

export interface HomeInstDetail {
  isApproved: boolean;
  socialReason: string;
  quantityBomb: number;
  quantityVehi: number;
  quantityIntervMonth: number;
  quantityIntervYear: number;
}

export interface HomeUserDetail {
  profileIncomplete: boolean;
}

export interface GetHomeTurnDetailResponse extends ApiBaseResponse {
  data: HomeTurnDetail;
}

export interface HomeTurnDetail {
  activeName: string;
  bombList: string[];
  nextName: string;
  startDate: string;
}
