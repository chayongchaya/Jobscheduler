import React, { useState, useEffect } from 'react';
import { Employee, Job, TimeLog, DEFAULT_JOBS, DEFAULT_LOGS } from './types';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';
import CreateJobPage from './components/CreateJobPage';
import DailyLogPage from './components/DailyLogPage';
import ReportPage from './components/ReportPage';
import { LayoutDashboard, PlusCircle, CalendarClock, BarChart3, LogOut, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Session / Authentication state
  const [employee, setEmployee] = useState<Employee | null>(() => {
    const saved = localStorage.getItem('job_scheduler_employee');
    return saved ? JSON.parse(saved) : null;
  });

  // Language state
  const [lang, setLang] = useState<'TH' | 'EN'>(() => {
    const saved = localStorage.getItem('job_scheduler_lang');
    return (saved as 'TH' | 'EN') || 'TH';
  });

  useEffect(() => {
    localStorage.setItem('job_scheduler_lang', lang);
  }, [lang]);

  // Jobs state (loads from localStorage or uses DEFAULT_JOBS with auto-merge for upgrades)
  const [jobs, setJobs] = useState<Job[]>(() => {
    const saved = localStorage.getItem('job_scheduler_jobs');
    if (!saved) return DEFAULT_JOBS;
    try {
      let savedParsed = JSON.parse(saved) as Job[];
      
      // Migrate any existing 'cancel' status in loaded jobs to 'hold' status
      savedParsed = savedParsed.map(job => {
        if (job.status === 'cancel') {
          return { ...job, status: 'hold' as const };
        }
        return job;
      });

      const savedIds = new Set(savedParsed.map(j => j.id));
      const missingDefaults = DEFAULT_JOBS.filter(dj => !savedIds.has(dj.id));
      if (missingDefaults.length > 0) {
        return [...savedParsed, ...missingDefaults];
      }
      return savedParsed;
    } catch (e) {
      return DEFAULT_JOBS;
    }
  });

  // Time logs state (loads from localStorage or uses DEFAULT_LOGS with auto-merge for upgrades)
  const [timeLogs, setTimeLogs] = useState<TimeLog[]>(() => {
    const saved = localStorage.getItem('job_scheduler_logs');
    if (!saved) return DEFAULT_LOGS;
    try {
      const savedParsed = JSON.parse(saved) as TimeLog[];
      const savedIds = new Set(savedParsed.map(l => l.id));
      const missingDefaults = DEFAULT_LOGS.filter(dl => !savedIds.has(dl.id));
      if (missingDefaults.length > 0) {
        return [...savedParsed, ...missingDefaults];
      }
      return savedParsed;
    } catch (e) {
      return DEFAULT_LOGS;
    }
  });

  // Tab Manager state: 'dashboard' | 'create' | 'log' | 'report'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'create' | 'log' | 'report'>('dashboard');

  // Push updates to localStorage
  useEffect(() => {
    if (employee) {
      localStorage.setItem('job_scheduler_employee', JSON.stringify(employee));
    } else {
      localStorage.removeItem('job_scheduler_employee');
    }
  }, [employee]);

  useEffect(() => {
    localStorage.setItem('job_scheduler_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('job_scheduler_logs', JSON.stringify(timeLogs));
  }, [timeLogs]);

  // Recalculate job progress percentages dynamically when timeLogs change
  useEffect(() => {
    setJobs(prevJobs => {
      let changed = false;
      const updated = prevJobs.map(job => {
        const jobLogs = timeLogs.filter(log => log.jobId === job.id);
        const totalHours = jobLogs.reduce((sum, log) => sum + log.hoursWorked, 0);
        const plannedHours = job.plannedManday * 7;
        
        let calculatedProgress = 0;
        if (plannedHours > 0) {
          calculatedProgress = Math.min(100, Math.round((totalHours / plannedHours) * 100));
        }

        // We combine the pre-existing default progress (e.g. 20%) with the hours-logged calculation 
        // to prevent progress from resetting to 0 for default mock rows on reload.
        const defaultProgress = 
          job.id === 'job-1' ? 20 : 
          job.id === 'job-2' ? 40 : 
          job.id === 'job-3' ? 10 : 
          job.id === 'job-4' ? 100 : 
          job.id === 'job-5' ? 15 : 
          job.id === 'job-6' ? 75 : 
          job.id === 'job-7' ? 30 : 0;
        const finalProgress = Math.max(defaultProgress, calculatedProgress);

        if (job.progressPercent !== finalProgress) {
          changed = true;
          return { ...job, progressPercent: finalProgress };
        }
        return job;
      });

      return changed ? updated : prevJobs;
    });
  }, [timeLogs]);

  // Authentication callbacks
  const handleLoginSuccess = (employeeData: Employee) => {
    setEmployee(employeeData);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setEmployee(null);
    localStorage.removeItem('job_scheduler_employee');
  };

  // State modifiers
  const handleCreateJob = (newJob: Job) => {
    setJobs(prev => [newJob, ...prev]);
    // Redirect to dashboard after a small delay
    setTimeout(() => {
      setActiveTab('dashboard');
    }, 1800);
  };

  const handleUpdateJob = (updatedJob: Job) => {
    setJobs(prev => prev.map(job => job.id === updatedJob.id ? updatedJob : job));
  };

  const handleDeleteJob = (jobId: string) => {
    setJobs(prev => prev.filter(job => job.id !== jobId));
    // Also remove any hours logged for this job
    setTimeLogs(prev => prev.filter(log => log.jobId !== jobId));
  };

  const handleAddLog = (newLog: TimeLog) => {
    setTimeLogs(prev => [newLog, ...prev]);
  };

  const handleUpdateLog = (updatedLog: TimeLog) => {
    setTimeLogs(prev => prev.map(log => log.id === updatedLog.id ? updatedLog : log));
  };

  const handleDeleteLog = (logId: string) => {
    setTimeLogs(prev => prev.filter(log => log.id !== logId));
  };

  // If user is not authenticated, show LoginPage in full screen
  if (!employee) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col justify-center" id="app-root-auth">
        <LoginPage onLoginSuccess={handleLoginSuccess} lang={lang} setLang={setLang} />
      </div>
    );
  }

  // Define sidebar menu options
  const navItems = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: LayoutDashboard, th: 'DASHBOARD' },
    { id: 'create' as const, label: 'Create Job', icon: PlusCircle, th: 'สร้างงาน' },
    { id: 'log' as const, label: 'Daily Log', icon: CalendarClock, th: 'บันทึกประจำวัน' },
    { id: 'report' as const, label: 'Report', icon: BarChart3, th: 'รายงานสรุป' }
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col font-sans" id="job-scheduler-root">
      
      {/* 1. Global Light Top Bar */}
      <header className="bg-white border-b border-slate-200 h-16 px-2 sm:px-4 md:px-6 flex items-center justify-between sticky top-0 z-50 shadow-sm" id="global-header">
        
        {/* Brand Name */}
        <div className="flex items-center gap-1.5 sm:gap-3" id="header-brand">
          {/* Mobile and desktop menu toggle button */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 -ml-1 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle Navigation Sidebar"
            id="btn-sidebar-toggle"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black font-mono shadow-md text-base sm:text-lg shrink-0">
            J
          </div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold tracking-tight text-slate-950 text-sm sm:text-base md:text-lg hidden min-[400px]:inline-block">
              JobScheduler
            </span>
            <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold hidden sm:inline-block">
              v2.4.0
            </span>
          </div>
        </div>

        {/* User Identity chip + Log out */}
        <div className="flex items-center gap-1.5 min-[400px]:gap-3 md:gap-4" id="header-user-section">
          
          {/* Language switcher */}
          <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[10px]" id="language-switcher-header">
            <button
              type="button"
              onClick={() => setLang('TH')}
              className={`px-1.5 py-0.5 sm:px-2 rounded font-bold transition-all cursor-pointer ${
                lang === 'TH' ? 'bg-blue-600 text-white' : 'text-slate-550 hover:text-slate-900'
              }`}
            >
              TH
            </button>
            <button
              type="button"
              onClick={() => setLang('EN')}
              className={`px-1.5 py-0.5 sm:px-2 rounded font-bold transition-all cursor-pointer ${
                lang === 'EN' ? 'bg-blue-600 text-white' : 'text-slate-550 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>

          {/* Avatar chip */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 bg-slate-50 px-2 py-1 sm:px-3 sm:py-1.5 rounded-full border border-slate-200/60" id="user-avatar-chip">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-slate-800 leading-tight">{employee.name}</div>
              <div className="text-[10px] text-slate-500 leading-none mt-0.5">{employee.role}</div>
            </div>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs shadow-sm shrink-0">
              {employee.name.charAt(0) || 'ก'}
            </div>
          </div>

          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="text-[11px] sm:text-xs font-bold text-rose-600 hover:bg-rose-50 px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg border border-rose-100 transition-colors cursor-pointer shrink-0"
            id="btn-logout"
          >
            {lang === 'TH' ? 'ออก' : 'Log Out'}
          </button>
        </div>

      </header>

      {/* 2. Main Wrapper: Sidebar (Left) + Content (Right) */}
      <div className="flex flex-1 flex-row relative min-h-[calc(100vh-64px)]" id="global-body-wrapper">
        
        {/* Backdrop Overlay for all screen sizes */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 top-16 bg-slate-950/45 backdrop-blur-xs z-30 cursor-pointer transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
            id="sidebar-overlay-backdrop"
          />
        )}

        {/* Sidebar Navigation: Drawer-based on all screens to satisfy responsive intent */}
        <aside 
          className={`w-[140px] shrink-0 bg-slate-900 flex flex-col justify-start py-8 text-white text-center 
            fixed top-16 left-0 bottom-0 z-40 h-[calc(100vh-64px)]
            transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `} 
          id="left-sidebar"
        >
          
          <nav className="flex flex-col gap-6 items-center w-full" id="sidebar-nav">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsSidebarOpen(false); // Close sidebar on select
                  }}
                  className={`w-full py-4 px-1 flex flex-col items-center justify-center gap-1.5 transition-all outline-none cursor-pointer ${
                    isActive 
                      ? 'border-r-4 border-blue-500 text-white font-bold opacity-100 bg-slate-800/25' 
                      : 'text-slate-400 hover:text-white font-semibold opacity-60 hover:opacity-90'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  <Icon size={20} className={isActive ? 'text-blue-500' : 'text-slate-400'} />
                  <span className="text-[10px] uppercase font-semibold tracking-wider font-sans">
                    {lang === 'TH' ? item.th : item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-2 text-[9px] text-slate-500 font-mono text-center">
            v1.0.4 (Beta)
          </div>

        </aside>

        {/* 3. Main Content Panel */}
        <main className="flex-1 bg-slate-100 p-4 md:p-6 overflow-y-auto max-w-full" id="main-content-flow">
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.2 }}
                id="active-tab-container"
              >
                {activeTab === 'dashboard' && (
                  <DashboardPage
                    jobs={jobs}
                    timeLogs={timeLogs}
                    employee={employee}
                    lang={lang}
                    onNavigate={(tab) => {
                      if (tab === 'dashboard' || tab === 'create' || tab === 'log') {
                        setActiveTab(tab);
                      }
                    }}
                    onUpdateJob={handleUpdateJob}
                    onDeleteJob={handleDeleteJob}
                  />
                )}

                {activeTab === 'create' && (
                  <CreateJobPage
                    employee={employee}
                    lang={lang}
                    onSubmit={handleCreateJob}
                  />
                )}

                {activeTab === 'log' && (
                  <DailyLogPage
                    jobs={jobs}
                    timeLogs={timeLogs}
                    lang={lang}
                    onAddLog={handleAddLog}
                    onDeleteLog={handleDeleteLog}
                    onUpdateLog={handleUpdateLog}
                  />
                )}

                {activeTab === 'report' && (
                  <ReportPage
                    jobs={jobs}
                    timeLogs={timeLogs}
                    employee={employee}
                    lang={lang}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

      </div>

    </div>
  );
}
