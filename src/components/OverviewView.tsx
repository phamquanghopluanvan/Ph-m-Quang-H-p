import { MathView } from './MathView';
import React, { useMemo, useState, useEffect } from 'react';
import { TOAN_10_CHAPTERS } from '../data/toan10Curriculum';
import { ExamSubmission, StudentInfo } from '../types/math';
import { CloudExamRecord, normalizeClassName, useAuth } from '../contexts/AuthContext';
// V06: only teacher statistics require the live question bank on this page.
const BankStat = React.lazy(async () => {
  const { useQuestionBank } = await import('../services/questionBankStore');
  function Count({detail = false}: {detail?: boolean}) {
    const {allQuestions, customQuestions} = useQuestionBank();
    if (detail) return <>{customQuestions.length
      ? `Gồm ${customQuestions.length} câu hỏi giáo viên bổ sung`
      : 'Đủ 4 dạng chuẩn GDPT 2018'}</>;
    return <>{allQuestions.length.toLocaleString('vi-VN')}</>;
  }
  return {default: Count};
});

import { formatVisitCount, getVisitStats, VisitStats } from '../utils/visitCounter';
import {
  ArrowRight,
  BookOpen,
  FileCheck2,
  Gamepad2,
  GraduationCap,
  PenTool,
  ShieldCheck,
  Search,
  Trophy,
  Clock,
  ChevronRight,
  BarChart3,
  Database,
  FileSpreadsheet,
  Eye,
  CalendarCheck2,
} from 'lucide-react';
const quick: Record<string, [string, string[], number, string]> = {
  'chuong-1': ['Phủ định của “Mọi số thực đều dương” là gì?', ['Mọi số thực đều âm', 'Có số thực không dương', 'Có số thực dương'], 1, 'Đổi “mọi” thành “tồn tại” rồi phủ định điều kiện. Chẳng hạn, 0 không dương.'],
  'chuong-2': ['Điểm nào thuộc miền nghiệm $2x+y<4$?', ['(1; 1)', '(2; 0)', '(1; 3)'], 0, 'Thay tọa độ vào vế trái, lần lượt được 3, 4 và 5. Dấu nhỏ hơn loại cả điểm trên đường biên.'],
  'chuong-3': ['Hai cạnh dài 4 cm và 6 cm tạo góc $30°$. Diện tích tam giác bằng bao nhiêu?', ['12 cm²', '24 cm²', '6 cm²'], 2, 'Lấy nửa tích hai cạnh nhân với sin của góc xen giữa. Ta có $S=0{,}5·4·6·0{,}5=6$ cm².'],
  'chuong-4': [String.raw`Hai vectơ $\vec u=(3;4)$ và $\vec v=(-4;3)$ có vuông góc không?`, ['Có', 'Không', 'Chưa đủ dữ kiện'], 0, String.raw`Ta có $\vec u\cdot\vec v=3(-4)+4(3)=0$. Cả hai vectơ đều khác vectơ-không nên chúng vuông góc.`],
  'chuong-5': ['Trung vị của mẫu số liệu 2, 8, 3, 7 là bao nhiêu?', ['3', '5', '7'], 1, 'Sắp xếp được 2, 3, 7, 8. Trung bình cộng hai số ở giữa bằng $(3+7)/2=5$.'],
  'chuong-6': ['Đỉnh của parabol $y=(x-2)^2-1$ là điểm nào?', ['(−2; −1)', '(2; 1)', '(2; −1)'], 2, 'Bình phương nhỏ nhất bằng 0 khi $x=2$. Lúc đó $y=-1$. Thử kéo thanh trượt về 2 để kiểm tra.'],
  'chuong-7': ['Đường tròn $(x-1)^2+(y+2)^2=9$ có tâm nào?', ['(1; −2)', '(−1; 2)', '(1; 2)'], 0, 'Tọa độ tâm làm cả hai biểu thức trong ngoặc bằng 0. Bán kính bằng 3.'],
  'chuong-8': ['Chọn 2 bạn trong nhóm 5 bạn để trực lớp, không phân vai. Có mấy cách?', ['20', '10', '25'], 1, 'Mỗi cặp được đếm hai lần nếu xét thứ tự. Số cách là $5·4/2=10$.'],
  'chuong-9': ['Gieo một xúc xắc cân đối một lần. Xác suất được số lớn hơn 4 bằng bao nhiêu?', ['1/6', '1/2', '1/3'], 2, 'Có 2 kết quả thuận lợi là 5 và 6 trong 6 kết quả đồng khả năng, nên $P=2/6=1/3$.'],
  'chuyen-de': ['Hệ $x+y=3$, $y+z=5$, $x+z=4$ có tổng $x+y+z$ bằng bao nhiêu?', ['6', '12', '5'], 0, 'Cộng theo vế được $2(x+y+z)=12$. Chia cả hai vế cho 2 được 6.'],
};

function Challenge({id}: {id:string}) {
  const [picked, pick] = useState<number>();
  const [question, choices, key, reason] = quick[id];
  return <div className="space-y-3 pt-3 text-sm">
    <MathView text={question}/>
    <div className="grid gap-1.5">{choices.map((value,i) =>
      <button key={i} type="button" aria-pressed={picked===i} onClick={()=>pick(i)}
        className={'text-left rounded-lg border p-2.5 cursor-pointer '+(picked!==i ? 'border-slate-200 bg-white hover:border-teal-500' : i===key?'border-teal-700 bg-teal-50':'border-orange-500 bg-orange-50')}>
        {String.fromCharCode(65+i)}. {value}
      </button>)}</div>
    <div aria-live="polite">{picked!==undefined && <><b>{picked===key?'Chính xác! ':'Thử lại nhé. '}</b><MathView text={reason}/></>}</div>
    {picked!==undefined && <button type="button" className="text-teal-800 underline cursor-pointer" onClick={()=>pick(undefined)}>Làm lại</button>}
  </div>
}

function GraphLab() {
  const [h,shift]=useState(1);
  const x=210+38*h;
  const uid=React.useId().replace(/[^a-z0-9]/gi,'');
  return <div className="min-w-0 rounded-2xl border border-white/20 bg-white/5 px-4 py-3 text-white">
    <div className="flex items-center justify-between gap-2 text-sm">
      <span className="font-semibold text-teal-200">Dịch chuyển parabol</span>
      <span className="font-serif text-lg italic">y = {h===0?'x':'(x '+(h>0?'− ':'+ ')+Math.abs(h)+')'}² − 1</span>
    </div>
    <svg viewBox="0 0 420 202" className="w-full" role="img" aria-label={`Parabol có đỉnh (${h}; −1), cắt trục hoành tại ${h-1} và ${h+1}`}>
      <defs><pattern id={uid+'grid'} width="38" height="38" patternUnits="userSpaceOnUse" x="210" y="120"><path d="M38 0H0V38" fill="none" stroke="#92bdce" strokeOpacity=".26"/></pattern></defs>
      <rect y="6" width="420" height="190" fill={`url(#${uid}grid)`}/>
      <path d="M8 120H411l-6-4m6 4-6 4M210 195V6l-4 6m4-6 4 6" stroke="#b3ced8" fill="none"/>
      <g fill="#cde3ea" fontSize="12"><text x="400" y="139">x</text><text x="219" y="15">y</text>
        {[-4,-3,-2,-1,0,1,2,3,4].map(a=><text key={a} textAnchor="middle" x={210+a*38} y="138">{a}</text>)}
        {[1,2].map(a=><text key={a} x="195" y={124-a*38}>{a}</text>)}</g>
      <path d={`M${x-76} 6 Q${x} 310 ${x+76} 6`} stroke="#52e2ce" strokeWidth="3.5" fill="none"/>
      <path d={`M${x} 12V158`} stroke="#ffcb75" strokeDasharray="4 5" opacity=".8"/>
      {[-38,38].map(d=><circle key={d} cx={x+d} cy="120" r="4" fill="white"/>)}
      <circle cx={x} cy="158" r="6" fill="#ffbd62" stroke="#132e48" strokeWidth="2"/>
      <rect x={x-40} width="80" y="167" height="26" rx="9" fill="#ffcf87"/>
      <text textAnchor="middle" fontSize="14" fontWeight="700" x={x} y="185" fill="#142e48">I({h}; −1)</text>
    </svg>
    <div className="flex items-center gap-3 text-sm font-semibold"><span>−3</span>
      <input className="min-w-0 flex-1 h-6 accent-teal-300 cursor-pointer" aria-label="Hoành độ đỉnh" type="range" min="-3" max="3" value={h} onChange={e=>shift(Number(e.target.value))}/><span>3</span>
      <button type="button" onClick={()=>shift(0)} className="border border-white/30 rounded-lg px-3 py-1.5 cursor-pointer hover:bg-white/10">Về 0</button>
    </div>
    <p className="mt-2 text-xs text-slate-200" aria-live="polite">Hai nghiệm là {h-1} và {h+1}. Khoảng cách giữa hai giao điểm luôn bằng 2.</p>
  </div>
}

const fold=(v:string)=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').replace(/[^a-z0-9]/g,'');
const symbols=['A ∩ B','ax + by','sin α','u · v','Q₂','y = x²','Oxy','n!','P(A)','Σ'];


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

  const recentSubmissions = useMemo(() => {
    return [...submissions]
      .sort((a, b) => String(b.submittedAt || '').localeCompare(String(a.submittedAt || '')))
      .slice(0, 3);
  }, [submissions]);

  const [filter,setFilter]=useState('all');
  const [query,setQuery]=useState('');
  const q=fold(query);
  const cards=useMemo(() => TOAN_10_CHAPTERS.map((chapter,index)=>{
    const group=chapter.term===1?'hk1':chapter.term===2?'hk2':'special';
    const label=formatChapterHeader(chapter.term,chapter.number);
    const match=fold(label+' '+chapter.title).includes(q)||fold('chuong '+chapter.number)===q;
    const lessons=chapter.lessons.filter(l=>match||(/^bai[0-9]+$/.test(q) ? q==='bai'+l.number : fold('bai '+l.number+' '+l.title).includes(q)));
    return {chapter,index,group,label,lessons};
  }).filter(c=>(filter==='all'||c.group===filter)&&c.lessons.length), [q, filter]);
  return (
    <div className="space-y-7 text-slate-900">
      <section className="grid items-center gap-6 rounded-3xl px-5 py-6 sm:p-8 lg:px-11 lg:grid-cols-[1.12fr_1fr] text-white shadow-sm" style={{background:'radial-gradient(ellipse at 97% 5%,#195168,transparent 62%),linear-gradient(120deg,#0d2344,#123355)'}}>
        <div>
          <div className="flex items-center gap-2 text-teal-200 text-sm font-bold"><GraduationCap size={21}/>{activeBranding.isPersonalized ? activeBranding.displayName : 'Toán 10 · Chương trình GDPT 2018'}</div>
          {activeBranding.isPersonalized && <p className="text-sm text-slate-300 mt-1">{[activeBranding.schoolName,activeBranding.address].filter(Boolean).join(', ')}</p>}
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.2]">Đồ thị thay đổi,<br/><span className="text-teal-200">điều gì giữ nguyên?</span></h1>
          <p className="mt-4 text-slate-200 max-w-md text-[15px] leading-6">Kéo thanh trượt để di chuyển đỉnh parabol. Quan sát hai giao điểm với trục hoành và thử đoán khoảng cách giữa chúng.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="button" onClick={()=>document.getElementById('t10catalog')?.scrollIntoView({block:'start'})} className="flex items-center gap-2 cursor-pointer rounded-xl bg-teal-200 hover:bg-teal-100 px-5 py-3 text-sm text-slate-950 font-bold">Chọn chương học <ArrowRight size={17}/></button>
            <button type="button" onClick={()=>onOpenAssessment('practice')} className="cursor-pointer rounded-xl border border-white/40 px-5 py-3 font-bold text-sm hover:bg-white/10">Tự luyện</button>
          </div>
        </div>
        <GraphLab/>
      </section>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {icon:BookOpen,title:'Học lý thuyết',note:curriculumStats.totalLessons+' mục học và ôn tập',tone:'bg-blue-100 text-blue-800',go:()=>onOpenLearning(TOAN_10_CHAPTERS[0].id,'theory')},
          {icon:PenTool,title:'Tự luyện',note:canAccessTeacherTools ? <React.Suspense fallback="Theo chương và bài"><BankStat/> câu trong kho</React.Suspense> : 'Theo chương và bài' ,tone:'bg-teal-100 text-teal-800',go:()=>onOpenAssessment('practice')},
          {icon:FileCheck2,title:'Kiểm tra',note:'Tạo đề theo thời gian',tone:'bg-amber-100 text-amber-800',go:()=>onOpenAssessment('exam')},
          {icon:Gamepad2,title:'Trò chơi',note:'4 cách ôn tập',tone:'bg-rose-100 text-rose-800',go:onOpenGame},
        ].map(a=><button type="button" key={a.title} onClick={a.go} className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 cursor-pointer text-left hover:border-teal-500 hover:shadow-sm">
          <span className={'rounded-xl p-2.5 '+a.tone}><a.icon size={21}/></span>
          <span><b className="block text-sm">{a.title}</b><span className="text-xs text-slate-600">{a.note}</span></span>
        </button>)}
      </div>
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


      <section id="t10catalog" className="scroll-mt-24 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div><h2 className="text-2xl font-extrabold tracking-tight">Học theo chương</h2>
            <p className="text-sm text-slate-600 mt-1">9 chương · 3 chuyên đề · {curriculumStats.totalSgk} bài tập SGK</p></div>
          <label className="flex items-center gap-2 rounded-xl bg-white border border-slate-300 px-3 py-2.5 lg:w-96 focus-within:ring-2 focus-within:ring-teal-600"><Search size={18} className="text-slate-500"/>
            <input type="search" aria-label="Tìm tên chương hoặc bài" className="flex-1 min-w-0 outline-none text-base" placeholder="Tìm bài 11, vectơ, xác suất…" value={query} onChange={e=>setQuery(e.target.value)}/>
          </label>
        </div>
        <div className="flex gap-1.5 flex-wrap items-center">
          {[['all','Tất cả'],['hk1','Học kì I'],['hk2','Học kì II'],['special','Chuyên đề']].map(([id,label])=>
            <button key={id} type="button" aria-pressed={filter===id} onClick={()=>setFilter(id)} className={'cursor-pointer text-sm rounded-full font-semibold px-3 sm:px-4 py-2 '+(filter===id?'bg-slate-900 text-white':'bg-white text-slate-700 border border-slate-200 hover:border-teal-500')}>{label}</button>)}
          <span className="text-sm text-slate-500 sm:ml-auto" role="status">{cards.length} mục</span>
        </div>
        {!cards.length && <div className="rounded-2xl p-6 bg-white text-sm">Không có bài phù hợp trong phạm vi này. <button type="button" onClick={()=>{setFilter('all');setQuery('')}} className="cursor-pointer text-teal-800 underline font-bold">Xóa bộ lọc</button></div>}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
          {cards.map(({chapter,index,group,label,lessons})=>{
            const color=group==='hk1'?'#2251ab':group==='hk2'?'#096c66':'#915311';
            const tint=group==='hk1'?'#eff5ff':group==='hk2'?'#e5f8f4':'#fff5dc';
            return <article key={chapter.id} className="min-w-0 rounded-2xl bg-white border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-5 pb-4" style={{background:'linear-gradient(155deg,'+tint+', white)'}}>
                <div className="flex items-center justify-between gap-2" style={{color}}>
                  <span className="font-bold text-xs uppercase tracking-wide">{label}</span>
                  <span aria-hidden="true" className="font-serif italic text-2xl">{symbols[index]}</span>
                </div>
                <h3 className="text-lg font-extrabold leading-6 mt-2 sm:min-h-12">{chapter.title}</h3>
                <p className="mt-2 text-xs text-slate-600">{chapter.lessons.length} mục · {chapter.lessons.reduce((n,l)=>n+l.sgkExercises.length,0)} bài tập SGK</p>
              </div>
              <div className="px-5 pb-5 space-y-3">
                <div className="grid grid-cols-2 gap-2 text-sm font-bold">
                  <button type="button" className="py-2.5 rounded-xl text-white cursor-pointer hover:brightness-110" style={{backgroundColor:color}} onClick={()=>onOpenLearning(chapter.id,'theory')}>Lý thuyết</button>
                  <button type="button" className="py-2.5 rounded-xl cursor-pointer hover:brightness-95" style={{background:tint,color}} onClick={()=>onOpenLearning(chapter.id,'sgk')}>Bài tập SGK</button>
                </div>
                <details key={q} open={!!q} className="text-sm pt-3 border-t border-slate-100">
                  <summary className="cursor-pointer font-semibold">Xem nhanh bài học ({lessons.length})</summary>
                  <div className="pt-3 space-y-3 text-slate-700">
                    <MathView text={chapter.description}/>
                    {lessons.map(l=><details key={l.id} open={!!q&&lessons.length===1} className="p-3 rounded-xl bg-slate-50">
                      <summary className="cursor-pointer font-bold">{typeof l.number==='number'?'Bài '+l.number+'. ':''}{l.title}</summary>
                      <div className="mt-2 overflow-x-auto"><MathView text={l.summary}/></div>
                    </details>)}
                  </div>
                </details>
                {quick[chapter.id] && <details className="text-sm rounded-xl p-3" style={{background:tint}}>
                  <summary className="font-semibold cursor-pointer" style={{color}}>{chapter.id==='chuong-4'?'Thử sức · Hai vectơ có vuông góc?':'Thử sức · 1 câu nhanh'}</summary>
                  <Challenge id={chapter.id}/>
                </details>}
              </div>
            </article>
          })}
        </div>
      </section>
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
                        <React.Suspense fallback="Đang tải…"><BankStat detail /></React.Suspense>
                      </div>
                    </div>
                  </div>
                  <div className="text-lg font-extrabold text-slate-950 tabular-nums shrink-0">
                    <React.Suspense fallback="…"><BankStat /></React.Suspense>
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

    </div>
  );
};
