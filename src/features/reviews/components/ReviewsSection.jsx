import { ExternalLink, Quote, Star } from 'lucide-react';
import { BRAND_CONFIG } from '../../../constants/brandConfig';
import { useReviews } from '../hooks/useReviews';
import { SectionHeading } from '../../../components/SectionHeading';
import { AsyncStateWrapper } from '../../../components/AsyncStateWrapper';
import { Badge } from '../../../components/Badge';
import { Button } from '../../../components/Button';

const REVIEW_FILTER_TABS = [
  { id: 'all', label: 'Tất cả phản hồi' },
  { id: 'beginner', label: 'Nền tảng Pre-IELTS' },
  { id: 'intermediate-1', label: 'Intermediate 1' },
  { id: 'intermediate-2', label: 'Intermediate 2' },
  { id: 'intensive', label: 'Intensive 6.5+' },
];

export function ReviewsSection() {
  const {
    filteredReviews,
    activeCourseFilter,
    isLoading,
    hasError,
    isEmpty,
    error,
    handleFilterChange,
    handleRetry,
  } = useReviews();

  return (
    <section id="feedback" className="py-16 lg:py-20 bg-[#FFFBF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="ĐIỂM SỐ & FEEDBACK HỌC VIÊN"
          title="Cảm nhận thực tế từ học viên IELTS DIEM QUYNH"
          description="Xem nhanh một số chia sẻ tiêu biểu từ các bạn học viên khóa Nền tảng Pre-IELTS và các lớp lộ trình 6.5+, hoặc truy cập Facebook để xem đầy đủ ảnh bảng điểm & feedback gốc."
        />

        <div className="mt-8 rounded-3xl border border-[#9B1D0A]/20 bg-gradient-to-r from-[#FDF5F3] via-white to-[#FFF8EC] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm sm:text-base font-extrabold text-[#1E1B18]">
              Xem trọn bộ ảnh bảng điểm thật &amp; Feedback gốc trên Facebook
            </p>
            <p className="text-xs sm:text-sm text-[#4A433E]">
              Cập nhật liên tục kết quả thi IELTS và nhận xét trực tiếp của học viên qua từng khóa tại Fanpage chính thức.
            </p>
          </div>
          <Button variant="primary" size="md" href={BRAND_CONFIG.FANPAGE_URL} className="shrink-0">
            Xem trên Facebook Fanpage
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-8 mb-6 flex flex-wrap items-center justify-center gap-2">
          {REVIEW_FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleFilterChange(tab.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeCourseFilter === tab.id
                  ? 'bg-[#9B1D0A] text-white shadow-xs'
                  : 'bg-white border border-[#EFE2CE] text-[#4A433E] hover:border-[#9B1D0A]/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AsyncStateWrapper
          isLoading={isLoading}
          hasError={hasError}
          isEmpty={isEmpty}
          errorMessage={error}
          emptyTitle="Chưa có feedback cho bộ lọc này"
          emptyDescription="Hãy chọn lại mục Tất cả phản hồi hoặc xem thêm trực tiếp trên Facebook Fanpage."
          emptyActionLabel="Xem tất cả phản hồi"
          onRetry={handleRetry}
          onEmptyAction={() => handleFilterChange('all')}
          skeletonCount={3}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-3xl border border-[#EFE2CE] bg-white p-6 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-amber-500" aria-label={`${review.rating} sao`}>
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={`${review.id}-star-${starIdx}`}
                          className="h-4 w-4 fill-current"
                        />
                      ))}
                    </div>
                    <Badge tone="emerald">{review.achievementBadge}</Badge>
                  </div>

                  <div className="relative">
                    <Quote className="h-6 w-6 text-[#FCE9E5] mb-1.5" />
                    <p className="text-sm leading-relaxed text-[#4A433E]">
                      “{review.quote}”
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F4EAE0] flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-[#1E1B18]">
                      {review.studentName}
                    </p>
                    <p className="text-xs text-[#78716C]">{review.studentRole}</p>
                  </div>
                  <span className="rounded-lg bg-[#FFFBF5] border border-[#EFE2CE] px-2.5 py-1 text-[11px] font-bold text-[#9B1D0A] shrink-0">
                    {review.highlightTag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </AsyncStateWrapper>
      </div>
    </section>
  );
}
