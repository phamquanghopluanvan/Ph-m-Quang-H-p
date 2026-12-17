import { MathView } from './MathView';
import React,{useState} from 'react';
import {notes82,lesson82,agDocs,agNames,agConfig,agQuestions,linearAG} from '../data/ag26';
import type {ExamConfig} from '../types/math';

const labels={mcq:'Trắc nghiệm',true_false:'Đúng / Sai',short_answer:'Trả lời ngắn',essay:'Tự luận'};
export function AnGiang26({bank=false,start,teacher=false,offline=false}:{bank?:boolean;start?:(cfg:ExamConfig)=>void;teacher?:boolean;offline?:boolean}){
 const [shown,show]=useState(offline),[code,choose]=useState(''),[ch,chapter]=useState(''),[type,kind]=useState(''),[limit,more]=useState(10),[answer,reveal]=useState(false);
 const [term,search]=useState('');
 const [lesson,setLesson]=useState(''),[topic,setTopic]=useState(''),[level,setLevel]=useState(''),[pending,setPending]=useState(false);
 const meta=(q:typeof agQuestions[number])=>notes82[q.id.slice(5)];
 const doc=agDocs.find(d=>d.examCode===code);
 const source=doc?.questions??agQuestions;
 const related=source.filter(q=>!ch||q.chapterId===ch);
 const lessons=Array.from(new Set(related.map(q=>meta(q)[0]))).sort((a,b)=>a-b);
 const topics=Array.from(new Set(related.filter(q=>!lesson||String(meta(q)[0])===lesson).map(q=>meta(q)[1]))).sort((a,b)=>a.localeCompare(b,'vi'));
 const builder=useBuilder83(teacher&&bank);
 const pool=source.filter(q=>(!pending||meta(q)[3]==='Gợi ý')&&(!lesson||String(meta(q)[0])===lesson)&&(!topic||meta(q)[1]===topic)&&(!level||level===q.difficulty)&&(!term||[meta(q)[1],lesson82[meta(q)[0]-1],q.prompt,...q.options||[],...(q.tfStatements||[]).map(v=>v.statement),q.sourceTitle].join(" ").toLocaleLowerCase().includes(term.toLocaleLowerCase().trim()))&&(!type||type===q.type)&&(!ch||ch===q.chapterId));
 const list=builder.review?builder.preview:pool;
 function select(v:string){choose(v);setLesson("");setTopic("");setLevel("");setPending(false);search("");chapter('');kind('');more(10);reveal(false)}
 return <div className="ag26">
 <style>{`
.ag26{color:#17334b;background:white;border:1px solid #d6e3eb;border-radius:18px;margin:12px 0 20px;overflow:hidden;font:15px/1.5 system-ui,sans-serif;text-align:left}
.ag26 *{box-sizing:border-box}.ag26 button,.ag26 select,.ag26 a{cursor:pointer;border:1px solid #cadde9;font:600 14px/1.4 system-ui;color:#10497b;background:white;min-height:42px;padding:9px 12px;border-radius:10px;text-decoration:none;max-width:100%}
.ag26 button:hover,.ag26 a:hover{box-shadow:inset 0 0 0 2px #2d87b2}
.ag26 .head26{width:100%;border:none;display:flex;justify-content:space-between;align-items:center;text-align:left;padding:20px;color:white;background:linear-gradient(110deg,#10294a,#115575);border-radius:0;gap:12px}
.ag26 .head26 small{color:#88f0d9;font-size:12px;letter-spacing:.7px}.ag26 .head26 strong{display:block;font-size:21px;margin:4px 0}.ag26 .head26 b{font-size:22px}
.ag26 .body26{padding:clamp(12px,2vw,20px)}.ag26 .row26{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.ag26 .list26{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:10px}
.ag26 .list26 button{text-align:left;padding:15px;background:#f5f9fe}.ag26 small{display:block;font-weight:500;color:#506b82;font-size:13px}
.ag26 .action26{color:white;background:#006e61;border-color:#006e61}
.ag26 article{margin:14px 0;border-top:1px solid #d8e3ec;padding:14px 0 0;break-inside:avoid}
.ag26 .math81{font-size:17px;line-height:1.85;overflow-x:auto;padding:6px 0}.ag26 .opt81{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:8px;margin:8px 0}.ag26 .opt81>div{border:1px solid #d5e2ee;border-radius:10px;background:#f9fbff;padding:10px;overflow-x:auto}.ag26 .math81 .katex{font-size:1.1em}.ag26 img{height:auto;display:block;margin:10px 0;cursor:zoom-in}.ag26 .zoom26{overflow:auto}
.ag26 .zoom26.big img{min-width:1050px;cursor:zoom-out}.ag26 .key26{background:#e3f7f2;color:#075849;padding:10px;border-radius:9px}
@media print{.ag26 .row26,.ag26 button,.ag26 select{display:none!important}.ag26{border:none}.ag26 .zoom26.big img{min-width:0}}
`}</style>
 <button className="head26" type="button" aria-expanded={shown} onClick={()=>show(!shown)}>
 <span><small>AN GIANG　/　TOÁN 10　·　2026–2027</small><strong>{bank?'Ngân hàng câu hỏi':'Kho đề thi'} · Cuối học kì I</strong>10 cụm　·　17 đề　·　345 câu</span><b>{shown?'−':'+'}</b></button>
 {shown&&<div className="body26">
 {teacher&&<p style={{margin:'0 0 12px',color:'#324b64'}}>14 bài học · 345 câu có hướng dẫn giải. Bật <b>Hiện đáp án</b> trong danh sách câu để xem từng lời giải.</p>}
 {builder.panel(pool)}
 <div className="row26" style={{display:builder.review?"none":undefined}}>
 <select aria-label="Chọn đề" value={code} onChange={e=>select(e.target.value)}><option value="">Tất cả 17 đề</option>{agDocs.map(d=><option key={d.id} value={d.examCode}>{d.title.split(' · ').slice(2).join(' · ')}</option>)}</select>
 {bank&&<><select aria-label="Chương" value={ch} onChange={e=>{chapter(e.target.value);setLesson("");setTopic("");more(10)}}><option value="">Cả 5 chương</option>{agNames.map((n,i)=><option key={n} value={'chuong-'+(i+1)}>{i+1}. {n}</option>)}</select>
 <select aria-label="Bài" value={lesson} onChange={e=>{setLesson(e.target.value);setTopic('');more(10)}}><option value="">Tất cả bài học</option>{lessons.map(n=><option key={n} value={n}>Bài {n} · {lesson82[n-1]}</option>)}</select>
 <select aria-label="Dạng toán" value={topic} onChange={e=>{setTopic(e.target.value);more(10)}}><option value="">Tất cả dạng toán</option>{topics.map(t=><option key={t}>{t}</option>)}</select>
 <select aria-label="Mức độ" value={level} onChange={e=>{setLevel(e.target.value);more(10)}}><option value="">Mọi mức độ</option><option value="NB">Nhận biết</option><option value="TH">Thông hiểu</option><option value="VD">Vận dụng</option></select>
 <select aria-label="Dạng"  value={type} onChange={e=>{kind(e.target.value);more(10)}}><option value="">Mọi loại câu</option>{Object.entries(labels).map(([k,v])=><option value={k} key={k}>{v}</option>)}</select></>}
 {bank&&<input aria-label="Tìm câu hỏi" style={{border:'1px solid #cadde9',borderRadius:10,padding:10,width:220,maxWidth:'100%',fontSize:16}} value={term} placeholder="Tìm từ khóa hoặc LaTeX" onChange={e=>{search(e.target.value);more(10)}}/>}
 {teacher&&bank&&<button type="button" aria-pressed={pending} className={pending?'action26':''} onClick={()=>{setPending(!pending);more(10)}}>{pending?'✓ ':''}Chỉ mức gợi ý</button>}
 {(code||ch||type||term||lesson||topic||level||pending)&&<button type="button" onClick={()=>select('')}>Đặt lại</button>}
 </div>
 {!bank&&!doc?<div className="list26">{agDocs.map(d=><button type="button" key={d.id} onClick={()=>select(d.examCode)}>{d.title.split(' · ').slice(2).join(' · ')}<small>{d.questions.length} câu · 90 phút · {d.examCode}</small></button>)}</div>:<>
 <strong>{builder.review?'Bản xem trước · Mã '+builder.variant:doc?.title||'Toàn bộ các cụm'} · {list.length} câu</strong>
 {!builder.review&&doc&&<small>{doc.subtitle}</small>}
 <div className="row26" style={{marginTop:12}}>
 {doc&&start&&!bank&&<button type="button" className="action26" onClick={()=>start(agConfig(doc))}>Thi thử 90 phút</button>}
 {teacher&&<button type="button" aria-pressed={answer} onClick={()=>reveal(!answer)}>{answer?'Ẩn đáp án':'Hiện đáp án'}</button>}
 </div>
 <small>Chạm hình để phóng to. {!builder.review&&doc&&('Đúng/sai tính theo '+(linearAG(doc.id+'-')?'0,25 điểm mỗi ý.':'thang 0,1 / 0,25 / 0,5 / 1 điểm.'))} Tự luận do giáo viên chấm.</small>
 {bank&&<small>Bài và dạng toán được phân theo nội dung chính. Với câu nhiều ý, dùng mức cao nhất nhận diện được. NB · Nhận biết, TH · Thông hiểu, VD · Vận dụng.</small>}
 {list.slice(0,doc||builder.review?list.length:limit).map(q=><article key={q.id}>
 {builder.pick(q)}
 <b>{labels[q.type]} · {q.defaultPoints.toLocaleString('vi-VN')} điểm</b>
 {teacher&&<div style={{margin:'6px 0',display:'flex',flexWrap:'wrap',gap:6}}><b style={{background:'#e8efff',color:'#234c85',padding:'3px 8px',borderRadius:6}}>Bài {meta(q)[0]} · {meta(q)[1]}</b><span style={{background:meta(q)[3]==='Gợi ý'?'#fff2cb':'#dcf7ec',padding:'3px 8px',borderRadius:6}}>{q.difficulty} · {meta(q)[3]}</span></div>}
 <small>{q.sourceTitle} · {q.chapterTitle}</small>
 <div className="math81"><MathView text={q.prompt} images={q.images}/>
 {q.options&&<div className="opt81">{q.options.map((o,j)=><div key={j}><b>{'ABCD'[j]}. </b><MathView text={body83(o)}/></div>)}</div>}
 {q.tfStatements?.map((st,j)=><div key={j}><b>{'abcd'[j]}) </b><MathView text={st.statement}/></div>)}</div>
 {teacher&&<details style={{margin:'8px 0',color:'#225c77'}}><summary style={{cursor:'pointer'}}>Xem mã LaTeX</summary><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{[q.prompt.replace(/\[\[IMG:.*?\]\]/g,''),...q.options||[],...q.tfStatements?.map(v=>v.statement)||[]].join('\n')}</pre></details>}
 {teacher&&answer&&<div className="key26"><b>{q.type==='mcq'?'Đáp án '+('ABCD'[q.correctOptionIndex!]):q.type==='true_false'?q.tfStatements?.map((v,i)=>'abcd'[i]+') '+(v.isCorrect?'Đúng':'Sai')).join(' · '):q.type==='essay'?'Tự luận · Giáo viên chấm':'Đáp số '+q.shortAnswerKey}</b>
 {!builder.review&&q.id==='ag26-0703-09'&&<div style={{padding:8,background:'#fff0c4',color:'#704d00'}}>Đã hiệu chỉnh từ D trong bảng đáp án gốc sang A theo phép tính hợp lực.</div>}
 <details><summary style={{cursor:'pointer',padding:'8px 0',fontWeight:650}}>Xem lời giải</summary>
 <div className="math81" style={{color:'#143d45'}}><MathView text={meta(q)[4]}/></div></details></div>}
 </article>)}
 {!list.length&&<p>Không có câu phù hợp. Hãy đổi chương hoặc dạng câu.</p>}
 {!builder.review&&!doc&&limit<list.length&&<button type="button" onClick={()=>more(limit+15)}>Xem thêm câu</button>}
 </>}
 </div>}
 </div>
}

type Q83=typeof agQuestions[number];
const types83=['mcq','true_false','short_answer','essay'] as const;
const levels83=['NB','TH','VD'];
const group83=(q:Q83)=>types83.indexOf(q.type);
const slot83=(q:Q83)=>group83(q)*3+levels83.indexOf(q.difficulty);
const default83=[8,4,0,0,2,1,0,1,1,0,1,2];
const unit83=[.25,1,.5,1];
const strip83=(s:string)=>s.replace(/\((?:NB|TH|VD|VDC|[0-9]+(?:[.,]\d+)?\s*điểm)\)\s*\.?\s*/gi,' ').trim();
function body83(v:string){return v.replace(/^[A-D]\.\s+/,'')}
function key83(q:Q83){
 const norm=(v:string)=>strip83(body83(v)).normalize('NFC').toLowerCase().replace(/\[\[img:.*?\]\]|\\(?:left|right)|[\s$]/g,'').replace(/[.?!:]+$/,'');
 const stem=norm(q.prompt);
 const choices=[...(q.options||[]),...(q.tfStatements||[]).map(s=>s.statement)].map(norm).sort();
 return q.type+'|'+stem+(choices.length&&stem.length<70?'|'+choices.join('|'):'');
}
const byId83=new Map(agQuestions.map(q=>[q.id,q]));
const keys83=new Map(agQuestions.map(q=>[q.id,key83(q)]));
const keyOf83=(q:Q83)=>keys83.get(q.id)!;
function shuffled83<T,>(a:T[],rand:()=>number){
 const b=a.slice();
 for(let i=b.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[b[i],b[j]]=[b[j],b[i]]}
 return b;
}
function variant83(qs:Q83[],seed:number,variant:number,points:number[]){
 let n=(seed+Math.imul(variant+1,2654435761))>>>0;
 const rand=()=>((n=(Math.imul(1664525,n)+1013904223)>>>0)/4294967296);
 return types83.flatMap((t,j)=>{
  const group=shuffled83(qs.filter(q=>q.type===t),rand);
  const slots=shuffled83(group.map((_,i)=>(i+variant+seed)%4),rand);
  return group.map((q,i):Q83=>{
   const copy={...q,prompt:strip83(q.prompt),defaultPoints:points[j]};
   if(q.type==='mcq'){
    const opts=q.options!.map(body83),correct=q.correctOptionIndex!;
    const others=shuffled83(opts.filter((_,k)=>k!==correct),rand);
    others.splice(slots[i],0,opts[correct]);
    copy.options=others.map((v,i)=>'ABCD'[i]+'. '+v);copy.correctOptionIndex=slots[i];
   }
   if(q.tfStatements)copy.tfStatements=q.tfStatements.map(v=>({...v,statement:strip83(v.statement)}));
   return copy;
  })
 })
}
function answer83(q:Q83){
 return q.type==='mcq'?'ABCD'[q.correctOptionIndex!]:q.type==='true_false'?q.tfStatements!.map(v=>v.isCorrect?'Đ':'S').join(''):q.shortAnswerKey??'GV chấm';
}
const fmt83=(n:number)=>Number.isFinite(n)?Number(n.toFixed(2)).toLocaleString('vi-VN'):'–';
function useBuilder83(active:boolean){
 const [selected,set]=useState<string[]>(()=>{if(!active)return [];try{
 const ids=JSON.parse(localStorage.getItem('ag83-selection')||'[]');
 if(Array.isArray(ids))return Array.from(new Set<string>(ids.filter(id=>byId83.has(id))));
 }catch{}return []});
 const [open,expand]=useState(false),[review,view]=useState(false),[matrix,fill]=useState(default83.map(String)),[points,price]=useState(unit83.map(String));
 const [title,rename]=useState('Đề ôn tập cuối học kì I · Toán 10'),[minutes,time]=useState('90'),[copies,number]=useState(4),[variant,showCode]=useState(0),[seed,shuffle]=useState(831);
 const [message,notify]=useState(''),[busy,lock]=useState(false),[saved,save]=useState(true);
 const [undo,previous]=useState<string[]|null>(null);
 const picked=selected.map(id=>byId83.get(id)!);
 const occupied=new Set(picked.map(keyOf83));
 const counts=Array.from({length:12},(_,i)=>picked.filter(q=>slot83(q)===i).length);
 const totals=types83.map((_,i)=>counts.slice(i*3,i*3+3).reduce((a,b)=>a+b,0));
 const scores=points.map(v=>Number(v.replace(',','.'))),target=matrix.map(Number);
 const sum=totals.reduce((s,n,i)=>s+n*scores[i],0);
 const validPts=scores.every(v=>v>0&&v<=10&&Math.abs(v*100-Math.round(v*100))<1e-6);
 const validGrid=matrix.every(v=>/^\d{1,3}$/.test(v))&&target.reduce((a,b)=>a+b,0)>0;
 const ready=!!title.trim()&&Number.isInteger(+minutes)&&+minutes>0&&+minutes<=300&&validPts&&Math.abs(sum-10)<.00001&&selected.length===occupied.size;
 const code=(i:number)=>String(i+1).padStart(3,'0');
 const preview=variant83(picked,seed,variant,scores);
 function update(ids:string[],msg:string){
  previous(selected);set(ids);notify(msg);showCode(0);
  if(!ids.length)view(false);
  try{localStorage.setItem('ag83-selection',JSON.stringify(ids));save(true)}catch{save(false)}
 }
 function toggle(q:Q83){
  if(selected.includes(q.id)){update(selected.filter(x=>x!==q.id),'Đã bỏ một câu.');return}
  if(occupied.has(keyOf83(q))){notify('Đã có câu trùng nội dung trong đề.');return}
  update([...selected,q.id],'Đã thêm câu vào đề. Mở Soạn theo ma trận để kiểm tra điểm và xuất Word.');
 }
 function auto(pool:Q83[],keep:boolean){
  if(!validGrid)return;
  const existing=keep?picked:[],ids=existing.map(x=>x.id),used=new Set(existing.map(keyOf83)),problems:string[]=[];
  const candidates=shuffled83(pool,Math.random);
  for(let i=0;i<12;i++){
   let need=target[i]-(keep?counts[i]:0);
   const label=labels[types83[Math.floor(i/3)]]+' '+levels83[i%3];
   if(need<0){problems.push(label+' thừa '+(-need));continue}
   for(const q of candidates){
    if(!need)break;
    if(slot83(q)!==i||used.has(keyOf83(q)))continue;
    ids.push(q.id);used.add(keyOf83(q));need--;
   }
   if(need)problems.push(label+' thiếu '+need)
  }
  if(problems.length){notify('Giữ nguyên đề. '+problems.join(' · ')+'. Hãy đổi bộ lọc hoặc sửa số câu.');return}
  update(ids,'Đã chọn đủ '+ids.length+' câu theo ma trận.');view(true)
 }
 async function download(){
  if(!ready||busy)return;
  lock(true);
  try{
   const [{buildExamPaperDocxBlob},{default:Zip}]=await Promise.all([import('../services/wordExportService'),import('jszip')]);
   const zip=new Zip(),seen=new Set<string>();
   const lines=['Mã đề;Phần;Câu;Đáp án;Điểm tối đa;Mức;Bài;Mã câu gốc'];
   for(let i=0;i<copies;i++){
    notify('Đang xuất mã '+code(i)+' · '+(i+1)+'/'+copies);
    const qs=variant83(picked,seed,i,scores);
    const sig=JSON.stringify(qs.map(q=>[q.id,q.options]));
    if(seen.has(sig))throw Error('Hai mã giống nhau. Hãy giảm số mã hoặc thêm câu để trộn.');
    seen.add(sig);
    const cfg:ExamConfig={...agConfig(agDocs[0]),title:title.trim(),durationMinutes:+minutes,examCode:code(i),customQuestions:qs,mcqCount:totals[0],tfCount:totals[1],shortCount:totals[2],essayCount:totals[3],mcqPoints:scores[0],tfPoints:scores[1],shortPoints:scores[2],essayPoints:scores[3]};
    const index=[0,0,0,0];
    for(const q of qs){
     const j=group83(q),src=byId83.get(q.id)!;
     if(j===0&&body83(q.options![q.correctOptionIndex!])!==body83(src.options![src.correctOptionIndex!]))throw Error('Đáp án lệch sau trộn.');
     lines.push([code(i),['I','II','III','IV'][j],++index[j],answer83(q),fmt83(scores[j]),q.difficulty,notes82[q.id.slice(5)][0],q.id].join(';'));
    }
    for(const key of [false,true]){
     const file=await buildExamPaperDocxBlob(cfg,{includeAnswerKey:key});
     zip.file((key?'Giao_vien/De_va_dap_an_':'Hoc_sinh/De_')+code(i)+'.docx',await file.arrayBuffer());
    }
   }
   zip.file('Giao_vien/Doi_chieu.csv','\ufeff'+lines.join('\r\n'));
   zip.file('Giao_vien/Ma_tran.csv','\ufeffLoại câu;NB;TH;VD;Điểm mỗi câu;Tổng điểm\r\n'+types83.map((t,i)=>[labels[t],...counts.slice(i*3,i*3+3),fmt83(scores[i]),fmt83(totals[i]*scores[i])].join(';')).join('\r\n'));
   const link=document.createElement('a');link.href=URL.createObjectURL(await zip.generateAsync({type:'blob'}));link.download='Toan10_'+copies+'_ma_de.zip';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),60000);
   notify('Đã tạo '+copies+' mã. Chỉ gửi thư mục Hoc_sinh cho học sinh.');
  }catch(e){notify('Chưa xuất tệp. '+String(e))}finally{lock(false)}
 }
 function panel(pool:Q83[]){
  if(!active)return null;
  const proposal=target.reduce((s,n,i)=>s+n*scores[Math.floor(i/3)],0);
  const mismatch=counts.some((v,i)=>v!==target[i]);
  return <section className="tool83">
  <style>{'.ag26 .tool83{margin:14px 0;background:#f2f8fb;border:1px solid #cadfe8;border-radius:14px;padding:14px}.ag26 .flex83{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:8px 0}.tool83 fieldset{border:0;padding:0;margin:0;min-width:0}.tool83 label{display:grid;gap:4px;font-size:13px;font-weight:600}.tool83 input{width:100%;min-width:0;background:white;color:#17334b;padding:8px;border:1px solid #b7ccda;border-radius:7px;font:inherit}.tool83 table{text-align:center;width:100%;font-size:14px;border-collapse:collapse}.tool83 td,.tool83 th{padding:6px 3px;border-bottom:1px solid #d6e3ef}.tool83 td:first-child{text-align:left}.tool83 td input{width:58px;text-align:center;padding:7px 2px}.ag26 button:disabled{opacity:.55;cursor:default}.ag26 .status83{padding:8px 12px;background:#fff3d6;color:#784009;border-radius:9px}.ag26 .tool83 .ok83{color:#006754;font-weight:700}.ag26 .tool83 button{font-size:14px}.tool83 .warn83{color:#a33e15;font-weight:700}.ag26 .tool83 select{min-width:0}'}</style>
  <div className="flex83"><b style={{fontSize:18,marginRight:'auto'}}>Đề đang soạn · {picked.length} câu</b>
  <span className={ready?'ok83':'warn83'}>{fmt83(sum)} / 10 điểm</span>
  <button type="button" onClick={()=>expand(!open)} aria-expanded={open}>{open?'Thu gọn':'Soạn theo ma trận'}</button>
  <button type="button" disabled={!picked.length||busy} className="action26" onClick={()=>(view(!review),expand(!review))}>{review?'Về ngân hàng':'Xem đề đã chọn'}</button></div>
  <div className="flex83"><small>{types83.map((t,i)=>labels[t]+' '+totals[i]).join(' · ')}</small>
  {undo&&<button type="button" disabled={busy} onClick={()=>update(undo,'Đã khôi phục lựa chọn trước.')}>Hoàn tác</button>}
  {picked.length>0&&<button type="button" disabled={busy} onClick={()=>update([],'Đã bỏ tất cả câu. Có thể hoàn tác.')}>Bỏ tất cả</button>}</div>
  {!saved&&<small>Trình duyệt chưa lưu được danh sách câu.</small>}
  {open&&<fieldset disabled={busy}>
   <div className="flex83"><label style={{flex:'2 1 220px'}}>Tên đề<input maxLength={110} value={title} onChange={e=>rename(e.target.value)}/></label>
   <label style={{width:95}}>Số phút<input type="number" min={1} max={300} value={minutes} onChange={e=>time(e.target.value)}/></label></div>
   <div className="flex83"><b style={{marginRight:'auto'}}>Số câu mục tiêu</b>
   <button type="button" onClick={()=>{fill(default83.map(String));price(unit83.map(String));notify('Đã đặt ma trận mẫu. Bấm Tạo đề mới để chọn câu.')}}>Mẫu 90 phút</button>
   <button type="button" disabled={!picked.length} onClick={()=>fill(counts.map(String))}>Lấy số câu đã chọn</button></div>
   <div style={{overflowX:'auto'}}><table><thead><tr><th>Loại câu</th><th>NB</th><th>TH</th><th>VD</th><th>Điểm/câu</th><th>Tổng</th></tr></thead><tbody>
    {types83.map((t,i)=><tr key={t}><td>{labels[t]}</td>{levels83.map((l,j)=>{const slot=i*3+j;return <td key={l}><input type="number" min="0" max="345" aria-label={labels[t]+' '+l} value={matrix[slot]} onChange={e=>fill(matrix.map((x,k)=>k===slot?e.target.value:x))}/></td>})}
    <td><input inputMode="decimal" aria-label={'Điểm '+labels[t]} value={points[i]} onChange={e=>price(points.map((x,k)=>k===i?e.target.value:x))}/></td>
    <td>{fmt83(target.slice(3*i,3*i+3).reduce((a,b)=>a+b,0)*scores[i])}</td></tr>)}
   </tbody><tfoot><tr><th>Dự kiến</th>{levels83.map((l,i)=><th key={l}>{target.filter((_,j)=>j%3===i).reduce((a,b)=>a+b,0)}</th>)}<th>{target.reduce((a,b)=>a+b,0)} câu</th><th>{fmt83(proposal)} đ</th></tr></tfoot></table></div>
   <p>Chọn từ <b>{pool.length} câu</b> theo bộ lọc ngân hàng. “Bổ sung” giữ các câu đã chọn. “Tạo đề mới” thay toàn bộ danh sách khi đủ câu.</p>
   <div className="flex83">
    <button type="button" disabled={!validGrid} onClick={()=>auto(pool,true)}>Bổ sung theo ma trận</button>
    <button type="button" disabled={!validGrid} className="action26" onClick={()=>auto(pool,false)}>Tạo đề mới</button>
   </div>
   {!validGrid&&<p className="warn83">Nhập số nguyên không âm và chọn ít nhất một câu.</p>}
   {picked.length>0&&mismatch&&<small>Đề hiện tại khác ma trận mục tiêu. Khi xuất, Word và bảng ma trận dùng các câu thực tế đã chọn.</small>}
   <hr style={{border:0,borderTop:'1px solid #cbdce7',margin:'16px 0'}}/>
   <small>Trộn câu trong từng phần và đảo A–D. Giữ thứ tự a–d. Đúng/sai tính 10%, 25%, 50%, 100% điểm câu khi đúng 1, 2, 3, 4 ý. Tự luận dùng chung điểm mỗi câu.</small>
   <div className="flex83"><label>Số mã<select value={copies} onChange={e=>{number(+e.target.value);showCode(0)}}>{[1,2,3,4,6,8,10].map(n=><option key={n}>{n}</option>)}</select></label>
    <label>Xem mã<select value={variant} disabled={!picked.length} onChange={e=>{showCode(+e.target.value);view(true)}}>{Array.from({length:copies},(_,i)=><option key={i} value={i}>{code(i)}</option>)}</select></label>
    <button type="button" disabled={!picked.length} onClick={()=>{shuffle(seed+1);view(true);notify('Đã đổi thứ tự cho tất cả mã.')}}>Trộn lại</button>
    <button type="button" className="action26" disabled={!ready} onClick={download}>Xuất Word · {copies} mã</button>
   </div>
   {!ready&&<div className="status83">{!validPts?'Điểm mỗi câu phải dương và có tối đa 2 chữ số thập phân.':!title.trim()||!Number.isInteger(+minutes)||+minutes<1||+minutes>300?'Nhập tên đề và thời gian từ 1 đến 300 phút.':occupied.size!==picked.length?'Cần bỏ các câu trùng.':'Cần đủ 10 điểm để xuất. '+(sum>10?'Đang vượt ':'Còn thiếu ')+fmt83(Math.abs(10-sum))+' điểm.'}</div>}
   <small>Trình duyệt chỉ lưu danh sách câu. Kiểm tra điểm, mã đề và các mức gợi ý trước khi in.</small>
  </fieldset>}
  {message&&<div role="status" style={{marginTop:8,fontWeight:600,overflowWrap:'anywhere'}}>{message}</div>}
  </section>
 }
 function pick(q:Q83){
  if(!active)return null;
  const has=selected.includes(q.id),dup=!has&&occupied.has(keyOf83(q));
  return <div className="flex83">{review&&<strong>Phần {['I','II','III','IV'][group83(q)]} · Câu {1+preview.filter(x=>x.type===q.type).findIndex(x=>x.id===q.id)}</strong>}
  <button type="button" className={has?'':'action26'} aria-pressed={has} disabled={busy||dup} onClick={()=>toggle(q)}>{has?'Bỏ khỏi đề':dup?'Trùng câu đã chọn':'+ Chọn câu'}</button></div>
 }
 return {panel,pick,review:active&&review,preview,variant:code(variant)}
}
