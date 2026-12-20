import { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Sparkles,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';
import { BRAND_CONFIG, CLASS_TYPES, DISCOUNT_TYPES } from '../../../constants/brandConfig';
import { calculateTuitionSummary, formatVnd } from '../../../utils/formatCurrency';
import { openRegistrationModal } from '../../registration/registrationSlice';
import { Button } from '../../../components/Button';

export function CourseDetailSidebar({ course, classType, onClassTypeChange }) {
  const dispatch = useDispatch();
  const [discountType, setDiscountType] = useState(DISCOUNT_TYPES.NONE);

  const isPrivate = classType === CLASS_TYPES.PRIVATE;
  const basePrice = isPrivate ? course.privatePrice : course.groupPrice;
  const summary = calculateTuitionSummary(
    basePrice,
    discountType,
    BRAND_CONFIG.TUITION_DISCOUNT_AMOUNT
  );

  const handleOpenRegistration = () => {
    dispatch(
      openRegistrationModal({
        courseId: course.id,
        classType,
        discountType,
      })
    );
  };

  return (
    <aside className="lg:sticky lg:top-24 rounded-3xl border border-[#EFE2CE] bg-white shadow-xl shadow-[#9B1D0A]/8 overflow-hidden">
      <div className="bg-[#FFFBF5] border-b border-[#EFE2CE] p-6 space-y-4">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F2E4CE]/60 p-1">
          <button
            type="button"
            onClick={() => onClassTypeChange(CLASS_TYPES.GROUP)}
            className={`rounded-lg py-2 px-2.5 text-xs font-bold transition-all cursor-pointer ${
              !isPrivate
                ? 'bg-[#9B1D0A] text-white shadow-xs'
                : 'text-[#4A433E] hover:text-[#1E1B18]'
            }`}
          >
            Lớp thường (≤5 HV)
          </button>
          <button
            type="button"
            onClick={() => onClassTypeChange(CLASS_TYPES.PRIVATE)}
            className={`rounded-lg py-2 px-2.5 text-xs font-bold transition-all cursor-pointer ${
              isPrivate
                ? 'bg-[#9B1D0A] text-white shadow-xs'
                : 'text-[#4A433E] hover:text-[#1E1B18]'
            }`}
          >
            Lớp kèm 1:1, 1:2
          </button>
        </div>

        <div>
          <p className="text-xs font-semibold text-[#78716C]">
            {isPrivate ? 'Học phí lớp kèm 1:1 / 1:2' : 'Học phí lớp nhóm tối đa 5 học viên'}
          </p>
          <div className="mt-1 flex items-baseline gap-2.5 flex-wrap">
            <span className="text-3xl font-extrabold text-[#9B1D0A]">
              {formatVnd(summary.finalPrice)}
            </span>
            {summary.discount > 0 && (
              <span className="text-sm line-through text-[#78716C]">
                {formatVnd(summary.originalPrice)}
              </span>
            )}
          </div>
          {summary.discount > 0 ? (
            <p className="mt-1 text-xs font-semibold text-teal-700">
              Đã áp dụng ưu đãi giảm {formatVnd(summary.discount)} toàn khóa
            </p>
          ) : (
            <p className="mt-1 text-xs text-[#4A433E]">
              Có thể chia 2 đợt nộp: Đợt 1 tuần đầu · Đợt 2 tuần đầu tháng thứ 2
            </p>
          )}
        </div>

        <div className="space-y-1.5 pt-2 border-t border-[#EFE2CE]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#78716C] flex items-center gap-1">
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            Xem thử ưu đãi -200K (chọn 1):
          </p>
          <div className="space-y-1.5">
            {[
              { id: DISCOUNT_TYPES.NONE, label: 'Đóng linh hoạt 2 đợt (giá chuẩn)' },
              { id: DISCOUNT_TYPES.FULL_PAYMENT, label: 'Nộp trọn khóa 1 đợt (-200.000 VNĐ)' },
              { id: DISCOUNT_TYPES.REFERRAL, label: 'Giới thiệu học viên mới (-200.000 VNĐ)' },
            ].map((option) => (
              <label
                key={option.id}
                className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium cursor-pointer transition-colors ${
                  discountType === option.id
                    ? 'border-[#9B1D0A] bg-white text-[#9B1D0A] font-semibold'
                    : 'border-transparent bg-white/60 text-[#4A433E] hover:bg-white'
                }`}
              >
                <input
                  type="radio"
                  name="course-detail-discount"
                  checked={discountType === option.id}
                  onChange={() => setDiscountType(option.id)}
                  className="accent-[#9B1D0A]"
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 space-y-5">
        <div className="space-y-2.5">
          <Button variant="primary" size="lg" isFullWidth onClick={handleOpenRegistration}>
            Đăng ký tư vấn khóa {course.name}
          </Button>
          <Button variant="outline" size="md" isFullWidth href={BRAND_CONFIG.FANPAGE_URL}>
            Nhắn tin qua Fanpage Facebook
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>

        <div className="pt-4 border-t border-[#F4EAE0] space-y-3">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#1E1B18]">
            Khóa học này bao gồm:
          </p>
          <ul className="space-y-2.5 text-xs sm:text-sm text-[#4A433E]">
            <li className="flex items-start gap-2.5">
              <Video className="h-4 w-4 text-[#9B1D0A] shrink-0 mt-0.5" />
              <span>Học trực tiếp Online qua Google Meet</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Calendar className="h-4 w-4 text-[#9B1D0A] shrink-0 mt-0.5" />
              <span>
                {course.totalSessions} ({course.scheduleFrequency})
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="h-4 w-4 text-[#9B1D0A] shrink-0 mt-0.5" />
              <span>Thời lượng: {course.sessionDuration}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Users className="h-4 w-4 text-[#9B1D0A] shrink-0 mt-0.5" />
              <span>Sĩ số tinh gọn tối đa 5 học viên (hoặc kèm 1:1, 1:2)</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
              <span>{course.bonusTests}</span>
            </li>
            {course.tutorSessions > 0 && (
              <li className="flex items-start gap-2.5 text-teal-800 font-semibold">
                <UserCheck className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                <span>{course.tutorSessions} buổi Tutor Speaking 1-1 Test phản xạ</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </aside>
  );
}
