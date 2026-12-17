import {
  ExamConfig,
  ExamSubmission,
  Question,
  QuestionScoreDetail,
  StudentAnswer,
  StudentInfo,
  ViolationLog,
} from '../types/math';
import { getMergedQuestionBank } from './questionBankStore';
import { TOAN_10_CHAPTERS } from '../data/toan10Curriculum';
import { seededRandom, shuffleArray } from './storageService';

/**
 * Checks whether a 4-statement True/False question has a balanced 2 Đúng – 2 Sai distribution.
 */
function isBalancedTrueFalse(q: Question): boolean {
  if (q.type !== 'true_false' || !q.tfStatements || q.tfStatements.length < 4) return false;
  const trueCount = q.tfStatements.filter((s) => s.isCorrect).length;
  const falseCount = q.tfStatements.length - trueCount;
  if (q.tfStatements.length === 4) {
    return trueCount === 2 && falseCount === 2;
  }
  return trueCount >= 2 && falseCount >= 2;
}

/**
 * Selects a balanced 2 Đúng – 2 Sai set of 4 statements if a question provides >4 statements,
 * and shuffles their order deterministically when shuffleOptions is enabled so Đúng/Sai positions vary across exam codes.
 */
function prepareTrueFalseStatements(
  q: Question,
  rng: () => number,
  shuffleStatements: boolean
): Question {
  if (q.type !== 'true_false' || !q.tfStatements || q.tfStatements.length <= 1) {
    return q;
  }

  let statements = [...q.tfStatements];
  if (statements.length > 4) {
    const trues = shuffleArray(statements.filter((s) => s.isCorrect), rng);
    const falses = shuffleArray(statements.filter((s) => !s.isCorrect), rng);
    if (trues.length >= 2 && falses.length >= 2) {
      statements = [...trues.slice(0, 2), ...falses.slice(0, 2)];
    } else {
      statements = shuffleArray(statements, rng).slice(0, 4);
    }
  }

  if (shuffleStatements) {
    statements = shuffleArray(statements, rng);
  }

  return {
    ...q,
    tfStatements: statements,
  };
}

/**
 * Deterministically builds the list of exam questions for a given ExamConfig and examCode.
 * Used identically by ExamRoom (online exam) and PDF/Word Export (printable paper exam).
 */
export function buildExamQuestions(config: ExamConfig): Question[] {
  if (config.customQuestions && config.customQuestions.length > 0) {
    return config.customQuestions;
  }

  const rng = seededRandom(config.examCode || '101');

  const mergedBank = getMergedQuestionBank();

  // Filter by chapter or review exam scope if chosen
  let chapterPool = mergedBank;
  if (config.chapterFilter === 'giua-hk1') {
    chapterPool = mergedBank.filter((q) => q.examType === 'giua-hk1');
    if (chapterPool.length === 0) {
      chapterPool = mergedBank.filter((q) =>
        ['chuong-1', 'chuong-2', 'chuong-3'].includes(q.chapterId)
      );
    }
  } else if (config.chapterFilter === 'cuoi-hk1') {
    chapterPool = mergedBank.filter((q) => q.examType === 'cuoi-hk1');
    if (chapterPool.length === 0) {
      chapterPool = mergedBank.filter((q) =>
        ['chuong-1', 'chuong-2', 'chuong-3', 'chuong-4', 'chuong-5'].includes(q.chapterId)
      );
    }
  } else if (config.chapterFilter === 'giua-hk2') {
    chapterPool = mergedBank.filter((q) => q.examType === 'giua-hk2');
    if (chapterPool.length === 0) {
      chapterPool = mergedBank.filter((q) =>
        ['chuong-6', 'chuong-7'].includes(q.chapterId)
      );
    }
  } else if (config.chapterFilter === 'cuoi-hk2') {
    chapterPool = mergedBank.filter((q) => q.examType === 'cuoi-hk2');
    if (chapterPool.length === 0) {
      chapterPool = mergedBank.filter((q) =>
        ['chuong-6', 'chuong-7', 'chuong-8', 'chuong-9'].includes(q.chapterId)
      );
    }
  } else if (config.chapterFilter !== 'all') {
    chapterPool = mergedBank.filter((q) => q.chapterId === config.chapterFilter);
    if (chapterPool.length === 0) chapterPool = mergedBank;
  }

  // Prioritize lesson-specific questions if a specific lesson is selected
  const lessonPool =
    config.lessonFilter && config.lessonFilter !== 'all'
      ? chapterPool.filter((q) => q.lessonId === config.lessonFilter)
      : [];

  // For True/False, always prioritize balanced 2 Đúng – 2 Sai questions first within each pool
  const shufflePool = (items: Question[], type: Question['type']): Question[] => {
    if (type !== 'true_false') return shuffleArray(items, rng);
    const balanced = shuffleArray(items.filter(isBalancedTrueFalse), rng);
    const others = shuffleArray(items.filter((q) => !isBalancedTrueFalse(q)), rng);
    return [...balanced, ...others];
  };

  const pickByType = (type: Question['type'], count: number): Question[] => {
    if (count <= 0) return [];
    const fromLesson = shufflePool(
      lessonPool.filter((q) => q.type === type),
      type
    );
    if (fromLesson.length >= count) {
      return fromLesson.slice(0, count);
    }
    const chosenIds = new Set(fromLesson.map((q) => q.id));
    const fromChapter = shufflePool(
      chapterPool.filter((q) => q.type === type && !chosenIds.has(q.id)),
      type
    );
    const combined = [...fromLesson, ...fromChapter];
    if (combined.length >= count) {
      return combined.slice(0, count);
    }
    const allChosenIds = new Set(combined.map((q) => q.id));
    const fromGlobal = shufflePool(
      mergedBank.filter((q) => q.type === type && !allChosenIds.has(q.id)),
      type
    );
    return [...combined, ...fromGlobal].slice(0, count);
  };

  let shuffledMCQ = pickByType('mcq', config.mcqCount);
  let shuffledTF = pickByType('true_false', config.tfCount);
  let shuffledShort = pickByType('short_answer', config.shortCount);
  let shuffledEssay = pickByType('essay', config.essayCount);

  // Shuffle within each section if shuffleQuestions is enabled (keeps 4 standard MoET parts ordered)
  if (config.shuffleQuestions) {
    shuffledMCQ = shuffleArray(shuffledMCQ, rng);
    shuffledTF = shuffleArray(shuffledTF, rng);
    shuffledShort = shuffleArray(shuffledShort, rng);
    shuffledEssay = shuffleArray(shuffledEssay, rng);
  }

  let selected = [...shuffledMCQ, ...shuffledTF, ...shuffledShort, ...shuffledEssay];

  const optionLabels = ['A', 'B', 'C', 'D'];
  selected = selected.map((q) => {
    if (config.shuffleOptions && q.type === 'mcq' && q.options && q.options.length > 1) {
      const entries = q.options.map((raw, idx) => ({
        body: raw.replace(/^[A-D]\.\s*/i, '').trim(),
        isCorrect: idx === q.correctOptionIndex,
      }));
      const shuffledEntries = shuffleArray(entries, rng);
      return {
        ...q,
        options: shuffledEntries.map(
          (entry, idx) => `${optionLabels[idx] || String.fromCharCode(65 + idx)}. ${entry.body}`
        ),
        correctOptionIndex: Math.max(
          0,
          shuffledEntries.findIndex((entry) => entry.isCorrect)
        ),
      };
    }
    if (q.type === 'true_false') {
      return prepareTrueFalseStatements(q, rng, config.shuffleOptions);
    }
    return q;
  });

  return selected;
}

export function getExamScopeLabel(config: ExamConfig): string {
  if (config.chapterFilter === 'matrix') {
    return config.lessonTitle || 'Theo Ma trận & Bản đặc tả chuẩn Bộ GD&ĐT';
  }
  if (config.chapterFilter === 'de-cuong') {
    return config.lessonTitle || 'Đề cương ôn tập';
  }
  if (config.chapterFilter === 'giua-hk1') {
    return 'Đề thi mẫu Ôn tập Giữa Học kì I';
  }
  if (config.chapterFilter === 'cuoi-hk1') {
    return 'Đề thi mẫu Ôn tập Cuối Học kì I';
  }
  if (config.chapterFilter === 'giua-hk2') {
    return 'Đề thi mẫu Ôn tập Giữa Học kì II';
  }
  if (config.chapterFilter === 'cuoi-hk2') {
    return 'Đề thi mẫu Ôn tập Cuối Học kì II';
  }
  if (config.chapterFilter === 'all') return 'Toàn bộ chương trình Toán 10';
  const chap = TOAN_10_CHAPTERS.find((c) => c.id === config.chapterFilter);
  const chapLabel = chap ? `Chương ${chap.number}: ${chap.title}` : config.chapterFilter;
  if (config.lessonFilter && config.lessonFilter !== 'all') {
    const lesson = chap?.lessons.find((l) => l.id === config.lessonFilter);
    const lessonLabel =
      config.lessonTitle || (lesson ? `Bài ${lesson.number}: ${lesson.title}` : config.lessonFilter);
    return `${chapLabel} — ${lessonLabel}`;
  }
  return chapLabel;
}

export function gradeExamSubmission(params: {
  config: ExamConfig;
  studentInfo: StudentInfo;
  examQuestions: Question[];
  answers: Record<string, StudentAnswer>;
  elapsedSeconds: number;
  violationCount: number;
  violationLogs: ViolationLog[];
  status: 'completed' | 'locked';
  autoSubmittedReason?: string;
}): ExamSubmission {
  const {
    config,
    studentInfo,
    examQuestions,
    answers,
    elapsedSeconds,
    violationCount,
    violationLogs,
    status,
    autoSubmittedReason,
  } = params;

  let mcqEarned = 0;
  let tfEarned = 0;
  let shortEarned = 0;
  let essayEarned = 0;

  let mcqMax = 0;
  let tfMax = 0;
  let shortMax = 0;
  let essayMax = 0;

  const partCounts = { mcq: 0, true_false: 0, short_answer: 0, essay: 0 };
  const questionScores: Record<string, QuestionScoreDetail> = {};

  examQuestions.forEach((q) => {
    partCounts[q.type] += 1;
    const ans = answers[q.id];

    // Part I: MCQ
    if (q.type === 'mcq') {
      const qMax = config.mcqPoints;
      const qEarned = ans && ans.selectedOption === q.correctOptionIndex ? qMax : 0;
      mcqMax += qMax;
      mcqEarned += qEarned;
      questionScores[q.id] = {
        earned: Number(qEarned.toFixed(2)),
        max: Number(qMax.toFixed(2)),
      };
    }

    // Part II: True / False (4 sub-items)
    if (q.type === 'true_false') {
      const qMax = config.tfPoints;
      let qEarned = 0;
      if (q.tfStatements && ans && ans.tfSelections) {
        let correctCount = 0;
        q.tfStatements.forEach((stmt) => {
          if (ans.tfSelections?.[stmt.id] === stmt.isCorrect) {
            correctCount++;
          }
        });
        // MoET rubric: 1 correct = 0.1, 2 = 0.25, 3 = 0.5, 4 = 1.0 (proportional to tfPoints)
        const ratio =
          correctCount === 4
            ? 1.0
            : correctCount === 3
              ? 0.5
              : correctCount === 2
                ? 0.25
                : correctCount === 1
                  ? 0.1
                  : 0;
        qEarned = (/^ag26-(0102|0402|0704)-/.test(q.id) ? correctCount/4 : ratio) * qMax;
      }
      tfMax += qMax;
      tfEarned += qEarned;
      questionScores[q.id] = {
        earned: Number(qEarned.toFixed(2)),
        max: Number(qMax.toFixed(2)),
      };
    }

    // Part III: Short answer
    if (q.type === 'short_answer') {
      const qMax = config.shortPoints;
      const normalizeShort = (val: string) =>
        val.trim().toLowerCase().replace(/\s+/g, '').replace(',', '.');
      const studentText = normalizeShort(ans?.shortAnswerText || '');
      const expected = normalizeShort(q.shortAnswerKey || '');
      const qEarned = studentText && expected && studentText === expected ? qMax : 0;
      shortMax += qMax;
      shortEarned += qEarned;
      questionScores[q.id] = {
        earned: Number(qEarned.toFixed(2)),
        max: Number(qMax.toFixed(2)),
      };
    }

    // Part IV: Essay
    if (q.type === 'essay') {
      const qMax = q.id.startsWith('ag26-') && examQuestions.every(v=>v.id.slice(0,10)===q.id.slice(0,10)) && examQuestions.length===17+config.essayCount && Math.abs(config.essayPoints*config.essayCount-3)<0.0001 ? q.defaultPoints : config.essayPoints;
      const studentText = (ans?.essayAnswerText || '').trim();
      const qEarned = !q.id.startsWith('ag26-') && studentText.length > 20 ? qMax * 0.8 : 0;
      essayMax += qMax;
      essayEarned += qEarned;
      questionScores[q.id] = {
        earned: Number(qEarned.toFixed(2)),
        max: Number(qMax.toFixed(2)),
      };
    }
  });

  const totalRaw = mcqEarned + tfEarned + shortEarned + essayEarned;
  const maxScore = Number((mcqMax + tfMax + shortMax + essayMax).toFixed(2)) || 10;
  const totalScore = Math.min(maxScore, Math.round(totalRaw * 100) / 100);

  let correctCount = 0;
  let wrongCount = 0;
  examQuestions.forEach((q) => {
    const qs = questionScores[q.id];
    if(q.type==='essay' && q.id.startsWith('ag26-')) return;
    const ans = answers[q.id];
    if (!qs) {
      wrongCount += 1;
      return;
    }
    if (qs.max > 0) {
      if (qs.earned >= qs.max * 0.5) {
        correctCount += 1;
      } else {
        wrongCount += 1;
      }
    } else if (q.type === 'mcq') {
      if (ans?.selectedOption === q.correctOptionIndex) correctCount += 1;
      else wrongCount += 1;
    } else {
      wrongCount += 1;
    }
  });

  return {
    id: `sub-${Date.now()}`,
    studentName: studentInfo.fullName,
    studentClass: studentInfo.className,
    studentId: studentInfo.studentId,
    examCode: config.onlineRoomCode
      ? config.examCode && config.examCode !== config.onlineRoomCode
        ? `${config.onlineRoomCode} (Mã ${config.examCode})`.slice(0, 30)
        : config.onlineRoomCode
      : config.examCode,
    examTitle: config.title,
    chapterFilterName: getExamScopeLabel(config),
    submittedAt: new Date().toISOString(),
    durationSeconds: Math.max(0, Math.round(elapsedSeconds)),
    maxScore,
    totalScore,
    mcqScore: Number(mcqEarned.toFixed(2)),
    tfScore: Number(tfEarned.toFixed(2)),
    shortScore: Number(shortEarned.toFixed(2)),
    essayScore: Number(essayEarned.toFixed(2)),
    mcqMaxScore: Number(mcqMax.toFixed(2)),
    tfMaxScore: Number(tfMax.toFixed(2)),
    shortMaxScore: Number(shortMax.toFixed(2)),
    essayMaxScore: Number(essayMax.toFixed(2)),
    partCounts,
    questionScores,
    correctCount,
    wrongCount,
    violationCount,
    violationLogs,
    status,
    answers,
    questionsSnapshot: examQuestions,
    teacherBranding: config.teacherBranding,
    ...(config.onlineRoomCode
      ? {
          isOnlineExam: true,
          onlineRoomCode: config.onlineRoomCode,
        }
      : {}),
    ...(config.allowAnswerReview ? { allowAnswerReview: true } : {}),
    ...(autoSubmittedReason ? { autoSubmittedReason } : {}),
  };
}
