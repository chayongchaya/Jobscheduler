import React, { useState } from 'react';
import { HR_EMPLOYEE, Employee } from '../types';
import { ShieldCheck, LogIn, RefreshCw, Key, Landmark, Database, HelpCircle, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginPageProps {
  onLoginSuccess: (employee: Employee) => void;
  lang: 'TH' | 'EN';
  setLang: (lang: 'TH' | 'EN') => void;
}

export default function LoginPage({ onLoginSuccess, lang, setLang }: LoginPageProps) {
  const [empCode, setEmpCode] = useState('6900123');
  const [nationalId, setNationalId] = useState('1999901234567');
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [successStatus, setSuccessStatus] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorStatus(null);
    setSuccessStatus(null);

    if (!empCode || !nationalId) {
      setErrorStatus(lang === 'TH' ? 'กรุณากรอกรหัสพนักงานและเลขบัตรประชาชน' : 'Please fill in Employee Code and National ID');
      return;
    }

    if (empCode === HR_EMPLOYEE.empCode && nationalId === HR_EMPLOYEE.nationalId) {
      setIsLoggingIn(true);
      const successMsg = lang === 'TH'
        ? `✓ เข้าสู่ระบบสำเร็จ — ${HR_EMPLOYEE.name} | ตำแหน่ง: ${HR_EMPLOYEE.role} | สังกัด: ${HR_EMPLOYEE.dept}`
        : `✓ Login Success — ${HR_EMPLOYEE.name} | Role: ${HR_EMPLOYEE.role} | Dept: ${HR_EMPLOYEE.dept}`;
      
      setSuccessStatus(successMsg);

      setTimeout(() => {
        onLoginSuccess(HR_EMPLOYEE);
        setIsLoggingIn(false);
      }, 1500);
    } else {
      setErrorStatus(lang === 'TH' 
        ? '❌ ไม่บพบข้อมูลพนักงานในฐานข้อมูล HR (กรุณาใช้รหัสตัวอย่าง)' 
        : '❌ Employee data not found in HR database (Please use sample credentials)'
      );
    }
  };

  const handleClear = () => {
    setEmpCode('');
    setNationalId('');
    setErrorStatus(null);
    setSuccessStatus(null);
  };

  const fillPrototypeCreds = () => {
    setEmpCode('6900123');
    setNationalId('1999901234567');
    setErrorStatus(null);
  };

  // Translations object
  const t = {
    TH: {
      subtitle: 'ระบบจัดการงานรายบุคคลและบันทึกเวลาเป็น Manday',
      heading: 'เข้าใช้งานด้วยรหัสพนักงาน',
      desc: 'ระบบดึงข้อมูลผู้รับผิดชอบโดยอัตโนมัติจากฐานข้อมูลกลาง HR ป้องกันการป้อนข้อมูลซ้ำซ้อนและรายงานชั่วโมงทำงานตามจริง',
      metrics: [
        { label: 'อัตราแปลงเวลา', value: '7 hr = 1.00 MD' },
        { label: 'เวลาเริ่มงานมาตรฐาน', value: '08:30' },
        { label: 'แหล่งตรวจสอบสิทธิ์', value: 'SQL HR' }
      ],
      title: 'เข้าสู่ระบบ',
      hint: 'ล็อกอินด้วยรหัสพนักงานและเลขบัตรประชาชน 13 หลัก',
      labelCode: 'รหัสพนักงาน',
      labelId: 'เลขบัตรประจำตัวประชาชน',
      placeholderCode: 'เช่น 6900123',
      placeholderId: 'เลขบัตร 13 หลัก',
      conHrHint: 'ระบบจำลองการตรวจสอบสิทธิ์เชื่อมโยงผ่าน connHr.Employee',
      btnLogin: 'เข้าสู่ระบบ ↗',
      btnClear: 'ล้างข้อมูล',
      protoTitle: 'รหัสทดสอบระบบ (Prototype):',
      protoCode: 'รหัสพนักงาน',
      protoId: 'เลขบัตรประชาชน'
    },
    EN: {
      subtitle: 'Individual Job Scheduler & Manday Work Log System',
      heading: 'Sign In via Employee Code',
      desc: 'The system automatically fetches user data from the central HR Database to auto-assign ownership and log actual work hours.',
      metrics: [
        { label: 'Conversion Rate', value: '7 h = 1.00 MD' },
        { label: 'Standard Start', value: '08:30' },
        { label: 'Verify Source', value: 'SQL HR' }
      ],
      title: 'Log In',
      hint: 'Enter your Employee Code & 13-digit National ID',
      labelCode: 'Employee Code',
      labelId: 'National ID Number',
      placeholderCode: 'e.g. 6900123',
      placeholderId: '13-digit ID Number',
      conHrHint: 'Simulated check connected with connHr.Employee table',
      btnLogin: 'Log In ↗',
      btnClear: 'Clear',
      protoTitle: 'Prototype Testing Credentials:',
      protoCode: 'Emp. Code',
      protoId: 'National ID'
    }
  }[lang];

  return (
    <div className="flex min-h-screen items-center justify-center p-4 md:p-8 bg-slate-100 text-slate-800" id="login-container">
      <div className="w-full max-w-4xl bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden grid md:grid-cols-12 min-h-[550px]" id="login-card">
        
        {/* Left Intro Panel */}
        <div className="md:col-span-7 bg-slate-900 p-6 md:p-10 flex flex-col justify-between relative border-r border-slate-200 overflow-hidden" id="login-left-panel">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl"></div>

          <div className="relative">
            {/* Logo and Brand */}
            <div className="flex items-center gap-3 mb-8" id="login-brand">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-500/25">
                J
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-white font-display">JobScheduler</h1>
                <p className="text-xs text-slate-400 font-medium">{t.subtitle}</p>
              </div>
            </div>

            {/* Title / Description */}
            <div className="space-y-4 my-10" id="login-intro-heading">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug font-display">
                {t.heading}
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md font-sans">
                {t.desc}
              </p>
            </div>
          </div>

          {/* Metric Boxes */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-800 relative z-10" id="login-metrics">
            {t.metrics.map((m, idx) => (
              <div key={idx} className="bg-slate-950/40 border border-slate-800 rounded-xl p-3 text-center">
                <span className="block text-[10px] text-slate-500 font-bold leading-tight mb-1">{m.label}</span>
                <span className="block text-xs font-display font-extrabold text-blue-400 tracking-wide">{m.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between" id="login-right-panel">
          
          {/* Header & Language Switcher */}
          <div className="flex justify-between items-center mb-6" id="login-right-header">
            <div>
              <h3 className="text-xl font-bold text-slate-900">{t.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{t.hint}</p>
            </div>

            {/* Language switch */}
            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 text-[11px]" id="language-switcher">
              <button
                type="button"
                onClick={() => setLang('TH')}
                className={`px-3 py-1 rounded font-bold transition-all cursor-pointer ${
                  lang === 'TH' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                TH
              </button>
              <button
                type="button"
                onClick={() => setLang('EN')}
                className={`px-3 py-1 rounded font-bold transition-all cursor-pointer ${
                  lang === 'EN' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 flex-grow flex flex-col justify-center" id="login-form">
            
            {/* Employee Code input */}
            <div className="space-y-1">
              <label className="block text-xs text-slate-700 font-bold">{t.labelCode}</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Database size={14} />
                </div>
                <input
                  type="text"
                  value={empCode}
                  onChange={(e) => setEmpCode(e.target.value)}
                  placeholder={t.placeholderCode}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
                  disabled={isLoggingIn}
                  id="emp-code-input"
                />
              </div>
            </div>

            {/* National ID password input */}
            <div className="space-y-1">
              <label className="block text-xs text-slate-700 font-bold">{t.labelId}</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Key size={14} />
                </div>
                <input
                  type="password"
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  placeholder={t.placeholderId}
                  maxLength={13}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 pl-9 pr-3 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono tracking-widest"
                  disabled={isLoggingIn}
                  id="national-id-input"
                />
              </div>
            </div>

            {/* Simulation Hint */}
            <p className="text-[10px] text-slate-600 italic flex items-start gap-1 p-2 bg-blue-50/60 rounded-lg border border-blue-100">
              <ShieldCheck size={12} className="text-blue-600 shrink-0 mt-0.5" />
              <span>{t.conHrHint}</span>
            </p>

            {/* Error Notification */}
            {errorStatus && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800"
                id="login-error-box"
              >
                {errorStatus}
              </motion.div>
            )}

            {/* Success Notification */}
            {successStatus && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-start gap-2 shadow-sm"
                id="login-success-box"
              >
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <span>{successStatus}</span>
              </motion.div>
            )}

            {/* Form Buttons */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <button
                type="submit"
                disabled={isLoggingIn}
                className="col-span-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 rounded-xl text-xs font-bold shadow-md shadow-blue-500/10 active:scale-98 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                id="btn-login"
              >
                {isLoggingIn ? (
                  <RefreshCw className="animate-spin" size={13} />
                ) : (
                  <LogIn size={13} />
                )}
                {t.btnLogin}
              </button>
              
              <button
                type="button"
                onClick={handleClear}
                disabled={isLoggingIn}
                className="col-span-1 bg-slate-50 hover:bg-slate-100 text-slate-700 py-2.5 px-3 rounded-xl text-xs border border-slate-200 transition-all font-bold disabled:opacity-50 cursor-pointer"
                id="btn-clear"
              >
                {t.btnClear}
              </button>
            </div>
          </form>

          {/* Quick Creds Info box (for verification) */}
          <div className="mt-6 p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 text-left">
            <div className="flex justify-between items-center mb-1">
              <span className="font-bold text-slate-700 font-mono flex items-center gap-1">
                <HelpCircle size={10} className="text-blue-600" />
                {t.protoTitle}
              </span>
              <button 
                onClick={fillPrototypeCreds}
                className="text-[10px] text-blue-600 hover:text-blue-700 underline font-bold cursor-pointer"
                id="btn-fill-creds"
                type="button"
              >
                {lang === 'TH' ? 'คลิกเพื่อใส่ข้อมูลตัวอย่าง' : 'Click to Auto-Fill'}
              </button>
            </div>
            <div className="space-y-0.5 font-mono text-slate-500 select-all">
              <div className="flex justify-between">
                <span>{t.protoCode}:</span>
                <span className="text-slate-800 bg-slate-150 border border-slate-200 px-1.5 rounded text-[10px] font-bold">6900123</span>
              </div>
              <div className="flex justify-between">
                <span>{t.protoId}:</span>
                <span className="text-slate-800 bg-slate-150 border border-slate-200 px-1.5 rounded text-[10px] font-bold">1999901234567</span>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
