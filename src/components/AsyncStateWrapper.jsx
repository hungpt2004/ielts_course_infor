import { AlertCircle, Inbox, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export function AsyncStateWrapper({
  isLoading,
  hasError,
  isEmpty,
  errorMessage = 'Đã có lỗi xảy ra khi tải dữ liệu.',
  emptyTitle = 'Không tìm thấy dữ liệu phù hợp',
  emptyDescription = 'Vui lòng thử điều chỉnh bộ lọc hoặc quay lại sau.',
  emptyActionLabel = '',
  onRetry,
  onEmptyAction,
  skeletonCount = 4,
  children,
}) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        aria-busy="true"
        aria-label="Đang tải dữ liệu"
      >
        {Array.from({ length: skeletonCount }).map((_, idx) => (
          <div
            key={`skeleton-${idx}`}
            className="rounded-2xl border border-[#F2E4CE] bg-white p-6 space-y-4 animate-pulse"
          >
            <div className="h-5 w-24 rounded-full bg-[#F2E4CE]" />
            <div className="h-7 w-3/4 rounded-lg bg-[#F2E4CE]" />
            <div className="h-4 w-full rounded bg-[#F9F2E7]" />
            <div className="h-4 w-5/6 rounded bg-[#F9F2E7]" />
            <div className="pt-4 border-t border-[#F9F2E7] flex justify-between items-center">
              <div className="h-6 w-28 rounded bg-[#F2E4CE]" />
              <div className="h-9 w-24 rounded-xl bg-[#FCE9E5]" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50/70 p-8 text-center max-w-xl mx-auto">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-700">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-[#1E1B18]">Không thể tải nội dung</h3>
        <p className="mt-1.5 text-sm text-[#4A433E]">{errorMessage}</p>
        {onRetry && (
          <div className="mt-5">
            <Button variant="primary" size="sm" onClick={onRetry}>
              <RefreshCw className="h-4 w-4" />
              Thử tải lại
            </Button>
          </div>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="rounded-2xl border border-[#F2E4CE] bg-white p-10 text-center max-w-xl mx-auto">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F9F2E7] text-[#9B1D0A]">
          <Inbox className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-[#1E1B18]">{emptyTitle}</h3>
        <p className="mt-1.5 text-sm text-[#4A433E]">{emptyDescription}</p>
        {emptyActionLabel && onEmptyAction && (
          <div className="mt-5">
            <Button variant="outline" size="sm" onClick={onEmptyAction}>
              {emptyActionLabel}
            </Button>
          </div>
        )}
      </div>
    );
  }

  return children;
}
