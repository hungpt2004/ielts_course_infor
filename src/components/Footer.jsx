import { Link } from 'react-router-dom';
import { ExternalLink, GraduationCap, MailCheck, Users, Video } from 'lucide-react';
import { BRAND_CONFIG, INSTRUCTOR_PROFILE } from '../constants/brandConfig';
import { getCourseDetailRoute, ROUTES } from '../constants/routes';

const QUICK_COURSE_LINKS = [
  { id: 'ft-c1', label: 'Khóa 1 · Beginner (3.0+)', slug: 'beginner' },
  { id: 'ft-c2', label: 'Khóa 2 · Intermediate 1 (4.0–4.5+)', slug: 'intermediate-1' },
  { id: 'ft-c3', label: 'Khóa 3 · Intermediate 2 (5.0–5.5+)', slug: 'intermediate-2' },
  { id: 'ft-c4', label: 'Khóa 4 · Intensive (6.5+)', slug: 'intensive' },
];

const QUICK_NAV_LINKS = [
  { id: 'ft-n1', label: 'Trang chủ', to: ROUTES.HOME },
  { id: 'ft-n2', label: 'Danh mục khóa học', to: ROUTES.COURSES },
  { id: 'ft-n3', label: 'Lộ trình IELTS 6.5+', to: ROUTES.ROADMAP },
  { id: 'ft-n4', label: 'Học phí, Ưu đãi & Quy định', to: ROUTES.POLICIES },
];

export function Footer() {
  return (
    <footer className="bg-[#1E1B18] text-[#F9F2E7] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9B1D0A] text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-extrabold tracking-tight text-white">
                  {BRAND_CONFIG.NAME}
                </p>
                <p className="text-xs text-[#D6C7B5]">Giáo viên: {INSTRUCTOR_PROFILE.FULL_NAME}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#D6C7B5]">
              Hệ thống khóa học IELTS tinh gọn, lộ trình bài bản từ nền tảng 3.0+ đến chuyên sâu 6.5+, giảng dạy trực tiếp tương tác cao cùng giáo trình biên soạn độc quyền.
            </p>
            <div className="flex flex-col gap-2 text-xs text-[#E7D8C7]">
              <span className="inline-flex items-center gap-2">
                <Video className="h-4 w-4 text-amber-400 shrink-0" />
                Học trực tiếp Online qua Google Meet
              </span>
              <span className="inline-flex items-center gap-2">
                <MailCheck className="h-4 w-4 text-amber-400 shrink-0" />
                Giao & chấm BTVN trên Google Classroom
              </span>
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-amber-400 shrink-0" />
                Sĩ số giới hạn tối đa 5 học viên / lớp
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Các khóa học
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_COURSE_LINKS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={getCourseDetailRoute(item.slug)}
                    className="text-[#D6C7B5] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300 mb-4">
              Thông tin tham khảo
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.to}
                    className="text-[#D6C7B5] hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-amber-300">
              Liên hệ & Đăng ký
            </h3>
            <p className="text-sm text-[#D6C7B5] leading-relaxed">
              Nhắn tin trực tiếp qua Fanpage chính thức để nhận lịch test đầu vào miễn phí, xem điểm & feedback gốc và nhận thông tin chuyển khoản xếp lớp.
            </p>
            <a
              href={BRAND_CONFIG.FANPAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#9B1D0A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#B62812] transition-colors"
            >
              Facebook IELTS Diem Quynh
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A89B8C]">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.NAME}. Trang thông tin tham khảo khóa học.</p>
          <p>Không yêu cầu đăng nhập · Minh bạch học phí & lộ trình 4 chặng</p>
        </div>
      </div>
    </footer>
  );
}
