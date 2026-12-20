export const API_ENDPOINTS = Object.freeze({
  COURSES: '/courses',
  COURSE_DETAIL: (slug) => `/courses/${slug}`,
  REVIEWS: '/reviews',
  POLICIES: '/policies',
  TUITION_INFO: '/tuition',
  REGISTRATION_CONSULTATION: '/registrations/consultation',
});
