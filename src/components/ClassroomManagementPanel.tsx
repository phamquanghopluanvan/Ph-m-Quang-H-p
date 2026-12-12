import React, { useMemo, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ClassStudentPasswordMode, ClassStudentRecord } from '../types/math';
import {
  DEFAULT_STUDENT_PASSWORD,
  batchUpsertClassStudents,
  deleteCustomClassroom,
  downloadClassRosterTemplateExcel,
  getDisplayDefaultPassword,
  normalizeClassCode,
  normalizeStudentCode,
  parseRosterTextRows,
  readRosterFileToRows,
  removeClassStudent,
  resetStudentPasswordByTeacher,
  upsertClassroom,
  upsertClassStudent,
} from '../services/classroomService';
import {
  School,
  Plus,
  Users,
  UserPlus,
  KeyRound,
  Trash2,
  Copy,
  Check,
  AlertCircle,
  Loader2,
  FileSpreadsheet,
  RotateCcw,
  Calendar,
  Cloud,
  Download,
  Upload,
  Sparkles,
  ShieldCheck,
  X,
} from 'lucide-react';

export const ClassroomManagementPanel: React.FC = () => {
  const {
    classrooms,
    classStudents,
    myTeacherProfile,
    teacherSession,
    user,
    managedClasses,
    updateMyManagedClasses,
    cloudSyncStatus,
    refreshClassroomsAndStudents,
  } = useAuth();

  const [selectedClassId, setSelectedClassId] = useState<string>(() =>
    classrooms[0]?.className || '10A1'
  );

  // Create new class state
  const [newClassName, setNewClassName] = useState('');
  const [newSchoolYear, setNewSchoolYear] = useState('2026-2027');
  const [newClassNote, setNewClassNote] = useState('');
  const [isSavingClass, setIsSavingClass] = useState(false);

  // Add single student state
  const [studentNameInput, setStudentNameInput] = useState('');
  const [studentIdInput, setStudentIdInput] = useState('');
  const [passwordMode, setPasswordMode] = useState<ClassStudentPasswordMode>('123456');
  const [customPasswordInput, setCustomPasswordInput] = useState('');
  const [isSavingStudent, setIsSavingStudent] = useState(false);

  // Batch import state
  const [showBatchImport, setShowBatchImport] = useState(false);
  const [batchText, setBatchText] = useState('');
  const [batchPasswordMode, setBatchPasswordMode] =
    useState<ClassStudentPasswordMode>('123456');
  const [batchCustomPassword, setBatchCustomPassword] = useState('');
  const [batchImportFileName, setBatchImportFileName] = useState<string | null>(null);
  const [isImportingBatch, setIsImportingBatch] = useState(false);

  // Feedback & clipboard state
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [copiedAccounts, setCopiedAccounts] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  // Reissue / reset forgotten password modal state
  const [resetTarget, setResetTarget] = useState<ClassStudentRecord | null>(null);
  const [resetMode, setResetMode] = useState<ClassStudentPasswordMode>('123456');
  const [resetCustomPw, setResetCustomPw] = useState('');
  const [isResettingPw, setIsResettingPw] = useState(false);

  const selectedClass = useMemo(
    () =>
      classrooms.find((c) => c.className === selectedClassId) ||
      classrooms[0] ||
      null,
    [classrooms, selectedClassId]
  );

  const studentsInSelectedClass = useMemo(() => {
    const cls = selectedClass?.className || selectedClassId;
    return classStudents.filter((s) => s.className === cls);
  }, [classStudents, selectedClass, selectedClassId]);

  const studentCountByClass = useMemo(() => {
    const counts: Record<string, number> = {};
    classStudents.forEach((s) => {
      counts[s.className] = (counts[s.className] || 0) + 1;
    });
    return counts;
  }, [classStudents]);

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const norm = normalizeClassCode(newClassName);
    if (!norm || norm.length < 2) {
      setFeedback({
        type: 'error',
        text: 'Vui lòng nhập Tên lớp hợp lệ (ví dụ: 10A9, 10C4, 10T1).',
      });
      return;
    }

    setIsSavingClass(true);
    try {
      const created = await upsertClassroom({
        className: norm,
        schoolYear: newSchoolYear.trim() || '2026-2027',
        note: newClassNote.trim(),
        teacherName:
          myTeacherProfile?.displayName ||
          teacherSession?.displayName ||
          user?.displayName ||
          'Giáo viên',
      });
      if (!managedClasses.includes(created.className)) {
        await updateMyManagedClasses([...managedClasses, created.className]).catch(() => {
          // Non-fatal if teacher already manages 20 classes
        });
      }
      await refreshClassroomsAndStudents();
      setSelectedClassId(created.className);
      setNewClassName('');
      setNewClassNote('');
      setFeedback({
        type: 'success',
        text: `Đã tạo và đồng bộ trực tuyến lớp "${created.className}" lên Firebase Cloud. Học sinh trên mọi thiết bị mở web đều thấy lớp này ngay lập tức.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể tạo lớp mới lúc này.',
      });
    } finally {
      setIsSavingClass(false);
    }
  };

  const handleDeleteClass = async (classId: string) => {
    setFeedback(null);
    setBusyId(`cls:${classId}`);
    try {
      await deleteCustomClassroom(classId);
      await refreshClassroomsAndStudents();
      if (selectedClassId === classId) {
        setSelectedClassId('10A1');
      }
      setFeedback({ type: 'success', text: `Đã xóa lớp tự tạo "${classId}".` });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể xóa lớp này.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const targetClass = selectedClass?.className || selectedClassId;
    if (!studentNameInput.trim()) {
      setFeedback({ type: 'error', text: 'Vui lòng nhập Họ và tên học sinh.' });
      return;
    }

    const nextOrder = studentsInSelectedClass.length + 1;
    const autoSid =
      normalizeStudentCode(studentIdInput) ||
      `${targetClass}_${String(nextOrder).padStart(2, '0')}`;

    setIsSavingStudent(true);
    try {
      const saved = await upsertClassStudent({
        className: targetClass,
        studentId: autoSid,
        fullName: studentNameInput.trim(),
        orderNumber: nextOrder,
        passwordMode,
        customPassword: customPasswordInput.trim() || DEFAULT_STUDENT_PASSWORD,
      });
      await refreshClassroomsAndStudents();
      setStudentNameInput('');
      setStudentIdInput('');
      setCustomPasswordInput('');
      setFeedback({
        type: 'success',
        text: `Đã thêm học sinh ${saved.fullName} (Mã: ${saved.studentId}, MK: ${getDisplayDefaultPassword(saved)}) vào lớp ${targetClass}.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể thêm học sinh.',
      });
    } finally {
      setIsSavingStudent(false);
    }
  };

  const parsedBatchRows = useMemo(() => {
    const targetClass = selectedClass?.className || selectedClassId;
    return parseRosterTextRows(batchText, targetClass, studentsInSelectedClass.length);
  }, [batchText, selectedClass, selectedClassId, studentsInSelectedClass.length]);

  const handleBatchFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setFeedback(null);
    const targetClass = selectedClass?.className || selectedClassId;
    try {
      const rows = await readRosterFileToRows(file, targetClass, studentsInSelectedClass.length);
      if (rows.length === 0) {
        setFeedback({
          type: 'error',
          text: `Không tìm thấy dữ liệu học sinh hợp lệ trong file "${file.name}". Vui lòng tải file mẫu để xem định dạng cột.`,
        });
        return;
      }
      const lines = rows.map((r) =>
        r.customPassword
          ? `${r.orderNumber}\t${r.studentId}\t${r.fullName}\t${r.customPassword}`
          : `${r.orderNumber}\t${r.studentId}\t${r.fullName}`
      );
      setBatchText(lines.join('\n'));
      setBatchImportFileName(file.name);
      if (rows.some((r) => Boolean(r.customPassword))) {
        setBatchPasswordMode('custom');
      }
      setFeedback({
        type: 'success',
        text: `Đã đọc ${rows.length} học sinh từ file "${file.name}". Vui lòng kiểm tra bảng xem trước bên dưới rồi bấm Nhập vào lớp.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể đọc file danh sách lớp.',
      });
    }
  };

  const handleFillSampleBatch = () => {
    const cls = selectedClass?.className || selectedClassId || '10A1';
    const startIdx = studentsInSelectedClass.length + 1;
    const samples = [
      `${startIdx}\t${cls}_${String(startIdx).padStart(2, '0')}\tNguyễn Văn An\t123456`,
      `${startIdx + 1}\t${cls}_${String(startIdx + 1).padStart(2, '0')}\tTrần Thị Mai\t123456`,
      `${startIdx + 2}\t${cls}_${String(startIdx + 2).padStart(2, '0')}\tLê Hoàng Long\t123456`,
      `${startIdx + 3}\t${cls}_${String(startIdx + 3).padStart(2, '0')}\tPhạm Quỳnh Như\t123456`,
    ];
    setBatchImportFileName(null);
    setBatchText(samples.join('\n'));
  };

  const handleBatchImport = async () => {
    setFeedback(null);
    const targetClass = selectedClass?.className || selectedClassId;

    if (parsedBatchRows.length === 0) {
      setFeedback({
        type: 'error',
        text: 'Vui lòng dán danh sách hoặc chọn file Excel/CSV theo mẫu (mỗi dòng 1 học sinh).',
      });
      return;
    }

    setIsImportingBatch(true);
    try {
      const itemsToImport: Parameters<typeof batchUpsertClassStudents>[0] = parsedBatchRows.map(
        (row) => ({
          className: targetClass,
          studentId: row.studentId,
          fullName: row.fullName,
          orderNumber: row.orderNumber,
          passwordMode: batchPasswordMode,
          ...(batchPasswordMode === 'custom'
            ? {
                customPassword:
                  row.customPassword || batchCustomPassword.trim() || DEFAULT_STUDENT_PASSWORD,
              }
            : {}),
        })
      );

      const saved = await batchUpsertClassStudents(itemsToImport);
      await refreshClassroomsAndStudents();
      setBatchText('');
      setBatchImportFileName(null);
      setBatchCustomPassword('');
      setShowBatchImport(false);
      setFeedback({
        type: 'success',
        text: `Đã đồng bộ lên Firebase Cloud ${saved.length} học sinh vào lớp ${targetClass} (${
          batchPasswordMode === 'studentId'
            ? 'mật khẩu theo Mã học sinh'
            : batchPasswordMode === 'custom'
              ? 'mật khẩu tùy chỉnh theo mẫu'
              : `mật khẩu mặc định ${DEFAULT_STUDENT_PASSWORD}`
        }).`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Lỗi khi nhập danh sách học sinh.',
      });
    } finally {
      setIsImportingBatch(false);
    }
  };

  const handleOpenResetModal = (stu: ClassStudentRecord) => {
    setResetTarget(stu);
    setResetMode(stu.passwordMode === 'studentId' ? 'studentId' : '123456');
    setResetCustomPw('');
  };

  const handleConfirmResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    setFeedback(null);
    setIsResettingPw(true);
    setBusyId(resetTarget.id);
    try {
      const updated = await resetStudentPasswordByTeacher({
        student: resetTarget,
        passwordMode: resetMode,
        customPassword: resetCustomPw,
      });
      await refreshClassroomsAndStudents();
      setFeedback({
        type: 'success',
        text: `Đã cấp lại mật khẩu cho ${resetTarget.fullName} (Mã: ${resetTarget.studentId}) thành "${getDisplayDefaultPassword(updated)}".`,
      });
      setResetTarget(null);
      setResetCustomPw('');
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể cấp lại mật khẩu.',
      });
    } finally {
      setIsResettingPw(false);
      setBusyId(null);
    }
  };

  const handleDeleteStudent = async (stu: ClassStudentRecord) => {
    setFeedback(null);
    setBusyId(stu.id);
    try {
      await removeClassStudent(stu.id);
      await refreshClassroomsAndStudents();
      setFeedback({
        type: 'success',
        text: `Đã xóa học sinh ${stu.fullName} khỏi danh sách lớp ${stu.className}.`,
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể xóa học sinh.',
      });
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyClassCredentials = async () => {
    if (studentsInSelectedClass.length === 0) return;
    const cls = selectedClass?.className || selectedClassId;
    const lines = [
      `DANH SÁCH TÀI KHOẢN HỌC SINH LỚP ${cls} (TOÁN 10 LMS)`,
      ...studentsInSelectedClass.map(
        (s, idx) =>
          `${s.orderNumber ?? idx + 1}. ${s.fullName} | Mã HS: ${s.studentId} | Mật khẩu: ${getDisplayDefaultPassword(s)}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedAccounts(true);
      setTimeout(() => setCopiedAccounts(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Create Class Form */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-5">
        <div className="border-b border-slate-100 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <School className="w-5 h-5 text-blue-700" />
              <span>Quản lý Lớp học &amp; Danh sách Học sinh</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Dữ liệu lớp học và danh sách học sinh được đồng bộ trực tuyến qua Firebase Firestore để học sinh trên mọi thiết bị mở web là thấy lớp và đăng nhập ngay.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold border shrink-0 ${
              cloudSyncStatus.classroomsSynced && cloudSyncStatus.studentsSynced
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>
              {cloudSyncStatus.classroomsSynced && cloudSyncStatus.studentsSynced
                ? 'Đã đồng bộ Cloud'
                : 'Đang kết nối Cloud...'}
            </span>
          </span>
        </div>

        {feedback && (
          <div
            className={`p-3.5 rounded-2xl border text-xs flex items-start gap-2.5 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-800'
            }`}
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-relaxed font-medium">{feedback.text}</span>
          </div>
        )}

        {/* Create New Class Form */}
        <form
          onSubmit={handleCreateClass}
          className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3"
        >
          <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-blue-700" />
            <span>Tạo lớp học mới</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Tên lớp <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                placeholder="VD: 10A9, 10C4..."
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Năm học
              </label>
              <input
                type="text"
                value={newSchoolYear}
                onChange={(e) => setNewSchoolYear(e.target.value)}
                placeholder="2026-2027"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="sm:col-span-2 flex flex-col sm:flex-row gap-2 items-stretch sm:items-end">
              <div className="flex-1">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Ghi chú lớp
                </label>
                <input
                  type="text"
                  value={newClassNote}
                  onChange={(e) => setNewClassNote(e.target.value)}
                  placeholder="VD: Khối tự nhiên / Lớp chọn Toán..."
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                disabled={isSavingClass}
                className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0 h-[34px]"
              >
                {isSavingClass ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Plus className="w-3.5 h-3.5" />
                )}
                <span>Thêm lớp</span>
              </button>
            </div>
          </div>
        </form>

        {/* Class Selector Grid (Default vs Teacher-Created Flag) */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-700">
              Danh sách lớp hiện có ({classrooms.length} lớp) — Chọn lớp để quản lý học sinh:
            </span>
            <div className="flex items-center gap-3 text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300 inline-block" /> Lớp mặc định
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 inline-block" /> Lớp giáo viên tạo
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
            {classrooms.map((cls) => {
              const isSelected = (selectedClass?.className || selectedClassId) === cls.className;
              const count = studentCountByClass[cls.className] || 0;
              return (
                <div
                  key={cls.id}
                  className={`relative rounded-xl border p-2.5 transition ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : cls.isDefault
                        ? 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                        : 'bg-indigo-50/70 text-indigo-950 border-indigo-200 hover:bg-indigo-100/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedClassId(cls.className)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-extrabold text-xs">{cls.className}</span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          isSelected
                            ? 'bg-white/15 text-amber-300'
                            : cls.isDefault
                              ? 'bg-slate-200/80 text-slate-600'
                              : 'bg-indigo-200/80 text-indigo-800'
                        }`}
                      >
                        {cls.isDefault ? 'Mặc định' : 'GV tạo'}
                      </span>
                    </div>
                    <div
                      className={`text-[10px] mt-1 flex items-center gap-1 ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      <Users className="w-3 h-3" />
                      <span>{count} HS</span>
                    </div>
                  </button>

                  {!cls.isDefault && (
                    <button
                      type="button"
                      disabled={busyId === `cls:${cls.id}`}
                      onClick={() => handleDeleteClass(cls.id)}
                      title={`Xóa lớp tự tạo ${cls.className}`}
                      className={`absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center border shadow-xs cursor-pointer ${
                        isSelected
                          ? 'bg-rose-600 text-white border-rose-500'
                          : 'bg-white text-rose-600 border-rose-200 hover:bg-rose-50'
                      }`}
                    >
                      <Trash2 className="w-2.5 h-2.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Class Student Roster Section */}
      {selectedClass && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-700" />
                <span>Danh sách học sinh Lớp {selectedClass.className}</span>
                <span className="text-xs font-bold text-slate-500">
                  ({studentsInSelectedClass.length} học sinh)
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Năm học: {selectedClass.schoolYear || '2026-2027'}
                {selectedClass.note ? ` · ${selectedClass.note}` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowBatchImport((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>{showBatchImport ? 'Đóng nhập nhanh' : 'Nhập nhanh theo mẫu'}</span>
              </button>

              {studentsInSelectedClass.length > 0 && (
                <button
                  type="button"
                  onClick={handleCopyClassCredentials}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  {copiedAccounts ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Đã sao chép tài khoản</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Sao chép tài khoản gửi HS</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Batch Import Box */}
          {showBatchImport && (
            <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-3.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div>
                  <span className="text-xs font-extrabold text-indigo-950 block">
                    Nhập nhanh danh sách cả lớp {selectedClass.className} theo mẫu
                  </span>
                  <span className="text-[11px] text-slate-600">
                    Hỗ trợ tải file mẫu Excel (.xlsx), nạp từ file Excel/CSV hoặc sao chép dán trực tiếp từ bảng tính.
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => downloadClassRosterTemplateExcel(selectedClass.className)}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold inline-flex items-center gap-1.5 shadow-2xs transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Tải file mẫu Excel</span>
                  </button>

                  <label className="px-3 py-1.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-2xs transition cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Chọn file Excel / CSV</span>
                    <input
                      type="file"
                      accept=".xlsx,.xls,.csv,.txt"
                      onChange={handleBatchFileUpload}
                      className="hidden"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={handleFillSampleBatch}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-800 border border-indigo-200 text-[11px] font-bold inline-flex items-center gap-1.5 shadow-2xs transition cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Điền mẫu ví dụ</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs bg-white/80 rounded-xl border border-indigo-200/80 px-3 py-2">
                <div className="text-[11px] text-slate-600">
                  <strong className="text-slate-800">Định dạng cột:</strong>{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100 text-indigo-900 font-mono text-[10px]">
                    STT | Mã HS | Họ và tên | Mật khẩu
                  </code>{' '}
                  hoặc dán danh sách tên từng dòng.
                  {batchImportFileName && (
                    <span className="ml-2 font-bold text-emerald-700">
                      (Đã nạp: {batchImportFileName})
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-600 font-semibold text-[11px]">Mật khẩu:</span>
                  <select
                    value={batchPasswordMode}
                    onChange={(e) =>
                      setBatchPasswordMode(e.target.value as ClassStudentPasswordMode)
                    }
                    className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs font-bold text-slate-800"
                  >
                    <option value="123456">Mặc định: 123456</option>
                    <option value="studentId">Theo Mã học sinh</option>
                    <option value="custom">Theo cột mật khẩu / tự nhập</option>
                  </select>
                  {batchPasswordMode === 'custom' && (
                    <input
                      type="text"
                      value={batchCustomPassword}
                      onChange={(e) => setBatchCustomPassword(e.target.value)}
                      placeholder="MK chung nếu dòng trống..."
                      className="w-40 px-2.5 py-1 rounded-lg bg-white border border-indigo-200 text-xs"
                    />
                  )}
                </div>
              </div>

              <textarea
                rows={5}
                value={batchText}
                onChange={(e) => setBatchText(e.target.value)}
                placeholder={`Dán danh sách cả lớp (từ Excel/Word/CSV hoặc gõ từng dòng), ví dụ:\n1\t${selectedClass.className}_01\tNguyễn Văn An\t123456\n2\t${selectedClass.className}_02\tTrần Thị Mai\t123456\nHoặc dán nhanh danh sách họ tên:\nLê Hoàng Long\nPhạm Quỳnh Như`}
                className="w-full p-3 text-xs bg-white border border-indigo-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono"
              />

              {parsedBatchRows.length > 0 && (
                <div className="bg-white rounded-xl border border-indigo-200 overflow-hidden">
                  <div className="px-3 py-2 bg-indigo-100/60 border-b border-indigo-200 flex items-center justify-between text-[11px] font-bold text-indigo-950">
                    <span>Xem trước danh sách hợp lệ: {parsedBatchRows.length} học sinh</span>
                    <button
                      type="button"
                      onClick={() => {
                        setBatchText('');
                        setBatchImportFileName(null);
                      }}
                      className="text-rose-600 hover:underline font-semibold cursor-pointer"
                    >
                      Xóa trắng ô nhập
                    </button>
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    <table className="w-full text-left text-[11px] border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase">
                          <th className="py-1.5 px-3 text-center w-12">STT</th>
                          <th className="py-1.5 px-3">Mã HS</th>
                          <th className="py-1.5 px-3">Họ và tên</th>
                          <th className="py-1.5 px-3">Mật khẩu sẽ tạo</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {parsedBatchRows.map((row) => {
                          const previewPw =
                            batchPasswordMode === 'studentId'
                              ? row.studentId
                              : batchPasswordMode === 'custom'
                                ? row.customPassword ||
                                  batchCustomPassword.trim() ||
                                  DEFAULT_STUDENT_PASSWORD
                                : DEFAULT_STUDENT_PASSWORD;
                          return (
                            <tr key={`${row.orderNumber}-${row.studentId}`}>
                              <td className="py-1.5 px-3 text-center font-bold text-slate-400 tabular-nums">
                                {row.orderNumber}
                              </td>
                              <td className="py-1.5 px-3 font-mono font-bold text-blue-700">
                                {row.studentId}
                              </td>
                              <td className="py-1.5 px-3 font-semibold text-slate-900">
                                {row.fullName}
                              </td>
                              <td className="py-1.5 px-3 font-mono text-amber-800">{previewPw}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowBatchImport(false)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  disabled={isImportingBatch || parsedBatchRows.length === 0}
                  onClick={handleBatchImport}
                  className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isImportingBatch ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  <span>
                    Nhập {parsedBatchRows.length > 0 ? `${parsedBatchRows.length} HS ` : ''}vào lớp{' '}
                    {selectedClass.className}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Add Single Student Form */}
          <form
            onSubmit={handleAddStudent}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end bg-slate-50 p-4 rounded-2xl border border-slate-200"
          >
            <div className="sm:col-span-4">
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Họ và tên học sinh <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={studentNameInput}
                onChange={(e) => setStudentNameInput(e.target.value)}
                placeholder="VD: Nguyễn Minh Khang"
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Mã HS / STT (tự tạo nếu trống)
              </label>
              <input
                type="text"
                value={studentIdInput}
                onChange={(e) => setStudentIdInput(e.target.value)}
                placeholder={`VD: ${selectedClass.className}_01`}
                className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold text-slate-600 mb-1">
                Mật khẩu mặc định
              </label>
              <div className="flex gap-1.5">
                <select
                  value={passwordMode}
                  onChange={(e) => setPasswordMode(e.target.value as ClassStudentPasswordMode)}
                  className="w-full px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold"
                >
                  <option value="123456">Mặc định: 123456</option>
                  <option value="studentId">Theo Mã HS</option>
                  <option value="custom">Tự nhập mật khẩu</option>
                </select>
                {passwordMode === 'custom' && (
                  <input
                    type="text"
                    value={customPasswordInput}
                    onChange={(e) => setCustomPasswordInput(e.target.value)}
                    placeholder="Mật khẩu..."
                    className="w-28 px-2.5 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                )}
              </div>
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isSavingStudent}
                className="w-full py-2 px-3 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer h-[34px]"
              >
                {isSavingStudent ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <UserPlus className="w-3.5 h-3.5" />
                )}
                <span>Thêm HS</span>
              </button>
            </div>
          </form>

          {/* Roster Table */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-4 text-center">STT</th>
                    <th className="py-3 px-4">Mã học sinh</th>
                    <th className="py-3 px-4">Họ và tên</th>
                    <th className="py-3 px-4">Mật khẩu mặc định</th>
                    <th className="py-3 px-4">Ngày tham gia</th>
                    <th className="py-3 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {studentsInSelectedClass.map((stu, idx) => (
                    <tr key={stu.id} className="hover:bg-slate-50/70">
                      <td className="py-2.5 px-4 text-center font-bold text-slate-400 tabular-nums">
                        {stu.orderNumber ?? idx + 1}
                      </td>
                      <td className="py-2.5 px-4 font-mono font-bold text-blue-700">
                        {stu.studentId}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-slate-900">{stu.fullName}</td>
                      <td className="py-2.5 px-4">
                        {stu.passwordChangedByStudent ? (
                          <span
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold text-[11px]"
                            title="Học sinh đã tự đổi mật khẩu cá nhân sau khi đăng nhập"
                          >
                            <ShieldCheck className="w-3 h-3 text-emerald-600" />
                            HS đã tự đổi MK
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 font-mono font-bold text-[11px]">
                            <KeyRound className="w-3 h-3 text-amber-600" />
                            {getDisplayDefaultPassword(stu)}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {new Date(stu.joinedAt).toLocaleDateString('vi-VN')}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={busyId === stu.id}
                            onClick={() => handleOpenResetModal(stu)}
                            title="Cấp lại mật khẩu cho học sinh nếu quên"
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-700 text-[11px] font-semibold inline-flex items-center gap-1 transition cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Cấp lại MK</span>
                          </button>
                          <button
                            type="button"
                            disabled={busyId === stu.id}
                            onClick={() => handleDeleteStudent(stu)}
                            className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer"
                            title="Xóa học sinh khỏi lớp"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {studentsInSelectedClass.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-10 text-center text-slate-400 text-xs">
                        Lớp {selectedClass.className} chưa có học sinh trong danh sách cố định. Bạn có thể thêm từng em ở trên hoặc dùng &ldquo;Nhập nhanh danh sách&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Teacher Reissue / Reset Password Modal */}
      {resetTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-amber-300" />
                <span className="text-sm font-extrabold">Cấp lại mật khẩu học sinh</span>
              </div>
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmResetPassword} className="p-5 space-y-4">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-0.5">
                <div className="font-extrabold text-slate-900">{resetTarget.fullName}</div>
                <div className="text-slate-600">
                  Mã HS: <strong className="font-mono text-blue-700">{resetTarget.studentId}</strong> · Lớp{' '}
                  <strong>{resetTarget.className}</strong>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700">
                  Chọn mật khẩu mới cấp lại cho học sinh:
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs">
                  <input
                    type="radio"
                    name="resetMode"
                    checked={resetMode === '123456'}
                    onChange={() => setResetMode('123456')}
                  />
                  <span>
                    Mật khẩu mặc định: <strong className="font-mono">{DEFAULT_STUDENT_PASSWORD}</strong>
                  </span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs">
                  <input
                    type="radio"
                    name="resetMode"
                    checked={resetMode === 'studentId'}
                    onChange={() => setResetMode('studentId')}
                  />
                  <span>
                    Theo Mã học sinh: <strong className="font-mono">{resetTarget.studentId}</strong>
                  </span>
                </label>
                <label className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs">
                  <input
                    type="radio"
                    name="resetMode"
                    checked={resetMode === 'custom'}
                    onChange={() => setResetMode('custom')}
                  />
                  <span>Nhập mật khẩu mới tùy chỉnh</span>
                </label>

                {resetMode === 'custom' && (
                  <input
                    type="text"
                    value={resetCustomPw}
                    onChange={(e) => setResetCustomPw(e.target.value)}
                    placeholder="Nhập mật khẩu mới cần cấp lại..."
                    className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setResetTarget(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={isResettingPw}
                  className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isResettingPw ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <RotateCcw className="w-3.5 h-3.5" />
                  )}
                  <span>{isResettingPw ? 'Đang cấp lại...' : 'Xác nhận cấp lại'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
