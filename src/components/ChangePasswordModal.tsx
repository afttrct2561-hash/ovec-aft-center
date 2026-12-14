import React, { useState } from 'react';
import { X, KeyRound, CheckCircle2, AlertCircle, UserCheck, Shield } from 'lucide-react';
import { SystemAccountRecord } from '../types';
import { ROLE_META } from '../utils/rbac';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: SystemAccountRecord;
  onUpdatePassword: (accountId: string, newPassword: string) => void;
  onLogout: () => void;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdatePassword,
  onLogout,
}) => {
  const [currentPassword, setCurrentPassword] = useState<string>('');
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const meta = ROLE_META[currentUser.role];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const actualPassword = currentUser.password || '123456';
    if (currentPassword.trim() !== actualPassword) {
      setError('รหัสผ่านปัจจุบันไม่ถูกต้อง');
      return;
    }
    if (newPassword.trim().length < 4) {
      setError('รหัสผ่านใหม่ต้องมีอย่างน้อย 4 ตัวอักษร');
      return;
    }
    if (newPassword.trim() !== confirmPassword.trim()) {
      setError('ยืนยันรหัสผ่านใหม่ไม่ตรงกัน');
      return;
    }

    onUpdatePassword(currentUser.id, newPassword.trim());
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setSuccess(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 font-['Prompt',sans-serif]">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full border border-slate-200 overflow-hidden">
        <div className="bg-[#0d2850] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#d97706]">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base">ข้อมูลบัญชีผู้ใช้งาน & เปลี่ยนรหัสผ่าน</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-300 hover:text-white rounded-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-xs sm:text-sm">
          {/* Profile Summary */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 text-sm">{currentUser.fullName}</span>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${meta?.badgeStyle || ''}`}>
                {meta?.shortLabel || currentUser.role}
              </span>
            </div>
            <p className="font-mono text-xs text-blue-800">{currentUser.username}</p>
            <p className="text-xs text-slate-600">{currentUser.departmentOrClub}</p>
            <p className="text-[11px] text-slate-400 font-mono">
              เข้าสู่ระบบล่าสุด: {currentUser.lastLogin}
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>เปลี่ยนรหัสผ่านเรียบร้อยแล้ว ใช้รหัสผ่านใหม่ในการเข้าสู่ระบบครั้งถัดไปได้ทันที</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3 border-t border-slate-200 pt-4">
            <div className="flex items-center gap-1.5 font-bold text-slate-800 text-xs">
              <KeyRound className="w-4 h-4 text-[#d97706]" />
              <span>เปลี่ยนรหัสผ่านส่วนตัว</span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                รหัสผ่านปัจจุบัน
              </label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="กรอกรหัสผ่านเดิม"
                className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  รหัสผ่านใหม่
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="อย่างน้อย 4 ตัวอักษร"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  ยืนยันรหัสผ่านใหม่
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="กรอกอีกครั้ง"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs"
                />
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={onLogout}
                className="px-3.5 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition cursor-pointer"
              >
                ออกจากระบบ
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition cursor-pointer"
                >
                  ปิด
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer"
                >
                  บันทึกรหัสผ่านใหม่
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
