import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ROUTES } from './constants/routes';
import { MainLayout } from './layouts/MainLayout';
import { PageFallback } from './components/PageFallback';

const HomePage = lazy(() =>
  import('./pages/HomePage').then((module) => ({ default: module.HomePage }))
);
const CoursesPage = lazy(() =>
  import('./pages/CoursesPage').then((module) => ({ default: module.CoursesPage }))
);
const CourseDetailPage = lazy(() =>
  import('./pages/CourseDetailPage').then((module) => ({
    default: module.CourseDetailPage,
  }))
);
const RoadmapPage = lazy(() =>
  import('./pages/RoadmapPage').then((module) => ({ default: module.RoadmapPage }))
);
const PoliciesPage = lazy(() =>
  import('./pages/PoliciesPage').then((module) => ({ default: module.PoliciesPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage }))
);

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path={ROUTES.HOME}
          element={
            <Suspense fallback={<PageFallback />}>
              <HomePage />
            </Suspense>
          }
        />
        <Route
          path={ROUTES.COURSES}
          element={
            <Suspense fallback={<PageFallback />}>
              <CoursesPage />
            </Suspense>
          }
        />
        <Route
          path={ROUTES.COURSE_DETAIL}
          element={
            <Suspense fallback={<PageFallback />}>
              <CourseDetailPage />
            </Suspense>
          }
        />
        <Route
          path={ROUTES.ROADMAP}
          element={
            <Suspense fallback={<PageFallback />}>
              <RoadmapPage />
            </Suspense>
          }
        />
        <Route
          path={ROUTES.POLICIES}
          element={
            <Suspense fallback={<PageFallback />}>
              <PoliciesPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={<PageFallback />}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}
