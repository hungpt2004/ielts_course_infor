import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import { BRAND_CONFIG } from '../../../constants/brandConfig';
import { resolveStaticData } from '../../../utils/asyncHelper';
import { REVIEWS_DATA } from './reviewsData';

export const reviewsService = {
  async fetchAllReviews({ signal } = {}) {
    if (BRAND_CONFIG.USE_REMOTE_API) {
      return axiosClient.get(API_ENDPOINTS.REVIEWS, { signal });
    }
    return resolveStaticData(REVIEWS_DATA, signal);
  },
};
