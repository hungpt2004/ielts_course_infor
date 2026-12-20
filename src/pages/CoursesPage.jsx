import { useCoursesCatalog } from '../features/courses/hooks/useCoursesCatalog';
import { usePolicies } from '../features/policies/hooks/usePolicies';
import { CourseCatalogSection } from '../features/courses/components/CourseCatalogSection';
import { CourseComparisonMatrix } from '../features/courses/components/CourseComparisonMatrix';
import { TuitionAndPromoSection } from '../features/policies/components/TuitionAndPromoSection';
import { EnrollmentStepsSection } from '../features/registration/components/EnrollmentStepsSection';
import { AsyncStateWrapper } from '../components/AsyncStateWrapper';
import { RevealSection } from '../components/RevealSection';
import { Badge } from '../components/Badge';

export function CoursesPage() {
  const { allCourses, comparedCourses, handleClearCompare } = useCoursesCatalog();

  const {
    tuitionInfo,
    isLoading: isPoliciesLoading,
    hasError: hasPoliciesError,
    isEmpty: isPoliciesEmpty,
    error: policiesError,
    handleRetry: handleRetryPolicies,
  } = usePolicies();

  const isFilteredCompare = comparedCourses.length >= 2;
  const matrixCourses = isFilteredCompare ? comparedCourses : allCourses;

  return (
    <>
      <section className="roadmap-hero-pattern text-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3 animate-fade-in-up">
          <Badge tone="light">HỆ THỐNG KHÓA HỌC IELTS DIEM QUYNH</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Danh mục khóa học &amp; So sánh chi tiết
          </h1>
          <p className="text-sm sm:text-base text-[#F9F2E7]/90 max-w-2xl leading-relaxed">
            Tìm kiếm, lọc theo mục tiêu Band điểm, chuyển đổi nhanh giữa học phí lớp nhóm nhỏ (tối đa 5 học viên) và lớp kèm 1:1, 1:2, hoặc chọn nhiều khóa để so sánh trực tiếp.
          </p>
        </div>
      </section>

      <CourseCatalogSection showSearchAndTabs />

      <RevealSection>
        <CourseComparisonMatrix
          courses={matrixCourses}
          isFilteredCompare={isFilteredCompare}
          onResetCompare={handleClearCompare}
        />
      </RevealSection>

      <RevealSection isLazyMount placeholderHeightClass="min-h-[360px]">
        <AsyncStateWrapper
          isLoading={isPoliciesLoading}
          hasError={hasPoliciesError}
          isEmpty={isPoliciesEmpty}
          errorMessage={policiesError}
          onRetry={handleRetryPolicies}
          skeletonCount={3}
        >
          <TuitionAndPromoSection tuitionInfo={tuitionInfo} />
        </AsyncStateWrapper>
      </RevealSection>

      <RevealSection isLazyMount placeholderHeightClass="min-h-[340px]">
        <EnrollmentStepsSection />
      </RevealSection>
    </>
  );
}
