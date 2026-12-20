import { usePolicies } from '../features/policies/hooks/usePolicies';
import { TuitionAndPromoSection } from '../features/policies/components/TuitionAndPromoSection';
import { PoliciesAndRulesSection } from '../features/policies/components/PoliciesAndRulesSection';
import { EnrollmentStepsSection } from '../features/registration/components/EnrollmentStepsSection';
import { AsyncStateWrapper } from '../components/AsyncStateWrapper';
import { RevealSection } from '../components/RevealSection';
import { Badge } from '../components/Badge';

export function PoliciesPage() {
  const {
    coursePolicies,
    classroomRules,
    tuitionInfo,
    isLoading,
    hasError,
    isEmpty,
    error,
    handleRetry,
  } = usePolicies();

  return (
    <>
      <section className="roadmap-hero-pattern text-white py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3 animate-fade-in-up">
          <Badge tone="light">MINH BẠCH THÔNG TIN TRƯỚC KHI ĐĂNG KÝ</Badge>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Học phí, Ưu đãi &amp; Chính sách Quy định
          </h1>
          <p className="text-sm sm:text-base text-[#F9F2E7]/90 max-w-2xl leading-relaxed">
            Tổng hợp đầy đủ quy định nộp học phí 2 đợt, điều kiện hưởng ưu đãi giảm 200.000 VNĐ, chính sách bảo lưu / chuyển lớp và 3 cam kết đảm bảo đầu ra tại IELTS DIEM QUYNH.
          </p>
        </div>
      </section>

      <AsyncStateWrapper
        isLoading={isLoading}
        hasError={hasError}
        isEmpty={isEmpty}
        errorMessage={error}
        onRetry={handleRetry}
        skeletonCount={3}
      >
        <RevealSection>
          <TuitionAndPromoSection tuitionInfo={tuitionInfo} />
        </RevealSection>
        <RevealSection isLazyMount placeholderHeightClass="min-h-[420px]">
          <PoliciesAndRulesSection
            coursePolicies={coursePolicies}
            classroomRules={classroomRules}
          />
        </RevealSection>
      </AsyncStateWrapper>

      <RevealSection isLazyMount placeholderHeightClass="min-h-[340px]">
        <EnrollmentStepsSection />
      </RevealSection>
    </>
  );
}
