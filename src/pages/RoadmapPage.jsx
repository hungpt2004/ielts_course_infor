import roadmapInfographicImg from '../assets/images/ielts-roadmap.jpg';
import { useCoursesCatalog } from '../features/courses/hooks/useCoursesCatalog';
import { RoadmapTimeline } from '../features/courses/components/RoadmapTimeline';
import { PlacementFinder } from '../features/courses/components/PlacementFinder';
import { EnrollmentStepsSection } from '../features/registration/components/EnrollmentStepsSection';
import { SectionHeading } from '../components/SectionHeading';
import { LazyImage } from '../components/LazyImage';
import { RevealSection } from '../components/RevealSection';

export function RoadmapPage() {
  const { allCourses, isLoading, hasError, error, handleRetry } = useCoursesCatalog();

  return (
    <>
      <RoadmapTimeline
        courses={allCourses}
        isLoading={isLoading}
        hasError={hasError}
        errorMessage={error}
        onRetry={handleRetry}
      />

      <RevealSection isLazyMount placeholderHeightClass="min-h-[420px]">
        <section className="py-16 lg:py-20 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
            <SectionHeading
              eyebrow="INFOGRAPHIC LỘ TRÌNH CHÍNH THỨC"
              title="Sơ đồ tổng quan 4 chặng IELTS 6.5+"
              description="Lưu lại sơ đồ lộ trình chính thức từ IELTS DIEM QUYNH để dễ dàng theo dõi tiến độ từ Beginner (3.0+) đến Intensive (6.5+)."
            />
            <div className="rounded-3xl overflow-hidden border border-[#EFE2CE] shadow-xl bg-[#9B1D0A]">
              <LazyImage
                src={roadmapInfographicImg}
                alt="Sơ đồ lộ trình IELTS 6.5+ gồm Beginner, Intermediate 1, Intermediate 2 và Intensive"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <PlacementFinder courses={allCourses} />
      </RevealSection>

      <RevealSection isLazyMount placeholderHeightClass="min-h-[360px]">
        <EnrollmentStepsSection />
      </RevealSection>
    </>
  );
}
