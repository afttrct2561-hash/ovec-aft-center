import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  UserCheck, 
  User, 
  ExternalLink, 
  ArrowLeftRight,
  CheckCircle2
} from 'lucide-react';
import { UserRole } from '../types';

interface TopSecurityBannerProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const TopSecurityBanner: React.FC<TopSecurityBannerProps> = ({
  currentRole,
  onRoleChange,
}) => {
  return (
    <div className="no-print bg-[#0a1f3d] text-slate-200 border-b border-blue-900/60 text-xs py-1.5 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left: Official Gov Security & Simulated URL */}
        <div className="flex items-center gap-2 text-slate-300">
          <div className="flex items-center gap-1.5 bg-slate-900/60 px-2.5 py-0.5 rounded-full border border-blue-500/30 text-[11px] font-mono text-emerald-400">
            <Lock className="w-3 h-3 text-emerald-400" />
            <span>https://ovec.go.th</span>
          </div>
          <span className="hidden md:inline text-slate-400 text-[11px]">|</span>
          <span className="hidden md:flex items-center gap-1 text-[11px] text-blue-200 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            ระบบความปลอดภัย สอศ. SSL 256-Bit เข้ารหัสรับรองมาตรฐาน
          </span>
        </div>

        {/* Right: Account status & Role Switcher */}
        <div className="flex items-center gap-3">
          {/* User Account info as requested */}
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="text-slate-400">ผู้ใช้:</span>
            <span className="font-mono text-amber-300 font-semibold bg-slate-900/80 px-1.5 py-0.5 rounded border border-amber-500/30">
              aft@C53948062
            </span>
            <span className="text-slate-400 hidden sm:inline">บัญชี:</span>
            <span className="font-semibold text-white bg-blue-900/60 px-1.5 py-0.5 rounded border border-blue-700/40">
              วทอ.ตากสินระยอง
            </span>
          </div>

          {/* Role Switcher Button */}
          <div className="flex items-center gap-1 bg-slate-800/90 p-0.5 rounded-lg border border-slate-700">
            <button
              onClick={() => onRoleChange('staff')}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition flex items-center gap-1 cursor-pointer ${
                currentRole === 'staff'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="สลับเป็นสิทธิ์เจ้าหน้าที่งานแผนงาน"
            >
              <User className="w-3 h-3" />
              <span>เจ้าหน้าที่งาน</span>
            </button>
            <button
              onClick={() => onRoleChange('evaluator')}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition flex items-center gap-1 cursor-pointer ${
                currentRole === 'evaluator'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="สลับเป็นสิทธิ์คณะกรรมการประเมิน (เพื่อตรวจประเมินและให้คะแนน)"
            >
              <UserCheck className="w-3 h-3" />
              <span>กก.ประเมิน</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
