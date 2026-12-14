import React from 'react';
import {
  Calendar,
  User,
  Scale,
  Menu,
  LogOut,
  Shield,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { SystemAccountRecord, UserRole } from '../types';
import { getRolePermissions, ROLE_META } from '../utils/rbac';

interface HeaderProps {
  selectedYear: string;
  onYearChange: (year: string) => void;
  currentUser: SystemAccountRecord;
  effectiveRole: UserRole;
  previewRole: UserRole | null;
  onPreviewRoleChange: (role: UserRole | null) => void;
  onOpenProfileModal: () => void;
  onLogout: () => void;
  onOpenPrintSAR: () => void;
  onOpenLegalSecurity?: () => void;
  onToggleSidebarMobile?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedYear,
  onYearChange,
  currentUser,
  effectiveRole,
  previewRole,
  onPreviewRoleChange,
  onOpenProfileModal,
  onLogout,
  onOpenLegalSecurity,
  onToggleSidebarMobile,
}) => {
  const permissions = getRolePermissions(currentUser.role);
  const roleMeta = ROLE_META[effectiveRole];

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
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-bold text-base sm:text-lg text-white font-['Prompt',sans-serif] tracking-tight flex items-center gap-2">
                <span>ระบบบริหารจัดการองค์การนักวิชาชีพในอนาคตแห่งประเทศไทย (อวท.)</span>
                <span className="text-amber-300 font-mono text-xs sm:text-sm font-semibold px-2 py-0.2 rounded bg-white/10 border border-amber-400/40">
                  (OVEC AFT)
                </span>
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#800020] text-white font-medium text-xs border border-white/20 shadow-xs font-['Prompt',sans-serif]">
                ประจำปีงบประมาณ {selectedYear}
              </span>
            </div>
            <p className="text-xs text-[#e0e7ff] font-['Sarabun',sans-serif] mt-0.5 flex items-center gap-2">
              <span className="font-semibold text-amber-300">วิทยาลัยเทคโนโลยีและอาชีวศึกษาตากสินระยอง</span>
              <span>•</span>
              <span className="text-slate-300 truncate max-w-md">{currentUser.departmentOrClub}</span>
            </p>
          </div>
        </div>

        {/* Right Side: Admin Role Preview (Admin only), Current Account Status & Logout */}
        <div className="flex flex-wrap items-center gap-2 justify-between lg:justify-end">
          {permissions.canSwitchRolePreview ? (
            <div className="flex items-center bg-[#081a35] p-1 rounded-xl border border-amber-400/40 text-xs gap-1">
              <span className="text-[11px] text-amber-300 px-2 font-semibold hidden xl:inline">
                ทดสอบมุมมอง:
              </span>
              <select
                value={effectiveRole}
                onChange={(e) => {
                  const chosen = e.target.value as UserRole;
                  onPreviewRoleChange(chosen === currentUser.role ? null : chosen);
                }}
                className="bg-blue-900/80 text-white font-semibold font-['Prompt',sans-serif] px-2.5 py-1.5 rounded-lg border border-blue-400/50 focus:outline-none cursor-pointer text-xs"
                title="ผู้ดูแลระบบสามารถสลับมุมมองเพื่อทดสอบสิทธิ์แต่ละระดับได้"
              >
                <option value="admin1">แอดมิน 1 (สูงสุด)</option>
                <option value="admin2">แอดมิน 2 (รอง)</option>
                <option value="staff">เจ้าหน้าที่งาน</option>
                <option value="advisor">ครูที่ปรึกษา</option>
                <option value="club_sec">เลขาธิการชมรม</option>
                <option value="student">นักเรียน/นักศึกษา</option>
                <option value="college">สถานศึกษา (วทอ.ตากสิน)</option>
                <option value="evaluator">คณะกรรมการประเมิน</option>
              </select>
              {previewRole && (
                <button
                  type="button"
                  onClick={() => onPreviewRoleChange(null)}
                  className="p-1.5 rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer"
                  title="กลับสู่สิทธิ์แอดมินจริง"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#081a35] border border-blue-400/30 text-xs font-['Prompt',sans-serif]">
              <Shield className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-semibold text-blue-100">{roleMeta?.shortLabel || currentUser.role}</span>
            </div>
          )}

          {/* Current Logged-in User Card (Opens Profile/Change Password Modal) */}
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="bg-[#081a35]/90 hover:bg-[#081a35] border border-blue-400/30 hover:border-amber-400/60 rounded-xl px-3 py-1.5 text-xs flex items-center gap-2.5 shadow-inner transition cursor-pointer text-left"
            title="คลิกเพื่อดูข้อมูลบัญชีและเปลี่ยนรหัสผ่าน"
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs shrink-0 ${
                effectiveRole === 'evaluator'
                  ? 'bg-linear-to-br from-amber-500 to-[#d97706] text-white'
                  : 'bg-linear-to-br from-blue-600 to-indigo-700 text-white'
              }`}
            >
              {effectiveRole === 'evaluator' ? (
                <Scale className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-white" />
              )}
            </div>

            <div className="leading-tight space-y-0.5 max-w-[200px]">
              <div className="flex items-center gap-1.5">
                <span className="font-mono font-bold text-amber-300 text-[11px] truncate">
                  {currentUser.username}
                </span>
              </div>
              <div className="font-bold text-white text-xs truncate">
                {currentUser.fullName}
              </div>
            </div>
          </button>

          {/* Academic Year Selector */}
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

          {onOpenLegalSecurity && (
            <button
              type="button"
              onClick={onOpenLegalSecurity}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-emerald-900/60 hover:bg-emerald-800 text-emerald-100 text-xs font-semibold font-['Prompt',sans-serif] border border-emerald-400/40 transition cursor-pointer shrink-0"
              title="ศูนย์นโยบาย PDPA พ.ร.บ. ข้อมูลข่าวสารฯ และความปลอดภัยไซเบอร์"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span className="hidden md:inline">PDPA / ความปลอดภัย</span>
            </button>
          )}

          {/* Logout Button */}
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#800020] hover:bg-rose-800 text-white text-xs font-bold font-['Prompt',sans-serif] border border-white/15 transition cursor-pointer shrink-0"
            title="ออกจากระบบ"
          >
            <LogOut className="w-3.5 h-3.5 text-amber-200" />
            <span className="hidden sm:inline">ออกจากระบบ</span>
          </button>
        </div>
      </div>
    </header>
  );
};
