export const POLICIES_DATA = [
  {
    id: 'policy-deferral',
    category: 'policy',
    tag: 'Chính sách khóa học',
    title: 'Đối với việc: Bảo lưu / Học lại',
    severity: 'warning',
    summary: 'Hiện tại IELTS DIEM QUYNH chưa triển khai chính sách bảo lưu hoặc hoàn phí các buổi chưa tham gia.',
    paragraphs: [
      'Hiện tại, IELTS DIEM QUYNH chưa triển khai chính sách bảo lưu khóa học.',
      'Sau khi học viên hoàn tất đăng ký và lớp học đã bắt đầu, trong trường hợp phát sinh các vấn đề cá nhân khiến học viên không thể tiếp tục tham gia khóa học, trung tâm không áp dụng hoàn phí đối với các buổi học học viên chưa tham gia và không hỗ trợ bảo lưu số buổi học còn lại sang thời gian sau đó.',
      'Vì vậy, IELTS DIEM QUYNH mong muốn học viên chủ động kiểm tra và sắp xếp lịch học phù hợp trước khi đăng ký khóa học để đảm bảo có thể tham gia đầy đủ và duy trì tiến độ học tập.',
    ],
  },
  {
    id: 'policy-transfer',
    category: 'policy',
    tag: 'Chính sách hỗ trợ',
    title: 'Đối với việc: Hỗ trợ chuyển lớp',
    severity: 'info',
    summary: 'Có thể xem xét hỗ trợ chuyển sang lớp khác tùy tình hình thực tế khi học viên trao đổi sớm.',
    paragraphs: [
      'Đối với trường hợp học viên phát sinh vấn đề về lịch học và không thể tiếp tục tham gia lớp đã đăng ký, bộ phận hỗ trợ học viên bên IELTS DIEM QUYNH có thể xem xét hỗ trợ chuyển sang lớp khác tùy theo tình hình thực tế và điều kiện lớp học tại thời điểm yêu cầu.',
      'Học viên vui lòng chủ động trao đổi với giáo viên trong thời gian sớm nhất để được tư vấn và hỗ trợ phương án phù hợp.',
    ],
  },
  {
    id: 'rule-homework',
    category: 'rule',
    orderNumber: '01',
    tag: 'Quy định lớp học',
    title: 'Bài tập – Cam kết hoàn thành bài tập',
    severity: 'strict',
    conditions: [
      { id: 'hw-1', text: 'Học viên không nộp bài từ 3 buổi liên tiếp (không phép) trong toàn bộ khóa học.' },
      { id: 'hw-2', text: 'Học viên không nộp bài từ 4 buổi liên tiếp (có phép) trong toàn bộ khóa học.' },
      { id: 'hw-3', text: 'Học viên nộp bài trễ 4 buổi liên tiếp (không phép) trong toàn bộ khóa học.' },
      { id: 'hw-4', text: 'Học viên nộp bài trễ 5 buổi liên tiếp (có phép) trong toàn bộ khóa học.' },
    ],
    consequence:
      'Trong các trường hợp trên, học viên không được đảm bảo đầu ra, không được hoàn học phí và không được hỗ trợ học lại.',
  },
  {
    id: 'rule-attendance',
    category: 'rule',
    orderNumber: '02',
    tag: 'Quy định lớp học',
    title: 'Chuyên cần – Cam kết chuyên cần',
    severity: 'strict',
    conditions: [
      { id: 'att-1', text: 'Học viên vắng không phép 3 buổi trong toàn bộ khóa học.' },
      { id: 'att-2', text: 'Học viên vắng có phép từ 4 buổi trở lên trong toàn bộ khóa học.' },
    ],
    consequence:
      'Trong các trường hợp trên, học viên không được đảm bảo đầu ra, không được hoàn học phí và không được hỗ trợ học lại.',
  },
  {
    id: 'rule-attitude',
    category: 'rule',
    orderNumber: '03',
    tag: 'Quy định lớp học',
    title: 'Thái độ – Cam kết thái độ hợp tác & học tập nghiêm túc',
    severity: 'strict',
    conditions: [
      {
        id: 'attitude-1',
        text: 'Học viên có thái độ học tập đối phó, thiếu nghiêm túc hoặc không hợp tác với giáo viên.',
      },
    ],
    consequence:
      'Sau lần đầu tiên được nhắc nhở, nếu học viên tiếp tục vi phạm, giáo viên có quyền buộc học viên thôi học và không hoàn học phí.',
  },
];

export const TUITION_INFO_DATA = {
  installmentTitle: 'Thời hạn nộp học phí: Chia làm 2 đợt nộp',
  installments: [
    {
      id: 'inst-1',
      phase: 'Đợt 1',
      timing: 'Trong tuần đầu của khóa',
      description: 'Hoàn tất đợt 1 để xác nhận giữ chỗ chính thức và tham gia đầy đủ tài liệu trên Google Classroom.',
    },
    {
      id: 'inst-2',
      phase: 'Đợt 2',
      timing: 'Trong tuần đầu tháng thứ 2 của khóa',
      description: 'Nộp phần học phí còn lại để duy trì xuyên suốt chặng học và các buổi Test / Tutor 1-1.',
    },
  ],
  discountTitle: 'Ưu đãi học phí: Giảm 200.000 VNĐ toàn khóa',
  discountNote: 'Không áp dụng đồng thời cả 2 trường hợp bên dưới.',
  discountAmount: 200000,
  discountCases: [
    {
      id: 'disc-1',
      code: 'full_payment',
      caseLabel: 'Trường hợp 1',
      title: 'Nộp học phí cả khóa trong 1 đợt',
      description: 'Đóng trọn gói 100% học phí ngay trong đợt 1 để nhận ưu đãi giảm trực tiếp 200.000 VNĐ.',
    },
    {
      id: 'disc-2',
      code: 'referral',
      caseLabel: 'Trường hợp 2',
      title: 'Giới thiệu học viên mới vào học',
      description: 'Áp dụng khi học viên mới được giới thiệu hoàn thành pass test đầu khóa & quyết định đăng ký học.',
    },
  ],
  paymentMethodTitle: 'Cách thức nộp học phí',
  paymentMethodDescription:
    'Chuyển khoản qua số tài khoản ngân hàng do IELTS DIEM QUYNH cung cấp chính thức khi xếp lớp. Vui lòng chụp lại biên lai (bill) sau khi chuyển khoản thành công và gửi về Fanpage để xác nhận.',
  paymentNotice:
    'Để đảm bảo an toàn giao dịch, thông tin số tài khoản (STK) chính thức được gửi trực tiếp qua Fanpage IELTS DIEM QUYNH khi hoàn tất xác nhận xếp lớp.',
};
