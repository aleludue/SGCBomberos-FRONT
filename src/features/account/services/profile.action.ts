import { bffService } from '@/api/bffService';
import type {
  ProfileDetail,
  ProfileResponse,
  SaveProfileDetail,
} from '@/features/account/interfaces';
import type { GenericActionResponse } from '@/shared/interfaces/common-interface';

export const getProfileDetail = async (): Promise<GenericActionResponse<ProfileDetail>> => {
  const { data } = await bffService.get<ProfileResponse>('/account/profile');

  return {
    ok: data.success,
    message: data.message,
    data: data.data,
  };
};

export const updateProfileDetail = async (
  profileData: SaveProfileDetail,
): Promise<GenericActionResponse<null>> => {
  const { data } = await bffService.put('/account/profile', profileData);

  return {
    ok: data.success,
    message: data.message,
    data: data.data,
  };
};
