import React from 'react';
import { 
  Building2, 
  Calendar, 
  ShieldCheck, 
  User, 
  Award, 
  GraduationCap, 
  CheckCircle,
  Sparkles,
  Lock,
  Scale,
  UserCheck,
  Menu
} from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  selectedYear: string;
  onYearChange: (year: string) => void;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenPrintSAR: () => void;
  onToggleSidebarMobile?: () => void;
  breadcrumb?: string;
}

export const Header: React.FC<HeaderProps> = ({
  selectedYear,
  onYearChange,
  currentRole,
  onRoleChange,
  onOpenPrintSAR,
  onToggleSidebarMobile,
  breadcrumb,
}) => {
  return (
    <header className="bg-[#0d2850] text-white border-b-2 border-[#d97706] shadow-md no-print border-t-2 border-t-[#b91c1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        
        {/* Left Side: Official Emblem & System Title & Maroon Year Badge */}
        <div className="flex items-center gap-3">
          {onToggleSidebarMobile && (
            <button
              onClick={onToggleSidebarMobile}
              className="lg:hidden p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              title="เปิดเมนูด้านข้าง"
            >
              <Menu className="w-5 h-5 text-amber-300" />
            </button>
          )}

          <div className="relative shrink-0">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-white p-0.5 shadow-md border-2 border-amber-400 flex items-center justify-center">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/Logo_e1f22572.jpg`}
                alt="ตราสัญลักษณ์ วทอ.ตากสินระยอง"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0d2850]"></span>
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-bold text-base sm:text-lg text-white font-['Prompt',sans-serif] tracking-tight flex items-center gap-2">
                <span>ระบบบริหารจัดการองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.)</span>
                <span className="text-amber-300 font-mono text-xs sm:text-sm font-semibold px-2 py-0.2 rounded bg-white/10 border border-amber-400/40">
                  (OVEC AFT)
                </span>
              </h1>
              {/* Maroon Budget Year Badge matching exact original system */}
              <span className="px-2.5 py-0.5 rounded-full bg-[#800020] text-white font-medium text-xs border border-white/20 shadow-xs font-['Prompt',sans-serif]">
                ประจำปีงบประมาณ {selectedYear}
              </span>
            </div>
            <p className="text-xs text-[#e0e7ff] font-['Sarabun',sans-serif] mt-0.5 flex items-center gap-2">
              <span className="font-semibold text-amber-300">วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง</span>
              <span>•</span>
              <span className="text-slate-300">กลุ่มงานแผนงานและงบประมาณ</span>
            </p>
          </div>
        </div>

        {/* Right Side: Role Switcher & Account Status Box */}
        <div className="flex flex-wrap items-center gap-2.5 justify-between lg:justify-end">
          
          {/* Role Switcher (Multi-Role selector) */}
          <div className="flex items-center bg-[#081a35] p-1 rounded-xl border border-blue-400/40 text-xs gap-1">
            <span className="text-[11px] text-slate-300 px-2 font-semibold hidden xl:inline">
              สิทธิ์:
            </span>
            <select
              value={currentRole}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
              className="bg-blue-900/80 text-white font-semibold font-['Prompt',sans-serif] px-3 py-1.5 rounded-lg border border-blue-400/50 focus:outline-none cursor-pointer text-xs"
            >
              <option value="admin1">👑 แอดมิน 1 (สูงสุด)</option>
              <option value="admin2">🛡️ แอดมิน 2 (รอง)</option>
              <option value="staff">📋 เจ้าหน้าที่งาน</option>
              <option value="advisor">👨‍🏫 ครูที่ปรึกษา</option>
              <option value="club_sec">📝 เลขานุการชมรม</option>
              <option value="student">🎓 นักเรียน/นักศึกษา</option>
              <option value="college">🏫 สถานศึกษา (วทอ.ตากสิน)</option>
              <option value="evaluator">⚖️ คณะกรรมการประเมิน</option>
            </select>
          </div>

          {/* Current Account Status Card */}
          <div className="bg-[#081a35]/90 border border-blue-400/30 rounded-xl px-3 py-1.5 text-xs flex items-center gap-2.5 shadow-inner">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs shrink-0 ${
              currentRole === 'evaluator' 
                ? 'bg-linear-to-br from-amber-500 to-[#d97706] text-white' 
                : 'bg-linear-to-br from-blue-600 to-indigo-700 text-white'
            }`}>
              {currentRole === 'evaluator' ? <Scale className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}
            </div>

            <div className="leading-tight space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-[11px]">ผู้ใช้:</span>
                <span className="font-mono font-bold text-amber-300 text-xs">
                  {currentRole === 'evaluator' ? 'evaluator@ovec.go.th' : 'aft@C53948062'}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-400 text-[11px]">บัญชี:</span>
                <span className="font-bold text-white text-xs">
                  {currentRole === 'evaluator' ? 'ดร.สมพร ศรีอาชีวะ (กรรมการ สอศ.)' : 'วทอ.ตากสินระยอง'}
                </span>
              </div>
            </div>
          </div>

          {/* Academic Year Selector Pill */}
          <div className="hidden xl:flex items-center gap-1.5 bg-white/10 px-2.5 py-1.5 rounded-lg border border-white/15 text-xs">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <select
              value={selectedYear}
              onChange={(e) => onYearChange(e.target.value)}
              className="bg-transparent font-bold text-white font-mono focus:outline-none cursor-pointer text-xs"
            >
              <option value="2569" className="bg-[#0d2850] text-white">2569</option>
              <option value="2568" className="bg-[#0d2850] text-white">2568</option>
              <option value="2567" className="bg-[#0d2850] text-white">2567</option>
              <option value="2566" className="bg-[#0d2850] text-white">2566</option>
            </select>
          </div>

        </div>

      </div>
    </header>
  );
};
