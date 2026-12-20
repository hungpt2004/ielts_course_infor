import { CalendarClock, CreditCard, ExternalLink, Gift, Info, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../../../constants/brandConfig';
import { SectionHeading } from '../../../components/SectionHeading';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';

export function TuitionAndPromoSection({ tuitionInfo }) {
  if (!tuitionInfo) {
    return null;
  }

  return (
    <section id="tuition-payment" className="py-16 lg:py-20 bg-[#F9F2E7] border-y border-[#EFE2CE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="HỌC PHÍ, ƯU ĐÃI & THANH TOÁN"
          title="Chính sách đóng học phí linh hoạt & Ưu đãi 200.000 VNĐ"
          description="Mọi thông tin về thời hạn nộp học phí 2 đợt, điều kiện nhận ưu đãi và hướng dẫn chuyển khoản được công bố minh bạch."
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl border border-[#EFE2CE] bg-white p-6 sm:p-7 space-y-5 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FDF5F3] text-[#9B1D0A]">
                <CalendarClock className="h-5 w-5" />
              </div>
              <div>
                <Badge tone="brand">Linh hoạt 2 đợt</Badge>
                <h3 className="mt-1 text-lg font-extrabold text-[#1E1B18]">
                  Thời hạn nộp học phí
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {tuitionInfo.installments.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#F2E4CE] bg-[#FFFBF5] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#9B1D0A]">
                      {item.phase}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#1E1B18] border border-[#EFE2CE]">
                      {item.timing}
                    </span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-[#4A433E] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#9B1D0A]/30 bg-gradient-to-b from-[#9B1D0A] to-[#7D1607] text-white p-6 sm:p-7 space-y-5 shadow-xl shadow-[#9B1D0A]/15">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-amber-300">
                <Gift className="h-5 w-5" />
              </div>
              <div>
                <Badge tone="light">
                  <Sparkles className="h-3 w-3 text-amber-300" />
                  Ưu đãi toàn khóa
                </Badge>
                <h3 className="mt-1 text-lg font-extrabold">
                  Giảm ngay 200.000 VNĐ
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {tuitionInfo.discountCases.map((discountCase) => (
                <div
                  key={discountCase.id}
                  className="rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-xs"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    {discountCase.caseLabel}
                  </p>
                  <p className="mt-0.5 text-sm sm:text-base font-extrabold text-white">
                    {discountCase.title}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#F9F2E7]/85 leading-relaxed">
                    {discountCase.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-black/20 px-4 py-3 text-xs text-amber-100 flex items-start gap-2">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-300" />
              <span>Lưu ý: {tuitionInfo.discountNote}</span>
            </div>
          </div>

          <div className="rounded-3xl border border-[#EFE2CE] bg-white p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div>
                  <Badge tone="emerald">Chuyển khoản xác nhận</Badge>
                  <h3 className="mt-1 text-lg font-extrabold text-[#1E1B18]">
                    {tuitionInfo.paymentMethodTitle}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-[#4A433E] leading-relaxed">
                {tuitionInfo.paymentMethodDescription}
              </p>

              <div className="rounded-2xl border border-dashed border-[#9B1D0A]/35 bg-[#FFFBF5] p-4 space-y-2 text-xs sm:text-sm">
                <p className="font-extrabold text-[#9B1D0A]">
                  Quy trình xác nhận chuyển khoản:
                </p>
                <ol className="list-decimal list-inside space-y-1 text-[#4A433E]">
                  <li>Nhận STK chính thức sau khi xếp lớp qua Fanpage.</li>
                  <li>Chuyển khoản đúng đợt học phí tương ứng.</li>
                  <li>Chụp bill chuyển khoản thành công &amp; gửi xác nhận.</li>
                </ol>
              </div>
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-xs text-[#78716C]">{tuitionInfo.paymentNotice}</p>
              <Button variant="outline" isFullWidth href={BRAND_CONFIG.FANPAGE_URL}>
                Nhận STK &amp; Xác nhận qua Fanpage
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
