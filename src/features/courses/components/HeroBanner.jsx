import { useDispatch } from 'react-redux';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import heroLearningImg from '../../../assets/images/hero-learning.jpg';
import { INSTRUCTOR_PROFILE, LEARNING_FORMAT } from '../../../constants/brandConfig';
import { ROUTES } from '../../../constants/routes';
import { openRegistrationModal } from '../../registration/registrationSlice';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';
import { LazyImage } from '../../../components/LazyImage';

const FORMAT_ICONS = {
  video: Video,
  clipboard: ClipboardCheck,
  users: Users,
};

export function HeroBanner() {
  const dispatch = useDispatch();

  const handleOpenConsult = () => {
    dispatch(openRegistrationModal());
  };

  return (
    <section className="relative overflow-hidden border-b border-[#EFE2CE] bg-gradient-to-b from-[#FFFBF5] via-[#FFF8EE] to-[#FFFBF5]">
      <div className="subtle-grid-bg absolute inset-0 opacity-60 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 animate-fade-in-up">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">
                <Sparkles className="h-3.5 w-3.5" />
                Lộ trình IELTS 6.5+ tinh gọn
              </Badge>
              <Badge tone="amber">Tối đa 5 học viên / lớp</Badge>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#1E1B18] leading-[1.15]">
              Chinh phục{' '}
              <span className="text-[#9B1D0A]">IELTS 6.5+</span> bài bản từ nền tảng đến thực chiến
            </h1>

            <p className="text-base sm:text-lg text-[#4A433E] leading-relaxed">
              Học trực tiếp qua <strong>Google Meet</strong> cùng cô{' '}
              <strong>{INSTRUCTOR_PROFILE.FULL_NAME}</strong> (IELTS {INSTRUCTOR_PROFILE.OVERALL_SCORE} · 8.5 Listening &amp; 7.0 Writing). Giáo trình biên soạn riêng cho từng cấp độ, theo sát từng học viên và chấm chữa bài tập chi tiết trên Google Classroom.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#4A433E]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
                <span>4 chặng rõ ràng: 3.0+ → 6.5+</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
                <span>Có lớp nhóm ≤5 HV &amp; kèm 1:1, 1:2</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
                <span>Chấm BTVN trong ≤ 4 ngày đổ lại</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0" />
                <span>Tutor Speaking 1-1 &amp; chấm trước thi</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button variant="primary" size="lg" to={ROUTES.COURSES}>
                Khám phá 4 khóa học
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" to={`${ROUTES.ROADMAP}#placement-finder`}>
                <Compass className="h-4 w-4" />
                Tìm khóa phù hợp
              </Button>
              <Button variant="ghost" size="md" onClick={handleOpenConsult}>
                Ước tính học phí (-200K)
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 relative animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <div className="relative rounded-3xl border border-[#EFE2CE] bg-white p-3 shadow-xl shadow-[#9B1D0A]/8 transition-transform duration-500 hover:-translate-y-1">
              <LazyImage
                src={heroLearningImg}
                alt="Lớp học IELTS trực tuyến nhóm nhỏ qua Google Meet tại IELTS DIEM QUYNH"
                isEager
                containerClassName="rounded-2xl aspect-[4/3]"
                className="w-full h-full object-cover"
              />

              <div className="animate-float-gentle mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 sm:right-5 rounded-2xl border border-[#EFE2CE] bg-white/95 backdrop-blur-md p-4 shadow-lg flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FCE9E5] text-[#9B1D0A] shrink-0">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                      Giáo viên đứng lớp
                    </p>
                    <p className="text-sm font-extrabold text-[#1E1B18]">
                      Cô {INSTRUCTOR_PROFILE.FULL_NAME} · IELTS 7.5
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="rounded-lg bg-[#F9F2E7] px-2.5 py-1.5 text-[#821708]">
                    8.5 Listening
                  </span>
                  <span className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-amber-800">
                    7.0 Writing
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEARNING_FORMAT.map((item) => {
            const IconComponent = FORMAT_ICONS[item.iconName] || Video;
            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-[#EFE2CE] bg-white p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 hover:border-[#9B1D0A]/30 transition-all duration-300 flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF5F3] text-[#9B1D0A] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#9B1D0A] group-hover:text-white">
                  <IconComponent className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#78716C]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-base font-extrabold text-[#1E1B18]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4A433E]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
