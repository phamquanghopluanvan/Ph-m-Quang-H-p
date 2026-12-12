import { TOAN_10_CHAPTERS } from '../../data/toan10Curriculum';
import { getMergedQuestionBank } from '../../services/questionBankStore';
import { Question } from '../../types/math';

export type GameTopicId =
  | 'all'
  | 'term_1'
  | 'term_2'
  | 'topic_algebra'
  | 'topic_geometry'
  | 'topic_comb_prob'
  | 'chuong-1'
  | 'chuong-2'
  | 'chuong-3'
  | 'chuong-4'
  | 'chuong-5'
  | 'chuong-6'
  | 'chuong-7'
  | 'chuong-8'
  | 'chuong-9';

export interface GameTopicMeta {
  id: GameTopicId;
  label: string;
  shortLabel: string;
  group: 'overview' | 'theme' | 'chapter';
  chapterIds: string[];
}

export const GAME_TOPICS: GameTopicMeta[] = [
  {
    id: 'all',
    label: 'Tổng hợp cả năm Toán 10',
    shortLabel: 'Tất cả chương',
    group: 'overview',
    chapterIds: [
      'chuong-1',
      'chuong-2',
      'chuong-3',
      'chuong-4',
      'chuong-5',
      'chuong-6',
      'chuong-7',
      'chuong-8',
      'chuong-9',
    ],
  },
  {
    id: 'term_1',
    label: 'Học kỳ I (Chương I – V)',
    shortLabel: 'Học kỳ I',
    group: 'overview',
    chapterIds: ['chuong-1', 'chuong-2', 'chuong-3', 'chuong-4', 'chuong-5'],
  },
  {
    id: 'term_2',
    label: 'Học kỳ II (Chương VI – IX)',
    shortLabel: 'Học kỳ II',
    group: 'overview',
    chapterIds: ['chuong-6', 'chuong-7', 'chuong-8', 'chuong-9'],
  },
  {
    id: 'topic_algebra',
    label: 'Chủ đề Đại số & Hàm số',
    shortLabel: 'Đại số & Hàm số',
    group: 'theme',
    chapterIds: ['chuong-1', 'chuong-2', 'chuong-6'],
  },
  {
    id: 'topic_geometry',
    label: 'Chủ đề Hình học, Vectơ & Tọa độ Oxy',
    shortLabel: 'Hình học & Oxy',
    group: 'theme',
    chapterIds: ['chuong-3', 'chuong-4', 'chuong-7'],
  },
  {
    id: 'topic_comb_prob',
    label: 'Chủ đề Thống kê, Tổ hợp & Xác suất',
    shortLabel: 'Thống kê & Xác suất',
    group: 'theme',
    chapterIds: ['chuong-5', 'chuong-8', 'chuong-9'],
  },
  ...TOAN_10_CHAPTERS.filter((c) => c.term !== 'chuyende').map((c) => ({
    id: c.id as GameTopicId,
    label: `Chương ${c.number}: ${c.title}`,
    shortLabel: `Chương ${c.number}`,
    group: 'chapter' as const,
    chapterIds: [c.id],
  })),
];

export interface GameLessonMeta {
  id: string;
  chapterId: string;
  number: string;
  title: string;
  label: string;
  shortLabel: string;
}

export function getTopicMeta(topicId: GameTopicId): GameTopicMeta {
  return GAME_TOPICS.find((t) => t.id === topicId) || GAME_TOPICS[0];
}

export function getChapterLessons(chapterId: string): GameLessonMeta[] {
  const chap = TOAN_10_CHAPTERS.find((c) => c.id === chapterId);
  if (!chap) return [];
  const seen = new Set<string>();
  const list: GameLessonMeta[] = [];
  for (const lesson of chap.lessons) {
    if (seen.has(lesson.id)) continue;
    seen.add(lesson.id);
    const isEnd = lesson.id.startsWith('bai-cuoi-chuong');
    const shortLabel = isEnd ? `Ôn tập Ch.${chap.number}` : `Bài ${lesson.number}`;
    const label = isEnd ? lesson.title : `Bài ${lesson.number}: ${lesson.title}`;
    list.push({
      id: lesson.id,
      chapterId: chap.id,
      number: String(lesson.number),
      title: lesson.title,
      label,
      shortLabel,
    });
  }
  return list;
}

export function getScopeDisplayInfo(
  topicId: GameTopicId,
  lessonId?: string | null
): { label: string; shortLabel: string } {
  const topicMeta = getTopicMeta(topicId);
  if (!lessonId || topicMeta.group !== 'chapter') {
    return { label: topicMeta.label, shortLabel: topicMeta.shortLabel };
  }
  const lesson = getChapterLessons(topicId).find((l) => l.id === lessonId);
  if (!lesson) {
    return { label: topicMeta.label, shortLabel: topicMeta.shortLabel };
  }
  return {
    label: `${topicMeta.shortLabel} · ${lesson.label}`,
    shortLabel: `${lesson.shortLabel} (${topicMeta.shortLabel})`,
  };
}

function matchesLessonByKeywords(text: string, lessonId: string): boolean {
  if (lessonId.startsWith('bai-cuoi-chuong')) return true;
  const lower = text.toLowerCase();
  switch (lessonId) {
    case 'bai-1':
      return /mệnh đề|phủ định|kéo theo|đảo|tương đương|điều kiện cần|\\forall|\\exists|với mọi|tồn tại/.test(lower);
    case 'bai-2':
      return /tập hợp|tập con|giao|hợp|hiệu|phần bù|khoảng|đoạn|\\cap|\\cup|\\setminus|\\subset|\\mathbb/.test(lower);
    case 'bai-3':
      return !/hệ bất phương trình|lớn nhất|nhỏ nhất|lợi nhuận|tối ưu|đa giác/.test(lower);
    case 'bai-4':
      return /hệ bất phương trình|lớn nhất|nhỏ nhất|lợi nhuận|tối ưu|đa giác|f\(x/.test(lower);
    case 'bai-5':
      return /\\sin|\\cos|\\tan|\\cot|120|135|150|góc tù|góc bù|nửa đường tròn|lượng giác/.test(lower);
    case 'bai-6':
      return /tam giác|diện tích|định lí côsin|định lí sin|hê-rông|bán kính|chu vi|chiều cao|cạnh/.test(lower);
    case 'bai-7':
      return /cùng phương|cùng hướng|ngược hướng|bằng nhau|độ dài|vectơ-không|vectơ không|khái niệm/.test(lower);
    case 'bai-8':
      return /tổng|hiệu|quy tắc ba điểm|hình bình hành|vectơ đối|\+|−|-/.test(lower);
    case 'bai-9':
      return /tích của một vectơ|trung điểm|trọng tâm|thẳng hàng|k\\vec|2\\overrightarrow|3\\overrightarrow/.test(lower);
    case 'bai-10':
      return /tọa độ|oxy|\\vec\{i\}|\\vec\{j\}|hoành độ|tung độ|\(\s*-?\d/.test(lower);
    case 'bai-11':
      return /tích vô hướng|vuông góc|\\perp|\\cdot|góc giữa|công của lực|lực/.test(lower);
    case 'bai-12':
      return /gần đúng|sai số|quy tròn|làm tròn|độ chính xác|\\Delta_a|\\delta_a/.test(lower);
    case 'bai-13':
      return /trung bình|trung vị|mốt|tứ phân vị|q_1|q_2|q_3|\\bar\{x\}|m_e|m_o/.test(lower);
    case 'bai-14':
      return /khoảng biến thiên|khoảng tứ phân vị|phương sai|độ lệch chuẩn|phân tán|ngoại lệ|bất thường|\\Delta_q|s\^2/.test(lower);
    case 'bai-15':
      return /tập xác định|tập giá trị|đồng biến|nghịch biến|hàm số(?! bậc hai)/.test(lower);
    case 'bai-16':
      return /bậc hai|parabol|đỉnh|trục đối xứng|bề lõm|quỹ đạo|cổng/.test(lower);
    case 'bai-17':
      return /tam thức|bất phương trình|xét dấu|biệt thức|\\Delta|luôn dương|luôn âm/.test(lower);
    case 'bai-18':
      return /\\sqrt|căn thức|quy về|bình phương hai vế/.test(lower);
    case 'bai-19':
      return /đường thẳng|pháp tuyến|chỉ phương|tham số|tổng quát|đoạn chắn/.test(lower);
    case 'bai-20':
      return /khoảng cách|vị trí tương đối|song song|vuông góc|góc giữa hai đường|d\(/.test(lower);
    case 'bai-21':
      return /đường tròn|tâm|bán kính|tiếp tuyến/.test(lower);
    case 'bai-22':
      return /elip|hypebol|parabol|conic|tiêu điểm|tiêu cự|đường chuẩn/.test(lower);
    case 'bai-23':
      return /quy tắc cộng|quy tắc nhân|sơ đồ cây|lập được bao nhiêu số|chọn một bộ/.test(lower);
    case 'bai-24':
      return /hoán vị|chỉnh hợp|tổ hợp|a_|c_|p_|sắp xếp|chọn|đường chéo|tam giác/.test(lower);
    case 'bai-25':
      return /nhị thức|newton|khai triển|hệ số của|số hạng|pascal/.test(lower);
    case 'bai-26':
      return /không gian mẫu|biến cố|định nghĩa cổ điển|gieo|xúc xắc|đồng xu|nguyên tố|chính phương/.test(lower);
    case 'bai-27':
      return /biến cố đối|ít nhất|hộp|bi|thẻ|xếp ngẫu nhiên|tổ hợp|chọn ngẫu nhiên/.test(lower);
    default:
      return true;
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface SpeedQuizItem {
  id: string;
  chapterLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export function buildSpeedQuizPool(topicId: GameTopicId, lessonId?: string | null): SpeedQuizItem[] {
  const meta = getTopicMeta(topicId);
  const allowed = new Set(meta.chapterIds);

  const chapterMap = new Map<string, string>();
  const lessonLabelMap = new Map<string, string>();
  TOAN_10_CHAPTERS.forEach((c) => {
    chapterMap.set(c.id, `Chương ${c.number}`);
    c.lessons.forEach((l) => {
      const lbl = l.id.startsWith('bai-cuoi-chuong') ? `Ôn tập Ch.${c.number}` : `Bài ${l.number} · Ch.${c.number}`;
      lessonLabelMap.set(l.id, lbl);
    });
  });

  const toQuizItem = (q: Question): SpeedQuizItem => ({
    id: q.id,
    chapterLabel:
      (q.lessonId && lessonLabelMap.get(q.lessonId)) || chapterMap.get(q.chapterId) || 'Toán 10',
    prompt: q.prompt,
    options: q.options || [],
    correctIndex: q.correctOptionIndex ?? 0,
    explanation: q.explanation,
  });

  const bank = getMergedQuestionBank().filter(
    (q) => q.type === 'mcq' && q.options && q.options.length === 4 && allowed.has(q.chapterId)
  );

  const extraInChapter = EXTRA_SPEED_QUESTIONS.filter((q) => allowed.has(q.chapterId));
  const mapExtra = (q: (typeof EXTRA_SPEED_QUESTIONS)[number]): SpeedQuizItem => ({
    id: q.id,
    chapterLabel:
      (q.lessonId && lessonLabelMap.get(q.lessonId)) || chapterMap.get(q.chapterId) || 'Toán 10',
    prompt: q.prompt,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
  });

  if (lessonId && meta.group === 'chapter' && !lessonId.startsWith('bai-cuoi-chuong')) {
    const exactBank = bank.filter(
      (q) => q.lessonId === lessonId || (!q.lessonId && matchesLessonByKeywords(`${q.prompt} ${q.explanation}`, lessonId))
    );
    const exactExtra = extraInChapter.filter((q) => q.lessonId === lessonId);
    const primary = shuffle([...exactBank.map(toQuizItem), ...exactExtra.map(mapExtra)]);
    if (primary.length >= 6) return primary;

    const primaryIds = new Set(primary.map((item) => item.id));
    const chapterTopUp = shuffle([
      ...bank.filter((q) => !primaryIds.has(q.id)).map(toQuizItem),
      ...extraInChapter.filter((q) => !primaryIds.has(q.id)).map(mapExtra),
    ]);
    return [...primary, ...chapterTopUp.slice(0, Math.max(0, 8 - primary.length))];
  }

  const combined = [...bank.map(toQuizItem), ...extraInChapter.map(mapExtra)];
  if (combined.length >= 6) return shuffle(combined);

  // Fallback supplement from nearby topics if needed
  const fallback = getMergedQuestionBank()
    .filter((q) => q.type === 'mcq' && q.options && q.options.length === 4 && !allowed.has(q.chapterId))
    .map(toQuizItem);
  return shuffle([...combined, ...fallback.slice(0, 10 - combined.length)]);
}

export interface MemoryPair {
  id: string;
  chapterId: string;
  lessonId?: string;
  chapterLabel: string;
  leftText: string; // Concept name / question
  rightMath: string; // Formula or matching answer (raw LaTeX or mixed text)
  rightIsRawMath: boolean;
}

export function buildMemoryPairs(
  topicId: GameTopicId,
  pairCount: number,
  lessonId?: string | null
): MemoryPair[] {
  const meta = getTopicMeta(topicId);
  const allowed = new Set(meta.chapterIds);

  const extractedLesson: MemoryPair[] = [];
  const extractedChapter: MemoryPair[] = [];
  const filterByLesson = Boolean(lessonId && meta.group === 'chapter' && !lessonId.startsWith('bai-cuoi-chuong'));

  TOAN_10_CHAPTERS.forEach((chap) => {
    if (!allowed.has(chap.id)) return;
    chap.lessons.forEach((lesson) => {
      lesson.keyFormulas.forEach((kf, idx) => {
        if (kf.name.length <= 58 && kf.formula.length <= 95) {
          const item: MemoryPair = {
            id: `${chap.id}-${lesson.id}-f${idx}`,
            chapterId: chap.id,
            lessonId: lesson.id,
            chapterLabel: lesson.id.startsWith('bai-cuoi-chuong')
              ? `Chương ${chap.number}`
              : `Bài ${lesson.number} · Ch.${chap.number}`,
            leftText: kf.name,
            rightMath: kf.formula,
            rightIsRawMath: true,
          };
          if (filterByLesson && lesson.id === lessonId) {
            extractedLesson.push(item);
          } else {
            extractedChapter.push(item);
          }
        }
      });
    });
  });

  const curatedLesson = filterByLesson
    ? CURATED_MEMORY_PAIRS.filter((p) => allowed.has(p.chapterId) && p.lessonId === lessonId)
    : [];
  const curatedChapter = CURATED_MEMORY_PAIRS.filter(
    (p) => allowed.has(p.chapterId) && (!filterByLesson || p.lessonId !== lessonId)
  );

  const dedupe = (items: MemoryPair[], seen: Set<string>): MemoryPair[] => {
    const out: MemoryPair[] = [];
    for (const item of items) {
      const key = item.leftText.toLowerCase().trim();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(item);
      }
    }
    return out;
  };

  const seen = new Set<string>();
  const primaryPool = shuffle(dedupe([...curatedLesson, ...extractedLesson], seen));
  const secondaryPool = shuffle(dedupe([...curatedChapter, ...extractedChapter], seen));
  let pool = [...primaryPool, ...secondaryPool];

  if (pool.length < pairCount) {
    const extra = shuffle(dedupe(CURATED_MEMORY_PAIRS.filter((p) => !allowed.has(p.chapterId)), seen));
    pool = [...pool, ...extra];
  }
  return pool.slice(0, pairCount);
}

export interface TrueFalseCardItem {
  id: string;
  chapterId: string;
  lessonId?: string;
  chapterLabel: string;
  context?: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export function buildTrueFalsePool(topicId: GameTopicId, lessonId?: string | null): TrueFalseCardItem[] {
  const meta = getTopicMeta(topicId);
  const allowed = new Set(meta.chapterIds);
  const chapterMap = new Map<string, string>();
  const lessonLabelMap = new Map<string, string>();
  TOAN_10_CHAPTERS.forEach((c) => {
    chapterMap.set(c.id, `Chương ${c.number}`);
    c.lessons.forEach((l) => {
      lessonLabelMap.set(
        l.id,
        l.id.startsWith('bai-cuoi-chuong') ? `Ôn tập Ch.${c.number}` : `Bài ${l.number} · Ch.${c.number}`
      );
    });
  });

  const filterByLesson = Boolean(lessonId && meta.group === 'chapter' && !lessonId.startsWith('bai-cuoi-chuong'));

  const primaryBank: TrueFalseCardItem[] = [];
  const secondaryBank: TrueFalseCardItem[] = [];
  getMergedQuestionBank()
    .filter((q) => q.type === 'true_false' && q.tfStatements && allowed.has(q.chapterId))
    .forEach((q) => {
      const isLessonMatch =
        filterByLesson &&
        (q.lessonId === lessonId || (!q.lessonId && matchesLessonByKeywords(`${q.prompt} ${q.explanation}`, lessonId!)));
      q.tfStatements?.forEach((st) => {
        const card: TrueFalseCardItem = {
          id: `${q.id}-${st.id}`,
          chapterId: q.chapterId,
          lessonId: q.lessonId,
          chapterLabel:
            (q.lessonId && lessonLabelMap.get(q.lessonId)) || chapterMap.get(q.chapterId) || 'Toán 10',
          context: q.prompt,
          statement: st.statement,
          isTrue: st.isCorrect,
          explanation: st.explanation || q.explanation,
        };
        if (isLessonMatch) primaryBank.push(card);
        else secondaryBank.push(card);
      });
    });

  const primaryCurated = filterByLesson
    ? CURATED_TF_CARDS.filter((c) => allowed.has(c.chapterId) && c.lessonId === lessonId)
    : [];
  const secondaryCurated = CURATED_TF_CARDS.filter(
    (c) => allowed.has(c.chapterId) && (!filterByLesson || c.lessonId !== lessonId)
  );

  if (filterByLesson) {
    const primary = shuffle([...primaryCurated, ...primaryBank]);
    if (primary.length >= 6) return primary;
    const chapterRest = shuffle([...secondaryCurated, ...secondaryBank]);
    const combined = [...primary, ...chapterRest.slice(0, Math.max(0, 10 - primary.length))];
    if (combined.length >= 8) return combined;
    const extra = shuffle(CURATED_TF_CARDS.filter((c) => !allowed.has(c.chapterId)));
    return [...combined, ...extra.slice(0, 10 - combined.length)];
  }

  const combined = shuffle([...secondaryCurated, ...secondaryBank]);
  if (combined.length >= 8) return combined;

  const extra = shuffle(CURATED_TF_CARDS.filter((c) => !allowed.has(c.chapterId)));
  return [...combined, ...extra.slice(0, 12 - combined.length)];
}

// Curated rapid MCQ extras tagged by chapterId + lessonId so every lesson feels rich & targeted
const EXTRA_SPEED_QUESTIONS: Array<{
  id: string;
  chapterId: string;
  lessonId?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}> = [
  {
    id: 'ex-c1-1',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    prompt: 'Phủ định của mệnh đề "$\\forall x \\in \\mathbb{R}, x^2 + 1 > 0$" là mệnh đề nào?',
    options: [
      '$\\exists x \\in \\mathbb{R}, x^2 + 1 \\le 0$',
      '$\\exists x \\in \\mathbb{R}, x^2 + 1 < 0$',
      '$\\forall x \\in \\mathbb{R}, x^2 + 1 \\le 0$',
      '$\\exists x \\in \\mathbb{R}, x^2 + 1 = 0$',
    ],
    correctIndex: 0,
    explanation: 'Phủ định của $\\forall$ là $\\exists$, và phủ định của $>$ là $\\le$.',
  },
  {
    id: 'ex-c1-1b',
    chapterId: 'chuong-1',
    lessonId: 'bai-1',
    prompt: 'Trong các câu sau, câu nào là một mệnh đề toán học?',
    options: ['$15$ là số nguyên tố.', 'Bạn có thích học Toán không?', 'Hãy giải bài toán này!', '$x + 2 = 5$.'],
    correctIndex: 0,
    explanation: 'Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định ("15 là số nguyên tố" là mệnh đề sai).',
  },
  {
    id: 'ex-c1-2',
    chapterId: 'chuong-1',
    lessonId: 'bai-2',
    prompt: 'Cho tập hợp $A = (-2; 4]$ và $B = [1; 6)$. Tập $A \\cap B$ bằng:',
    options: ['$[1; 4]$', '$(1; 4)$', '$(-2; 6)$', '$(-2; 1)$'],
    correctIndex: 0,
    explanation: 'Phần chung của $(-2; 4]$ và $[1; 6)$ là đoạn $[1; 4]$.',
  },
  {
    id: 'ex-c1-2b',
    chapterId: 'chuong-1',
    lessonId: 'bai-2',
    prompt: 'Cho $A = \\{1; 2; 3; 4\\}$ và $B = \\{3; 4; 5\\}$. Tập hợp $A \\setminus B$ là:',
    options: ['$\\{1; 2\\}$', '$\\{3; 4\\}$', '$\\{5\\}$', '$\\{1; 2; 5\\}$'],
    correctIndex: 0,
    explanation: '$A \\setminus B$ gồm các phần tử thuộc $A$ nhưng không thuộc $B$: $\\{1; 2\\}$.',
  },
  {
    id: 'ex-c2-1',
    chapterId: 'chuong-2',
    lessonId: 'bai-3',
    prompt: 'Cặp số $(x; y)$ nào sau đây là nghiệm của bất phương trình $2x - y > 3$?',
    options: ['$(3; 1)$', '$(1; 1)$', '$(0; 0)$', '$(2; 2)$'],
    correctIndex: 0,
    explanation: 'Thay $(3; 1)$: $2(3) - 1 = 5 > 3$ (đúng).',
  },
  {
    id: 'ex-c2-2',
    chapterId: 'chuong-2',
    lessonId: 'bai-3',
    prompt: 'Điểm $O(0; 0)$ thuộc miền nghiệm của bất phương trình nào sau đây?',
    options: ['$x + 2y \\le 5$', '$x + y > 2$', '$2x - 3y \\ge 4$', '$x - y < -1$'],
    correctIndex: 0,
    explanation: 'Thay $x=0, y=0$ vào $x + 2y \\le 5$ ta được $0 \\le 5$ (đúng).',
  },
  {
    id: 'ex-c2-3',
    chapterId: 'chuong-2',
    lessonId: 'bai-4',
    prompt: 'Điểm nào sau đây thuộc miền nghiệm của hệ $\\begin{cases} x + y \\le 4 \\\\ x \\ge 1, y \\ge 0 \\end{cases}$?',
    options: ['$(2; 1)$', '$(0; 2)$', '$(3; 2)$', '$(2; -1)$'],
    correctIndex: 0,
    explanation: 'Với $(2; 1)$: $2 + 1 = 3 \\le 4$, $2 \\ge 1$, $1 \\ge 0$ đều đúng.',
  },
  {
    id: 'ex-c3-1',
    chapterId: 'chuong-3',
    lessonId: 'bai-5',
    prompt: 'Giá trị của $\\cos 120^\\circ$ bằng bao nhiêu?',
    options: ['$-\\frac{1}{2}$', '$\\frac{1}{2}$', '$-\\frac{\\sqrt{3}}{2}$', '$\\frac{\\sqrt{3}}{2}$'],
    correctIndex: 0,
    explanation: '$\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$.',
  },
  {
    id: 'ex-c3-1b',
    chapterId: 'chuong-3',
    lessonId: 'bai-5',
    prompt: 'Giá trị của $\\sin 150^\\circ$ bằng bao nhiêu?',
    options: ['$\\frac{1}{2}$', '$-\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$-\\frac{\\sqrt{3}}{2}$'],
    correctIndex: 0,
    explanation: 'Hai góc bù nhau có sin bằng nhau: $\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$.',
  },
  {
    id: 'ex-c3-2',
    chapterId: 'chuong-3',
    lessonId: 'bai-6',
    prompt: 'Tam giác $ABC$ có $b = 6, c = 8, \\widehat{A} = 30^\\circ$. Diện tích tam giác $ABC$ là:',
    options: ['$12$', '$24$', '$12\\sqrt{3}$', '$48$'],
    correctIndex: 0,
    explanation: '$S = \\frac{1}{2}bc\\sin A = \\frac{1}{2} \\cdot 6 \\cdot 8 \\cdot \\frac{1}{2} = 12$.',
  },
  {
    id: 'ex-c4-0',
    chapterId: 'chuong-4',
    lessonId: 'bai-7',
    prompt: 'Hai vectơ được gọi là bằng nhau khi và chỉ khi chúng có:',
    options: ['Cùng hướng và cùng độ dài', 'Cùng phương và cùng độ dài', 'Cùng độ dài', 'Cùng điểm đầu'],
    correctIndex: 0,
    explanation: 'Định nghĩa: hai vectơ bằng nhau nếu chúng cùng hướng và có cùng độ dài.',
  },
  {
    id: 'ex-c4-1',
    chapterId: 'chuong-4',
    lessonId: 'bai-8',
    prompt: 'Với ba điểm $A, B, C$ bất kì, tổng $\\overrightarrow{AB} + \\overrightarrow{BC}$ bằng:',
    options: ['$\\overrightarrow{AC}$', '$\\overrightarrow{CA}$', '$\\overrightarrow{BA}$', '$\\vec{0}$'],
    correctIndex: 0,
    explanation: 'Theo quy tắc ba điểm: $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.',
  },
  {
    id: 'ex-c4-9',
    chapterId: 'chuong-4',
    lessonId: 'bai-9',
    prompt: 'Nếu $G$ là trọng tâm tam giác $ABC$ thì $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}$ bằng:',
    options: ['$\\vec{0}$', '$3\\overrightarrow{AG}$', '$\\overrightarrow{AB} + \\overrightarrow{AC}$', '$2\\overrightarrow{GM}$'],
    correctIndex: 0,
    explanation: 'Tính chất trọng tâm: $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.',
  },
  {
    id: 'ex-c4-10',
    chapterId: 'chuong-4',
    lessonId: 'bai-10',
    prompt: 'Cho $A(1; 2)$ và $B(4; 6)$. Tọa độ vectơ $\\overrightarrow{AB}$ là:',
    options: ['$(3; 4)$', '$(5; 8)$', '$(-3; -4)$', '$(4; 3)$'],
    correctIndex: 0,
    explanation: '$\\overrightarrow{AB} = (4 - 1; 6 - 2) = (3; 4)$.',
  },
  {
    id: 'ex-c4-2',
    chapterId: 'chuong-4',
    lessonId: 'bai-11',
    prompt: 'Cho $\\vec{u} = (2; -1)$ và $\\vec{v} = (3; 4)$. Tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:',
    options: ['$2$', '$10$', '$-2$', '$14$'],
    correctIndex: 0,
    explanation: '$\\vec{u} \\cdot \\vec{v} = 2\\cdot 3 + (-1)\\cdot 4 = 6 - 4 = 2$.',
  },
  {
    id: 'ex-c5-0',
    chapterId: 'chuong-5',
    lessonId: 'bai-12',
    prompt: 'Quy tròn số gần đúng $a = 15{,}318$ với độ chính xác $d = 0{,}05$ ta được:',
    options: ['$15{,}3$', '$15{,}32$', '$15{,}4$', '$15$'],
    correctIndex: 0,
    explanation: 'Độ chính xác $d = 0{,}05$ ở hàng phần trăm nên quy tròn $a$ đến hàng phần mười: $15{,}3$.',
  },
  {
    id: 'ex-c5-1',
    chapterId: 'chuong-5',
    lessonId: 'bai-13',
    prompt: 'Số trung vị của mẫu số liệu: $3; 5; 7; 9; 15$ là:',
    options: ['$7$', '$7{,}8$', '$5$', '$9$'],
    correctIndex: 0,
    explanation: 'Mẫu đã sắp tăng dần gồm 5 giá trị nên số trung vị là số chính giữa: $7$.',
  },
  {
    id: 'ex-c5-2',
    chapterId: 'chuong-5',
    lessonId: 'bai-14',
    prompt: 'Khoảng biến thiên $R$ của mẫu số liệu: $12; 15; 18; 20; 27$ là:',
    options: ['$15$', '$12$', '$18$', '$27$'],
    correctIndex: 0,
    explanation: '$R = x_{\\max} - x_{\\min} = 27 - 12 = 15$.',
  },
  {
    id: 'ex-c6-0',
    chapterId: 'chuong-6',
    lessonId: 'bai-15',
    prompt: 'Tập xác định của hàm số $y = \\sqrt{x - 3}$ là:',
    options: ['$[3; +\\infty)$', '$(3; +\\infty)$', '$(-\\infty; 3]$', '$\\mathbb{R} \\setminus \\{3\\}$'],
    correctIndex: 0,
    explanation: 'Điều kiện xác định: $x - 3 \\ge 0 \\Leftrightarrow x \\ge 3$.',
  },
  {
    id: 'ex-c6-1',
    chapterId: 'chuong-6',
    lessonId: 'bai-16',
    prompt: 'Tọa độ đỉnh của parabol $y = x^2 - 4x + 5$ là:',
    options: ['$I(2; 1)$', '$I(-2; 17)$', '$I(2; 5)$', '$I(4; 5)$'],
    correctIndex: 0,
    explanation: '$x_I = -\\frac{-4}{2} = 2$, $y_I = 2^2 - 4(2) + 5 = 1$.',
  },
  {
    id: 'ex-c6-2',
    chapterId: 'chuong-6',
    lessonId: 'bai-17',
    prompt: 'Tập nghiệm của bất phương trình $x^2 - 5x + 6 \\le 0$ là:',
    options: ['$[2; 3]$', '$(-\\infty; 2] \\cup [3; +\\infty)$', '$(2; 3)$', '$[-3; -2]$'],
    correctIndex: 0,
    explanation: 'Tam thức có $a = 1 > 0$ và hai nghiệm $2, 3$ nên âm trong khoảng $(2; 3)$.',
  },
  {
    id: 'ex-c6-3',
    chapterId: 'chuong-6',
    lessonId: 'bai-18',
    prompt: 'Nghiệm của phương trình $\\sqrt{2x - 1} = 3$ là:',
    options: ['$x = 5$', '$x = 4$', '$x = 2$', '$x = 1$'],
    correctIndex: 0,
    explanation: 'Bình phương hai vế: $2x - 1 = 9 \\Leftrightarrow x = 5$ (thỏa mãn).',
  },
  {
    id: 'ex-c7-1',
    chapterId: 'chuong-7',
    lessonId: 'bai-19',
    prompt: 'Đường thẳng $d: 3x - 4y + 5 = 0$ có một vectơ pháp tuyến là:',
    options: ['$\\vec{n} = (3; -4)$', '$\\vec{n} = (4; 3)$', '$\\vec{n} = (3; 4)$', '$\\vec{n} = (-4; 5)$'],
    correctIndex: 0,
    explanation: 'Đường thẳng $ax + by + c = 0$ có vectơ pháp tuyến $\\vec{n} = (a; b) = (3; -4)$.',
  },
  {
    id: 'ex-c7-1b',
    chapterId: 'chuong-7',
    lessonId: 'bai-20',
    prompt: 'Khoảng cách từ gốc tọa độ $O(0; 0)$ đến đường thẳng $3x + 4y - 10 = 0$ bằng:',
    options: ['$2$', '$5$', '$10$', '$1$'],
    correctIndex: 0,
    explanation: '$d(O, \\Delta) = \\frac{|-10|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2$.',
  },
  {
    id: 'ex-c7-2',
    chapterId: 'chuong-7',
    lessonId: 'bai-21',
    prompt: 'Đường tròn $(x - 2)^2 + (y + 3)^2 = 16$ có tâm $I$ và bán kính $R$ là:',
    options: ['$I(2; -3), R = 4$', '$I(-2; 3), R = 4$', '$I(2; -3), R = 16$', '$I(-2; 3), R = 16$'],
    correctIndex: 0,
    explanation: 'Tâm $I(2; -3)$ và $R = \\sqrt{16} = 4$.',
  },
  {
    id: 'ex-c7-3',
    chapterId: 'chuong-7',
    lessonId: 'bai-22',
    prompt: 'Elip $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ có tiêu cự $2c$ bằng:',
    options: ['$8$', '$4$', '$10$', '$6$'],
    correctIndex: 0,
    explanation: '$c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = 4 \\Rightarrow 2c = 8$.',
  },
  {
    id: 'ex-c8-0',
    chapterId: 'chuong-8',
    lessonId: 'bai-23',
    prompt: 'Có $4$ áo và $3$ quần. Số cách chọn một bộ gồm $1$ áo và $1$ quần là:',
    options: ['$12$', '$7$', '$16$', '$9$'],
    correctIndex: 0,
    explanation: 'Theo quy tắc nhân có $4 \\times 3 = 12$ cách chọn.',
  },
  {
    id: 'ex-c8-1',
    chapterId: 'chuong-8',
    lessonId: 'bai-24',
    prompt: 'Số cách sắp xếp 4 học sinh thành một hàng ngang là:',
    options: ['$24$', '$16$', '$12$', '$8$'],
    correctIndex: 0,
    explanation: 'Số hoán vị của 4 phần tử là $P_4 = 4! = 24$.',
  },
  {
    id: 'ex-c8-2',
    chapterId: 'chuong-8',
    lessonId: 'bai-24',
    prompt: 'Giá trị của tổ hợp $C_5^2$ bằng:',
    options: ['$10$', '$20$', '$15$', '$25$'],
    correctIndex: 0,
    explanation: '$C_5^2 = \\frac{5 \\cdot 4}{2} = 10$.',
  },
  {
    id: 'ex-c8-3',
    chapterId: 'chuong-8',
    lessonId: 'bai-25',
    prompt: 'Khai triển nhị thức Newton $(x + 1)^5$ có bao nhiêu số hạng?',
    options: ['$6$', '$5$', '$4$', '$10$'],
    correctIndex: 0,
    explanation: 'Khai triển $(a + b)^n$ có $n + 1$ số hạng, nên $(x + 1)^5$ có $6$ số hạng.',
  },
  {
    id: 'ex-c9-1',
    chapterId: 'chuong-9',
    lessonId: 'bai-26',
    prompt: 'Gieo một con xúc xắc cân đối một lần. Xác suất để xuất hiện mặt chấm chẵn là:',
    options: ['$\\frac{1}{2}$', '$\\frac{1}{3}$', '$\\frac{1}{6}$', '$\\frac{2}{3}$'],
    correctIndex: 0,
    explanation: 'Có 3 mặt chẵn $\\{2; 4; 6\\}$ trên 6 kết quả nên $P = \\frac{3}{6} = \\frac{1}{2}$.',
  },
  {
    id: 'ex-c9-2',
    chapterId: 'chuong-9',
    lessonId: 'bai-27',
    prompt: 'Nếu $P(A) = 0{,}35$ thì xác suất của biến cố đối $\\overline{A}$ là:',
    options: ['$0{,}65$', '$0{,}35$', '$0{,}75$', '$1{,}35$'],
    correctIndex: 0,
    explanation: '$P(\\overline{A}) = 1 - P(A) = 1 - 0{,}35 = 0{,}65$.',
  },
];

// Curated Formula/Concept Memory Pairs covering all 9 chapters & lessons
const CURATED_MEMORY_PAIRS: MemoryPair[] = [
  // Chương 1
  { id: 'mp-1a', chapterId: 'chuong-1', lessonId: 'bai-1', chapterLabel: 'Bài 1 · Ch.I', leftText: 'Phủ định mệnh đề ∀x ∈ X, P(x)', rightMath: '\\exists x \\in X, \\overline{P(x)}', rightIsRawMath: true },
  { id: 'mp-1a2', chapterId: 'chuong-1', lessonId: 'bai-1', chapterLabel: 'Bài 1 · Ch.I', leftText: 'Phủ định mệnh đề ∃x ∈ X, P(x)', rightMath: '\\forall x \\in X, \\overline{P(x)}', rightIsRawMath: true },
  { id: 'mp-1a3', chapterId: 'chuong-1', lessonId: 'bai-1', chapterLabel: 'Bài 1 · Ch.I', leftText: 'Mệnh đề đảo của P ⇒ Q', rightMath: 'Q \\Rightarrow P', rightIsRawMath: true },
  { id: 'mp-1b', chapterId: 'chuong-1', lessonId: 'bai-2', chapterLabel: 'Bài 2 · Ch.I', leftText: 'Giao của hai tập hợp A và B', rightMath: 'A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}', rightIsRawMath: true },
  { id: 'mp-1c', chapterId: 'chuong-1', lessonId: 'bai-2', chapterLabel: 'Bài 2 · Ch.I', leftText: 'Hợp của hai tập hợp A và B', rightMath: 'A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}', rightIsRawMath: true },
  { id: 'mp-1d', chapterId: 'chuong-1', lessonId: 'bai-2', chapterLabel: 'Bài 2 · Ch.I', leftText: 'Hiệu của tập A và tập B', rightMath: 'A \\setminus B = \\{x \\mid x \\in A, x \\notin B\\}', rightIsRawMath: true },
  { id: 'mp-1e', chapterId: 'chuong-1', lessonId: 'bai-2', chapterLabel: 'Bài 2 · Ch.I', leftText: 'Số phần tử của hợp hai tập hữu hạn', rightMath: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)', rightIsRawMath: true },
  { id: 'mp-1f', chapterId: 'chuong-1', lessonId: 'bai-2', chapterLabel: 'Bài 2 · Ch.I', leftText: 'Số tập con của tập có n phần tử', rightMath: '2^n', rightIsRawMath: true },
  // Chương 2
  { id: 'mp-2a', chapterId: 'chuong-2', lessonId: 'bai-3', chapterLabel: 'Bài 3 · Ch.II', leftText: 'Dạng tổng quát BPT bậc nhất hai ẩn', rightMath: 'ax + by \\le c \\ (a^2+b^2 \\neq 0)', rightIsRawMath: true },
  { id: 'mp-2b', chapterId: 'chuong-2', lessonId: 'bai-4', chapterLabel: 'Bài 4 · Ch.II', leftText: 'Điểm đạt GTLN/GTNN của F(x; y) trên miền đa giác', rightMath: '\\text{Tại một trong các đỉnh đa giác}', rightIsRawMath: true },
  { id: 'mp-2c', chapterId: 'chuong-2', lessonId: 'bai-3', chapterLabel: 'Bài 3 · Ch.II', leftText: 'Đường thẳng bờ của ax + by < c', rightMath: 'd: ax + by = c', rightIsRawMath: true },
  // Chương 3
  { id: 'mp-3a', chapterId: 'chuong-3', lessonId: 'bai-6', chapterLabel: 'Bài 6 · Ch.III', leftText: 'Định lí Côsin tính cạnh a', rightMath: 'a^2 = b^2 + c^2 - 2bc\\cos A', rightIsRawMath: true },
  { id: 'mp-3b', chapterId: 'chuong-3', lessonId: 'bai-6', chapterLabel: 'Bài 6 · Ch.III', leftText: 'Định lí Sin trong tam giác ABC', rightMath: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R', rightIsRawMath: true },
  { id: 'mp-3c', chapterId: 'chuong-3', lessonId: 'bai-6', chapterLabel: 'Bài 6 · Ch.III', leftText: 'Công thức Hê-rông tính diện tích', rightMath: 'S = \\sqrt{p(p-a)(p-b)(p-c)}', rightIsRawMath: true },
  { id: 'mp-3d', chapterId: 'chuong-3', lessonId: 'bai-6', chapterLabel: 'Bài 6 · Ch.III', leftText: 'Diện tích theo hai cạnh và góc xen giữa', rightMath: 'S = \\frac{1}{2}bc\\sin A', rightIsRawMath: true },
  { id: 'mp-3e', chapterId: 'chuong-3', lessonId: 'bai-5', chapterLabel: 'Bài 5 · Ch.III', leftText: 'Hệ thức lượng giác cơ bản', rightMath: '\\sin^2\\alpha + \\cos^2\\alpha = 1', rightIsRawMath: true },
  { id: 'mp-3f', chapterId: 'chuong-3', lessonId: 'bai-5', chapterLabel: 'Bài 5 · Ch.III', leftText: 'Quan hệ góc bù (180° − α)', rightMath: '\\sin(180^\\circ - \\alpha) = \\sin\\alpha', rightIsRawMath: true },
  // Chương 4
  { id: 'mp-4a', chapterId: 'chuong-4', lessonId: 'bai-8', chapterLabel: 'Bài 8 · Ch.IV', leftText: 'Quy tắc ba điểm (cộng vectơ)', rightMath: '\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}', rightIsRawMath: true },
  { id: 'mp-4b', chapterId: 'chuong-4', lessonId: 'bai-8', chapterLabel: 'Bài 8 · Ch.IV', leftText: 'Quy tắc hiệu hai vectơ cùng gốc', rightMath: '\\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{AB}', rightIsRawMath: true },
  { id: 'mp-4c', chapterId: 'chuong-4', lessonId: 'bai-9', chapterLabel: 'Bài 9 · Ch.IV', leftText: 'Trung điểm I của đoạn thẳng AB', rightMath: '\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}', rightIsRawMath: true },
  { id: 'mp-4d', chapterId: 'chuong-4', lessonId: 'bai-9', chapterLabel: 'Bài 9 · Ch.IV', leftText: 'Trọng tâm G của tam giác ABC', rightMath: '\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}', rightIsRawMath: true },
  { id: 'mp-4e', chapterId: 'chuong-4', lessonId: 'bai-11', chapterLabel: 'Bài 11 · Ch.IV', leftText: 'Định nghĩa tích vô hướng hai vectơ', rightMath: '\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos(\\vec{a},\\vec{b})', rightIsRawMath: true },
  { id: 'mp-4f', chapterId: 'chuong-4', lessonId: 'bai-11', chapterLabel: 'Bài 11 · Ch.IV', leftText: 'Điều kiện hai vectơ vuông góc', rightMath: '\\vec{a} \\perp \\vec{b} \\Leftrightarrow \\vec{a}\\cdot\\vec{b} = 0', rightIsRawMath: true },
  { id: 'mp-4g', chapterId: 'chuong-4', lessonId: 'bai-10', chapterLabel: 'Bài 10 · Ch.IV', leftText: 'Tọa độ vectơ AB biết A, B', rightMath: '\\overrightarrow{AB} = (x_B - x_A; y_B - y_A)', rightIsRawMath: true },
  { id: 'mp-4h', chapterId: 'chuong-4', lessonId: 'bai-7', chapterLabel: 'Bài 7 · Ch.IV', leftText: 'Độ dài của vectơ-không', rightMath: '|\\vec{0}| = 0', rightIsRawMath: true },
  // Chương 5
  { id: 'mp-5e', chapterId: 'chuong-5', lessonId: 'bai-12', chapterLabel: 'Bài 12 · Ch.V', leftText: 'Sai số tương đối của số gần đúng a', rightMath: '\\delta_a = \\frac{\\Delta_a}{|a|} \\le \\frac{d}{|a|}', rightIsRawMath: true },
  { id: 'mp-5f', chapterId: 'chuong-5', lessonId: 'bai-13', chapterLabel: 'Bài 13 · Ch.V', leftText: 'Số trung bình của mẫu số liệu cỡ n', rightMath: '\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n}', rightIsRawMath: true },
  { id: 'mp-5a', chapterId: 'chuong-5', lessonId: 'bai-14', chapterLabel: 'Bài 14 · Ch.V', leftText: 'Khoảng biến thiên của mẫu số liệu', rightMath: 'R = x_{\\max} - x_{\\min}', rightIsRawMath: true },
  { id: 'mp-5b', chapterId: 'chuong-5', lessonId: 'bai-14', chapterLabel: 'Bài 14 · Ch.V', leftText: 'Khoảng tứ phân vị', rightMath: '\\Delta_Q = Q_3 - Q_1', rightIsRawMath: true },
  { id: 'mp-5c', chapterId: 'chuong-5', lessonId: 'bai-14', chapterLabel: 'Bài 14 · Ch.V', leftText: 'Quan hệ độ lệch chuẩn và phương sai', rightMath: 's = \\sqrt{s^2}', rightIsRawMath: true },
  { id: 'mp-5d', chapterId: 'chuong-5', lessonId: 'bai-14', chapterLabel: 'Bài 14 · Ch.V', leftText: 'Ngưỡng trên phát hiện giá trị ngoại lệ', rightMath: 'x > Q_3 + 1{,}5\\Delta_Q', rightIsRawMath: true },
  // Chương 6
  { id: 'mp-6e', chapterId: 'chuong-6', lessonId: 'bai-15', chapterLabel: 'Bài 15 · Ch.VI', leftText: 'Điều kiện xác định của √A(x)', rightMath: 'A(x) \\ge 0', rightIsRawMath: true },
  { id: 'mp-6a', chapterId: 'chuong-6', lessonId: 'bai-16', chapterLabel: 'Bài 16 · Ch.VI', leftText: 'Trục đối xứng của Parabol y = ax²+bx+c', rightMath: 'x = -\\frac{b}{2a}', rightIsRawMath: true },
  { id: 'mp-6b', chapterId: 'chuong-6', lessonId: 'bai-16', chapterLabel: 'Bài 16 · Ch.VI', leftText: 'Tọa độ đỉnh I của Parabol', rightMath: 'I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)', rightIsRawMath: true },
  { id: 'mp-6c', chapterId: 'chuong-6', lessonId: 'bai-17', chapterLabel: 'Bài 17 · Ch.VI', leftText: 'Biệt thức Δ của tam thức bậc hai', rightMath: '\\Delta = b^2 - 4ac', rightIsRawMath: true },
  { id: 'mp-6d', chapterId: 'chuong-6', lessonId: 'bai-17', chapterLabel: 'Bài 17 · Ch.VI', leftText: 'Điều kiện ax² + bx + c > 0 với mọi x', rightMath: 'a > 0 \\text{ và } \\Delta < 0', rightIsRawMath: true },
  { id: 'mp-6f', chapterId: 'chuong-6', lessonId: 'bai-18', chapterLabel: 'Bài 18 · Ch.VI', leftText: 'Điều kiện giải √f(x) = g(x)', rightMath: 'g(x) \\ge 0 \\text{ và } f(x) = [g(x)]^2', rightIsRawMath: true },
  // Chương 7
  { id: 'mp-7f', chapterId: 'chuong-7', lessonId: 'bai-19', chapterLabel: 'Bài 19 · Ch.VII', leftText: 'PTTQ đường thẳng qua M₀ với VTPT n(a;b)', rightMath: 'a(x - x_0) + b(y - y_0) = 0', rightIsRawMath: true },
  { id: 'mp-7a', chapterId: 'chuong-7', lessonId: 'bai-20', chapterLabel: 'Bài 20 · Ch.VII', leftText: 'Khoảng cách từ điểm M(x₀;y₀) đến đường thẳng', rightMath: 'd(M,\\Delta) = \\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}', rightIsRawMath: true },
  { id: 'mp-7b', chapterId: 'chuong-7', lessonId: 'bai-21', chapterLabel: 'Bài 21 · Ch.VII', leftText: 'Phương trình đường tròn tâm I(a;b), bán kính R', rightMath: '(x-a)^2 + (y-b)^2 = R^2', rightIsRawMath: true },
  { id: 'mp-7c', chapterId: 'chuong-7', lessonId: 'bai-22', chapterLabel: 'Bài 22 · Ch.VII', leftText: 'Phương trình chính tắc Elip', rightMath: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\ (a > b > 0)', rightIsRawMath: true },
  { id: 'mp-7d', chapterId: 'chuong-7', lessonId: 'bai-22', chapterLabel: 'Bài 22 · Ch.VII', leftText: 'Phương trình chính tắc Hypebol', rightMath: '\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1', rightIsRawMath: true },
  { id: 'mp-7e', chapterId: 'chuong-7', lessonId: 'bai-22', chapterLabel: 'Bài 22 · Ch.VII', leftText: 'Phương trình chính tắc Parabol (Conic)', rightMath: 'y^2 = 2px \\ (p > 0)', rightIsRawMath: true },
  // Chương 8
  { id: 'mp-8e', chapterId: 'chuong-8', lessonId: 'bai-23', chapterLabel: 'Bài 23 · Ch.VIII', leftText: 'Quy tắc nhân cho hai công đoạn liên tiếp', rightMath: 'N = m \\cdot n', rightIsRawMath: true },
  { id: 'mp-8a', chapterId: 'chuong-8', lessonId: 'bai-24', chapterLabel: 'Bài 24 · Ch.VIII', leftText: 'Số hoán vị của n phần tử', rightMath: 'P_n = n!', rightIsRawMath: true },
  { id: 'mp-8b', chapterId: 'chuong-8', lessonId: 'bai-24', chapterLabel: 'Bài 24 · Ch.VIII', leftText: 'Số chỉnh hợp chập k của n phần tử', rightMath: 'A_n^k = \\frac{n!}{(n-k)!}', rightIsRawMath: true },
  { id: 'mp-8c', chapterId: 'chuong-8', lessonId: 'bai-24', chapterLabel: 'Bài 24 · Ch.VIII', leftText: 'Số tổ hợp chập k của n phần tử', rightMath: 'C_n^k = \\frac{n!}{k!(n-k)!}', rightIsRawMath: true },
  { id: 'mp-8d', chapterId: 'chuong-8', lessonId: 'bai-25', chapterLabel: 'Bài 25 · Ch.VIII', leftText: 'Số hạng tử khai triển (a + b)ⁿ', rightMath: 'n + 1 \\text{ số hạng}', rightIsRawMath: true },
  // Chương 9
  { id: 'mp-9a', chapterId: 'chuong-9', lessonId: 'bai-26', chapterLabel: 'Bài 26 · Ch.IX', leftText: 'Định nghĩa cổ điển của xác suất', rightMath: 'P(A) = \\frac{n(A)}{n(\\Omega)}', rightIsRawMath: true },
  { id: 'mp-9b', chapterId: 'chuong-9', lessonId: 'bai-27', chapterLabel: 'Bài 27 · Ch.IX', leftText: 'Xác suất của biến cố đối Ā', rightMath: 'P(\\overline{A}) = 1 - P(A)', rightIsRawMath: true },
  { id: 'mp-9c', chapterId: 'chuong-9', lessonId: 'bai-26', chapterLabel: 'Bài 26 · Ch.IX', leftText: 'Miền giá trị của xác suất P(A)', rightMath: '0 \\le P(A) \\le 1', rightIsRawMath: true },
  { id: 'mp-9d', chapterId: 'chuong-9', lessonId: 'bai-26', chapterLabel: 'Bài 26 · Ch.IX', leftText: 'Xác suất biến cố không thể ∅', rightMath: 'P(\\emptyset) = 0', rightIsRawMath: true },
];

// Curated rapid True/False statements across all 9 chapters & lessons
const CURATED_TF_CARDS: TrueFalseCardItem[] = [
  { id: 'tf-c1-1', chapterId: 'chuong-1', lessonId: 'bai-1', chapterLabel: 'Bài 1 · Ch.I', statement: 'Mệnh đề "$\\forall x \\in \\mathbb{R}, x^2 \\ge 0$" là một mệnh đề đúng.', isTrue: true, explanation: 'Bình phương của mọi số thực luôn không âm.' },
  { id: 'tf-c1-1b', chapterId: 'chuong-1', lessonId: 'bai-1', chapterLabel: 'Bài 1 · Ch.I', statement: 'Mệnh đề kéo theo $P \\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai.', isTrue: true, explanation: 'Theo định nghĩa bảng chân trị của mệnh đề kéo theo.' },
  { id: 'tf-c1-2', chapterId: 'chuong-1', lessonId: 'bai-2', chapterLabel: 'Bài 2 · Ch.I', statement: 'Tập hợp $A = \\{1; 2; 3\\}$ có đúng $6$ tập hợp con.', isTrue: false, explanation: 'Tập gồm $3$ phần tử có $2^3 = 8$ tập hợp con (kể cả $\\emptyset$ và $A$).' },
  { id: 'tf-c1-3', chapterId: 'chuong-1', lessonId: 'bai-2', chapterLabel: 'Bài 2 · Ch.I', statement: 'Với mọi tập $A, B$, nếu $A \\subset B$ thì $A \\cap B = A$.', isTrue: true, explanation: 'Mọi phần tử của $A$ đều thuộc $B$ nên giao của chúng chính là $A$.' },
  { id: 'tf-c2-1', chapterId: 'chuong-2', lessonId: 'bai-3', chapterLabel: 'Bài 3 · Ch.II', statement: 'Bất phương trình $x^2 + y \\le 3$ là bất phương trình bậc nhất hai ẩn.', isTrue: false, explanation: 'Có số hạng $x^2$ (bậc hai) nên không phải bậc nhất hai ẩn.' },
  { id: 'tf-c2-2', chapterId: 'chuong-2', lessonId: 'bai-3', chapterLabel: 'Bài 3 · Ch.II', statement: 'Miền nghiệm của bất phương trình $x + y \\ge 2$ là nửa mặt phẳng chứa gốc tọa độ $O(0;0)$.', isTrue: false, explanation: 'Thay $(0;0)$ vào được $0 \\ge 2$ (vô lí), nên không chứa $O$.' },
  { id: 'tf-c2-3', chapterId: 'chuong-2', lessonId: 'bai-4', chapterLabel: 'Bài 4 · Ch.II', statement: 'Miền nghiệm của hệ bất phương trình bậc nhất hai ẩn là giao các miền nghiệm của từng bất phương trình trong hệ.', isTrue: true, explanation: 'Mỗi cặp $(x; y)$ phải thỏa mãn đồng thời mọi bất phương trình trong hệ.' },
  { id: 'tf-c3-1', chapterId: 'chuong-3', lessonId: 'bai-5', chapterLabel: 'Bài 5 · Ch.III', statement: 'Với góc tù $\\alpha \\in (90^\\circ; 180^\\circ)$ thì $\\sin\\alpha > 0$ và $\\cos\\alpha < 0$.', isTrue: true, explanation: 'Trên nửa đường tròn đơn vị, góc tù nằm ở góc phần tư II nên tung độ dương, hoành độ âm.' },
  { id: 'tf-c3-2', chapterId: 'chuong-3', lessonId: 'bai-6', chapterLabel: 'Bài 6 · Ch.III', statement: 'Trong tam giác $ABC$, nếu $a^2 > b^2 + c^2$ thì góc $A$ là góc nhọn.', isTrue: false, explanation: 'Khi $a^2 > b^2 + c^2$ thì $\\cos A < 0$ nên góc $A$ là góc tù.' },
  { id: 'tf-c4-1', chapterId: 'chuong-4', lessonId: 'bai-7', chapterLabel: 'Bài 7 · Ch.IV', statement: 'Hai vectơ có độ dài bằng nhau thì luôn bằng nhau.', isTrue: false, explanation: 'Hai vectơ bằng nhau cần vừa cùng hướng vừa cùng độ dài.' },
  { id: 'tf-c4-1b', chapterId: 'chuong-4', lessonId: 'bai-8', chapterLabel: 'Bài 8 · Ch.IV', statement: 'Với ba điểm $A, B, C$ bất kì, ta luôn có $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$.', isTrue: true, explanation: 'Quy tắc hiệu hai vectơ chung gốc.' },
  { id: 'tf-c4-2', chapterId: 'chuong-4', lessonId: 'bai-9', chapterLabel: 'Bài 9 · Ch.IV', statement: 'Nếu $I$ là trung điểm đoạn $AB$ thì với mọi điểm $M$, $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI}$.', isTrue: true, explanation: 'Đây là hệ thức trung điểm cơ bản của vectơ.' },
  { id: 'tf-c4-3', chapterId: 'chuong-4', lessonId: 'bai-10', chapterLabel: 'Bài 10 · Ch.IV', statement: 'Trong mặt phẳng $Oxy$, vectơ $\\vec{u} = (3; -4)$ có độ dài bằng $5$.', isTrue: true, explanation: '$|\\vec{u}| = \\sqrt{3^2 + (-4)^2} = \\sqrt{25} = 5$.' },
  { id: 'tf-c4-4', chapterId: 'chuong-4', lessonId: 'bai-11', chapterLabel: 'Bài 11 · Ch.IV', statement: 'Hai vectơ $\\vec{u} = (2; 3)$ và $\\vec{v} = (3; -2)$ vuông góc với nhau.', isTrue: true, explanation: '$\\vec{u}\\cdot\\vec{v} = 2\\cdot 3 + 3\\cdot(-2) = 0$.' },
  { id: 'tf-c5-0', chapterId: 'chuong-5', lessonId: 'bai-12', chapterLabel: 'Bài 12 · Ch.V', statement: 'Quy tròn số $a = 15{,}318$ với độ chính xác $d = 0{,}05$ ta được kết quả là $15{,}3$.', isTrue: true, explanation: 'Độ chính xác $d$ ở hàng phần trăm nên quy tròn đến hàng phần mười: $15{,}3$.' },
  { id: 'tf-c5-1', chapterId: 'chuong-5', lessonId: 'bai-13', chapterLabel: 'Bài 13 · Ch.V', statement: 'Số trung vị $M_e$ bị ảnh hưởng mạnh bởi các giá trị ngoại lệ hơn số trung bình.', isTrue: false, explanation: 'Ngược lại: số trung vị ít bị ảnh hưởng bởi giá trị ngoại lệ hơn số trung bình.' },
  { id: 'tf-c5-2', chapterId: 'chuong-5', lessonId: 'bai-14', chapterLabel: 'Bài 14 · Ch.V', statement: 'Phương sai $s^2$ của một mẫu số liệu luôn là số không âm ($s^2 \\ge 0$).', isTrue: true, explanation: 'Phương sai là trung bình cộng các bình phương độ lệch nên luôn $\\ge 0$.' },
  { id: 'tf-c6-0', chapterId: 'chuong-6', lessonId: 'bai-15', chapterLabel: 'Bài 15 · Ch.VI', statement: 'Tập xác định của hàm số $y = \\frac{1}{x - 2}$ là $D = \\mathbb{R} \\setminus \\{2\\}$.', isTrue: true, explanation: 'Điều kiện mẫu thức khác $0$ là $x - 2 \\ne 0 \\Leftrightarrow x \\ne 2$.' },
  { id: 'tf-c6-1', chapterId: 'chuong-6', lessonId: 'bai-16', chapterLabel: 'Bài 16 · Ch.VI', statement: 'Parabol $y = -2x^2 + 4x + 1$ có bề lõm quay xuống dưới.', isTrue: true, explanation: 'Hệ số $a = -2 < 0$ nên parabol quay bề lõm xuống dưới.' },
  { id: 'tf-c6-2', chapterId: 'chuong-6', lessonId: 'bai-17', chapterLabel: 'Bài 17 · Ch.VI', statement: 'Tam thức $f(x) = x^2 + 2x + 5$ luôn dương với mọi $x \\in \\mathbb{R}$.', isTrue: true, explanation: 'Vì $a = 1 > 0$ và $\\Delta\' = 1 - 5 = -4 < 0$ nên $f(x) > 0, \\forall x \\in \\mathbb{R}$.' },
  { id: 'tf-c6-3', chapterId: 'chuong-6', lessonId: 'bai-18', chapterLabel: 'Bài 18 · Ch.VI', statement: 'Khi giải phương trình $\\sqrt{f(x)} = g(x)$, chỉ cần bình phương hai vế mà không cần kiểm tra điều kiện $g(x) \\ge 0$.', isTrue: false, explanation: 'Bắt buộc phải đặt điều kiện $g(x) \\ge 0$ (hoặc thử lại nghiệm) để loại nghiệm ngoại lai.' },
  { id: 'tf-c7-1', chapterId: 'chuong-7', lessonId: 'bai-19', chapterLabel: 'Bài 19 · Ch.VII', statement: 'Nếu đường thẳng $d$ có vectơ pháp tuyến $\\vec{n} = (2; -3)$ thì một vectơ chỉ phương là $\\vec{u} = (3; 2)$.', isTrue: true, explanation: 'Vì $\\vec{n}\\cdot\\vec{u} = 2(3) + (-3)(2) = 0$.' },
  { id: 'tf-c7-1b', chapterId: 'chuong-7', lessonId: 'bai-20', chapterLabel: 'Bài 20 · Ch.VII', statement: 'Góc giữa hai đường thẳng cắt nhau luôn nằm trong đoạn $[0^\\circ; 90^\\circ]$.', isTrue: true, explanation: 'Theo định nghĩa, góc giữa hai đường thẳng luôn không vượt quá $90^\\circ$.' },
  { id: 'tf-c7-2', chapterId: 'chuong-7', lessonId: 'bai-21', chapterLabel: 'Bài 21 · Ch.VII', statement: 'Phương trình $x^2 + y^2 - 2x + 4y + 10 = 0$ là phương trình của một đường tròn.', isTrue: false, explanation: 'Ta có $a^2 + b^2 - c = 1 + 4 - 10 = -5 < 0$ nên không phải đường tròn.' },
  { id: 'tf-c7-3', chapterId: 'chuong-7', lessonId: 'bai-22', chapterLabel: 'Bài 22 · Ch.VII', statement: 'Trong hypebol $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$, nửa tiêu cự $c$ thỏa mãn $c^2 = a^2 + b^2$.', isTrue: true, explanation: 'Hệ thức chuẩn của hypebol là $c^2 = a^2 + b^2$ (khác với elip là $c^2 = a^2 - b^2$).' },
  { id: 'tf-c8-0', chapterId: 'chuong-8', lessonId: 'bai-23', chapterLabel: 'Bài 23 · Ch.VIII', statement: 'Có $3$ áo và $4$ quần thì theo quy tắc cộng có $3 + 4 = 7$ cách chọn một bộ gồm $1$ áo và $1$ quần.', isTrue: false, explanation: 'Chọn $1$ áo VÀ $1$ quần là $2$ công đoạn liên tiếp nên phải dùng quy tắc nhân: $3 \\times 4 = 12$ bộ.' },
  { id: 'tf-c8-1', chapterId: 'chuong-8', lessonId: 'bai-24', chapterLabel: 'Bài 24 · Ch.VIII', statement: 'Trong mọi trường hợp chọn $k$ phần tử từ $n$ phần tử, ta luôn có $C_n^k = C_n^{n-k}$.', isTrue: true, explanation: 'Tính chất đối xứng cơ bản của tổ hợp ($0 \\le k \\le n$).' },
  { id: 'tf-c8-2', chapterId: 'chuong-8', lessonId: 'bai-25', chapterLabel: 'Bài 25 · Ch.VIII', statement: 'Khai triển $(a + b)^5$ có tất cả $5$ số hạng.', isTrue: false, explanation: 'Khai triển $(a + b)^5$ có $5 + 1 = 6$ số hạng.' },
  { id: 'tf-c9-1', chapterId: 'chuong-9', lessonId: 'bai-27', chapterLabel: 'Bài 27 · Ch.IX', statement: 'Tổng xác suất của một biến cố $A$ và biến cố đối $\\overline{A}$ luôn bằng $1$.', isTrue: true, explanation: '$P(A) + P(\\overline{A}) = 1$.' },
  { id: 'tf-c9-2', chapterId: 'chuong-9', lessonId: 'bai-26', chapterLabel: 'Bài 26 · Ch.IX', statement: 'Tung đồng xu cân đối 2 lần thì số phần tử của không gian mẫu là $n(\\Omega) = 2$.', isTrue: false, explanation: 'Không gian mẫu gồm $\\{SS, SN, NS, NN\\}$ nên $n(\\Omega) = 2^2 = 4$.' },
];
