import React, { useState } from 'react';
import { X, KeyRound, CheckCircle2, AlertCircle, UserCheck, ShieldCheck } from 'lucide-react';
import { SystemAccountRecord } from '../types';
import { ROLE_META } from '../utils/rbac';
import { evaluatePasswordStrength, verifyAccountPassword } from '../utils/security';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: SystemAccountRecord;
  onUpdatePassword: (accountId: string, newPassword: string) => Promise<void> | void;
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
  const [isSaving, setIsSaving] = useState<boolean>(false);

  if (!isOpen) return null;

  const meta = ROLE_META[currentUser.role];
  const strength = evaluatePasswordStrength(newPassword);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!currentPassword.trim()) {
      setError('กรุณากรอกรหัสผ่านปัจจุบัน');
      return;
    }

    const verified = await verifyAccountPassword(currentUser, currentPassword.trim());
    if (!verified) {
      setError('รหัสผ่านปัจจุบันไม่ถูกต้อง');
      return;
    }

    if (!strength.isAcceptable) {
      setError(`รหัสผ่านใหม่ยังไม่ปลอดภัยเพียงพอ: ${strength.issues.join(', ')}`);
      return;
    }

    if (newPassword.trim() !== confirmPassword.trim()) {
      setError('ยืนยันรหัสผ่านใหม่ไม่ตรงกัน');
      return;
    }

    setIsSaving(true);
    try {
      await onUpdatePassword(currentUser.id, newPassword.trim());
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setSuccess(true);
    } finally {
      setIsSaving(false);
    }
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
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 text-sm">{currentUser.fullName}</span>
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded border ${meta?.badgeStyle || ''}`}>
                {meta?.shortLabel || currentUser.role}
              </span>
            </div>
            <p className="font-mono text-xs text-blue-800">{currentUser.username}</p>
            <p className="text-xs text-slate-600">{currentUser.departmentOrClub}</p>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>เข้าสู่ระบบล่าสุด: {currentUser.lastLogin}</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                SHA-256 Salted
              </span>
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>เปลี่ยนรหัสผ่านและเข้ารหัสแบบ SHA-256 เรียบร้อยแล้ว</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3 border-t border-slate-200 pt-4">
            <div className="flex items-center gap-1.5 font-bold text-slate-800 text-xs">
              <KeyRound className="w-4 h-4 text-[#d97706]" />
              <span>เปลี่ยนรหัสผ่านส่วนตัว (นโยบายความปลอดภัย 8+ ตัวอักษร)</span>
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
                autoComplete="current-password"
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
                  placeholder="อย่างน้อย 8 ตัว (ตัวอักษร+เลข)"
                  autoComplete="new-password"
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
                  autoComplete="new-password"
                  className="w-full p-2.5 border border-slate-300 rounded-xl bg-slate-50 font-mono text-xs"
                />
              </div>
            </div>

            {newPassword.length > 0 && (
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 font-semibold">ความแข็งแรงรหัสผ่าน:</span>
                  <span className="font-bold text-slate-800">{strength.label}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${strength.colorClass.split(' ')[0]}`}
                    style={{ width: `${Math.max(15, (strength.score + 1) * 20)}%` }}
                  />
                </div>
                {strength.issues.length > 0 && (
                  <p className="text-rose-700">{strength.issues.join(' • ')}</p>
                )}
              </div>
            )}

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
                  disabled={isSaving}
                  className="px-4 py-2 bg-[#0d2850] hover:bg-blue-900 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer disabled:opacity-60"
                >
                  {isSaving ? 'กำลังบันทึก...' : 'บันทึกรหัสผ่านใหม่'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
