import { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Headphones,
  MessageSquare,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { AccordionItem } from '../../../components/AccordionItem';

function getSkillIcon(skillName) {
  const lower = skillName.toLowerCase();
  if (lower.includes('listening')) {
    return <Headphones className="h-4 w-4" />;
  }
  if (lower.includes('speaking')) {
    return <MessageSquare className="h-4 w-4" />;
  }
  if (lower.includes('writing')) {
    return <PenTool className="h-4 w-4" />;
  }
  if (lower.includes('reading')) {
    return <FileText className="h-4 w-4" />;
  }
  return <BookOpen className="h-4 w-4" />;
}

export function CourseCurriculumAccordion({ course }) {
  const allIds = course.curriculum.map((mod) => mod.id);
  const [openIds, setOpenIds] = useState(allIds.slice(0, 2));

  const isAllExpanded = openIds.length === allIds.length;

  const handleToggleItem = (moduleId) => {
    setOpenIds((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const handleToggleAll = () => {
    setOpenIds(isAllExpanded ? [] : allIds);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1E1B18]">
            Nội dung chương trình học chi tiết
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#78716C]">
            {course.curriculum.length} hợp phần kỹ năng · {course.totalSessions} · {course.sessionDuration}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleAll}
          className="text-xs sm:text-sm font-bold text-[#9B1D0A] hover:text-[#7D1607] underline underline-offset-4 cursor-pointer"
        >
          {isAllExpanded ? 'Thu gọn tất cả' : 'Mở rộng tất cả'}
        </button>
      </div>

      <div className="space-y-3">
        {course.curriculum.map((moduleItem) => (
          <AccordionItem
            key={moduleItem.id}
            title={moduleItem.skill}
            subtitle={moduleItem.subtitle}
            icon={getSkillIcon(moduleItem.skill)}
            isOpen={openIds.includes(moduleItem.id)}
            onToggle={() => handleToggleItem(moduleItem.id)}
          >
            <ul className="space-y-2.5">
              {moduleItem.items.map((detail, detailIndex) => (
                <li
                  key={`${moduleItem.id}-line-${detailIndex}`}
                  className="flex items-start gap-2.5 leading-relaxed"
                >
                  <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </AccordionItem>
        ))}
      </div>

      <div className="rounded-2xl border border-[#EFE2CE] bg-[#FFFBF5] p-5 space-y-3">
        <div className="flex items-start gap-3">
          <ClipboardCheck className="h-5 w-5 text-[#9B1D0A] shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-extrabold text-[#1E1B18]">
              Bài tập, Kiểm tra &amp; Chấm chữa
            </p>
            <p className="mt-1 text-sm text-[#4A433E] leading-relaxed">
              {course.homeworkNote}
            </p>
          </div>
        </div>

        {course.extraExamNote && (
          <div className="flex items-start gap-3 pt-3 border-t border-[#EFE2CE]">
            <Sparkles className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-extrabold text-[#1E1B18]">
                Quyền lợi kiểm tra &amp; Hỗ trợ trước thi
              </p>
              <p className="mt-1 text-sm text-[#4A433E] leading-relaxed">
                {course.extraExamNote}
              </p>
            </div>
          </div>
        )}

        <p className="pt-2 text-xs italic text-[#78716C]">{course.materialNote}</p>
      </div>
    </div>
  );
}
