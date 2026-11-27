export interface Employee {
  empCode: string;
  nationalId: string;
  name: string;
  role: string;
  dept: string;
}

export type JobType = 'Project' | 'Support' | 'งานแทรก';
export type JobPriority = 'น้อย' | 'ปกติ' | 'สูง' | 'เร่งด่วน';
export type JobStatus = 'active' | 'hold' | 'done' | 'cancel';

export interface Job {
  id: string;
  name: string;
  type: JobType;
  priority: JobPriority;
  startDate: string;
  deadlineDate: string;
  plannedManday: number; // e.g. 20 Manday
  requester: string;
  detail: string;
  status: JobStatus;
  progressPercent: number;
}

export type TimeType = 'งานหลัก' | 'งานแทรก' | 'ประชุม' | 'Support' | 'รอข้อมูล' | 'แก้งาน/Rework';
export type ImpactType = 'ไม่มีผล' | 'มีผล อาจต้องขยายเวลา/MD';

export interface TimeLog {
  id: string;
  date: string; // YYYY-MM-DD
  jobId: string;
  jobName: string;
  startTime: string; // HH:MM
  hoursWorked: number;
  timeType: TimeType;
  impactOnPlan: ImpactType;
  detail: string;
  mandayEquivalent: number; // hoursWorked / 7
}

export const HR_EMPLOYEE: Employee = {
  empCode: '6900123',
  nationalId: '1999901234567',
  name: 'กุลชญา ไพพินิจ',
  role: 'นักพัฒนาซอฟต์แวร์ (IT)',
  dept: 'ฝ่ายเทคโนโลยีสารสนเทศ (IT)'
};

// Default mock jobs
export const DEFAULT_JOBS: Job[] = [
  {
    id: 'job-1',
    name: 'JobScheduler Login',
    type: 'Project',
    priority: 'สูง',
    startDate: '2026-06-15',
    deadlineDate: '2026-06-19',
    plannedManday: 5, // 5 MD = 35 hours
    requester: 'ฝ่ายเทคโนโลยีสารสนเทศ (IT)',
    detail: 'พัฒนาระบบสิทธิ์และฟอร์มเข้าใช้งานผ่านรหัสพนักงาน',
    status: 'active',
    progressPercent: 20 // Let's make it 20% by default, or calculated from logs
  },
  {
    id: 'job-2',
    name: 'แก้รายงานเวร ER',
    type: 'งานแทรก',
    priority: 'เร่งด่วน',
    startDate: '2026-06-11',
    deadlineDate: '2026-06-12',
    plannedManday: 10, // 70 hours
    requester: 'งานพยาบาลอุบัติเหตุ',
    detail: 'แก้ฟอร์มดึงข้อมูลพยาบาลประจำเวรแผนกฉุกเฉินด่วน เนื่องจากรายงานค้างหน้าจอ',
    status: 'hold',
    progressPercent: 40
  },
  {
    id: 'job-3',
    name: 'Dashboard สรุป MD',
    type: 'Support',
    priority: 'ปกติ',
    startDate: '2026-06-10',
    deadlineDate: '2026-06-25',
    plannedManday: 15, // 105 hours
    requester: 'ผู้บริหาร',
    detail: 'รายงานวิเคราะห์ Manday สะสมของพนักงานแต่ละกองและภาพรวมสถานะโครงการ',
    status: 'active',
    progressPercent: 10
  },
  {
    id: 'job-4',
    name: 'พัฒนาระบบจ่ายยา OPD (HIS)',
    type: 'Project',
    priority: 'เร่งด่วน',
    startDate: '2026-06-01',
    deadlineDate: '2026-06-12',
    plannedManday: 12,
    requester: 'ห้องจ่ายยาผู้ป่วยนอก',
    detail: 'ออกแบบและพัฒนาระบบเชื่อมต่อสิทธิ์เบิกจ่ายยาตรงผู้ป่วยนอกเสร็จสมบูรณ์',
    status: 'done',
    progressPercent: 100
  },
  {
    id: 'job-5',
    name: 'ระบบจองที่จอดรถออนไลน์ VIP',
    type: 'Project',
    priority: 'น้อย',
    startDate: '2026-06-05',
    deadlineDate: '2026-06-30',
    plannedManday: 8,
    requester: 'ฝ่ายอาคารและสถานที่',
    detail: 'พัฒนาระบบทดสอบสำหรับจองที่จอดรถ VIP ผ่าน Line LIFF (ถูกบอกเลิกสัญญาเนื่องจากงบประมาณปรับวงเงินใหม่)',
    status: 'hold',
    progressPercent: 15
  },
  {
    id: 'job-6',
    name: 'สแกนลายนิ้วมือลงเวลาทำงานสำรอง',
    type: 'Support',
    priority: 'น้อย',
    startDate: '2026-06-12',
    deadlineDate: '2026-06-20',
    plannedManday: 4,
    requester: 'ฝ่ายทรัพยากรบุคคล (HR)',
    detail: 'ติดตั้งไดรเวอร์และตรวจสอบสัญญาณเครื่องสแกนลายมือรอบดึกสำหรับแผนกฉุกเฉิน',
    status: 'active',
    progressPercent: 75
  },
  {
    id: 'job-7',
    name: 'เชื่อมต่อ API ประกันครอบครัว AIA',
    type: 'Project',
    priority: 'สูง',
    startDate: '2026-06-08',
    deadlineDate: '2026-06-22',
    plannedManday: 14,
    requester: 'ฝ่ายการเงิน',
    detail: 'เชื่อม API ส่งเบิกประมวลผลเครดิตผู้ป่วยของ AIA ประกันกลุ่ม (รอสัญญาร่วมจากฝ่ายคู่อีกครั้งหนึ่ง)',
    status: 'hold',
    progressPercent: 30
  }
];

// Default mock logs for 2026-06-15
export const DEFAULT_LOGS: TimeLog[] = [
  {
    id: 'log-1',
    date: '2026-06-15',
    jobId: 'job-1',
    jobName: 'JobScheduler Login',
    startTime: '08:30',
    hoursWorked: 1.0,
    timeType: 'งานหลัก',
    impactOnPlan: 'ไม่มีผล',
    detail: 'ออกแบบหน้าจอ Login และสร้างโครงสร้างจำลองเชื่อมต่อฐานข้อมูล HR',
    mandayEquivalent: 0.14
  },
  {
    id: 'log-2',
    date: '2026-06-15',
    jobId: 'job-2',
    jobName: 'แก้รายงานเวร ER',
    startTime: '09:30',
    hoursWorked: 2.0,
    timeType: 'งานแทรก',
    impactOnPlan: 'มีผล อาจต้องขยายเวลา/MD',
    detail: 'ตรวจสอบ Query ประสิทธิภาพต่ำ ค้นหาสาเหตุคอขวดในระบบฐานข้อมูล ER',
    mandayEquivalent: 0.29
  },
  {
    id: 'log-3',
    date: '2026-06-15',
    jobId: 'job-3',
    jobName: 'Dashboard สรุป MD',
    startTime: '13:00',
    hoursWorked: 1.5,
    timeType: 'งานหลัก',
    impactOnPlan: 'ไม่มีผล',
    detail: 'ประชุมทบทวน Layout แผนภูมิแท่งและนำเสนอโครงสร้างรายงาน Manday',
    mandayEquivalent: 0.21
  },
  {
    id: 'log-4',
    date: '2026-06-12',
    jobId: 'job-4',
    jobName: 'พัฒนาระบบจ่ายยา OPD (HIS)',
    startTime: '08:30',
    hoursWorked: 7.0,
    timeType: 'งานหลัก',
    impactOnPlan: 'ไม่มีผล',
    detail: 'ทดสอบระบบจำลองจ่ายยาจริง (UAT) ร่วมกับเจ้าหน้าที่ห้องยา และส่งมอบขึ้นใช้อย่างเป็นทางการ',
    mandayEquivalent: 1.00
  },
  {
    id: 'log-5',
    date: '2026-06-11',
    jobId: 'job-4',
    jobName: 'พัฒนาระบบจ่ายยา OPD (HIS)',
    startTime: '10:00',
    hoursWorked: 5.5,
    timeType: 'งานหลัก',
    impactOnPlan: 'ไม่มีผล',
    detail: 'ปรับแก้ Bugs ตามผล UAT วันแรกและทดสอบ Load Test ระบบฐานข้อมูลใบสั่งยา',
    mandayEquivalent: 0.79
  },
  {
    id: 'log-6',
    date: '2026-06-08',
    jobId: 'job-5',
    jobName: 'ระบบจองที่จอดรถออนไลน์ VIP',
    startTime: '14:00',
    hoursWorked: 2.0,
    timeType: 'งานหลัก',
    impactOnPlan: 'ไม่มีผล',
    detail: 'ทำ mockups หน้าจอกระดานจองเพื่อนำเสนอที่ประชุมฝ่ายบริหารเสร็จสิ้น',
    mandayEquivalent: 0.29
  },
  {
    id: 'log-7',
    date: '2026-06-14',
    jobId: 'job-6',
    jobName: 'สแกนลายนิ้วมือลงเวลาทำงานสำรอง',
    startTime: '15:30',
    hoursWorked: 3.5,
    timeType: 'Support',
    impactOnPlan: 'ไม่มีผล',
    detail: 'ติดตั้งเครื่องสำรอง ณ ตึกอุบัติเหตุและทดสอบการรับส่งสัญญาณ',
    mandayEquivalent: 0.50
  }
];
