import { useDispatch } from 'react-redux';
import { ArrowRight, ExternalLink, FileSpreadsheet, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, ENROLLMENT_STEPS } from '../../../constants/brandConfig';
import { openRegistrationModal } from '../registrationSlice';
import { SectionHeading } from '../../../components/SectionHeading';
import { Button } from '../../../components/Button';

export function EnrollmentStepsSection() {
  const dispatch = useDispatch();

  const handleOpenRegistrationForm = () => {
    if (BRAND_CONFIG.REGISTRATION_FORM_URL) {
      window.open(BRAND_CONFIG.REGISTRATION_FORM_URL, '_blank', 'noopener,noreferrer');
      return;
    }
    dispatch(openRegistrationModal());
  };

  return (
    <section id="enrollment" className="py-16 lg:py-20 bg-[#FFFBF5] border-t border-[#EFE2CE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CÁCH THỨC ĐĂNG KÝ"
          title="Bắt đầu hành trình IELTS 6.5+ chỉ với 4 bước"
          description="Không cần tạo tài khoản phức tạp. Tham khảo khóa học và chọn kênh liên hệ thuận tiện nhất với bạn."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ENROLLMENT_STEPS.map((step) => (
            <div
              key={step.id}
              className="rounded-3xl border border-[#EFE2CE] bg-white p-6 space-y-3 shadow-xs"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FCE9E5] text-[#9B1D0A] font-extrabold text-sm">
                {step.stepNumber}
              </span>
              <h3 className="text-base font-extrabold text-[#1E1B18]">{step.title}</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#4A433E]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#9B1D0A] to-[#7D1607] text-white p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-xl shadow-[#9B1D0A]/15">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-amber-300">
                <MessageCircle className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-300">
                Kênh 1 · Nhanh nhất
              </p>
              <h3 className="text-2xl font-extrabold">Đăng ký trực tiếp qua Fanpage</h3>
              <p className="text-sm text-[#F9F2E7]/90 leading-relaxed">
                Nhắn tin trực tiếp cho Fanpage chính thức của IELTS DIEM QUYNH để được cô tư vấn lộ trình, hẹn lịch test xếp lớp và nhận thông tin lớp khai giảng gần nhất.
              </p>
            </div>
            <div>
              <Button variant="cream" size="lg" href={BRAND_CONFIG.FANPAGE_URL}>
                Truy cập Fanpage Facebook
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EFE2CE] bg-white p-7 sm:p-8 flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FDF5F3] text-[#9B1D0A]">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#9B1D0A]">
                Kênh 2 · Đăng ký qua Form
              </p>
              <h3 className="text-2xl font-extrabold text-[#1E1B18]">
                Điền Form đăng ký &amp; Dự toán học phí
              </h3>
              <p className="text-sm text-[#4A433E] leading-relaxed">
                Chọn trước khóa học, hình thức lớp (≤5 học viên hoặc kèm 1:1, 1:2), kiểm tra ưu đãi giảm 200.000 VNĐ và tạo phiếu đăng ký tham khảo nhanh chóng.
              </p>
            </div>
            <div>
              <Button variant="primary" size="lg" onClick={handleOpenRegistrationForm}>
                Mở Form đăng ký tham khảo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
