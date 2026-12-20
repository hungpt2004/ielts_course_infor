import { CheckCircle2, ExternalLink } from 'lucide-react';
import { BRAND_CONFIG, CLASS_TYPES } from '../../../constants/brandConfig';
import { formatVnd } from '../../../utils/formatCurrency';
import { Button } from '../../../components/Button';

export function RegistrationSuccessView({ submission, onClose }) {
  return (
    <div className="space-y-5 py-2">
      <div className="rounded-2xl border border-teal-200 bg-teal-50/70 p-5 flex items-start gap-3.5">
        <CheckCircle2 className="h-6 w-6 text-teal-700 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-[#1E1B18]">
            Đã tạo phiếu thông tin tham khảo ({submission.id})
          </h4>
          <p className="mt-1 text-sm text-[#4A433E]">
            Chào <strong>{submission.fullName}</strong>! Đây là trang tham khảo tĩnh nên thông tin chưa tự động gửi lên máy chủ. Bạn hãy bấm nút bên dưới để nhắn trực tiếp cho Fanpage IELTS DIEM QUYNH nhận lịch test đầu vào nhé.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[#F2E4CE] bg-[#FFFBF5] p-5 space-y-2.5 text-sm">
        <div className="flex justify-between gap-4">
          <span className="text-[#78716C]">Khóa học quan tâm:</span>
          <span className="font-bold text-[#1E1B18]">{submission.courseName}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span className="text-[#78716C]">Hình thức lớp:</span>
          <span className="font-semibold text-[#1E1B18]">
            {submission.classType === CLASS_TYPES.PRIVATE
              ? 'Lớp kèm 1:1 / 1:2'
              : 'Lớp thường (Tối đa 5 học viên)'}
          </span>
        </div>
        <div className="flex justify-between gap-4 pt-2 border-t border-[#F2E4CE]">
          <span className="text-[#78716C]">Học phí dự kiến:</span>
          <span className="text-base font-extrabold text-[#9B1D0A]">
            {formatVnd(submission.estimatedFinalPrice)}
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="primary" isFullWidth href={BRAND_CONFIG.FANPAGE_URL}>
          Nhắn tin xác nhận qua Fanpage
          <ExternalLink className="h-4 w-4" />
        </Button>
        <Button variant="outline" onClick={onClose}>
          Đóng cửa sổ
        </Button>
      </div>
    </div>
  );
}
