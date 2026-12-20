import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import { BRAND_CONFIG } from '../../../constants/brandConfig';
import { resolveStaticData } from '../../../utils/asyncHelper';

export const registrationService = {
  async submitConsultationPreview(payload, { signal } = {}) {
    if (BRAND_CONFIG.USE_REMOTE_API) {
      return axiosClient.post(API_ENDPOINTS.REGISTRATION_CONSULTATION, payload, { signal });
    }

    const previewReceipt = {
      id: `REQ-${Date.now().toString().slice(-6)}`,
      ...payload,
      submittedAt: new Date().toISOString(),
      mode: 'static_preview',
    };

    return resolveStaticData(previewReceipt, signal, 250);
  },
};
