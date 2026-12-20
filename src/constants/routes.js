export const ROUTES = Object.freeze({
  HOME: '/',
  COURSES: '/courses',
  COURSE_DETAIL: '/courses/:slug',
  ROADMAP: '/roadmap',
  POLICIES: '/policies',
});

export const getCourseDetailRoute = (slug) => `/courses/${slug}`;
