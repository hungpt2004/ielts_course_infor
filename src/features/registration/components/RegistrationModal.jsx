import { ExternalLink, Info, Sparkles } from 'lucide-react';
import { Modal } from '../../../components/Modal';
import { Button } from '../../../components/Button';
import { BRAND_CONFIG, CLASS_TYPES, DISCOUNT_TYPES } from '../../../constants/brandConfig';
import { formatVnd } from '../../../utils/formatCurrency';
import { useRegistrationModal } from '../hooks/useRegistrationModal';
import { RegistrationSuccessView } from './RegistrationSuccessView';

const DISCOUNT_OPTIONS = [
  { id: DISCOUNT_TYPES.NONE, label: 'Đóng 2 đợt (Không giảm)' },
  { id: DISCOUNT_TYPES.FULL_PAYMENT, label: 'Đóng 1 đợt (-200K)' },
  { id: DISCOUNT_TYPES.REFERRAL, label: 'Giới thiệu bạn (-200K)' },
];

export function RegistrationModal() {
  const {
    isOpen,
    courses,
    selectedCourse,
    formValues,
    formErrors,
    selectedDiscountType,
    tuitionSummary,
    error,
    lastSubmission,
    isSubmitting,
    isSucceeded,
    hasError,
    handleClose,
    handleFieldChange,
    handleDiscountChange,
    handleSubmit,
  } = useRegistrationModal();

  if (!isOpen) {
    return null;
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Đăng ký tư vấn & Ước tính học phí"
      subtitle="Chọn khóa học phù hợp để dự toán học phí (kèm ưu đãi giảm 200K) hoặc liên hệ trực tiếp qua Fanpage."
      maxWidthClass="max-w-2xl"
    >
      {isSucceeded && lastSubmission ? (
        <RegistrationSuccessView submission={lastSubmission} onClose={handleClose} />
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {BRAND_CONFIG.REGISTRATION_FORM_URL && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-amber-950">
                <p className="font-bold">Đăng ký nhanh qua Biểu mẫu chính thức</p>
                <p className="text-amber-900/80">Mở form đăng ký chính thức của IELTS DIEM QUYNH.</p>
              </div>
              <Button variant="amber" size="sm" href={BRAND_CONFIG.REGISTRATION_FORM_URL}>
                Mở Form
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}

          {hasError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="reg-course" className="block text-xs font-bold uppercase tracking-wide text-[#4A433E] mb-1.5">
                Khóa học muốn tham khảo *
              </label>
              <select
                id="reg-course"
                value={formValues.courseId}
                onChange={(event) => handleFieldChange('courseId', event.target.value)}
                className="w-full rounded-xl border border-[#E6D5BE] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1E1B18] focus:border-[#9B1D0A] focus:outline-none"
              >
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.badgeLabel}: {course.name} (Đầu ra {course.outputBand})
                  </option>
                ))}
              </select>
              {formErrors.courseId && (
                <p className="mt-1 text-xs text-red-600">{formErrors.courseId}</p>
              )}
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wide text-[#4A433E] mb-1.5">
                Hình thức lớp học
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleFieldChange('classType', CLASS_TYPES.GROUP)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    formValues.classType === CLASS_TYPES.GROUP
                      ? 'border-[#9B1D0A] bg-[#FCE9E5] text-[#9B1D0A]'
                      : 'border-[#E6D5BE] bg-white text-[#4A433E] hover:bg-[#FFFBF5]'
                  }`}
                >
                  Lớp ≤ 5 HV
                </button>
                <button
                  type="button"
                  onClick={() => handleFieldChange('classType', CLASS_TYPES.PRIVATE)}
                  className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer ${
                    formValues.classType === CLASS_TYPES.PRIVATE
                      ? 'border-[#9B1D0A] bg-[#FCE9E5] text-[#9B1D0A]'
                      : 'border-[#E6D5BE] bg-white text-[#4A433E] hover:bg-[#FFFBF5]'
                  }`}
                >
                  Kèm 1:1 / 1:2
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#F2E4CE] bg-[#FFFBF5] p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#9B1D0A]">
              <Sparkles className="h-4 w-4" />
              Tính thử ưu đãi giảm 200.000 VNĐ (chọn tối đa 1)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {DISCOUNT_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => handleDiscountChange(option.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold text-left transition-colors cursor-pointer ${
                    selectedDiscountType === option.id
                      ? 'border-[#9B1D0A] bg-white text-[#9B1D0A] shadow-xs'
                      : 'border-[#EFE2CE] bg-transparent text-[#4A433E] hover:bg-white'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {selectedCourse && (
              <div className="pt-3 border-t border-[#EFE2CE] flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <span className="text-[#78716C]">Học phí tạm tính: </span>
                  {tuitionSummary.discount > 0 && (
                    <span className="line-through text-xs text-[#78716C] mr-2">
                      {formatVnd(tuitionSummary.originalPrice)}
                    </span>
                  )}
                  <span className="text-lg font-extrabold text-[#9B1D0A]">
                    {formatVnd(tuitionSummary.finalPrice)}
                  </span>
                </div>
                {selectedDiscountType !== DISCOUNT_TYPES.FULL_PAYMENT && (
                  <span className="text-xs text-[#4A433E]">
                    Hoặc chia 2 đợt: ~{formatVnd(tuitionSummary.installmentFirst)} / đợt
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="reg-name" className="block text-xs font-bold uppercase tracking-wide text-[#4A433E] mb-1.5">
                Họ và tên *
              </label>
              <input
                id="reg-name"
                type="text"
                placeholder="VD: Nguyễn Minh Anh"
                value={formValues.fullName}
                onChange={(event) => handleFieldChange('fullName', event.target.value)}
                className="w-full rounded-xl border border-[#E6D5BE] bg-white px-3.5 py-2.5 text-sm text-[#1E1B18] focus:border-[#9B1D0A] focus:outline-none"
              />
              {formErrors.fullName && <p className="mt-1 text-xs text-red-600">{formErrors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="reg-phone" className="block text-xs font-bold uppercase tracking-wide text-[#4A433E] mb-1.5">
                Số điện thoại / Zalo *
              </label>
              <input
                id="reg-phone"
                type="tel"
                placeholder="VD: 0912345678"
                value={formValues.phone}
                onChange={(event) => handleFieldChange('phone', event.target.value)}
                className="w-full rounded-xl border border-[#E6D5BE] bg-white px-3.5 py-2.5 text-sm text-[#1E1B18] focus:border-[#9B1D0A] focus:outline-none"
              />
              {formErrors.phone && <p className="mt-1 text-xs text-red-600">{formErrors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="reg-note" className="block text-xs font-bold uppercase tracking-wide text-[#4A433E] mb-1.5">
              Trình độ hiện tại / Mục tiêu (tuỳ chọn)
            </label>
            <textarea
              id="reg-note"
              rows={2}
              placeholder="VD: Mình đang học lớp 11, muốn thi IELTS 6.5+ vào năm sau..."
              value={formValues.currentLevelNote}
              onChange={(event) => handleFieldChange('currentLevelNote', event.target.value)}
              className="w-full rounded-xl border border-[#E6D5BE] bg-white px-3.5 py-2.5 text-sm text-[#1E1B18] focus:border-[#9B1D0A] focus:outline-none"
            />
          </div>

          <div className="rounded-xl bg-stone-50 border border-stone-200 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-[#4A433E]">
            <Info className="h-4 w-4 text-[#9B1D0A] shrink-0 mt-0.5" />
            <span>
              Trang web hiện ở chế độ tham khảo giao diện tĩnh. Bạn có thể xem trước phiếu đăng ký hoặc nhắn trực tiếp Fanpage để đăng ký test xếp lớp ngay.
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Button type="submit" variant="primary" isFullWidth isDisabled={isSubmitting}>
              {isSubmitting ? 'Đang tạo phiếu tham khảo...' : 'Xem trước phiếu đăng ký'}
            </Button>
            <Button variant="outline" href={BRAND_CONFIG.FANPAGE_URL} className="shrink-0">
              Nhắn Fanpage ngay
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}
