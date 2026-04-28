import { useState } from "react";
import { Sun, Moon, TrendingUp, Users, CheckCircle, AlertCircle, Clock, BarChart2, Star, ChevronDown, ChevronUp, Plus, Trash2, GripVertical } from "lucide-react";

// ── DATA ──────────────────────────────────────────────────────────────
const DEPARTMENTS = ["교육사업부","컨설팅사업부","전산개발부","콘텐츠사업부","마케팅사업부","경영지원부"];

const deptColors = {
  교육사업부:   { bg: "bg-blue-500",   soft: "bg-blue-50",   text: "text-blue-600",   dark: "bg-blue-900/40 text-blue-300" },
  컨설팅사업부: { bg: "bg-violet-500", soft: "bg-violet-50", text: "text-violet-600", dark: "bg-violet-900/40 text-violet-300" },
  전산개발부:   { bg: "bg-cyan-500",   soft: "bg-cyan-50",   text: "text-cyan-600",   dark: "bg-cyan-900/40 text-cyan-300" },
  콘텐츠사업부: { bg: "bg-pink-500",   soft: "bg-pink-50",   text: "text-pink-600",   dark: "bg-pink-900/40 text-pink-300" },
  마케팅사업부: { bg: "bg-amber-500",  soft: "bg-amber-50",  text: "text-amber-600",  dark: "bg-amber-900/40 text-amber-300" },
  경영지원부:   { bg: "bg-green-500",  soft: "bg-green-50",  text: "text-green-600",  dark: "bg-green-900/40 text-green-300" },
};

const initMemos = {
  교육사업부:   [{ id:1, date:"2025-06-23", text:"B2B 신규 계약 건 6월 말까지 완료 목표. 강사 추가 채용 필요 논의." }],
  컨설팅사업부: [{ id:1, date:"2025-06-23", text:"공공기관 최종 보고서 일정 확정. 고객사 추가 요청사항 반영 예정." }],
  전산개발부:   [{ id:1, date:"2025-06-20", text:"마이그레이션 2주 지연 확정. 원인: 외부 API 연동 이슈. 추가 인력 투입 검토." }],
  콘텐츠사업부: [{ id:1, date:"2025-06-22", text:"OTT 납품 협의 진행 중. 프리랜서 추가 계약으로 제작 속도 보완 예정." }],
  마케팅사업부: [{ id:1, date:"2025-06-24", text:"하반기 캠페인 키비주얼 시안 3종 확정. SNS 집행 예산 조정 필요." }],
  경영지원부:   [{ id:1, date:"2025-06-21", text:"Q2 결산 6/30 마감. 취업규칙 개정 법무 검토 7월 초 완료 예정." }],
};

const initDeptStatus = {
  교육사업부:   { progress: 78, status: "ok",   issue: "하반기 커리큘럼 업데이트 진행 중", revenue: 3.2, target: 4.0, headcount: 12, tasks: [
    { id:1, text:"B2B 교육 프로그램 계약 체결 (삼성)", priority:"high", done:false, owner:"본인" },
    { id:2, text:"강사 역량 평가 지표 개선", priority:"mid", done:false, owner:"팀장" },
    { id:3, text:"LMS 플랫폼 사용성 개선 요청", priority:"low", done:true, owner:"담당자" },
  ]},
  컨설팅사업부: { progress: 91, status: "ok",   issue: "없음", revenue: 5.1, target: 5.0, headcount: 8, tasks: [
    { id:10, text:"공공기관 컨설팅 최종 보고서 제출", priority:"high", done:false, owner:"본인" },
    { id:11, text:"신규 고객사 제안서 작성 (현대)", priority:"high", done:false, owner:"팀장" },
    { id:12, text:"컨설팅 방법론 내부 고도화", priority:"low", done:false, owner:"담당자" },
  ]},
  전산개발부:   { progress: 52, status: "warn", issue: "레거시 마이그레이션 일정 지연", revenue: 1.4, target: 2.0, headcount: 15, tasks: [
    { id:20, text:"ERP 시스템 마이그레이션 완료", priority:"high", done:false, owner:"본인" },
    { id:21, text:"보안 취약점 패치 배포", priority:"high", done:false, owner:"담당자" },
    { id:22, text:"개발팀 채용 면접 3건", priority:"mid", done:false, owner:"팀장" },
    { id:23, text:"코드 리뷰 문화 정착 가이드", priority:"low", done:true, owner:"담당자" },
  ]},
  콘텐츠사업부: { progress: 65, status: "warn", issue: "영상 콘텐츠 제작 인력 부족", revenue: 2.3, target: 3.0, headcount: 10, tasks: [
    { id:30, text:"유튜브 채널 월간 콘텐츠 8편 제작", priority:"high", done:false, owner:"담당자" },
    { id:31, text:"OTT 플랫폼 납품 계약 협의", priority:"high", done:false, owner:"본인" },
    { id:32, text:"외주 크리에이터 계약 갱신", priority:"mid", done:false, owner:"팀장" },
  ]},
  마케팅사업부: { progress: 84, status: "ok",   issue: "없음", revenue: 0.9, target: 1.0, headcount: 7, tasks: [
    { id:40, text:"하반기 브랜드 캠페인 론칭 준비", priority:"high", done:false, owner:"본인" },
    { id:41, text:"SNS 광고 성과 A/B 테스트", priority:"mid", done:false, owner:"담당자" },
    { id:42, text:"블로그 SEO 최적화 점검", priority:"low", done:true, owner:"담당자" },
  ]},
  경영지원부:   { progress: 95, status: "ok",   issue: "없음", revenue: 0.5, target: 0.5, headcount: 6, tasks: [
    { id:50, text:"Q2 결산 및 감사 준비", priority:"high", done:false, owner:"본인" },
    { id:51, text:"취업규칙 개정 법무 검토", priority:"mid", done:false, owner:"팀장" },
    { id:52, text:"사무용품 발주 및 재고 정리", priority:"low", done:true, owner:"담당자" },
  ]},
};

const PRIORITY = { high: { label: "긴급", cls: "bg-red-500 text-white" }, mid: { label: "중요", cls: "bg-amber-400 text-white" }, low: { label: "일반", cls: "bg-gray-400 text-white" } };
const PRIORITY_ORDER = { high: 0, mid: 1, low: 2 };

const initialTodos = [
  { id:1, time:"09:00", duration:60, title:"주간 경영 보고", tasks:[{id:1,text:"재무 현황 보고 검토",done:false,owner:"본인"},{id:2,text:"리스크 항목 정리",done:false,owner:"팀장"}], focus:false },
  { id:2, time:"10:00", duration:60, title:"신규 파트너 미팅", tasks:[{id:3,text:"제안서 최종 확인",done:false,owner:"본인"},{id:4,text:"계약 조건 협의",done:false,owner:"담당자"}], focus:false },
  { id:3, time:"11:00", duration:60, title:"채용 면접 (개발팀)", tasks:[{id:5,text:"지원자 이력서 검토",done:true,owner:"팀장"},{id:6,text:"최종 합격자 결정",done:false,owner:"본인"}], focus:false },
  { id:4, time:"13:00", duration:60, title:"마케팅 전략 회의", tasks:[{id:7,text:"Q2 캠페인 결과 분석",done:false,owner:"담당자"},{id:8,text:"Q3 방향성 승인",done:false,owner:"본인"}], focus:false },
  { id:5, time:"14:00", duration:60, title:"투자자 보고 준비", tasks:[{id:9,text:"IR 자료 검토",done:false,owner:"팀장"},{id:10,text:"핵심 메시지 정리",done:false,owner:"본인"}], focus:false },
  { id:6, time:"15:00", duration:120, title:"🔒 Focus Time — 실무 집중", tasks:[{id:11,text:"사업계획서 3분기 수정",done:false,owner:"본인"},{id:12,text:"주요 의사결정 메모 작성",done:false,owner:"본인"}], focus:true },
  { id:7, time:"17:00", duration:60, title:"팀장단 EOD 보고", tasks:[{id:13,text:"이슈 수렴 및 정리",done:false,owner:"팀장"},{id:14,text:"내일 우선순위 결정",done:false,owner:"본인"}], focus:false },
];

const kpis = [
  { label:"총 매출 달성률", value:"80%", sub:"목표 ₩15.5억 / 현재 ₩13.4억", icon:TrendingUp, color:"blue" },
  { label:"전체 인원", value:"58명", sub:"6개 부서 합계", icon:Users, color:"violet" },
  { label:"원활 부서", value:"4 / 6", sub:"목표 달성 기준", icon:CheckCircle, color:"green" },
  { label:"지연 이슈", value:"2건", sub:"즉시 조치 필요", icon:AlertCircle, color:"red" },
];

const START_M = 9*60, END_M = 18*60, TOTAL_M = END_M - START_M;
const timeToMin = t => { const [h,m]=t.split(":").map(Number); return h*60+m; };

// ── COMPONENT ─────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(true);
  const [tab, setTab] = useState(0);
  const [selDept, setSelDept] = useState("교육사업부");
  const [deptData, setDeptData] = useState(initDeptStatus);
  const [todos, setTodos] = useState(initialTodos);
  const [expanded, setExpanded] = useState({});
  const [memos, setMemos] = useState(initMemos);
  const [newMemo, setNewMemo] = useState("");
  const [newTask, setNewTask] = useState("");
  const [newPriority, setNewPriority] = useState("mid");
  const [newOwner, setNewOwner] = useState("본인");
  const [dragId, setDragId] = useState(null);

  const d = dark;
  const bg = d?"bg-gray-950 text-gray-100":"bg-gray-50 text-gray-900";
  const card = d?"bg-gray-900 border-gray-800":"bg-white border-gray-200";
  const subText = d?"text-gray-400":"text-gray-500";
  const inputCls = d?"bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500":"bg-white border-gray-300 text-gray-800 placeholder-gray-400";
  const tableHead = d?"bg-gray-800 text-gray-300":"bg-gray-100 text-gray-600";
  const tableRow = d?"border-gray-800 hover:bg-gray-800/50":"border-gray-100 hover:bg-gray-50";

  const kpiColor = { blue:{icon:d?"bg-blue-900/50 text-blue-400":"bg-blue-50 text-blue-600",val:"text-blue-400"}, violet:{icon:d?"bg-violet-900/50 text-violet-400":"bg-violet-50 text-violet-600",val:"text-violet-400"}, green:{icon:d?"bg-green-900/50 text-green-400":"bg-green-50 text-green-600",val:"text-green-500"}, red:{icon:d?"bg-red-900/50 text-red-400":"bg-red-50 text-red-600",val:"text-red-400"} };
  const statusCfg = { ok:{label:"원활",cls:"bg-green-500"}, warn:{label:"지연",cls:"bg-amber-400"}, bad:{label:"위험",cls:"bg-red-500"} };

  const ownerBadge = o => {
    const c = { 본인:d?"bg-blue-900/60 text-blue-300 border-blue-700":"bg-blue-50 text-blue-700 border-blue-200", 팀장:d?"bg-violet-900/60 text-violet-300 border-violet-700":"bg-violet-50 text-violet-700 border-violet-200", 담당자:d?"bg-amber-900/60 text-amber-300 border-amber-700":"bg-amber-50 text-amber-700 border-amber-200" };
    return <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${c[o]}`}>{o}</span>;
  };

  const sortedTasks = (dept) => [...(deptData[dept]?.tasks||[])].sort((a,b)=>PRIORITY_ORDER[a.priority]-PRIORITY_ORDER[b.priority]);

  const addTask = (dept) => {
    if(!newTask.trim()) return;
    const id = Date.now();
    setDeptData(prev=>({...prev,[dept]:{...prev[dept],tasks:[...prev[dept].tasks,{id,text:newTask,priority:newPriority,done:false,owner:newOwner}]}}));
    setNewTask("");
  };
  const toggleDeptTask = (dept,id) => setDeptData(prev=>({...prev,[dept]:{...prev[dept],tasks:prev[dept].tasks.map(t=>t.id===id?{...t,done:!t.done}:t)}}));
  const deleteTask = (dept,id) => setDeptData(prev=>({...prev,[dept]:{...prev[dept],tasks:prev[dept].tasks.filter(t=>t.id!==id)}}));

  const addMemo = (dept) => {
    if(!newMemo.trim()) return;
    const today = new Date().toISOString().slice(0,10);
    setMemos(prev=>({...prev,[dept]:[{id:Date.now(),date:today,text:newMemo},...prev[dept]]}));
    setNewMemo("");
  };
  const deleteMemo = (dept,id) => setMemos(prev=>({...prev,[dept]:prev[dept].filter(m=>m.id!==id)}));

  const toggleBlock = (id) => setExpanded(p=>({...p,[id]:!p[id]}));
  const toggleTodo = (bId,tId) => setTodos(prev=>prev.map(b=>b.id!==bId?b:{...b,tasks:b.tasks.map(t=>t.id!==tId?t:{...t,done:!t.done})}));

  const totalRevenue = Object.values(deptData).reduce((s,v)=>s+v.revenue,0);
  const totalTarget  = Object.values(deptData).reduce((s,v)=>s+v.target,0);

  return (
    <div className={`min-h-screen ${bg} font-sans transition-colors duration-300`}>
      {/* Header */}
      <div className={`border-b ${d?"border-gray-800 bg-gray-950/90":"border-gray-200 bg-white/90"} backdrop-blur sticky top-0 z-10`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart2 size={20} className="text-blue-400"/>
            <span className="font-bold text-sm tracking-tight">ExecBoard</span>
            <span className={`text-xs ${subText} hidden sm:block`}>· 2025년 6월 4주차</span>
          </div>
          <button onClick={()=>setDark(!d)} className={`p-2 rounded-lg transition-all ${d?"bg-gray-800 hover:bg-gray-700 text-yellow-400":"bg-gray-100 hover:bg-gray-200 text-gray-600"}`}>
            {d?<Sun size={16}/>:<Moon size={16}/>}
          </button>
        </div>
        <div className="max-w-7xl mx-auto px-4 pb-0">
          <div className={`inline-flex rounded-lg p-1 gap-1 ${d?"bg-gray-800/50":"bg-gray-100"}`}>
            {["📊 주간 대시보드","🏢 부서별 현황","🕐 일일 타임블록"].map((t,i)=>(
              <button key={i} onClick={()=>setTab(i)} className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 ${tab===i?(d?"bg-gray-800 text-white":"bg-white text-gray-900 shadow"):(d?"text-gray-400 hover:text-gray-200":"text-gray-500 hover:text-gray-700")}`}>{t}</button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">

        {/* ── TAB 0: 주간 대시보드 ── */}
        {tab===0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {kpis.map((k,i)=>{const Icon=k.icon;const c=kpiColor[k.color];return(
                <div key={i} className={`border rounded-xl p-4 ${card} hover:scale-[1.02] transition-all`}>
                  <div className="flex items-start justify-between mb-3"><div className={`p-2 rounded-lg ${c.icon}`}><Icon size={16}/></div></div>
                  <div className={`text-2xl font-bold ${c.val} mb-1`}>{k.value}</div>
                  <div className="text-xs font-medium mb-0.5">{k.label}</div>
                  <div className={`text-xs ${subText}`}>{k.sub}</div>
                </div>
              );})}
            </div>

            {/* Revenue by dept */}
            <div className={`border rounded-xl p-5 ${card}`}>
              <h2 className="font-semibold text-sm mb-4">📈 부서별 매출 현황 (단위: 억원)</h2>
              <div className="space-y-3">
                {DEPARTMENTS.map(dept=>{
                  const v=deptData[dept]; const pct=Math.min(100,(v.revenue/v.target)*100);
                  const dc=deptColors[dept];
                  return(
                    <div key={dept} className="flex items-center gap-3">
                      <span className={`text-xs font-medium w-24 shrink-0 ${d?dc.dark.split(" ")[1]:dc.text}`}>{dept}</span>
                      <div className={`flex-1 h-2.5 rounded-full ${d?"bg-gray-800":"bg-gray-100"} overflow-hidden`}>
                        <div className={`h-full rounded-full transition-all duration-700 ${dc.bg}`} style={{width:`${pct}%`}}/>
                      </div>
                      <span className={`text-xs font-bold w-10 text-right ${pct>=100?"text-green-400":pct>=70?(d?"text-amber-300":"text-amber-600"):(d?"text-red-400":"text-red-500")}`}>{pct.toFixed(0)}%</span>
                      <span className={`text-xs ${subText} w-20 text-right hidden sm:block`}>₩{v.revenue}억 / ₩{v.target}억</span>
                    </div>
                  );
                })}
              </div>
              <div className={`mt-4 pt-3 border-t ${d?"border-gray-800":"border-gray-100"} flex justify-between text-xs`}>
                <span className={subText}>전사 합계</span>
                <span className="font-bold">₩{totalRevenue.toFixed(1)}억 <span className={subText}>/ ₩{totalTarget.toFixed(1)}억 목표</span></span>
              </div>
            </div>

            {/* Dept status table */}
            <div className={`border rounded-xl overflow-hidden ${card}`}>
              <div className="px-5 py-4 border-b border-inherit"><h2 className="font-semibold text-sm">부서별 업무 현황</h2></div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className={tableHead}>{["부서","진행률","핵심 이슈","상태","인원"].map(h=><th key={h} className="text-left px-4 py-2.5 font-medium">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {DEPARTMENTS.map((dept,i)=>{
                      const v=deptData[dept]; const s=statusCfg[v.status]; const dc=deptColors[dept];
                      return(
                        <tr key={i} className={`border-t ${tableRow} transition-colors cursor-pointer`} onClick={()=>{setSelDept(dept);setTab(1);}}>
                          <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded text-[10px] font-medium ${d?dc.dark:dc.soft+" "+dc.text}`}>{dept}</span></td>
                          <td className="px-4 py-3 min-w-[130px]">
                            <div className="flex items-center gap-2">
                              <div className={`flex-1 h-1.5 rounded-full ${d?"bg-gray-700":"bg-gray-200"}`}>
                                <div className="h-full rounded-full" style={{width:`${v.progress}%`,background:v.progress>=80?"#22c55e":v.progress>=60?"#f59e0b":"#ef4444"}}/>
                              </div>
                              <span className={`text-[11px] font-medium w-8 ${subText}`}>{v.progress}%</span>
                            </div>
                          </td>
                          <td className={`px-4 py-3 ${v.issue==="없음"?subText:d?"text-amber-300":"text-amber-600"}`}>{v.issue}</td>
                          <td className="px-4 py-3"><span className="inline-flex items-center gap-1 text-[10px] font-medium"><span className={`w-2 h-2 rounded-full ${s.cls}`}/>{s.label}</span></td>
                          <td className={`px-4 py-3 font-medium`}>{v.headcount}명</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 1: 부서별 현황 ── */}
        {tab===1 && (
          <div className="space-y-5">
            {/* Dept selector */}
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map(dept=>{
                const dc=deptColors[dept]; const isActive=selDept===dept;
                return(
                  <button key={dept} onClick={()=>setSelDept(dept)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${isActive?dc.bg+" text-white border-transparent shadow-lg":(d?"border-gray-700 text-gray-300 hover:border-gray-500":"border-gray-200 text-gray-600 hover:border-gray-400")}`}>
                    {dept}
                  </button>
                );
              })}
            </div>

            {(() => {
              const v = deptData[selDept];
              const s = statusCfg[v.status];
              const dc = deptColors[selDept];
              const sorted = sortedTasks(selDept);
              return (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {/* Left: Stats */}
                  <div className="space-y-4">
                    <div className={`border rounded-xl p-5 ${card}`}>
                      <div className="flex items-center justify-between mb-4">
                        <span className={`text-sm font-bold px-3 py-1 rounded-lg ${d?dc.dark:dc.soft+" "+dc.text}`}>{selDept}</span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium"><span className={`w-2 h-2 rounded-full ${s.cls}`}/>{s.label}</span>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-xs mb-1.5"><span className={subText}>업무 진행률</span><span className="font-bold">{v.progress}%</span></div>
                          <div className={`h-2 rounded-full ${d?"bg-gray-800":"bg-gray-100"}`}>
                            <div className={`h-full rounded-full ${dc.bg} transition-all duration-700`} style={{width:`${v.progress}%`}}/>
                          </div>
                        </div>
                        <div className={`pt-3 border-t ${d?"border-gray-800":"border-gray-100"} space-y-2`}>
                          <div className="flex justify-between text-xs"><span className={subText}>이번달 매출</span><span className="font-bold">₩{v.revenue}억</span></div>
                          <div className="flex justify-between text-xs"><span className={subText}>목표 매출</span><span className="font-bold">₩{v.target}억</span></div>
                          <div className="flex justify-between text-xs"><span className={subText}>달성률</span><span className={`font-bold ${v.revenue>=v.target?"text-green-400":"text-amber-400"}`}>{((v.revenue/v.target)*100).toFixed(1)}%</span></div>
                          <div className="flex justify-between text-xs"><span className={subText}>인원</span><span className="font-bold">{v.headcount}명</span></div>
                        </div>
                        <div className={`pt-3 border-t ${d?"border-gray-800":"border-gray-100"}`}>
                          <div className="text-xs mb-1"><span className={subText}>핵심 이슈</span></div>
                          <div className={`text-xs font-medium ${v.issue==="없음"?"text-green-400":d?"text-amber-300":"text-amber-600"}`}>{v.issue}</div>
                        </div>
                      </div>
                    </div>

                    {/* Task progress */}
                    <div className={`border rounded-xl p-5 ${card}`}>
                      <div className="text-xs font-semibold mb-3">업무 완료 현황</div>
                      {(["high","mid","low"]).map(p=>{
                        const total=v.tasks.filter(t=>t.priority===p).length;
                        const done=v.tasks.filter(t=>t.priority===p&&t.done).length;
                        const pr=PRIORITY[p];
                        return total>0&&(
                          <div key={p} className="flex items-center gap-2 mb-2">
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${pr.cls} w-8 text-center`}>{pr.label}</span>
                            <div className={`flex-1 h-1.5 rounded-full ${d?"bg-gray-800":"bg-gray-100"}`}>
                              <div className="h-full rounded-full bg-green-500" style={{width:total>0?`${(done/total)*100}%`:"0%"}}/>
                            </div>
                            <span className={`text-[11px] ${subText}`}>{done}/{total}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Task list */}
                  <div className="lg:col-span-2 space-y-3">
                    {/* Add task */}
                    <div className={`border rounded-xl p-4 ${card}`}>
                      <div className="text-xs font-semibold mb-3 flex items-center gap-1"><Plus size={13}/> 업무 추가</div>
                      <div className="flex flex-wrap gap-2 mb-2">
                        <input value={newTask} onChange={e=>setNewTask(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask(selDept)}
                          placeholder="업무 내용 입력 후 Enter..."
                          className={`flex-1 min-w-[160px] px-3 py-1.5 rounded-lg border text-xs outline-none focus:ring-1 focus:ring-blue-500 ${inputCls}`}/>
                        <select value={newPriority} onChange={e=>setNewPriority(e.target.value)} className={`px-2 py-1.5 rounded-lg border text-xs ${inputCls}`}>
                          <option value="high">🔴 긴급</option>
                          <option value="mid">🟡 중요</option>
                          <option value="low">⚪ 일반</option>
                        </select>
                        <select value={newOwner} onChange={e=>setNewOwner(e.target.value)} className={`px-2 py-1.5 rounded-lg border text-xs ${inputCls}`}>
                          <option>본인</option><option>팀장</option><option>담당자</option>
                        </select>
                        <button onClick={()=>addTask(selDept)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white ${dc.bg} hover:opacity-90 transition`}>추가</button>
                      </div>
                    </div>

                    {/* Task list sorted by priority */}
                    <div className={`border rounded-xl overflow-hidden ${card}`}>
                      <div className="px-4 py-3 border-b border-inherit flex items-center justify-between">
                        <span className="text-sm font-semibold flex items-center gap-1"><Star size={13} className="text-amber-400"/> 중요도순 업무 리스트</span>
                        <span className={`text-xs ${subText}`}>{v.tasks.filter(t=>t.done).length}/{v.tasks.length} 완료</span>
                      </div>
                      {sorted.length===0&&<div className={`px-4 py-6 text-center text-xs ${subText}`}>등록된 업무가 없습니다.</div>}
                      <div className="divide-y divide-inherit">
                        {sorted.map((task,idx)=>{
                          const pr=PRIORITY[task.priority];
                          return(
                            <div key={task.id} className={`px-4 py-3 flex items-start gap-3 transition-all ${task.done?(d?"bg-gray-900/30":"bg-gray-50"):""}`}>
                              <span className={`text-[10px] w-5 ${subText} mt-0.5 shrink-0 font-mono`}>{idx+1}</span>
                              <button onClick={()=>toggleDeptTask(selDept,task.id)}
                                className={`w-4 h-4 mt-0.5 rounded border-2 shrink-0 flex items-center justify-center transition-all ${task.done?"bg-green-500 border-green-500":d?"border-gray-600 hover:border-blue-400":"border-gray-300 hover:border-blue-400"}`}>
                                {task.done&&<svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="2,6 5,9 10,3"/></svg>}
                              </button>
                              <div className="flex-1 min-w-0">
                                <span className={`text-xs ${task.done?`line-through ${subText}`:""} transition-all`}>{task.text}</span>
                              </div>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${pr.cls}`}>{pr.label}</span>
                                {ownerBadge(task.owner)}
                                <button onClick={()=>deleteTask(selDept,task.id)} className={`p-0.5 rounded hover:text-red-400 transition ${subText}`}><Trash2 size={11}/></button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* ── TAB 2: 타임블록 ── */}
        {tab===2 && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <Clock size={16} className="text-blue-400"/>
              <span className="text-sm font-medium">오늘의 타임블록 — 2025. 6. 25 (수)</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${d?"bg-blue-900/50 text-blue-300":"bg-blue-50 text-blue-600"}`}>09:00 – 18:00</span>
            </div>
            <div className={`border rounded-xl p-4 ${card}`}>
              <div className="text-xs font-medium mb-2 flex justify-between"><span>09:00</span><span>12:00</span><span>15:00</span><span>18:00</span></div>
              <div className={`relative h-6 rounded-full ${d?"bg-gray-800":"bg-gray-100"} overflow-hidden`}>
                {todos.map(b=>{const left=((timeToMin(b.time)-START_M)/TOTAL_M)*100;const width=(b.duration/TOTAL_M)*100;return(
                  <div key={b.id} className={`absolute top-0 h-full rounded transition-all ${b.focus?"bg-gradient-to-r from-blue-500 to-violet-500":d?"bg-gray-600":"bg-gray-300"}`}
                    style={{left:`${left}%`,width:`calc(${width}% - 2px)`,marginLeft:"1px"}} title={b.title}/>
                );})}
              </div>
              <div className="flex items-center gap-4 mt-2">
                <span className="flex items-center gap-1 text-[11px]"><span className="w-3 h-3 rounded-sm bg-gradient-to-r from-blue-500 to-violet-500"/> Focus Time</span>
                <span className="flex items-center gap-1 text-[11px]"><span className={`w-3 h-3 rounded-sm ${d?"bg-gray-600":"bg-gray-300"}`}/> 일반 일정</span>
              </div>
            </div>
            <div className="space-y-3">
              {todos.map(block=>(
                <div key={block.id} className={`border rounded-xl overflow-hidden transition-all duration-200 ${block.focus?(d?"border-blue-700 bg-gradient-to-r from-blue-950/60 to-violet-950/60":"border-blue-300 bg-gradient-to-r from-blue-50 to-violet-50"):card}`}>
                  <div className={`px-4 py-2.5 flex items-center justify-between cursor-pointer ${block.focus?(d?"border-b border-blue-800/50":"border-b border-blue-200"):(d?"border-b border-gray-800":"border-b border-gray-100")}`} onClick={()=>toggleBlock(block.id)}>
                    <div className="flex items-center gap-2">
                      {block.focus&&<span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 text-white animate-pulse">🔒 방해금지</span>}
                      <span className={`text-xs font-bold ${block.focus?"text-blue-400":subText}`}>{block.time}</span>
                      <span className="font-semibold text-sm">{block.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] ${subText}`}>{block.duration}분</span>
                      {expanded[block.id]?<ChevronUp size={14} className={subText}/>:<ChevronDown size={14} className={subText}/>}
                    </div>
                  </div>
                  {(expanded[block.id]!==false) && (
                    <div className="px-4 py-2 space-y-1.5">
                      {block.tasks.map(task=>(
                        <div key={task.id} className="flex items-center gap-2.5">
                          <button onClick={()=>toggleTodo(block.id,task.id)}
                            className={`w-4 h-4 rounded border-2 shrink-0 flex items-center justify-center transition-all duration-200 ${task.done?"bg-green-500 border-green-500":d?"border-gray-600 hover:border-blue-400":"border-gray-300 hover:border-blue-400"}`}>
                            {task.done&&<svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="2,6 5,9 10,3"/></svg>}
                          </button>
                          <span className={`text-xs flex-1 transition-all ${task.done?`line-through ${subText}`:""}`}>{task.text}</span>
                          {ownerBadge(task.owner)}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}