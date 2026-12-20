import { AlertTriangle, ArrowRightLeft, ShieldAlert, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../../../components/SectionHeading';
import { Badge } from '../../../components/Badge';

export function PoliciesAndRulesSection({ coursePolicies, classroomRules }) {
  return (
    <section id="policies-rules" className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <SectionHeading
            eyebrow="CHÍNH SÁCH & QUY ĐỊNH TẠI IELTS DIEM QUYNH"
            title="Chính sách khóa học rõ ràng, minh bạch"
            description="Vui lòng đọc kỹ chính sách bảo lưu, chuyển lớp và cam kết học tập trước khi đăng ký để đảm bảo quyền lợi và tiến độ học tốt nhất."
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {coursePolicies.map((policy) => {
              const isWarning = policy.severity === 'warning';
              return (
                <article
                  key={policy.id}
                  className={`rounded-3xl border p-6 sm:p-7 space-y-4 ${
                    isWarning
                      ? 'border-amber-200 bg-amber-50/40'
                      : 'border-teal-200 bg-teal-50/40'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                        isWarning
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-teal-100 text-teal-800'
                      }`}
                    >
                      {isWarning ? (
                        <ShieldAlert className="h-5 w-5" />
                      ) : (
                        <ArrowRightLeft className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <Badge tone={isWarning ? 'amber' : 'emerald'}>
                        {policy.tag}
                      </Badge>
                      <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-[#1E1B18]">
                        {policy.title}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm leading-relaxed text-[#4A433E]">
                    {policy.paragraphs.map((paragraph, idx) => (
                      <p key={`${policy.id}-p-${idx}`}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#EFE2CE] pb-5">
            <div>
              <Badge tone="brand">
                <ShieldCheck className="h-3.5 w-3.5" />
                3 CAM KẾT ĐẢM BẢO ĐẦU RA
              </Badge>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#1E1B18]">
                Quy định học tập &amp; Cam kết kỷ luật lớp học
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#78716C] max-w-md">
              Kỷ luật rõ ràng giúp lớp học tối đa 5 học viên giữ vững nhịp độ và chạm đích Band điểm cam kết.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {classroomRules.map((rule) => (
              <article
                key={rule.id}
                className="flex flex-col justify-between rounded-3xl border border-[#EFE2CE] bg-[#FFFBF5] p-6 space-y-5 shadow-xs"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9B1D0A] text-white font-extrabold text-sm">
                      {rule.orderNumber}
                    </span>
                    <Badge tone="neutral">{rule.tag}</Badge>
                  </div>

                  <h4 className="text-lg font-extrabold text-[#1E1B18] leading-snug">
                    {rule.title}
                  </h4>

                  <ul className="space-y-2.5 text-sm text-[#4A433E]">
                    {rule.conditions.map((cond) => (
                      <li key={cond.id} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#9B1D0A] shrink-0" />
                        <span className="leading-relaxed">{cond.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-red-200 bg-red-50/80 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-red-900 font-medium">
                  <AlertTriangle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />
                  <span>{rule.consequence}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
