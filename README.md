# 📅 JobScheduler — ระบบจัดการงานและบันทึกเวลา Manday

<div align="center">

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Gemini_AI-API-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

**A personal task and work-hour management system for tracking project progress, Manday allocation, and AI-powered productivity insights.**

🔗 **Live Demo:** [AI Studio App](https://ai.studio/apps/467b5771-6238-41b9-9dc2-cb91bbeb1c90) &nbsp;|&nbsp; 🇹🇭 Thai / 🇬🇧 English Bilingual

</div>

---

## 📌 Overview

**JobScheduler** is a full-stack web application designed for professionals who need to manage multiple concurrent projects and track working hours in terms of **Manday** (1 MD = 7 hours). Built with modern web technologies and powered by **Google Gemini AI** for intelligent productivity analysis.

The application simulates integration with a corporate HR database for employee authentication and provides a complete workflow from task creation to executive reporting — making it suitable for real-world organizational use.

---

## ✨ Features

### 🔐 Authentication
- Simulated HR database login using **Employee Code** and **13-digit National ID**
- Session persistence via `localStorage`
- Bilingual UI toggle (Thai 🇹🇭 / English 🇬🇧)

### 📊 Dashboard
- **4 Real-time KPI Cards:** Active jobs count, hours used today, remaining daily buffer, and at-risk/over-plan jobs
- **Smart Job Sorting:** Prioritizes by status, urgency, deadline, and start date
- **Deadline Forecasting Engine:** Calculates projected sequential completion dates factoring in:
  - Current backlog queue (37.14 MD)
  - Net daily capacity (0.8 MD/day after 0.2 MD meeting overhead)
  - Calendar conversion multiplier for realistic delivery estimates
- **Search & Filter:** Filter jobs by Type, Priority, and Status
- Responsive design with both **desktop table** and **mobile card** views
- Inline **Edit** and **Delete** modals

### ➕ Create Job
- Job creation form with fields: Name, Type, Priority, Start Date, Planned Manday, Requester, Detail
- **Real-time deadline calculator** that factors in backlog and capacity constraints
- Supports 3 job types: `Project`, `Support`, `งานแทรก (Urgent Insert)`
- Priority levels: Low / Normal / High / Urgent

### 📝 Daily Time Log
- Log daily work entries with 15-minute precision (`0.25h` steps)
- **Live preview:** End time, Manday equivalent, and remaining daily buffer
- Auto-advances start time after each log entry
- Supports 6 time categories: งานหลัก, งานแทรก, ประชุม, Support, รอข้อมูล, แก้งาน/Rework
- Full Edit & Delete with confirmation modals
- Auto-recalculates job `progressPercent` based on logged vs planned hours

### 📈 Reports
- **Executive Summary KPIs**
- Time and category **distribution charts**
- **AI Productivity Insight** (powered by Google Gemini API) — analyzes work patterns and suggests optimizations
- Project Manday **utilization progress bars**
- Full **audit table** of all logged entries
- Printable **HR/Official report** modal

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Frontend** | React 19, TypeScript 5.8 |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **UI Components** | Lucide React (icons), Framer Motion (animations) |
| **Backend** | Express.js |
| **AI Integration** | Google Gemini API (`@google/genai`) |
| **State & Persistence** | React Hooks, `localStorage` |
| **Deployment** | AI Studio (Google) |

---

## 🏗️ Project Structure

```
Jobscheduler/
├── src/
│   ├── components/
│   │   ├── LoginPage.tsx        # HR authentication simulation
│   │   ├── DashboardPage.tsx    # KPI cards, job list, filters, forecasting
│   │   ├── CreateJobPage.tsx    # Job creation form + deadline calculator
│   │   ├── DailyLogPage.tsx     # Time logging with live preview
│   │   └── ReportPage.tsx       # Analytics, AI insights, printable report
│   ├── App.tsx                  # Root: auth state, routing, localStorage sync
│   ├── types.ts                 # TypeScript interfaces & mock HR data
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── .env.example
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- A [Google Gemini API Key](https://aistudio.google.com/apikey)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/chayongchaya/Jobscheduler.git
cd Jobscheduler

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Then edit .env and add your GEMINI_API_KEY

# 4. Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`

### Demo Credentials
| Field | Value |
|---|---|
| Employee Code | `6900123` |
| National ID | `1999901234567` |

---

## 🎯 Key Design Decisions

- **Manday Standard:** 1 MD = 7 working hours, used as the universal unit for all planning and tracking
- **Backlog-Aware Scheduling:** Deadline estimates account for existing queue load, not just planned hours — giving realistic delivery forecasts
- **Offline-First:** All data persisted in `localStorage`; no backend required for core functionality
- **AI-Augmented Reporting:** Gemini API analyzes logged data to surface actionable productivity insights

---

## 📄 License

This project is for personal and educational use.

---

<div align="center">
  <sub>Built with ❤️ using React, TypeScript & Google Gemini AI</sub>
</div>
