export const BRAND_CONFIG = Object.freeze({
  NAME: 'IELTS DIEM QUYNH',
  TAGLINE: 'Lộ trình IELTS 6.5+ bài bản · Lớp nhóm nhỏ tối đa 5 học viên',
  FANPAGE_URL:
    import.meta.env.VITE_FANPAGE_URL ||
    'https://www.facebook.com/profile.php?id=61577778647681',
  REGISTRATION_FORM_URL: import.meta.env.VITE_REGISTRATION_FORM_URL || '',
  USE_REMOTE_API: import.meta.env.VITE_USE_REMOTE_API === 'true',
  TUITION_DISCOUNT_AMOUNT: 200000,
  MAX_COMPARE_COURSES: 4,
});

export const CLASS_TYPES = Object.freeze({
  GROUP: 'group',
  PRIVATE: 'private',
});

export const DISCOUNT_TYPES = Object.freeze({
  NONE: 'none',
  FULL_PAYMENT: 'full_payment',
  REFERRAL: 'referral',
});

export const LEARNING_FORMAT = Object.freeze([
  {
    id: 'format-online',
    label: 'Hình thức học',
    value: 'Online (Qua Google Meet)',
    description:
      'Tương tác trực tiếp 2 chiều cùng giáo viên trong suốt buổi học, luyện phản xạ và sửa lỗi ngay tại lớp.',
    iconName: 'video',
  },
  {
    id: 'format-homework',
    label: 'Giao & chấm BTVN',
    value: 'Google Classroom',
    description:
      'Được hướng dẫn chi tiết cách làm & nộp bài tập trên nền tảng ngay trong buổi đầu tiên. Chấm chữa sát sao trong vòng 4 ngày đổ lại.',
    iconName: 'clipboard',
  },
  {
    id: 'format-size',
    label: 'Số lượng học viên',
    value: 'Tối đa 5 học viên / lớp',
    description:
      'Sĩ số tinh gọn đảm bảo giáo viên theo sát tiến độ từng bạn, có tùy chọn lớp kèm riêng 1:1 hoặc 1:2.',
    iconName: 'users',
  },
]);

export const INSTRUCTOR_PROFILE = Object.freeze({
  FULL_NAME: 'Võ Diễm Quỳnh',
  ROLE: 'Giáo viên đứng lớp & Biên soạn học liệu độc quyền',
  OVERALL_SCORE: '7.5',
  HIGHLIGHT_SCORES: [
    { id: 'score-overall', skill: 'Overall', band: '7.5' },
    { id: 'score-listening', skill: 'Listening', band: '8.5' },
    { id: 'score-writing', skill: 'Writing', band: '7.0' },
  ],
  CREDENTIALS: [
    {
      id: 'cred-university',
      title: 'Tốt nghiệp ĐH Ngoại ngữ xếp loại Xuất sắc',
      detail: 'Nền tảng ngôn ngữ học bài bản và chuyên sâu về phương pháp giảng dạy tiếng Anh học thuật.',
    },
    {
      id: 'cred-ielts',
      title: 'IELTS 7.5 (8.5 Listening & 7.0 Writing)',
      detail: 'Thế mạnh nổi bật ở kỹ năng Nghe chuyên sâu và tư duy lập luận chặt chẽ trong IELTS Writing.',
    },
    {
      id: 'cred-pedagogy',
      title: 'Đạt Chứng chỉ Nghiệp vụ sư phạm Giỏi',
      detail: 'Truyền đạt dễ hiểu, bám sát năng lực từng học viên và xây dựng kỷ luật học tập hiệu quả.',
    },
  ],
  TEACHING_PILLARS: [
    {
      id: 'pillar-materials',
      title: 'Giáo trình biên soạn riêng',
      description: 'Toàn bộ tài liệu do IELTS Diem Quynh biên soạn và tổng hợp chuyên biệt cho từng cấp độ.',
    },
    {
      id: 'pillar-marking',
      title: 'Chấm chữa chi tiết trong ≤ 4 ngày',
      description: 'Bài tập có deadline sau mỗi buổi trên Google Classroom, được kiểm tra liên tục và nhận xét cụ thể.',
    },
    {
      id: 'pillar-tutoring',
      title: 'Tutor Speaking 1-1 & Hỗ trợ trước thi',
      description: 'Tích hợp 5 buổi Tutor Speaking 1-1 ở chặng Intermediate 2 & Intensive, hỗ trợ chấm thêm 10 bài Writing trước khi thi.',
    },
  ],
});

export const ENROLLMENT_STEPS = Object.freeze([
  {
    id: 'step-1',
    stepNumber: '01',
    title: 'Chọn khóa học & Kiểm tra đầu vào',
    description:
      'Tham khảo 4 chặng lộ trình từ Beginner (3.0+) đến Intensive (6.5+) hoặc dùng công cụ định vị trình độ để xác định lớp phù hợp.',
  },
  {
    id: 'step-2',
    stepNumber: '02',
    title: 'Đăng ký qua Fanpage hoặc Form',
    description:
      'Liên hệ trực tiếp Fanpage IELTS Diem Quynh hoặc điền phiếu đăng ký tư vấn để nhận lịch kiểm tra xếp lớp và lịch khai giảng gần nhất.',
  },
  {
    id: 'step-3',
    stepNumber: '03',
    title: 'Hoàn tất học phí & Nhận ưu đãi',
    description:
      'Chọn nộp học phí 2 đợt linh hoạt hoặc nộp trọn khóa 1 đợt để được giảm ngay 200.000 VNĐ, chụp bill xác nhận chuyển khoản.',
  },
  {
    id: 'step-4',
    stepNumber: '04',
    title: 'Vào lớp Google Meet & Classroom',
    description:
      'Nhận bộ tài liệu biên soạn riêng và được hướng dẫn chi tiết cách học, làm & nộp BTVN trên Google Classroom ngay buổi đầu tiên.',
  },
]);
