import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ExamConfig,
  Question,
  SavedOnlineExamDraft,
  StudentInfo,
  StudentAnswer,
  ExamSubmission,
  ViolationLog,
} from '../types/math';
import { buildExamQuestions, gradeExamSubmission } from '../services/examGenerator';
import { groupExamQuestionsByMoetParts } from '../services/examMixerService';
import { clearOnlineExamDraft, saveOnlineExamDraft } from '../services/onlineExamService';
import { MathView } from './MathView';
import { QuestionImagesBlock } from './QuestionImagesBlock';
import {
  Clock,
  ShieldAlert,
  AlertTriangle,
  CheckCircle,
  Flag,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Lock,
  Send,
  HelpCircle,
  User,
} from 'lucide-react';

interface ExamRoomProps {
  config: ExamConfig;
  studentInfo: StudentInfo;
  initialRemainingSeconds?: number;
  resumeDraft?: SavedOnlineExamDraft | null;
  roomCloseAtMs?: number;
  forceAutoSubmit?: boolean;
  onProgressUpdate?: (progress: {
    answeredCount: number;
    violationCount: number;
    totalQuestions: number;
  }) => void;
  onFinishExam: (submission: ExamSubmission) => void;
  onExitExam: () => void;
}

export const ExamRoom: React.FC<ExamRoomProps> = ({
  config,
  studentInfo,
  initialRemainingSeconds,
  resumeDraft,
  roomCloseAtMs,
  forceAutoSubmit = false,
  onProgressUpdate,
  onFinishExam,
  onExitExam,
}) => {
  // 1. Generate questions pool based on resumed draft, prebuilt mixed variant, or deterministic examCode seed
  const examQuestions = useMemo(
    () =>
      resumeDraft?.questions && resumeDraft.questions.length > 0
        ? resumeDraft.questions
        : config.customQuestions && config.customQuestions.length > 0
          ? config.customQuestions
          : buildExamQuestions(config),
    [config, resumeDraft]
  );
  const examSections = useMemo(
    () => groupExamQuestionsByMoetParts(examQuestions),
    [examQuestions]
  );
  const sectionMetaByIndex = useMemo(() => {
    const map = new Map<
      number,
      {
        shortLabel: string;
        title: string;
        instruction: string;
        partNumber: number;
        partTotal: number;
      }
    >();
    for (const sec of examSections) {
      for (const item of sec.items) {
        map.set(item.globalIndex, {
          shortLabel: sec.shortLabel,
          title: sec.title,
          instruction: sec.instruction,
          partNumber: item.partNumber,
          partTotal: sec.items.length,
        });
      }
    }
    return map;
  }, [examSections]);
  const antiCheatEnabled = config.antiCheatEnabled !== false;
  const teacherLabel = config.teacherBranding?.isPersonalized
    ? config.teacherBranding.displayName
    : 'Giáo viên phụ trách';

  // Current Question index
  const [currentIndex, setCurrentIndex] = useState(() =>
    resumeDraft ? Math.min(Math.max(0, resumeDraft.currentIndex), Math.max(0, examQuestions.length - 1)) : 0
  );

  // Student Answers Map
  const [answers, setAnswers] = useState<Record<string, StudentAnswer>>(() => resumeDraft?.answers || {});
  const [flagged, setFlagged] = useState<Record<string, boolean>>(() => resumeDraft?.flagged || {});

  // Wall-clock personal timer from when this student started
  const startedAtMsRef = useRef<number>(resumeDraft?.startedAtMs || Date.now());
  const durationLimitSeconds = Math.max(
    60,
    resumeDraft?.durationSeconds || config.durationMinutes * 60
  );
  const personalDeadlineMsRef = useRef<number>(
    resumeDraft
      ? resumeDraft.startedAtMs + durationLimitSeconds * 1000
      : typeof initialRemainingSeconds === 'number'
        ? Date.now() + Math.max(0, initialRemainingSeconds) * 1000
        : startedAtMsRef.current + durationLimitSeconds * 1000
  );
  const effectiveRoomCloseAtMs =
    roomCloseAtMs !== undefined ? roomCloseAtMs : (resumeDraft?.roomCloseAtMs || 0);
  const effectiveRoomCloseAtMsRef = useRef<number>(effectiveRoomCloseAtMs);
  effectiveRoomCloseAtMsRef.current = effectiveRoomCloseAtMs;

  const computeRemainingMs = () => {
    const closeAt = effectiveRoomCloseAtMsRef.current;
    const deadlineMs =
      closeAt > 0
        ? Math.min(personalDeadlineMsRef.current, closeAt)
        : personalDeadlineMsRef.current;
    return Math.max(0, deadlineMs - Date.now());
  };

  const [secondsRemaining, setSecondsRemaining] = useState(() =>
    Math.max(0, Math.ceil(computeRemainingMs() / 1000))
  );

  // Anti-Cheat State
  const [violationCount, setViolationCount] = useState(() => resumeDraft?.violationCount || 0);
  const [violationLogs, setViolationLogs] = useState<ViolationLog[]>(
    () => resumeDraft?.violationLogs || []
  );
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [isLocked, setIsLocked] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const hasSubmittedRef = useRef(false);
  const progressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const answersRef = useRef(answers);
  answersRef.current = answers;
  const violationCountRef = useRef(violationCount);
  violationCountRef.current = violationCount;
  const violationLogsRef = useRef(violationLogs);
  violationLogsRef.current = violationLogs;
  const handleSubmitExamRef = useRef<
    (
      status: 'completed' | 'locked',
      reason?: string,
      overrideViolationCount?: number,
      overrideViolationLogs?: ViolationLog[]
    ) => void
  >(() => {});

  // Request fullscreen on mount only if anti-cheat is enabled
  useEffect(() => {
    if (!antiCheatEnabled) return;
    try {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {
          // Fullscreen might be denied if not user-gesture, which is fine
        });
      }
    } catch (e) {
      console.log('Fullscreen request', e);
    }

    return () => {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      } catch (e) {
        // cleanup ignore
      }
    };
  }, [antiCheatEnabled]);

  // Wall-clock Timer Countdown + exact deadline auto-submit (resistant to background throttling, sleep & network drops)
  useEffect(() => {
    if (isLocked || hasSubmittedRef.current) return;

    const checkExpiryAndTick = () => {
      const remainingMs = computeRemainingMs();
      const nextRemaining = Math.max(0, Math.ceil(remainingMs / 1000));
      setSecondsRemaining(nextRemaining);
      if (remainingMs <= 0 && !hasSubmittedRef.current) {
        handleSubmitExamRef.current('completed', 'Hết thời gian làm bài.');
        return true;
      }
      return false;
    };

    if (checkExpiryAndTick()) return;

    const interval = setInterval(() => {
      if (checkExpiryAndTick()) {
        clearInterval(interval);
      }
    }, 1000);

    const exactTimeout = setTimeout(() => {
      checkExpiryAndTick();
    }, computeRemainingMs() + 30);

    const handleWakeUp = () => {
      checkExpiryAndTick();
    };
    document.addEventListener('visibilitychange', handleWakeUp);
    window.addEventListener('focus', handleWakeUp);
    window.addEventListener('pageshow', handleWakeUp);

    return () => {
      clearInterval(interval);
      clearTimeout(exactTimeout);
      document.removeEventListener('visibilitychange', handleWakeUp);
      window.removeEventListener('focus', handleWakeUp);
      window.removeEventListener('pageshow', handleWakeUp);
    };
  }, [isLocked, effectiveRoomCloseAtMs]);

  // Auto-save online exam checkpoint to survive connection loss / reload
  useEffect(() => {
    if (!config.onlineRoomCode || !config.onlineParticipantId || hasSubmittedRef.current) return;
    saveOnlineExamDraft({
      roomCode: config.onlineRoomCode,
      participantId: config.onlineParticipantId,
      studentInfo,
      config,
      questions: examQuestions,
      answers,
      flagged,
      currentIndex,
      violationCount,
      violationLogs,
      startedAtMs: startedAtMsRef.current,
      durationSeconds: durationLimitSeconds,
      ...(effectiveRoomCloseAtMs > 0 ? { roomCloseAtMs: effectiveRoomCloseAtMs } : {}),
      updatedAtMs: Date.now(),
    });
  }, [
    config,
    studentInfo,
    examQuestions,
    answers,
    flagged,
    currentIndex,
    violationCount,
    violationLogs,
    durationLimitSeconds,
    effectiveRoomCloseAtMs,
  ]);

  // Force auto-submit when online exam room is ended by teacher
  useEffect(() => {
    if (forceAutoSubmit && !hasSubmittedRef.current) {
      handleSubmitExamRef.current('completed', 'Phòng thi đã kết thúc theo lệnh giáo viên.');
    }
  }, [forceAutoSubmit]);

  const questionPanel = useRef<HTMLDivElement>(null);
  const hiddenVisit = useRef(false);
  React.useLayoutEffect(() => {
    const panel = questionPanel.current;
    if (!panel) return;
    panel.scrollTop = 0;
    const current = panel.querySelector<HTMLButtonElement>('button[aria-current="step"]');
    if (current && current.offsetWidth) current.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [currentIndex]);

  // Record a violation
  const triggerViolation = (reason: string) => {
    if (!antiCheatEnabled || isLocked || hasSubmittedRef.current) return;

    const newCount = ++violationCountRef.current;
    const log: ViolationLog = {
      timestamp: new Date().toLocaleTimeString('vi-VN'),
      reason,
    };

    setViolationCount(newCount);
    violationLogsRef.current = [...violationLogsRef.current, log];
    setViolationLogs(violationLogsRef.current);

    if (newCount > config.maxViolations) {
      setIsLocked(true);
      setShowWarningModal(false);
      // Auto submit locked exam
      handleSubmitExam(
        'locked',
        `Tự động khóa bài: Vượt quá ${config.maxViolations} lần vi phạm quy chế thi!`,
        newCount,
        violationLogsRef.current
      );
    } else {
      setWarningMessage(
        `LƯU Ý PHÒNG THI: ${reason}\n\nLần vi phạm: ${newCount}/${config.maxViolations}.\nNếu tiếp tục rời màn hình hoặc chuyển tab, bài thi sẽ bị TỰ ĐỘNG KHÓA và gửi báo cáo về ${teacherLabel}!`
      );
      setShowWarningModal(true);
    }
  };

  // Anti-Cheat Event Listeners: Page Visibility / ContextMenu
  useEffect(() => {
    if (!antiCheatEnabled || isLocked) return;

    const handleVisibilityChange = () => {
      // Window focus can move to a keyboard or browser control without hiding the exam.
      if (!document.hidden) { hiddenVisit.current = false; return; }
      if (hiddenVisit.current) return;
      hiddenVisit.current = true;
      triggerViolation('Trang làm bài đã bị ẩn');
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent devtools and shortcuts
      if (
        e.key === 'F12' ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'C' || e.key === 'J')) ||
        (e.ctrlKey && (e.key === 'u' || e.key === 'U'))
      ) {
        e.preventDefault();
        triggerViolation('Cố gắng mở công cụ kiểm tra trang web (Developer Tools)');
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('copy', handleCopy);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('copy', handleCopy);
    };
  }, [antiCheatEnabled, violationCount, isLocked]);

  // Answer handlers
  const handleSelectMCQ = (qId: string, optIndex: number) => {
    if (isLocked) return;
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        questionId: qId,
        type: 'mcq',
        selectedOption: optIndex,
      },
    }));
  };

  const handleSelectTF = (qId: string, sId: string, val: boolean) => {
    if (isLocked) return;
    setAnswers((prev) => {
      const currentTF = prev[qId]?.tfSelections || {};
      return {
        ...prev,
        [qId]: {
          questionId: qId,
          type: 'true_false',
          tfSelections: {
            ...currentTF,
            [sId]: val,
          },
        },
      };
    });
  };

  const handleUpdateShort = (qId: string, text: string) => {
    if (isLocked) return;
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        questionId: qId,
        type: 'short_answer',
        shortAnswerText: text,
      },
    }));
  };

  const handleUpdateEssay = (qId: string, text: string) => {
    if (isLocked) return;
    setAnswers((prev) => ({
      ...prev,
      [qId]: {
        questionId: qId,
        type: 'essay',
        essayAnswerText: text,
      },
    }));
  };

  // Submit and grade the exam (reads from refs so timer/force-submit always have latest answers)
  const handleSubmitExam = (
    status: 'completed' | 'locked',
    reason?: string,
    overrideViolationCount?: number,
    overrideViolationLogs?: ViolationLog[]
  ) => {
    if (hasSubmittedRef.current) return;
    hasSubmittedRef.current = true;
    setShowSubmitConfirm(false);
    setShowWarningModal(false);
    if (progressTimerRef.current) {
      clearTimeout(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    if (config.onlineRoomCode) {
      clearOnlineExamDraft(config.onlineRoomCode);
    }

    const latestAnswers = answersRef.current;
    const finalViolations =
      typeof overrideViolationCount === 'number'
        ? overrideViolationCount
        : violationCountRef.current;
    const finalLogs = overrideViolationLogs || violationLogsRef.current;
    const elapsedSeconds = Math.min(
      durationLimitSeconds,
      Math.max(0, Math.round((Date.now() - startedAtMsRef.current) / 1000))
    );

    const autoSubmittedReason =
      reason === 'Hết thời gian làm bài.'
        ? 'Đã hết thời gian làm bài — hệ thống đã tự động nộp bài và chấm điểm.'
        : reason === 'Phòng thi đã kết thúc theo lệnh giáo viên.'
          ? 'Phòng thi đã kết thúc — hệ thống đã tự động nộp bài và chấm điểm.'
          : undefined;

    const submission = gradeExamSubmission({
      config,
      studentInfo,
      examQuestions,
      answers: latestAnswers,
      elapsedSeconds,
      violationCount: finalViolations,
      violationLogs: finalLogs,
      status,
      autoSubmittedReason,
    });

    onFinishExam(submission);
  };
  handleSubmitExamRef.current = handleSubmitExam;

  const currentQ = examQuestions[currentIndex];

  // Format MM:SS
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const timeFormatted = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;
  const isUrgent = secondsRemaining < 300; // under 5 min

  // Count answered
  const answeredCount = examQuestions.filter((q) => {
    const a = answers[q.id];
    if (!a) return false;
    if (q.type === 'mcq') return a.selectedOption !== undefined;
    if (q.type === 'true_false') return a.tfSelections && Object.keys(a.tfSelections).length > 0;
    if (q.type === 'short_answer') return (a.shortAnswerText || '').trim().length > 0;
    if (q.type === 'essay') return (a.essayAnswerText || '').trim().length > 0;
    return false;
  }).length;

  // Real-time live progress sync for Online Exam Rooms
  useEffect(() => {
    if (!onProgressUpdate || hasSubmittedRef.current) return;
    if (progressTimerRef.current) {
      clearTimeout(progressTimerRef.current);
    }
    progressTimerRef.current = setTimeout(() => {
      progressTimerRef.current = null;
      if (hasSubmittedRef.current) return;
      onProgressUpdate({
        answeredCount,
        violationCount,
        totalQuestions: examQuestions.length,
      });
    }, 350);
    return () => {
      if (progressTimerRef.current) {
        clearTimeout(progressTimerRef.current);
        progressTimerRef.current = null;
      }
    };
  }, [answeredCount, violationCount, examQuestions.length, onProgressUpdate]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-slate-900 text-slate-100 flex flex-col select-none overflow-hidden"
    >
      {/* Top Header Bar */}
      <div className="bg-slate-950 border-b border-slate-800 px-3 sm:px-4 py-2.5 sm:py-3 shrink-0 flex items-center justify-between gap-2 sm:gap-4 max-w-full overflow-hidden">
        {/* Left: Exam Info & Code */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0">
            {config.examCode}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 truncate">
              <span className="text-xs font-bold text-white tracking-tight truncate">
                Mã: {config.examCode}
              </span>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 border border-blue-400/30 px-1.5 py-0.5 rounded font-mono truncate hidden sm:inline">
                {config.title}
              </span>
            </div>
            <div className="text-[10px] sm:text-[11px] text-slate-400 flex items-center gap-1.5 truncate">
              <span className="truncate">HS: <strong className="text-white">{studentInfo.fullName}</strong></span>
              <span>•</span>
              <span className="shrink-0">{studentInfo.className}</span>
            </div>
          </div>
        </div>

        {/* Center: Realtime Countdown Timer */}
        <div
          className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-xl border font-mono font-bold text-xs sm:text-sm tracking-wider shadow-inner shrink-0 ${
            isUrgent
              ? 'bg-rose-950/80 border-rose-500 text-rose-300 animate-pulse'
              : 'bg-slate-900 border-slate-700 text-amber-300'
          }`}
        >
          <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>{timeFormatted}</span>
        </div>

        {/* Right: Anti-Cheat Badge & Submit */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {antiCheatEnabled ? (
            <div
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs font-semibold ${
                violationCount > 0
                  ? 'bg-rose-950/50 border-rose-500 text-rose-300'
                  : 'bg-slate-900 border-slate-800 text-emerald-400'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Vi phạm: {violationCount}/{config.maxViolations}</span>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-xl border border-slate-800 bg-slate-900 text-slate-300 text-xs font-semibold">
              <span>Chế độ mở · Không khóa tab</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowSubmitConfirm(true)}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">Nộp bài thi</span>
            <span className="sm:hidden">Nộp bài</span>
          </button>
        </div>
      </div>

      {/* Main Workspace Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar: Question Navigator (Desktop) */}
        <div className="w-72 bg-slate-950/60 border-r border-slate-800 p-4 flex flex-col justify-between shrink-0 hidden md:flex overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-bold uppercase tracking-wider text-[11px]">Bảng câu hỏi</span>
              <span>
                {answeredCount}/{examQuestions.length} đã làm
              </span>
            </div>

            {/* Questions Grid grouped by MoET Part I-IV */}
            <div className="space-y-3.5">
              {examSections.map((sec) => (
                <div key={sec.type} className="space-y-1.5">
                  <div className="text-[11px] font-bold text-indigo-300 flex items-center justify-between">
                    <span>{sec.shortLabel}</span>
                    <span className="text-slate-500">{sec.items.length} câu</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {sec.items.map(({ question: q, partNumber, globalIndex }) => {
                      const isCurrent = currentIndex === globalIndex;
                      const isFlagged = flagged[q.id];
                      const a = answers[q.id];
                      let isDone = false;
                      if (q.type === 'mcq') isDone = a?.selectedOption !== undefined;
                      if (q.type === 'true_false')
                        isDone = Boolean(a?.tfSelections && Object.keys(a.tfSelections).length > 0);
                      if (q.type === 'short_answer')
                        isDone = Boolean((a?.shortAnswerText || '').trim().length > 0);
                      if (q.type === 'essay')
                        isDone = Boolean((a?.essayAnswerText || '').trim().length > 0);

                      let btnStyle = 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700';
                      if (isDone) {
                        btnStyle = 'bg-blue-600 border-blue-500 text-white font-bold';
                      }
                      if (isCurrent) {
                        btnStyle += ' ring-2 ring-amber-400 border-amber-400 text-white';
                      }

                      return (
                        <button
                          key={q.id}
                          onClick={() => setCurrentIndex(globalIndex)}
                          className={`h-10 rounded-xl border flex flex-col items-center justify-center text-xs relative transition cursor-pointer ${btnStyle}`}
                        >
                          <span>{partNumber}</span>
                          {isFlagged && (
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 absolute top-1 right-1" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Teacher Credit Notice */}
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
            <span className="font-semibold text-slate-200 block">Quy chế phòng thi:</span>
            {antiCheatEnabled
              ? `Giữ toàn màn hình, không mở tab khác. Khi trang thi bị ẩn, hệ thống ghi nhật ký và báo về ${teacherLabel}.`
              : `Bài kiểm tra mở do ${teacherLabel} tổ chức. Vui lòng hoàn thành và nộp bài trước khi hết giờ.`}
          </div>
        </div>

        {/* Center: Current Question Area */}
        <div ref={questionPanel} className="flex-1 min-w-0 bg-slate-900 flex flex-col overflow-y-auto p-3 sm:p-8">
          {/* Mobile Horizontal Questions Bar */}
          <div className="md:hidden flex items-center gap-1.5 pb-3 overflow-x-auto border-b border-slate-800 mb-3 shrink-0">
            {examSections.map((sec) => (
              <div key={sec.type} className="flex items-center gap-1.5 shrink-0">
                <span className="px-2 py-1 rounded-md bg-slate-800/90 text-[10px] font-bold text-indigo-300 shrink-0">
                  {sec.shortLabel}
                </span>
                {sec.items.map(({ question: q, partNumber, globalIndex }) => {
                  const isCurrent = currentIndex === globalIndex;
                  const a = answers[q.id];
                  let isDone = false;
                  if (q.type === 'mcq') isDone = a?.selectedOption !== undefined;
                  if (q.type === 'true_false')
                    isDone = Boolean(a?.tfSelections && Object.keys(a.tfSelections).length > 0);
                  if (q.type === 'short_answer')
                    isDone = Boolean((a?.shortAnswerText || '').trim().length > 0);
                  if (q.type === 'essay')
                    isDone = Boolean((a?.essayAnswerText || '').trim().length > 0);

                  return (
                    <button
                      key={q.id}
                      aria-current={isCurrent ? "step" : undefined}
                      onClick={() => setCurrentIndex(globalIndex)}
                      className={`w-8 h-8 rounded-lg shrink-0 text-xs font-bold transition flex items-center justify-center cursor-pointer ${
                        isCurrent
                          ? 'bg-amber-400 text-slate-950 shadow-md ring-2 ring-white'
                          : isDone
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {partNumber}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {currentQ ? (
            <div key={currentIndex} className="max-w-3xl mx-auto w-full space-y-5">
              {/* Standardized MoET Part Header */}
              {(() => {
                const secMeta = sectionMetaByIndex.get(currentIndex);
                if (!secMeta) return null;
                return (
                  <div className="px-4 py-2.5 rounded-xl bg-indigo-950/60 border border-indigo-500/30">
                    <div className="text-xs sm:text-sm font-bold text-indigo-200">
                      {secMeta.title}
                    </div>
                    <div className="text-[11px] sm:text-xs italic text-slate-300 mt-0.5">
                      {secMeta.instruction}
                    </div>
                  </div>
                );
              })()}

              {/* Question Meta */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-extrabold text-xs shrink-0">
                    {sectionMetaByIndex.get(currentIndex)
                      ? `${sectionMetaByIndex.get(currentIndex)!.shortLabel} • Câu ${sectionMetaByIndex.get(currentIndex)!.partNumber} / ${sectionMetaByIndex.get(currentIndex)!.partTotal}`
                      : `Câu ${currentIndex + 1} / ${examQuestions.length}`}
                  </span>
                  <span className="text-xs font-semibold text-slate-300 truncate">
                    {currentQ.type === 'mcq' && 'Trắc nghiệm 4 lựa chọn'}
                    {currentQ.type === 'true_false' && 'Trắc nghiệm Đúng / Sai'}
                    {currentQ.type === 'short_answer' && 'Trả lời ngắn / Điền số'}
                    {currentQ.type === 'essay' && 'Tự luận'}
                  </span>
                  {currentQ.isRealLife && (
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold shrink-0">
                      Ứng dụng thực tế 🌍
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setFlagged((prev) => ({ ...prev, [currentQ.id]: !prev[currentQ.id] }))
                  }
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border transition cursor-pointer shrink-0 ${
                    flagged[currentQ.id]
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{flagged[currentQ.id] ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}</span>
                  <span className="sm:hidden">{flagged[currentQ.id] ? 'Đã dấu' : 'Đánh dấu'}</span>
                </button>
              </div>

              {/* Question Prompt */}
              <div className="text-[15px] sm:text-base text-white font-medium leading-relaxed bg-slate-950/70 p-4 sm:p-5 rounded-2xl border border-slate-800 max-w-full overflow-x-auto">
                <MathView text={currentQ.prompt} images={currentQ.images} />
                <QuestionImagesBlock question={currentQ} className="mt-3" />
              </div>

              {/* Answers Input by Type */}
              {/* 1. MCQ */}
              {currentQ.type === 'mcq' && currentQ.options && (
                <div className="space-y-3">
                  <div className="text-xs text-slate-300 font-semibold uppercase tracking-wider">
                    Chọn một phương án đúng nhất:
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {currentQ.options.map((opt, optIdx) => {
                      const isSelected =
                        answers[currentQ.id]?.selectedOption === optIdx;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectMCQ(currentQ.id, optIdx)}
                          className={`p-3.5 sm:p-4 rounded-xl border text-left text-[15px] sm:text-base font-medium transition flex items-center justify-between gap-3 cursor-pointer ${
                            isSelected
                              ? 'bg-blue-600 text-white border-blue-500 shadow-lg ring-2 ring-blue-400/30'
                              : 'bg-slate-950/50 border-slate-800 text-slate-200 hover:bg-slate-800/60'
                          }`}
                        >
                          <div className="min-w-0 max-w-full overflow-x-auto pr-2">
                            <MathView text={opt} images={currentQ.images} />
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'border-white bg-white text-blue-600'
                                : 'border-slate-600'
                            }`}
                          >
                            {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
              {/* 2. True / False */}
              {currentQ.type === 'true_false' && currentQ.tfStatements && (
                <div className="space-y-3">
                  <div className="text-xs text-slate-300 font-semibold uppercase tracking-wider">
                    Đánh giá tính Đúng / Sai của từng mệnh đề sau:
                  </div>
                  <div className="space-y-2.5">
                    {currentQ.tfStatements.map((stmt, sIdx) => {
                      const letter = String.fromCharCode(97 + sIdx);
                      const currentVal = answers[currentQ.id]?.tfSelections?.[stmt.id];

                      return (
                        <div
                          key={stmt.id}
                          className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-2.5 max-w-xl min-w-0 text-[15px] sm:text-base text-slate-200">
                            <span className="font-bold text-amber-400 shrink-0">{letter})</span>
                            <MathView text={stmt.statement} images={currentQ.images} />
                          </div>
                          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                            <button
                              type="button"
                              onClick={() => handleSelectTF(currentQ.id, stmt.id, true)}
                              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                                currentVal === true
                                  ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                              }`}
                            >
                              ĐÚNG
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSelectTF(currentQ.id, stmt.id, false)}
                              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                                currentVal === false
                                  ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800'
                              }`}
                            >
                              SAI
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Short Answer */}
              {currentQ.type === 'short_answer' && (
                <div className="space-y-3">
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Điền kết quả vào ô bên dưới:
                  </div>
                  <input
                    type="text"
                    value={answers[currentQ.id]?.shortAnswerText || ''}
                    onChange={(e) => handleUpdateShort(currentQ.id, e.target.value)}
                    placeholder="Nhập giá trị số (ví dụ: 12 hoặc -3/4 hoặc 5.5)..."
                    className="w-full max-w-md px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-white font-mono text-base focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <p className="text-[11px] text-slate-400">
                    💡 Chỉ nhập số hoặc phân số tối giản (vd: 720, 6, 40).
                  </p>
                </div>
              )}

              {/* 4. Essay */}
              {currentQ.type === 'essay' && (
                <div className="space-y-3">
                  <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Trình bày bài làm tự luận của bạn:
                  </div>
                  <textarea
                    rows={6}
                    value={answers[currentQ.id]?.essayAnswerText || ''}
                    onChange={(e) => handleUpdateEssay(currentQ.id, e.target.value)}
                    placeholder="Trình bày lời giải tự luận của bạn tại đây..."
                    className="w-full p-4 bg-slate-950 border border-slate-700 rounded-xl text-white text-base leading-relaxed focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <p className="text-[11px] text-slate-400">
                    Bài làm tự luận của bạn sẽ được ghi nhận và tổng hợp điểm sau khi nộp bài.
                  </p>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl text-xs font-semibold text-white transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Câu trước</span>
                </button>

                <span className="text-xs text-slate-500">
                  {currentIndex + 1} / {examQuestions.length}
                </span>

                <button
                  type="button"
                  disabled={currentIndex === examQuestions.length - 1}
                  onClick={() => setCurrentIndex((i) => Math.min(examQuestions.length - 1, i + 1))}
                  className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-xl text-xs font-semibold text-white transition"
                >
                  <span>Câu tiếp theo</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 text-xs">
              Đang tải danh sách câu hỏi...
            </div>
          )}
        </div>
      </div>

      {/* Warning Anti-Cheat Modal */}
      {showWarningModal && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-slate-900 border-2 border-rose-500 rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl text-center space-y-4">
            <div className="w-14 h-14 bg-rose-500/20 border border-rose-500 rounded-2xl flex items-center justify-center mx-auto text-rose-500">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-black text-rose-400">LƯU Ý KHI LÀM BÀI</h3>
            <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line text-left bg-slate-950 p-4 rounded-xl border border-slate-800">
              {warningMessage}
            </p>
            <button
              type="button"
              onClick={() => setShowWarningModal(false)}
              className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl shadow-lg transition"
            >
              Đã hiểu, tiếp tục làm bài
            </button>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl space-y-4">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-2xl flex items-center justify-center mx-auto">
                <Send className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Xác Nhận Nộp Bài Thi</h3>
              <p className="text-xs text-slate-300">
                Bạn đã hoàn thành <strong className="text-amber-400">{answeredCount}</strong> /{' '}
                <strong>{examQuestions.length}</strong> câu hỏi.
              </p>
            </div>

            {answeredCount < examQuestions.length && (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  Vẫn còn {examQuestions.length - answeredCount} câu chưa trả lời. Bạn có chắc chắn
                  muốn nộp ngay không?
                </span>
              </div>
            )}

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition"
              >
                Tiếp tục làm bài
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSubmitConfirm(false);
                  handleSubmitExam('completed');
                }}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl shadow-md transition"
              >
                Đồng ý nộp bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
