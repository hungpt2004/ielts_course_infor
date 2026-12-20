import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ExternalLink, GraduationCap, Menu, Sparkles, X } from 'lucide-react';
import { BRAND_CONFIG } from '../constants/brandConfig';
import { ROUTES } from '../constants/routes';
import { openRegistrationModal } from '../features/registration/registrationSlice';
import { Button } from './Button';

const NAV_ITEMS = [
  { id: 'nav-home', label: 'Trang chủ', to: ROUTES.HOME, isEnd: true },
  { id: 'nav-courses', label: 'Khóa học', to: ROUTES.COURSES, isEnd: false },
  { id: 'nav-roadmap', label: 'Lộ trình 6.5+', to: ROUTES.ROADMAP, isEnd: false },
  { id: 'nav-policies', label: 'Học phí & Chính sách', to: ROUTES.POLICIES, isEnd: false },
];

export function Navbar() {
  const dispatch = useDispatch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleOpenRegistration = () => {
    setIsMobileMenuOpen(false);
    dispatch(openRegistrationModal());
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#EFE2CE] bg-[#FFFBF5]/95 backdrop-blur-md">
      <div className="bg-[#9B1D0A] text-[#FFFBF5] text-xs py-2 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center sm:justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
            Ưu đãi giảm ngay 200.000 VNĐ khi đóng trọn khóa 1 đợt hoặc giới thiệu học viên mới
          </span>
          <span className="hidden md:inline text-[#F9F2E7]/85">
            Online qua Google Meet · Tối đa 5 học viên / lớp
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
          <Link
            to={ROUTES.HOME}
            onClick={handleCloseMobileMenu}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9B1D0A] text-white shadow-sm group-hover:bg-[#7D1607] transition-colors">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <p className="text-sm sm:text-base font-extrabold tracking-tight text-[#1E1B18]">
                {BRAND_CONFIG.NAME}
              </p>
              <p className="text-[11px] font-medium text-[#78716C]">
                Lộ trình IELTS 6.5+
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                to={item.to}
                end={item.isEnd}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#FCE9E5] text-[#9B1D0A]'
                      : 'text-[#4A433E] hover:bg-[#F9F2E7] hover:text-[#1E1B18]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <Button variant="outline" size="sm" href={BRAND_CONFIG.FANPAGE_URL}>
              Fanpage
              <ExternalLink className="h-3.5 w-3.5" />
            </Button>
            <Button variant="primary" size="sm" onClick={handleOpenRegistration}>
              Đăng ký tư vấn
            </Button>
          </div>

          <button
            type="button"
            onClick={handleToggleMobileMenu}
            aria-label={isMobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-[#EFE2CE] bg-white text-[#1E1B18] cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-[#EFE2CE] bg-white px-4 py-4 space-y-2 shadow-lg">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.id}
              to={item.to}
              end={item.isEnd}
              onClick={handleCloseMobileMenu}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive
                    ? 'bg-[#FCE9E5] text-[#9B1D0A]'
                    : 'text-[#4A433E] hover:bg-[#F9F2E7]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-[#F4EAE0] flex flex-col gap-2">
            <Button variant="outline" isFullWidth href={BRAND_CONFIG.FANPAGE_URL}>
              Liên hệ qua Fanpage Facebook
              <ExternalLink className="h-4 w-4" />
            </Button>
            <Button variant="primary" isFullWidth onClick={handleOpenRegistration}>
              Đăng ký tư vấn & Ước tính học phí
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
