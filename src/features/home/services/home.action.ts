import { bffService } from '@/api/bffService';
import type { GenericActionResponse } from '@/shared/interfaces/common-interface';
import type {
  GetHomeInstDetailResponse,
  GetHomeTurnDetailResponse,
  HomeDetail,
  HomeTurnDetail,
} from '@/features/home/interfaces/home.interfaces';

export const getHomeInstDetail = async (): Promise<GenericActionResponse<HomeDetail>> => {
  const { data } = await bffService.get<GetHomeInstDetailResponse>('/home/institution');

  return {
    ok: data.success,
    message: data.message,
    data: data.data,
  };
};

export const getHomeTurnDetail = async (): Promise<GenericActionResponse<HomeTurnDetail>> => {
  const { data } = await bffService.get<GetHomeTurnDetailResponse>('/home/turns');

  return {
    ok: data.success,
    message: data.message,
    data: data.data,
  };
};
