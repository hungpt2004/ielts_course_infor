import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import { BRAND_CONFIG } from '../../../constants/brandConfig';
import { resolveStaticData } from '../../../utils/asyncHelper';
import { POLICIES_DATA, TUITION_INFO_DATA } from './policiesData';

export const policiesService = {
  async fetchPoliciesAndTuition({ signal } = {}) {
    if (BRAND_CONFIG.USE_REMOTE_API) {
      const [policies, tuitionInfo] = await Promise.all([
        axiosClient.get(API_ENDPOINTS.POLICIES, { signal }),
        axiosClient.get(API_ENDPOINTS.TUITION_INFO, { signal }),
      ]);
      return { policies, tuitionInfo };
    }

    return resolveStaticData(
      {
        policies: POLICIES_DATA,
        tuitionInfo: TUITION_INFO_DATA,
      },
      signal
    );
  },
};
