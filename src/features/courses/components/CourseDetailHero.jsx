import { Link } from 'react-router-dom';
import { Award, ChevronRight, Users, Video } from 'lucide-react';
import { INSTRUCTOR_PROFILE } from '../../../constants/brandConfig';
import { ROUTES } from '../../../constants/routes';
import { Badge } from '../../../components/Badge';

export function CourseDetailHero({ course }) {
  return (
    <section className="roadmap-hero-pattern text-white py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#F9F2E7]/80 mb-5 flex-wrap"
        >
          <Link to={ROUTES.HOME} className="hover:text-white">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to={ROUTES.COURSES} className="hover:text-white">
            Khóa học
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">{course.name}</span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="light">{course.badgeLabel}</Badge>
            <Badge tone="amber">Đầu ra Band {course.outputBand}</Badge>
            <Badge tone="light">{course.highlightTag}</Badge>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Khóa học IELTS {course.name}
          </h1>

          <p className="text-base sm:text-lg text-[#F9F2E7]/90 leading-relaxed">
            {course.subtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#FFF8EC]">
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-amber-300" />
              Giáo viên: <strong>Cô {INSTRUCTOR_PROFILE.FULL_NAME}</strong> (IELTS 7.5)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Video className="h-4 w-4 text-amber-300" />
              Online qua Google Meet
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-amber-300" />
              Tối đa 5 học viên / lớp
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
