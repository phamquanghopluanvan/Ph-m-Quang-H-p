import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TOAN_10_CHAPTERS } from '../data/toan10Curriculum';
import { useQuestionBank } from '../services/questionBankStore';
import { Difficulty, Question, QuestionType, TrueFalseStatement } from '../types/math';
import { MathView } from './MathView';
import { DraftStatusBar } from './DraftStatusBar';
import { useDraftGuard } from '../contexts/DraftGuardContext';
import {
  DRAFT_STORAGE_KEYS,
  readDraftFromStorage,
  removeDraftFromStorage,
  writeDraftToStorage,
} from '../utils/draftStorage';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Database,
  Filter,
  PenLine,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from 'lucide-react';

interface StudyGuideAddQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingQuestions: Question[];
  defaultChapterId?: string;
  defaultChapterTitle?: string;
  defaultLessonId?: string;
  initialTab?: 'bank' | 'manual';
  title?: string;
  subtitle?: string;
  existingBadgeText?: string;
  manualSubmitLabel?: string;
  onAddQuestions: (questions: Question[]) => void;
}

const TYPE_OPTIONS: Array<{ value: QuestionType; label: string }> = [
  { value: 'mcq', label: 'Trắc nghiệm 4 lựa chọn' },
  { value: 'true_false', label: 'Đúng / Sai (4 ý)' },
  { value: 'short_answer', label: 'Trả lời ngắn' },
  { value: 'essay', label: 'Tự luận' },
];

const DIFF_OPTIONS: Array<{ value: Difficulty; label: string }> = [
  { value: 'NB', label: 'Nhận biết (NB)' },
  { value: 'TH', label: 'Thông hiểu (TH)' },
  { value: 'VD', label: 'Vận dụng (VD)' },
  { value: 'VDC', label: 'Vận dụng cao (VDC)' },
];

const TYPE_BADGE_MAP: Record<QuestionType, string> = {
  mcq: 'Trắc nghiệm',
  true_false: 'Đúng / Sai',
  short_answer: 'Trả lời ngắn',
  essay: 'Tự luận',
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type SourceFilterKey = 'system' | 'real_life' | 'custom';

const SOURCE_OPTIONS: Array<{ value: SourceFilterKey; label: string }> = [
  { value: 'system', label: 'Kho chuẩn hệ thống' },
  { value: 'real_life', label: 'Câu Toán thực tế 🌍' },
  { value: 'custom', label: 'Câu GV đã nạp (Firestore)' },
];

interface MultiCheckOption {
  value: string;
  label: string;
  groupLabel?: string;
  count?: number;
}

interface MultiCheckDropdownProps {
  id: string;
  label: string;
  allLabel: string;
  options: MultiCheckOption[];
  selectedValues: string[];
  onChange: (next: string[]) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
  alignRight?: boolean;
  wideMenu?: boolean;
}

const MultiCheckDropdown: React.FC<MultiCheckDropdownProps> = ({
  id,
  label,
  allLabel,
  options,
  selectedValues,
  onChange,
  isOpen,
  onToggleOpen,
  alignRight = false,
  wideMenu = false,
}) => {
  const isAllSelected = selectedValues.length === 0;
  const selectedSet = useMemo(() => new Set(selectedValues), [selectedValues]);

  const summaryText = useMemo(() => {
    if (selectedValues.length === 0) return allLabel;
    const matched = options.filter((o) => selectedSet.has(o.value));
    if (matched.length === 1) return matched[0].label;
    if (matched.length === 2) return `${matched[0].label}, ${matched[1].label}`;
    return `Đã chọn ${selectedValues.length} mục`;
  }, [allLabel, options, selectedSet, selectedValues.length]);

  const toggleItem = (val: string) => {
    if (selectedSet.has(val)) {
      const next = selectedValues.filter((v) => v !== val);
      onChange(next);
      return;
    }
    const next = [...selectedValues, val];
    // If all available items are now manually checked, normalize to empty array (= "Tất cả")
    if (options.length > 0 && next.length >= options.length && options.every((o) => next.includes(o.value))) {
      onChange([]);
    } else {
      onChange(next);
    }
  };

  // Group options by groupLabel if present (e.g. Lesson dropdown grouped by Chapter)
  const groupedSections = useMemo(() => {
    const sections: Array<{ groupLabel: string | null; items: MultiCheckOption[] }> = [];
    const indexByGroup = new Map<string, number>();
    options.forEach((opt) => {
      const key = opt.groupLabel || '';
      if (!key) {
        if (sections.length === 0 || sections[sections.length - 1].groupLabel !== null) {
          sections.push({ groupLabel: null, items: [opt] });
        } else {
          sections[sections.length - 1].items.push(opt);
        }
        return;
      }
      const existingIdx = indexByGroup.get(key);
      if (existingIdx !== undefined) {
        sections[existingIdx].items.push(opt);
      } else {
        indexByGroup.set(key, sections.length);
        sections.push({ groupLabel: key, items: [opt] });
      }
    });
    return sections;
  }, [options]);

  return (
    <div className="relative" data-multi-dropdown={id}>
      <label className="block text-[11px] font-bold text-slate-600 mb-1">
        {label}
      </label>
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={isOpen}
        className={`w-full px-2.5 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between gap-1.5 transition cursor-pointer text-left ${
          isAllSelected
            ? 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300'
            : 'border-indigo-400 bg-indigo-50/70 text-indigo-950'
        }`}
      >
        <span className="truncate">{summaryText}</span>
        <span className="flex items-center gap-1 shrink-0">
          {!isAllSelected && (
            <span className="px-1.5 py-0.5 rounded-md bg-indigo-600 text-white text-[10px] font-extrabold tabular-nums">
              {selectedValues.length}
            </span>
          )}
          <ChevronDown
            className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
              isOpen ? 'rotate-180 text-indigo-600' : ''
            }`}
          />
        </span>
      </button>

      {isOpen && (
        <div
          className={`absolute z-30 mt-1.5 rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden ${
            wideMenu ? 'w-72 sm:w-80' : 'w-full min-w-[230px]'
          } ${alignRight ? 'right-0' : 'left-0'}`}
        >
          {/* Sticky Select All Row */}
          <div className="px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
            <label className="inline-flex items-center gap-2 text-xs font-extrabold text-indigo-900 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={() => onChange([])}
                className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
              />
              <span>{allLabel}</span>
            </label>
            {!isAllSelected && (
              <button
                type="button"
                onClick={() => onChange([])}
                className="text-[11px] font-bold text-slate-500 hover:text-indigo-700 cursor-pointer"
              >
                Chọn cả
              </button>
            )}
          </div>

          <div className="max-h-64 overflow-y-auto p-1.5 space-y-1">
            {options.length === 0 ? (
              <div className="py-4 px-3 text-center text-[11px] text-slate-400">
                Không có mục nào khả dụng
              </div>
            ) : (
              groupedSections.map((sec, sIdx) => (
                <div key={sec.groupLabel || `g_${sIdx}`} className="space-y-0.5">
                  {sec.groupLabel && (
                    <div className="px-2 pt-1.5 pb-0.5 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 sticky top-0 bg-white/95 backdrop-blur-xs">
                      {sec.groupLabel}
                    </div>
                  )}
                  {sec.items.map((opt) => {
                    const checked = !isAllSelected && selectedSet.has(opt.value);
                    return (
                      <label
                        key={opt.value}
                        className={`flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg text-xs cursor-pointer transition select-none ${
                          checked
                            ? 'bg-indigo-50 text-indigo-950 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="flex items-start gap-2 min-w-0">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleItem(opt.value)}
                            className="mt-0.5 w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 shrink-0 cursor-pointer"
                          />
                          <span className="leading-snug">{opt.label}</span>
                        </span>
                        {opt.count !== undefined && (
                          <span className="text-[10px] font-semibold text-slate-400 tabular-nums shrink-0">
                            {opt.count}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

function normalizePromptKey(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\s\r\n]+/g, ' ')
    .replace(/^(câu|bài)\s*\d+\s*[:.)-]?\s*/i, '')
    .trim();
}

interface ExerciseDraftStorageData {
  manualType: QuestionType;
  manualDifficulty: Difficulty;
  manualPrompt: string;
  manualOptions: string[];
  manualCorrectIdx: number;
  manualTfStatements: TrueFalseStatement[];
  manualShortKey: string;
  manualEssaySolution: string;
  manualExplanation: string;
  savedAt?: number;
  isDirty?: boolean;
}

const DEFAULT_MANUAL_OPTIONS = [
  'Phương án A',
  'Phương án B',
  'Phương án C',
  'Phương án D',
];

const DEFAULT_MANUAL_TF_STATEMENTS: TrueFalseStatement[] = [
  { id: 's1', statement: '', isCorrect: true },
  { id: 's2', statement: '', isCorrect: false },
  { id: 's3', statement: '', isCorrect: true },
  { id: 's4', statement: '', isCorrect: false },
];

export const StudyGuideAddQuestionModal: React.FC<StudyGuideAddQuestionModalProps> = ({
  isOpen,
  onClose,
  existingQuestions,
  defaultChapterId,
  defaultChapterTitle,
  defaultLessonId,
  initialTab = 'bank',
  title = 'Bổ sung câu hỏi vào Đề cương trộn đề',
  subtitle = 'Lấy thêm trực tiếp từ Ngân hàng đề hệ thống & Cloud Giáo viên hoặc nhập thủ công câu mới.',
  existingBadgeText = 'Đã có trong đề cương',
  manualSubmitLabel = 'Thêm câu hỏi vào đề cương',
  onAddQuestions,
}) => {
  const { allQuestions, isLoading: isBankLoading, reload } = useQuestionBank();
  const { setEditorDirty, clearEditorDirty } = useDraftGuard();
  const [activeTab, setActiveTab] = useState<'bank' | 'manual'>(initialTab);

  // Bank multi-select filter states (empty array = "Tất cả")
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [selectedLessons, setSelectedLessons] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([]);
  const [selectedDiffs, setSelectedDiffs] = useState<Difficulty[]>([]);
  const [selectedSources, setSelectedSources] = useState<SourceFilterKey[]>([]);
  const [openDropdown, setOpenDropdown] = useState<
    'chapter' | 'lesson' | 'type' | 'diff' | 'source' | null
  >(null);
  const filterBarRef = useRef<HTMLDivElement | null>(null);
  const [searchText, setSearchText] = useState<string>('');

  // Multi-select & random pick states
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [randomCount, setRandomCount] = useState<number>(5);
  const [bankNotice, setBankNotice] = useState<string | null>(null);

  // Manual entry states (restored from draft_exercise_data)
  const [initialExerciseDraft] = useState<ExerciseDraftStorageData | null>(() =>
    readDraftFromStorage<ExerciseDraftStorageData>(DRAFT_STORAGE_KEYS.EXERCISE)
  );
  const [manualType, setManualType] = useState<QuestionType>(
    () => initialExerciseDraft?.manualType ?? 'mcq'
  );
  const [manualDifficulty, setManualDifficulty] = useState<Difficulty>(
    () => initialExerciseDraft?.manualDifficulty ?? 'TH'
  );
  const [manualPrompt, setManualPrompt] = useState<string>(
    () => initialExerciseDraft?.manualPrompt ?? ''
  );
  const [manualOptions, setManualOptions] = useState<string[]>(() =>
    initialExerciseDraft?.manualOptions?.length === 4
      ? [...initialExerciseDraft.manualOptions]
      : [...DEFAULT_MANUAL_OPTIONS]
  );
  const [manualCorrectIdx, setManualCorrectIdx] = useState<number>(
    () => initialExerciseDraft?.manualCorrectIdx ?? 0
  );
  const [manualTfStatements, setManualTfStatements] = useState<TrueFalseStatement[]>(() =>
    initialExerciseDraft?.manualTfStatements?.length === 4
      ? initialExerciseDraft.manualTfStatements.map((s) => ({ ...s }))
      : DEFAULT_MANUAL_TF_STATEMENTS.map((s) => ({ ...s }))
  );
  const [manualShortKey, setManualShortKey] = useState<string>(
    () => initialExerciseDraft?.manualShortKey ?? ''
  );
  const [manualEssaySolution, setManualEssaySolution] = useState<string>(
    () => initialExerciseDraft?.manualEssaySolution ?? ''
  );
  const [manualExplanation, setManualExplanation] = useState<string>(
    () => initialExerciseDraft?.manualExplanation ?? ''
  );
  const [manualError, setManualError] = useState<string | null>(null);
  const [manualLastSavedAt, setManualLastSavedAt] = useState<number | null>(
    () => initialExerciseDraft?.savedAt ?? null
  );
  const [isManualDirty, setIsManualDirty] = useState<boolean>(() =>
    Boolean(initialExerciseDraft?.isDirty)
  );

  const exerciseDraftPayload = useMemo<ExerciseDraftStorageData>(
    () => ({
      manualType,
      manualDifficulty,
      manualPrompt,
      manualOptions,
      manualCorrectIdx,
      manualTfStatements,
      manualShortKey,
      manualEssaySolution,
      manualExplanation,
    }),
    [
      manualType,
      manualDifficulty,
      manualPrompt,
      manualOptions,
      manualCorrectIdx,
      manualTfStatements,
      manualShortKey,
      manualEssaySolution,
      manualExplanation,
    ]
  );

  const serializedExerciseDraft = useMemo(
    () => JSON.stringify(exerciseDraftPayload),
    [exerciseDraftPayload]
  );
  const prevSerializedExerciseRef = useRef<string>(serializedExerciseDraft);
  const suppressNextExerciseSaveRef = useRef(false);
  const pendingExerciseSaveRef = useRef<{
    payload: ExerciseDraftStorageData;
    savedAt: number;
  } | null>(null);

  useEffect(() => {
    setEditorDirty('exercise', isOpen && activeTab === 'manual' && isManualDirty);
  }, [isOpen, activeTab, isManualDirty, setEditorDirty]);

  useEffect(() => {
    return () => {
      clearEditorDirty('exercise');
    };
  }, [clearEditorDirty]);

  useEffect(() => {
    if (suppressNextExerciseSaveRef.current) {
      suppressNextExerciseSaveRef.current = false;
      prevSerializedExerciseRef.current = serializedExerciseDraft;
      return;
    }
    if (serializedExerciseDraft === prevSerializedExerciseRef.current) return;
    prevSerializedExerciseRef.current = serializedExerciseDraft;

    const now = Date.now();
    const snapshot: ExerciseDraftStorageData = {
      ...exerciseDraftPayload,
      savedAt: now,
      isDirty: true,
    };
    pendingExerciseSaveRef.current = { payload: snapshot, savedAt: now };

    setIsManualDirty(true);
    setManualLastSavedAt(now);

    const timer = window.setTimeout(() => {
      writeDraftToStorage<ExerciseDraftStorageData>(DRAFT_STORAGE_KEYS.EXERCISE, snapshot);
      pendingExerciseSaveRef.current = null;
    }, 150);

    return () => {
      window.clearTimeout(timer);
      if (pendingExerciseSaveRef.current) {
        writeDraftToStorage<ExerciseDraftStorageData>(
          DRAFT_STORAGE_KEYS.EXERCISE,
          pendingExerciseSaveRef.current.payload
        );
        pendingExerciseSaveRef.current = null;
      }
    };
  }, [serializedExerciseDraft, exerciseDraftPayload]);

  const handleResetManualDraft = () => {
    pendingExerciseSaveRef.current = null;
    suppressNextExerciseSaveRef.current = true;
    removeDraftFromStorage(DRAFT_STORAGE_KEYS.EXERCISE);
    setManualType('mcq');
    setManualDifficulty('TH');
    setManualPrompt('');
    setManualOptions([...DEFAULT_MANUAL_OPTIONS]);
    setManualCorrectIdx(0);
    setManualTfStatements(DEFAULT_MANUAL_TF_STATEMENTS.map((s) => ({ ...s })));
    setManualShortKey('');
    setManualEssaySolution('');
    setManualExplanation('');
    setManualError(null);
    setIsManualDirty(false);
    setManualLastSavedAt(null);
    clearEditorDirty('exercise');
  };

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setBankNotice(null);
    setManualError(null);
    setOpenDropdown(null);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown((prev) => {
          if (prev !== null) return null;
          onClose();
          return null;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, initialTab, onClose]);

  useEffect(() => {
    if (!openDropdown) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [openDropdown]);

  const chapterMetaMap = useMemo(() => {
    const map = new Map<string, string>();
    TOAN_10_CHAPTERS.forEach((c) => {
      map.set(c.id, c.term === 'chuyende' ? c.title : `Chương ${c.number}: ${c.title}`);
    });
    return map;
  }, []);

  const lessonMetaMap = useMemo(() => {
    const map = new Map<string, string>();
    TOAN_10_CHAPTERS.forEach((c) => {
      c.lessons.forEach((l) => {
        map.set(`${c.id}::${l.id}`, `Bài ${l.number}: ${l.title}`);
      });
    });
    return map;
  }, []);

  const chapterOptions = useMemo<MultiCheckOption[]>(() => {
    const countMap = new Map<string, number>();
    allQuestions.forEach((q) => {
      countMap.set(q.chapterId, (countMap.get(q.chapterId) || 0) + 1);
    });
    const base: MultiCheckOption[] = TOAN_10_CHAPTERS.map((chap) => ({
      value: chap.id,
      label: chap.term === 'chuyende' ? chap.title : `Ch.${chap.number}: ${chap.title}`,
      count: countMap.get(chap.id) || 0,
    }));
    if ((countMap.get('de-cuong') || 0) > 0) {
      base.push({
        value: 'de-cuong',
        label: 'Đề cương / Câu GV soạn thêm',
        count: countMap.get('de-cuong') || 0,
      });
    }
    return base;
  }, [allQuestions]);

  const lessonOptions = useMemo<MultiCheckOption[]>(() => {
    const countMap = new Map<string, number>();
    allQuestions.forEach((q) => {
      if (q.lessonId) {
        countMap.set(q.lessonId, (countMap.get(q.lessonId) || 0) + 1);
      }
    });
    const sourceChapters =
      selectedChapters.length === 0
        ? TOAN_10_CHAPTERS
        : TOAN_10_CHAPTERS.filter((c) => selectedChapters.includes(c.id));
    const showGroupHeaders = sourceChapters.length !== 1;
    const list: MultiCheckOption[] = [];
    sourceChapters.forEach((chap) => {
      const chapLabel =
        chap.term === 'chuyende' ? chap.title : `Chương ${chap.number}: ${chap.title}`;
      chap.lessons.forEach((lesson) => {
        list.push({
          value: lesson.id,
          label: `Bài ${lesson.number}: ${lesson.title}`,
          groupLabel: showGroupHeaders ? chapLabel : undefined,
          count: countMap.get(lesson.id) || 0,
        });
      });
    });
    return list;
  }, [allQuestions, selectedChapters]);

  const typeOptions = useMemo<MultiCheckOption[]>(() => {
    const countMap = new Map<QuestionType, number>();
    allQuestions.forEach((q) => {
      countMap.set(q.type, (countMap.get(q.type) || 0) + 1);
    });
    return TYPE_OPTIONS.map((t) => ({
      value: t.value,
      label: t.label,
      count: countMap.get(t.value) || 0,
    }));
  }, [allQuestions]);

  const diffOptions = useMemo<MultiCheckOption[]>(() => {
    const countMap = new Map<Difficulty, number>();
    allQuestions.forEach((q) => {
      countMap.set(q.difficulty, (countMap.get(q.difficulty) || 0) + 1);
    });
    return DIFF_OPTIONS.map((d) => ({
      value: d.value,
      label: d.label,
      count: countMap.get(d.value) || 0,
    }));
  }, [allQuestions]);

  const sourceOptions = useMemo<MultiCheckOption[]>(() => {
    const counts: Record<SourceFilterKey, number> = {
      system: 0,
      real_life: 0,
      custom: 0,
    };
    allQuestions.forEach((q) => {
      if (!q.isCustom) counts.system += 1;
      if (q.isCustom) counts.custom += 1;
      if (q.isRealLife) counts.real_life += 1;
    });
    return SOURCE_OPTIONS.map((s) => ({
      value: s.value,
      label: s.label,
      count: counts[s.value],
    }));
  }, [allQuestions]);

  const handleChangeSelectedChapters = (nextChapters: string[]) => {
    setSelectedChapters(nextChapters);
    if (nextChapters.length > 0 && selectedLessons.length > 0) {
      const allowedLessonIds = new Set<string>();
      TOAN_10_CHAPTERS.forEach((c) => {
        if (nextChapters.includes(c.id)) {
          c.lessons.forEach((l) => allowedLessonIds.add(l.id));
        }
      });
      setSelectedLessons((prev) => prev.filter((id) => allowedLessonIds.has(id)));
    }
  };

  const hasActiveFilter =
    selectedChapters.length > 0 ||
    selectedLessons.length > 0 ||
    selectedTypes.length > 0 ||
    selectedDiffs.length > 0 ||
    selectedSources.length > 0 ||
    searchText.trim().length > 0;

  const handleResetAllFilters = () => {
    setSelectedChapters([]);
    setSelectedLessons([]);
    setSelectedTypes([]);
    setSelectedDiffs([]);
    setSelectedSources([]);
    setSearchText('');
    setOpenDropdown(null);
  };

  // Deduplication checks against questions already in the Study Guide pool
  const existingIdSet = useMemo(
    () => new Set(existingQuestions.map((q) => q.id)),
    [existingQuestions]
  );

  const existingPromptSet = useMemo(
    () => new Set(existingQuestions.map((q) => normalizePromptKey(q.prompt)).filter(Boolean)),
    [existingQuestions]
  );

  const isAlreadyInPool = (q: Question) =>
    existingIdSet.has(q.id) || existingPromptSet.has(normalizePromptKey(q.prompt));

  const filteredBankQuestions = useMemo(() => {
    const keyword = searchText.trim().toLowerCase();
    return allQuestions.filter((q) => {
      if (selectedChapters.length > 0 && !selectedChapters.includes(q.chapterId)) {
        return false;
      }
      if (selectedLessons.length > 0 && (!q.lessonId || !selectedLessons.includes(q.lessonId))) {
        return false;
      }
      if (selectedTypes.length > 0 && !selectedTypes.includes(q.type)) {
        return false;
      }
      if (selectedDiffs.length > 0 && !selectedDiffs.includes(q.difficulty)) {
        return false;
      }
      if (selectedSources.length > 0) {
        const matchesAnySource =
          (selectedSources.includes('system') && !q.isCustom) ||
          (selectedSources.includes('custom') && Boolean(q.isCustom)) ||
          (selectedSources.includes('real_life') && Boolean(q.isRealLife));
        if (!matchesAnySource) return false;
      }

      if (keyword) {
        const haystack = [
          q.prompt,
          q.explanation,
          q.chapterTitle || '',
          q.sourceTitle || '',
          ...(q.options || []),
          ...(q.tfStatements?.map((s) => s.statement) || []),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(keyword)) return false;
      }
      return true;
    });
  }, [
    allQuestions,
    selectedChapters,
    selectedLessons,
    selectedTypes,
    selectedDiffs,
    selectedSources,
    searchText,
  ]);

  const availableFiltered = useMemo(
    () => filteredBankQuestions.filter((q) => !isAlreadyInPool(q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filteredBankQuestions, existingIdSet, existingPromptSet]
  );

  const selectedBankQuestions = useMemo(
    () => allQuestions.filter((q) => checkedIds[q.id] && !isAlreadyInPool(q)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [allQuestions, checkedIds, existingIdSet, existingPromptSet]
  );

  if (!isOpen) return null;

  const handleToggleCheck = (q: Question) => {
    if (isAlreadyInPool(q)) return;
    setBankNotice(null);
    setCheckedIds((prev) => ({
      ...prev,
      [q.id]: !prev[q.id],
    }));
  };

  const handleSelectAllFiltered = () => {
    setBankNotice(null);
    if (availableFiltered.length === 0) return;
    const allChecked = availableFiltered.every((q) => checkedIds[q.id]);
    setCheckedIds((prev) => {
      const next = { ...prev };
      availableFiltered.forEach((q) => {
        next[q.id] = !allChecked;
      });
      return next;
    });
  };

  const handleRandomPickByFilter = () => {
    setBankNotice(null);
    if (availableFiltered.length === 0) {
      setBankNotice('Không còn câu hỏi khả dụng nào khớp bộ lọc hiện tại (hoặc tất cả đã có trong đề cương).');
      return;
    }

    const desired = Math.max(1, Math.min(availableFiltered.length, Math.floor(randomCount || 1)));
    const pool = [...availableFiltered];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked = pool.slice(0, desired);

    setCheckedIds((prev) => {
      const next = { ...prev };
      picked.forEach((q) => {
        next[q.id] = true;
      });
      return next;
    });

    setBankNotice(
      `Đã chọn ngẫu nhiên ${picked.length} câu từ ${availableFiltered.length} câu khả dụng theo bộ lọc.`
    );
  };

  const handleConfirmAddSelected = () => {
    if (selectedBankQuestions.length === 0) {
      setBankNotice('Vui lòng tích chọn ít nhất 1 câu hỏi hoặc bấm "Rút ngẫu nhiên theo bộ lọc".');
      return;
    }

    const clones: Question[] = selectedBankQuestions.map((q) => ({
      ...q,
      options: q.options ? [...q.options] : undefined,
      tfStatements: q.tfStatements ? q.tfStatements.map((s) => ({ ...s })) : undefined,
    }));

    onAddQuestions(clones);
    setCheckedIds({});
    setBankNotice(null);
    onClose();
  };

  const handleConfirmAddManual = (e: React.FormEvent) => {
    e.preventDefault();
    setManualError(null);

    const prompt = manualPrompt.trim();
    if (!prompt) {
      setManualError('Vui lòng nhập nội dung đề bài câu hỏi.');
      return;
    }

    const id = `manual_sg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const defaultPoints =
      manualType === 'mcq'
        ? 0.25
        : manualType === 'true_false'
          ? 1.0
          : manualType === 'short_answer'
            ? 0.5
            : 1.0;

    const newQuestion: Question = {
      id,
      chapterId: defaultChapterId?.trim() || 'de-cuong',
      chapterTitle: defaultChapterTitle?.trim() || 'Đề cương ôn tập',
      lessonId:
        defaultLessonId && defaultLessonId !== 'all' ? defaultLessonId : undefined,
      type: manualType,
      difficulty: manualDifficulty,
      prompt,
      explanation:
        manualExplanation.trim() ||
        (manualType === 'essay' && manualEssaySolution.trim()
          ? manualEssaySolution.trim()
          : 'Xem hướng dẫn giải chi tiết.'),
      defaultPoints,
      isCustom: true,
    };

    if (manualType === 'mcq') {
      newQuestion.options = manualOptions.map((opt, idx) => {
        const cleaned = opt.replace(/^[A-D][.):]\s*/i, '').trim() || `Phương án ${OPTION_LETTERS[idx]}`;
        return `${OPTION_LETTERS[idx]}. ${cleaned}`;
      });
      newQuestion.correctOptionIndex = manualCorrectIdx;
    } else if (manualType === 'true_false') {
      const cleanedStmts = manualTfStatements.map((st, idx) => ({
        id: `s${idx + 1}`,
        statement: st.statement.trim() || `Mệnh đề ${idx + 1}`,
        isCorrect: Boolean(st.isCorrect),
      }));
      newQuestion.tfStatements = cleanedStmts;
    } else if (manualType === 'short_answer') {
      if (!manualShortKey.trim()) {
        setManualError('Vui lòng nhập đáp án ngắn cho câu trả lời ngắn.');
        return;
      }
      newQuestion.shortAnswerKey = manualShortKey.trim();
    } else if (manualType === 'essay') {
      newQuestion.essaySolution =
        manualEssaySolution.trim() || manualExplanation.trim() || 'Lời giải chi tiết.';
    }

    onAddQuestions([newQuestion]);
    handleResetManualDraft();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl border border-slate-200 shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header + Mode Switcher Tabs */}
        <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              {title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition cursor-pointer"
            title="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Two-Mode Tabs */}
        <div className="px-5 pt-3 border-b border-slate-200 bg-white flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('bank')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'bank'
                ? 'border-indigo-700 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Chọn từ Ngân hàng đề ({allQuestions.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('manual')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition cursor-pointer ${
              activeTab === 'manual'
                ? 'border-indigo-700 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <PenLine className="w-4 h-4" />
            <span>Nhập câu mới thủ công</span>
          </button>
        </div>

        {/* TAB 1: QUESTION BANK MATRIX PICKER */}
        {activeTab === 'bank' ? (
          <>
            {/* Matrix Multi-Select Filter Bar */}
            <div ref={filterBarRef} className="p-4 border-b border-slate-200 bg-slate-50/60 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                <MultiCheckDropdown
                  id="chapter"
                  label="Chương (chọn 1, nhiều hoặc cả)"
                  allLabel="Tất cả chương"
                  options={chapterOptions}
                  selectedValues={selectedChapters}
                  onChange={handleChangeSelectedChapters}
                  isOpen={openDropdown === 'chapter'}
                  onToggleOpen={() =>
                    setOpenDropdown((prev) => (prev === 'chapter' ? null : 'chapter'))
                  }
                  wideMenu
                />

                <MultiCheckDropdown
                  id="lesson"
                  label="Bài học (chọn 1, nhiều hoặc cả)"
                  allLabel="Tất cả bài học"
                  options={lessonOptions}
                  selectedValues={selectedLessons}
                  onChange={setSelectedLessons}
                  isOpen={openDropdown === 'lesson'}
                  onToggleOpen={() =>
                    setOpenDropdown((prev) => (prev === 'lesson' ? null : 'lesson'))
                  }
                  wideMenu
                />

                <MultiCheckDropdown
                  id="type"
                  label="Dạng câu hỏi"
                  allLabel="Tất cả dạng"
                  options={typeOptions}
                  selectedValues={selectedTypes}
                  onChange={(vals) => setSelectedTypes(vals as QuestionType[])}
                  isOpen={openDropdown === 'type'}
                  onToggleOpen={() =>
                    setOpenDropdown((prev) => (prev === 'type' ? null : 'type'))
                  }
                />

                <MultiCheckDropdown
                  id="diff"
                  label="Mức độ"
                  allLabel="Tất cả mức độ"
                  options={diffOptions}
                  selectedValues={selectedDiffs}
                  onChange={(vals) => setSelectedDiffs(vals as Difficulty[])}
                  isOpen={openDropdown === 'diff'}
                  onToggleOpen={() =>
                    setOpenDropdown((prev) => (prev === 'diff' ? null : 'diff'))
                  }
                  alignRight
                />

                <MultiCheckDropdown
                  id="source"
                  label="Nguồn câu hỏi"
                  allLabel="Cả kho chuẩn & Cloud GV"
                  options={sourceOptions}
                  selectedValues={selectedSources}
                  onChange={(vals) => setSelectedSources(vals as SourceFilterKey[])}
                  isOpen={openDropdown === 'source'}
                  onToggleOpen={() =>
                    setOpenDropdown((prev) => (prev === 'source' ? null : 'source'))
                  }
                  alignRight
                />
              </div>

              {/* Search + Quick Random Pick Row */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Tìm theo từ khóa đề bài, công thức, tên tài liệu..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-white text-xs text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-slate-200">
                    <span className="text-[11px] font-semibold text-slate-600">Số câu:</span>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      value={randomCount}
                      onChange={(e) =>
                        setRandomCount(Math.max(1, Math.min(100, Number(e.target.value) || 1)))
                      }
                      className="w-14 px-2 py-1 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-slate-900 text-center tabular-nums focus:outline-none focus:border-indigo-500"
                    />
                    <button
                      type="button"
                      onClick={handleRandomPickByFilter}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold transition cursor-pointer"
                    >
                      <Shuffle className="w-3.5 h-3.5" />
                      <span>Rút ngẫu nhiên theo bộ lọc</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => void reload()}
                    disabled={isBankLoading}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                    title="Đồng bộ lại câu hỏi từ Firestore"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isBankLoading ? 'animate-spin' : ''}`} />
                    <span>Làm mới</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2.5 text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Filter className="w-3.5 h-3.5 text-indigo-600" />
                    <span>
                      Khớp bộ lọc: <strong className="text-slate-900">{filteredBankQuestions.length}</strong> câu
                      {' '}({availableFiltered.length} câu chưa thêm)
                    </span>
                  </span>
                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={handleResetAllFilters}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-[11px] font-bold text-slate-600 hover:text-indigo-700 hover:border-indigo-300 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Đặt lại bộ lọc</span>
                    </button>
                  )}
                </div>
                {availableFiltered.length > 0 && (
                  <button
                    type="button"
                    onClick={handleSelectAllFiltered}
                    className="font-bold text-indigo-700 hover:underline cursor-pointer"
                  >
                    {availableFiltered.every((q) => checkedIds[q.id])
                      ? 'Bỏ chọn các câu đang lọc'
                      : `Chọn tất cả ${availableFiltered.length} câu đang lọc`}
                  </button>
                )}
              </div>

              {bankNotice && (
                <div className="px-3 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-900 font-medium">
                  {bankNotice}
                </div>
              )}
            </div>

            {/* Filtered Question Cards List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5 bg-slate-50/40">
              {filteredBankQuestions.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <Database className="w-8 h-8 text-slate-300 mx-auto" />
                  <div className="text-sm font-bold text-slate-600">
                    Không tìm thấy câu hỏi nào khớp bộ lọc
                  </div>
                  <p className="text-xs text-slate-400">
                    Thử mở rộng điều kiện Chương, Dạng câu hỏi, Mức độ hoặc xóa từ khóa tìm kiếm.
                  </p>
                </div>
              ) : (
                filteredBankQuestions.map((q) => {
                  const duplicate = isAlreadyInPool(q);
                  const checked = !duplicate && Boolean(checkedIds[q.id]);
                  const chapterLabel =
                    q.chapterTitle || chapterMetaMap.get(q.chapterId) || q.chapterId;
                  const lessonLabel = q.lessonId
                    ? lessonMetaMap.get(`${q.chapterId}::${q.lessonId}`) || q.lessonId
                    : null;

                  return (
                    <div
                      key={q.id}
                      onClick={() => handleToggleCheck(q)}
                      className={`p-3.5 rounded-2xl border transition ${
                        duplicate
                          ? 'bg-slate-100/80 border-slate-200 opacity-65 cursor-not-allowed'
                          : checked
                            ? 'bg-indigo-50/60 border-indigo-400 shadow-xs cursor-pointer'
                            : 'bg-white border-slate-200 hover:border-indigo-300 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={duplicate}
                          onChange={() => handleToggleCheck(q)}
                          onClick={(e) => e.stopPropagation()}
                          className="mt-1 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer disabled:cursor-not-allowed"
                        />

                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="font-bold text-indigo-800 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md">
                              {TYPE_BADGE_MAP[q.type]}
                            </span>
                            <span className="font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
                              {q.difficulty}
                            </span>
                            <span className="text-slate-500 truncate max-w-[260px]">
                              {chapterLabel}
                              {lessonLabel ? ` • ${lessonLabel}` : ''}
                            </span>
                            {q.isRealLife && (
                              <span className="font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-md">
                                Ứng dụng thực tế 🌍
                              </span>
                            )}
                            {q.isCustom && (
                              <span className="font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                                Cloud GV
                              </span>
                            )}
                            {duplicate && (
                              <span className="inline-flex items-center gap-1 font-bold text-slate-600 bg-slate-200/80 px-2 py-0.5 rounded-md ml-auto">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>{existingBadgeText}</span>
                              </span>
                            )}
                          </div>

                          <div className="text-xs text-slate-900 leading-relaxed">
                            <MathView text={q.prompt} />
                          </div>

                          {q.type === 'mcq' && q.options && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-700">
                              {q.options.map((opt, oIdx) => (
                                <div
                                  key={oIdx}
                                  className={`px-2.5 py-1 rounded-lg border ${
                                    q.correctOptionIndex === oIdx
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold'
                                      : 'bg-slate-50 border-slate-200/80'
                                  }`}
                                >
                                  <MathView text={opt} />
                                </div>
                              ))}
                            </div>
                          )}

                          {q.type === 'true_false' && q.tfStatements && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-700">
                              {q.tfStatements.map((st, sIdx) => (
                                <div
                                  key={st.id || sIdx}
                                  className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 flex items-start justify-between gap-2"
                                >
                                  <span className="min-w-0">
                                    <strong>{String.fromCharCode(97 + sIdx)}) </strong>
                                    <MathView text={st.statement} />
                                  </span>
                                  <span
                                    className={`font-bold shrink-0 ${
                                      st.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                                    }`}
                                  >
                                    {st.isCorrect ? 'Đ' : 'S'}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}

                          {q.type === 'short_answer' && q.shortAnswerKey && (
                            <div className="text-[11px] text-emerald-800 font-semibold">
                              Đáp án: {q.shortAnswerKey}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Modal Footer for Tab 1 */}
            <div className="px-5 py-3.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-600">
                Đang chọn:{' '}
                <strong className="text-indigo-700 text-sm tabular-nums">
                  {selectedBankQuestions.length}
                </strong>{' '}
                câu hỏi
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  onClick={handleConfirmAddSelected}
                  disabled={selectedBankQuestions.length === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 disabled:bg-indigo-300 text-white text-xs font-bold shadow-xs transition cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>
                    Thêm các câu đã chọn ({selectedBankQuestions.length})
                  </span>
                </button>
              </div>
            </div>
          </>
        ) : (
          /* TAB 2: MANUAL QUESTION COMPOSER */
          <form onSubmit={handleConfirmAddManual} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <DraftStatusBar
                compact
                lastSavedAt={manualLastSavedAt}
                isDirty={isManualDirty}
                onResetDraft={handleResetManualDraft}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Dạng câu hỏi
                  </label>
                  <select
                    value={manualType}
                    onChange={(e) => setManualType(e.target.value as QuestionType)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
                  >
                    {TYPE_OPTIONS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mức độ nhận thức
                  </label>
                  <select
                    value={manualDifficulty}
                    onChange={(e) => setManualDifficulty(e.target.value as Difficulty)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
                  >
                    {DIFF_OPTIONS.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nội dung câu hỏi (hỗ trợ công thức LaTeX trong $...$ hoặc $$...$$)
                </label>
                <textarea
                  rows={3}
                  value={manualPrompt}
                  onChange={(e) => setManualPrompt(e.target.value)}
                  placeholder="Ví dụ: Tìm tập xác định của hàm số $y = \frac{1}{\sqrt{x-2}}$..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
                {manualPrompt.trim() && (
                  <div className="mt-1.5 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Xem trước công thức:
                    </span>
                    <MathView text={manualPrompt} />
                  </div>
                )}
              </div>

              {manualType === 'mcq' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">
                    4 phương án lựa chọn (tích chọn đáp án đúng)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {OPTION_LETTERS.map((letter, idx) => (
                      <div
                        key={letter}
                        className={`flex items-center gap-2 p-2 rounded-xl border ${
                          manualCorrectIdx === idx
                            ? 'bg-emerald-50 border-emerald-300'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <input
                          type="radio"
                          name="manual_mcq_correct"
                          checked={manualCorrectIdx === idx}
                          onChange={() => setManualCorrectIdx(idx)}
                          className="cursor-pointer"
                        />
                        <span className="text-xs font-bold text-slate-700">{letter}.</span>
                        <input
                          type="text"
                          value={manualOptions[idx]}
                          onChange={(e) => {
                            const next = [...manualOptions];
                            next[idx] = e.target.value;
                            setManualOptions(next);
                          }}
                          className="flex-1 px-2 py-1 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {manualType === 'true_false' && (
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-700">
                    4 mệnh đề Đúng / Sai
                  </label>
                  <div className="space-y-2">
                    {manualTfStatements.map((st, idx) => (
                      <div
                        key={st.id}
                        className="flex items-center gap-2 p-2 rounded-xl border border-slate-200 bg-slate-50"
                      >
                        <span className="text-xs font-bold text-slate-700 w-5">
                          {String.fromCharCode(97 + idx)})
                        </span>
                        <input
                          type="text"
                          value={st.statement}
                          onChange={(e) => {
                            const next = [...manualTfStatements];
                            next[idx] = { ...next[idx], statement: e.target.value };
                            setManualTfStatements(next);
                          }}
                          placeholder={`Nhập mệnh đề ${String.fromCharCode(97 + idx)}...`}
                          className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                        />
                        <select
                          value={st.isCorrect ? 'true' : 'false'}
                          onChange={(e) => {
                            const next = [...manualTfStatements];
                            next[idx] = { ...next[idx], isCorrect: e.target.value === 'true' };
                            setManualTfStatements(next);
                          }}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-bold text-slate-800"
                        >
                          <option value="true">Đúng</option>
                          <option value="false">Sai</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {manualType === 'short_answer' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Đáp số chuẩn (VD: 12, -3/4, 4.5)
                  </label>
                  <input
                    type="text"
                    value={manualShortKey}
                    onChange={(e) => setManualShortKey(e.target.value)}
                    placeholder="Nhập đáp số chính xác..."
                    className="w-full sm:w-64 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              {manualType === 'essay' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Lời giải chi tiết bài tự luận
                  </label>
                  <textarea
                    rows={3}
                    value={manualEssaySolution}
                    onChange={(e) => setManualEssaySolution(e.target.value)}
                    placeholder="Nhập các bước giải chi tiết..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Giải thích / Hướng dẫn giải (tùy chọn)
                </label>
                <textarea
                  rows={2}
                  value={manualExplanation}
                  onChange={(e) => setManualExplanation(e.target.value)}
                  placeholder="Hướng dẫn giải ngắn gọn để xuất trong bảng đáp án..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {manualError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                  {manualError}
                </div>
              )}
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 bg-white flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shadow-xs transition cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{manualSubmitLabel}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
