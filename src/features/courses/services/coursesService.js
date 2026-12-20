import axiosClient from '../../../services/axiosClient';
import { API_ENDPOINTS } from '../../../constants/apiEndpoints';
import { BRAND_CONFIG } from '../../../constants/brandConfig';
import { resolveStaticData } from '../../../utils/asyncHelper';
import { COURSES_DATA } from './coursesData';

export const coursesService = {
  async fetchAllCourses({ signal } = {}) {
    if (BRAND_CONFIG.USE_REMOTE_API) {
      return axiosClient.get(API_ENDPOINTS.COURSES, { signal });
    }
    return resolveStaticData(COURSES_DATA, signal);
  },

  async fetchCourseBySlug(slug, { signal } = {}) {
    if (BRAND_CONFIG.USE_REMOTE_API) {
      return axiosClient.get(API_ENDPOINTS.COURSE_DETAIL(slug), { signal });
    }
    const foundCourse = COURSES_DATA.find((course) => course.slug === slug) || null;
    return resolveStaticData(foundCourse, signal);
  },
};
