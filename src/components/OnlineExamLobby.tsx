import React, { useEffect, useState } from 'react';
import {
  ExamConfig,
  ExamRoomParticipant,
  OnlineExamRoom,
  Question,
  SavedOnlineExamDraft,
  StudentInfo,
} from '../types/math';
import {
  clearOnlineExamDraft,
  computeEffectiveRemainingSeconds,
  getEffectiveRoomStatus,
  getExamRoomByCode,
  getExamRoomSourceQuestions,
  getOnlineExamDraft,
  isRoomEffectivelyClosed,
  joinOnlineExamRoom,
  markParticipantStarted,
  normalizeRoomCode,
  roomToExamConfig,
  subscribeExamRoomByCode,
} from '../services/onlineExamService';
import { buildExamQuestions, getExamScopeLabel } from '../services/examGenerator';
import {
  buildVariantFromSourcePool,
  pickRandomVariantCode,
} from '../services/examMixerService';
import { normalizeClassName } from '../contexts/AuthContext';
import { SYSTEM_BRAND_NAME } from '../utils/branding';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Hash,
  KeyRound,
  Loader2,
  PlayCircle,
  Radio,
  School,
  ShieldAlert,
  ShieldOff,
  User,
  X,
} from 'lucide-react';

interface OnlineExamLobbyProps {
  studentInfo: StudentInfo;
  onSaveStudentInfo: (info: StudentInfo) => void;
  initialRoomCode?: string;
  onConsumeInitialRoomCode?: () => void;
  onLaunchExam: (payload: {
    config: ExamConfig;
    studentInfo: StudentInfo;
    room: OnlineExamRoom;
    participant: ExamRoomParticipant;
    remainingSeconds: number;
    resumeDraft?: SavedOnlineExamDraft | null;
  }) => void;
  onAutoSubmitExpiredDraft?: (draft: SavedOnlineExamDraft, reason: string) => void;
}

function formatCountdownHMS(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(
      secs
    ).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const OnlineExamLobby: React.FC<OnlineExamLobbyProps> = ({
  studentInfo,
  onSaveStudentInfo,
  initialRoomCode = '',
  onConsumeInitialRoomCode,
  onLaunchExam,
  onAutoSubmitExpiredDraft,
}) => {
  const [codeInput, setCodeInput] = useState(normalizeRoomCode(initialRoomCode));
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Active room modal state
  const [foundRoom, setFoundRoom] = useState<OnlineExamRoom | null>(null);
  const [fullName, setFullName] = useState(studentInfo.fullName || '');
  const [className, setClassName] = useState(studentInfo.className || '');
  const [studentCode, setStudentCode] = useState(studentInfo.studentId || '');
  const [joinError, setJoinError] = useState<string | null>(null);
  const [isJoining, setIsJoining] = useState(false);

  // Joined waiting room state
  const [joinedParticipant, setJoinedParticipant] = useState<ExamRoomParticipant | null>(null);
  const [joinedStudentInfo, setJoinedStudentInfo] = useState<StudentInfo | null>(null);
  const [roomSourceQuestions, setRoomSourceQuestions] = useState<Question[]>([]);
  const [pendingDraft, setPendingDraft] = useState<SavedOnlineExamDraft | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [hasLaunched, setHasLaunched] = useState(false);

  // Sync student defaults when modal opens or studentInfo updates
  useEffect(() => {
    if (!foundRoom) {
      setFullName(studentInfo.fullName || '');
      setClassName(studentInfo.className || '');
      setStudentCode(studentInfo.studentId || '');
      setPendingDraft(null);
    }
  }, [studentInfo, foundRoom]);

  const handleLookupRoom = async (rawCode: string) => {
    const clean = normalizeRoomCode(rawCode);
    setCodeInput(clean);
    setLookupError(null);
    setJoinError(null);

    if (clean.length !== 6) {
      setLookupError('Mã phòng thi phải gồm đúng 6 ký tự (chữ cái hoặc số).');
      return;
    }

    setLookupLoading(true);
    try {
      const room = await getExamRoomByCode(clean);
      if (!room) {
        setLookupError(`Không tìm thấy phòng thi với mã "${clean}". Vui lòng kiểm tra lại.`);
        return;
      }
      setFoundRoom(room);
      setJoinedParticipant(null);
      setHasLaunched(false);
      const existingDraft = getOnlineExamDraft(clean);
      if (existingDraft) {
        const closed = isRoomEffectivelyClosed(room);
        const rem = computeEffectiveRemainingSeconds(room, Date.now(), existingDraft.startedAtMs);
        if (!closed && rem > 0) {
          setPendingDraft(existingDraft);
        } else {
          if (onAutoSubmitExpiredDraft) {
            onAutoSubmitExpiredDraft(
              {
                ...existingDraft,
                config: {
                  ...existingDraft.config,
                  allowAnswerReview: Boolean(room.allowAnswerReview),
                },
              },
              closed
                ? 'Phòng thi đã kết thúc — hệ thống đã tự động nộp bài và chấm điểm.'
                : 'Đã hết thời gian làm bài — hệ thống đã tự động nộp bài và chấm điểm.'
            );
          } else {
            clearOnlineExamDraft(clean);
          }
          setPendingDraft(null);
        }
      } else {
        setPendingDraft(null);
      }
      if (room.hasCustomSource) {
        const src = await getExamRoomSourceQuestions(clean);
        setRoomSourceQuestions(src);
      } else {
        setRoomSourceQuestions([]);
      }
    } catch (err) {
      console.error('Lookup room error:', err);
      setLookupError('Không thể kết nối đến máy chủ phòng thi lúc này. Vui lòng thử lại.');
    } finally {
      setLookupLoading(false);
    }
  };

  // Auto-open room when arriving via ?room=XXXXXX URL
  useEffect(() => {
    const clean = normalizeRoomCode(initialRoomCode);
    if (clean.length === 6) {
      setCodeInput(clean);
      handleLookupRoom(clean);
      if (onConsumeInitialRoomCode) onConsumeInitialRoomCode();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialRoomCode]);

  // Live listener on foundRoom while in entry/waiting lobby
  useEffect(() => {
    if (!foundRoom) return;
    const unsub = subscribeExamRoomByCode(foundRoom.roomCode, (updated) => {
      if (updated) {
        setFoundRoom(updated);
      }
    });
    return () => unsub();
  }, [foundRoom?.roomCode]);

  // 1-second clock tick for countdown display & scheduled auto-start
  useEffect(() => {
    if (!foundRoom) return;
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [foundRoom]);

  // Auto-submit pending draft immediately if its remaining time hits 0 while waiting in lobby
  useEffect(() => {
    if (!foundRoom || !pendingDraft || hasLaunched) return;
    const closed = isRoomEffectivelyClosed(foundRoom, nowMs);
    const rem = computeEffectiveRemainingSeconds(foundRoom, nowMs, pendingDraft.startedAtMs);
    if (closed || rem <= 0) {
      setPendingDraft(null);
      if (onAutoSubmitExpiredDraft) {
        onAutoSubmitExpiredDraft(
          {
            ...pendingDraft,
            config: {
              ...pendingDraft.config,
              allowAnswerReview: Boolean(foundRoom.allowAnswerReview),
            },
          },
          closed
            ? 'Phòng thi đã kết thúc — hệ thống đã tự động nộp bài và chấm điểm.'
            : 'Đã hết thời gian làm bài — hệ thống đã tự động nộp bài và chấm điểm.'
        );
      } else {
        clearOnlineExamDraft(foundRoom.roomCode);
      }
    }
  }, [foundRoom, pendingDraft, nowMs, hasLaunched, onAutoSubmitExpiredDraft]);

  // Auto-launch ExamRoom when participant is waiting and room becomes active/open
  useEffect(() => {
    if (!foundRoom || !joinedParticipant || !joinedStudentInfo || hasLaunched) return;

    const effectiveStatus = getEffectiveRoomStatus(foundRoom, nowMs);

    if (effectiveStatus === 'active') {
      const remainingSeconds = computeEffectiveRemainingSeconds(foundRoom, nowMs, nowMs);
      if (remainingSeconds <= 5) {
        return;
      }
      setHasLaunched(true);
      const assignedCode = joinedParticipant.assignedVariantCode || foundRoom.examCode;
      void (async () => {
        let srcQs = roomSourceQuestions;
        if (foundRoom.hasCustomSource && srcQs.length === 0) {
          srcQs = await getExamRoomSourceQuestions(foundRoom.roomCode);
          setRoomSourceQuestions(srcQs);
        }
        const baseCfg = roomToExamConfig(foundRoom, joinedParticipant.participantId, assignedCode);
        const variantQs =
          foundRoom.hasCustomSource && srcQs.length > 0
            ? buildVariantFromSourcePool(srcQs, baseCfg)
            : buildExamQuestions(baseCfg);
        const launchCfg =
          foundRoom.hasCustomSource && variantQs.length > 0
            ? roomToExamConfig(foundRoom, joinedParticipant.participantId, assignedCode, variantQs)
            : baseCfg;
        markParticipantStarted(
          foundRoom.roomCode,
          joinedParticipant.participantId,
          variantQs.length,
          nowMs
        ).catch(() => {});
        onLaunchExam({
          config: launchCfg,
          studentInfo: joinedStudentInfo,
          room: foundRoom,
          participant: joinedParticipant,
          remainingSeconds,
        });
      })();
    }
  }, [
    foundRoom,
    joinedParticipant,
    joinedStudentInfo,
    roomSourceQuestions,
    nowMs,
    hasLaunched,
    onLaunchExam,
  ]);

  const handleJoinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!foundRoom) return;
    setJoinError(null);

    const trimmedName = fullName.trim();
    const rawCls = className.trim();
    const isFreeClass =
      rawCls.toLowerCase() === 'tự do' || rawCls.toLowerCase() === 'tu do';
    const normClass = isFreeClass ? 'Tự do' : normalizeClassName(rawCls);
    if (!trimmedName) {
      setJoinError('Vui lòng nhập Họ và tên học sinh.');
      return;
    }
    if (!normClass) {
      setJoinError('Vui lòng nhập Lớp học (ví dụ: 10A1 hoặc Tự do).');
      return;
    }

    if (
      foundRoom.targetClasses.length > 0 &&
      !foundRoom.targetClasses.map(normalizeClassName).includes(normClass)
    ) {
      setJoinError(
        `Phòng thi này chỉ áp dụng cho lớp: ${foundRoom.targetClasses.join(
          ', '
        )}. Lớp "${normClass}" không nằm trong danh sách.`
      );
      return;
    }

    const now = Date.now();
    if (isRoomEffectivelyClosed(foundRoom, now)) {
      setJoinError('Phòng thi này đã kết thúc hoặc quá hạn đóng đề.');
      return;
    }

    const keepsVerifiedIdentity = Boolean(
      studentInfo.verified &&
        !studentInfo.isGuest &&
        studentInfo.fullName.trim() === trimmedName &&
        normalizeClassName(studentInfo.className) === normClass
    );

    const updatedInfo: StudentInfo = {
      fullName: trimmedName,
      className: normClass,
      studentId: studentCode.trim() || `TD-${Math.floor(1000 + Math.random() * 9000)}`,
      ...(keepsVerifiedIdentity && studentInfo.studentDocId
        ? { studentDocId: studentInfo.studentDocId }
        : {}),
      registeredAt: studentInfo.registeredAt || new Date().toISOString(),
      verified: keepsVerifiedIdentity,
      isGuest: !keepsVerifiedIdentity,
    };
    onSaveStudentInfo(updatedInfo);

    const isAlreadyActive = getEffectiveRoomStatus(foundRoom, now) === 'active';

    // If same student has an unfinished in-progress draft in this active room, restore it without resetting their timer
    if (
      isAlreadyActive &&
      pendingDraft &&
      pendingDraft.studentInfo.fullName.trim().toLowerCase() === trimmedName.toLowerCase() &&
      normalizeClassName(pendingDraft.studentInfo.className) === normClass
    ) {
      const resumedRemaining = computeEffectiveRemainingSeconds(
        foundRoom,
        now,
        pendingDraft.startedAtMs
      );
      if (resumedRemaining > 0) {
        setHasLaunched(true);
        const syncedDraft: SavedOnlineExamDraft = {
          ...pendingDraft,
          config: {
            ...pendingDraft.config,
            allowAnswerReview: Boolean(foundRoom.allowAnswerReview),
          },
        };
        onLaunchExam({
          config: syncedDraft.config,
          studentInfo: syncedDraft.studentInfo,
          room: foundRoom,
          participant: {
            participantId: pendingDraft.participantId,
            roomCode: foundRoom.roomCode,
            teacherUid: foundRoom.ownerId,
            ownerUid: '',
            clientKey: '',
            studentName: pendingDraft.studentInfo.fullName,
            studentClass: pendingDraft.studentInfo.className,
            studentCode: pendingDraft.studentInfo.studentId,
            assignedVariantCode: pendingDraft.config.examCode,
            status: 'in_progress',
            answeredCount: Object.keys(pendingDraft.answers).length,
            totalQuestions: pendingDraft.questions.length,
            violationCount: pendingDraft.violationCount,
            totalScore: 0,
            maxScore: 10,
            mcqScore: 0,
            tfScore: 0,
            shortScore: 0,
            essayScore: 0,
            durationSeconds: 0,
            joinedAtMs: pendingDraft.startedAtMs,
            startedAtMs: pendingDraft.startedAtMs,
            submittedAtMs: 0,
          },
          remainingSeconds: resumedRemaining,
          resumeDraft: pendingDraft,
        });
        return;
      }
    }

    clearOnlineExamDraft(foundRoom.roomCode);
    setPendingDraft(null);

    const chosenVariantCode =
      foundRoom.variantCodes && foundRoom.variantCodes.length > 0
        ? pickRandomVariantCode(foundRoom.variantCodes)
        : foundRoom.examCode;

    setIsJoining(true);
    try {
      let srcQs = roomSourceQuestions;
      if (foundRoom.hasCustomSource && srcQs.length === 0) {
        srcQs = await getExamRoomSourceQuestions(foundRoom.roomCode);
        setRoomSourceQuestions(srcQs);
      }

      const baseCfg = roomToExamConfig(foundRoom, undefined, chosenVariantCode);
      const variantQuestions =
        foundRoom.hasCustomSource && srcQs.length > 0
          ? buildVariantFromSourcePool(srcQs, baseCfg)
          : buildExamQuestions(baseCfg);
      const totalQuestions = variantQuestions.length;

      const participant = await joinOnlineExamRoom({
        room: foundRoom,
        studentInfo: updatedInfo,
        totalQuestions,
        initialStatus: isAlreadyActive ? 'in_progress' : 'waiting',
        assignedVariantCode: chosenVariantCode,
      });

      if (isAlreadyActive) {
        const remainingSeconds = computeEffectiveRemainingSeconds(foundRoom, now, now);
        if (remainingSeconds <= 5) {
          setJoinError('Phòng thi này đã đến giờ đóng đề.');
          return;
        }
        setHasLaunched(true);
        const launchCfg = roomToExamConfig(
          foundRoom,
          participant.participantId,
          chosenVariantCode,
          foundRoom.hasCustomSource && variantQuestions.length > 0 ? variantQuestions : undefined
        );
        onLaunchExam({
          config: launchCfg,
          studentInfo: updatedInfo,
          room: foundRoom,
          participant,
          remainingSeconds,
        });
      } else {
        setJoinedStudentInfo(updatedInfo);
        setJoinedParticipant(participant);
      }
    } catch (err) {
      console.error('Join online exam room failed:', err);
      setJoinError('Không thể tham gia phòng thi lúc này. Vui lòng thử lại.');
    } finally {
      setIsJoining(false);
    }
  };

  const handleResumePendingDraft = () => {
    if (!foundRoom || !pendingDraft) return;
    const now = Date.now();
    const remainingSeconds = computeEffectiveRemainingSeconds(
      foundRoom,
      now,
      pendingDraft.startedAtMs
    );
    if (remainingSeconds <= 0 || roomIsEnded) {
      const draftToSubmit = pendingDraft;
      setPendingDraft(null);
      if (onAutoSubmitExpiredDraft) {
        onAutoSubmitExpiredDraft(
          {
            ...draftToSubmit,
            config: {
              ...draftToSubmit.config,
              allowAnswerReview: Boolean(foundRoom.allowAnswerReview),
            },
          },
          roomIsEnded
            ? 'Phòng thi đã kết thúc — hệ thống đã tự động nộp bài và chấm điểm.'
            : 'Đã hết thời gian làm bài — hệ thống đã tự động nộp bài và chấm điểm.'
        );
      } else {
        clearOnlineExamDraft(foundRoom.roomCode);
        setJoinError('Phiên làm bài trước đã hết thời gian hoặc phòng thi đã đóng.');
      }
      return;
    }
    setHasLaunched(true);
    const syncedDraft: SavedOnlineExamDraft = {
      ...pendingDraft,
      config: {
        ...pendingDraft.config,
        allowAnswerReview: Boolean(foundRoom.allowAnswerReview),
      },
    };
    onLaunchExam({
      config: syncedDraft.config,
      studentInfo: syncedDraft.studentInfo,
      room: foundRoom,
      participant: {
        participantId: pendingDraft.participantId,
        roomCode: foundRoom.roomCode,
        teacherUid: foundRoom.ownerId,
        ownerUid: '',
        clientKey: '',
        studentName: pendingDraft.studentInfo.fullName,
        studentClass: pendingDraft.studentInfo.className,
        studentCode: pendingDraft.studentInfo.studentId,
        assignedVariantCode: pendingDraft.config.examCode,
        status: 'in_progress',
        answeredCount: Object.keys(pendingDraft.answers).length,
        totalQuestions: pendingDraft.questions.length,
        violationCount: pendingDraft.violationCount,
        totalScore: 0,
        maxScore: 10,
        mcqScore: 0,
        tfScore: 0,
        shortScore: 0,
        essayScore: 0,
        durationSeconds: 0,
        joinedAtMs: pendingDraft.startedAtMs,
        startedAtMs: pendingDraft.startedAtMs,
        submittedAtMs: 0,
      },
      remainingSeconds,
      resumeDraft: pendingDraft,
    });
  };

  const closeModal = () => {
    setFoundRoom(null);
    setJoinedParticipant(null);
    setJoinedStudentInfo(null);
    setRoomSourceQuestions([]);
    setPendingDraft(null);
    setJoinError(null);
    setHasLaunched(false);
  };

  const roomIsEnded = foundRoom ? isRoomEffectivelyClosed(foundRoom, nowMs) : false;

  const msUntilOpen =
    foundRoom && foundRoom.startMode === 'scheduled' && foundRoom.openAtMs > nowMs
      ? foundRoom.openAtMs - nowMs
      : 0;

  return (
    <>
      {/* Prominent Room Code Entry Banner */}
      <div className="bg-linear-to-r from-blue-700 via-indigo-700 to-slate-900 rounded-2xl p-4 sm:p-5 text-white shadow-sm border border-blue-500/30">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>Phòng kiểm tra Online có mã số</span>
            </div>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
              Tham gia bài kiểm tra trực tuyến từ Giáo viên
            </h2>
            <p className="text-xs text-blue-100/90 max-w-xl">
              Nhập mã phòng 6 ký tự do giáo viên cung cấp để vào phòng chờ đếm ngược và làm bài
              tính giờ theo thời gian thực.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLookupRoom(codeInput);
            }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0"
          >
            <div className="relative">
              <KeyRound className="w-4 h-4 text-blue-300 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                maxLength={6}
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(normalizeRoomCode(e.target.value));
                  if (lookupError) setLookupError(null);
                }}
                placeholder="NHẬP MÃ 6 KÝ TỰ"
                aria-label="Nhập mã phòng thi"
                className="w-full sm:w-52 pl-10 pr-3.5 py-2.5 rounded-xl bg-white text-slate-950 font-mono font-black text-sm tracking-[0.2em] placeholder:tracking-normal placeholder:font-sans placeholder:font-semibold placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 uppercase"
              />
            </div>

            <button
              type="submit"
              disabled={lookupLoading}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-70 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition cursor-pointer whitespace-nowrap"
            >
              {lookupLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
              <span>{lookupLoading ? 'Đang tìm...' : 'Vào phòng thi'}</span>
            </button>
          </form>
        </div>

        {lookupError && (
          <div className="mt-3 p-2.5 rounded-xl bg-rose-950/60 border border-rose-400/50 text-rose-100 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-300 shrink-0" />
            <span>{lookupError}</span>
          </div>
        )}
      </div>

      {/* Room Entry / Waiting Countdown Modal */}
      {foundRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in duration-200">
            {/* Header */}
            <div className="bg-slate-950 p-5 sm:p-6 text-white relative">
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-4 right-4 p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition cursor-pointer"
                aria-label="Đóng phòng thi"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2.5 mb-2">
                <span className="font-mono font-black text-sm tracking-[0.2em] bg-blue-600 px-3 py-1 rounded-xl">
                  {foundRoom.roomCode}
                </span>
                <span className="text-[11px] font-semibold text-amber-300">
                  {foundRoom.durationMinutes} phút
                </span>
              </div>

              <h3 className="text-lg font-extrabold tracking-tight pr-8">{foundRoom.title}</h3>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-blue-400" />
                  {foundRoom.teacherName || SYSTEM_BRAND_NAME}
                  {foundRoom.schoolName ? ` · ${foundRoom.schoolName}` : ''}
                </span>
                <span>•</span>
                <span>{getExamScopeLabel(roomToExamConfig(foundRoom))}</span>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6">
              {roomIsEnded ? (
                <div className="text-center space-y-4 py-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto">
                    <Clock className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-extrabold text-slate-900">
                      Phòng kiểm tra đã kết thúc
                    </h4>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                      Giáo viên đã đóng phòng thi này hoặc đã hết khung giờ làm bài quy định.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                  >
                    Đóng lại
                  </button>
                </div>
              ) : joinedParticipant && joinedStudentInfo ? (
                /* Waiting Screen with Live Countdown / Teacher Trigger */
                <div className="text-center space-y-5 py-2">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>
                        Đã vào phòng chờ: {joinedStudentInfo.fullName} ({joinedStudentInfo.className})
                      </span>
                    </div>
                    {joinedParticipant.assignedVariantCode && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-mono font-extrabold">
                        Mã đề được phát: {joinedParticipant.assignedVariantCode}
                      </span>
                    )}
                  </div>

                  {foundRoom.startMode === 'scheduled' && msUntilOpen > 0 ? (
                    <div className="p-6 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                        Chưa đến giờ mở đề · Đếm ngược tự động vào thi
                      </div>
                      <div className="font-mono text-4xl font-black text-blue-950 tracking-wider tabular-nums">
                        {formatCountdownHMS(msUntilOpen)}
                      </div>
                      <div className="text-[11px] text-blue-700">
                        Mở đề lúc{' '}
                        <strong>
                          {new Date(foundRoom.openAtMs).toLocaleString('vi-VN')}
                        </strong>
                        . Hệ thống sẽ tự động mở bài thi ngay khi đồng hồ về 00:00.
                      </div>
                    </div>
                  ) : (
                    <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 space-y-3">
                      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                        <Radio className="w-6 h-6 animate-pulse" />
                      </div>
                      <div className="text-sm font-extrabold text-amber-950">
                        Đang chờ Giáo viên bấm nút "Bắt đầu"
                      </div>
                      <p className="text-xs text-amber-900/80 leading-relaxed max-w-sm mx-auto">
                        Vui lòng giữ nguyên màn hình này. Ngay khi Giáo viên bấm Bắt đầu, toàn bộ
                        học sinh trong phòng sẽ tự động vào làm bài cùng một lúc.
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-center gap-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      {foundRoom.antiCheatEnabled ? (
                        <>
                          <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                          Bật chống chuyển tab (tối đa {foundRoom.maxViolations} lần)
                        </>
                      ) : (
                        <>
                          <ShieldOff className="w-3.5 h-3.5 text-slate-400" />
                          Chế độ không khóa chuyển tab
                        </>
                      )}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline cursor-pointer"
                  >
                    Rời phòng chờ
                  </button>
                </div>
              ) : (
                /* Step 1: Student Identification Form */
                <form onSubmit={handleJoinSubmit} className="space-y-4">
                  {/* Room Metadata Summary */}
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-700">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Lớp áp dụng:</span>
                      <strong className="text-slate-900">
                        {foundRoom.targetClasses.length > 0
                          ? foundRoom.targetClasses.join(', ')
                          : 'Tất cả các lớp'}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500">Trạng thái phòng:</span>
                      <strong className="text-blue-700 text-right">
                        {foundRoom.startMode === 'scheduled' && msUntilOpen > 0
                          ? `Mở sau ${formatCountdownHMS(msUntilOpen)}`
                          : getEffectiveRoomStatus(foundRoom, nowMs) === 'waiting'
                            ? 'Đang mở phòng chờ (chờ GV bắt đầu)'
                            : foundRoom.startMode === 'scheduled' && foundRoom.closeAtMs > 0
                              ? `Đang mở — Đóng lúc ${new Date(foundRoom.closeAtMs).toLocaleString(
                                  'vi-VN',
                                  {
                                    day: '2-digit',
                                    month: '2-digit',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                  }
                                )}`
                              : 'Đang mở — Có thể vào làm bài ngay'}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Giám sát chuyển tab:</span>
                      <strong>
                        {foundRoom.antiCheatEnabled
                          ? `Bật (khóa sau >${foundRoom.maxViolations} lần)`
                          : 'Tắt'}
                      </strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Xem đáp án sau nộp:</span>
                      <strong
                        className={foundRoom.allowAnswerReview ? 'text-emerald-700' : 'text-slate-700'}
                      >
                        {foundRoom.allowAnswerReview
                          ? 'Cho phép đối chiếu đáp án'
                          : 'Không cho phép (chỉ báo điểm)'}
                      </strong>
                    </div>
                  </div>

                  {pendingDraft && (
                    <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 space-y-2.5 text-xs text-amber-950">
                      <div className="font-extrabold flex items-center justify-between gap-2">
                        <span>Phát hiện bài làm chưa nộp từ kết nối trước</span>
                        <span className="font-mono font-black text-amber-800 bg-amber-100 px-2 py-0.5 rounded-lg">
                          Còn{' '}
                          {formatCountdownHMS(
                            computeEffectiveRemainingSeconds(
                              foundRoom,
                              nowMs,
                              pendingDraft.startedAtMs
                            ) * 1000
                          )}
                        </span>
                      </div>
                      <p className="text-[11px] text-amber-900 leading-relaxed">
                        Học sinh <strong>{pendingDraft.studentInfo.fullName}</strong> (Lớp{' '}
                        <strong>{pendingDraft.studentInfo.className}</strong>) · Đã chọn{' '}
                        <strong>
                          {Object.keys(pendingDraft.answers).length}/{pendingDraft.questions.length}
                        </strong>{' '}
                        câu. Tiếp tục để không bị mất đáp án và giữ đúng thời gian còn lại.
                      </p>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={handleResumePendingDraft}
                          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-xs transition cursor-pointer"
                        >
                          Tiếp tục làm bài
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            clearOnlineExamDraft(foundRoom.roomCode);
                            setPendingDraft(null);
                          }}
                          className="px-3 py-2 rounded-xl bg-white border border-amber-300 hover:bg-amber-100 text-amber-900 font-semibold text-xs transition cursor-pointer"
                        >
                          Bỏ bài dở, làm lượt mới
                        </button>
                      </div>
                    </div>
                  )}

                  {studentInfo.verified && !studentInfo.isGuest ? (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
                      Đã xác thực tài khoản học sinh: <strong>{studentInfo.fullName}</strong> (Mã
                      HS: <strong className="font-mono">{studentInfo.studentId}</strong> · Lớp{' '}
                      <strong>{studentInfo.className}</strong>).
                    </div>
                  ) : (
                    <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs leading-relaxed">
                      Học sinh tự do hoặc chưa có trong danh sách lớp chỉ cần khai báo{' '}
                      <strong>Họ tên</strong> và <strong>Lớp</strong> bên dưới để vào thi (
                      <strong>không cần mật khẩu</strong>).
                    </div>
                  )}

                  <div className="text-[11px] text-slate-500 leading-relaxed">
                    Thời gian <strong>{foundRoom.durationMinutes} phút</strong> được tính từ lúc bạn bắt đầu vào làm bài và tự lưu phòng khi mất mạng.{' '}
                    {foundRoom.startMode === 'scheduled' && foundRoom.closeAtMs > 0
                      ? `Link thi sẽ tự đóng lúc ${new Date(foundRoom.closeAtMs).toLocaleString('vi-VN')}.`
                      : 'Link thi vẫn mở để bạn vào làm hoặc ôn luyện cho đến khi Giáo viên đóng phòng.'}
                  </div>

                  {joinError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{joinError}</span>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Họ và tên học sinh <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ví dụ: Nguyễn Văn An"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Lớp học <span className="text-rose-500">*</span>
                        </label>
                        {foundRoom.targetClasses.length === 0 && (
                          <button
                            type="button"
                            onClick={() => setClassName('Tự do')}
                            className="text-[11px] font-bold text-emerald-700 hover:underline cursor-pointer"
                          >
                            Chọn Tự do
                          </button>
                        )}
                      </div>
                      <div className="relative">
                        <School className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={className}
                          onChange={(e) => setClassName(e.target.value)}
                          placeholder="VD: 10A1 hoặc Tự do"
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Mã HS / SBD (tùy chọn)
                      </label>
                      <div className="relative">
                        <Hash className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={studentCode}
                          onChange={(e) => setStudentCode(e.target.value)}
                          placeholder="VD: HS01"
                          className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      disabled={isJoining}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white text-xs font-bold shadow-md transition cursor-pointer"
                    >
                      {isJoining ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <PlayCircle className="w-4 h-4" />
                      )}
                      <span>{isJoining ? 'Đang vào phòng...' : 'Vào phòng kiểm tra'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
