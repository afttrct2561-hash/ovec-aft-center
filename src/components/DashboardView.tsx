import React from 'react';
import { 
  FolderKanban, 
  FileText, 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Upload, 
  TrendingUp, 
  DollarSign, 
  ShieldCheck,
  ChevronRight,
  Sparkles,
  CalendarDays,
  FileCheck2,
  Award,
  Scale,
  FileSpreadsheet
} from 'lucide-react';
import { ProjectItem, NavTab, SystemAccountRecord, UserRole } from '../types';
import { getRolePermissions, ROLE_META } from '../utils/rbac';

interface DashboardViewProps {
  projects: ProjectItem[];
  uploadedDocsCount: number;
  onNavigateTab: (tab: NavTab) => void;
  currentUser: SystemAccountRecord;
  effectiveRole: UserRole;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  projects,
  uploadedDocsCount,
  onNavigateTab,
  currentUser,
  effectiveRole,
}) => {
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const pendingReportProjects = projects.filter((p) => p.status === 'รอการรายงานผล');
  const permissions = getRolePermissions(effectiveRole);
  const roleMeta = ROLE_META[effectiveRole];

  return (
    <div className="space-y-6">
      {/* 1. Official Government Executive Welcome Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0d2850] via-[#14386b] to-[#0a1e3b] text-white p-6 sm:p-8 shadow-md border-b-4 border-[#d97706]">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-32 -mb-12 w-48 h-48 rounded-full bg-blue-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[#e0e7ff] text-xs font-medium mb-3 border border-white/15">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>ระบบบริหารจัดการองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.) (OVEC AFT)</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-['Prompt',sans-serif] mb-2">
                ยินดีต้อนรับ {currentUser.fullName}
              </h2>
              
              <p className="text-[#e0e7ff] text-sm sm:text-base leading-relaxed mb-3">
                บทบาทปัจจุบัน: <span className="font-semibold text-amber-300">{roleMeta?.label || currentUser.roleLabel}</span>
                {' '}| <span className="font-mono text-xs text-blue-200">{currentUser.username}</span>
              </p>

              <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
                สังกัด: {currentUser.departmentOrClub} • วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
              </p>
            </div>

            {/* Official College Emblem in Hero */}
            <div className="shrink-0 hidden md:flex flex-col items-center p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg text-center">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
                alt="ตราสัญลักษณ์ วทอ.ตากสินระยอง"
                className="w-20 h-20 object-contain rounded-full bg-white p-1 shadow-md border-2 border-amber-400"
              />
              <span className="text-[11px] font-bold text-amber-300 font-['Prompt',sans-serif] mt-2">
                วทอ.ตากสินระยอง
              </span>
              <span className="text-[10px] text-slate-300">
                สถานศึกษาขนาดเล็ก (S)
              </span>
            </div>
          </div>

          {/* Quick Action Navigation Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigateTab('officialForms')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#d97706] hover:bg-amber-600 text-white font-bold font-['Prompt',sans-serif] text-xs sm:text-sm rounded-lg transition shadow-md cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>กรอกแบบฟอร์มเอกสาร (21 แบบ)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {permissions.canSubmitEvaluation && (
              <button
                onClick={() => onNavigateTab('requestEval')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-lg backdrop-blur-sm transition border border-white/20 cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4 text-amber-300" />
                <span>ยื่นคำขอรับการประเมิน</span>
              </button>
            )}

            {permissions.canScoreEvaluation && (
              <button
                onClick={() => onNavigateTab('evaluatorScoring')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-lg backdrop-blur-sm transition border border-white/20 cursor-pointer"
              >
                <Scale className="w-4 h-4 text-amber-300" />
                <span>ระบบตรวจประเมิน (กรรมการ)</span>
              </button>
            )}

            {permissions.allowedTabs.includes('evidenceArchive') && (
              <button
                onClick={() => onNavigateTab('evidenceArchive')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-lg backdrop-blur-sm transition border border-white/20 cursor-pointer"
              >
                <Upload className="w-4 h-4 text-emerald-300" />
                <span>คลังเอกสารหลักฐาน (ผป. & รายงานผล)</span>
              </button>
            )}

            {permissions.canManageAccounts && (
              <button
                onClick={() => onNavigateTab('accounts')}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm rounded-lg backdrop-blur-sm transition border border-white/20 cursor-pointer"
              >
                <Users className="w-4 h-4 text-blue-300" />
                <span>จัดการบัญชีผู้ใช้ (Admin)</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Key Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Projects */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-[#0d2850] transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              โครงการทั้งหมด
            </span>
            <div className="w-9 h-9 rounded-lg bg-[#e0e7ff] text-[#0d2850] flex items-center justify-center">
              <FolderKanban className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-slate-900">
              {projects.length}
            </span>
            <span className="text-xs text-slate-500">โครงการ</span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
          </p>
        </div>

        {/* Card 2: Total Budget */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-emerald-400 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              งบประมาณอุดหนุนรวม
            </span>
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-slate-900">
              {totalBudget.toLocaleString('th-TH')}
            </span>
            <span className="text-xs text-slate-500">บาท</span>
          </div>
          <p className="mt-1 text-xs text-emerald-700 font-medium">
            5 โครงการประจำปีการศึกษา 2568
          </p>
        </div>

        {/* Card 3: Pending Reports */}
        <div className="bg-white p-5 rounded-xl border border-amber-200 shadow-xs bg-amber-50/20 hover:border-amber-400 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-900 uppercase tracking-wider">
              รอการรายงานผล
            </span>
            <div className="w-9 h-9 rounded-lg bg-amber-100 text-[#d97706] flex items-center justify-center">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-[#d97706]">
              {pendingReportProjects.length}
            </span>
            <span className="text-xs text-amber-800">โครงการ</span>
          </div>
          <p className="mt-1 text-xs text-amber-900 font-medium truncate">
            โครงการค่าใช้จ่ายในงานพระราชพิธี รัฐพิธี
          </p>
        </div>

        {/* Card 4: Evidence Docs */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 transition">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              เอกสาร ผป. ในคลัง
            </span>
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-800 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold font-mono text-slate-900">
              {uploadedDocsCount}
            </span>
            <span className="text-xs text-slate-500">ฉบับ</span>
          </div>
          <p className="mt-1 text-xs text-blue-800 font-medium">
            รองรับ ผป.1-1 ถึง ผป.9 ตามเกณฑ์ สอศ.
          </p>
        </div>
      </div>

      {/* 3. 5 Components Evaluation Readiness Overview */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-bold text-base text-slate-900 font-['Prompt',sans-serif]">
              เกณฑ์ 5 องค์ประกอบมาตรฐาน อวท. (ความพร้อมของ วทอ.ตากสินระยอง)
            </h3>
            <p className="text-xs text-slate-500">
              สถานะการเตรียมความพร้อมก่อนส่งแบบคำขอรับการประเมิน (requestEval)
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('requestEval')}
            className="text-xs font-semibold text-blue-800 hover:text-blue-900 flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>ไปที่หน้าคำขอรับการประเมิน</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-700 block font-['Prompt',sans-serif]">1. สภาพทั่วไป</span>
            <p className="text-slate-500 text-[11px]">สำนักงาน/คณะกรรมการ</p>
            <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
              พร้อม 19/20
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-700 block font-['Prompt',sans-serif]">2. แผนและงบประมาณ</span>
            <p className="text-slate-500 text-[11px]">เอกสาร ผป.1-1 ถึง ผป.9</p>
            <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
              พร้อม 24/25
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-700 block font-['Prompt',sans-serif]">3. ดำเนินกิจกรรม</span>
            <p className="text-slate-500 text-[11px]">5 ด้านตามแผน</p>
            <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
              พร้อม 23/25
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-700 block font-['Prompt',sans-serif]">4. รายงานผลโครงการ</span>
            <p className="text-slate-500 text-[11px]">ติดตามและประเมินผล</p>
            <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold text-[10px]">
              รอรายงาน 1 โครงการ
            </span>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
            <span className="font-bold text-slate-700 block font-['Prompt',sans-serif]">5. สมาชิกดีเด่น</span>
            <p className="text-slate-500 text-[11px]">รางวัลระดับภาค/ชาติ</p>
            <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
              พร้อม 14/15
            </span>
          </div>
        </div>
      </div>

      {/* 4. Projects Status List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-base text-slate-900 font-['Prompt',sans-serif]">
              รายการโครงการ อวท. วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง
            </h3>
            <p className="text-xs text-slate-500">
              สถานะโครงการ 5 โครงการประจำปีการศึกษา 2568
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('evidenceArchive')}
            className="text-xs font-semibold text-blue-800 hover:text-blue-900 flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>ดูรายละเอียดทั้งหมดในคลังเอกสาร</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              className="p-4 hover:bg-slate-50/80 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">
                    {proj.name}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-500">
                    <span className="text-blue-800 font-medium">{proj.responsibleClub}</span>
                    <span>•</span>
                    <span>งบอุดหนุน: {proj.budget.toLocaleString('th-TH')} บาท</span>
                    <span>•</span>
                    <span className="text-slate-400">{proj.category}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:self-center pl-9 sm:pl-0">
                {proj.status === 'รอการรายงานผล' ? (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-semibold bg-amber-50 text-amber-800 border border-amber-300">
                    <Clock className="w-3 h-3 text-[#d97706]" />
                    <span>รอการรายงานผล</span>
                  </span>
                ) : proj.status === 'รายงานผลแล้ว' ? (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-semibold bg-emerald-50 text-emerald-800 border border-emerald-300">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>รายงานผลแล้ว</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium bg-slate-100 text-slate-600 border border-slate-200">
                    <span>{proj.status}</span>
                  </span>
                )}

                <button
                  onClick={() => onNavigateTab('evidenceArchive')}
                  className="text-xs px-3 py-1.5 rounded-md border border-slate-300 hover:border-[#0d2850] hover:text-[#0d2850] font-medium transition cursor-pointer"
                >
                  จัดการ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
