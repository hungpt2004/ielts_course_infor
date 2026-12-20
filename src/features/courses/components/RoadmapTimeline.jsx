import { useState } from 'react';
import { Image as ImageIcon, Sparkles } from 'lucide-react';
import roadmapInfographicImg from '../../../assets/images/ielts-roadmap.jpg';
import { SectionHeading } from '../../../components/SectionHeading';
import { Button } from '../../../components/Button';
import { Modal } from '../../../components/Modal';
import { LazyImage } from '../../../components/LazyImage';
import { AsyncStateWrapper } from '../../../components/AsyncStateWrapper';
import { RoadmapCard } from './RoadmapCard';

export function RoadmapTimeline({ courses, isLoading, hasError, errorMessage, onRetry }) {
  const [isInfographicOpen, setIsInfographicOpen] = useState(false);
  const [hoveredCourseId, setHoveredCourseId] = useState(null);

  return (
    <section id="roadmap" className="roadmap-hero-pattern relative overflow-hidden py-16 lg:py-22 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            align="left"
            isDark
            eyebrow="IELTS DIEM QUYNH · 4 CHẶNG CHINH PHỤC"
            title="Lộ trình IELTS 6.5+"
            description="Di chuột vào từng chặng để xem nhanh đối tượng phù hợp, kỹ năng trọng tâm và học phí từ khóa Beginner (3.0+) đến Intensive (6.5+)."
          />

          <Button
            variant="cream"
            size="md"
            onClick={() => setIsInfographicOpen(true)}
            className="self-start lg:self-auto shrink-0"
          >
            <ImageIcon className="h-4 w-4" />
            Xem ảnh Lộ trình gốc
          </Button>
        </div>

        <AsyncStateWrapper
          isLoading={isLoading}
          hasError={hasError}
          isEmpty={!isLoading && !hasError && courses.length === 0}
          errorMessage={errorMessage}
          onRetry={onRetry}
          skeletonCount={4}
        >
          <div className="space-y-6">
            <div className="hidden lg:grid grid-cols-4 gap-5 items-center">
              {courses.map((course) => {
                const isActive = hoveredCourseId === course.id;
                return (
                  <div
                    key={`${course.id}-step-pill`}
                    onMouseEnter={() => setHoveredCourseId(course.id)}
                    onMouseLeave={() => setHoveredCourseId(null)}
                    className={`roadmap-chevron-pill px-6 py-3 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-amber-300 text-[#6B1105] scale-[1.03] shadow-lg'
                        : 'bg-[#FFF8EC]/95 text-[#821708]'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-2 text-xs font-extrabold tracking-wider">
                      <span>CHẶNG {course.order}</span>
                      <span>·</span>
                      <span>{course.outputBand}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative">
              <div
                className="hidden lg:block absolute top-11 left-12 right-12 border-t-2 border-dashed border-[#FFF8EC]/35 pointer-events-none"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {courses.map((course, idx) => (
                  <RoadmapCard
                    key={course.id}
                    course={course}
                    staggerIndex={idx}
                    isHovered={hoveredCourseId === course.id}
                    isDimmed={Boolean(hoveredCourseId) && hoveredCourseId !== course.id}
                    onHoverStart={() => setHoveredCourseId(course.id)}
                    onHoverEnd={() => setHoveredCourseId(null)}
                  />
                ))}
              </div>
            </div>

            <p className="text-center text-xs sm:text-sm text-[#FFF8EC]/85 flex items-center justify-center gap-2 pt-2">
              <Sparkles className="h-4 w-4 text-amber-300 shrink-0" />
              Mỗi chặng kéo dài 40–41 buổi (2 buổi/tuần), kèm Test Giữa khóa &amp; Đầu ra để đánh giá tiến bộ rõ ràng.
            </p>
          </div>
        </AsyncStateWrapper>
      </div>

      <Modal
        isOpen={isInfographicOpen}
        onClose={() => setIsInfographicOpen(false)}
        title="Infographic Lộ trình IELTS 6.5+ — IELTS DIEM QUYNH"
        subtitle="Tổng quan 4 chặng từ Beginner (3.0+) đến Intensive (6.5+)"
        maxWidthClass="max-w-5xl"
      >
        <div className="rounded-2xl overflow-hidden border border-[#EFE2CE] bg-[#9B1D0A]">
          <LazyImage
            src={roadmapInfographicImg}
            alt="Ảnh lộ trình IELTS 6.5+ chính thức của IELTS DIEM QUYNH"
            className="w-full h-auto object-contain"
          />
        </div>
      </Modal>
    </section>
  );
}
