import { AnGiang26 } from './AnGiang26';
import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { ExamConfig, ExamSubmission, GameScoreRecord, MixedExamRoomDraft, StudentInfo } from '../types/math';
import { StorageService } from '../services/storageService';
import { exportExamResultToPdf } from '../services/pdfExportService';
import { exportExamResultToWord } from '../services/wordExportService';
import { QuestionImporterPanel } from './QuestionImporterPanel';
import { TeacherManagementPanel } from './TeacherManagementPanel';
import { ClassroomManagementPanel } from './ClassroomManagementPanel';
import { StudyGuideView } from './StudyGuideView';
import { ExamGeneratorModal } from './ExamGeneratorModal';
import { OnlineExamTeacherPanel } from './OnlineExamTeacherPanel';
import { StudyGuideExamMixerPanel } from './StudyGuideExamMixerPanel';
import { ReferenceLibraryPanel } from './ReferenceLibraryPanel';
import { REFERENCE_LIBRARY_DOCS } from '../data/referenceLibraryData';
import { useQuestionBank } from '../services/questionBankStore';
import { SYSTEM_BRAND_NAME, getDocumentHeaderLines } from '../utils/branding';
import {
  buildConsolidatedStudentReport,
  exportConsolidatedReportToCSV,
  exportConsolidatedReportToExcel,
} from '../services/classroomService';
import {
  CloudExamRecord,
  normalizeClassName,
  parseClassList,
  useAuth,
} from '../contexts/AuthContext';
import { useDraftGuard } from '../contexts/DraftGuardContext';
import {
  ShieldCheck,
  ShieldAlert,
  Download,
  Trash2,
  Eye,
  Search,
  Filter,
  Users,
  Award,
  GraduationCap,
  CheckCircle,
  X,
  Loader2,
  FileText,
  BarChart3,
  Database,
  UserCog,
  UserCheck,
  Building2,
  MapPin,
  Briefcase,
  Save,
  RefreshCw,
  School,
  Plus,
  Check,
  Cloud,
  AlertCircle,
  ClipboardList,
  PenTool,
  ArrowLeft,
  Radio,
  Shuffle,
  Gamepad2,
  FileSpreadsheet,
  BookMarked,
  KeyRound,
  EyeOff,
} from 'lucide-react';

export type TeacherToolTab =
  | 'stats'
  | 'classes'
  | 'study_guide'
  | 'exam_builder'
  | 'study_guide_mixer'
  | 'reference_library'
  | 'online_rooms'
  | 'question_bank'
  | 'profile'
  | 'teachers';

interface TeacherDashboardProps {
  submissions: ExamSubmission[];
  onRefreshSubmissions: () => void;
  studentInfo: StudentInfo;
  onStartExam: (config: ExamConfig) => void;
  onOpenStudentModal: () => void;
  onExitWorkspace?: () => void;
  initialTool?: TeacherToolTab;
}

interface UnifiedSubmission extends ExamSubmission {
  source: 'cloud' | 'local' | 'both';
  cloudDocId?: string;
  localId?: string;
}

function cloudRecordToExamSubmission(rec: CloudExamRecord): ExamSubmission {
  return {
    id: rec.id,
    studentName: rec.studentName,
    studentClass: rec.studentClass,
    studentId: rec.studentId,
    examCode: rec.examCode,
    examTitle: rec.examTitle,
    chapterFilterName: rec.chapterFilterName,
    submittedAt: rec.submittedAt,
    durationSeconds: rec.durationSeconds,
    maxScore: rec.maxScore,
    totalScore: rec.totalScore,
    mcqScore: rec.mcqScore,
    tfScore: rec.tfScore,
    shortScore: rec.shortScore,
    essayScore: rec.essayScore,
    correctCount: rec.correctCount,
    wrongCount: rec.wrongCount,
    violationCount: rec.violationCount,
    violationLogs: [],
    status: rec.status,
    answers: {},
    questionsSnapshot: [],
    teacherBranding: rec.teacherName
      ? {
          displayName: rec.teacherName,
          schoolName: rec.schoolName || '',
          department: rec.department || '',
          address: rec.teacherAddress || '',
          isPersonalized: rec.teacherName !== SYSTEM_BRAND_NAME,
        }
      : undefined,
  };
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  submissions,
  onRefreshSubmissions,
  studentInfo,
  onStartExam,
  onOpenStudentModal,
  onExitWorkspace,
  initialTool = 'stats',
}) => {
  const {
    user,
    teacherSession,
    isAdmin,
    isTeacher,
    canAccessTeacherTools,
    managedClasses,
    classrooms,
    classStudents,
    myTeacherProfile,
    fetchCloudSubmissions,
    subscribeCloudSubmissions,
    fetchLeaderboard,
    subscribeLeaderboard,
    deleteCloudSubmission,
    updateMyManagedClasses,
    updateMyTeacherProfile,
    changeMyTeacherPassword,
    getActiveBranding,
    flushPendingCloudSync,
  } = useAuth();
  const { customQuestions } = useQuestionBank();
  const { guardNavigation } = useDraftGuard();

  // Unified Teacher Workspace tool switcher
  const [activeTool, setActiveTool] = useState<TeacherToolTab>(initialTool);
  const [draftRoomExamConfig, setDraftRoomExamConfig] = useState<ExamConfig | null>(null);
  const [draftMixedRoom, setDraftMixedRoom] = useState<MixedExamRoomDraft | null>(null);

  const handleSelectTool = (tool: TeacherToolTab) => {
    if (tool === activeTool) return;
    guardNavigation(() => setActiveTool(tool));
  };

  useEffect(() => {
    setActiveTool(initialTool);
  }, [initialTool]);

  // Personal teacher branding profile form state
  const [profileDisplayName, setProfileDisplayName] = useState('');
  const [profileSchoolName, setProfileSchoolName] = useState('');
  const [profileDepartment, setProfileDepartment] = useState('');
  const [profileAddress, setProfileAddress] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileFeedback, setProfileFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Teacher self-service password change state
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [showChangePwFields, setShowChangePwFields] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (myTeacherProfile) {
      setProfileDisplayName(myTeacherProfile.displayName || '');
      setProfileSchoolName(myTeacherProfile.schoolName || '');
      setProfileDepartment(myTeacherProfile.department || '');
      setProfileAddress(myTeacherProfile.address || '');
    } else if (teacherSession) {
      setProfileDisplayName(teacherSession.displayName || '');
    } else if (user) {
      setProfileDisplayName(user.displayName || '');
    }
  }, [myTeacherProfile, teacherSession, user]);

  // Cloud submissions & Math Arena scores state
  const [cloudSubmissions, setCloudSubmissions] = useState<CloudExamRecord[]>([]);
  const [arenaScores, setArenaScores] = useState<GameScoreRecord[]>([]);
  const [isLoadingCloud, setIsLoadingCloud] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);

  // Teacher managed classes editor state
  const [isEditingMyClasses, setIsEditingMyClasses] = useState(false);
  const [myClassesDraft, setMyClassesDraft] = useState('');
  const [isSavingClasses, setIsSavingClasses] = useState(false);
  const [classFeedback, setClassFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Filters & inspector state
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDetailSubmission, setSelectedDetailSubmission] =
    useState<UnifiedSubmission | null>(null);
  const [exportingDetailFormat, setExportingDetailFormat] = useState<'none' | 'pdf' | 'word'>(
    'none'
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Ensure non-admin cannot stay on teachers management tool
  useEffect(() => {
    if (!isAdmin && activeTool === 'teachers') {
      setActiveTool('stats');
    }
  }, [isAdmin, activeTool]);

  const loadCloudSubmissions = useCallback(async () => {
    if (!canAccessTeacherTools || (!user && !teacherSession)) return;
    setIsLoadingCloud(true);
    setCloudError(null);
    try {
      await flushPendingCloudSync().catch(() => {});
      onRefreshSubmissions();
      const [records, scores] = await Promise.all([
        fetchCloudSubmissions(),
        fetchLeaderboard().catch(() => [] as GameScoreRecord[]),
      ]);
      setCloudSubmissions(records);
      setArenaScores(scores);
    } catch (err) {
      console.error('Failed to fetch cloud exam submissions:', err);
      setCloudError('Không thể tải bảng điểm từ đám mây lúc này. Vui lòng thử làm mới lại.');
    } finally {
      setIsLoadingCloud(false);
    }
  }, [
    user,
    teacherSession,
    canAccessTeacherTools,
    flushPendingCloudSync,
    onRefreshSubmissions,
    fetchCloudSubmissions,
    fetchLeaderboard,
  ]);

  useEffect(() => {
    if (!canAccessTeacherTools || (!user && !teacherSession)) return;
    setIsLoadingCloud(true);
    setCloudError(null);

    const unsubSubs = subscribeCloudSubmissions(
      (records) => {
        setCloudSubmissions(records);
        setIsLoadingCloud(false);
      },
      (err) => {
        console.error('Live cloud exam submissions listener warning:', err);
        setCloudError('Không thể đồng bộ bảng điểm trực tiếp từ Cloud lúc này.');
        setIsLoadingCloud(false);
      }
    );

    const unsubScores = subscribeLeaderboard(
      (scores) => {
        setArenaScores(scores);
      },
      () => {
        // Fallback already handled inside subscribeLeaderboard
      }
    );

    return () => {
      unsubSubs();
      unsubScores();
    };
  }, [user, teacherSession, canAccessTeacherTools, subscribeCloudSubmissions, subscribeLeaderboard]);

  // Merge cloud submissions & local submissions respecting RBAC scope
  const mergedSubmissions = useMemo<UnifiedSubmission[]>(() => {
    const map = new Map<string, UnifiedSubmission>();
    const managedSet = new Set(managedClasses.map(normalizeClassName));

    cloudSubmissions.forEach((rec) => {
      const base = cloudRecordToExamSubmission(rec);
      const normKey = rec.id.startsWith('sub_') ? rec.id.slice(4) : rec.id;
      map.set(normKey, {
        ...base,
        source: 'cloud',
        cloudDocId: rec.id,
      });
    });

    submissions.forEach((localSub) => {
      const normCls = normalizeClassName(localSub.studentClass || '');
      if (!isAdmin && (!normCls || !managedSet.has(normCls))) {
        return;
      }
      const existing = map.get(localSub.id);
      if (existing) {
        map.set(localSub.id, {
          ...localSub,
          source: 'both',
          cloudDocId: existing.cloudDocId,
          localId: localSub.id,
        });
      } else {
        map.set(localSub.id, {
          ...localSub,
          source: 'local',
          localId: localSub.id,
        });
      }
    });

    const list = Array.from(map.values());
    list.sort((a, b) => {
      const ta = Date.parse(String(a.submittedAt || '')) || 0;
      const tb = Date.parse(String(b.submittedAt || '')) || 0;
      if (tb !== ta) return tb - ta;
      return String(b.submittedAt || '').localeCompare(String(a.submittedAt || ''));
    });
    return list;
  }, [cloudSubmissions, submissions, isAdmin, managedClasses]);

  const presetClassNames = useMemo(
    () => classrooms.map((c) => c.className),
    [classrooms]
  );

  // Distinct classes for filtering (includes default 10A/10C, custom classes, and classes with records)
  const distinctClasses = useMemo(() => {
    const set = new Set<string>();
    if (!isAdmin) {
      managedClasses.forEach((cls) => set.add(cls));
    } else {
      classrooms.forEach((c) => set.add(c.className));
    }
    mergedSubmissions.forEach((s) => {
      if (s.studentClass) set.add(normalizeClassName(s.studentClass) || s.studentClass);
    });
    if (isAdmin) {
      arenaScores.forEach((g) => {
        if (g.className) set.add(normalizeClassName(g.className) || g.className);
      });
    }
    return Array.from(set).sort();
  }, [mergedSubmissions, arenaScores, classrooms, isAdmin, managedClasses]);

  const consolidatedReportRows = useMemo(() => {
    const allowedSet = isAdmin
      ? null
      : new Set(managedClasses.map(normalizeClassName).filter(Boolean));
    return buildConsolidatedStudentReport({
      roster: classStudents,
      submissions: mergedSubmissions,
      gameScores: arenaScores,
      classFilter: selectedClass,
      allowedClasses: allowedSet,
      searchQuery,
    });
  }, [classStudents, mergedSubmissions, arenaScores, selectedClass, isAdmin, managedClasses, searchQuery]);

  // Filtered submissions
  const filteredSubmissions = useMemo(() => {
    return mergedSubmissions.filter((s) => {
      const normCls = normalizeClassName(s.studentClass || '') || s.studentClass;
      const matchClass = selectedClass === 'all' || normCls === selectedClass;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchClass;

      const matchSearch =
        s.studentName.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q) ||
        s.examCode.toLowerCase().includes(q) ||
        s.examTitle.toLowerCase().includes(q);

      return matchClass && matchSearch;
    });
  }, [mergedSubmissions, selectedClass, searchQuery]);

  // Summary Metrics
  const metrics = useMemo(() => {
    const total = filteredSubmissions.length;
    if (total === 0) {
      return { total: 0, avgScore: '0.00', passRate: 0, highRate: 0, totalViolations: 0 };
    }

    const sumScore = filteredSubmissions.reduce((acc, curr) => acc + curr.totalScore, 0);
    const passCount = filteredSubmissions.filter((s) => s.totalScore >= 5.0).length;
    const highCount = filteredSubmissions.filter((s) => s.totalScore >= 8.0).length;
    const totalViolations = filteredSubmissions.reduce((acc, curr) => acc + curr.violationCount, 0);

    return {
      total,
      avgScore: (sumScore / total).toFixed(2),
      passRate: Math.round((passCount / total) * 100),
      highRate: Math.round((highCount / total) * 100),
      totalViolations,
    };
  }, [filteredSubmissions]);

  const handleDeleteRow = async (row: UnifiedSubmission) => {
    setDeletingId(row.id);
    try {
      if (row.cloudDocId) {
        await deleteCloudSubmission(row.cloudDocId);
        setCloudSubmissions((prev) => prev.filter((c) => c.id !== row.cloudDocId));
      }
      if (row.localId) {
        StorageService.deleteSubmission(row.localId);
        onRefreshSubmissions();
      }
      setConfirmDeleteId(null);
      if (selectedDetailSubmission?.id === row.id) {
        setSelectedDetailSubmission(null);
      }
    } catch (err) {
      console.error('Delete submission error:', err);
      setCloudError('Không thể xóa bản ghi điểm này. Vui lòng thử lại.');
    } finally {
      setDeletingId(null);
    }
  };

  const handleExportExcelReport = () => {
    const classLabel = selectedClass === 'all' ? 'ToanTruong' : `Lop_${selectedClass}`;
    exportConsolidatedReportToExcel({
      rows: consolidatedReportRows,
      classLabel,
      teacherName:
        myTeacherProfile?.displayName ||
        teacherSession?.displayName ||
        user?.displayName ||
        SYSTEM_BRAND_NAME,
    });
  };

  const handleExportCSV = () => {
    if (consolidatedReportRows.length > 0) {
      const classLabel = selectedClass === 'all' ? 'ToanTruong' : `Lop_${selectedClass}`;
      exportConsolidatedReportToCSV({
        rows: consolidatedReportRows,
        classLabel,
      });
      return;
    }
    StorageService.exportToCSV(filteredSubmissions);
  };

  const handleOpenEditMyClasses = () => {
    setMyClassesDraft(managedClasses.join(', '));
    setClassFeedback(null);
    setIsEditingMyClasses(true);
  };

  const toggleMyPresetClass = (cls: string) => {
    const curr = parseClassList(myClassesDraft);
    const next = curr.includes(cls) ? curr.filter((c) => c !== cls) : [...curr, cls];
    setMyClassesDraft(next.join(', '));
  };

  const handleSaveMyClasses = async () => {
    setIsSavingClasses(true);
    setClassFeedback(null);
    try {
      const parsed = parseClassList(myClassesDraft);
      await updateMyManagedClasses(parsed);
      setIsEditingMyClasses(false);
      setClassFeedback({
        type: 'success',
        text:
          parsed.length > 0
            ? `Đã lưu danh sách lớp phụ trách: ${parsed.join(', ')}. Các bài thi mới của học sinh những lớp này sẽ tự động đồng bộ vào bảng điểm của bạn.`
            : 'Đã cập nhật danh sách lớp phụ trách (hiện chưa chọn lớp nào).',
      });
      await loadCloudSubmissions();
    } catch (err) {
      setClassFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể cập nhật danh sách lớp phụ trách.',
      });
    } finally {
      setIsSavingClasses(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileFeedback(null);
    if (!profileDisplayName.trim()) {
      setProfileFeedback({
        type: 'error',
        text: 'Vui lòng nhập Tên hiển thị (ví dụ: Thầy Nguyễn Văn A hoặc Cô Trần Thị B).',
      });
      return;
    }
    setIsSavingProfile(true);
    try {
      await updateMyTeacherProfile({
        displayName: profileDisplayName.trim(),
        schoolName: profileSchoolName.trim(),
        department: profileDepartment.trim(),
        address: profileAddress.trim(),
      });
      setProfileFeedback({
        type: 'success',
        text: 'Đã lưu thông tin cá nhân lên Firebase Firestore. Tên và đơn vị của bạn đã được đồng bộ tự động cho đề cương, đề kiểm tra, tiêu đề trang, chân trang và các lớp bạn phụ trách.',
      });
    } catch (err) {
      setProfileFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể lưu thông tin cá nhân lúc này.',
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleChangeOwnPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordFeedback(null);
    if (!currentPasswordInput.trim()) {
      setPasswordFeedback({ type: 'error', text: 'Vui lòng nhập mật khẩu hiện tại.' });
      return;
    }
    if (newPasswordInput.trim().length < 4) {
      setPasswordFeedback({
        type: 'error',
        text: 'Mật khẩu mới phải có ít nhất 4 ký tự.',
      });
      return;
    }
    if (newPasswordInput.trim() !== confirmPasswordInput.trim()) {
      setPasswordFeedback({
        type: 'error',
        text: 'Mật khẩu mới và xác nhận mật khẩu không khớp.',
      });
      return;
    }
    setIsChangingPassword(true);
    try {
      await changeMyTeacherPassword(currentPasswordInput, newPasswordInput);
      setCurrentPasswordInput('');
      setNewPasswordInput('');
      setConfirmPasswordInput('');
      setPasswordFeedback({
        type: 'success',
        text: 'Đã đổi mật khẩu đăng nhập Giáo viên thành công! Từ lần sau bạn hãy đăng nhập bằng mật khẩu mới.',
      });
    } catch (err) {
      setPasswordFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể đổi mật khẩu lúc này.',
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  if (!canAccessTeacherTools) {
    return null;
  }

  const profilePreviewLines = getDocumentHeaderLines({
    displayName:
      profileDisplayName.trim() ||
      teacherSession?.displayName ||
      user?.displayName ||
      'Giáo viên Toán 10',
    schoolName: profileSchoolName.trim(),
    department: profileDepartment.trim(),
    address: profileAddress.trim(),
    isPersonalized: true,
  });

  const allWorkspaceTools: Array<{
    id: TeacherToolTab;
    label: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
    countLabel?: string;
    adminOnly?: boolean;
  }> = [
    {
      id: 'stats',
      label: 'Quản lý điểm',
      description: isAdmin ? 'Báo cáo Kiểm tra & Trò chơi' : 'Bảng điểm lớp phụ trách',
      icon: BarChart3,
      countLabel: `${mergedSubmissions.length}`,
    },
    {
      id: 'classes',
      label: 'Quản lý Lớp & HS',
      description: 'Tạo lớp, nhập HS & mật khẩu',
      icon: School,
      countLabel: `${classrooms.length}`,
    },
    {
      id: 'study_guide',
      label: 'Tạo đề cương',
      description: 'Xuất đề cương PDF & Word',
      icon: ClipboardList,
    },
    {
      id: 'exam_builder',
      label: 'Tạo đề kiểm tra',
      description: 'Từ ngân hàng câu hỏi',
      icon: PenTool,
    },
    {
      id: 'study_guide_mixer',
      label: 'Trộn đề Đề cương',
      description: 'Tải file & trộn nhiều mã',
      icon: Shuffle,
    },
    {
      id: 'reference_library',
      label: 'Kho đề thi & Đề cương',
      description: 'Tải PDF/Word & nạp vào kho',
      icon: BookMarked,
      countLabel: `${REFERENCE_LIBRARY_DOCS.length}`,
    },
    {
      id: 'online_rooms',
      label: 'Tổ chức thi Online',
      description: 'Phòng thi có mã & live',
      icon: Radio,
    },
    {
      id: 'question_bank',
      label: 'Ngân hàng câu hỏi',
      description: 'Nhập file & quản lý kho',
      icon: Database,
      countLabel: `${customQuestions.length} riêng + 345 AG`,
    },
    {
      id: 'profile',
      label: 'Hồ sơ & Đổi mật khẩu',
      description: 'Thông tin & mật khẩu',
      icon: UserCheck,
    },
    {
      id: 'teachers',
      label: 'Quản lý Giáo viên',
      description: 'Tạo User & reset MK',
      icon: UserCog,
      adminOnly: true,
    },
  ];

  const workspaceTools = allWorkspaceTools.filter((t) => !t.adminOnly || isAdmin);

  return (
    <div className="space-y-6">
      {/* Dedicated Teacher Workspace Top Banner */}
      <div className="bg-slate-950 rounded-2xl p-5 sm:p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{isAdmin ? 'Quản trị viên (Admin)' : 'Giáo viên đã xác thực'}</span>
            <span className="text-slate-600" aria-hidden="true">·</span>
            <span className="text-slate-300 font-normal">
              {teacherSession ? `User: ${teacherSession.username}` : user?.email}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
            Không Gian Giáo Viên
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {isAdmin
              ? 'Toàn quyền tạo đề cương, tạo đề kiểm tra, quản lý ngân hàng câu hỏi & nhập đề từ file, theo dõi bảng điểm toàn trường và phân quyền đồng nghiệp.'
              : 'Dùng chung ngân hàng câu hỏi Toán 10, tạo đề cương & đề kiểm tra, nhập câu hỏi từ tệp đề thi và quản lý riêng bảng điểm các lớp phụ trách.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onExitWorkspace && (
            <button
              type="button"
              onClick={onExitWorkspace}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Về trang Học tập</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile / Tablet Tool Navigation Bar */}
      <div className="lg:hidden flex items-center gap-1.5 overflow-x-auto pb-1">
        {workspaceTools.map((tool) => {
          const Icon = tool.icon;
          const active = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => handleSelectTool(tool.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tool.label}</span>
              {tool.countLabel && (
                <span
                  className={`text-[11px] tabular-nums ${
                    active ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  ({tool.countLabel})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main 2-Column LMS Teacher Workspace */}
      <div className="flex items-start gap-6">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:block w-60 shrink-0 sticky top-20">
          <div className="bg-white rounded-2xl border border-slate-200 p-2.5 space-y-1 shadow-xs">
            <div className="px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Công cụ nghiệp vụ
            </div>

            {workspaceTools.map((tool) => {
              const Icon = tool.icon;
              const active = activeTool === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleSelectTool(tool.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{tool.label}</div>
                      <div
                        className={`text-[10px] truncate ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {tool.description}
                      </div>
                    </div>
                  </div>
                  {tool.countLabel && (
                    <span
                      className={`text-[11px] font-bold tabular-nums shrink-0 ${
                        active ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    >
                      {tool.countLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Tool Stage */}
        <div className="flex-1 min-w-0 space-y-5">
          {activeTool === 'study_guide' && (
            <StudyGuideView
              onPushToOnlineRoom={(draft) => {
                setDraftRoomExamConfig(null);
                setDraftMixedRoom(draft);
                setActiveTool('online_rooms');
              }}
            />
          )}

          {activeTool === 'exam_builder' && (
            <ExamGeneratorModal
              studentInfo={studentInfo}
              onStartExam={onStartExam}
              onOpenStudentModal={onOpenStudentModal}
              onCreateOnlineRoom={(cfg) => {
                setDraftMixedRoom(null);
                setDraftRoomExamConfig(cfg);
                setActiveTool('online_rooms');
              }}
              mode="teacher"
            />
          )}

          {activeTool === 'study_guide_mixer' && (
            <StudyGuideExamMixerPanel
              onPushToOnlineRoom={(draft) => {
                setDraftRoomExamConfig(null);
                setDraftMixedRoom(draft);
                setActiveTool('online_rooms');
              }}
            />
          )}

          {activeTool==='reference_library' && <AnGiang26 teacher/>}
          {activeTool==='question_bank' && <AnGiang26 bank teacher/>}
          {activeTool === 'reference_library' && (
            <ReferenceLibraryPanel
              onPushToOnlineRoom={(draft) => {
                setDraftRoomExamConfig(null);
                setDraftMixedRoom(draft);
                setActiveTool('online_rooms');
              }}
            />
          )}

          {activeTool === 'online_rooms' && (
            <OnlineExamTeacherPanel
              draftExamConfig={draftRoomExamConfig}
              onClearDraftConfig={() => setDraftRoomExamConfig(null)}
              draftMixedRoom={draftMixedRoom}
              onClearDraftMixedRoom={() => setDraftMixedRoom(null)}
              onGoToExamBuilder={() => setActiveTool('exam_builder')}
            />
          )}

          {activeTool === 'question_bank' && <QuestionImporterPanel />}

          {activeTool === 'profile' && (
            <div className="space-y-5">
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-7 space-y-5">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-blue-700" />
                    <span>Cài đặt thông tin cá nhân &amp; Thương hiệu giảng dạy</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Thông tin này được lưu trên Firebase Firestore và tự động hiển thị trên Đề cương,
                    Đề kiểm tra, Phiếu kết quả (PDF &amp; Word), Tiêu đề trang và Chân trang khi bạn
                    đăng nhập hoặc khi học sinh thuộc lớp bạn phụ trách làm bài.
                  </p>
                </div>

                {profileFeedback && (
                  <div
                    className={`p-3.5 rounded-2xl border text-xs flex items-start gap-2.5 ${
                      profileFeedback.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-800'
                    }`}
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-medium">{profileFeedback.text}</span>
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Tên hiển thị (VD: Thầy/Cô...) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={profileDisplayName}
                        onChange={(e) => setProfileDisplayName(e.target.value)}
                        placeholder="Ví dụ: Thầy Nguyễn Văn A / Cô Trần Thị B"
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900 font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Đơn vị / Trường
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={profileSchoolName}
                          onChange={(e) => setProfileSchoolName(e.target.value)}
                          placeholder="Ví dụ: Trường THPT Nguyễn Du"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Tổ chuyên môn
                      </label>
                      <div className="relative">
                        <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={profileDepartment}
                          onChange={(e) => setProfileDepartment(e.target.value)}
                          placeholder="Ví dụ: Tổ Toán - Tin"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Địa chỉ / Địa phương
                      </label>
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={profileAddress}
                          onChange={(e) => setProfileAddress(e.target.value)}
                          placeholder="Ví dụ: Quận 1, TP. Hồ Chí Minh"
                          className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Live Document Header & Footer Preview */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Xem trước hiển thị trên Đề thi, Đề cương &amp; Chân trang
                    </div>
                    <div className="bg-white rounded-xl border border-slate-200 p-3.5 space-y-1 text-xs">
                      <div className="text-[11px] font-semibold text-slate-500 uppercase">
                        {profilePreviewLines.topAgencyLine}
                      </div>
                      <div className="font-bold text-slate-900 uppercase">
                        {profilePreviewLines.schoolLine}
                      </div>
                      <div className="text-slate-600 italic">{profilePreviewLines.teacherLine}</div>
                      <div className="pt-2 mt-2 border-t border-slate-100 text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2">
                        <span>{profilePreviewLines.footerAuthor}</span>
                        <span>Toán 10 · GDPT 2018</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isSavingProfile}
                      className="px-5 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-bold text-xs shadow-sm transition inline-flex items-center gap-2 cursor-pointer"
                    >
                      {isSavingProfile ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Đang lưu hồ sơ...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-4 h-4" />
                          <span>Lưu thông tin cá nhân</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>

              {/* Teacher Self-Service Password Change Card */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-7 space-y-4">
                <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                      <KeyRound className="w-5 h-5 text-indigo-700" />
                      <span>Đổi mật khẩu đăng nhập Giáo viên</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {teacherSession
                        ? `Đang đăng nhập với User: @${teacherSession.username}. Nếu quên mật khẩu hiện tại, vui lòng liên hệ Quản trị viên (Admin) để được cấp lại.`
                        : 'Quản trị viên đăng nhập bằng tài khoản Google. Giáo viên sử dụng tài khoản User/Mật khẩu có thể tự đổi mật khẩu tại mục này.'}
                    </p>
                  </div>
                </div>

                {teacherSession ? (
                  <form onSubmit={handleChangeOwnPassword} className="space-y-4">
                    {passwordFeedback && (
                      <div
                        className={`p-3.5 rounded-2xl border text-xs flex items-start gap-2.5 ${
                          passwordFeedback.type === 'success'
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-rose-50 border-rose-200 text-rose-800'
                        }`}
                      >
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span className="leading-relaxed font-medium">{passwordFeedback.text}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Mật khẩu hiện tại *
                        </label>
                        <input
                          type={showChangePwFields ? 'text' : 'password'}
                          required
                          value={currentPasswordInput}
                          onChange={(e) => setCurrentPasswordInput(e.target.value)}
                          placeholder="Nhập mật khẩu đang dùng"
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Mật khẩu mới *
                        </label>
                        <input
                          type={showChangePwFields ? 'text' : 'password'}
                          required
                          value={newPasswordInput}
                          onChange={(e) => setNewPasswordInput(e.target.value)}
                          placeholder="Tối thiểu 4 ký tự"
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Xác nhận mật khẩu mới *
                        </label>
                        <input
                          type={showChangePwFields ? 'text' : 'password'}
                          required
                          value={confirmPasswordInput}
                          onChange={(e) => setConfirmPasswordInput(e.target.value)}
                          placeholder="Nhập lại mật khẩu mới"
                          className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setShowChangePwFields((p) => !p)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        {showChangePwFields ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Ẩn mật khẩu</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Hiện mật khẩu</span>
                          </>
                        )}
                      </button>

                      <button
                        type="submit"
                        disabled={isChangingPassword}
                        className="px-5 py-2.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 disabled:opacity-60 text-white font-bold text-xs shadow-sm transition inline-flex items-center gap-2 cursor-pointer"
                      >
                        {isChangingPassword ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Đang cập nhật mật khẩu...</span>
                          </>
                        ) : (
                          <>
                            <KeyRound className="w-4 h-4" />
                            <span>Cập nhật mật khẩu mới</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
                    Bạn đang sử dụng tài khoản Quản trị viên (Google). Để tạo tài khoản hoặc cấp lại
                    mật khẩu cho giáo viên khác, vui lòng mở mục <strong>Quản lý Giáo viên</strong>.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTool === 'teachers' && isAdmin && <TeacherManagementPanel />}

          {activeTool === 'classes' && <ClassroomManagementPanel />}

          {activeTool === 'stats' && (
            <div className="space-y-5">
              {/* Gradebook Action Strip */}
              <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-slate-900">
                    {isAdmin ? 'Bảng điểm & Giám sát toàn trường' : 'Bảng điểm các lớp phụ trách'}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Đồng bộ bài nộp học sinh từ Firebase Cloud và bộ nhớ thiết bị, xuất báo cáo Excel/CSV.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={loadCloudSubmissions}
                    disabled={isLoadingCloud}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-xl transition cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isLoadingCloud ? 'animate-spin' : ''}`} />
                    <span>Đồng bộ điểm</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportExcelReport}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    <span>Xuất bảng điểm Excel (.xls)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleExportCSV}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 font-bold text-xs rounded-xl transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Xuất CSV</span>
                  </button>
                </div>
              </div>

              {/* Managed Classes Assignment Panel (for Teachers) */}
              {isTeacher && (
                <div className="bg-white rounded-2xl border border-blue-200/90 p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                        <School className="w-4 h-4 text-blue-600" />
                        <span>Các lớp bạn đang phụ trách</span>
                      </div>
                      <p className="text-[11px] text-slate-500">
                        Bảng điểm bên dưới chỉ hiển thị bài nộp của học sinh thuộc các lớp bạn phụ trách.
                      </p>
                    </div>

                    {!isEditingMyClasses && (
                      <button
                        type="button"
                        onClick={handleOpenEditMyClasses}
                        className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs inline-flex items-center gap-1.5 transition cursor-pointer shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Cập nhật lớp phụ trách</span>
                      </button>
                    )}
                  </div>

                  {!isEditingMyClasses ? (
                    <div className="flex flex-wrap items-center gap-2">
                      {managedClasses.length > 0 ? (
                        <div className="text-xs font-bold text-blue-800">
                          {managedClasses.map((cls) => `Lớp ${cls}`).join(' · ')}
                        </div>
                      ) : (
                        <span className="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl font-medium">
                          Bạn chưa chọn lớp phụ trách. Bấm &ldquo;Cập nhật lớp phụ trách&rdquo; để thêm lớp (ví dụ: 10A1, 10A2).
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      <div className="flex flex-wrap gap-1.5">
                        {presetClassNames.map((cls) => {
                          const active = parseClassList(myClassesDraft).includes(cls);
                          return (
                            <button
                              key={cls}
                              type="button"
                              onClick={() => toggleMyPresetClass(cls)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                                active
                                  ? 'bg-blue-700 text-white border-blue-700'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {cls}
                            </button>
                          );
                        })}
                      </div>
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                        <input
                          type="text"
                          value={myClassesDraft}
                          onChange={(e) => setMyClassesDraft(e.target.value)}
                          placeholder="Nhập tên các lớp cách nhau bằng dấu phẩy, ví dụ: 10A1, 10A2, 10C1"
                          className="flex-1 px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isSavingClasses}
                            onClick={handleSaveMyClasses}
                            className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            {isSavingClasses ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Check className="w-3.5 h-3.5" />
                            )}
                            <span>Lưu lớp</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsEditingMyClasses(false)}
                            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs cursor-pointer"
                          >
                            Hủy
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {classFeedback && (
                    <div
                      className={`p-3 rounded-xl text-xs border flex items-start gap-2 ${
                        classFeedback.type === 'success'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-rose-50 border-rose-200 text-rose-800'
                      }`}
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{classFeedback.text}</span>
                    </div>
                  )}
                </div>
              )}

              {cloudError && (
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{cloudError}</span>
                </div>
              )}

              {/* KPI Summary Strip */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <div className="bg-white p-4 rounded-2xl border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-blue-600" />
                    <span>Lượt làm bài</span>
                  </div>
                  <div className="text-2xl font-extrabold text-slate-900 mt-1.5 tabular-nums">
                    {metrics.total}
                  </div>
                  <div className="text-[11px] text-slate-400">học sinh đã nộp</div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    <span>Điểm trung bình</span>
                  </div>
                  <div className="text-2xl font-extrabold text-blue-700 mt-1.5 tabular-nums">
                    {metrics.avgScore}đ
                  </div>
                  <div className="text-[11px] text-slate-400">thang điểm 10</div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Tỉ lệ Đạt (≥5.0)</span>
                  </div>
                  <div className="text-2xl font-extrabold text-emerald-600 mt-1.5 tabular-nums">
                    {metrics.passRate}%
                  </div>
                  <div className="text-[11px] text-slate-400">đạt yêu cầu</div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                    <span>Tỉ lệ Giỏi (≥8.0)</span>
                  </div>
                  <div className="text-2xl font-extrabold text-indigo-600 mt-1.5 tabular-nums">
                    {metrics.highRate}%
                  </div>
                  <div className="text-[11px] text-slate-400">năng lực tốt</div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-slate-200 col-span-2 md:col-span-1">
                  <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                    <span>Cảnh báo vi phạm</span>
                  </div>
                  <div className="text-2xl font-extrabold text-rose-600 mt-1.5 tabular-nums">
                    {metrics.totalViolations}
                  </div>
                  <div className="text-[11px] text-slate-400">lần chuyển tab</div>
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 w-full md:w-auto">
                  <Filter className="w-4 h-4 text-slate-400 shrink-0" />
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="px-3 py-2 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">
                      {isAdmin ? 'Tất cả các lớp học' : 'Tất cả lớp tôi phụ trách'}
                    </option>
                    {distinctClasses.map((cls) => (
                      <option key={cls} value={cls}>
                        Lớp {cls}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative w-full md:w-80">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm theo tên học sinh, SBD hoặc mã đề..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Consolidated Student Summary Report (Exams + Math Arena) */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="px-4 py-3.5 bg-slate-50/90 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Gamepad2 className="w-4 h-4 text-indigo-600 shrink-0" />
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900">
                      Báo cáo Tổng hợp theo Học sinh (Kiểm tra &amp; Đấu trường trò chơi)
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {consolidatedReportRows.length} học sinh {selectedClass === 'all' ? '' : `· Lớp ${selectedClass}`}
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-4 text-center">STT</th>
                        <th className="py-3 px-4">Họ tên học sinh</th>
                        <th className="py-3 px-4">Lớp</th>
                        <th className="py-3 px-4 text-center">Điểm kiểm tra gần nhất</th>
                        <th className="py-3 px-4 text-center">Điểm cao nhất Đấu trường</th>
                        <th className="py-3 px-4 text-center">Ngày tham gia</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {consolidatedReportRows.map((row, idx) => (
                        <tr key={row.key} className="hover:bg-slate-50/70 transition">
                          <td className="py-2.5 px-4 text-center font-bold text-slate-400 tabular-nums">
                            {idx + 1}
                          </td>
                          <td className="py-2.5 px-4">
                            <div className="font-bold text-slate-900">{row.studentName}</div>
                            <div className="text-[10px] text-slate-400 font-mono">
                              Mã HS: {row.studentId}
                            </div>
                          </td>
                          <td className="py-2.5 px-4 font-bold text-slate-700">{row.className}</td>
                          <td className="py-2.5 px-4 text-center tabular-nums">
                            {row.latestExamScore !== null ? (
                              <div>
                                <span
                                  className={`font-extrabold text-sm ${
                                    row.latestExamScore >= 8
                                      ? 'text-blue-700'
                                      : row.latestExamScore >= 5
                                        ? 'text-emerald-700'
                                        : 'text-rose-600'
                                  }`}
                                >
                                  {row.latestExamScore.toFixed(2)}đ
                                </span>
                                <div className="text-[10px] text-slate-500">
                                  {row.latestExamCorrectWrong} · {row.examCount} lượt thi
                                </div>
                              </div>
                            ) : (
                              <span className="text-slate-400 italic text-[11px]">Chưa làm bài</span>
                            )}
                          </td>
                          <td className="py-2.5 px-4 text-center tabular-nums">
                            {row.bestArenaScore !== null ? (
                              <div>
                                <span className="font-extrabold text-sm text-amber-700">
                                  {row.bestArenaScore} điểm
                                </span>
                                <div className="text-[10px] text-slate-500">
                                  {row.bestArenaAccuracy ?? 0}% · Chuỗi x{row.bestArenaStreak ?? 0} · {row.bestArenaMode}
                                </div>
                              </div>
                            ) : (
                              <span className="text-slate-400 italic text-[11px]">Chưa tham gia</span>
                            )}
                          </td>
                          <td className="py-2.5 px-4 text-center text-slate-600 text-[11px] tabular-nums">
                            {row.joinedAt
                              ? new Date(row.joinedAt).toLocaleDateString('vi-VN')
                              : '—'}
                          </td>
                        </tr>
                      ))}
                      {consolidatedReportRows.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-slate-400 text-xs">
                            Chưa có dữ liệu học sinh cho bộ lọc này. Bạn có thể thêm danh sách lớp ở mục &ldquo;Quản lý Lớp &amp; HS&rdquo;.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Detailed Exam Submissions Table */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-4 py-3 bg-slate-50/80 border-b border-slate-200 text-xs font-extrabold text-slate-800">
                  Chi tiết các lượt nộp Bài kiểm tra trực tuyến ({filteredSubmissions.length})
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-4 text-center">STT</th>
                        <th className="py-3 px-4">Họ và tên</th>
                        <th className="py-3 px-4">Lớp</th>
                        <th className="py-3 px-4">Mã Đề</th>
                        <th className="py-3 px-4">Bài Kiểm Tra</th>
                        <th className="py-3 px-4 text-center">Điểm số</th>
                        <th className="py-3 px-4 text-center">Thời gian</th>
                        <th className="py-3 px-4 text-center">Vi phạm</th>
                        <th className="py-3 px-4 text-center">Trạng thái</th>
                        <th className="py-3 px-4 text-right">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSubmissions.map((sub, idx) => {
                        const mins = Math.floor(sub.durationSeconds / 60);
                        const isLocked = sub.status === 'locked';
                        const isConfirming = confirmDeleteId === sub.id;
                        const isDeleting = deletingId === sub.id;

                        return (
                          <tr key={sub.id} className="hover:bg-slate-50/70 transition">
                            <td className="py-3 px-4 text-center font-bold text-slate-400 tabular-nums">
                              {idx + 1}
                            </td>
                            <td className="py-3 px-4 font-bold text-slate-900">
                              <div className="flex items-center gap-1.5">
                                <span>{sub.studentName}</span>
                                {sub.source !== 'local' && (
                                  <span title="Đã đồng bộ Cloud Firestore">
                                    <Cloud className="w-3 h-3 text-blue-500 shrink-0" />
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-slate-400 font-mono font-normal">
                                SBD: {sub.studentId}
                              </div>
                            </td>
                            <td className="py-3 px-4 font-semibold text-slate-700">
                              {sub.studentClass}
                            </td>
                            <td className="py-3 px-4 font-mono font-bold text-blue-700">
                              {sub.examCode}
                            </td>
                            <td
                              className="py-3 px-4 text-slate-700 max-w-[180px] truncate"
                              title={sub.examTitle}
                            >
                              {sub.examTitle}
                            </td>
                            <td className="py-3 px-4 text-center tabular-nums">
                              <span
                                className={`font-extrabold text-sm ${
                                  sub.totalScore >= 8.0
                                    ? 'text-blue-700'
                                    : sub.totalScore >= 5.0
                                      ? 'text-emerald-700'
                                      : 'text-rose-600'
                                }`}
                              >
                                {sub.totalScore.toFixed(2)}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-center text-slate-500 font-medium tabular-nums">
                              {mins} phút
                            </td>
                            <td className="py-3 px-4 text-center tabular-nums">
                              {sub.violationCount > 0 ? (
                                <span className="inline-flex items-center gap-1 font-bold text-rose-600 text-[11px]">
                                  <ShieldAlert className="w-3 h-3" />
                                  <span>{sub.violationCount}</span>
                                </span>
                              ) : (
                                <span className="text-emerald-600 font-bold text-[11px]">0</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-center">
                              <span
                                className={`text-[11px] font-bold ${
                                  isLocked ? 'text-rose-700' : 'text-emerald-700'
                                }`}
                              >
                                {isLocked ? 'Bị khoá' : 'Hoàn thành'}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => setSelectedDetailSubmission(sub)}
                                  className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 transition cursor-pointer"
                                  title="Xem chi tiết bài làm & vi phạm"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                </button>

                                {isConfirming ? (
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      disabled={isDeleting}
                                      onClick={() => handleDeleteRow(sub)}
                                      className="px-2 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold cursor-pointer"
                                    >
                                      {isDeleting ? '...' : 'Xóa'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="px-2 py-1 rounded-lg bg-slate-200 text-slate-700 text-[11px] font-semibold cursor-pointer"
                                    >
                                      Hủy
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(sub.id)}
                                    className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer"
                                    title="Xóa bản ghi này"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}

                      {filteredSubmissions.length === 0 && (
                        <tr>
                          <td colSpan={10} className="py-12 text-center text-slate-400 text-xs">
                            {isLoadingCloud
                              ? 'Đang tải bảng điểm từ hệ thống...'
                              : isTeacher && managedClasses.length === 0
                                ? 'Hãy thêm các lớp bạn phụ trách ở khung phía trên để theo dõi bảng điểm học sinh.'
                                : 'Chưa có bài kiểm tra nào được nộp hoặc không khớp với bộ lọc.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detail Submission Inspector Modal */}
      {selectedDetailSubmission && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-base text-slate-900">
                  Chi Tiết Bài Thi: {selectedDetailSubmission.studentName}
                </h3>
                <div className="text-xs text-slate-500">
                  Lớp {selectedDetailSubmission.studentClass} · SBD:{' '}
                  {selectedDetailSubmission.studentId} · Mã đề: {selectedDetailSubmission.examCode}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetailSubmission(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scores */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center tabular-nums">
              <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200">
                <div className="text-[10px] text-slate-500 font-bold">Tổng điểm</div>
                <div className="text-lg font-extrabold text-blue-700">
                  {Number(selectedDetailSubmission.totalScore.toFixed(2))}/
                  {Number((selectedDetailSubmission.maxScore || 10).toFixed(2))}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 font-bold">Phần I (MCQ)</div>
                <div className="text-base font-bold text-slate-800">
                  {Number(selectedDetailSubmission.mcqScore.toFixed(2))}
                  {selectedDetailSubmission.mcqMaxScore !== undefined
                    ? `/${Number(selectedDetailSubmission.mcqMaxScore.toFixed(2))}`
                    : 'đ'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 font-bold">Phần II (Đúng/Sai)</div>
                <div className="text-base font-bold text-slate-800">
                  {Number(selectedDetailSubmission.tfScore.toFixed(2))}
                  {selectedDetailSubmission.tfMaxScore !== undefined
                    ? `/${Number(selectedDetailSubmission.tfMaxScore.toFixed(2))}`
                    : 'đ'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 font-bold">Phần III (Điền số)</div>
                <div className="text-base font-bold text-slate-800">
                  {Number(selectedDetailSubmission.shortScore.toFixed(2))}
                  {selectedDetailSubmission.shortMaxScore !== undefined
                    ? `/${Number(selectedDetailSubmission.shortMaxScore.toFixed(2))}`
                    : 'đ'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 font-bold">Phần IV (Tự luận)</div>
                <div className="text-base font-bold text-slate-800">
                  {Number(selectedDetailSubmission.essayScore.toFixed(2))}
                  {selectedDetailSubmission.essayMaxScore !== undefined
                    ? `/${Number(selectedDetailSubmission.essayMaxScore.toFixed(2))}`
                    : 'đ'}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-slate-500 font-bold">Thời gian làm</div>
                <div className="text-base font-bold text-slate-800">
                  {Math.round(selectedDetailSubmission.durationSeconds / 60)} phút
                </div>
              </div>
            </div>

            {/* Anti-cheat audit logs */}
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200 text-xs space-y-2">
              <div className="font-bold text-rose-900 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>
                  Nhật ký chống gian lận ({selectedDetailSubmission.violationCount} vi phạm):
                </span>
              </div>
              {selectedDetailSubmission.violationLogs.length > 0 ? (
                <div className="space-y-1.5">
                  {selectedDetailSubmission.violationLogs.map((vl, vIdx) => (
                    <div
                      key={vIdx}
                      className="p-2 rounded-lg bg-white border border-rose-100 flex items-start gap-2 text-[11px]"
                    >
                      <span className="font-mono font-bold text-rose-600 shrink-0">
                        {vl.timestamp}
                      </span>
                      <span className="text-slate-700">{vl.reason}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-emerald-700 text-[11px] font-medium">
                  {selectedDetailSubmission.violationCount > 0
                    ? `Hệ thống ghi nhận ${selectedDetailSubmission.violationCount} lượt cảnh báo chuyển màn hình.`
                    : 'Không ghi nhận bất kỳ vi phạm rời màn hình hoặc chuyển tab nào.'}
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                disabled={exportingDetailFormat !== 'none'}
                onClick={async () => {
                  if (exportingDetailFormat !== 'none') return;
                  setExportingDetailFormat('pdf');
                  try {
                    await exportExamResultToPdf({
                      ...selectedDetailSubmission,
                      teacherBranding:
                        selectedDetailSubmission.teacherBranding ||
                        getActiveBranding(selectedDetailSubmission.studentClass),
                    });
                  } finally {
                    setExportingDetailFormat('none');
                  }
                }}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 cursor-pointer"
              >
                {exportingDetailFormat === 'pdf' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>{exportingDetailFormat === 'pdf' ? 'Đang xuất PDF...' : 'Tải phiếu PDF'}</span>
              </button>
              <button
                type="button"
                disabled={exportingDetailFormat !== 'none'}
                onClick={async () => {
                  if (exportingDetailFormat !== 'none') return;
                  setExportingDetailFormat('word');
                  try {
                    await exportExamResultToWord({
                      ...selectedDetailSubmission,
                      teacherBranding:
                        selectedDetailSubmission.teacherBranding ||
                        getActiveBranding(selectedDetailSubmission.studentClass),
                    });
                  } finally {
                    setExportingDetailFormat('none');
                  }
                }}
                className="px-4 py-2 bg-sky-600 hover:bg-sky-700 disabled:opacity-60 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5 cursor-pointer"
              >
                {exportingDetailFormat === 'word' ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <FileText className="w-3.5 h-3.5" />
                )}
                <span>
                  {exportingDetailFormat === 'word'
                    ? 'Đang xuất Word...'
                    : 'Tải phiếu Word (.docx)'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedDetailSubmission(null)}
                className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
