import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Scale,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { CLASS_TYPES } from '../../../constants/brandConfig';
import { getCourseDetailRoute } from '../../../constants/routes';
import { formatVnd } from '../../../utils/formatCurrency';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';

export function CourseCard({
  course,
  classType,
  isCompared,
  onToggleCompare,
  onConsult,
}) {
  const isPrivate = classType === CLASS_TYPES.PRIVATE;
  const activePrice = isPrivate ? course.privatePrice : course.groupPrice;
  const discountedPrice = Math.max(0, activePrice - 200000);

  return (
    <article
      className={`roadmap-card-shine group relative overflow-hidden flex flex-col rounded-3xl border bg-white transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-2xl ${
        course.isPopular
          ? 'border-[#9B1D0A] shadow-lg shadow-[#9B1D0A]/12'
          : 'border-[#EFE2CE] shadow-xs hover:border-[#9B1D0A]/40'
      }`}
    >
      <div
        className={`rounded-t-3xl px-6 py-5 border-b ${
          course.isPopular
            ? 'bg-gradient-to-br from-[#9B1D0A] to-[#7D1607] text-white border-transparent'
            : 'bg-gradient-to-br from-[#FFFBF5] to-[#F9F2E7] text-[#1E1B18] border-[#EFE2CE]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <Badge tone={course.isPopular ? 'light' : 'brand'}>
            {course.badgeLabel}
          </Badge>
          <Badge tone={course.isPopular ? 'amber' : 'cream'}>
            {course.highlightTag}
          </Badge>
        </div>

        <h3 className="text-2xl font-extrabold tracking-tight">{course.name}</h3>
        <p
          className={`mt-1 text-xs sm:text-sm line-clamp-2 ${
            course.isPopular ? 'text-[#F9F2E7]/90' : 'text-[#4A433E]'
          }`}
        >
          {course.subtitle}
        </p>

        <div className="mt-4 flex items-baseline justify-between gap-2">
          <div>
            <span
              className={`text-[11px] uppercase font-bold tracking-wider ${
                course.isPopular ? 'text-amber-200' : 'text-[#78716C]'
              }`}
            >
              Mục tiêu đầu ra
            </span>
            <p
              className={`text-2xl font-extrabold ${
                course.isPopular ? 'text-amber-300' : 'text-[#9B1D0A]'
              }`}
            >
              Band {course.outputBand}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleCompare(course.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold border transition-colors cursor-pointer ${
              isCompared
                ? 'bg-teal-600 text-white border-teal-600'
                : course.isPopular
                ? 'bg-white/10 text-white border-white/25 hover:bg-white/20'
                : 'bg-white text-[#4A433E] border-[#E6D5BE] hover:border-[#9B1D0A] hover:text-[#9B1D0A]'
            }`}
          >
            {isCompared ? <Check className="h-3.5 w-3.5" /> : <Scale className="h-3.5 w-3.5" />}
            {isCompared ? 'Đã chọn' : 'So sánh'}
          </button>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="space-y-2.5 text-xs sm:text-sm text-[#4A433E] pb-5 border-b border-[#F4EAE0]">
          <div className="flex items-center gap-2.5">
            <Calendar className="h-4 w-4 text-[#9B1D0A] shrink-0" />
            <span>
              <strong>{course.totalSessions}</strong> ({course.scheduleFrequency})
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-[#9B1D0A] shrink-0" />
            <span>Thời lượng: {course.sessionDuration}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <BookOpen className="h-4 w-4 text-[#9B1D0A] shrink-0 mt-0.5" />
            <span>Đầu vào: {course.entryLevelShort}</span>
          </div>
          {course.tutorSessions > 0 && (
            <div className="flex items-center gap-2.5 text-teal-800 font-semibold">
              <UserCheck className="h-4 w-4 text-teal-700 shrink-0" />
              <span>Tặng {course.tutorSessions} buổi Tutor Speaking 1-1</span>
            </div>
          )}
        </div>

        <div className="py-4 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#78716C] mb-2">
            Điểm nổi bật chương trình
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-[#4A433E]">
            {course.learningOutcomes.slice(0, 3).map((outcome, index) => (
              <li key={`${course.id}-out-${index}`} className="flex items-start gap-2">
                <Check className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                <span className="line-clamp-2">{outcome}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-[#F4EAE0] space-y-3">
          <div>
            <p className="text-xs font-semibold text-[#78716C]">
              {isPrivate ? 'Học phí lớp kèm 1:1, 1:2' : 'Học phí lớp thường (≤ 5 học viên)'}
            </p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-extrabold text-[#9B1D0A]">
                {formatVnd(activePrice)}
              </span>
            </div>
            <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full">
              <Sparkles className="h-3 w-3" />
              Chỉ còn {formatVnd(discountedPrice)} khi hưởng ưu đãi -200K
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 pt-1">
            <Button variant="primary" isFullWidth to={getCourseDetailRoute(course.slug)} className="group/cta">
              Xem chi tiết giáo trình
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              isFullWidth
              onClick={() => onConsult(course.id, classType)}
            >
              Tư vấn &amp; Dự toán học phí
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
