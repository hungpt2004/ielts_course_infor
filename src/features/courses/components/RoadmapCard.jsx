import { ArrowRight, BookOpen, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { getCourseDetailRoute } from '../../../constants/routes';
import { formatVnd } from '../../../utils/formatCurrency';
import { Button } from '../../../components/Button';

export function RoadmapCard({
  course,
  isHovered,
  isDimmed,
  staggerIndex,
  onHoverStart,
  onHoverEnd,
}) {
  const skillTags = course.roadmapSkillTags || [];

  return (
    <article
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      style={{ transitionDelay: `${staggerIndex * 70}ms` }}
      className={`roadmap-card-shine group relative flex flex-col rounded-3xl overflow-hidden border transition-all duration-400 ease-out will-change-transform ${
        isHovered
          ? '-translate-y-3 scale-[1.02] bg-[#FFFDF8] border-amber-300 shadow-2xl shadow-black/35 ring-2 ring-amber-300/75 z-10'
          : isDimmed
          ? 'bg-[#FFF8EC]/92 border-[#F2E4CE]/60 opacity-85 scale-[0.99]'
          : 'bg-[#FFF8EC] border-[#F2E4CE] shadow-xl shadow-black/20 hover:-translate-y-3 hover:scale-[1.02]'
      }`}
    >
      <div className="p-5 pb-4 bg-gradient-to-br from-[#FFF4DE] to-[#F9E7C4] border-b border-[#EAD2A8]">
        <div className="flex items-center gap-3.5">
          <div
            className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#9B1D0A] text-white text-2xl font-extrabold shadow-md transition-transform duration-300 ${
              isHovered ? 'scale-110 rotate-6 bg-[#B62812]' : ''
            }`}
          >
            {course.order}
          </div>

          <div className="min-w-0">
            <span className="inline-block rounded-md bg-[#9B1D0A] px-2.5 py-0.5 text-[11px] font-extrabold tracking-widest text-[#FFF8EC]">
              {course.badgeLabel}
            </span>
            <h3 className="mt-1 text-xl font-extrabold text-[#1E1B18] tracking-tight truncate">
              {course.name}
            </h3>
            <p className="text-sm font-extrabold text-[#9B1D0A]">
              ĐẦU RA {course.outputBand}
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col text-[#1E1B18]">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#78716C] pb-3 mb-3 border-b border-dashed border-[#9B1D0A]/25">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#9B1D0A]" />
            {course.totalSessions}
          </span>
          <span className="font-extrabold text-[#9B1D0A]">
            {formatVnd(course.groupPrice)}
          </span>
        </div>

        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#821708] mb-2">
          Đối tượng phù hợp
        </p>

        <ul className="space-y-2 text-xs sm:text-sm text-[#4A433E] flex-1">
          {course.roadmapSummaryBullets.map((bullet, bulletIdx) => (
            <li
              key={`${course.id}-road-${bulletIdx}`}
              className="flex items-start gap-2 leading-relaxed"
            >
              <CheckCircle2 className="h-4 w-4 text-[#9B1D0A] shrink-0 mt-0.5 transition-transform duration-300 group-hover:scale-110" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div
          className={`mt-4 rounded-2xl border p-3.5 transition-all duration-300 ${
            isHovered
              ? 'border-[#9B1D0A]/30 bg-[#FDF5F3] translate-y-0 opacity-100'
              : 'border-[#EFE2CE] bg-white/80 opacity-95'
          }`}
        >
          <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#9B1D0A] mb-2">
            <BookOpen className="h-3.5 w-3.5" />
            Nội dung trọng tâm
          </p>
          <div className="flex flex-wrap gap-1.5">
            {skillTags.map((tag) => (
              <span
                key={`${course.id}-${tag}`}
                className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition-colors duration-300 ${
                  isHovered
                    ? 'bg-[#9B1D0A] text-white'
                    : 'bg-[#F9F2E7] text-[#4A433E]'
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EFE2CE] flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            {course.tutorSessions > 0 ? `+${course.tutorSessions} Tutor 1-1` : 'Test giữa & cuối khóa'}
          </span>

          <Button
            variant={isHovered ? 'amber' : 'primary'}
            size="sm"
            to={getCourseDetailRoute(course.slug)}
            className="group/btn"
          >
            Xem khóa
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Button>
        </div>
      </div>
    </article>
  );
}
