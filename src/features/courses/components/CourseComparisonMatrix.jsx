import { CheckCircle2, ArrowRight } from 'lucide-react';
import { getCourseDetailRoute } from '../../../constants/routes';
import { formatVnd } from '../../../utils/formatCurrency';
import { SectionHeading } from '../../../components/SectionHeading';
import { Button } from '../../../components/Button';

export function CourseComparisonMatrix({ courses, isFilteredCompare = false, onResetCompare }) {
  if (!courses || courses.length === 0) {
    return null;
  }

  return (
    <section id="compare-matrix" className="py-16 lg:py-20 bg-white border-t border-[#EFE2CE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeading
            align="left"
            eyebrow="SO SÁNH TRỰC QUAN"
            title={
              isFilteredCompare
                ? `So sánh ${courses.length} khóa học bạn đã chọn`
                : 'Bảng so sánh nhanh 4 khóa học IELTS'
            }
            description="Dễ dàng đối chiếu đầu vào, mục tiêu đầu ra, đặc quyền Tutor Speaking 1-1, chấm bài Writing và học phí giữa các chặng."
          />
          {isFilteredCompare && onResetCompare && (
            <Button variant="outline" size="sm" onClick={onResetCompare}>
              Xem lại toàn bộ 4 khóa
            </Button>
          )}
        </div>

        <div className="overflow-x-auto rounded-3xl border border-[#EFE2CE] shadow-sm">
          <table className="w-full min-w-[760px] text-left border-collapse">
            <thead>
              <tr className="bg-[#FFFBF5] border-b border-[#EFE2CE]">
                <th className="p-4 sm:p-5 text-xs font-extrabold uppercase tracking-wider text-[#78716C] w-48">
                  Tiêu chí so sánh
                </th>
                {courses.map((course) => (
                  <th
                    key={course.id}
                    className={`p-4 sm:p-5 align-top ${
                      course.isPopular ? 'bg-[#FDF5F3]' : ''
                    }`}
                  >
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#9B1D0A]">
                      {course.badgeLabel}
                    </span>
                    <p className="text-lg font-extrabold text-[#1E1B18] mt-0.5">
                      {course.name}
                    </p>
                    <span className="inline-block mt-1 rounded-full bg-[#9B1D0A] px-2.5 py-0.5 text-xs font-bold text-white">
                      Đầu ra {course.outputBand}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4EAE0] text-sm text-[#4A433E]">
              <tr>
                <td className="p-4 sm:p-5 font-bold text-[#1E1B18] bg-[#FFFDF9]">
                  Đầu vào phù hợp
                </td>
                {courses.map((course) => (
                  <td key={`${course.id}-entry`} className="p-4 sm:p-5">
                    {course.entryLevelShort}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-[#1E1B18] bg-[#FFFDF9]">
                  Số buổi &amp; Thời lượng
                </td>
                {courses.map((course) => (
                  <td key={`${course.id}-sessions`} className="p-4 sm:p-5">
                    <p className="font-semibold text-[#1E1B18]">{course.totalSessions}</p>
                    <p className="text-xs text-[#78716C] mt-0.5">
                      {course.scheduleFrequency} · {course.sessionDuration}
                    </p>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-[#1E1B18] bg-[#FFFDF9]">
                  Kiểm tra &amp; Tutor 1-1
                </td>
                {courses.map((course) => (
                  <td key={`${course.id}-tutor`} className="p-4 sm:p-5">
                    <p>{course.bonusTests}</p>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-[#1E1B18] bg-[#FFFDF9]">
                  Trọng tâm Writing
                </td>
                {courses.map((course) => (
                  <td key={`${course.id}-writing`} className="p-4 sm:p-5">
                    <span className="inline-flex items-start gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                      <span>{course.writingSupportSummary}</span>
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-[#1E1B18] bg-[#FFFDF9]">
                  Học phí lớp thường (≤ 5 HV)
                </td>
                {courses.map((course) => (
                  <td key={`${course.id}-group`} className="p-4 sm:p-5 font-extrabold text-[#9B1D0A] text-base">
                    {formatVnd(course.groupPrice)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-bold text-[#1E1B18] bg-[#FFFDF9]">
                  Học phí lớp kèm 1:1, 1:2
                </td>
                {courses.map((course) => (
                  <td key={`${course.id}-private`} className="p-4 sm:p-5 font-bold text-[#1E1B18]">
                    {formatVnd(course.privatePrice)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 sm:p-5 bg-[#FFFDF9]" />
                {courses.map((course) => (
                  <td key={`${course.id}-cta`} className="p-4 sm:p-5">
                    <Button variant="outline" size="sm" to={getCourseDetailRoute(course.slug)}>
                      Xem giáo trình
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
