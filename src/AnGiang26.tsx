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
 const list=source.filter(q=>(!pending||meta(q)[3]==='Gợi ý')&&(!lesson||String(meta(q)[0])===lesson)&&(!topic||meta(q)[1]===topic)&&(!level||level===q.difficulty)&&(!term||[meta(q)[1],lesson82[meta(q)[0]-1],q.prompt,...q.options||[],...(q.tfStatements||[]).map(v=>v.statement),q.sourceTitle].join(" ").toLocaleLowerCase().includes(term.toLocaleLowerCase().trim()))&&(!type||type===q.type)&&(!ch||ch===q.chapterId));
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
 <div className="row26">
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
 <strong>{doc?.title||'Toàn bộ các cụm'} · {list.length} câu</strong>
 {doc&&<small>{doc.subtitle}</small>}
 <div className="row26" style={{marginTop:12}}>
 {doc&&start&&!bank&&<button type="button" className="action26" onClick={()=>start(agConfig(doc))}>Thi thử 90 phút</button>}
 {teacher&&<button type="button" aria-pressed={answer} onClick={()=>reveal(!answer)}>{answer?'Ẩn đáp án':'Hiện đáp án'}</button>}
 </div>
 <small>Chạm hình để phóng to. {doc&&('Đúng/sai tính theo '+(linearAG(doc.id+'-')?'0,25 điểm mỗi ý.':'thang 0,1 / 0,25 / 0,5 / 1 điểm.'))} Tự luận do giáo viên chấm.</small>
 {bank&&<small>Bài và dạng toán được phân theo nội dung chính. Với câu nhiều ý, dùng mức cao nhất nhận diện được. NB · Nhận biết, TH · Thông hiểu, VD · Vận dụng.</small>}
 {list.slice(0,doc?list.length:limit).map(q=><article key={q.id}>
 <b>{labels[q.type]} · {q.defaultPoints.toLocaleString('vi-VN')} điểm</b>
 {teacher&&<div style={{margin:'6px 0',display:'flex',flexWrap:'wrap',gap:6}}><b style={{background:'#e8efff',color:'#234c85',padding:'3px 8px',borderRadius:6}}>Bài {meta(q)[0]} · {meta(q)[1]}</b><span style={{background:meta(q)[3]==='Gợi ý'?'#fff2cb':'#dcf7ec',padding:'3px 8px',borderRadius:6}}>{q.difficulty} · {meta(q)[3]}</span></div>}
 <small>{q.sourceTitle} · {q.chapterTitle}</small>
 <div className="math81"><MathView text={q.prompt} images={q.images}/>
 {q.options&&<div className="opt81">{q.options.map((o,j)=><div key={j}><b>{'ABCD'[j]}. </b><MathView text={o}/></div>)}</div>}
 {q.tfStatements?.map((st,j)=><div key={j}><b>{'abcd'[j]}) </b><MathView text={st.statement}/></div>)}</div>
 {teacher&&<details style={{margin:'8px 0',color:'#225c77'}}><summary style={{cursor:'pointer'}}>Xem mã LaTeX</summary><pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere'}}>{[q.prompt.replace(/\[\[IMG:.*?\]\]/g,''),...q.options||[],...q.tfStatements?.map(v=>v.statement)||[]].join('\n')}</pre></details>}
 {teacher&&answer&&<div className="key26"><b>{q.type==='mcq'?'Đáp án '+('ABCD'[q.correctOptionIndex!]):q.type==='true_false'?q.tfStatements?.map((v,i)=>'abcd'[i]+') '+(v.isCorrect?'Đúng':'Sai')).join(' · '):q.type==='essay'?'Tự luận · Giáo viên chấm':'Đáp số '+q.shortAnswerKey}</b>
 {q.id==='ag26-0703-09'&&<div style={{padding:8,background:'#fff0c4',color:'#704d00'}}>Đã hiệu chỉnh từ D trong bảng đáp án gốc sang A theo phép tính hợp lực.</div>}
 <details><summary style={{cursor:'pointer',padding:'8px 0',fontWeight:650}}>Xem lời giải</summary>
 <div className="math81" style={{color:'#143d45'}}><MathView text={meta(q)[4]}/></div></details></div>}
 </article>)}
 {!list.length&&<p>Không có câu phù hợp. Hãy đổi chương hoặc dạng câu.</p>}
 {!doc&&limit<list.length&&<button type="button" onClick={()=>more(limit+15)}>Xem thêm câu</button>}
 </>}
 </div>}
 </div>
}
