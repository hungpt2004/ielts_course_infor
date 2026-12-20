import { ArrowLeft, Compass } from 'lucide-react';
import { ROUTES } from '../constants/routes';
import { Button } from '../components/Button';

export function NotFoundPage() {
  return (
    <section className="py-24 px-4 text-center">
      <div className="mx-auto max-w-lg rounded-3xl border border-[#EFE2CE] bg-white p-10 shadow-sm space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FCE9E5] text-[#9B1D0A]">
          <Compass className="h-7 w-7" />
        </div>
        <div>
          <p className="text-xs font-extrabold uppercase tracking-widest text-[#9B1D0A]">
            Lỗi 404
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#1E1B18]">
            Không tìm thấy trang bạn yêu cầu
          </h1>
          <p className="mt-2 text-sm text-[#4A433E]">
            Đường dẫn có thể đã thay đổi hoặc không tồn tại. Bạn có thể quay về trang chủ hoặc xem danh sách 4 khóa học IELTS 6.5+.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button variant="primary" to={ROUTES.HOME}>
            <ArrowLeft className="h-4 w-4" />
            Về trang chủ
          </Button>
          <Button variant="outline" to={ROUTES.COURSES}>
            Xem khóa học
          </Button>
        </div>
      </div>
    </section>
  );
}
