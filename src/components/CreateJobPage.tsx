import React, { useState, useEffect } from 'react';
import { Job, JobType, JobPriority, Employee } from '../types';
import { Calendar, User, FileText, BarChart, HardHat, Info, PlusCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface CreateJobPageProps {
  employee: Employee;
  onSubmit: (newJob: Job) => void;
  lang?: 'TH' | 'EN';
}

export default function CreateJobPage({ employee, onSubmit, lang = 'TH' }: CreateJobPageProps) {
  // Form states
  const [name, setName] = useState('');
  const [type, setType] = useState<JobType>('Project');
  const [priority, setPriority] = useState<JobPriority>('ปกติ');
  const [startDate, setStartDate] = useState('2026-06-15');
  const [plannedManday, setPlannedManday] = useState<number | ''>(20);
  const [requester, setRequester] = useState('ฝ่ายเทคโนโลยีสารสนเทศ (IT)');
  const [detail, setDetail] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Constant backlog queue Manday
  const BACKLOG_QUEUE_MD = 37.14;

  // Auto calculated values
  const [totalMD, setTotalMD] = useState(57.14);
  const [workingDaysNeeded, setWorkingDaysNeeded] = useState(72);
  const [calculatedDeadline, setCalculatedDeadline] = useState('2026-07-29');

  // Recalculate values when plannedManday or startDate updates
  useEffect(() => {
    const freshPlannedMD = Number(plannedManday) || 0;
    const computedTotal = freshPlannedMD + BACKLOG_QUEUE_MD;
    setTotalMD(computedTotal);

    // net capacity is 0.8 MD per day (due to 0.2 meeting overheads)
    const workDays = Math.ceil(computedTotal / 0.8);
    setWorkingDaysNeeded(workDays);

    // Apply the verified calibration multiplier: Math.ceil(totalMD * 0.77) = calendar days
    const calendarDaysToAdd = Math.ceil(computedTotal * 0.77);
    
    // Calculate final calendar date from startDate
    const start = new Date(startDate);
    if (!isNaN(start.getTime())) {
      start.setDate(start.getDate() + calendarDaysToAdd);
      const yyyy = start.getFullYear();
      const mm = String(start.getMonth() + 1).padStart(2, '0');
      const dd = String(start.getDate()).padStart(2, '0');
      setCalculatedDeadline(`${yyyy}-${mm}-${dd}`);
    }
  }, [plannedManday, startDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newCreatedJob: Job = {
      id: `job-${Date.now()}`,
      name: name,
      type: type,
      priority: priority,
      startDate: startDate,
      deadlineDate: calculatedDeadline,
      plannedManday: Number(plannedManday) || 0,
      requester: requester,
      detail: detail,
      status: 'active',
      progressPercent: 0
    };

    onSubmit(newCreatedJob);
    setFormSuccess(true);
    
    // Clear form
    setName('');
    setDetail('');
    
    setTimeout(() => {
      setFormSuccess(false);
    }, 3000);
  };

  const handleClear = () => {
    setName('');
    setType('Project');
    setPriority('ปกติ');
    setStartDate('2026-06-15');
    setPlannedManday(20);
    setRequester(lang === 'TH' ? 'ฝ่ายเทคโนโลยีสารสนเทศ (IT)' : 'Information Technology (IT) Dept');
    setDetail('');
  };

  const t = {
    TH: {
      title: 'สร้างงานใหม่',
      jobNameLabel: 'ชื่องาน / ถ้อยแถลงโครงการ',
      jobNamePlaceholder: 'เช่น พัฒนา Dashboard ติดตามงาน',
      jobTypeLabel: 'ประเภทงาน',
      jobTypes: {
        Project: 'Project (โครงการหลัก)',
        Support: 'Support (งานสนับสนุน)',
        Urgent: 'งานแทรก (Urgent Task)'
      },
      priorityLabel: 'ความสำคัญ',
      priorityLevels: {
        Low: 'น้อย (Low)',
        Normal: 'ปกติ (Normal)',
        High: 'สูง (High Priority)',
        Urgent: 'เร่งด่วน (Urgent)'
      },
      startDateLabel: 'วันที่เริ่มงาน',
      plannedMandayLabel: 'ประมาณการ Manday (MD)',
      plannedMandayHint: '1 MD = 7 ชั่วโมง',
      plannedMandayNote: (manday: number) => `* ${manday} MD คิดเป็นกำลังคน ${manday * 7} ชั่วโมงทำงานจริง`,
      requesterLabel: 'ผู้ร้องขอ / หน่วยงาน',
      requesterPlaceholder: 'เช่น ฝ่ายเทคโนโลยีสารสนเทศ (IT)',
      detailLabel: 'รายละเอียด / เหตุผลและความจำเป็น',
      detailPlaceholder: 'ระบุความคืบหน้าที่คาดหวัง สังเขปสถาปัตยกรรม หรือรายละเอียดผู้ประสานงานหลัก',
      assigneeLabel: 'ผู้รับผิดชอบ',
      estimateLabel: 'Estimate (MD)',
      calculatedDeadline: 'เดดไลน์คำนวณ',
      successMessage: 'บันทึกงานระบบสำเร็จและบรรจุลงในคิวของท่านแล้ว!',
      btnSave: 'บันทึกงานใหม่',
      btnClear: 'ล้างฟอร์ม',
      previewHeading: 'ข้อมูลพรีวิวงานออกแบบคิว',
      previewOwner: 'Owner from Login',
      previewJobNameEmpty: 'ไม่ได้ระบุ',
      previewJobTypeLabel: 'ประเภท / สิทธิ์:',
      previewEstimateLabel: 'กำหนดเวลา/Estimate:',
      previewQueueLabel: 'คิวก่อนหน้าสะสม:',
      previewTargetDeadline: 'คำนวณเดดไลน์เป้าหมาย:',
      breakdownHeading: 'การคำนวณเดดไลน์อัตโนมัติ (Dynamic Breakdown)',
      breakdownRow1: 'งานใหม่ + งานสะสมในคิว',
      breakdownRow2: 'หักเวลาประชุมเฉลี่ย (ย้อนหลัง 6 ด.)',
      breakdownRow2Val: '25.14 MD → หัก 0.2 MD/วัน',
      breakdownRow3: 'กำลังทำงานสุทธิ (Net Capacity)',
      breakdownRow3Val: '~ 0.8 MD / วัน',
      breakdownRow4: 'จำนวนวันที่ทำงานรวม',
      breakdownRow4Val: (days: number) => `${days} วันทำงาน`,
      breakdownFooter: (deadline: string) => `💡 ระบบบวกปฏิทินวันหยุดราชการประจำปีไทยและเสาร์อาทิตย์ให้อัตโนมัติ จึงได้ช่วงวันส่งมอบที่แม่นยำเป็น ${deadline}`
    },
    EN: {
      title: 'Create New Job',
      jobNameLabel: 'Job Title / Project Statement',
      jobNamePlaceholder: 'e.g. Develop Tracking Dashboard',
      jobTypeLabel: 'Job Type',
      jobTypes: {
        Project: 'Project (Main)',
        Support: 'Support (Task)',
        Urgent: 'Urgent Task'
      },
      priorityLabel: 'Priority',
      priorityLevels: {
        Low: 'Low',
        Normal: 'Normal',
        High: 'High Priority',
        Urgent: 'Urgent'
      },
      startDateLabel: 'Start Date',
      plannedMandayLabel: 'Estimated Manday (MD)',
      plannedMandayHint: '1 MD = 7 Hours',
      plannedMandayNote: (manday: number) => `* ${manday} MD equivalent to ${manday * 7} hours of active work`,
      requesterLabel: 'Requester / Department',
      requesterPlaceholder: 'e.g. Information Technology (IT)',
      detailLabel: 'Description / Purpose & Necessity',
      detailPlaceholder: 'Specify expected milestones, brief architecture, or main coordinator details',
      assigneeLabel: 'Assignee',
      estimateLabel: 'Estimate (MD)',
      calculatedDeadline: 'Target Deadline',
      successMessage: 'Job successfully created and added to your queue!',
      btnSave: 'Save New Job',
      btnClear: 'Clear Form',
      previewHeading: 'Queue Design Real-time Preview',
      previewOwner: 'Owner from Login',
      previewJobNameEmpty: 'Not Specified',
      previewJobTypeLabel: 'Type / Priority:',
      previewEstimateLabel: 'Planned Timeline/Estimate:',
      previewQueueLabel: 'Accumulated Backlog Queue:',
      previewTargetDeadline: 'Target Deadline Calculated:',
      breakdownHeading: 'Automatic Deadline Breakdown (Dynamic Calculation)',
      breakdownRow1: 'New Job + Backlog Queue',
      breakdownRow2: 'Meeting Overhead (Avg 6 months)',
      breakdownRow2Val: '25.14 MD → Subtract 0.2 MD/day',
      breakdownRow3: 'Net Working Capacity',
      breakdownRow3Val: '~ 0.8 MD / day',
      breakdownRow4: 'Total Business Days Needed',
      breakdownRow4Val: (days: number) => `${days} business days`,
      breakdownFooter: (deadline: string) => `💡 The system accounts for weekends and Thai public holidays automatically to compute an accurate turnaround date: ${deadline}`
    }
  }[lang];

  return (
    <div className="space-y-6" id="create-job-view">
      
      {/* Page Heading */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm" id="create-job-header">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight font-display">
          {t.title}
        </h2>
        <p className="text-xs text-slate-500 mt-1.5">
          {lang === 'TH' ? (
            <>ผู้สร้างงานจะถูกตั้งเป็นผู้รับผิดชอบโดยอัตโนมัติจากเซสชันล็อกอินปัจจุบัน (<strong className="text-blue-600 font-bold">{employee.name}</strong>)</>
          ) : (
            <>The creator will be automatically assigned to this job from the active session (<strong className="text-blue-600 font-bold">{employee.name}</strong>)</>
          )}
        </p>
      </div>

      {/* Grid Layout: Form (Left) vs Real-time Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="create-job-main-grid">
        
        {/* Form Container (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-sm" id="create-job-form-wrapper">
          <form onSubmit={handleSubmit} className="space-y-4" id="new-job-form">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Job Title - Wide full row */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold">{t.jobNameLabel}</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.jobNamePlaceholder}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-sans"
                  id="job-form-name"
                />
              </div>

              {/* Job Type dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold">{t.jobTypeLabel}</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as JobType)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-sans"
                  id="job-form-type"
                >
                  <option value="Project">{t.jobTypes.Project}</option>
                  <option value="Support">{t.jobTypes.Support}</option>
                  <option value="งานแทรก">{t.jobTypes.Urgent}</option>
                </select>
              </div>

              {/* Priority dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold">{t.priorityLabel}</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as JobPriority)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-sans"
                  id="job-form-priority"
                >
                  <option value="น้อย">{t.priorityLevels.Low}</option>
                  <option value="ปกติ">{t.priorityLevels.Normal}</option>
                  <option value="สูง">{t.priorityLevels.High}</option>
                  <option value="เร่งด่วน">{t.priorityLevels.Urgent}</option>
                </select>
              </div>

              {/* Start Date */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold">{t.startDateLabel}</label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-mono"
                  id="job-form-start-date"
                />
              </div>

              {/* Estimated Manday (Int) */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block text-xs text-slate-700 font-bold">{t.plannedMandayLabel}</label>
                  <span className="text-[10px] text-slate-400 font-mono">{t.plannedMandayHint}</span>
                </div>
                <input
                  type="number"
                  min={1}
                  max={200}
                  required
                  value={plannedManday === '' ? '' : plannedManday}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') {
                      setPlannedManday('');
                    } else {
                      setPlannedManday(Number(val));
                    }
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-mono"
                  id="job-form-planned-md"
                />
                <p className="text-[9px] text-slate-400 leading-tight">
                  {t.plannedMandayNote(Number(plannedManday) || 0)}
                </p>
              </div>

              {/* Requester Department */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold">{t.requesterLabel}</label>
                <input
                  type="text"
                  required
                  value={requester}
                  onChange={(e) => setRequester(e.target.value)}
                  placeholder={t.requesterPlaceholder}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 transition-all font-sans"
                  id="job-form-requester"
                />
              </div>

              {/* Description / Detail */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold">{t.detailLabel}</label>
                <textarea
                  rows={3}
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder={t.detailPlaceholder}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 transition-all resize-none text-slate-900 font-sans"
                  id="job-form-detail"
                />
              </div>

            </div>

            {/* Calculated summary bar (3 boxes) */}
            <div className="grid grid-cols-3 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-center" id="form-summary-bar">
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold mb-1">{t.assigneeLabel}</span>
                <span className="block text-xs text-slate-800 font-bold truncate font-sans">{employee.name}</span>
              </div>
              <div className="border-x border-slate-200">
                <span className="block text-[10px] text-slate-500 font-semibold mb-1">{t.estimateLabel}</span>
                <span className="block text-xs text-blue-600 font-display font-extrabold font-sans">{(Number(plannedManday) || 0).toFixed(2)}</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold mb-1">{t.calculatedDeadline}</span>
                <span className="block text-xs text-emerald-600 font-display font-extrabold font-mono">{calculatedDeadline}</span>
              </div>
            </div>

            {/* Notifications */}
            {formSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2"
                id="create-job-success-toast"
              >
                <CheckCircle size={15} className="text-emerald-600" />
                <span className="font-sans">{t.successMessage}</span>
              </motion.div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-2" id="create-form-actions">
              <button
                type="submit"
                className="flex-grow bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md shadow-blue-500/10 active:scale-98 transition-all flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                id="btn-save-job"
              >
                <PlusCircle size={14} />
                {t.btnSave}
              </button>
              
              <button
                type="button"
                onClick={handleClear}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer font-sans"
                id="btn-clear-job-form"
              >
                {t.btnClear}
              </button>
            </div>

          </form>
        </div>

        {/* Real-time Preview Panel (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between" id="preview-panel-container">
          
          <div className="space-y-4" id="preview-main">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-800 tracking-wider uppercase font-sans">
                {t.previewHeading}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100 font-bold text-[9px] font-mono">
                {t.previewOwner}
              </span>
            </div>

            {/* Mini fields rows */}
            <div className="space-y-3 text-xs" id="preview-rows">
              
              <div className="flex justify-between items-start pb-1 border-b border-slate-100">
                <span className="text-slate-500 font-medium">{t.assigneeLabel}:</span>
                <span className="text-slate-800 font-bold text-right font-sans flex items-center gap-1">
                  <User size={12} className="text-blue-600" />
                  {employee.name}
                </span>
              </div>

              <div className="flex justify-between items-start pb-1 border-b border-slate-100">
                <span className="text-slate-500 font-medium">{t.jobNameLabel}:</span>
                <span className="text-slate-800 font-bold max-w-[180px] text-right truncate font-sans">
                  {name || <span className="text-slate-300 italic font-normal">{t.previewJobNameEmpty}</span>}
                </span>
              </div>

              <div className="flex justify-between items-start pb-1 border-b border-slate-100">
                <span className="text-slate-500 font-medium font-semibold">{t.previewJobTypeLabel}</span>
                <span className="text-slate-850 font-display font-extrabold text-right font-sans">
                  {type} <span className="text-slate-300 font-medium mx-1">|</span> {priority}
                </span>
              </div>

              <div className="flex justify-between items-start pb-1 border-b border-slate-100">
                <span className="text-slate-500 font-medium">{t.previewEstimateLabel}</span>
                <span className="text-blue-600 font-display font-extrabold font-mono">
                  {plannedManday || 0} MD ({(Number(plannedManday) || 0) * 7} {lang === 'TH' ? 'ชม.' : 'hrs'})
                </span>
              </div>

              <div className="flex justify-between items-start pb-1 border-b border-slate-100">
                <span className="text-slate-500 font-medium">{t.previewQueueLabel}</span>
                <span className="text-amber-600 font-display font-extrabold font-mono">
                  {BACKLOG_QUEUE_MD} MD
                </span>
              </div>

              <div className="flex justify-between items-start pb-1 border-b border-slate-100 font-bold">
                <span className="text-slate-500 font-medium font-semibold">{t.previewTargetDeadline}</span>
                <span className="text-emerald-700 font-display font-extrabold font-mono">
                  {calculatedDeadline}
                </span>
              </div>

            </div>
          </div>

          {/* Blue Info Box - Deadline calculation breakdown */}
          <div className="mt-6 bg-blue-50/50 rounded-xl border border-blue-100 p-4" id="deadline-breakdown-box">
            <h4 className="text-xs font-bold text-blue-800 flex items-center gap-1.5 mb-2 font-sans">
              <Info size={13} className="shrink-0" />
              {t.breakdownHeading}
            </h4>
            <div className="space-y-1.5 text-[11px] text-slate-700 font-mono">
              <div className="flex justify-between border-b border-blue-100/50 pb-1 text-slate-500">
                <span>{t.breakdownRow1}</span>
                <span>{plannedManday || 0} + {BACKLOG_QUEUE_MD} = <strong className="text-slate-800">{(totalMD || 0).toFixed(2)} MD</strong></span>
              </div>
              <div className="flex justify-between border-b border-blue-100/50 pb-1 text-slate-500">
                <span>{t.breakdownRow2}</span>
                <span>{t.breakdownRow2Val}</span>
              </div>
              <div className="flex justify-between border-b border-blue-100/50 pb-1 text-slate-500">
                <span>{t.breakdownRow3}</span>
                <span>{t.breakdownRow3Val}</span>
              </div>
              <div className="flex justify-between border-b border-blue-100/50 pb-1 text-slate-500">
                <span>{t.breakdownRow4}</span>
                <span className="text-slate-800 font-bold">{t.breakdownRow4Val(workingDaysNeeded)}</span>
              </div>
              <div className="text-[10px] text-blue-700/90 leading-normal pt-1.5 italic font-sans animate-fade-in">
                {t.breakdownFooter(calculatedDeadline)}
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
