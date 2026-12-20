/**
 * @typedef {Object} SkillModule
 * @property {string} id
 * @property {string} skill
 * @property {string} subtitle
 * @property {string[]} items
 */

/**
 * @typedef {Object} CourseItem
 * @property {string} id
 * @property {string} slug
 * @property {number} order
 * @property {string} badgeLabel
 * @property {string} name
 * @property {string} subtitle
 * @property {string} levelGroup
 * @property {string} entryLevelShort
 * @property {string} outputBand
 * @property {string} totalSessions
 * @property {string} scheduleFrequency
 * @property {string} sessionDuration
 * @property {string} bonusTests
 * @property {number} tutorSessions
 * @property {string} writingSupportSummary
 * @property {number} groupPrice
 * @property {number} privatePrice
 * @property {boolean} isPopular
 * @property {string} highlightTag
 * @property {string[]} roadmapSummaryBullets
 * @property {string[]} targetOverview
 * @property {{ id: string, label: string, description: string }[]} targetSkillDetails
 * @property {string[]} learningOutcomes
 * @property {SkillModule[]} curriculum
 * @property {string} homeworkNote
 * @property {string} extraExamNote
 * @property {string} materialNote
 */

/** @type {CourseItem[]} */
export const COURSES_DATA = [
  {
    id: 'course-beginner',
    slug: 'beginner',
    order: 1,
    badgeLabel: 'KHÓA 1',
    name: 'BEGINNER',
    subtitle: 'Xây nền tảng Pre-IELTS vững chắc từ con số 0',
    levelGroup: 'foundation',
    entryLevelShort: 'Mất gốc / Lớp 8, 9',
    outputBand: '3.0+',
    totalSessions: '40 buổi học',
    scheduleFrequency: '2 buổi / tuần',
    sessionDuration: '1h30p – 2h / buổi',
    bonusTests: '1 Buổi Test Giữa khóa & 1 Buổi Test Đầu ra',
    tutorSessions: 0,
    writingSupportSummary: 'Luyện viết câu đơn, dịch câu ngắn Việt – Anh chuẩn ngữ pháp',
    groupPrice: 6200000,
    privatePrice: 7250000,
    isPopular: false,
    highlightTag: 'Khởi đầu vững chắc',
    roadmapSummaryBullets: [
      'Chưa có kiến thức nền tảng vững / mất gốc',
      'Chưa có khả năng nghe – đọc hiểu, kỹ năng nói – viết chưa luyện tập nhiều',
      'Các bạn học sinh lớp 8, 9 muốn học cơ bản kiến thức nền của IELTS',
    ],
    roadmapSkillTags: ['10 Unit Vocab + App', '8 thì & Ngữ pháp nền', 'Phát âm IPA + Part 1', 'Nghe chép chính tả'],
    targetOverview: [
      'Chưa có kiến thức nền tảng vững, mất gốc hoặc đã từng học nhưng quên nhiều kiến thức căn bản.',
      'Chưa có khả năng nghe – đọc hiểu, kỹ năng nói – viết chưa được luyện tập nhiều.',
      'Các bạn học sinh lớp 8, lớp 9 muốn xây dựng kiến thức nền tảng bài bản trước khi bước vào luyện thi IELTS.',
    ],
    targetSkillDetails: [
      {
        id: 'beg-skill-1',
        label: 'Kiến thức nền',
        description: 'Cần hệ thống lại từ đầu bảng phiên âm IPA, 8 thì cơ bản và cấu trúc câu tiếng Anh.',
      },
      {
        id: 'beg-skill-2',
        label: '4 kỹ năng',
        description: 'Làm quen nhẹ nhàng với từng dạng câu hỏi IELTS cơ bản bằng tài liệu biên soạn tinh gọn.',
      },
    ],
    learningOutcomes: [
      'Nắm chắc từ vựng nền tảng trong 10 Unit chủ đề quen thuộc cùng từ vựng bổ trợ qua App.',
      'Sử dụng thành thạo 8 thì cơ bản, các loại từ, câu bị động, mệnh đề quan hệ, câu điều kiện và so sánh.',
      'Phát âm chuẩn theo bảng IPA, biết nhấn âm, ngữ điệu và trả lời các câu cơ bản IELTS Speaking Part 1.',
      'Nghe được thông tin cơ bản (đánh vần tên, số), làm quen dạng Điền từ & TRUE/FALSE/NOT GIVEN trong Reading.',
      'Viết được câu đơn chính xác và dịch câu ngắn từ tiếng Việt sang tiếng Anh tự nhiên.',
    ],
    curriculum: [
      {
        id: 'beg-vocab',
        skill: 'Vocabulary',
        subtitle: '10 Unit chủ đề quen thuộc + App học từ vựng',
        items: [
          'Học từ vựng trong 10 Unit chia theo chủ đề quen thuộc & các từ vựng bổ trợ thêm trong mỗi chủ đề.',
          'Học từ vựng trực quan qua App và kiểm tra online dưới dạng Tự luận & Trắc nghiệm (Google Form).',
        ],
      },
      {
        id: 'beg-grammar',
        skill: 'Grammar',
        subtitle: 'Hệ thống ngữ pháp cốt lõi cho bài thi IELTS',
        items: [
          'Học các điểm ngữ pháp quan trọng trong bài thi IELTS gồm: 8 thì cơ bản, các loại từ.',
          'Thành thạo các cấu trúc nền tảng: câu bị động, mệnh đề quan hệ, câu điều kiện, so sánh.',
        ],
      },
      {
        id: 'beg-speaking',
        skill: 'Speaking',
        subtitle: 'Chuẩn hóa phát âm IPA & Speaking Part 1 cơ bản',
        items: [
          'Luyện phát âm chuẩn theo bảng phiên âm quốc tế IPA, luyện nhấn âm và ngữ điệu tự nhiên.',
          'Luyện nói và phản xạ các câu cơ bản trong IELTS Speaking Part 1.',
        ],
      },
      {
        id: 'beg-listening',
        skill: 'Listening',
        subtitle: 'Nghe thông tin cơ bản & chép chính tả điền từ',
        items: [
          'Nghe thông tin cơ bản: đánh vần tên, số… và luyện nghe – chép chính tả điền từ.',
          'Luyện nghe kết hợp thường xuyên qua Website chép chính tả.',
        ],
      },
      {
        id: 'beg-reading',
        skill: 'Reading',
        subtitle: 'Làm quen dạng cơ bản với bài đọc biên soạn riêng',
        items: [
          'Làm quen với các dạng bài cơ bản IELTS (Điền từ, TRUE/FALSE/NOT GIVEN) qua các bài đọc ngắn biên soạn riêng.',
          'Học kỹ năng dịch đoạn ngắn & tóm tắt ý chính của đoạn văn.',
        ],
      },
      {
        id: 'beg-writing',
        skill: 'Writing',
        subtitle: 'Nền tảng cấu trúc câu đơn chuẩn xác',
        items: [
          'Luyện tập viết câu đơn đúng ngữ pháp, hạn chế lỗi diễn đạt căn bản.',
          'Thực hành dịch câu ngắn từ tiếng Việt sang tiếng Anh theo chủ đề.',
        ],
      },
    ],
    homeworkNote:
      'Học viên làm bài tập có deadline sau mỗi buổi học và nộp trên hệ thống lớp Google Classroom (được check liên tục & chấm chữa sau deadline trong vòng 4 ngày đổ lại).',
    extraExamNote: 'Bao gồm 1 Buổi Test Giữa khóa & 1 Buổi Test Đầu ra đánh giá tiến độ.',
    materialNote: 'Tài liệu do IELTS Diem Quynh biên soạn và tổng hợp riêng phù hợp level.',
  },
  {
    id: 'course-intermediate-1',
    slug: 'intermediate-1',
    order: 2,
    badgeLabel: 'KHÓA 2',
    name: 'INTERMEDIATE 1',
    subtitle: 'Làm quen cấu trúc IELTS 4 kỹ năng & bứt phá lên Band 4.0–4.5+',
    levelGroup: 'intermediate',
    entryLevelShort: 'Nền cơ bản / 3.0+',
    outputBand: '4.0 – 4.5+',
    totalSessions: '40 buổi học',
    scheduleFrequency: '2 buổi / tuần',
    sessionDuration: '1h30p – 2h / buổi',
    bonusTests: '1 Buổi Test Giữa khóa & 1 Buổi Test Đầu ra',
    tutorSessions: 0,
    writingSupportSummary: 'Làm quen các dạng Task 1 & luyện viết đoạn Body Paragraph Task 2 (Cause/Solution)',
    groupPrice: 6550000,
    privatePrice: 7650000,
    isPopular: false,
    highlightTag: 'Làm quen 4 kỹ năng',
    roadmapSummaryBullets: [
      'Có nền tiếng Anh cơ bản nhưng chưa tiếp xúc nhiều với cấu trúc bài thi IELTS',
      'Vốn từ vựng còn rất hạn chế, xoay quanh các chủ đề quen thuộc',
      'Thường mắc lỗi trong việc sử dụng các thì, thành lập câu còn vụng về',
    ],
    roadmapSkillTags: ['6 Unit Vocab học thuật', 'Listening Maps / MCQs', 'Reading Passage 1 & 2', 'Writing Task 1 & đoạn Task 2'],
    targetOverview: [
      'Có nền tiếng Anh cơ bản nhưng chưa tiếp xúc nhiều với cấu trúc bài thi IELTS 4 kỹ năng.',
      'Vốn từ vựng còn hạn chế, chủ yếu xoay quanh chủ đề quen thuộc, gặp khó khi dùng từ học thuật (academic).',
      'Thường mắc lỗi khi dùng thì, thành lập câu còn vụng về, thiếu tự tin vận dụng ngữ pháp linh hoạt khi nói và viết.',
    ],
    targetSkillDetails: [
      {
        id: 'int1-listening',
        label: 'Listening',
        description: 'Chỉ nghe hiểu được một số từ quen thuộc, khó hiểu câu dài hoặc tốc độ nói nhanh.',
      },
      {
        id: 'int1-reading',
        label: 'Reading',
        description: 'Đọc hiểu câu ngắn, nhưng còn khó hiểu đoạn văn dài hoặc nhiều từ mới.',
      },
      {
        id: 'int1-writing',
        label: 'Writing',
        description: 'Viết câu đơn giản, còn nhiều lỗi ngữ pháp, khó diễn đạt ý rõ ràng.',
      },
      {
        id: 'int1-speaking',
        label: 'Speaking',
        description:
          'Nói chậm, chỉ hình thành được câu ngắn, nhiều lỗi, nói được chủ đề giới thiệu bản thân, gia đình, sở thích.',
      },
    ],
    learningOutcomes: [
      'Mở rộng vốn từ vựng học thuật qua 6 Unit chủ đề lớn kết hợp ôn luyện App trực quan & Google Form.',
      'Củng cố và áp dụng linh hoạt các cấu trúc ngữ pháp nâng cao (câu bị động, mệnh đề quan hệ…).',
      'Nắm phương pháp làm các dạng IELTS Listening (Gap-filling, Maps, MCQs…) và Reading Passage 1 & 2.',
      'Biết cách triển khai trả lời Speaking Part 1 bài bản theo từng Unit sau khi ôn chuẩn lại bảng IPA.',
      'Làm quen tất cả các dạng Writing Task 1 và biết lên ý tưởng, viết đoạn Task 2 dạng Cause/Solution.',
    ],
    curriculum: [
      {
        id: 'int1-vocab',
        skill: 'Vocabulary',
        subtitle: '6 Unit chủ đề lớn + Kiểm tra App & Google Form',
        items: [
          'Học từ vựng trong 6 Unit chia theo các chủ đề lớn & các từ vựng bổ trợ thêm trong mỗi chủ đề.',
          'Học từ vựng qua App & kiểm tra online dưới dạng Tự luận & Trắc nghiệm (Google Form).',
        ],
      },
      {
        id: 'int1-grammar',
        skill: 'Grammar',
        subtitle: 'Ôn tập chuyên sâu ngữ pháp nâng cao',
        items: [
          'Ôn tập lại và thực hành vận dụng các cấu trúc ngữ pháp nâng cao: câu bị động, mệnh đề quan hệ…',
        ],
      },
      {
        id: 'int1-speaking',
        skill: 'Speaking',
        subtitle: 'Ôn IPA & Triển khai topic Part 1 theo Unit',
        items: [
          'Ôn lại bảng phát âm IPA để cải thiện độ rõ ràng và tự nhiên khi nói.',
          'Học cách triển khai các dạng câu hỏi, luyện trả lời các topic Part 1 biên soạn theo từng Unit cụ thể.',
        ],
      },
      {
        id: 'int1-listening',
        skill: 'Listening',
        subtitle: 'Phương pháp nghe Gap-filling, Maps, MCQs',
        items: [
          'Học phương pháp luyện nghe các dạng IELTS Listening: Gap-filling, Maps, MCQs…',
          'Kết hợp luyện nghe – chép chính tả hàng tuần để tăng độ nhạy âm.',
          'Ôn tập từ vựng qua App học từ vựng trực quan.',
        ],
      },
      {
        id: 'int1-reading',
        skill: 'Reading',
        subtitle: 'Làm quen Passage 1 & 2 biên soạn tinh gọn',
        items: [
          'Làm quen với các dạng đề trong IELTS Reading Passage 1 & 2.',
          'Thực hành luyện đọc những đoạn văn được biên soạn tinh gọn phù hợp với level 4.0–4.5+.',
        ],
      },
      {
        id: 'int1-writing',
        skill: 'Writing',
        subtitle: 'Task 1 cơ bản & Body Paragraph Task 2',
        items: [
          'Làm quen các dạng IELTS Writing Task 1 & luyện tập các bài tập liên quan.',
          'Học cách lên ý tưởng cho từng Body Paragraph của Task 2, luyện viết đoạn Task 2 – Dạng Cause/Solution.',
        ],
      },
    ],
    homeworkNote:
      'Học viên làm bài tập có deadline sau mỗi buổi học và nộp trên hệ thống lớp Google Classroom (được check liên tục & chấm chữa sau deadline trong vòng 4 ngày đổ lại).',
    extraExamNote: 'Bao gồm 1 Buổi Test Giữa khóa & 1 Buổi Test Đầu ra.',
    materialNote: 'Tài liệu do IELTS Diem Quynh biên soạn và tổng hợp riêng phù hợp level.',
  },
  {
    id: 'course-intermediate-2',
    slug: 'intermediate-2',
    order: 3,
    badgeLabel: 'KHÓA 3',
    name: 'INTERMEDIATE 2',
    subtitle: 'Tăng tốc giải đề IELTS thật & Tutor Speaking 1-1 lên 5.0–5.5+',
    levelGroup: 'intermediate',
    entryLevelShort: 'Overall 4.0–4.5+ / Điểm lớp 8+',
    outputBand: '5.0 – 5.5+',
    totalSessions: '41 buổi học',
    scheduleFrequency: '2 buổi / tuần',
    sessionDuration: '1h30p – 2h / buổi',
    bonusTests: '5 lần Tutor Speaking 1-1 + 1 Test Giữa khóa & 1 Test Đầu ra',
    tutorSessions: 5,
    writingSupportSummary: 'Chấm 20–25 bài Task 2 trong khóa + tặng thêm 10 bài chấm chữa trước khi thi',
    groupPrice: 7200000,
    privatePrice: 8250000,
    isPopular: true,
    highlightTag: 'Được chọn nhiều nhất',
    roadmapSummaryBullets: [
      'Từng học qua IELTS hoặc đã làm bài TEST đạt Overall 4.0–4.5+ hoặc có năng lực tương đương với các bài thi đánh giá năng lực khác',
      'Các bạn có nền tiếng Anh tốt, điểm thi trên lớp thường xuyên dao động 8+ điểm',
    ],
    roadmapSkillTags: ['5 buổi Tutor Speaking 1-1', 'Full 20 câu Listening S1+2', 'Full 26 câu Reading P1+2', 'Chấm 20–25 bài + 10 bài Task 2'],
    targetOverview: [
      'Từng học qua IELTS hoặc đã làm bài TEST đạt Overall 4.0–4.5+ hoặc có năng lực tương đương với các bài thi đánh giá năng lực khác.',
      'Các bạn học sinh, sinh viên có nền tiếng Anh tốt, điểm thi trên lớp thường xuyên dao động từ 8+ điểm trở lên.',
    ],
    targetSkillDetails: [
      {
        id: 'int2-listening',
        label: 'Listening',
        description: 'Nghe hiểu được câu đơn giản và ý chính, nhưng vẫn gặp khó khi người nói nói nhanh hoặc dùng từ khó.',
      },
      {
        id: 'int2-reading',
        label: 'Reading',
        description: 'Hiểu được văn bản quen thuộc, có thể đoán nghĩa từ mới nhưng vẫn gặp khó với từ vựng học thuật.',
      },
      {
        id: 'int2-writing',
        label: 'Writing',
        description: 'Viết được đoạn ngắn có ý rõ hơn, câu vẫn đơn giản nhưng ít lỗi hơn so với Band 3.0 → 3.5.',
      },
      {
        id: 'int2-speaking',
        label: 'Speaking',
        description: 'Nói có thể trôi chảy hơn với câu đơn giản, còn lỗi nhưng đã dễ hiểu hơn.',
      },
    ],
    learningOutcomes: [
      'Phản xạ tự tin IELTS Speaking Part 1 & 2 qua phương pháp Expand Idea, Mock Test Forecast và 5 buổi Tutor 1-1.',
      'Giải trọn vẹn Full đề thi thật 20 câu Listening Section 1 & 2 kết hợp bổ trợ chép chính tả, nắm ý chính đoạn dài.',
      'Giải trọn vẹn Full đề thi thật 26 câu Reading Passage 1 & 2 kết hợp kỹ năng dịch câu và tóm tắt đoạn.',
      'Chinh phục toàn bộ các dạng bài IELTS Writing Task 2 với 20–25 bài được chấm chữa chi tiết trong khóa.',
      'Được tặng đặc quyền hỗ trợ chấm chữa thêm 10 bài Task 2 sát ngày thi thật.',
    ],
    curriculum: [
      {
        id: 'int2-speaking',
        skill: 'Speaking (Parts 1 & 2)',
        subtitle: 'Expand Idea + Mock Test Forecast + 5 buổi Tutor 1-1',
        items: [
          'Học phương pháp cách Expand Idea & bổ sung từ vựng liên quan từng chủ đề.',
          'Mock Test phản xạ liên tục trong các buổi học và các buổi test (đề cập nhật liên tục theo Forecast đề thi thật).',
          'Tích hợp 5 lần Tutor Speaking 1-1 Test Speaking giúp chỉnh phát âm và phản xạ chuyên sâu.',
        ],
      },
      {
        id: 'int2-listening',
        skill: 'Listening (Section 1 & 2)',
        subtitle: 'Giải Full 20 câu đề thi thật + Bổ sung Input',
        items: [
          'Học phương pháp làm bài kết hợp bổ sung Input Listening học thuật.',
          'Giải đề Section 1 + 2 (bổ trợ chép chính tả + luyện nghe câu/đoạn dài nắm ý chính giúp tăng mức độ hiểu Audio).',
          'Giải Full các đề thi thật bao gồm 20 câu Section 1 & 2.',
        ],
      },
      {
        id: 'int2-reading',
        skill: 'Reading (Passage 1 & 2)',
        subtitle: 'Giải Full 26 câu đề thi thật + Bổ sung Input',
        items: [
          'Học phương pháp xử lý câu hỏi kết hợp bổ sung Input Reading.',
          'Giải đề Passage 1 + 2 (bổ trợ dịch câu + tóm tắt đoạn + nắm ý chính giúp tăng mức độ hiểu nội dung bài đọc).',
          'Giải Full các đề thi thật 26 câu Passage 1 & 2.',
        ],
      },
      {
        id: 'int2-writing',
        skill: 'Writing (Toàn bộ dạng Task 2)',
        subtitle: 'Chấm chữa 20–25 bài + Hỗ trợ thêm 10 bài trước thi',
        items: [
          'Học tất cả các dạng IELTS Writing Task 2 với lộ trình: Mỗi dạng học phương pháp → Chấm chữa liên tục trong quá trình học & hỗ trợ sau thi.',
          'Số lượng bài chấm chữa chuyên sâu trong khóa: 20–25 bài Task 2.',
          'LƯU Ý ĐẶC QUYỀN: Trước khi thi các bạn sẽ được hỗ trợ CHẤM CHỮA thêm 10 bài Task 2.',
        ],
      },
    ],
    homeworkNote:
      'Bài tập nộp đều đặn trên Google Classroom, chấm chữa sát sao liên tục trong suốt khóa học cùng 5 lần Tutor Speaking 1-1.',
    extraExamNote: 'Tặng kèm chấm chữa thêm 10 bài Task 2 trước khi đi thi + hỗ trợ sau thi.',
    materialNote: 'Tài liệu do IELTS Diem Quynh biên soạn và tổng hợp riêng phù hợp level.',
  },
  {
    id: 'course-intensive',
    slug: 'intensive',
    order: 4,
    badgeLabel: 'KHÓA 4',
    name: 'INTENSIVE',
    subtitle: 'Luyện đề thực chiến toàn diện 4 kỹ năng mục tiêu Band 6.5+',
    levelGroup: 'intensive',
    entryLevelShort: 'Overall 5.0–5.5',
    outputBand: '6.5+',
    totalSessions: '41 buổi học',
    scheduleFrequency: '2 buổi / tuần',
    sessionDuration: '1h30p – 2h / buổi',
    bonusTests: '5 lần Tutor Speaking 1-1 + 1 Test Giữa khóa & 1 Test Đầu ra',
    tutorSessions: 5,
    writingSupportSummary: 'Chấm 20 bài Task 1 & 20–25 bài Task 2 + tặng thêm 10 bài Task 1+2 trước thi',
    groupPrice: 7800000,
    privatePrice: 8850000,
    isPopular: false,
    highlightTag: 'Bứt phá 6.5+',
    roadmapSummaryBullets: [
      'Từng học qua IELTS, đã từng TEST hoặc thi thật đạt Overall 5.0–5.5 hoặc có năng lực tương đương',
    ],
    roadmapSkillTags: ['Speaking 3 Parts + 5 Tutor 1-1', 'Full 40 câu Listening S1–4', 'Full 40 câu Reading P1–3', 'Chấm 40–45 bài + 10 bài T1&2'],
    targetOverview: [
      'Từng học qua IELTS, đã từng làm bài TEST hoặc thi thật đạt Overall 5.0–5.5 hoặc có năng lực tương đương.',
      'Đã có nền tảng giao tiếp và viết essay cơ bản nhưng muốn bứt phá tư duy học thuật, xử lý bài dài/suy luận sâu và kiểm soát độ chính xác để cán mốc 6.5+.',
    ],
    targetSkillDetails: [
      {
        id: 'intv-listening',
        label: 'Listening – Nghe hiểu',
        description:
          'Hiểu nội dung chính hội thoại hàng ngày & học thuật đơn giản, bắt được ý chính Part 1–2 nhưng gặp khó khi tốc độ nhanh, accent lạ hoặc nói ẩn ý.',
      },
      {
        id: 'intv-reading',
        label: 'Reading – Đọc hiểu',
        description:
          'Đọc hiểu bài ngắn độ khó vừa phải, quen dạng True/False/Not Given, Matching Headings… nhưng còn hạn chế khi xử lý bài dài, từ học thuật cao và câu suy luận sâu.',
      },
      {
        id: 'intv-writing',
        label: 'Writing – Viết',
        description:
          'Viết được Task 2 Essay cấu trúc mở – thân – kết cơ bản, biết dùng từ nối nhưng còn lỗi ngữ pháp, diễn đạt chưa học thuật, ý tưởng chưa có chiều sâu hoặc ví dụ rõ ràng.',
      },
      {
        id: 'intv-speaking',
        label: 'Speaking – Nói',
        description:
          'Nói trôi chảy chủ đề quen thuộc, dùng được một số câu phức & từ học thuật cơ bản, trình bày được Part 2–3 nhưng chưa kiểm soát tốt độ mạch lạc và độ chính xác.',
      },
    ],
    learningOutcomes: [
      'Làm chủ trọn vẹn IELTS Speaking cả 3 Parts 1, 2, 3 với bộ đề Forecast mới nhất & 5 buổi Tutor Speaking 1-1.',
      'Giải Full 40 câu đề thi thật IELTS Listening (Section 1+2+3+4), nâng cao khả năng nghe tốc độ nhanh & hiểu ẩn ý.',
      'Giải Full 40 câu đề thi thật IELTS Reading (Passage 1+2+3), rèn kỹ năng đọc học thuật và xử lý câu suy luận khó.',
      'Chinh phục tất cả các dạng Writing Task 1 (chấm 20 bài) và Task 2 (chấm 20–25 bài) có chấm chữa liên tục.',
      'Đặc quyền check thêm 10 bài Task 1 + Task 2 trước khi đi thi và đồng hành hỗ trợ sau thi.',
    ],
    curriculum: [
      {
        id: 'intv-speaking',
        skill: 'Speaking (3 Parts 1, 2, 3)',
        subtitle: 'Expand Idea chuyên sâu + Forecast Mock Test + 5 Tutor 1-1',
        items: [
          'Học phương pháp cách Expand Idea & hệ thống từ vựng học thuật theo chủ đề cho cả 3 Parts 1, 2, 3.',
          'Mock Test phản xạ liên tục trong các buổi học và các buổi test (đề cập nhật liên tục theo Forecast đề thi thật).',
          '5 lần Tutor Speaking 1-1 Test Speaking sát cấu trúc phòng thi thật.',
        ],
      },
      {
        id: 'intv-listening',
        skill: 'Listening (Full 4 Sections)',
        subtitle: 'Giải Full 40 câu đề thi thật Section 1+2+3+4',
        items: [
          'Học phương pháp xử lý câu hỏi khó kết hợp bổ sung Input Listening chuyên sâu.',
          'Giải đề Section 1 + 2 + 3 + 4 (bổ trợ chép chính tả + luyện nghe câu/đoạn dài nắm ý chính tăng độ hiểu Audio).',
          'Giải Full các đề thi thật 40 câu theo thời gian chuẩn.',
        ],
      },
      {
        id: 'intv-reading',
        skill: 'Reading (Full 3 Passages)',
        subtitle: 'Giải Full 40 câu đề thi thật Passage 1+2+3',
        items: [
          'Học phương pháp chiến thuật kết hợp bổ sung Input Reading học thuật.',
          'Giải đề Passage 1 + 2 + 3 (bổ trợ dịch câu + tóm tắt đoạn + nắm ý chính nâng cao khả năng đọc hiểu).',
          'Giải Full các đề thi thật 40 câu trọn vẹn.',
        ],
      },
      {
        id: 'intv-writing',
        skill: 'Writing (Full Task 1 & Task 2)',
        subtitle: 'Chấm 20 bài Task 1 + 20–25 bài Task 2 + 10 bài trước thi',
        items: [
          'Học tất cả các dạng IELTS Writing Task 1 (Chấm chữa chi tiết 20 bài).',
          'Học toàn bộ các dạng IELTS Writing Task 2 (Chấm chữa chi tiết 20–25 bài).',
          'Quy trình khép kín: Mỗi dạng học phương pháp làm bài → Chấm chữa liên tục trong quá trình học & hỗ trợ sau thi.',
          'LƯU Ý ĐẶC QUYỀN: Trước khi thi các bạn sẽ được hỗ trợ Check thêm 10 bài Task 1 + 2.',
        ],
      },
    ],
    homeworkNote:
      'Chấm chữa Writing tổng cộng 40–45 bài trong khóa trên Google Classroom, 5 buổi Tutor Speaking 1-1 và chấm bổ sung trước ngày thi.',
    extraExamNote: 'Hỗ trợ Check thêm 10 bài Writing Task 1+2 trước khi thi & đồng hành sau thi.',
    materialNote: 'Tài liệu do IELTS Diem Quynh biên soạn và tổng hợp riêng phù hợp level.',
  },
];

export const PLACEMENT_QUIZ_OPTIONS = [
  {
    id: 'quiz-opt-1',
    label: 'Mất gốc / Học sinh lớp 8–9',
    description: 'Chưa vững ngữ pháp, chưa nghe đọc hiểu được, muốn xây kiến thức nền IELTS từ đầu.',
    recommendedSlug: 'beginner',
    recommendedBand: '3.0+',
  },
  {
    id: 'quiz-opt-2',
    label: 'Có nền cơ bản, chưa quen đề IELTS',
    description: 'Biết từ vựng quen thuộc, nói được câu ngắn nhưng còn lúng túng thì và cấu trúc 4 kỹ năng IELTS.',
    recommendedSlug: 'intermediate-1',
    recommendedBand: '4.0 – 4.5+',
  },
  {
    id: 'quiz-opt-3',
    label: 'Đã đạt 4.0–4.5+ hoặc điểm lớp 8+',
    description: 'Nghe hiểu ý chính, viết được đoạn ngắn cơ bản, muốn giải đề thật & nâng band lên 5.0–5.5+.',
    recommendedSlug: 'intermediate-2',
    recommendedBand: '5.0 – 5.5+',
  },
  {
    id: 'quiz-opt-4',
    label: 'Đã đạt 5.0–5.5, mục tiêu 6.5+',
    description: 'Đã quen essay và Part 1–2, cần luyện Full 40 câu Listening/Reading, Task 1+2 & Speaking 3 Parts.',
    recommendedSlug: 'intensive',
    recommendedBand: '6.5+',
  },
];
