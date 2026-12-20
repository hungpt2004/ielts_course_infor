import { ArrowRight, Scale, X } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearCompareCourses,
  selectComparedCourses,
  toggleCompareCourse,
} from '../coursesSlice';
import { ROUTES } from '../../../constants/routes';
import { Button } from '../../../components/Button';

export function CompareBar() {
  const dispatch = useDispatch();
  const comparedCourses = useSelector(selectComparedCourses);

  if (comparedCourses.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-30 pointer-events-none flex justify-center">
      <div className="pointer-events-auto w-full max-w-4xl rounded-2xl border border-[#9B1D0A]/25 bg-[#1E1B18]/95 text-white shadow-2xl backdrop-blur-md px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 mr-1">
            <Scale className="h-4 w-4" />
            So sánh ({comparedCourses.length}):
          </span>
          {comparedCourses.map((course) => (
            <span
              key={course.id}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold"
            >
              {course.name} ({course.outputBand})
              <button
                type="button"
                onClick={() => dispatch(toggleCompareCourse(course.id))}
                aria-label={`Bỏ chọn so sánh khóa ${course.name}`}
                className="text-white/70 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={() => dispatch(clearCompareCourses())}
            className="text-xs font-semibold text-[#D6C7B5] hover:text-white px-2 py-1 cursor-pointer"
          >
            Xóa hết
          </button>
          <Button
            variant="amber"
            size="sm"
            to={`${ROUTES.COURSES}#compare-matrix`}
          >
            Xem bảng so sánh
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
