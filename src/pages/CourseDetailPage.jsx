import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Target } from 'lucide-react';
import { getCourseDetailRoute, ROUTES } from '../constants/routes';
import { useCourseDetail } from '../features/courses/hooks/useCourseDetail';
import { CourseDetailHero } from '../features/courses/components/CourseDetailHero';
import { CourseCurriculumAccordion } from '../features/courses/components/CourseCurriculumAccordion';
import { CourseDetailSidebar } from '../features/courses/components/CourseDetailSidebar';
import { AsyncStateWrapper } from '../components/AsyncStateWrapper';
import { Button } from '../components/Button';

export function CourseDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const {
    course,
    nextCourse,
    previousCourse,
    classType,
    error,
    isLoading,
    hasError,
    isEmpty,
    handleRetry,
    handleClassTypeChange,
  } = useCourseDetail(slug);

  return (
    <AsyncStateWrapper
      isLoading={isLoading}
      hasError={hasError}
      isEmpty={isEmpty}
      errorMessage={error}
      emptyTitle="Không tìm thấy khóa học này"
      emptyDescription="Khóa học bạn tìm kiếm có thể không tồn tại. Vui lòng xem lại danh sách 4 khóa học chính thức."
      emptyActionLabel="Về danh mục khóa học"
      onEmptyAction={() => navigate(ROUTES.COURSES)}
      onRetry={handleRetry}
      skeletonCount={2}
    >
      {course && (
        <div>
          <CourseDetailHero course={course} />

          <section className="py-10 lg:py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-8 space-y-10">
                  <div className="rounded-3xl border border-[#EFE2CE] bg-white p-6 sm:p-7 space-y-4 shadow-xs">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1B18]">
                      Bạn sẽ đạt được gì sau khóa {course.name}?
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {course.learningOutcomes.map((outcome, index) => (
                        <div
                          key={`${course.id}-learn-${index}`}
                          className="flex items-start gap-2.5 text-sm text-[#4A433E]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-[#EFE2CE] bg-[#FFFBF5] p-6 sm:p-7 space-y-5">
                    <div className="flex items-center gap-2.5">
                      <Target className="h-5 w-5 text-[#9B1D0A]" />
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1B18]">
                        Đối tượng phù hợp với khóa học
                      </h2>
                    </div>

                    <ul className="space-y-2.5 text-sm text-[#4A433E]">
                      {course.targetOverview.map((line, index) => (
                        <li
                          key={`${course.id}-target-${index}`}
                          className="flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B1D0A] shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    {course.targetSkillDetails.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                        {course.targetSkillDetails.map((skillDetail) => (
                          <div
                            key={skillDetail.id}
                            className="rounded-2xl border border-[#EFE2CE] bg-white p-4 space-y-1"
                          >
                            <p className="text-xs font-extrabold uppercase tracking-wider text-[#9B1D0A]">
                              {skillDetail.label}
                            </p>
                            <p className="text-xs sm:text-sm text-[#4A433E] leading-relaxed">
                              {skillDetail.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <CourseCurriculumAccordion course={course} />

                  <div className="rounded-3xl border border-[#EFE2CE] bg-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                        Điều hướng theo lộ trình IELTS 6.5+
                      </p>
                      <p className="mt-1 text-sm text-[#4A433E]">
                        Xem thêm chặng liền kề hoặc đọc kỹ chính sách học tập trước khi đăng ký.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      {previousCourse && (
                        <Button
                          variant="outline"
                          size="sm"
                          to={getCourseDetailRoute(previousCourse.slug)}
                        >
                          <ArrowLeft className="h-3.5 w-3.5" />
                          {previousCourse.name}
                        </Button>
                      )}
                      {nextCourse && (
                        <Button
                          variant="primary"
                          size="sm"
                          to={getCourseDetailRoute(nextCourse.slug)}
                        >
                          Chặng tiếp: {nextCourse.name}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <CourseDetailSidebar
                    course={course}
                    classType={classType}
                    onClassTypeChange={handleClassTypeChange}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </AsyncStateWrapper>
  );
}
