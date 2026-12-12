import { MathView } from './MathView';
import React, { useMemo, useState, useEffect } from 'react';
import { TOAN_10_CHAPTERS } from '../data/toan10Curriculum';
import { ExamSubmission, StudentInfo } from '../types/math';
import { CloudExamRecord, normalizeClassName, useAuth } from '../contexts/AuthContext';
import { useQuestionBank } from '../services/questionBankStore';
import { SYSTEM_BRAND_NAME, SYSTEM_SUBTITLE } from '../utils/branding';
import { formatVisitCount, getVisitStats, VisitStats } from '../utils/visitCounter';
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  Gamepad2,
  GraduationCap,
  PenTool,
  ShieldCheck,
  Sparkles,
  Trophy,
  Clock,
  ChevronRight,
  BarChart3,
  Database,
  FileSpreadsheet,
  Eye,
  CalendarCheck2,
} from 'lucide-react';
import heroMathVisual from '../assets/images/hero_math_learning_1796098731240.jpg';

const ROMAN_MAP: Record<number, string> = {
  1: 'I',
  2: 'II',
  3: 'III',
  4: 'IV',
  5: 'V',
  6: 'VI',
  7: 'VII',
  8: 'VIII',
  9: 'IX',
};

function formatChapterHeader(term: 1 | 2 | 'chuyende', num: number | string): string {
  if (term === 'chuyende') return 'CHUYÊN ĐỀ HỌC TẬP';
  const roman = typeof num === 'number' && ROMAN_MAP[num] ? ROMAN_MAP[num] : String(num);
  return `${term === 1 ? 'HỌC KÌ I' : 'HỌC KÌ II'} - Chương ${roman}`;
}

interface OverviewViewProps {
  studentInfo: StudentInfo;
  submissions: ExamSubmission[];
  visitStats?: VisitStats;
  onOpenLearning: (chapterId?: string, subTab?: 'theory' | 'sgk') => void;
  onOpenAssessment: (subTab?: 'practice' | 'exam', chapterId?: string) => void;
  onOpenGame: () => void;
  onOpenTeacherWorkspace?: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  studentInfo,
  submissions,
  visitStats,
  onOpenLearning,
  onOpenAssessment,
  onOpenGame,
  onOpenTeacherWorkspace,
}) => {
  const {
    user,
    teacherSession,
    isAdmin,
    canAccessTeacherTools,
    managedClasses,
    subscribeCloudSubmissions,
    getActiveBranding,
  } = useAuth();
  const activeBranding = getActiveBranding(studentInfo.className);
  const { allQuestions, customQuestions } = useQuestionBank();
  const [cloudSubmissions, setCloudSubmissions] = useState<CloudExamRecord[]>([]);
  const resolvedVisitStats = visitStats ?? getVisitStats();
  const isSystemAdmin = Boolean(user && isAdmin);

  useEffect(() => {
    if (!canAccessTeacherTools) {
      setCloudSubmissions([]);
      return;
    }
    const unsub = subscribeCloudSubmissions(
      (records) => {
        setCloudSubmissions(records);
      },
      () => {
        // Fallback gracefully to local cache count
      }
    );
    return () => unsub();
  }, [canAccessTeacherTools, subscribeCloudSubmissions]);

  const systemSubmissionCount = useMemo(() => {
    const keys = new Set<string>();
    const managedSet = new Set(managedClasses.map(normalizeClassName));

    cloudSubmissions.forEach((rec) => {
      const normKey = rec.id.startsWith('sub_') ? rec.id.slice(4) : rec.id;
      keys.add(normKey);
    });

    submissions.forEach((localSub) => {
      const normCls = normalizeClassName(localSub.studentClass || '');
      if (!isAdmin && (!normCls || !managedSet.has(normCls))) {
        return;
      }
      keys.add(localSub.id);
    });

    return keys.size;
  }, [cloudSubmissions, submissions, isAdmin, managedClasses]);

  const curriculumStats = useMemo(() => {
    const totalLessons = TOAN_10_CHAPTERS.reduce((sum, ch) => sum + ch.lessons.length, 0);
    const totalSgk = TOAN_10_CHAPTERS.reduce(
      (sum, ch) => sum + ch.lessons.reduce((lSum, l) => lSum + l.sgkExercises.length, 0),
      0
    );
    return { totalLessons, totalSgk };
  }, []);

  const groupedChapters = useMemo(() => {
    const hk1 = TOAN_10_CHAPTERS.filter((ch) => ch.term === 1);
    const hk2 = TOAN_10_CHAPTERS.filter((ch) => ch.term === 2);
    const special = TOAN_10_CHAPTERS.filter((ch) => ch.term === 'chuyende');
    return [
      { id: 'hk1', title: 'Học kỳ I · Đại số & Hình học nền tảng', chapters: hk1 },
      { id: 'hk2', title: 'Học kỳ II · Hàm số, Tọa độ & Xác suất', chapters: hk2 },
      { id: 'special', title: 'Chuyên đề học tập Toán 10', chapters: special },
    ].filter((g) => g.chapters.length > 0);
  }, []);

  const recentSubmissions = useMemo(() => {
    return [...submissions]
      .sort((a, b) => String(b.submittedAt || '').localeCompare(String(a.submittedAt || '')))
      .slice(0, 3);
  }, [submissions]);

  return (
    <div className="space-y-8">
      {/* Editorial LMS Hero */}
      <section className="rounded-3xl bg-linear-to-br from-sky-50 via-white to-teal-50 border border-sky-100 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Narrative & Actions Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>
                  {activeBranding.isPersonalized ? activeBranding.displayName : SYSTEM_BRAND_NAME}
                </span>
                <span className="text-slate-300" aria-hidden="true">·</span>
                <span className="text-slate-600 font-medium">
                  {activeBranding.isPersonalized
                    ? [activeBranding.schoolName, activeBranding.address]
                        .filter(Boolean)
                        .join(', ') ||
                      activeBranding.department ||
                      'Giáo viên bộ môn Toán 10'
                    : SYSTEM_SUBTITLE}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-slate-950 tracking-tight leading-[1.18] [text-wrap:balance]">
                Toán 10 <span className="text-blue-700">· Học và ôn luyện</span>
              </h1>

              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
                Chọn một bài để xem lý thuyết, thử giải bài tập SGK rồi tự kiểm tra.
                Khi gặp khó, em có thể mở gợi ý hoặc hỏi trợ lý AI.
              </p>
            </div>

            {/* Primary Learning Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenLearning(TOAN_10_CHAPTERS[0].id, 'theory')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold shadow-xs transition cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Vào học ngay</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenAssessment('practice')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-sm font-semibold transition cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Ôn luyện &amp; Kiểm tra</span>
              </button>

              <button
                type="button"
                onClick={onOpenGame}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-sm font-bold transition cursor-pointer whitespace-nowrap"
              >
                <Gamepad2 className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Trò chơi ôn tập</span>
              </button>
            </div>
          </div>

          {/* Right Editorial Visual Stage */}
          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-slate-900 overflow-hidden">
            <img
              src={heroMathVisual}
              alt="Minh họa hình học giải tích và parabol môn Toán 10"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <div className="text-[11px] font-semibold text-amber-300">
                Không gian học tập thống nhất
              </div>
              <div className="text-sm font-bold leading-snug mt-0.5">
                Lý thuyết · Bài tập SGK · Tự luyện &amp; Kiểm tra · Trợ lý AI trực tuyến
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Academic Overview Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/80 border-t border-slate-200/80 bg-slate-50/70">
          <div className="px-5 py-4">
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums">
              9 Chương học
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Trọn vẹn Học kỳ I &amp; Học kỳ II
            </div>
          </div>
          <div className="px-5 py-4">
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums">
              {curriculumStats.totalLessons} Bài học chuẩn
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Gộp Lý thuyết &amp; {curriculumStats.totalSgk} bài tập SGK
            </div>
          </div>
          <div className="px-5 py-4">
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums">
              3 Chuyên đề
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Mở rộng tư duy &amp; ứng dụng thực tế
            </div>
          </div>
          <div className="px-5 py-4">
            <div className="text-lg sm:text-xl font-extrabold text-slate-900 tabular-nums">
              4 Chế độ trò chơi
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Ôn tập sinh động theo từng bài &amp; chương
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Teacher Workspace Banner (ONLY visible to Admin & Teacher accounts) */}
      {canAccessTeacherTools && onOpenTeacherWorkspace && (
        <section className="rounded-2xl bg-slate-900 text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{isAdmin ? 'Quản trị viên hệ thống' : 'Tài khoản Giáo viên'}</span>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <span className="text-slate-300 font-normal">
                {teacherSession ? `User: ${teacherSession.username}` : user?.email}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
              Không gian Giáo viên đã sẵn sàng
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
              Tập trung toàn bộ công cụ nghiệp vụ: Tạo đề cương PDF/Word, Tạo đề kiểm tra, Ngân hàng
              câu hỏi &amp; Nhập file, Quản lý điểm{isAdmin ? ' và Quản lý quyền Giáo viên' : ''}.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenTeacherWorkspace}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-extrabold transition cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>Mở Không gian Giáo viên</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      )}

      {/* Quick Study Modes & Student Recent Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* 3 Core LMS Modules */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onOpenLearning(TOAN_10_CHAPTERS[0].id, 'theory')}
            className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-sm transition group cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-700 transition">
                Học tập theo bài
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Lý thuyết trọng tâm, hình vẽ trực quan và hệ thống bài tập SGK nằm gọn trong 2 tab
                của cùng một bài học.
              </p>
            </div>
            <div className="text-xs font-bold text-blue-700 inline-flex items-center gap-1">
              <span>Mở bài học</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenAssessment('exam')}
            className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-sm transition group cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
                <PenTool className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-indigo-700 transition">
                Ôn luyện &amp; Kiểm tra
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tự luyện câu hỏi đa dạng có lời giải chi tiết hoặc thi thử theo cấu trúc đề kiểm tra
                15 phút, 45 phút, cuối kỳ.
              </p>
            </div>
            <div className="text-xs font-bold text-indigo-700 inline-flex items-center gap-1">
              <span>Bắt đầu ôn thi</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenGame}
            className="text-left p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-300 hover:shadow-sm transition group cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-amber-700 transition">
                Đấu trường Trò chơi
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Rèn tốc độ tính nhẩm, chinh phục bảng xếp hạng và ôn tập công thức Toán 10 qua 4
                chế độ tương tác hấp dẫn.
              </p>
            </div>
            <div className="text-xs font-bold text-amber-700 inline-flex items-center gap-1">
              <span>Chơi ngay</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

        {/* 4th Card: System Statistics (Admin/Teacher) OR Recent Exam Activity (Student/Guest) */}
        {canAccessTeacherTools ? (
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-900 flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-blue-700" />
                  <span>Thống kê hệ thống</span>
                </h3>
                <span className="text-[11px] font-semibold text-amber-700">
                  {isAdmin ? 'Toàn trường' : `${managedClasses.length} lớp`}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                      <Database className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-800 truncate">
                        Ngân hàng câu hỏi
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {customQuestions.length > 0
                          ? `Gồm ${customQuestions.length} câu hỏi giáo viên bổ sung`
                          : 'Đủ 4 dạng chuẩn GDPT 2018'}
                      </div>
                    </div>
                  </div>
                  <div className="text-lg font-extrabold text-slate-950 tabular-nums shrink-0">
                    {allQuestions.length}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <FileSpreadsheet className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-800 truncate">
                        Lượt học sinh nộp bài
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {isAdmin ? 'Đồng bộ toàn trường' : 'Thuộc các lớp phụ trách'}
                      </div>
                    </div>
                  </div>
                  <div className="text-lg font-extrabold text-emerald-700 tabular-nums shrink-0">
                    {systemSubmissionCount}
                  </div>
                </div>

                {isSystemAdmin && (
                  <>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                          <Eye className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-800 truncate">
                            Tổng lượt truy cập
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            Tích lũy toàn hệ thống
                          </div>
                        </div>
                      </div>
                      <div className="text-lg font-extrabold text-indigo-700 tabular-nums shrink-0">
                        {formatVisitCount(resolvedVisitStats.totalVisits)}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                          <CalendarCheck2 className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-800 truncate">
                            Lượt truy cập hôm nay
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">
                            Phiên truy cập trong ngày
                          </div>
                        </div>
                      </div>
                      <div className="text-lg font-extrabold text-amber-700 tabular-nums shrink-0">
                        {formatVisitCount(resolvedVisitStats.todayVisits)}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {onOpenTeacherWorkspace && (
              <button
                type="button"
                onClick={onOpenTeacherWorkspace}
                className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition cursor-pointer"
              >
                Xem bảng điểm &amp; kho đề
              </button>
            )}
          </div>
        ) : (
          <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold uppercase tracking-wide text-slate-900 flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>Kết quả gần đây</span>
                </h3>
                {studentInfo.className && (
                  <span className="text-[11px] font-semibold text-slate-500">
                    Lớp {studentInfo.className}
                  </span>
                )}
              </div>

              {recentSubmissions.length > 0 ? (
                <div className="divide-y divide-slate-100">
                  {recentSubmissions.map((sub) => (
                    <div key={sub.id} className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {sub.examTitle}
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5 tabular-nums">
                          <span>Mã {sub.examCode}</span>
                          <span aria-hidden="true">·</span>
                          <Clock className="w-3 h-3 inline shrink-0" />
                          <span>{Math.max(1, Math.round(sub.durationSeconds / 60))} phút</span>
                        </div>
                      </div>
                      <div
                        className={`text-sm font-extrabold tabular-nums shrink-0 ${
                          sub.totalScore >= 8
                            ? 'text-blue-700'
                            : sub.totalScore >= 5
                              ? 'text-emerald-700'
                              : 'text-rose-600'
                        }`}
                      >
                        {sub.totalScore.toFixed(1)}đ
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 leading-relaxed py-2">
                  Bạn chưa có lượt làm bài kiểm tra nào trên thiết bị này. Hãy thử một đề kiểm tra
                  ngắn để đánh giá mức độ nắm vững kiến thức.
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenAssessment('exam')}
              className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition cursor-pointer"
            >
              Làm bài kiểm tra mới
            </button>
          </div>
        )}
      </section>

      {/* Curriculum Roadmap by Semester */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-950 tracking-tight">
              Học theo chương
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Chọn trực tiếp một chương để xem Lý thuyết trọng tâm hoặc mở ngay phần Bài tập SGK.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLearning(TOAN_10_CHAPTERS[0].id, 'theory')}
            className="text-xs font-bold text-blue-700 hover:text-blue-900 inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>Xem đầy đủ cây mục lục</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-6">
          {groupedChapters.map((group) => (
            <div key={group.id} className="space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {group.title}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {group.chapters.map((chapter) => {
                  const sgkCount = chapter.lessons.reduce(
                    (acc, l) => acc + l.sgkExercises.length,
                    0
                  );
                  return (
                    <div
                      key={chapter.id}
                      className={`min-w-0 rounded-2xl border border-t-4 border-slate-200 p-4 sm:p-5 transition-shadow hover:shadow-md flex flex-col justify-between gap-4 bg-linear-to-b to-white to-50% ${
                        group.id === 'hk1' ? 'border-t-blue-600 from-blue-50' :
                        group.id === 'hk2' ? 'border-t-teal-600 from-teal-50' : 'border-t-amber-500 from-amber-50'
                      }` }
                    >
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-bold text-blue-700 tabular-nums">
                          {formatChapterHeader(chapter.term, chapter.number)}
                          <span className="text-slate-300 mx-1.5" aria-hidden="true">·</span>
                          <span className="text-slate-500 font-medium">
                            {chapter.lessons.length} bài · {sgkCount} bài tập SGK
                          </span>
                        </div>

                        <h4 className="text-base font-extrabold text-slate-900 leading-snug">
                          {chapter.title}
                        </h4>

                        <p className="text-sm text-slate-700 leading-relaxed">
                          <MathView text={chapter.description} />
                        </p>
                        {chapter.id === 'chuong-4' && (
                          <details className="mt-3 rounded-xl bg-blue-50 p-3 text-sm text-blue-950">
                            <summary className="font-bold cursor-pointer">Thử sức · Hai vectơ có vuông góc?</summary>
                            <p className="mt-2"><MathView text={String.raw`Cho $\vec u=(3;4)$ và $\vec v=(-4;3)$. Hãy tính tích vô hướng trước khi xem đáp án.`} /></p>
                            <details className="mt-2">
                              <summary className="cursor-pointer text-blue-800 font-semibold">Xem cách giải</summary>
                              <MathView math={String.raw`\vec u\cdot\vec v=3(-4)+4(3)=0`} block />
                              Hai vectơ khác vectơ-không và có tích vô hướng bằng 0 nên chúng vuông góc.
                            </details>
                          </details>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => onOpenLearning(chapter.id, 'theory')}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-800 text-xs font-bold transition cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          <span>Lý thuyết</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenLearning(chapter.id, 'sgk')}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition cursor-pointer"
                        >
                          <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Bài tập SGK</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
