import React from 'react';
import { Job, TimeLog, Employee, JobPriority, JobStatus } from '../types';
import { 
  Briefcase, 
  Clock, 
  Hourglass, 
  AlertTriangle, 
  Plus, 
  TrendingUp, 
  Calendar, 
  Grid,
  MapPin,
  ChevronRight,
  Info,
  Search,
  X,
  ChevronDown,
  Filter,
  Pencil,
  Trash2,
  Lock
} from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardPageProps {
  jobs: Job[];
  timeLogs: TimeLog[];
  employee: Employee;
  onNavigate: (tab: 'dashboard' | 'create' | 'log') => void;
  onUpdateJob: (updatedJob: Job) => void;
  onDeleteJob: (jobId: string) => void;
  lang?: 'TH' | 'EN';
}

export default function DashboardPage({ jobs, timeLogs, employee, lang = 'TH', onNavigate, onUpdateJob, onDeleteJob }: DashboardPageProps) {
  const t = {
    TH: {
      activeJobs: 'งานที่รับผิดชอบ',
      jobsSubtitle: 'รวมโครงการ Active และ งานแทรก',
      usedToday: 'ใช้วันนี้',
      remainingToday: 'คงเหลือวันนี้',
      hoursUnit: 'ชม.',
      mandayUnit: 'MD',
      riskJobs: 'งานพัก / เกินแผน',
      riskSubtitle: 'งานสถานะระงับชั่วคราว (Hold) หรือชั่วโมงเกิน',
      tableTitle: 'ตารางแสดงรายการงานประจำตัว',
      foundCount: (found: number, total: number) => `พบ ${found} จาก ${total} งาน`,
      searchPlaceholder: 'ค้นหาโครงการ...',
      filterAllTypes: 'ทุกประเภทงาน',
      filterAllPriorities: 'ทุกความสำคัญ',
      filterAllStatuses: 'ทุกสถานะงาน',
      priorityLabels: {
        'น้อย': 'น้อย',
        'ปกติ': 'ปกติ',
        'สูง': 'สูง',
        'เร่งด่วน': 'เร่งด่วน'
      },
      priorityOptions: {
        'น้อย': 'ความสำคัญ: น้อย',
        'ปกติ': 'ความสำคัญ: ปกติ',
        'สูง': 'ความสำคัญ: สูง',
        'เร่งด่วน': 'ความสำคัญ: เร่งด่วน'
      },
      tableHeaderJob: 'งาน',
      tableHeaderStatus: 'สถานะ',
      tableHeaderPriority: 'ความเร่งด่วน',
      tableHeaderDeadline: 'Deadline',
      tableHeaderRatio: 'ใช้ / แผน (MD)',
      tableHeaderForecast: 'วันที่คาดว่าจะเสร็จ',
      tableHeaderProgress: 'ความคืบหน้า',
      tableHeaderActions: 'จัดการ',
      noJobsFound: 'ไม่พบโครงการ/ภาระงานตามเงื่อนไขการค้นหาที่ระบุ',
      btnEdit: 'แก้ไข',
      footerCalculation: 'คำนวณ Manday จากชั่วโมงการทำงานจริง หารด้วย 7 ชม./วันตามมาตรฐาน HR Department',
      logTrackerTitle: 'บันทึกประจำวัน',
      noLogsToday: 'ยังไม่มีข้อมูลช่วงเวลางานบันทึกไว้ในวันนี้',
      btnAddLogs: 'ลงเวลาทำงานสัปดาห์นี้เพิ่มเติม',
      deleteConfirmTitle: 'ยืนยันการลบภาระงาน',
      deleteConfirmText: (jobName: string) => `คุณต้องการลบงาน "${jobName}" และข้อมูลบันทึกเวลาที่เกี่ยวข้องทั้งหมดใช่หรือไม่?`,
      deleteImpactWarning: 'การดำเนินการนี้ไม่สามารถย้อนคืนได้',
      btnCancel: 'ยกเลิก',
      btnConfirmDelete: 'ยืนยันการลบ',
      editModalTitle: 'ขอปรับปรุงสถานะงาน / วันครบกำหนดส่งมอบ',
      editModalRef: 'รหัสอ้างอิงโครงการ:',
      editModalNotice: 'ข้อมูลวัตถุประสงค์ แผนงานหลัก และปริมาณวันงานสะสม (Planned Manday) ถูกอนุมัติโดยระบบส่วนกลางแล้ว แต่อาจสามารถเสนอขอปรับปรุงเฉพาะเป้าหมาย "สถานะงาน" และ "วันครบกำหนด (Deadline)" เพื่อบริหารตารางส่งมอบงานคิว',
      editModalJobName: 'ชื่อรายงาน / ภาระงาน (ล็อก)',
      editIconTooltip: 'แก้ไขภาระงาน',
      deleteIconTooltip: 'ลบภาระงาน',
      editModalType: 'ประเภทงาน',
      editModalRequester: 'ผู้ร้องขอ / หน่วยงาน',
      editModalPriority: 'ความสำคัญ',
      editModalStatus: 'สถานะงาน',
      editModalStartDate: 'วันที่เริ่มต้น',
      editModalPlannedManday: 'แผนวันงานสะสม (Planned Manday)',
      editModalDeadlineLabel: 'วันครบกำหนดแผนงานปรับแก้ใหม่ (Deadline) *',
      editModalEditableBadge: 'เปิดให้ปรับแก้ได้',
      editModalProgress: (pct: number) => `เปอร์เซ็นต์ความสำเร็จโครงการ (${pct}%)`,
      editModalProgressDetail: 'คำนวณสัดส่วนพิกัดพอร์ตเวลางานของบุคคลอัตโนมัติ',
      editModalDetailLabel: 'วัตถุประสงค์และรายละเอียดโครงการ (ล็อก)',
      editModalNoDetail: 'ไม่มีข้อมูลเพิ่มเติม',
      btnSubmitEdit: 'ยืนยันบันทึกการปรับปรุง',
      statusTexts: {
        'active': 'Active',
        'hold': 'Hold',
        'done': 'Done',
        'cancel': 'Cancel'
      },
      timeTypeEn: {
        'งานหลัก': 'งานหลัก (Core Task)',
        'งานแทรก': 'งานแทรก (Urgent Task)',
        'ประชุม': 'ประชุม (Meeting)',
        'Support': 'Support (หน้างาน)',
        'รอข้อมูล': 'รอข้อมูล (Idle Block)',
        'แก้งาน/Rework': 'แก้งาน/Rework (Bug / Refining)',
      }
    },
    EN: {
      activeJobs: 'Assigned Jobs',
      jobsSubtitle: 'Active & Urgent Projects',
      usedToday: 'Used Today',
      remainingToday: 'Remaining Today',
      hoursUnit: 'hr',
      mandayUnit: 'MD',
      riskJobs: 'Hold / Overplanned',
      riskSubtitle: 'Flagged Hold or over planned hours',
      tableTitle: 'My Work Assignment Table',
      foundCount: (found: number, total: number) => `Found ${found} of ${total} jobs`,
      searchPlaceholder: 'Search projects...',
      filterAllTypes: 'All Job Types',
      filterAllPriorities: 'All Priorities',
      filterAllStatuses: 'All Statuses',
      priorityLabels: {
        'น้อย': 'Low',
        'ปกติ': 'Normal',
        'สูง': 'High',
        'เร่งด่วน': 'Urgent'
      },
      priorityOptions: {
        'น้อย': 'Priority: Low',
        'ปกติ': 'Priority: Normal',
        'สูง': 'Priority: High',
        'เร่งด่วน': 'Priority: Urgent'
      },
      tableHeaderJob: 'Job / Project',
      tableHeaderStatus: 'Status',
      tableHeaderPriority: 'Priority',
      tableHeaderDeadline: 'Deadline',
      tableHeaderRatio: 'Used / Planned (MD)',
      tableHeaderForecast: 'Proj. Completion',
      tableHeaderProgress: 'Progress',
      tableHeaderActions: 'Actions',
      noJobsFound: 'No projects or tasks match your filters.',
      btnEdit: 'Edit',
      footerCalculation: 'Manday is calculated based on actual hours divided by 7 hrs/day HR standard.',
      logTrackerTitle: 'Daily Work Log',
      noLogsToday: 'No hourly logs recorded today.',
      btnAddLogs: 'Log More Work Hours For This Week',
      deleteConfirmTitle: 'Confirm Delete Job',
      deleteConfirmText: (jobName: string) => `Are you sure you want to delete "${jobName}" and all associated work logs?`,
      deleteImpactWarning: 'This operation is irreversible.',
      btnCancel: 'Cancel',
      btnConfirmDelete: 'Confirm Delete',
      editModalTitle: 'Update Status & Progress Deadline Date',
      editModalRef: 'Project Reference ID:',
      editModalNotice: 'Objectives, core plans, and Planned Manday are lock-approved by the central system. You may propose adjustments specifically under job "Status" and target "Deadline" to manage deliveries.',
      editModalJobName: 'Job / Project Name (Locked)',
      editIconTooltip: 'Edit actual assignment',
      deleteIconTooltip: 'Delete actual assignment',
      editModalType: 'Job Type',
      editModalRequester: 'Requester / Department',
      editModalPriority: 'Priority',
      editModalStatus: 'Job Status',
      editModalStartDate: 'Start Date',
      editModalPlannedManday: 'Planned Manday',
      editModalDeadlineLabel: 'Target Plan Deadline Date to Extend *',
      editModalEditableBadge: 'Unlocked for Editing',
      editModalProgress: (pct: number) => `Project Progress Percentage (${pct}%)`,
      editModalProgressDetail: 'Automatically calculated based on user logged time assets',
      editModalDetailLabel: 'Project Objectives & Details (Locked)',
      editModalNoDetail: 'No extra details provided',
      btnSubmitEdit: 'Confirm Changes',
      statusTexts: {
        'active': 'Active',
        'hold': 'Hold',
        'done': 'Done',
        'cancel': 'Cancel'
      },
      timeTypeEn: {
        'งานหลัก': 'Main Task (Core Task)',
        'งานแทรก': 'Urgent Task',
        'ประชุม': 'Meeting',
        'Support': 'Support Task',
        'รอข้อมูล': 'Waiting for Info / Blocked',
        'แก้งาน/Rework': 'Bug Fixing/Rework',
      }
    }
  }[lang];
  
  // State for jobs filtering
  const [searchTerm, setSearchTerm] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState<string>('all');
  const [priorityFilter, setPriorityFilter] = React.useState<string>('all');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');

  // State for editing a job
  const [editingJob, setEditingJob] = React.useState<Job | null>(null);

  // State for deleting confirmation
  const [deletingJobId, setDeletingJobId] = React.useState<string | null>(null);

  // Calculate stats dynamically based on jobs and logs states
  const totalJobsCount = jobs.length;
  
  // Hours logged today: date '2026-06-15'
  const todayLogs = timeLogs.filter(log => log.date === '2026-06-15');
  const hoursUsedToday = todayLogs.reduce((acc, log) => acc + log.hoursWorked, 0);
  const mandayUsedToday = hoursUsedToday / 7;

  // Remaining hours today: target standard = 7 hours per day (1.00 MD)
  const remainingHoursToday = Math.max(0, 7 - hoursUsedToday);
  const remainingMandayToday = remainingHoursToday / 7;

  // Over-budget jobs (Where total hours logged exceed planned hours or status is 'hold')
  const overPlannedJobsCount = jobs.filter(job => {
    const jobLogs = timeLogs.filter(log => log.jobId === job.id);
    const totalJobHours = jobLogs.reduce((acc, l) => acc + l.hoursWorked, 0);
    const plannedHours = job.plannedManday * 7;
    return totalJobHours > plannedHours || job.status === 'hold';
  }).length;

  // Core formatting helpers
  const formatMD = (num: number) => num.toFixed(2);
  const formatHours = (num: number) => {
    if (Number.isInteger(num)) return `${num} hr`;
    return `${num.toFixed(2)} hr`;
  };

  // Helper to calculate total hours worked for a job
  const getJobHoursStats = (jobId: string, plannedMD: number) => {
    const jobLogs = timeLogs.filter(log => log.jobId === jobId);
    const hours = jobLogs.reduce((acc, l) => acc + l.hoursWorked, 0);
    const mandays = hours / 7;
    const plannedHours = plannedMD * 7;
    return {
      hours,
      mandays,
      plannedHours
    };
  };

  // Total urgent logs inside timesheets that act as interrupting overhead ("งานแทรก")
  const totalUrgentMD = React.useMemo(() => {
    return timeLogs
      .filter(log => log.timeType === 'งานแทรก')
      .reduce((sum, log) => sum + log.mandayEquivalent, 0);
  }, [timeLogs]);

  // Calculate forecasted total Manday to complete a job
  // 1. Hit by urgent tasks -> Forecast increases.
  // 2. Doing work faster/ahead of logs relative to progress -> Forecast decreases.
  const getJobForecastStats = (job: Job) => {
    const stats = getJobHoursStats(job.id, job.plannedManday);
    
    let efficiencySavings = 0;
    if (job.progressPercent > 0) {
      const projectedMD = stats.mandays / (job.progressPercent / 100);
      if (projectedMD < job.plannedManday) {
        efficiencySavings = job.plannedManday - projectedMD;
      }
    }
    
    // Project and Support jobs suffer overhead from recorded general urgent tasks
    const urgentImpact = job.type !== 'งานแทรก' ? totalUrgentMD : 0;
    
    // If job status is already done, the final estimate equates exactly to the actual mandays spent
    const forecastMD = job.status === 'done'
      ? stats.mandays
      : Math.max(0.1, job.plannedManday + urgentImpact - efficiencySavings);

    return {
      forecastMD,
      urgentImpact,
      efficiencySavings,
      actualMD: stats.mandays
    };
  };

  // Helper to add calendar days to a YYYY-MM-DD date string
  const addDays = (dateStr: string, days: number): string => {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const yr = parseInt(parts[0], 10);
    const mo = parseInt(parts[1], 10);
    const dy = parseInt(parts[2], 10);
    
    // Create Date at noon to avoid DST/timezone shift errors
    const d = new Date(yr, mo - 1, dy, 12, 0, 0);
    d.setDate(d.getDate() + Math.round(days));
    
    const rY = d.getFullYear();
    const rM = String(d.getMonth() + 1).padStart(2, '0');
    const rD = String(d.getDate()).padStart(2, '0');
    return `${rY}-${rM}-${rD}`;
  };

  // Sort jobs by: status, priority, deadline date, start date
  const sortedJobs = React.useMemo(() => {
    const statusOrder: Record<JobStatus, number> = {
      active: 1,
      hold: 2,
      done: 3,
      cancel: 4
    };
    
    const priorityOrder: Record<JobPriority, number> = {
      'เร่งด่วน': 1,
      'สูง': 2,
      'ปกติ': 3,
      'น้อย': 4
    };

    return [...jobs].sort((a, b) => {
      // 1. Status
      const aStatus = statusOrder[a.status] ?? 99;
      const bStatus = statusOrder[b.status] ?? 99;
      if (aStatus !== bStatus) return aStatus - bStatus;
      
      // 2. Priority
      const aPriority = priorityOrder[a.priority] ?? 99;
      const bPriority = priorityOrder[b.priority] ?? 99;
      if (aPriority !== bPriority) return aPriority - bPriority;
      
      // 3. Deadline date (earliest first)
      const aDeadline = a.deadlineDate || '';
      const bDeadline = b.deadlineDate || '';
      const diffDeadline = aDeadline.localeCompare(bDeadline);
      if (diffDeadline !== 0) return diffDeadline;
      
      // 4. Start date (earliest first)
      const aStart = a.startDate || '';
      const bStart = b.startDate || '';
      return aStart.localeCompare(bStart);
    });
  }, [jobs]);

  // Calculate sequential projected completion dates map
  // Sequence starts from the baseline job ("งานที่เรียกจากข้อ 1" which is job-1 with startDate '2026-06-15')
  // For each job in sortedJobs, its end date is the cumulative MD from that base start date.
  const jobsProjectedDates = React.useMemo(() => {
    const baselineJob = sortedJobs.find(j => j.id === 'job-1') || sortedJobs[0];
    const baseStartDate = baselineJob ? baselineJob.startDate : '2026-06-15';
    
    const datesMap: Record<string, { startDate: string; endDate: string; precedingMD: number; jobMD: number; seqNum: number }> = {};
    
    let cumulativeMD = 0;
    let sequenceCounter = 1;
    
    sortedJobs.forEach((job) => {
      const forecast = getJobForecastStats(job);
      const jobMD = forecast.forecastMD;
      
      const jobStartDate = addDays(baseStartDate, cumulativeMD);
      const jobEndDate = addDays(baseStartDate, cumulativeMD + jobMD);
      
      datesMap[job.id] = {
        startDate: jobStartDate,
        endDate: jobEndDate,
        precedingMD: cumulativeMD,
        jobMD: jobMD,
        seqNum: sequenceCounter++
      };
      
      // Increment cumulative sum for the active timeline.
      // Only increment for non-done jobs so that completed jobs don't push future timeline queues.
      if (job.status !== 'done') {
        cumulativeMD += jobMD;
      }
    });
    
    return datesMap;
  }, [sortedJobs, timeLogs]);

  // Filtered jobs list (using sorted jobs)
  const filteredJobs = sortedJobs.filter(job => {
    const matchesSearch = job.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (job.detail && job.detail.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          (job.requester && job.requester.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          (job.type && job.type.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = typeFilter === 'all' || job.type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || job.priority === priorityFilter;
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    
    return matchesSearch && matchesType && matchesPriority && matchesStatus;
  });

  // Helper to get time block string (e.g. 08:30 - 09:30)
  const getTimeBlockString = (startTime: string, hours: number) => {
    const [hStr, mStr] = startTime.split(':');
    const startMins = parseInt(hStr) * 60 + parseInt(mStr);
    const endMins = startMins + Math.round(hours * 60);
    const endH = Math.floor(endMins / 60) % 24;
    const endM = endMins % 60;
    
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${startTime}–${pad(endH)}:${pad(endM)}`;
  };

  return (
    <div className="space-y-6" id="dashboard-main-view">
      
      {/* Header and Call-to-Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm" id="dash-header-section">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 tracking-tight font-display">
            {lang === 'TH' ? 'Dashboard ภาพรวมงานส่วนตัว' : 'Personal Job Dashboard'}
          </h2>
          <p className="text-xs text-slate-500 mt-1.5">
            {lang === 'TH' ? (
              <>ยินดีต้อนรับกลับมาคุณ <strong className="text-blue-600 font-bold">{employee.name}</strong> • ติดตามโครงการและบันทึกเวลาปฏิบัติงานประจำวัน</>
            ) : (
              <>Welcome back, <strong className="text-blue-600 font-bold">{employee.name}</strong> • Track your projects and log daily tasks.</>
            )}
          </p>
        </div>
        
        <button
          onClick={() => onNavigate('create')}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center gap-1.5 shadow-md shadow-blue-500/20 transition-all active:scale-98 cursor-pointer"
          id="btn-goto-create-job"
        >
          <Plus size={14} />
          {lang === 'TH' ? 'สร้างงานใหม่' : 'Create New Job'}
        </button>
      </div>

      {/* 4 KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="kpi-cards-grid">
        
        {/* KPI 1: Active Jobs */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between" id="kpi-jobs-cnt">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">{t.activeJobs}</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Briefcase size={16} />
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold font-display text-slate-900 leading-none mb-1">{totalJobsCount}</div>
            <p className="text-[10px] text-slate-500 font-medium flex items-center gap-1 mt-1">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {t.jobsSubtitle}
            </p>
          </div>
        </div>

        {/* KPI 2: Hours Used Today */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between" id="kpi-hours-used">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">{t.usedToday}</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Clock size={16} />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold font-display text-slate-900 leading-none mb-1">
              {formatHours(hoursUsedToday)}
            </div>
            <p className="text-[10px] text-emerald-600 font-bold mt-1">
              {lang === 'TH' ? `คิดเป็น ${formatMD(mandayUsedToday)} MD` : `Equivalent to ${formatMD(mandayUsedToday)} MD`}
            </p>
          </div>
        </div>

        {/* KPI 3: Remaining Hours Today */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between" id="kpi-hours-remaining">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">{t.remainingToday}</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <Hourglass size={16} />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold font-display text-slate-900 leading-none mb-1">
              {formatHours(remainingHoursToday)}
            </div>
            <p className="text-[10px] text-amber-600 font-bold mt-1 font-mono">
              {lang === 'TH' ? `คิดเป็น ${formatMD(remainingMandayToday)} MD` : `Equivalent to ${formatMD(remainingMandayToday)} MD`}
            </p>
          </div>
        </div>

        {/* KPI 4: Over plan / Risk indicator */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between" id="kpi-over-planned">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-slate-500 font-semibold tracking-wide uppercase">{t.riskJobs}</span>
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
              overPlannedJobsCount > 0 ? 'bg-rose-50 text-rose-600 animate-pulse' : 'bg-slate-100 text-slate-400'
            }`}>
              <AlertTriangle size={16} />
            </div>
          </div>
          <div>
            <div className={`text-4xl font-extrabold font-display leading-none mb-1 ${
              overPlannedJobsCount > 0 ? 'text-rose-600' : 'text-slate-800'
            }`}>
              {overPlannedJobsCount}
            </div>
            <p className="text-[10px] text-slate-500 font-medium mt-1">
              {t.riskSubtitle}
            </p>
          </div>
        </div>

      </div>

      {/* Main Grid: Jobs Table Left, Daily logs Right */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6" id="dashboard-split-layout">
        
        {/* Left column: Job List (8 cols) */}
        <div className="xl:col-span-8 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col" id="dash-jobs-list-container">
          
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 border border-blue-100 font-display text-[10px] font-extrabold tracking-wide">
                7 HR = 1.00 MD
              </div>
              <h3 className="text-sm font-bold text-slate-800 tracking-tight font-display">{t.tableTitle}</h3>
            </div>
            <span className="text-[10px] text-blue-600 font-bold font-display tracking-wide uppercase px-2 py-0.5 bg-blue-50/50 rounded-lg border border-blue-100/50">
              {filteredJobs.length < jobs.length ? t.foundCount(filteredJobs.length, jobs.length) : (lang === 'TH' ? 'สุ่มตรวจสอบจาก HR Database' : 'Audited from HR Database')}
            </span>
          </div>

          {/* Interactive filter row */}
          <div className="p-4 bg-white border-b border-slate-200/80 grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50/30" id="dash-filter-bar">
            {/* Search Input */}
            <div className="relative sm:col-span-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl py-1.5 pl-8.5 pr-8 text-xs text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white placeholder-slate-400 transition-all font-medium"
                id="dash-search-input"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute inset-y-0 right-0 flex items-center pr-2.5 text-slate-400 hover:text-slate-655 cursor-pointer"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {/* Filter by Type */}
            <div className="relative">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl py-1.5 pl-3 pr-8 text-xs text-slate-700 font-bold cursor-pointer transition-colors focus:ring-1 focus:ring-blue-500/20"
                id="dash-type-filter"
              >
                <option value="all">{t.filterAllTypes}</option>
                <option value="Project">Project</option>
                <option value="Support">Support</option>
                <option value="งานแทรก">{lang === 'TH' ? 'งานแทรก' : 'Urgent Task'}</option>
              </select>
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                <ChevronDown size={11} />
              </span>
            </div>

            {/* Filter by Priority */}
            <div className="relative">
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl py-1.5 pl-3 pr-8 text-xs text-slate-700 font-bold cursor-pointer transition-colors focus:ring-1 focus:ring-blue-500/20"
                id="dash-priority-filter"
              >
                <option value="all">{t.filterAllPriorities}</option>
                <option value="น้อย">{t.priorityOptions['น้อย']}</option>
                <option value="ปกติ">{t.priorityOptions['ปกติ']}</option>
                <option value="สูง">{t.priorityOptions['สูง']}</option>
                <option value="เร่งด่วน">{t.priorityOptions['เร่งด่วน']}</option>
              </select>
              <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                <ChevronDown size={11} />
              </span>
            </div>

            {/* Filter by Status */}
            <div className="relative flex gap-2">
              <div className="relative flex-grow">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl py-1.5 pl-3 pr-8 text-xs text-slate-700 font-bold cursor-pointer transition-colors focus:ring-1 focus:ring-blue-500/20"
                  id="dash-status-filter"
                >
                  <option value="all">{t.filterAllStatuses}</option>
                  <option value="active">Active</option>
                  <option value="hold">Hold</option>
                  <option value="done">Done</option>
                  <option value="cancel">Cancel</option>
                </select>
                <span className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-400">
                  <ChevronDown size={11} />
                </span>
              </div>

              {(searchTerm || typeFilter !== 'all' || priorityFilter !== 'all' || statusFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setTypeFilter('all');
                    setPriorityFilter('all');
                    setStatusFilter('all');
                  }}
                  title={lang === 'TH' ? 'ล้างตัวกรอง' : 'Clear Filters'}
                  className="p-1 px-2.5 bg-rose-50 hover:bg-rose-100 hover:text-rose-700 border border-rose-150 text-rose-600 rounded-xl flex items-center justify-center transition-all cursor-pointer font-bold text-[10px] shrink-0 font-display"
                  id="dash-clear-filters-btn"
                >
                  {lang === 'TH' ? 'ล้าง' : 'Clear'}
                </button>
              )}
            </div>
          </div>

          {/* Desktop Table - Hidden on Mobile */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse" id="dashboard-jobs-table">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 text-[10px] uppercase font-mono tracking-wider font-bold bg-slate-50/70">
                  <th className="py-3 px-4 font-black">{t.tableHeaderJob}</th>
                  <th className="py-3 px-3 font-black">{t.tableHeaderStatus}</th>
                  <th className="py-3 px-3 font-black">{t.tableHeaderPriority}</th>
                  <th className="py-3 px-3 font-black">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={11} className="text-slate-400" />
                      <span>{t.tableHeaderDeadline}</span>
                    </span>
                  </th>
                  <th className="py-3 px-3 font-black">{t.tableHeaderForecast}</th>
                  <th className="py-3 px-4 text-right font-black">{t.tableHeaderProgress}</th>
                  <th className="py-3 px-4 text-center font-black">{t.tableHeaderActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredJobs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400 italic font-medium bg-white">
                      {t.noJobsFound}
                    </td>
                  </tr>
                ) : (
                  filteredJobs.map((job) => {
                    const stats = getJobHoursStats(job.id, job.plannedManday);
                    const forecast = getJobForecastStats(job);
                    
                    const isRisk = job.status === 'hold';
                    
                    // Priority chips & indicators
                    let priorityBadgeStyle = "";
                    let priorityBulletColor = "";
                    if (job.priority === 'เร่งด่วน') {
                      priorityBadgeStyle = "bg-rose-50 text-rose-700 border-rose-200/60 font-bold";
                      priorityBulletColor = "bg-rose-500 animate-pulse";
                    } else if (job.priority === 'สูง') {
                      priorityBadgeStyle = "bg-amber-50 text-amber-800 border-amber-200/60 font-bold";
                      priorityBulletColor = "bg-amber-500";
                    } else if (job.priority === 'น้อย') {
                      priorityBadgeStyle = "bg-sky-50 text-sky-700 border-sky-100 font-medium";
                      priorityBulletColor = "bg-sky-400";
                    } else { // ปกติ
                      priorityBadgeStyle = "bg-slate-50 text-slate-600 border-slate-200 font-medium";
                      priorityBulletColor = "bg-slate-400";
                    }

                    // Status chips
                    let statusBadgeStyle = "";
                    let statusLabelColor = "";
                    if (job.status === 'active') {
                      statusBadgeStyle = "bg-emerald-50 text-emerald-700 border-emerald-200/50";
                      statusLabelColor = "bg-emerald-500";
                    } else if (job.status === 'hold') {
                      statusBadgeStyle = "bg-amber-50 text-amber-700 border-amber-200/60";
                      statusLabelColor = "bg-amber-500";
                    } else if (job.status === 'done') {
                      statusBadgeStyle = "bg-blue-50 text-blue-700 border-blue-200/50";
                      statusLabelColor = "bg-blue-500";
                    } else { // cancel
                      statusBadgeStyle = "bg-slate-50 text-slate-500 border-slate-250";
                      statusLabelColor = "bg-slate-400";
                    }

                    const statusLabelText = 
                      job.status === 'active'
                        ? 'Active'
                        : job.status === 'hold'
                        ? 'Hold'
                        : job.status === 'done'
                        ? 'Done'
                        : 'Cancel';

                    // Row left border color based on status
                    let rowLeftBorderColor = "border-l-slate-200";
                    if (job.status === 'active') rowLeftBorderColor = "border-l-emerald-500";
                    else if (job.status === 'hold') rowLeftBorderColor = "border-l-amber-500";
                    else if (job.status === 'done') rowLeftBorderColor = "border-l-blue-500";
                    else rowLeftBorderColor = "border-l-slate-400";

                    return (
                      <tr key={job.id} className={`hover:bg-slate-50/70 border-l-[3.5px] ${rowLeftBorderColor} transition-all`} id={`job-row-${job.id}`}>
                        {/* Name Details */}
                        <td className="py-4 px-4 max-w-[200px]">
                          <div className="font-extrabold text-slate-900 tracking-tight leading-snug truncate hover:whitespace-normal transition-all" title={job.name}>
                            {job.name}
                          </div>
                          <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                            <span className="text-[9px] uppercase font-sans font-extrabold tracking-wide text-slate-500 bg-slate-100 hover:bg-slate-200/65 px-1.5 py-0.5 rounded border border-slate-200/50 transition-all">
                              {lang === 'TH' ? job.type : (job.type === 'งานแทรก' ? 'Urgent Task' : job.type)}
                            </span>
                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                            <span className="text-[10px] text-slate-500 font-medium truncate max-w-[110px]" title={job.requester}>
                              {job.requester}
                            </span>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="py-3 px-3">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusBadgeStyle} shadow-3xs`}>
                             <span className={`w-1.5 h-1.5 rounded-full ${statusLabelColor}`}></span>
                             {statusLabelText}
                          </span>
                        </td>

                        {/* Priority */}
                        <td className="py-3 px-3">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] border ${priorityBadgeStyle} shadow-3xs`}>
                             <span className={`w-1.5 h-1.5 rounded-full ${priorityBulletColor}`}></span>
                             {t.priorityLabels[job.priority as keyof typeof t.priorityLabels] || job.priority}
                          </span>
                        </td>

                        {/* Deadline */}
                        <td className="py-3 px-3 font-mono font-bold text-slate-700">
                          <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 px-2 py-1 rounded-lg w-max shrink-0 shadow-3xs text-[11px]">
                            <Calendar size={11} className="text-slate-400 shrink-0" />
                            <span>{job.deadlineDate}</span>
                          </div>
                        </td>

                        {/* Projected Completion Date */}
                        <td className="py-3 px-3 font-display">
                          {(() => {
                            const progDate = jobsProjectedDates[job.id];
                            if (!progDate) return null;
                            
                            return (
                              <div className="flex flex-col gap-1 w-max">
                                {job.status === 'done' ? (
                                  <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-150/60 px-2 py-1 rounded-xl shadow-3xs font-bold leading-tight text-[11px]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                                    <span>{lang === 'TH' ? `เสร็จสิ้น (${formatMD(forecast.forecastMD)} MD)` : `Done (${formatMD(forecast.forecastMD)} MD)`}</span>
                                  </div>
                                ) : (
                                  <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-750 border border-blue-100 px-2 py-1 rounded-xl shadow-3xs font-extrabold font-mono text-[11px] leading-tight">
                                    <Calendar size={12} className="text-blue-500 shrink-0" />
                                    <span>{progDate.endDate}</span>
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </td>

                        {/* Progress */}
                        <td className="py-3 px-4 text-right max-w-[125px]">
                          <div className="flex flex-col gap-1 items-end justify-center">
                            <div className="flex items-center gap-1">
                              <span className={`font-display font-extrabold text-xs ${job.status === 'done' ? 'text-emerald-600' : 'text-slate-700'}`}>
                                {job.progressPercent}%
                              </span>
                              {job.status === 'done' && (
                                <span className="w-3.5 h-3.5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 text-[9px] font-bold">✓</span>
                              )}
                            </div>
                            <div className="w-full min-w-[75px] bg-slate-100 rounded-full h-1.5 overflow-hidden">
                              <div 
                                className={`h-1.5 rounded-full transition-all duration-500 ${
                                  isRisk ? 'bg-amber-400' : job.status === 'done' ? 'bg-emerald-500' : 'bg-blue-500'
                                }`}
                                style={{ width: `${job.progressPercent}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="py-3 px-4 text-center whitespace-nowrap">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                               onClick={() => setEditingJob(job)}
                               className="p-1 px-2.5 text-blue-600 bg-blue-50/80 border border-blue-150 hover:bg-blue-600 hover:text-white rounded-xl transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer flex items-center gap-1 hover:shadow-xs shadow-3xs"
                               title={t.editIconTooltip}
                               id={`btn-edit-job-${job.id}`}
                            >
                              <Pencil size={11} className="stroke-[2.5px]" />
                              <span className="text-[10px] font-bold">{t.btnEdit}</span>
                            </button>
                            
                            <button
                              onClick={() => setDeletingJobId(job.id)}
                              className="p-1.5 text-rose-500 bg-rose-50 border border-rose-150 hover:bg-rose-600 hover:text-white rounded-xl transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer hover:shadow-xs shadow-3xs"
                              title={t.deleteIconTooltip}
                              id={`btn-delete-job-${job.id}`}
                            >
                              <Trash2 size={11} className="stroke-[2px]" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Mobile Card-Based List - Shown on Mobile only */}
          <div className="block md:hidden divide-y divide-slate-100 bg-white" id="dashboard-jobs-mobile-list">
            {filteredJobs.length === 0 ? (
              <div className="py-12 text-center text-slate-400 italic font-medium bg-white">
                {t.noJobsFound}
              </div>
            ) : (
              filteredJobs.map((job) => {
                const stats = getJobHoursStats(job.id, job.plannedManday);
                const forecast = getJobForecastStats(job);
                const progDate = jobsProjectedDates[job.id];
                const isRisk = job.status === 'hold';
                
                // Priority chips & indicators
                let priorityBadgeStyle = "";
                let priorityBulletColor = "";
                if (job.priority === 'เร่งด่วน') {
                  priorityBadgeStyle = "bg-rose-50 text-rose-700 border-rose-200/60 font-bold";
                  priorityBulletColor = "bg-rose-500 animate-pulse";
                } else if (job.priority === 'สูง') {
                  priorityBadgeStyle = "bg-amber-50 text-amber-800 border-amber-200/60 font-bold";
                  priorityBulletColor = "bg-amber-500";
                } else if (job.priority === 'น้อย') {
                  priorityBadgeStyle = "bg-sky-50 text-sky-700 border-sky-100 font-medium";
                  priorityBulletColor = "bg-sky-400";
                } else { // ปกติ
                  priorityBadgeStyle = "bg-slate-50 text-slate-600 border-slate-200 font-medium";
                  priorityBulletColor = "bg-slate-400";
                }

                // Status chips
                let statusBadgeStyle = "";
                let statusLabelColor = "";
                if (job.status === 'active') {
                  statusBadgeStyle = "bg-emerald-50 text-emerald-700 border-emerald-200/50";
                  statusLabelColor = "bg-emerald-500";
                } else if (job.status === 'hold') {
                  statusBadgeStyle = "bg-amber-50 text-amber-700 border-amber-200/60";
                  statusLabelColor = "bg-amber-500";
                } else if (job.status === 'done') {
                  statusBadgeStyle = "bg-blue-50 text-blue-700 border-blue-200/50";
                  statusLabelColor = "bg-blue-500";
                } else { // cancel
                  statusBadgeStyle = "bg-slate-50 text-slate-500 border-slate-250";
                  statusLabelColor = "bg-slate-400";
                }

                const statusLabelText = 
                  job.status === 'active'
                    ? 'Active'
                    : job.status === 'hold'
                    ? 'Hold'
                    : job.status === 'done'
                    ? 'Done'
                    : 'Cancel';

                // Row left border color based on status
                let rowLeftBorderColor = "border-l-slate-200";
                if (job.status === 'active') rowLeftBorderColor = "border-l-emerald-500";
                else if (job.status === 'hold') rowLeftBorderColor = "border-l-amber-500";
                else if (job.status === 'done') rowLeftBorderColor = "border-l-blue-500";
                else rowLeftBorderColor = "border-l-slate-400";

                return (
                  <div key={job.id} className={`p-4 hover:bg-slate-50/50 border-l-[4px] ${rowLeftBorderColor} flex flex-col gap-3 transition-all`} id={`job-card-mobile-${job.id}`}>
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-extrabold text-slate-900 tracking-tight leading-snug break-words">
                          {job.name}
                        </h4>
                        <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                          <span className="text-[9px] uppercase font-sans font-extrabold tracking-wide text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200/50">
                            {lang === 'TH' ? job.type : (job.type === 'งานแทรก' ? 'Urgent Task' : job.type)}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className="text-[10px] text-slate-500 font-medium truncate max-w-[150px]">
                            {job.requester}
                          </span>
                        </div>
                      </div>

                      {/* Tappable handles (44px target sizes) */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                           onClick={() => setEditingJob(job)}
                           className="p-2 text-blue-600 bg-blue-50/80 border border-blue-150 hover:bg-blue-600 hover:text-white rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-3xs"
                           title={t.editIconTooltip}
                           id={`btn-edit-job-mobile-${job.id}`}
                        >
                          <Pencil size={12} className="stroke-[2.5px]" />
                        </button>
                        
                        <button
                          onClick={() => setDeletingJobId(job.id)}
                          className="p-2 text-rose-500 bg-rose-50 border border-rose-150 hover:bg-rose-600 hover:text-white rounded-xl transition-all cursor-pointer flex items-center justify-center shadow-3xs"
                          title={t.deleteIconTooltip}
                          id={`btn-delete-job-mobile-${job.id}`}
                        >
                          <Trash2 size={12} className="stroke-[2px]" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-slate-600">
                      <div className="flex flex-col gap-0.5 bg-slate-50/50 p-2 rounded-xl border border-slate-100">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">{lang === 'TH' ? 'สถานะ / ความสำคัญ' : 'Status / Priority'}</span>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold border ${statusBadgeStyle}`}>
                             <span className={`w-1 h-1 rounded-full ${statusLabelColor}`}></span>
                             {statusLabelText}
                          </span>
                          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[9px] border ${priorityBadgeStyle}`}>
                             <span className={`w-1.5 h-1.5 rounded-full ${priorityBulletColor}`}></span>
                             {t.priorityLabels[job.priority as keyof typeof t.priorityLabels] || job.priority}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-0.5 bg-slate-50/50 p-2 rounded-xl border border-slate-100">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Deadline</span>
                        <div className="flex items-center gap-1 text-slate-700 font-mono font-bold text-[11px] mt-1">
                          <Calendar size={11} className="text-slate-400 shrink-0" />
                          <span>{job.deadlineDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-150/50">
                      <span className="text-[9px] uppercase font-extrabold tracking-wider text-slate-400 block mb-1">{t.tableHeaderForecast}</span>
                      {(() => {
                        if (!progDate) return null;
                        
                        return (
                          <div className="flex flex-col gap-1">
                            {job.status === 'done' ? (
                              <div className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-150/50 px-2 py-1 rounded-xl shadow-3xs font-bold leading-tight text-[10px]">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"></span>
                                <span>{lang === 'TH' ? `เสร็จสิ้น (${formatMD(forecast.forecastMD)} MD)` : `Done (${formatMD(forecast.forecastMD)} MD)`}</span>
                              </div>
                            ) : (
                              <div className="flex flex-col gap-1">
                                <div className="inline-flex items-center gap-1 bg-blue-50 text-blue-750 border border-blue-100 px-2 py-1 rounded-xl shadow-3xs font-extrabold font-mono text-[11px] leading-tight w-max">
                                  <Calendar size={12} className="text-blue-500 shrink-0" />
                                  <span>{progDate.endDate}</span>
                                </div>
                                <div className="text-[9.5px] text-slate-500 space-y-0.5 font-sans leading-tight mt-1">
                                  <div className="flex items-center gap-1 text-slate-600 font-medium">
                                    <span className="inline-block w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                                    <span>
                                      {lang === 'TH' 
                                        ? `เริ่ม ${progDate.startDate} (คิวที่ ${progDate.seqNum})` 
                                        : `Starts ${progDate.startDate} (Queue #${progDate.seqNum})`
                                      }
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1 text-slate-400">
                                    <span className="inline-block w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                                    <span>
                                      {lang === 'TH' 
                                        ? `เวลารวม: ${formatMD(forecast.forecastMD)} MD`
                                        : `Work span: ${formatMD(forecast.forecastMD)} MD`
                                      }
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>

                    <div className="grid grid-cols-1 gap-1 pt-1">
                      <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold">
                        <span>{lang === 'TH' ? 'ความคืบหน้า' : 'Progress'}</span>
                        <span className={job.status === 'done' ? 'text-emerald-600' : 'text-slate-700'}>
                          {job.progressPercent}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                        <div 
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            isRisk ? 'bg-amber-400' : job.status === 'done' ? 'bg-emerald-500' : 'bg-blue-500'
                          }`}
                          style={{ width: `${job.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-3 bg-slate-50 text-[10px] text-slate-400 italic flex items-center gap-1.5 border-t border-slate-150 mt-auto">
            <Info size={11} className="text-blue-500 shrink-0" />
            <span>{t.footerCalculation}</span>
          </div>
        </div>

        {/* Right column: Today's Log Panel (4 cols) */}
        <div className="xl:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col" id="dash-log-tracker">
          
          <div className="flex justify-between items-center pb-3 border-b border-slate-100 mb-4" id="dash-log-tracker-header">
            <div className="flex items-center gap-2">
              <Calendar className="text-blue-600" size={16} />
              <h3 className="text-sm font-bold text-slate-900">{t.logTrackerTitle}</h3>
            </div>
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-mono text-[10px] font-bold border border-slate-200">
              2026-06-15
            </span>
          </div>

          <div className="space-y-3 flex-grow overflow-y-auto max-h-[380px]" id="dash-log-cards-container">
            {todayLogs.length === 0 ? (
              <div className="text-center py-10 text-slate-500 text-xs italic">
                {t.noLogsToday}
              </div>
            ) : (
              todayLogs.map((log) => {
                const colors = {
                  'งานหลัก': 'border-emerald-500/20 bg-emerald-50 text-emerald-700',
                  'งานแทรก': 'border-amber-500/25 bg-amber-50 text-amber-700',
                  'ประชุม': 'border-blue-500/20 bg-blue-50 text-blue-700',
                  'Support': 'border-purple-500/20 bg-purple-50 text-purple-700',
                  'รอข้อมูล': 'border-slate-500/20 bg-slate-50 text-slate-600',
                  'แก้งาน/Rework': 'border-red-500/20 bg-red-50 text-red-700'
                }[log.timeType] || 'border-slate-200 bg-slate-50 text-slate-600';

                return (
                  <div 
                    key={log.id} 
                    className={`p-3 rounded-xl border ${
                      log.timeType === 'งานแทรก' ? 'border-amber-200 bg-amber-50/30' : 'border-slate-200 bg-slate-50/50'
                    } hover:border-slate-300 transition-all`}
                    id={`log-card-${log.id}`}
                  >
                    <div className="flex justify-between items-start gap-1 pb-2 border-b border-slate-100">
                      <div>
                        {/* Time period */}
                        <span className="font-display text-xs font-bold text-slate-800 bg-slate-150 px-1.5 py-0.5 rounded border border-slate-200">
                          {getTimeBlockString(log.startTime, log.hoursWorked)}
                        </span>
                        {/* Task name */}
                        <h4 className="text-xs font-bold text-slate-950 mt-1.5 tracking-tight font-sans">
                          {log.jobName}
                        </h4>
                      </div>
                      
                      {/* Log hours badge */}
                      <span className="text-[10px] font-display font-bold px-1.5 py-0.5 bg-teal-50 text-teal-700 border border-teal-100 rounded">
                        {log.hoursWorked} {t.hoursUnit}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-500 mt-2 leading-relaxed italic">
                      {log.detail}
                    </p>

                    <div className="flex items-center justify-between gap-1.5 mt-2 pt-2 border-t border-slate-100 text-[10px]">
                      <span className={`px-1.5 py-0.2 rounded-full font-bold text-[9px] border ${colors}`}>
                        {lang === 'TH' ? log.timeType : (t.timeTypeEn[log.timeType as keyof typeof t.timeTypeEn] || log.timeType)}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono">
                        {log.mandayEquivalent.toFixed(2)} MD
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <button
            onClick={() => onNavigate('log')}
            className="w-full mt-4 bg-slate-50 hover:bg-slate-100 hover:text-slate-900 border border-slate-200 text-slate-600 text-xs font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer shadow-sm"
            id="btn-goto-timelog"
          >
            <span>{t.btnAddLogs}</span>
            <ChevronRight size={13} className="pt-0.5" />
          </button>

        </div>

      </div>

      {/* 4. Edit Job Modal */}
      {editingJob && (
        <EditJobModal
          job={editingJob}
          lang={lang}
          onClose={() => setEditingJob(null)}
          onSave={(updatedJob) => {
            onUpdateJob(updatedJob);
            setEditingJob(null);
          }}
        />
      )}

      {/* 5. Delete Confirmation Modal */}
      {deletingJobId && (() => {
        const jobToDelete = jobs.find(j => j.id === deletingJobId);
        if (!jobToDelete) return null;
        return (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[150] p-4 font-sans" id="delete-job-modal-backdrop">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-sm overflow-hidden flex flex-col"
              id="delete-job-modal-card"
            >
              <div className="p-5 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mx-auto">
                  <Trash2 size={22} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-slate-800 font-display">ยืนยันการลบภาระงาน</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    คุณต้องการลบงาน <span className="font-semibold text-rose-600">"{jobToDelete.name}"</span> และข้อมูลบันทึกเวลาที่เกี่ยวข้องทั้งหมดใช่หรือไม่?
                  </p>
                  <p className="text-[10px] text-slate-400">การดำเนินการนี้ไม่สามารถย้อนคืนได้</p>
                </div>
              </div>
              
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setDeletingJobId(null)}
                  className="px-4 py-1.5 bg-white hover:bg-slate-100 text-slate-705 border border-slate-200 rounded-xl font-bold text-xs cursor-pointer transition-all"
                >
                  ยกเลิก
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteJob(jobToDelete.id);
                    setDeletingJobId(null);
                  }}
                  className="px-4 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-bold text-xs shadow-md shadow-rose-500/10 hover:shadow-rose-500/20 active:scale-98 transition-all cursor-pointer"
                >
                  ยืนยันการลบ
                </button>
              </div>
            </motion.div>
          </div>
        );
      })()}

    </div>
  );
}

// ==========================================
// Sub-component: Edit Job Modal
// ==========================================
interface EditJobModalProps {
  job: Job;
  lang: 'TH' | 'EN';
  onClose: () => void;
  onSave: (updatedJob: Job) => void;
}

function EditJobModal({ job, lang, onClose, onSave }: EditJobModalProps) {
  const [name] = React.useState(job.name);
  const [type] = React.useState(job.type);
  const [priority, setPriority] = React.useState<JobPriority>(job.priority);
  const [status, setStatus] = React.useState<JobStatus>(job.status);
  const [startDate] = React.useState(job.startDate);
  const [deadlineDate, setDeadlineDate] = React.useState(job.deadlineDate);
  const [plannedManday] = React.useState(job.plannedManday);
  const [requester] = React.useState(job.requester);
  const [progressPercent] = React.useState(job.progressPercent);
  const [detail] = React.useState(job.detail || '');

  const t = {
    TH: {
      editModalTitle: 'อัปเดตสถานะงาน / ปรับปรุงวันส่งมอบ',
      editModalNotice: 'ข้อมูลประเภทและเป้าหมายแผนงานถูกอนุมัติโดยระบบแล้ว แต่อาจขอความเห็นชอบเพื่อเสนอปรับเพิ่ม "ความสำคัญ", "สถานะงาน" และ "วันครบกำหนด (Deadline)" ให้สอดคล้องกัน',
      editModalJobName: 'ชื่อรายงาน / ภาระงาน (ล็อก)',
      editModalType: 'ประเภทงาน',
      editModalRequester: 'ผู้ร้องขอ / หน่วยงาน',
      editModalPriority: 'ความสำคัญ (Priority) *',
      editModalStatus: 'สถานะงาน (Status) *',
      editModalStartDate: 'วันที่เริ่มต้น',
      editModalPlannedManday: 'แผนวันงานสะสม (Planned Manday)',
      editModalDeadlineLabel: 'วันครบกำหนดแผนงานต้องการขยายระยะเวลา (Deadline) *',
      editModalEditableBadge: 'เปิดให้เสนอปรับแก้ได้',
      editModalProgress: (pct: number) => `เปอร์เซ็นต์ความสำเร็จโครงการ (${pct}%)`,
      editModalProgressDetail: 'คำนวณสัดส่วนพิกัดพอร์ตเวลางานของบุคคลอัตโนมัติ',
      editModalDetailLabel: 'วัตถุประสงค์และรายละเอียดโครงการ (ล็อก)',
      editModalNoDetail: 'ไม่มีข้อมูลเพิ่มเติม',
      btnCancel: 'ยกเลิก',
      btnSubmitEdit: 'ยืนยันบันทึกการปรับปรุง'
    },
    EN: {
      editModalTitle: 'Update Status & Progress Deadline Date',
      editModalNotice: 'Objectives, core plans, and Planned Manday are lock-approved by the central system. You may propose adjustments under job "Priority", "Status", and target "Deadline" to manage deliveries.',
      editModalJobName: 'Job / Project Name (Locked)',
      editModalType: 'Job Type',
      editModalRequester: 'Requester / Department',
      editModalPriority: 'Job Priority *',
      editModalStatus: 'Job Status *',
      editModalStartDate: 'Start Date',
      editModalPlannedManday: 'Planned Manday',
      editModalDeadlineLabel: 'Target Plan Deadline Date to Extend *',
      editModalEditableBadge: 'Unlocked for Editing',
      editModalProgress: (pct: number) => `Project Progress Percentage (${pct}%)`,
      editModalProgressDetail: 'Automatically calculated based on user logged time assets',
      editModalDetailLabel: 'Project Objectives & Details (Locked)',
      editModalNoDetail: 'No extra details provided',
      btnCancel: 'Cancel',
      btnSubmitEdit: 'Confirm Changes'
    }
  }[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...job,
      deadlineDate,
      priority,
      status,
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-[150] p-4 font-sans" id="edit-job-modal-backdrop">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-xl overflow-hidden flex flex-col max-h-[90vh]"
        id="edit-job-modal-card"
      >
        {/* Header */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <Pencil size={15} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-800 font-display">{t.editModalTitle}</h3>
              <p className="text-[10px] text-slate-400">รหัสอ้างอิงโครงการ: {job.id}</p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs" id="edit-job-form">
          {/* Lock Notice Banner */}
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-[11px] text-amber-800 flex items-start gap-2 leading-relaxed font-medium">
            <Lock size={14} className="shrink-0 mt-0.5 text-amber-600 animate-pulse" />
            <div>
              <span className="font-bold">ข้อมูลพิกัดโครงการถูกล็อกโดยระบบ:</span> {t.editModalNotice}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Job Name */}
            <div className="sm:col-span-2 space-y-1">
              <label className="text-[11px] font-bold text-slate-455 flex items-center gap-1">
                <Lock size={10} />
                <span>{t.editModalJobName}</span>
              </label>
              <input
                type="text"
                disabled
                value={name}
                className="w-full bg-slate-105 border border-slate-200 rounded-xl py-2 px-3 text-slate-400 cursor-not-allowed select-none font-medium"
              />
            </div>

            {/* Type */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-455 flex items-center gap-1">
                <Lock size={10} />
                <span>{t.editModalType}</span>
              </label>
              <input
                type="text"
                disabled
                value={type}
                className="w-full bg-slate-105 border border-slate-200 rounded-xl py-2 px-3 text-slate-400 cursor-not-allowed select-none font-medium"
              />
            </div>

            {/* Requester */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-455 flex items-center gap-1">
                <Lock size={10} />
                <span>{t.editModalRequester}</span>
              </label>
              <input
                type="text"
                disabled
                value={requester}
                className="w-full bg-slate-105 border border-slate-200 rounded-xl py-2 px-3 text-slate-400 cursor-not-allowed select-none font-medium"
              />
            </div>

            {/* EDITABLE FIELD: Priority */}
            <div className="space-y-1 bg-blue-50/20 p-2.5 rounded-xl border border-blue-100/50">
              <label className="text-[11px] font-bold text-blue-800 flex items-center gap-1">
                <ChevronDown size={12} className="text-blue-600 font-bold" />
                <span>{t.editModalPriority}</span>
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as JobPriority)}
                className="w-full bg-white border border-slate-200 rounded-xl py-1.5 px-3 text-slate-900 focus:outline-none focus:border-blue-500 font-sans font-bold cursor-pointer"
              >
                <option value="น้อย">{lang === 'TH' ? 'น้อย (Low)' : 'Low'}</option>
                <option value="ปกติ">{lang === 'TH' ? 'ปกติ (Normal)' : 'Normal'}</option>
                <option value="สูง">{lang === 'TH' ? 'สูง (High Priority)' : 'High Priority'}</option>
                <option value="เร่งด่วน">{lang === 'TH' ? 'เร่งด่วน (Urgent)' : 'Urgent'}</option>
              </select>
            </div>

            {/* EDITABLE FIELD: Status */}
            <div className="space-y-1 bg-blue-50/20 p-2.5 rounded-xl border border-blue-100/50">
              <label className="text-[11px] font-bold text-blue-800 flex items-center gap-1">
                <ChevronDown size={12} className="text-blue-600 font-bold" />
                <span>{t.editModalStatus}</span>
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as JobStatus)}
                className="w-full bg-white border border-slate-200 rounded-xl py-1.5 px-3 text-slate-900 focus:outline-none focus:border-blue-500 font-sans font-bold cursor-pointer"
              >
                <option value="active">● Active</option>
                <option value="hold">⏸ Hold</option>
                <option value="done">✓ Done</option>
                <option value="cancel">🚫 Cancel</option>
              </select>
            </div>

            {/* Start Date */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-455 flex items-center gap-1">
                <Lock size={10} />
                <span>{t.editModalStartDate}</span>
              </label>
              <input
                type="date"
                disabled
                value={startDate}
                className="w-full bg-slate-105 border border-slate-200 rounded-xl py-2 px-3 text-slate-400 cursor-not-allowed select-none font-mono font-medium"
              />
            </div>

            {/* Planned Manday */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-455 flex items-center gap-1">
                <Lock size={10} />
                <span>{t.editModalPlannedManday}</span>
              </label>
              <input
                type="number"
                disabled
                value={plannedManday}
                className="w-full bg-slate-105 border border-slate-200 rounded-xl py-2 px-3 text-slate-400 cursor-not-allowed select-none font-mono font-bold"
              />
            </div>

            {/* EDITABLE FIELD: Deadline (Highly Emphasized) */}
            <div className="sm:col-span-2 space-y-1 bg-blue-50/40 p-4 rounded-2xl border border-blue-200 shadow-xs">
              <label className="block text-[11px] font-black text-blue-800 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-display text-xs">
                  <Calendar size={13} className="text-blue-600 animate-bounce" />
                  {t.editModalDeadlineLabel}
                </span>
                <span className="text-[9px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold">
                  {t.editModalEditableBadge}
                </span>
              </label>
              <input
                type="date"
                required
                value={deadlineDate}
                onChange={(e) => setDeadlineDate(e.target.value)}
                className="w-full bg-white border-2 border-blue-400 hover:border-blue-500 rounded-xl py-2.5 px-3 text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 font-mono font-bold text-sm shadow-inner transition-all mt-1"
              />
            </div>

            {/* Progress Percent (Locked) */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-455 flex items-center gap-1">
                <Lock size={10} />
                <span>{t.editModalProgress(progressPercent)}</span>
              </label>
              <input
                type="text"
                disabled
                value={`${progressPercent}% (${t.editModalProgressDetail})`}
                className="w-full bg-slate-105 border border-slate-200 rounded-xl py-2 px-3 text-slate-400 cursor-not-allowed select-none font-medium"
              />
            </div>

            {/* Long detail (Locked) */}
            <div className="sm:col-span-2 space-y-1">
              <label className="text-[11px] font-bold text-slate-455 flex items-center gap-1">
                <Lock size={10} />
                <span>{t.editModalDetailLabel}</span>
              </label>
              <textarea
                rows={2}
                disabled
                value={detail || t.editModalNoDetail}
                className="w-full bg-slate-105 border border-slate-200 rounded-xl py-2 px-3 text-slate-400 cursor-not-allowed select-none font-medium resize-none"
              />
            </div>
          </div>

          {/* Buttons Footer */}
          <div className="flex gap-3 pt-3 justify-end border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 rounded-xl font-bold cursor-pointer transition-all"
            >
              {t.btnCancel}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold font-display shadow-md shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-98 transition-all cursor-pointer"
            >
              {t.btnSubmitEdit}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
