import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Search, Users, UserCheck, X } from 'lucide-react';
import { CLASS_TYPES } from '../../../constants/brandConfig';
import { useDebounce } from '../../../hooks/useDebounce';
import { openRegistrationModal } from '../../registration/registrationSlice';
import { useCoursesCatalog } from '../hooks/useCoursesCatalog';
import { SectionHeading } from '../../../components/SectionHeading';
import { AsyncStateWrapper } from '../../../components/AsyncStateWrapper';
import { CourseCard } from './CourseCard';

const LEVEL_TABS = [
  { id: 'all', label: 'Tất cả khóa học' },
  { id: 'foundation', label: 'Nền tảng (3.0+)' },
  { id: 'intermediate', label: 'Trung cấp (4.0–5.5+)' },
  { id: 'intensive', label: 'Chuyên sâu (6.5+)' },
];

export function CourseCatalogSection({ showSearchAndTabs = true }) {
  const dispatch = useDispatch();
  const {
    filteredCourses,
    filters,
    compareIds,
    isLoading,
    hasError,
    isEmpty,
    error,
    handleRetry,
    handleLevelChange,
    handleSearchChange,
    handleClassTypeChange,
    handleResetFilters,
    handleToggleCompare,
  } = useCoursesCatalog();

  const [localSearch, setLocalSearch] = useState(filters.searchQuery);
  const debouncedSearch = useDebounce(localSearch, 200);

  useEffect(() => {
    handleSearchChange(debouncedSearch);
  }, [debouncedSearch, handleSearchChange]);

  const handleClearSearch = () => {
    setLocalSearch('');
    handleSearchChange('');
  };

  const handleConsult = (courseId, classType) => {
    dispatch(openRegistrationModal({ courseId, classType }));
  };

  return (
    <section id="courses-catalog" className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="DANH MỤC KHÓA HỌC CHI TIẾT"
          title="Chương trình đào tạo theo từng mục tiêu đầu ra"
          description="Minh bạch số buổi, nội dung từng kỹ năng và học phí cho cả lớp nhóm nhỏ (tối đa 5 học viên) lẫn lớp kèm riêng 1:1, 1:2."
        />

        <div className="mt-10 mb-8 rounded-2xl border border-[#EFE2CE] bg-white p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="inline-flex rounded-xl bg-[#F9F2E7] p-1 border border-[#EFE2CE] self-start">
              <button
                type="button"
                onClick={() => handleClassTypeChange(CLASS_TYPES.GROUP)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  filters.classType === CLASS_TYPES.GROUP
                    ? 'bg-[#9B1D0A] text-white shadow-xs'
                    : 'text-[#4A433E] hover:text-[#1E1B18]'
                }`}
              >
                <Users className="h-4 w-4" />
                Lớp thường (Tối đa 5 HV)
              </button>
              <button
                type="button"
                onClick={() => handleClassTypeChange(CLASS_TYPES.PRIVATE)}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  filters.classType === CLASS_TYPES.PRIVATE
                    ? 'bg-[#9B1D0A] text-white shadow-xs'
                    : 'text-[#4A433E] hover:text-[#1E1B18]'
                }`}
              >
                <UserCheck className="h-4 w-4" />
                Lớp kèm 1:1, 1:2
              </button>
            </div>

            {showSearchAndTabs && (
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#78716C]" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(event) => setLocalSearch(event.target.value)}
                  placeholder="Tìm theo band, kỹ năng, đối tượng..."
                  className="w-full rounded-xl border border-[#E6D5BE] bg-[#FFFBF5] pl-10 pr-9 py-2.5 text-sm text-[#1E1B18] focus:border-[#9B1D0A] focus:bg-white focus:outline-none"
                />
                {localSearch && (
                  <button
                    type="button"
                    onClick={handleClearSearch}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#9B1D0A] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
          </div>

          {showSearchAndTabs && (
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#F4EAE0]">
              {LEVEL_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleLevelChange(tab.id)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    filters.levelGroup === tab.id
                      ? 'bg-[#1E1B18] text-white'
                      : 'bg-[#F9F2E7] text-[#4A433E] hover:bg-[#EFE2CE]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
              <span className="ml-auto text-xs text-[#78716C]">
                Hiển thị <strong>{filteredCourses.length}</strong> khóa học
              </span>
            </div>
          )}
        </div>

        <AsyncStateWrapper
          isLoading={isLoading}
          hasError={hasError}
          isEmpty={isEmpty}
          errorMessage={error}
          emptyTitle="Chưa tìm thấy khóa học khớp bộ lọc"
          emptyDescription="Hãy thử xóa từ khóa tìm kiếm hoặc chọn lại tab Tất cả khóa học."
          emptyActionLabel="Đặt lại bộ lọc"
          onRetry={handleRetry}
          onEmptyAction={() => {
            setLocalSearch('');
            handleResetFilters();
          }}
          skeletonCount={4}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                classType={filters.classType}
                isCompared={compareIds.includes(course.id)}
                onToggleCompare={handleToggleCompare}
                onConsult={handleConsult}
              />
            ))}
          </div>
        </AsyncStateWrapper>
      </div>
    </section>
  );
}
