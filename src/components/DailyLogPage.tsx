import React, { useState, useEffect } from 'react';
import { Job, TimeLog, TimeType, ImpactType } from '../types';
import { Calendar, Clock, Clipboard, AlertCircle, RefreshCw, Layers, Sparkles, Check, Trash2, ShieldAlert, Pencil, Lock, X } from 'lucide-react';
import { motion } from 'motion/react';

interface DailyLogPageProps {
  jobs: Job[];
  timeLogs: TimeLog[];
  onAddLog: (newLog: TimeLog) => void;
  onDeleteLog: (logId: string) => void;
  onUpdateLog?: (updatedLog: TimeLog) => void;
  lang?: 'TH' | 'EN';
}

export default function DailyLogPage({ jobs, timeLogs, onAddLog, onDeleteLog, onUpdateLog, lang = 'TH' }: DailyLogPageProps) {
  // Form states
  const [date, setDate] = useState('2026-06-15');
  const [jobId, setJobId] = useState('');
  const [startTime, setStartTime] = useState('08:30');
  const [hoursWorked, setHoursWorked] = useState<number | ''>(1);
  const [timeType, setTimeType] = useState<TimeType>('งานหลัก');
  const [impactOnPlan, setImpactOnPlan] = useState<ImpactType>('ไม่มีผล');
  const [detail, setDetail] = useState('');
  
  // State for editing an existing log in a popup modal
  const [editingLog, setEditingLog] = useState<TimeLog | null>(null);

  // State for deleting confirmation
  const [deletingLogId, setDeletingLogId] = useState<string | null>(null);
  
  // Notice toasts
  const [logSuccess, setLogSuccess] = useState(false);

  // Set default jobId to the first available job on mount or when jobs change
  useEffect(() => {
    if (jobs.length > 0 && !jobId) {
      setJobId(jobs[0].id);
    }
  }, [jobs, jobId]);

  // Automatically lock and set the timeType based on selected job's type
  useEffect(() => {
    if (jobId) {
      const selectedJob = jobs.find(j => j.id === jobId);
      if (selectedJob) {
        if (selectedJob.type === 'Project') {
          setTimeType('งานหลัก');
        } else if (selectedJob.type === 'Support') {
          setTimeType('Support');
        } else if (selectedJob.type === 'งานแทรก') {
          setTimeType('งานแทรก');
        }
      }
    }
  }, [jobId, jobs]);

  // Derived auto-calculations
  const [endTime, setEndTime] = useState('09:30');
  const [mandayEquivalent, setMandayEquivalent] = useState(0.14);
  const [hoursRemainingToday, setHoursRemainingToday] = useState(2.5);

  // Total logged hours today (excluding the currently editing form hours)
  const logsToday = timeLogs
    .filter(log => log.date === date)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));
  const totalLoggedToday = logsToday.reduce((sum, log) => sum + log.hoursWorked, 0);

  // Dynamic reactions
  useEffect(() => {
    // 1. End Time Calculation
    if (startTime) {
      const [hStr, mStr] = startTime.split(':');
      const startMins = parseInt(hStr || '0') * 60 + parseInt(mStr || '0');
      const endMins = startMins + Math.round((Number(hoursWorked) || 0) * 60);
      
      const endH = Math.floor(endMins / 60) % 24;
      const endM = endMins % 60;
      
      const pad = (n: number) => n.toString().padStart(2, '0');
      setEndTime(`${pad(endH)}:${pad(endM)}`);
    }

    // 2. Manday Equivalent: 1 MD = 7 Hours
    const freshHours = Number(hoursWorked) || 0;
    setMandayEquivalent(freshHours / 7);

    // 3. Remaining Hours Today: Target 7 Hours total limit
    // Includes this currently editing hours as we form the log
    const remaining = Math.max(0, 7 - (totalLoggedToday + freshHours));
    setHoursRemainingToday(remaining);

  }, [startTime, hoursWorked, date, timeLogs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobId) return;

    const selectedJob = jobs.find(j => j.id === jobId);
    if (!selectedJob) return;

    const newLog: TimeLog = {
      id: `log-${Date.now()}`,
      date: date,
      jobId: jobId,
      jobName: selectedJob.name,
      startTime: startTime,
      hoursWorked: Number(hoursWorked) || 0,
      timeType: timeType,
      impactOnPlan: impactOnPlan,
      detail: detail.trim() || `ปฏิบัติงานตามแผนสัดส่วนในโครงการ ${selectedJob.name}`,
      mandayEquivalent: (Number(hoursWorked) || 0) / 7
    };

    onAddLog(newLog);
    setLogSuccess(true);
    setDetail('');

    // Shift start time forward based on duration for easier continuous entries
    const [hStr, mStr] = startTime.split(':');
    const startMins = parseInt(hStr || '0') * 60 + parseInt(mStr || '0');
    const nextMins = startMins + Math.round((Number(hoursWorked) || 0) * 60);
    const nextH = Math.floor(nextMins / 60) % 24;
    const nextM = nextMins % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');
    setStartTime(`${pad(nextH)}:${pad(nextM)}`);

    setTimeout(() => {
      setLogSuccess(false);
    }, 2000);
  };

  const handleClear = () => {
    setStartTime('08:30');
    setHoursWorked(1);
    setTimeType('งานหลัก');
    setImpactOnPlan('ไม่มีผล');
    setDetail('');
  };

  const t = {
    TH: {
      formHeader: 'กรอกฟอร์มระบุชั่วโมงทำงาน',
      workingDate: 'วันที่ทำงาน',
      jobLabel: 'งาน / โครงการที่ทำ',
      jobPlaceholder: '--- เลือกงานในความรับผิดชอบ ---',
      startTime: 'เวลาเริ่มทำงาน',
      workedHours: 'ใช้เวลาปฏิบัติงาน (ชั่วโมง)',
      timeType: 'ประเภทเวลา (ล็อกอัตโนมัติ)',
      timeTypeNote: 'ระบบจัดสรรประเภทงานตามรูปแบบของภาระงานที่ระบุ',
      timeTypes: {
        'งานหลัก': 'งานหลัก (Core Task)',
        'งานแทรก': 'งานแทรก (Urgent Task)',
        'ประชุม': 'ประชุม (Meeting)',
        'Support': 'Support (หน้างาน)',
        'รอข้อมูล': 'รอข้อมูล (Idle Block)',
        'แก้งาน/Rework': 'แก้งาน/Rework (Bug / Refining)',
      },
      impactLabel: 'มีผลต่อแผนงานเดดไลน์หรือไม่',
      impactOptions: {
        noEffect: 'ไม่มีผลกระทบต่อแผนส่งมอบ',
        hasEffect: 'มีผลกระทบ (อาจต้องขอเลื่อนเดดไลน์ / เพิ่ม Manday)'
      },
      detailLabel: 'รายละเอียดสิ่งที่ทำ / ผลลัพธ์ที่ได้',
      detailPlaceholder: 'เช่น ตรวจสอบดัชนีฐานข้อมูลและเชื่อมโยง UI Router สำหรับแอนิเมชั่นสลับแท็บ',
      endTime: 'เวลาสิ้นสุด',
      endTimeSuffix: 'น.',
      mandayEquivalent: 'คิดเป็นสาระ (MD)',
      remainingHours: 'พื้นที่พิกัดเหลือกรอบ',
      logSuccess: 'บันทึกชั่วโมงเสร็จสมบูรณ์ และจัดสรรข้อมูลลงตารางเวลาแล้ว',
      btnSave: 'บันทึกเวลางาน',
      btnClear: 'ล้างฟอร์ม',
      noActivities: 'ไม่มีกิจกรรมบันทึกเวลางานสำหรับวันที่ระบุในปฏิทิน',
      deleteConfirmTitle: 'ยืนยันการลบบันทึกเวลา',
      deleteConfirmText: 'แน่ใจหรือไม่ว่าต้องการลบข้อมูลพิกัดเวลานี้?',
      btnCancel: 'ยกเลิก',
      btnConfirmDelete: 'ยืนยันการลบ',
      editModalTitle: 'แก้ไขพิกัดเวลาทำงาน',
      btnSaveEdit: 'บันทึกการแก้ไข',
      infoTitle: 'งาน:',
      infoDate: 'วันที่:',
      infoTime: 'เวลา/ชั่วโมง:',
      infoHoursUnit: 'ชม.'
    },
    EN: {
      formHeader: 'Work Hours Log Form',
      workingDate: 'Date Worked',
      jobLabel: 'Job / Project Completed',
      jobPlaceholder: '--- Select an assigned job ---',
      startTime: 'Start Time',
      workedHours: 'Hours Worked',
      timeType: 'Time Category (Auto-Locked)',
      timeTypeNote: 'System allocates the category based on the selected task structure',
      timeTypes: {
        'งานหลัก': 'Main Task (Core Task)',
        'งานแทรก': 'Urgent Task',
        'ประชุม': 'Meeting',
        'Support': 'Support Task',
        'รอข้อมูล': 'Waiting for Info / Blocked',
        'แก้งาน/Rework': 'Bug Fixing/Rework',
      },
      impactLabel: 'Impact on target deadline?',
      impactOptions: {
        noEffect: 'No impact on the target plan',
        hasEffect: 'Impacts plan (may need deadline extension / extra MD)'
      },
      detailLabel: 'Task Details / Outcome Achieved',
      detailPlaceholder: 'e.g., analyzed database indexes and linked navigation routers',
      endTime: 'End Time',
      endTimeSuffix: '',
      mandayEquivalent: 'Manday Equiv (MD)',
      remainingHours: 'Remaining Hourly Buffer',
      logSuccess: 'Hours logged successfully and allocated to the timeline!',
      btnSave: 'Log Work Hours',
      btnClear: 'Clear Form',
      noActivities: 'No recorded activities found for this date.',
      deleteConfirmTitle: 'Confirm Delete Work Log',
      deleteConfirmText: 'Are you sure you want to delete this recorded log entry?',
      btnCancel: 'Cancel',
      btnConfirmDelete: 'Confirm Delete',
      editModalTitle: 'Edit Work Log Entry',
      btnSaveEdit: 'Save Changes',
      infoTitle: 'Job:',
      infoDate: 'Date:',
      infoTime: 'Time/Hours:',
      infoHoursUnit: 'hrs'
    }
  }[lang];

  // Log table/cards rendering helper
  const getTimeBlockString = (sTime: string, duration: number) => {
    const [hStr, mStr] = sTime.split(':');
    const startMins = parseInt(hStr) * 60 + parseInt(mStr);
    const endMins = startMins + Math.round(duration * 60);
    const endH = Math.floor(endMins / 60) % 24;
    const endM = endMins % 60;
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${sTime}–${pad(endH)}:${pad(endM)}`;
  };

  return (
    <div className="space-y-6" id="daily-log-view">
      
      {/* Heading area */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm" id="daily-log-header">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight font-display">
          {lang === 'TH' ? 'บันทึกประจำวัน' : 'Daily Work Log'}
        </h2>
        <p className="text-xs text-slate-500 mt-1.5">
          {lang === 'TH' ? (
            'ลงบันทึกชั่วโมงการทำงานด้วยเวลาเริ่มและจำนวนชั่วโมง ระบบจะคำนวณเวลารายวันและอัตรา Manday ตามเกณฑ์ HR ให้อัตโนมัติ'
          ) : (
            'Log actual hours worked by specifying start times and durations. The system calculates daily time allocation and Manday equivalence automatically.'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="daily-log-grids">
        
        {/* Left: Time Entry Form (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 md:p-6 shadow-sm" id="time-entry-form-container">
          <form onSubmit={handleSubmit} className="space-y-4" id="time-log-form">
            <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 flex items-center gap-1.5 font-sans">
              <Clipboard size={14} className="text-blue-600" />
              {t.formHeader}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Working Date */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold font-sans">{t.workingDate}</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 font-mono"
                  id="log-form-date"
                />
              </div>

              {/* Job Selection Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold font-sans">{t.jobLabel}</label>
                <select
                  value={jobId}
                  required
                  onChange={(e) => setJobId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 font-sans"
                  id="log-form-job"
                >
                  <option value="" disabled>{t.jobPlaceholder}</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={job.id}>
                      [{job.type}] {job.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Start Time Picker */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold font-sans">{t.startTime}</label>
                <input
                  type="time"
                  required
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 font-mono"
                  id="log-form-start-time"
                />
              </div>

              {/* Worked Hours input */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold font-sans">{t.workedHours}</label>
                <input
                  type="number"
                  required
                  min={0.25}
                  max={24}
                  step={0.25}
                  value={hoursWorked === '' ? '' : hoursWorked}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '') {
                      setHoursWorked('');
                    } else {
                      setHoursWorked(Number(val));
                    }
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 font-mono"
                  id="log-form-hours"
                />
              </div>

              {/* Time Type Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-705 font-bold flex items-center gap-1 font-sans">
                  <Lock size={12} className="text-amber-600 shrink-0" />
                  <span>{t.timeType}</span>
                </label>
                <select
                  value={timeType}
                  disabled
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-3 text-xs text-slate-500 font-bold cursor-not-allowed select-none transition-all font-sans"
                  id="log-form-type"
                >
                  <option value="งานหลัก">{t.timeTypes['งานหลัก']}</option>
                  <option value="งานแทรก">{t.timeTypes['งานแทรก']}</option>
                  <option value="ประชุม">{t.timeTypes['ประชุม']}</option>
                  <option value="Support">{t.timeTypes['Support']}</option>
                  <option value="รอข้อมูล">{t.timeTypes['รอข้อมูล']}</option>
                  <option value="แก้งาน/Rework">{t.timeTypes['แก้งาน/Rework']}</option>
                </select>
                <p className="text-[10px] text-slate-400 font-sans">
                  {t.timeTypeNote}
                </p>
              </div>

              {/* Impact on Plan Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold font-sans">{t.impactLabel}</label>
                <select
                  value={impactOnPlan}
                  onChange={(e) => setImpactOnPlan(e.target.value as ImpactType)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 font-sans"
                  id="log-form-impact"
                >
                  <option value="ไม่มีผล">{t.impactOptions.noEffect}</option>
                  <option value="มีผล อาจต้องขยายเวลา/MD">{t.impactOptions.hasEffect}</option>
                </select>
              </div>

              {/* Detail Textarea - Wide full row */}
              <div className="md:col-span-2 space-y-1.5">
                <label className="block text-xs text-slate-700 font-bold font-sans">{t.detailLabel}</label>
                <textarea
                  rows={2}
                  value={detail}
                  onChange={(e) => setDetail(e.target.value)}
                  placeholder={t.detailPlaceholder}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 resize-none font-sans"
                  id="log-form-detail"
                />
              </div>

            </div>

            {/* Auto Calculated Summary Boxes (3 boxes) */}
            <div className="grid grid-cols-3 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-center font-sans" id="log-stat-summary">
              <div>
                <span className="block text-[10px] text-slate-500 font-semibold mb-1">{t.endTime}</span>
                <span className="block text-xs text-slate-800 font-display font-extrabold">{endTime} {t.endTimeSuffix}</span>
              </div>
              <div className="border-x border-slate-200">
                <span className="block text-[10px] text-slate-500 font-semibold mb-1">{t.mandayEquivalent}</span>
                <span className="block text-xs text-blue-600 font-display font-extrabold">
                  {mandayEquivalent.toFixed(2)} MD
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400 font-semibold mb-1">{t.remainingHours}</span>
                <span className={`block text-xs font-display font-extrabold ${
                  hoursRemainingToday <= 1 ? 'text-rose-600' : 'text-emerald-600'
                }`}>
                  {hoursRemainingToday.toFixed(2)} hr
                </span>
              </div>
            </div>

            {logSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-teal-50 border border-teal-200 rounded-xl text-xs text-teal-850 flex items-center gap-1.5 font-sans"
                id="log-success-box"
              >
                <Check size={14} className="text-teal-600 shrink-0" />
                <span>{t.logSuccess}</span>
              </motion.div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-2 font-sans" id="log-form-actions">
              <button
                type="submit"
                className="flex-grow bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-md active:scale-98 transition-all flex items-center justify-center gap-1 cursor-pointer"
                id="btn-save-log"
              >
                <Clock size={13} />
                {t.btnSave}
              </button>
              
              <button
                type="button"
                onClick={handleClear}
                className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer"
                id="btn-clear-log"
              >
                {t.btnClear}
              </button>
            </div>

          </form>
        </div>

        {/* Right: Today's Log Panel with Interactive Triggers (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between" id="daily-log-right-list">
          
          <div className="space-y-4" id="daily-log-right-rows">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 border-slate-100">
              <div className="flex items-center gap-1.5 font-sans">
                <Calendar size={14} className="text-blue-600" />
                <h3 className="text-xs font-bold text-slate-800 tracking-wider uppercase">
                  {lang === 'TH' ? 'บันทึกประจำวัน' : 'Daily Work Log'}
                </h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 text-[10px] font-bold font-mono">
                {totalLoggedToday.toFixed(1)} hr / {(totalLoggedToday / 7).toFixed(2)} MD
              </span>
            </div>

            {/* Interactive logs renderer */}
            <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1" id="log-items-scroll-pane font-sans">
              {logsToday.length === 0 ? (
                <div className="text-center py-20 text-slate-400 text-xs italic bg-slate-50/50 rounded-xl border border-slate-200 p-4">
                  {t.noActivities}
                </div>
              ) : (
                logsToday.map((log) => {
                  const typeColors = {
                    'งานหลัก': 'bg-emerald-50 text-emerald-700 border-emerald-100',
                    'งานแทรก': 'bg-amber-50 text-amber-700 border-amber-100',
                    'ประชุม': 'bg-blue-50 text-blue-700 border-blue-100',
                    'Support': 'bg-purple-50 text-purple-700 border-purple-100',
                    'รอข้อมูล': 'bg-slate-50 text-slate-600 border-slate-200',
                    'แก้งาน/Rework': 'bg-red-50 text-red-700 border-red-100'
                  }[log.timeType] || 'bg-slate-50 text-slate-600';

                  return (
                    <div 
                      key={log.id} 
                      className="p-3 bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 transition-all flex justify-between items-start gap-2.5 text-xs relative group font-sans"
                      id={`log-item-${log.id}`}
                    >
                      <div className="space-y-1.5 flex-grow min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-mono text-[10px] font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                            {getTimeBlockString(log.startTime, log.hoursWorked)}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-semibold border ${typeColors}`}>
                            {t.timeTypes[log.timeType] || log.timeType}
                          </span>
                        </div>
                        
                        <h4 className="font-bold text-slate-900 mt-1 break-words line-clamp-2 pr-2 leading-snug">
                          {log.jobName}
                        </h4>
                        
                        <p className="text-[10px] text-slate-500 leading-normal italic line-clamp-2 pr-4 break-words">
                          {log.detail}
                        </p>

                        <div className="flex items-center gap-2 pt-1 text-[9px] text-slate-400">
                          {log.impactOnPlan === 'มีผล อาจต้องขยายเวลา/MD' ? (
                            <span className="text-amber-600 flex items-center gap-0.5 font-sans">
                              <ShieldAlert size={10} />
                              {lang === 'TH' ? 'มีผลต่อแผน' : 'Impacts plan'}
                            </span>
                          ) : (
                            <span className="text-slate-400 font-sans">
                              {lang === 'TH' ? 'ไม่มีผลต่อแผน' : 'No plan impact'}
                            </span>
                          )}
                          <span>•</span>
                          <span>{log.mandayEquivalent.toFixed(2)} MD</span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 shrink-0 self-start pt-0.5">
                        <button
                          onClick={() => setEditingLog(log)}
                          type="button"
                          className="text-slate-400 hover:text-blue-600 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                          title={lang === 'TH' ? 'แก้ไขข้อมูลพิกัดเวลา' : 'Edit actual log entry'}
                          id={`btn-edit-log-${log.id}`}
                        >
                          <Pencil size={12} />
                        </button>
                        
                        <button
                          onClick={() => setDeletingLogId(log.id)}
                          type="button"
                          className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-slate-100 shrink-0 transition-colors cursor-pointer"
                          title={lang === 'TH' ? 'ลบข้อมูลพิกัดเวลา' : 'Delete log entry'}
                          id={`btn-delete-log-${log.id}`}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>

                    </div>
                  );
                })
              )}
            </div>

          </div>

          {/* Prompt banner warning */}
          <div className="mt-4 p-3 bg-blue-50/50 rounded-xl border border-blue-100 text-[10px] text-blue-800 leading-normal flex items-start gap-1.5 font-sans">
            <AlertCircle size={12} className="text-blue-500 shrink-0 mt-0.5" />
            <span>
              {lang === 'TH' 
                ? 'การเปลี่ยนแปลงหรือเพิ่มรายการบันทึกเวลาที่นี่ จะสะท้อนต่อสถิติใน **Dashboard** และค่าเวลา **ใช้/แผน** ของแต่ละงานโดยทันทีแบบ Real-time' 
                : 'Any changes or additions to the work logs here will immediately reflect on the **Dashboard** statistics and **Actual/Planned** usage ratio in real-time.'}
            </span>
          </div>

        </div>

      </div>

      {/* Delete Confirmation Modal */}
      {deletingLogId && (() => {
        const logToDelete = timeLogs.find(l => l.id === deletingLogId);
        if (!logToDelete) return null;
        return (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[150] p-4 font-sans" id="delete-log-modal-backdrop">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-sm overflow-hidden flex flex-col"
              id="delete-log-modal-card"
            >
              <div className="p-5 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mx-auto">
                  <Trash2 size={22} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-800 font-display">{t.deleteConfirmTitle}</h3>
                  <div className="text-xs text-slate-500 space-y-1.5 leading-relaxed text-left bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <div><span className="font-bold text-slate-700">{t.infoTitle}</span> {logToDelete.jobName}</div>
                    <div><span className="font-bold text-slate-700">{t.infoDate}</span> {logToDelete.date}</div>
                    <div><span className="font-bold text-slate-700">{t.infoTime}</span> {logToDelete.startTime} ({logToDelete.hoursWorked} {t.infoHoursUnit})</div>
                  </div>
                  <p className="text-[10px] text-slate-400 pt-2">{t.deleteConfirmText}</p>
                </div>
              </div>
              
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setDeletingLogId(null)}
                  className="px-4 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl font-bold text-xs cursor-pointer transition-all"
                >
                  {t.btnCancel}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteLog(logToDelete.id);
                    if (editingLog?.id === logToDelete.id) {
                      setEditingLog(null);
                    }
                    setDeletingLogId(null);
                  }}
                  className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-md shadow-rose-500/10 hover:shadow-rose-500/20 active:scale-98 transition-all cursor-pointer"
                >
                  {t.btnConfirmDelete}
                </button>
              </div>
            </motion.div>
          </div>
        );
      })()}

      {/* Edit Work Log Modal */}
      {editingLog && (
        <EditLogModal
          log={editingLog}
          jobs={jobs}
          lang={lang}
          onClose={() => setEditingLog(null)}
          onSave={(updatedLog) => {
            if (onUpdateLog) {
              onUpdateLog(updatedLog);
            }
            setEditingLog(null);
          }}
        />
      )}

    </div>
  );
}

// Dedicated popup modal for editing an existing work log
interface EditLogModalProps {
  log: TimeLog;
  jobs: Job[];
  lang?: 'TH' | 'EN';
  onClose: () => void;
  onSave: (updatedLog: TimeLog) => void;
}

function EditLogModal({ log, jobs, lang = 'TH', onClose, onSave }: EditLogModalProps) {
  const [date, setDate] = useState(log.date);
  const [jobId, setJobId] = useState(log.jobId);
  const [startTime, setStartTime] = useState(log.startTime);
  const [hoursWorked, setHoursWorked] = useState<number | ''>(log.hoursWorked);
  const [timeType, setTimeType] = useState<TimeType>(log.timeType);
  const [impactOnPlan, setImpactOnPlan] = useState<ImpactType>(log.impactOnPlan);
  const [detail, setDetail] = useState(log.detail);
  const [endTime, setEndTime] = useState('');

  const t = {
    TH: {
      modalHeader: 'แก้ไขพิกัดเวลาทำงาน',
      workingDate: 'วันที่ทำงาน',
      jobLabel: 'งาน / โครงการที่ทำ',
      startTime: 'เวลาเริ่มทำงาน',
      workedHours: 'ใช้เวลาปฏิบัติงาน (ชั่วโมง)',
      timeType: 'ประเภทเวลา (ล็อกอัตโนมัติ)',
      timeTypes: {
        'งานหลัก': 'งานหลัก (Core Task)',
        'งานแทรก': 'งานแทรก (Urgent Task)',
        'ประชุม': 'ประชุม (Meeting)',
        'Support': 'Support (หน้างาน)',
        'รอข้อมูล': 'รอข้อมูล (Idle Block)',
        'แก้งาน/Rework': 'แก้งาน/Rework (Bug / Refining)',
      },
      impactLabel: 'มีผลต่อแผนงานเดดไลน์หรือไม่',
      impactOptions: {
        noEffect: 'ไม่มีผลกระทบต่อแผนส่งมอบ',
        hasEffect: 'มีผลกระทบ (อาจต้องขอเลื่อนเดดไลน์ / เพิ่ม Manday)'
      },
      detailLabel: 'รายละเอียดสิ่งที่ทำ / ผลลัพธ์ที่ได้',
      detailPlaceholder: 'เช่น แก้ไข API Endpoint หรือปรับปรุง UI',
      endTime: 'เวลาสิ้นสุด',
      endTimeSuffix: 'น.',
      mandayEquivalent: 'คิดเป็นสาระ (MD)',
      btnCancel: 'ยกเลิก',
      btnSaveEdit: 'บันทึกการแก้ไข'
    },
    EN: {
      modalHeader: 'Edit Work Log Entry',
      workingDate: 'Date Worked',
      jobLabel: 'Job / Project Completed',
      startTime: 'Start Time',
      workedHours: 'Hours Worked',
      timeType: 'Time Category (Auto-Locked)',
      timeTypes: {
        'งานหลัก': 'Main Task (Core Task)',
        'งานแทรก': 'Urgent Task',
        'ประชุม': 'Meeting',
        'Support': 'Support Task',
        'รอข้อมูล': 'Waiting for Info / Blocked',
        'แก้งาน/Rework': 'Bug Fixing/Rework',
      },
      impactLabel: 'Impact on target deadline?',
      impactOptions: {
        noEffect: 'No impact on the target plan',
        hasEffect: 'Impacts plan (may need deadline extension / extra MD)'
      },
      detailLabel: 'Task Details / Outcome Achieved',
      detailPlaceholder: 'e.g., revised API endpoints or enhanced UI components',
      endTime: 'End Time',
      endTimeSuffix: '',
      mandayEquivalent: 'Manday Equiv (MD)',
      btnCancel: 'Cancel',
      btnSaveEdit: 'Save Changes'
    }
  }[lang];

  // Lock and set the timeType automatically based on job types in parity with the main form
  useEffect(() => {
    if (jobId) {
      const selectedJob = jobs.find(j => j.id === jobId);
      if (selectedJob) {
        if (selectedJob.type === 'Project') {
          setTimeType('งานหลัก');
        } else if (selectedJob.type === 'Support') {
          setTimeType('Support');
        } else if (selectedJob.type === 'งานแทรก') {
          setTimeType('งานแทรก');
        }
      }
    }
  }, [jobId, jobs]);

  // Handle auto-calculating endTime
  useEffect(() => {
    if (startTime) {
      const [hStr, mStr] = startTime.split(':');
      const startMins = parseInt(hStr || '0') * 60 + parseInt(mStr || '0');
      const endMins = startMins + Math.round((Number(hoursWorked) || 0) * 60);
      const endH = Math.floor(endMins / 60) % 24;
      const endM = endMins % 60;
      const pad = (n: number) => n.toString().padStart(2, '0');
      setEndTime(`${pad(endH)}:${pad(endM)}`);
    }
  }, [startTime, hoursWorked]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobId) return;

    const selectedJob = jobs.find(j => j.id === jobId);
    if (!selectedJob) return;

    onSave({
      id: log.id,
      date: date,
      jobId: jobId,
      jobName: selectedJob.name,
      startTime: startTime,
      hoursWorked: Number(hoursWorked) || 1,
      timeType: timeType,
      impactOnPlan: impactOnPlan,
      detail: detail.trim() || `ปฏิบัติงานตามแผนสัดส่วนในโครงการ ${selectedJob.name}`,
      mandayEquivalent: (Number(hoursWorked) || 1) / 7
    });
  };

  const mandayEquivalent = (Number(hoursWorked) || 0) / 7;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[150] p-4 font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <Pencil className="text-blue-600" size={16} />
            <span className="text-sm font-bold text-slate-800 font-display">{t.modalHeader}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Working Date */}
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-700 font-bold">{t.workingDate}</label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 font-mono"
              />
            </div>

            {/* Job Selection Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-700 font-bold">{t.jobLabel}</label>
              <select
                value={jobId}
                required
                onChange={(e) => setJobId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500"
              >
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    [{job.type}] {job.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Start Time Picker */}
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-700 font-bold">{t.startTime}</label>
              <input
                type="time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 font-mono"
              />
            </div>

            {/* Worked Hours input */}
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-700 font-bold">{t.workedHours}</label>
              <input
                type="number"
                required
                min={0.25}
                max={24}
                step={0.25}
                value={hoursWorked === '' ? '' : hoursWorked}
                onChange={(e) => {
                  const val = e.target.value;
                  if (val === '') {
                    setHoursWorked('');
                  } else {
                    setHoursWorked(Number(val));
                  }
                }}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 font-mono"
              />
            </div>

            {/* Time Type Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-705 font-bold flex items-center gap-1">
                <Lock size={12} className="text-amber-600 shrink-0" />
                <span>{t.timeType}</span>
              </label>
              <select
                value={timeType}
                disabled
                className="w-full bg-slate-100 border border-slate-200 rounded-xl py-2.5 px-3 text-xs text-slate-500 font-bold cursor-not-allowed select-none transition-all"
              >
                <option value="งานหลัก">{t.timeTypes['งานหลัก']}</option>
                <option value="งานแทรก">{t.timeTypes['งานแทรก']}</option>
                <option value="ประชุม">{t.timeTypes['ประชุม']}</option>
                <option value="Support">{t.timeTypes['Support']}</option>
                <option value="รอข้อมูล">{t.timeTypes['รอข้อมูล']}</option>
                <option value="แก้งาน/Rework">{t.timeTypes['แก้งาน/Rework']}</option>
              </select>
            </div>

            {/* Impact on Plan Dropdown */}
            <div className="space-y-1.5">
              <label className="block text-xs text-slate-700 font-bold">{t.impactLabel}</label>
              <select
                value={impactOnPlan}
                onChange={(e) => setImpactOnPlan(e.target.value as ImpactType)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500"
              >
                <option value="ไม่มีผล">{t.impactOptions.noEffect}</option>
                <option value="มีผล อาจต้องขยายเวลา/MD">{t.impactOptions.hasEffect}</option>
              </select>
            </div>

            {/* Detail Textarea - Wide full row */}
            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-xs text-slate-700 font-bold">{t.detailLabel}</label>
              <textarea
                rows={2}
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder={t.detailPlaceholder}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 resize-none font-sans"
              />
            </div>

          </div>

          {/* Auto Calculated Summary Boxes */}
          <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-center">
            <div>
              <span className="block text-[10px] text-slate-500 font-semibold mb-1">{t.endTime}</span>
              <span className="block text-xs text-slate-800 font-display font-extrabold">{endTime} {t.endTimeSuffix}</span>
            </div>
            <div className="border-l border-slate-200">
              <span className="block text-[10px] text-slate-500 font-semibold mb-1">{t.mandayEquivalent}</span>
              <span className="block text-xs text-blue-600 font-display font-extrabold font-mono">
                {mandayEquivalent.toFixed(2)} MD
              </span>
            </div>
          </div>

          {/* Actions Footer */}
          <div className="flex gap-3 pt-2 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold py-2 px-4 rounded-xl transition-all cursor-pointer"
            >
              {t.btnCancel}
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-5 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1"
            >
              <Check size={13} />
              {t.btnSaveEdit}
            </button>
          </div>

        </form>
      </motion.div>
    </div>
  );
}
