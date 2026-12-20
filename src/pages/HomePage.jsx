import { useCoursesCatalog } from '../features/courses/hooks/useCoursesCatalog';
import { usePolicies } from '../features/policies/hooks/usePolicies';
import { HeroBanner } from '../features/courses/components/HeroBanner';
import { RoadmapTimeline } from '../features/courses/components/RoadmapTimeline';
import { CourseCatalogSection } from '../features/courses/components/CourseCatalogSection';
import { PlacementFinder } from '../features/courses/components/PlacementFinder';
import { InstructorSpotlight } from '../features/courses/components/InstructorSpotlight';
import { ReviewsSection } from '../features/reviews/components/ReviewsSection';
import { TuitionAndPromoSection } from '../features/policies/components/TuitionAndPromoSection';
import { EnrollmentStepsSection } from '../features/registration/components/EnrollmentStepsSection';
import { AsyncStateWrapper } from '../components/AsyncStateWrapper';
import { RevealSection } from '../components/RevealSection';

export function HomePage() {
  const {
    allCourses,
    isLoading: isCoursesLoading,
    hasError: hasCoursesError,
    error: coursesError,
    handleRetry: handleRetryCourses,
  } = useCoursesCatalog();

  const {
    tuitionInfo,
    isLoading: isPoliciesLoading,
    hasError: hasPoliciesError,
    isEmpty: isPoliciesEmpty,
    error: policiesError,
    handleRetry: handleRetryPolicies,
  } = usePolicies();

  return (
    <>
      <HeroBanner />

      <RevealSection>
        <RoadmapTimeline
          courses={allCourses}
          isLoading={isCoursesLoading}
          hasError={hasCoursesError}
          errorMessage={coursesError}
          onRetry={handleRetryCourses}
        />
      </RevealSection>

      <RevealSection delayMs={60}>
        <CourseCatalogSection showSearchAndTabs />
      </RevealSection>

      <RevealSection isLazyMount placeholderHeightClass="min-h-[420px]">
        <PlacementFinder courses={allCourses} />
      </RevealSection>

      <RevealSection isLazyMount placeholderHeightClass="min-h-[460px]">
        <InstructorSpotlight />
      </RevealSection>

      <RevealSection isLazyMount placeholderHeightClass="min-h-[460px]">
        <ReviewsSection />
      </RevealSection>

      <RevealSection isLazyMount placeholderHeightClass="min-h-[380px]">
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

      <RevealSection isLazyMount placeholderHeightClass="min-h-[360px]">
        <EnrollmentStepsSection />
      </RevealSection>
    </>
  );
}
