import { Award, BookMarked, CheckCircle2, ExternalLink, GraduationCap, Sparkles } from 'lucide-react';
import { BRAND_CONFIG, INSTRUCTOR_PROFILE } from '../../../constants/brandConfig';
import { SectionHeading } from '../../../components/SectionHeading';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';

export function InstructorSpotlight() {
  return (
    <section id="instructor" className="py-16 lg:py-20 bg-white border-b border-[#EFE2CE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="GIÁO VIÊN ĐỨNG LỚP TRỰC TIẾP"
          title={`Đồng hành trực tiếp cùng cô ${INSTRUCTOR_PROFILE.FULL_NAME}`}
          description="100% các buổi học chính, biên soạn giáo trình và kiểm duyệt chấm chữa bài tập đều do cô Võ Diễm Quỳnh trực tiếp phụ trách."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#9B1D0A] via-[#821708] to-[#5E0E04] text-white p-7 sm:p-8 flex flex-col justify-between shadow-xl shadow-[#9B1D0A]/15">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-18 w-18 items-center justify-center rounded-2xl bg-[#FFF8EC] text-[#9B1D0A] font-extrabold text-2xl shadow-md">
                  DQ
                </div>
                <Badge tone="light">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  Đứng lớp trực tiếp
                </Badge>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
                  Giáo viên đứng lớp
                </p>
                <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Cô {INSTRUCTOR_PROFILE.FULL_NAME}
                </h3>
                <p className="mt-1.5 text-sm text-[#F9F2E7]/85">
                  {INSTRUCTOR_PROFILE.ROLE}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                {INSTRUCTOR_PROFILE.HIGHLIGHT_SCORES.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white/10 border border-white/15 p-3.5 text-center backdrop-blur-xs"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-200">
                      {item.skill}
                    </p>
                    <p className="mt-1 text-2xl font-extrabold text-white">
                      {item.band}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#F9F2E7]/80">
                Xem thêm chia sẻ học thuật &amp; bảng điểm học viên
              </span>
              <Button variant="cream" size="sm" href={BRAND_CONFIG.FANPAGE_URL}>
                Ghé Fanpage cô Quỳnh
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="rounded-3xl border border-[#EFE2CE] bg-[#FFFBF5] p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-[#9B1D0A]" />
                <h3 className="text-lg font-extrabold text-[#1E1B18]">
                  Bằng cấp &amp; Chuyên môn nổi bật
                </h3>
              </div>

              <div className="space-y-4">
                {INSTRUCTOR_PROFILE.CREDENTIALS.map((cred) => (
                  <div
                    key={cred.id}
                    className="flex items-start gap-3.5 rounded-2xl bg-white border border-[#F2E4CE] p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FCE9E5] text-[#9B1D0A]">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-bold text-[#1E1B18] text-sm sm:text-base">
                        {cred.title}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-[#4A433E] leading-relaxed">
                        {cred.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {INSTRUCTOR_PROFILE.TEACHING_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-[#EFE2CE] bg-white p-5 space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#9B1D0A]">
                    <BookMarked className="h-4 w-4 shrink-0" />
                    <h4 className="text-sm font-extrabold text-[#1E1B18]">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed text-[#4A433E]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-teal-200 bg-teal-50/60 px-5 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs sm:text-sm text-teal-950 font-medium">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-teal-700" />
            Hướng dẫn chi tiết Google Classroom ngay buổi đầu tiên
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-teal-700" />
            Tài liệu biên soạn riêng sát từng Band điểm
          </span>
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-teal-700" />
            Theo sát từng cá nhân trong lớp ≤ 5 học viên
          </span>
        </div>
      </div>
    </section>
  );
}
