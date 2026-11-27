import React, { useState } from 'react';
import { Job, TimeLog, Employee, TimeType } from '../types';
import { 
  BarChart3, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Printer, 
  Download, 
  Filter, 
  PieChart, 
  FileCheck, 
  ChevronDown, 
  Briefcase, 
  User, 
  Layers,
  AlertCircle,
  Award
} from 'lucide-react';

interface ReportPageProps {
  jobs: Job[];
  timeLogs: TimeLog[];
  employee: Employee;
  lang?: 'TH' | 'EN';
}

export default function ReportPage({ jobs, timeLogs, employee, lang = 'TH' }: ReportPageProps) {
  const [showPrintPreview, setShowPrintPreview] = useState<boolean>(false);

  // Use all logs for the comprehensive core percentage and overall manday report
  const filteredLogs = timeLogs;

  // Calculate high-level stats
  const totalHoursLogged = filteredLogs.reduce((acc, log) => acc + log.hoursWorked, 0);
  const totalMandayLogged = totalHoursLogged / 7;

  // Group log hours by job for job statistics
  const jobStatsMap = jobs.map(job => {
    const jobLogs = timeLogs.filter(log => log.jobId === job.id);
    const hours = jobLogs.reduce((acc, l) => acc + l.hoursWorked, 0);
    const mandays = hours / 7;
    const plannedHours = job.plannedManday * 7;
    const usagePercent = plannedHours > 0 ? (hours / plannedHours) * 100 : 0;
    
    return {
      ...job,
      actualHours: hours,
      actualManday: mandays,
      plannedHours,
      usagePercent,
      isOverBudget: hours > plannedHours
    };
  });

  // Group hours by TimeType (for beautiful custom stacked/donut stats charts)
  const timeTypes: { type: TimeType; color: string; bg: string; label: string }[] = [
    { type: 'งานหลัก', color: 'bg-emerald-500', bg: 'bg-emerald-50 text-emerald-700', label: 'งานหลัก (Core Tasks)' },
    { type: 'งานแทรก', color: 'bg-amber-500', bg: 'bg-amber-50 text-amber-700', label: 'งานแทรก (Urgent inserted)' },
    { type: 'ประชุม', color: 'bg-blue-500', bg: 'bg-blue-50 text-blue-700', label: 'ประชุม (Meetings)' },
    { type: 'Support', color: 'bg-purple-500', bg: 'bg-purple-50 text-purple-700', label: 'งานซัพพอร์ต (Support)' },
    { type: 'รอข้อมูล', color: 'bg-slate-400', bg: 'bg-slate-100 text-slate-600', label: 'รอข้อมูล (Blocked)' },
    { type: 'แก้งาน/Rework', color: 'bg-rose-500', bg: 'bg-rose-50 text-rose-700', label: 'แก้งาน/Rework (Rework)' }
  ];

  const typeDistribution = timeTypes.map(tSpec => {
    const typedLogs = filteredLogs.filter(l => l.timeType === tSpec.type);
    const hours = typedLogs.reduce((acc, l) => acc + l.hoursWorked, 0);
    return {
      ...tSpec,
      hours,
      percentage: totalHoursLogged > 0 ? (hours / totalHoursLogged) * 100 : 0
    };
  }).filter(t => t.hours > 0); // Only show active items with hours

  // Insight generator based on current logs data
  const coreTaskRatio = (() => {
    const coreLogs = filteredLogs.filter(l => l.timeType === 'งานหลัก');
    const coreHours = coreLogs.reduce((acc, l) => acc + l.hoursWorked, 0);
    return totalHoursLogged > 0 ? (coreHours / totalHoursLogged) * 100 : 0;
  })();

  const insertTaskRatio = (() => {
    const insertLogs = filteredLogs.filter(l => l.timeType === 'งานแทรก');
    const insertHours = insertLogs.reduce((acc, l) => acc + l.hoursWorked, 0);
    return totalHoursLogged > 0 ? (insertHours / totalHoursLogged) * 100 : 0;
  })();

  const generateAIInsight = () => {
    if (totalHoursLogged === 0) {
      return {
        rating: 'ยังไม่มีข้อมูล',
        feedback: 'กรุณาเพิ่มบันทึกเวลาทำงานในระบบเพื่อเริ่มต้นประเมินผลประสิทธิภาพการทำงาน',
        color: 'text-slate-500 bg-slate-100'
      };
    }
    if (coreTaskRatio >= 60) {
      return {
        rating: 'ยอดเยี่ยม (Highly Productive)',
        feedback: 'คุณ กุลชญา กำลังมุ่งเน้นไปที่งานหลักของฝ่าย IT โครงการต่างๆ ดำเนินการได้อย่างมีสมาธิและมีสัดส่วนเวลาแทรกต่ำ ถือเป็นรูปแบบการปฏิบัติงานที่มีประสิทธิภาพสูงสุด',
        color: 'text-emerald-700 bg-emerald-50 border border-emerald-200'
      };
    } else if (insertTaskRatio > 40) {
      return {
        rating: 'มีงานแทรกสูง (Agile Handler)',
        feedback: 'คุณ กุลชญา กำลังรับภาระงานแทรกเร่งด่วนค่อนข้างมาก (มากกว่า 40%) ซึ่งอาจทำแผนงานหลักล่าช้า ควรพิจารณาปรับเกณฑ์หรือหารือร่วมกับผู้บริหารเพื่อป้องกันภาวะขยายระยะเวลาโครงการ',
        color: 'text-amber-700 bg-amber-50 border border-amber-200'
      };
    } else {
      return {
        rating: 'เฝ้าระวังความสมดุล (Balanced Focus)',
        feedback: 'ภาระปฏิบัติงานมีความหลากหลาย มีการแบ่งเวลาไปงานหลัก งานช่วยเหลือทีม และการประชุมอย่างสมดุล ติดตามความคุ้มค่าของ Manday อย่างใกล้ชิดเพื่อควบคุมสัดส่วน Rework',
        color: 'text-indigo-700 bg-indigo-50 border border-indigo-200 font-sans'
      };
    }
  };

  const insight = generateAIInsight();

  return (
    <div className="space-y-6" id="report-page-container">
      
      {/* 1. Page Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4" id="report-header">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight font-display flex items-center gap-2">
            <BarChart3 className="text-blue-600 shrink-0" size={28} />
            {lang === 'TH' ? 'รายงานวิเคราะห์ข้อมูลปฏิบัติงาน' : 'Work Analytics & Reports'}
          </h2>
          <p className="text-xs text-slate-500 mt-1.5 flex items-center gap-1">
            <User size={12} className="text-blue-500" />
            {lang === 'TH' ? (
              <>ผู้ปฏิบัติงาน: <strong className="text-blue-600 font-bold">{employee.name}</strong> • กองพัฒนาระบบด้านสารสนเทศ</>
            ) : (
              <>Operator: <strong className="text-blue-600 font-bold">{employee.name}</strong> • IT Systems Development Division</>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button 
            onClick={() => setShowPrintPreview(true)}
            className="bg-white hover:bg-slate-50 text-slate-705 font-bold text-xs py-2.5 px-4 rounded-xl border border-slate-200 flex items-center gap-1.5 shadow-sm transition-all active:scale-98 cursor-pointer"
            id="btn-print-report"
          >
            <Printer size={14} />
            {lang === 'TH' ? 'พิมพ์รายงานราชการ / HR ↗' : 'Export HR/Official Report ↗'}
          </button>
        </div>
      </div>

      {/* 2. Interactive Filtering Bar */}
      {/* (Filters omitted to preserve core percentage context, providing stable and comprehensive data analysis) */}

      {/* 3. Core Report KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="report-kpis">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-105 flex items-center justify-center text-blue-600">
            <Clock size={24} />
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">ชั่วโมงที่ปฎิบัติงานจริงสะสม</span>
            <span className="block text-3xl font-extrabold font-display text-slate-900 mt-1">
              {totalHoursLogged.toFixed(1)} <span className="text-sm font-semibold text-slate-500">hr</span>
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-teal-600 animate-pulse">
            <FileCheck size={24} />
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">ยอดคำนวณวันทำงาน (Manday Rate)</span>
            <span className="block text-3xl font-extrabold font-display text-emerald-600 mt-1">
              {totalMandayLogged.toFixed(2)} <span className="text-sm font-semibold text-slate-500">MD</span>
            </span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Award size={24} />
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">งานสิทธิ์หลัก (Core Percentage)</span>
            <span className="block text-3xl font-extrabold font-display text-indigo-650 mt-1">
              {coreTaskRatio.toFixed(0)}%
            </span>
          </div>
        </div>
      </div>

      {/* 4. Split Graph Column + Efficiency Evaluation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="report-analytics-grid">
        
        {/* Left Column: Visual Graph and breakdown (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col" id="chart-and-percentage-segment">
          <h3 className="text-base font-bold text-slate-900 tracking-tight font-display mb-1 flex items-center gap-2">
            <PieChart size={18} className="text-blue-500" />
            โครงสร้างการกระจายชั่วโมงเวลางาน
          </h3>
          <p className="text-xs text-slate-500 mb-6">วิเคราะห์เปรียบเทียบสัดส่วนของแต่ละ Work Category</p>

          {/* Bar Chart Representation (Horizontal multi-segment stack) */}
          <div className="w-full mb-6">
            <div className="h-6 w-full rounded-lg overflow-hidden flex bg-slate-100 shadow-inner">
              {typeDistribution.length === 0 ? (
                <div className="w-full flex items-center justify-center text-[10px] text-slate-400 italic">ไม่มีบันทึกข้อมูลเวลา</div>
              ) : (
                typeDistribution.map((t, idx) => (
                  <div 
                    key={t.type} 
                    className={`${t.color} h-full transition-all relative group`}
                    style={{ width: `${t.percentage}%` }}
                    title={`${t.type}: ${t.percentage.toFixed(1)}%`}
                  />
                ))
              )}
            </div>
            {/* Color keys */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4" id="distribution-color-keys">
              {typeDistribution.map(t => (
                <div key={t.type} className="flex items-start gap-2 text-xs">
                  <span className={`w-3 h-3 rounded-md shrink-0 mt-0.5 ${t.color}`} />
                  <div>
                    <span className="font-semibold block text-slate-800">{t.type}</span>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {t.hours.toFixed(1)} hr ({t.percentage.toFixed(0)}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <hr className="border-slate-100 my-4" />

          {/* Detailed table of time types log counts */}
          <div className="flex-grow space-y-3.5">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">รายละเอียดประสิทธิภาพการแยกแยะงาน</h4>
            {typeDistribution.map(t => (
              <div key={t.type} className="space-y-1.5 text-xs">
                <div className="flex justify-between font-semibold text-slate-700">
                  <span>{t.label}</span>
                  <span className="font-mono">{t.hours.toFixed(1)} / {totalHoursLogged.toFixed(1)} hr</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div className={`h-2 rounded-full ${t.color}`} style={{ width: `${t.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: AI Productivity Diagnosis & Manday Target tracking (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6" id="report-insights-segment">
          
          {/* AI Productivity */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col justify-between" id="ai-evaluation-box">
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-1.5 font-display">
                  <TrendingUp className="text-blue-500" size={16} />
                  การวิเคราะห์ประสิทธิภาพการใช้ Manday
                </h3>
                <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[9px] font-extrabold uppercase tracking-wide">
                  Autopilot AI
                </span>
              </div>
              
              <div className={`p-4 rounded-xl ${insight.color} mb-4`}>
                <span className="block text-[10px] font-bold uppercase tracking-wider opacity-85">ระดับผู้ปฏิบัติงาน:</span>
                <span className="block text-sm font-bold mt-0.5 tracking-tight font-display">{insight.rating}</span>
                <p className="text-xs mt-2 leading-relaxed font-sans">{insight.feedback}</p>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 bg-slate-50 p-3 rounded-lg border border-slate-150">
              ⚡ <strong>ข้อแนะนำสำหรับการตัดสินใจของผู้บริหาร (IT Director):</strong> 
              <br />
              ผลประกอบการของ กุลชญา ไพพินิจ ได้สะท้อนเวลาที่ใช้ร่วมกับระบบ connHr ได้ครบ 7 ชั่วโมงพิกัดต่อหนึ่งเวลายืนยัน เอกสารมีความเป็นเอกภาพและน่าเชื่อถือสูง
            </div>
          </div>

          {/* Project Manday Utilization tracking */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm flex flex-col" id="project-utilization-box">
            <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-4 flex items-center gap-1.5 font-display">
              <Briefcase className="text-indigo-500" size={16} />
              อัตราการเบิร์น Manday สะสมแยกต่อโครงการ
            </h3>

            <div className="space-y-4 max-h-[220px] overflow-y-auto" id="utilization-list">
              {jobStatsMap.map(j => {
                const isOver = j.actualHours > j.plannedHours;
                return (
                  <div key={j.id} className="text-xs py-1">
                    <div className="flex justify-between font-bold mb-1">
                      <span className="text-slate-800 truncate pr-2" title={j.name}>{j.name}</span>
                      <span className={isOver ? 'text-rose-600' : 'text-emerald-700'}>
                        {j.actualManday.toFixed(2)} / {j.plannedManday} MD
                      </span>
                    </div>
                    
                    <div className="w-full bg-slate-105 rounded-full h-1.5 overflow-hidden">
                      <div 
                        className={`h-1.5 rounded-full ${
                          isOver ? 'bg-red-500' : j.status === 'hold' ? 'bg-amber-400' : 'bg-blue-500'
                        }`} 
                        style={{ width: `${Math.min(100, j.usagePercent)}%` }} 
                      />
                    </div>
                    
                    <div className="flex justify-between text-[9px] text-slate-400 mt-1">
                      <span>เหลืองานคุ้มมูลค่า {(j.plannedManday - j.actualManday).toFixed(2)} MD</span>
                      <span>{j.usagePercent.toFixed(0)}% Used</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* 5. Historical Log Audit List */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col" id="report-historical-audit">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-sm font-bold text-slate-800 font-display tracking-tight">สรุปตารางรายละเอียดทรานแซกชัน (Time Logs Audit)</h3>
          <span className="text-[10px] text-slate-400 font-bold font-display uppercase tracking-wider">
            กรองได้ทรานแซกชัน {filteredLogs.length} รายการ
          </span>
        </div>

        <div className="overflow-x-auto" id="historical-scroller">
          <table className="w-full text-left border-collapse" id="report-audit-table">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 text-[10px] uppercase font-mono tracking-wider font-bold bg-slate-50/50">
                <th className="py-3 px-4">วันที่ปฏิบัติงาน</th>
                <th className="py-3 px-3">ชื่อโครงการปฎิบัติงาน</th>
                <th className="py-3 px-3">หมวดงาน (Category)</th>
                <th className="py-3 px-3">จำนวนชั่วโมง / Manday</th>
                <th className="py-3 px-4">บันทึกใจความสำคัญปฎิบัติภารกิจ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-550 italic font-medium">ไม่เจอบันทึกข้อมูลการทำงานสอดคล้องกับตัวกรองที่เลือก</td>
                </tr>
              ) : (
                filteredLogs.map(log => {
                  const job = jobs.find(j => j.id === log.jobId);
                  const typeLabel = timeTypes.find(t => t.type === log.timeType);
                  return (
                    <tr key={log.id} className="hover:bg-slate-50/50 transition-colors" id={`report-audit-row-${log.id}`}>
                      <td className="py-3 px-4 font-mono font-bold text-slate-700">{log.date}</td>
                      <td className="py-3 px-3">
                        <span className="font-bold text-slate-900 block">{log.jobName}</span>
                        {job && (
                          <span className="text-[9px] text-slate-400 font-sans italic">
                            ประเภท: {job.type} • Priority: {job.priority}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${typeLabel?.bg || 'bg-slate-100 text-slate-600'}`}>
                          {log.timeType}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-display">
                        <span className="font-bold text-slate-800">{log.hoursWorked} hr</span>
                        <span className="text-[10px] text-slate-400 block font-sans">
                          (~ {log.mandayEquivalent.toFixed(2)} MD)
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500 whitespace-pre-wrap leading-relaxed max-w-[340px] font-sans">
                        {log.detail}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 6. Printable Report Dialog Modal */}
      {showPrintPreview && (
        <div className="fixed inset-0 z-[200] overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-4 md:p-10" id="print-modal-overlay">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col transform transition-all overflow-hidden" id="print-modal-container">
            
            {/* Modal Controls Bar */}
            <div className="bg-slate-900 text-white p-4 flex justify-between items-center border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileCheck className="text-blue-400" size={18} />
                <span className="text-xs font-bold tracking-tight uppercase font-display">หน้าต่างควบคุมงานพิมพ์แบบฟอร์มบันทึกเวลาทำงานอย่างเป็นทางการ</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-1.5 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-md transition-all active:scale-95"
                  id="btn-trigger-print"
                >
                  <Printer size={13} />
                  พิมพ์ / บันทึก PDF (Print)
                </button>
                <button
                  onClick={() => setShowPrintPreview(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-xs font-bold py-1.5 px-3 rounded-lg cursor-pointer"
                  id="btn-close-print"
                >
                  ปิดหน้านี้
                </button>
              </div>
            </div>

            {/* Simulated Print Document Layout */}
            <div className="p-10 bg-white shadow-inner flex-grow overflow-y-auto max-h-[75vh]" id="form-printable-document">
              <div className="max-w-3xl mx-auto border border-slate-200/90 p-8 rounded shadow-sm text-slate-900 space-y-6 printable-document-style">
                
                {/* Government/Official Agency Header */}
                <div className="text-center space-y-1.5 border-b pb-5 border-slate-300">
                  <div className="w-14 h-14 bg-slate-805 rounded-full mx-auto flex items-center justify-center font-bold text-lg text-slate-800 border-2 border-slate-800 font-mono">
                    ตรา
                  </div>
                  <h1 className="text-lg font-bold font-display uppercase tracking-wider text-slate-900 mt-2">รายงานสรุปผลการปฎิบัติงานส่วนบุคคล (Individual Worklog Report)</h1>
                  <p className="text-xs text-slate-405 font-semibold">ตามสัญญากรอบภารกิจโครงการ ระบบบันทึกเวลาเชื่อมโยง connHr.Employee ประจำเดือน มิถุนายน พ.ศ. 2569</p>
                </div>

                {/* Individual Details */}
                <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-lg border border-slate-150">
                  <div className="space-y-1">
                    <div><strong>ชื่อ-นามสกุล:</strong> {employee.name}</div>
                    <div><strong>ประเภทตำแหน่งงาน:</strong> {employee.role}</div>
                    <div><strong>กอง/สังกัดหน่วยงาน:</strong> {employee.dept}</div>
                  </div>
                  <div className="space-y-1">
                    <div><strong>เลขประจำตัวพนักงาน:</strong> {employee.empCode}</div>
                    <div><strong>เลขบัตรประตัวประชาชน:</strong> {employee.nationalId}</div>
                    <div><strong>วันที่ประมวลผลรายงาน:</strong> 2026-06-14 (และตัวค้างจ่ายสะสม)</div>
                  </div>
                </div>

                {/* Stat Summary section */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="border border-slate-300 p-2.5 rounded">
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">จำนวนชั่วโมงปฎิบัติรวม</span>
                    <span className="block text-xl font-bold font-display text-slate-900">{totalHoursLogged.toFixed(1)} ชม.</span>
                  </div>
                  <div className="border border-slate-300 p-2.5 rounded">
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">ขีดมูลค่าวันทำงานเบิกจ่าย</span>
                    <span className="block text-xl font-bold font-display text-slate-900">{totalMandayLogged.toFixed(2)} Mandays</span>
                  </div>
                  <div className="border border-slate-300 p-2.5 rounded">
                    <span className="block text-[9px] text-slate-400 font-bold uppercase">ดัชนีประสิทธิภาพปฎิบัติงาน</span>
                    <span className="block text-xl font-bold font-display text-slate-900">{insight.rating.split(' ')[0]}</span>
                  </div>
                </div>

                {/* Table of Entries */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-l-2 border-slate-900 pl-2">ตารางแจกแจงรายการรายวัน (Time Log Entries)</h3>
                  <table className="w-full text-left text-[11px] border-collapse">
                    <thead>
                      <tr className="border-y border-slate-300 bg-slate-50 text-[10px] font-bold text-slate-700">
                        <th className="py-2 px-2">วันที่</th>
                        <th className="py-2 px-2">โครงการที่ปฏิบัติตามภารกิจ</th>
                        <th className="py-2 px-2 text-center">หมวดงาน</th>
                        <th className="py-2 px-2 text-right">เวลาจริง (ชม.)</th>
                        <th className="py-2 px-2 text-right">Manday คาดคะเน</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredLogs.map(log => (
                        <tr key={log.id}>
                          <td className="py-2 px-2 font-mono">{log.date}</td>
                          <td className="py-2 px-2">
                            <span className="font-bold block">{log.jobName}</span>
                            <span className="text-[10px] text-slate-500 whitespace-pre-wrap">{log.detail}</span>
                          </td>
                          <td className="py-2 px-2 text-center">
                            <span className="border border-slate-300 px-1 py-0.2 rounded text-[9px]">{log.timeType}</span>
                          </td>
                          <td className="py-2 px-2 text-right font-bold">{log.hoursWorked.toFixed(1)}</td>
                          <td className="py-2 px-2 text-right font-mono text-[10px]">{(log.hoursWorked / 7).toFixed(2)} MD</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Signing space */}
                <div className="grid grid-cols-2 gap-10 pt-10 text-[11px]" id="printable-signature-fields">
                  <div className="text-center space-y-12">
                    <p>ลงนามผู้บันทึกเวลาทำงานปฎิบัติงานประจำวัน</p>
                    <div className="space-y-1 text-slate-500">
                      <p>____________________________________</p>
                      <p>( คุณ กุลชญา ไพพินิจ )</p>
                      <p>ตำแหน่ง {employee.role}</p>
                    </div>
                  </div>
                  <div className="text-center space-y-12">
                    <p>ลงนามกรรมการระดับอำนวยการฝ่ายแผนเห็นสิทธิ์ยินยอม</p>
                    <div className="space-y-1 text-slate-500">
                      <p>____________________________________</p>
                      <p>( ____________________________________ )</p>
                      <p>หัวหน้าฝ่ายเทคโนโลยีสารสนเทศ (IT)</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
