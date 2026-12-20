import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ArrowRight, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { PLACEMENT_QUIZ_OPTIONS } from '../services/coursesData';
import { getCourseDetailRoute } from '../../../constants/routes';
import { formatVnd } from '../../../utils/formatCurrency';
import { openRegistrationModal } from '../../registration/registrationSlice';
import { SectionHeading } from '../../../components/SectionHeading';
import { Button } from '../../../components/Button';
import { Badge } from '../../../components/Badge';

export function PlacementFinder({ courses }) {
  const dispatch = useDispatch();
  const [selectedOptionId, setSelectedOptionId] = useState(PLACEMENT_QUIZ_OPTIONS[0].id);

  const selectedOption =
    PLACEMENT_QUIZ_OPTIONS.find((item) => item.id === selectedOptionId) ||
    PLACEMENT_QUIZ_OPTIONS[0];

  const recommendedCourse =
    courses.find((course) => course.slug === selectedOption.recommendedSlug) ||
    courses[0] ||
    null;

  return (
    <section id="placement-finder" className="py-16 lg:py-20 bg-[#F9F2E7] border-y border-[#EFE2CE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CÔNG CỤ ĐỊNH VỊ TRÌNH ĐỘ NHANH"
          title="Bạn nên bắt đầu từ khóa học nào?"
          description="Chọn mô tả gần nhất với năng lực tiếng Anh hiện tại của bạn để nhận gợi ý khóa học khởi đầu tối ưu trong lộ trình IELTS 6.5+."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PLACEMENT_QUIZ_OPTIONS.map((option) => {
              const isSelected = option.id === selectedOptionId;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedOptionId(option.id)}
                  className={`rounded-2xl border p-5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#9B1D0A] bg-white shadow-md ring-2 ring-[#9B1D0A]/15'
                      : 'border-[#E7D8C3] bg-[#FFFBF5] hover:bg-white hover:border-[#9B1D0A]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        isSelected
                          ? 'bg-[#9B1D0A] text-white'
                          : 'bg-[#EFE2CE] text-[#4A433E]'
                      }`}
                    >
                      <Compass className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-extrabold text-[#9B1D0A]">
                      Mục tiêu {option.recommendedBand}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#1E1B18]">
                    {option.label}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4A433E] leading-relaxed">
                    {option.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5">
            {recommendedCourse && (
              <div className="rounded-3xl border border-[#9B1D0A]/25 bg-white p-6 sm:p-7 shadow-xl shadow-[#9B1D0A]/8 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="brandSolid">
                    <Sparkles className="h-3.5 w-3.5" />
                    Khóa học gợi ý cho bạn
                  </Badge>
                  <span className="text-xs font-bold text-[#78716C]">
                    {recommendedCourse.badgeLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B18]">
                    {recommendedCourse.name}
                  </h3>
                  <p className="mt-1 text-sm font-bold text-[#9B1D0A]">
                    Cam kết lộ trình đầu ra: Band {recommendedCourse.outputBand}
                  </p>
                  <p className="mt-2 text-sm text-[#4A433E]">
                    {recommendedCourse.subtitle}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#FFFBF5] border border-[#EFE2CE] p-4 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Thời lượng khóa:</span>
                    <span className="font-bold text-[#1E1B18]">
                      {recommendedCourse.totalSessions} ({recommendedCourse.scheduleFrequency})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Lớp nhóm ≤ 5 HV:</span>
                    <span className="font-extrabold text-[#9B1D0A]">
                      {formatVnd(recommendedCourse.groupPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#78716C]">Lớp kèm 1:1, 1:2:</span>
                    <span className="font-bold text-[#1E1B18]">
                      {formatVnd(recommendedCourse.privatePrice)}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-[#4A433E]">
                  {recommendedCourse.learningOutcomes.slice(0, 3).map((item, idx) => (
                    <li key={`rec-out-${idx}`} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                  <Button
                    variant="primary"
                    isFullWidth
                    to={getCourseDetailRoute(recommendedCourse.slug)}
                  >
                    Xem giáo trình chi tiết
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() =>
                      dispatch(
                        openRegistrationModal({ courseId: recommendedCourse.id })
                      )
                    }
                    className="shrink-0"
                  >
                    Tính học phí
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
